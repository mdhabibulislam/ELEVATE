"use client";
import { useEffect, useMemo, useState } from "react";
import * as store from "./store";
import { localDate, today } from "./dates";
import { readiness, type ScoreInput } from "./ielts/readiness";

/** Re-renders on an interval; time-based UI derives from stored timestamps, never from a counter. */
export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const iv = setInterval(tick, intervalMs);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      clearInterval(iv);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [intervalMs]);
  return now;
}

/** Today's date in the user's timezone, updating when the day rolls over. */
export function useToday(): string {
  const now = useNow(60_000);
  return useMemo(() => localDate(new Date(now)), [now]);
}

export function useReadiness() {
  const scores = store.useRows("skill_scores");
  return useMemo(() => readiness(scores as ScoreInput[]), [scores]);
}

/** Recorded study minutes per local date: lesson time, submitted test papers and submitted writing. */
export function useStudyMinutes(): Map<string, number> {
  const lessons = store.useRows("lesson_attempts");
  const attempts = store.useRows("test_attempts");
  const writing = store.useRows("writing_submissions");
  return useMemo(() => {
    const m = new Map<string, number>();
    const add = (iso: string | null, min: number) => {
      if (!iso || !(min > 0)) return;
      const d = localDate(new Date(iso));
      m.set(d, (m.get(d) ?? 0) + Math.round(min));
    };
    lessons.forEach((l) => add(l.completed_at ?? l.updated_at, l.minutes));
    attempts.filter((a) => a.submitted_at).forEach((a) => add(a.submitted_at, (Date.parse(a.submitted_at!) - Date.parse(a.started_at)) / 60000));
    writing.filter((w) => w.submitted_at && !w.attempt_id).forEach((w) => add(w.submitted_at, Math.min(60, (Date.parse(w.submitted_at!) - Date.parse(w.started_at)) / 60000)));
    return m;
  }, [lessons, attempts, writing]);
}

export { today };
