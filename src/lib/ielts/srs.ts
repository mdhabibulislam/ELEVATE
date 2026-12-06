/** Spaced repetition for vocabulary: fixed interval ladder adjusted by recall performance. */
import { addDays } from "../dates";

export const INTERVALS = [1, 3, 7, 14, 30];

export type Recall = "again" | "good" | "easy";

export interface SrsState {
  stage: number;
  due_date: string;
  reviews: number;
  lapses: number;
}

/**
 * again → back to the first interval (and items with repeated lapses stay on short intervals longer)
 * good  → next interval
 * easy  → skip one interval
 */
export function nextReview(prev: SrsState | null, result: Recall, todayDate: string): SrsState {
  const stage = prev?.stage ?? -1;
  const lapses = (prev?.lapses ?? 0) + (result === "again" ? 1 : 0);
  let next: number;
  if (result === "again") next = 0;
  else if (result === "good") next = stage + 1;
  else next = stage + 2;
  next = Math.min(next, INTERVALS.length - 1);
  let days = INTERVALS[Math.max(0, next)];
  // weak retention: shorten the interval for words that keep being forgotten
  if (result !== "again" && lapses >= 3) days = Math.max(1, Math.round(days / 2));
  return { stage: Math.max(0, next), due_date: addDays(todayDate, days), reviews: (prev?.reviews ?? 0) + 1, lapses };
}

export type Mastery = "new" | "learning" | "reviewing" | "mastered";

export function mastery(s: SrsState | null | undefined): Mastery {
  if (!s || s.reviews === 0) return "new";
  if (s.stage <= 1) return "learning";
  if (s.stage < INTERVALS.length - 1) return "reviewing";
  return "mastered";
}
