import { exercises } from "@/content/fitness/exercises";
import { programPhases, weeklyStructure } from "@/content/fitness/program";
import type { Exercise, SessionItem, SessionKey, TrainingMode } from "@/content/types";
import { weekday } from "./dates";
import type { SessionRecord } from "./fitness";
import type { WorkoutSession, WorkoutSet } from "./types";

export const exerciseById = new Map<string, Exercise>(exercises.map((e) => [e.id, e]));

export function sessionPlan(phase: number, mode: TrainingMode, key: SessionKey): SessionItem[] {
  const p = programPhases.find((x) => x.month === phase) ?? programPhases[0];
  return p.sessions[mode][key];
}

export function scheduledSession(date: string) {
  return weeklyStructure[weekday(date) as 0 | 1 | 2 | 3 | 4 | 5 | 6];
}

/** Finished-session history for one exercise, newest first. */
export function exerciseHistory(exerciseId: string, sessions: WorkoutSession[], sets: WorkoutSet[]): (SessionRecord & { sessionId: string })[] {
  const bySession = new Map<string, WorkoutSet[]>();
  for (const s of sets) {
    if (s.exercise_id !== exerciseId) continue;
    if (!bySession.has(s.session_id)) bySession.set(s.session_id, []);
    bySession.get(s.session_id)!.push(s);
  }
  return sessions
    .filter((s) => s.status === "finished" && bySession.has(s.id))
    .sort((a, b) => b.started_at.localeCompare(a.started_at))
    .map((s) => ({
      sessionId: s.id,
      date: s.date,
      rpe: s.rpe,
      pain: s.pain,
      fatigue: s.fatigue,
      sets: bySession
        .get(s.id)!
        .sort((a, b) => a.set_no - b.set_no)
        .map((x) => ({ reps: x.reps, weight_kg: x.weight_kg, skipped: x.skipped })),
    }));
}

export function describeSets(sets: { reps: number | null; weight_kg: number | null; skipped: boolean }[], unit: "reps" | "seconds"): string {
  const done = sets.filter((s) => !s.skipped && s.reps !== null);
  if (done.length === 0) return "No completed sets";
  return done.map((s) => `${s.reps}${unit === "seconds" ? "s" : ""}${s.weight_kg ? ` × ${s.weight_kg} kg` : ""}`).join(" · ");
}

/** Best set of a session for the strength chart: highest load, then most reps. */
export function bestSet(sets: { reps: number | null; weight_kg: number | null; skipped: boolean }[]) {
  const done = sets.filter((s) => !s.skipped && s.reps !== null);
  if (done.length === 0) return null;
  return done.reduce((b, s) => ((s.weight_kg ?? 0) > (b.weight_kg ?? 0) || ((s.weight_kg ?? 0) === (b.weight_kg ?? 0) && (s.reps ?? 0) > (b.reps ?? 0)) ? s : b));
}
