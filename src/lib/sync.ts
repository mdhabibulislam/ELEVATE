"use client";
/**
 * Offline synchronisation.
 * push: upsert locally-changed rows (idempotent – ids are stable, so retries cannot create duplicates)
 * pull: fetch rows whose server-side `synced_at` is newer than the stored cursor
 * files: upload blobs that were saved while offline
 */
import { useSyncExternalStore } from "react";
import * as store from "./store";
import { BUCKET, supabase } from "./supabase";
import { SYNC_TABLES, type BaseRow, type TableName } from "./types";

export interface SyncState {
  status: "local-only" | "idle" | "syncing" | "offline" | "error";
  lastSyncedAt: string | null;
  error: string | null;
}

let state: SyncState = { status: "local-only", lastSyncedAt: null, error: null };
const subs = new Set<() => void>();
function set(next: Partial<SyncState>) {
  state = { ...state, ...next };
  subs.forEach((s) => s());
}
export function useSyncState() {
  return useSyncExternalStore(
    (l) => {
      subs.add(l);
      return () => subs.delete(l);
    },
    () => state,
    () => state,
  );
}

let running = false;
let again = false;
let timer: ReturnType<typeof setTimeout> | null = null;

export function scheduleSync(delay = 2500) {
  if (!supabase()) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void syncNow(), delay);
}

export async function syncNow(): Promise<boolean> {
  const sb = supabase();
  if (!sb || !store.isReady()) return false;
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    set({ status: "offline" });
    return false;
  }
  if (running) {
    again = true;
    return false;
  }
  running = true;
  set({ status: "syncing", error: null });
  try {
    for (const t of SYNC_TABLES) {
      // push
      const rows = store.dirtyRows(t);
      for (let i = 0; i < rows.length; i += 200) {
        const chunk = rows.slice(i, i + 200);
        const { error } = await sb.from(t).upsert(chunk as never[], { onConflict: "id" });
        if (error) throw new Error(`${t}: ${error.message}`);
        store.markClean(t, chunk);
      }
      // pull
      const cursorKey = `cursor:${t}`;
      let cursor = (await store.kvGet<string>(cursorKey)) ?? "1970-01-01T00:00:00Z";
      for (;;) {
        const { data, error } = await sb
          .from(t)
          .select("*")
          .gt("synced_at", cursor)
          .order("synced_at", { ascending: true })
          .limit(500);
        if (error) throw new Error(`${t}: ${error.message}`);
        if (!data || data.length === 0) break;
        store.mergeRemote(t as TableName, data as unknown as BaseRow[]);
        cursor = (data[data.length - 1] as { synced_at: string }).synced_at;
        await store.kvSet(cursorKey, cursor);
        if (data.length < 500) break;
      }
    }
    await uploadPendingFiles();
    set({ status: "idle", lastSyncedAt: new Date().toISOString() });
    return true;
  } catch (e) {
    set({ status: navigator.onLine ? "error" : "offline", error: e instanceof Error ? e.message : String(e) });
    return false;
  } finally {
    running = false;
    if (again) {
      again = false;
      scheduleSync(500);
    }
  }
}

// ── private files ──────────────────────────────────────────

const PENDING = "pending-uploads";

/** Save a private file. It is kept on the device and uploaded to the private bucket when online. */
export async function saveFile(path: string, blob: Blob) {
  await store.blobPut(path, blob);
  if (supabase()) {
    const pending = (await store.kvGet<string[]>(PENDING)) ?? [];
    if (!pending.includes(path)) await store.kvSet(PENDING, [...pending, path]);
    scheduleSync(500);
  }
}

async function uploadPendingFiles() {
  const sb = supabase();
  if (!sb) return;
  const pending = (await store.kvGet<string[]>(PENDING)) ?? [];
  const left: string[] = [];
  for (const path of pending) {
    const blob = await store.blobGet(path);
    if (!blob) continue;
    const { error } = await sb.storage.from(BUCKET).upload(path, blob, { upsert: true, contentType: blob.type });
    if (error) left.push(path);
    // large files are not kept twice: once uploaded they are streamed back through signed URLs
    else if (blob.size > 8 * 1024 * 1024) await store.blobDelete(path);
  }
  await store.kvSet(PENDING, left);
}

/** Returns a URL for a private file: a local object URL when available, otherwise a short-lived signed URL. */
export async function fileUrl(path: string): Promise<string | null> {
  const local = await store.blobGet(path);
  if (local) return URL.createObjectURL(local);
  const sb = supabase();
  if (!sb) return null;
  const { data } = await sb.storage.from(BUCKET).createSignedUrl(path, 3600);
  return data?.signedUrl ?? null;
}

export async function deleteFile(path: string) {
  await store.blobDelete(path);
  const sb = supabase();
  if (sb) await sb.storage.from(BUCKET).remove([path]);
}

export function startSyncLoop() {
  if (!supabase()) return () => {};
  set({ status: "idle" });
  const off = store.onLocalWrite(() => scheduleSync());
  const onOnline = () => void syncNow();
  const onVisible = () => document.visibilityState === "visible" && scheduleSync(300);
  window.addEventListener("online", onOnline);
  const onOffline = () => set({ status: "offline" });
  window.addEventListener("offline", onOffline);
  document.addEventListener("visibilitychange", onVisible);
  const iv = setInterval(() => document.visibilityState === "visible" && void syncNow(), 5 * 60 * 1000);
  void syncNow();
  return () => {
    off();
    window.removeEventListener("online", onOnline);
    window.removeEventListener("offline", onOffline);
    if (timer) { clearTimeout(timer); timer = null; }
    document.removeEventListener("visibilitychange", onVisible);
    clearInterval(iv);
  };
}
