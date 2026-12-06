"use client";
/** Small write helpers shared by several screens. */
import * as store from "./store";
import { today } from "./dates";
import type { ErrorLog, SkillScore, TaskStatus } from "./types";

export function setTask(date: string, key: string, status: TaskStatus, extra: { rescheduled_time?: string | null; snoozed_until?: string | null } = {}) {
  const id = store.naturalId("daily_tasks", `${date}|${key}`);
  const cur = store.get("daily_tasks", id);
  store.put("daily_tasks", {
    id,
    date,
    key,
    status,
    rescheduled_time: extra.rescheduled_time !== undefined ? extra.rescheduled_time : (cur?.rescheduled_time ?? null),
    snoozed_until: extra.snoozed_until ?? null,
    completed_at: status === "done" ? store.nowIso() : null,
  });
  store.put("task_completions", { date, key, action: extra.rescheduled_time ? "rescheduled" : status, at: store.nowIso() });
}

/** Mark a timeline task done only if it has not been handled already. */
export function completeTask(key: string, date = today()) {
  const id = store.naturalId("daily_tasks", `${date}|${key}`);
  if (store.get("daily_tasks", id)?.status === "done") return;
  setTask(date, key, "done");
}

/** One primary measurement per local calendar day; edits are kept in the row's history. */
export function logWeight(date: string, weightKg: number, notes: string) {
  const id = store.naturalId("weight_logs", date);
  const cur = store.get("weight_logs", id);
  const history = cur && cur.weight_kg !== weightKg ? [...cur.history, { weight_kg: cur.weight_kg, at: cur.updated_at }] : (cur?.history ?? []);
  store.put("weight_logs", { id, date, weight_kg: weightKg, notes, history });
  if (date === today()) completeTask("weigh", date);
}

export function logError(e: Omit<ErrorLog, "id" | "user_id" | "created_at" | "updated_at" | "deleted_at" | "resolved" | "at" | "note"> & { note?: string }) {
  const id = store.naturalId("error_logs", `${e.source}|${e.question_id}`);
  store.put("error_logs", { ...e, id, note: e.note ?? store.get("error_logs", id)?.note ?? "", resolved: false, at: store.nowIso() });
}

export function recordSkillScore(s: Omit<SkillScore, "id" | "user_id" | "created_at" | "updated_at" | "deleted_at">, key: string) {
  store.put("skill_scores", { ...s, id: store.naturalId("skill_scores", key) });
}

export function download(filename: string, content: string | Blob, mime = "application/json") {
  const blob = typeof content === "string" ? new Blob([content], { type: mime }) : content;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const esc = (v: unknown) => {
    const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}
