"use client";
/**
 * Local-first store.
 * Every record lives in memory (for instant UI) and IndexedDB (for offline / persistence).
 * Writes are marked dirty and pushed to Supabase by sync.ts when a session and a connection exist.
 */
import { openDB, type IDBPDatabase } from "idb";
import { useSyncExternalStore } from "react";
import type { BaseRow, TableMap, TableName } from "./types";

type Stored = { t: string; id: string; r: BaseRow; d: 0 | 1 };

let db: IDBPDatabase | null = null;
let currentUser = "";
let ready = false;
let opening = 0;
const mem = new Map<string, Map<string, BaseRow>>();
const dirty = new Map<string, Set<string>>();
const versions = new Map<string, number>();
const snapshots = new Map<string, { v: number; rows: BaseRow[] }>();
const listeners = new Set<() => void>();
const writeListeners = new Set<() => void>();
let globalVersion = 0;

function emit(table?: string) {
  if (table) versions.set(table, (versions.get(table) ?? 0) + 1);
  globalVersion++;
  listeners.forEach((l) => l());
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
/** called after every local write – sync.ts uses it to schedule a push */
export function onLocalWrite(l: () => void) {
  writeListeners.add(l);
  return () => writeListeners.delete(l);
}

export function dbName(userId: string) {
  return `elevate-${userId}`;
}

export async function openStore(userId: string) {
  if (ready && currentUser === userId) return;
  closeStore();
  const generation = opening;
  currentUser = userId;
  const opened = await openDB(dbName(userId), 1, {
    upgrade(d) {
      const rows = d.createObjectStore("rows", { keyPath: ["t", "id"] });
      rows.createIndex("dirty", "d");
      d.createObjectStore("kv");
      d.createObjectStore("blobs");
    },
  });
  if (generation !== opening) { opened.close(); return; }
  const all = (await opened.getAll("rows")) as Stored[];
  if (generation !== opening) { opened.close(); return; }
  db = opened;
  snapshots.clear();
  for (const s of all) {
    if (!mem.has(s.t)) mem.set(s.t, new Map());
    mem.get(s.t)!.set(s.id, s.r);
    if (s.d) {
      if (!dirty.has(s.t)) dirty.set(s.t, new Set());
      dirty.get(s.t)!.add(s.id);
    }
  }
  ready = true;
  emit();
}

export function closeStore() {
  opening++;
  db?.close();
  db = null;
  ready = false;
  currentUser = "";
  mem.clear();
  dirty.clear();
  versions.clear();
  snapshots.clear();
  emit();
}

/** Removes every private record stored on this device for the user (used on logout / account deletion). */
export async function wipeLocal(userId: string) {
  closeStore();
  await new Promise<void>((res) => {
    const req = indexedDB.deleteDatabase(dbName(userId));
    req.onsuccess = req.onerror = req.onblocked = () => res();
  });
}

export const isReady = () => ready;
export const userId = () => currentUser;
export const uid = () => {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
  const h = Array.from(b, x => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
};
export const nowIso = () => new Date().toISOString();

/** Deterministic UUID-shaped id for records with a natural key (one weight per day, one task per day+key …). */
export function naturalId(table: string, key: string) {
  const s = `${currentUser}|${table}|${key}`;
  const h = [0x811c9dc5, 0x1000193, 0xdeadbeef, 0x41c6ce57];
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h[0] = Math.imul(h[0] ^ c, 16777619);
    h[1] = Math.imul(h[1] ^ c, 2246822507);
    h[2] = Math.imul(h[2] ^ c, 3266489909);
    h[3] = Math.imul(h[3] ^ c, 1597334677);
    h[i & 3] ^= h[(i + 1) & 3] >>> 13;
  }
  const hex = h.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function tableMap(t: string) {
  if (!mem.has(t)) mem.set(t, new Map());
  return mem.get(t)!;
}

function persist(t: string, row: BaseRow, d: 0 | 1) {
  if (!db) return;
  db.put("rows", { t, id: row.id, r: row, d } satisfies Stored).catch((e) => console.error("persist failed", e));
}

export function all<T extends TableName>(t: T): TableMap[T][] {
  const v = versions.get(t) ?? 0;
  const snap = snapshots.get(t);
  if (snap && snap.v === v) return snap.rows as TableMap[T][];
  const rows = [...tableMap(t).values()].filter((r) => !r.deleted_at);
  snapshots.set(t, { v, rows });
  return rows as TableMap[T][];
}

export function get<T extends TableName>(t: T, id: string): TableMap[T] | undefined {
  const r = tableMap(t).get(id);
  return r && !r.deleted_at ? (r as TableMap[T]) : undefined;
}

type Draft<T> = Omit<T, keyof BaseRow> & Partial<BaseRow>;

/** Insert or replace a row. Marks it dirty for sync. */
export function put<T extends TableName>(t: T, draft: Draft<TableMap[T]>): TableMap[T] {
  const existing = draft.id ? tableMap(t).get(draft.id) : undefined;
  const now = nowIso();
  const row = {
    ...draft,
    id: draft.id ?? uid(),
    user_id: currentUser,
    created_at: existing?.created_at ?? draft.created_at ?? now,
    updated_at: now,
    deleted_at: null,
  } as unknown as TableMap[T];
  tableMap(t).set(row.id, row);
  if (!dirty.has(t)) dirty.set(t, new Set());
  dirty.get(t)!.add(row.id);
  persist(t, row, 1);
  emit(t);
  writeListeners.forEach((l) => l());
  return row;
}

export function patch<T extends TableName>(t: T, id: string, changes: Partial<TableMap[T]>): TableMap[T] | undefined {
  const cur = tableMap(t).get(id);
  if (!cur) return undefined;
  return put(t, { ...(cur as TableMap[T]), ...changes } as Draft<TableMap[T]>);
}

/** Soft delete so the deletion can be synced. */
export function remove<T extends TableName>(t: T, id: string) {
  const cur = tableMap(t).get(id);
  if (!cur) return;
  const now = nowIso();
  const row = { ...cur, deleted_at: now, updated_at: now };
  tableMap(t).set(id, row);
  if (!dirty.has(t)) dirty.set(t, new Set());
  dirty.get(t)!.add(id);
  persist(t, row, 1);
  emit(t);
  writeListeners.forEach((l) => l());
}

// ── sync support ───────────────────────────────────────────

export function dirtyRows(t: TableName): BaseRow[] {
  const ids = dirty.get(t);
  if (!ids) return [];
  return [...ids].map((id) => tableMap(t).get(id)).filter(Boolean) as BaseRow[];
}

export function dirtyCount() {
  let n = 0;
  dirty.forEach((s) => (n += s.size));
  return n;
}

/** Mark pushed rows clean unless they changed again while the request was in flight. */
export function markClean(t: TableName, pushed: BaseRow[]) {
  const ids = dirty.get(t);
  if (!ids) return;
  for (const p of pushed) {
    const cur = tableMap(t).get(p.id);
    if (cur && cur.updated_at === p.updated_at) {
      ids.delete(p.id);
      persist(t, cur, 0);
    }
  }
  emit();
}

/** Merge rows pulled from the server: last write wins on updated_at; unsynced local edits are kept. */
export function mergeRemote(t: TableName, rows: BaseRow[]) {
  let changed = false;
  for (const r of rows) {
    const cur = tableMap(t).get(r.id);
    const isDirty = dirty.get(t)?.has(r.id);
    if (cur && isDirty && cur.updated_at >= r.updated_at) continue;
    if (cur && cur.updated_at === r.updated_at) continue;
    const clean = { ...r } as BaseRow & { synced_at?: string };
    delete clean.synced_at;
    tableMap(t).set(r.id, clean);
    dirty.get(t)?.delete(r.id);
    persist(t, clean, 0);
    changed = true;
  }
  if (changed) emit(t);
}

export async function kvGet<T>(key: string): Promise<T | undefined> {
  return db ? ((await db.get("kv", key)) as T | undefined) : undefined;
}
export async function kvSet(key: string, value: unknown) {
  await db?.put("kv", value, key);
}
export async function blobPut(key: string, blob: Blob) {
  await db?.put("blobs", blob, key);
}
export async function blobGet(key: string): Promise<Blob | undefined> {
  return db ? ((await db.get("blobs", key)) as Blob | undefined) : undefined;
}
export async function blobDelete(key: string) {
  await db?.delete("blobs", key);
}

/** Full local export of every table (used for JSON export and local backups). */
export function exportAll(): Record<string, BaseRow[]> {
  const out: Record<string, BaseRow[]> = {};
  mem.forEach((m, t) => (out[t] = [...m.values()].filter((r) => !r.deleted_at)));
  return out;
}

export function importAll(data: Record<string, BaseRow[]>) {
  for (const [t, rows] of Object.entries(data)) {
    if (!Array.isArray(rows)) continue;
    for (const r of rows) {
      if (!r || typeof r.id !== "string") continue;
      let id = r.id;
      // singleton tables are keyed by the current user id
      if (t === "profiles" || t === "user_preferences") id = currentUser;
      put(t as TableName, { ...(r as never as Record<string, unknown>), id } as never);
    }
  }
}

// ── React bindings ─────────────────────────────────────────

export function useRows<T extends TableName>(t: T): TableMap[T][] {
  return useSyncExternalStore(
    subscribe,
    () => all(t),
    () => EMPTY as TableMap[T][],
  );
}
const EMPTY: never[] = [];

export function useRow<T extends TableName>(t: T, id: string | undefined): TableMap[T] | undefined {
  return useSyncExternalStore(
    subscribe,
    () => (id ? get(t, id) : undefined),
    () => undefined,
  );
}

export function useStoreReady() {
  return useSyncExternalStore(
    subscribe,
    () => ready,
    () => false,
  );
}

export function useStoreVersion() {
  return useSyncExternalStore(
    subscribe,
    () => globalVersion,
    () => 0,
  );
}
