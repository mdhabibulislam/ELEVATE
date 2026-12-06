/** Pure fitness calculations. Everything is derived from recorded values only. */
import { addDays, diffDays } from "./dates";

export interface WeightPoint {
  date: string;
  weight_kg: number;
}

export function bmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

/** CDC adult BMI categories (adults 20+). */
export function bmiCategory(v: number): "Underweight" | "Healthy weight" | "Overweight" | "Obesity" {
  if (v < 18.5) return "Underweight";
  if (v < 25) return "Healthy weight";
  if (v < 30) return "Overweight";
  return "Obesity";
}

export const round1 = (n: number) => Math.round(n * 10) / 10;
export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function sortByDate<T extends { date: string }>(rows: T[]): T[] {
  return [...rows].sort((a, b) => a.date.localeCompare(b.date));
}

/** Mean of all measurements in the 7 calendar days ending on `end` (inclusive). Null when there are none. */
export function sevenDayAverage(logs: WeightPoint[], end: string): number | null {
  const start = addDays(end, -6);
  const win = logs.filter((l) => l.date >= start && l.date <= end);
  if (win.length === 0) return null;
  return win.reduce((s, l) => s + l.weight_kg, 0) / win.length;
}

export interface WeightStats {
  baseline: number;
  target: number;
  latest: WeightPoint | null;
  previous: WeightPoint | null;
  changeFromPrevious: number | null;
  gained: number | null;
  remaining: number | null;
  /** actual percentage, may be negative or above 100 */
  progressPct: number | null;
  /** clamped 0–100 for progress bars */
  progressClamped: number;
  sevenDayAvg: number | null;
  avgWeeklyChange: number | null;
}

export function weightStats(logsIn: WeightPoint[], baseline: number, target: number, todayDate: string): WeightStats {
  const logs = sortByDate(logsIn);
  const latest = logs.at(-1) ?? null;
  const previous = logs.length > 1 ? logs[logs.length - 2] : null;
  const gained = latest ? latest.weight_kg - baseline : null;
  const planned = target - baseline;
  const progressPct = gained !== null && planned !== 0 ? (gained / planned) * 100 : null;
  return {
    baseline,
    target,
    latest,
    previous,
    changeFromPrevious: latest && previous ? latest.weight_kg - previous.weight_kg : null,
    gained,
    remaining: latest ? target - latest.weight_kg : null,
    progressPct,
    progressClamped: clamp(progressPct ?? 0, 0, 100),
    sevenDayAvg: latest ? sevenDayAverage(logs, todayDate) : null,
    avgWeeklyChange: trend(logs, todayDate, 28)?.perWeek ?? null,
  };
}

/** Rolling 7-day average for every logged day. */
export function rollingSeries(logsIn: WeightPoint[]): { date: string; weight: number; avg: number }[] {
  const logs = sortByDate(logsIn);
  return logs.map((l) => ({ date: l.date, weight: l.weight_kg, avg: round1(sevenDayAverage(logs, l.date) ?? l.weight_kg) }));
}

export interface Trend {
  perDay: number;
  perWeek: number;
  /** standard error of the daily slope */
  se: number;
  n: number;
  spanDays: number;
  intercept: number;
  originDate: string;
}

/**
 * Least-squares trend over the last `windowDays`.
 * Requires at least 6 measurements spanning at least 14 days – otherwise there is not enough data and null is returned.
 */
export function trend(logsIn: WeightPoint[], end: string, windowDays: number): Trend | null {
  const start = addDays(end, -windowDays + 1);
  const logs = sortByDate(logsIn).filter((l) => l.date >= start && l.date <= end);
  if (logs.length < 6) return null;
  const origin = logs[0].date;
  const xs = logs.map((l) => diffDays(l.date, origin));
  const span = xs[xs.length - 1];
  if (span < 14) return null;
  const ys = logs.map((l) => l.weight_kg);
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    sxx += (xs[i] - mx) ** 2;
    sxy += (xs[i] - mx) * (ys[i] - my);
  }
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  let sse = 0;
  for (let i = 0; i < n; i++) sse += (ys[i] - (intercept + slope * xs[i])) ** 2;
  const se = n > 2 ? Math.sqrt(sse / (n - 2) / sxx) : 0;
  return { perDay: slope, perWeek: slope * 7, se, n, spanDays: span, intercept, originDate: origin };
}

export interface Forecast {
  status: "insufficient-data" | "not-gaining" | "estimate";
  /** central estimate – uncertain */
  date?: string;
  earliest?: string;
  latest?: string | null;
  perWeek?: number;
}

/** Uncertain target-date estimate from the recent trend. Never a guarantee. */
export function forecastTargetDate(logs: WeightPoint[], target: number, todayDate: string): Forecast {
  const t = trend(logs, todayDate, 42);
  if (!t) return { status: "insufficient-data" };
  const avg = sevenDayAverage(logs, todayDate) ?? sortByDate(logs).at(-1)!.weight_kg;
  const remaining = target - avg;
  if (remaining <= 0) return { status: "estimate", date: todayDate, earliest: todayDate, latest: todayDate, perWeek: t.perWeek };
  if (t.perDay <= 0.005) return { status: "not-gaining", perWeek: t.perWeek };
  const days = (rate: number) => Math.ceil(remaining / rate);
  const fast = t.perDay + t.se;
  const slow = t.perDay - t.se;
  return {
    status: "estimate",
    date: addDays(todayDate, days(t.perDay)),
    earliest: addDays(todayDate, days(fast)),
    latest: slow > 0.005 ? addDays(todayDate, days(slow)) : null,
    perWeek: t.perWeek,
  };
}

/** Planned weight on a date: straight line between baseline (start) and target (target date). A planning line, not a prediction. */
export function plannedWeight(date: string, start: string, end: string, baseline: number, target: number): number {
  const total = Math.max(1, diffDays(end, start));
  const t = clamp(diffDays(date, start) / total, 0, 1);
  return baseline + (target - baseline) * t;
}

export interface Milestone {
  month: number;
  date: string;
  target: number;
}

export interface AdaptiveReview {
  status: "insufficient-data" | "paused-symptoms" | "on-plan" | "behind" | "ahead" | "rapid-change";
  actualPerWeek?: number;
  plannedPerWeek?: number;
  messages: string[];
}

export const CONCERNING_SYMPTOMS = ["swelling", "chest pain", "persistent pain", "dizziness", "shortness of breath", "digestive problems", "other concerning symptom"];

/**
 * Two-weekly review: compares the 7-day average now with the 7-day average 14 days ago.
 * Suggestions are prompts to review habits – calorie targets are never escalated automatically.
 */
export function adaptiveReview(
  logs: WeightPoint[],
  todayDate: string,
  plan: { start: string; end: string; baseline: number; target: number },
  recentSymptoms: string[],
): AdaptiveReview {
  if (recentSymptoms.length > 0) {
    return {
      status: "paused-symptoms",
      messages: [
        `You reported: ${recentSymptoms.join(", ")}. Automated progression suggestions are paused.`,
        "Please have this assessed by a doctor before continuing to push food intake or training load.",
      ],
    };
  }
  const now = sevenDayAverage(logs, todayDate);
  const before = sevenDayAverage(logs, addDays(todayDate, -14));
  const nNow = logs.filter((l) => l.date > addDays(todayDate, -7) && l.date <= todayDate).length;
  const nBefore = logs.filter((l) => l.date > addDays(todayDate, -21) && l.date <= addDays(todayDate, -14)).length;
  if (now === null || before === null || nNow < 3 || nBefore < 3) {
    return {
      status: "insufficient-data",
      messages: ["A two-week review needs at least 3 weigh-ins in each of the two comparison weeks. Keep logging your morning weight."],
    };
  }
  const actualPerWeek = (now - before) / 2;
  const plannedPerWeek = ((plan.target - plan.baseline) / Math.max(1, diffDays(plan.end, plan.start))) * 7;
  const base = { actualPerWeek, plannedPerWeek };
  if (Math.abs(actualPerWeek) > 1) {
    return {
      ...base,
      status: "rapid-change",
      messages: [
        `Your 7-day average changed by ${round1(actualPerWeek)} kg per week, which is unusually fast.`,
        "Sudden weight change can have causes other than food intake. Automated suggestions are paused – consider a medical check, especially with swelling, pain or feeling unwell.",
      ],
    };
  }
  if (actualPerWeek < plannedPerWeek * 0.5) {
    return {
      ...base,
      status: "behind",
      messages: [
        `7-day average is rising ${round1(actualPerWeek)} kg/week against a planned ${round1(plannedPerWeek)} kg/week.`,
        "Review meal completion first: missed meals and snacks are the most common cause.",
        "Check sleep and recovery logs, then consider adding one energy-dense snack. If you are eating the full plan and still not gaining, discuss it with a doctor or dietitian rather than forcing larger increases.",
      ],
    };
  }
  if (actualPerWeek > plannedPerWeek * 1.6) {
    return {
      ...base,
      status: "ahead",
      messages: [
        `7-day average is rising ${round1(actualPerWeek)} kg/week against a planned ${round1(plannedPerWeek)} kg/week.`,
        "Gaining much faster than planned usually means a larger share of fat gain. There is no need to add food; keep training consistent.",
      ],
    };
  }
  return { ...base, status: "on-plan", messages: [`7-day average is rising ${round1(actualPerWeek)} kg/week, in line with the plan (${round1(plannedPerWeek)} kg/week). No change suggested.`] };
}

// ── Progressive overload ───────────────────────────────────

export interface SetRecord {
  reps: number | null;
  weight_kg: number | null;
  skipped: boolean;
}
export interface SessionRecord {
  date: string;
  rpe: number | null;
  pain: boolean;
  fatigue: "normal" | "high" | null;
  sets: SetRecord[];
}

export interface ProgressionAdvice {
  action: "increase" | "hold" | "reduce" | "no-data";
  reason: string;
}

/**
 * Suggest progression only when the two most recent sessions justify it:
 * every prescribed set completed at the top of the rep range, effort ≤ 8/10, no pain and no high fatigue.
 */
export function progressionAdvice(history: SessionRecord[], target: { sets: number; repMax: number }, loadable: boolean): ProgressionAdvice {
  const recent = [...history].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);
  if (recent.length === 0) return { action: "no-data", reason: "No previous session recorded for this exercise yet. Start light and learn the movement." };
  const last = recent[0];
  if (last.pain) return { action: "reduce", reason: "Pain was reported in the last session. Do not increase. Reduce the load or use an alternative, and have persistent pain checked." };
  if (last.fatigue === "high") return { action: "hold", reason: "High fatigue was reported last session. Repeat the same load until recovery is normal." };
  const top = (s: SessionRecord) => {
    const done = s.sets.filter((x) => !x.skipped && x.reps !== null);
    return done.length >= target.sets && done.every((x) => (x.reps ?? 0) >= target.repMax);
  };
  if (recent.length < 2) return { action: "hold", reason: "Only one session recorded. Progression is suggested after two consistent sessions." };
  const effortOk = recent.every((s) => s.rpe === null || s.rpe <= 8);
  const clean = recent.every((s) => !s.pain && s.fatigue !== "high");
  if (recent.every(top) && effortOk && clean) {
    return {
      action: "increase",
      reason: loadable
        ? "All sets reached the top of the rep range in your last two sessions with manageable effort. Add the smallest available weight increase."
        : "All sets reached the top of the rep range in your last two sessions. Move to a harder variation or add 1–2 reps per set.",
    };
  }
  if (!effortOk) return { action: "hold", reason: "Effort was rated above 8/10 recently. Stay at this level until it feels more controlled." };
  return { action: "hold", reason: "Keep the same load and aim to add a rep to each set until every set reaches the top of the range." };
}

// ── Nutrition estimate ─────────────────────────────────────

export interface NutritionEstimate {
  /** null when age / sex / height / weight are missing – no number is invented */
  maintenance: [number, number] | null;
  target: [number, number] | null;
  protein: [number, number] | null;
  missing: string[];
  method: string;
}

/**
 * Mifflin–St Jeor resting energy estimate × a light-to-moderate activity factor (1.4–1.6), then +300–500 kcal.
 * Presented as a range because prediction equations carry roughly ±10% individual error.
 */
export function nutritionEstimate(p: { age: number | null; sex: string; height_cm: number | null }, weightKg: number | null): NutritionEstimate {
  const missing: string[] = [];
  if (!p.age) missing.push("age");
  if (p.sex !== "male" && p.sex !== "female") missing.push("sex");
  if (!p.height_cm) missing.push("height");
  if (!weightKg) missing.push("current weight");
  const protein: [number, number] | null = weightKg ? [Math.round(weightKg * 1.6), Math.round(weightKg * 2.0)] : null;
  const method = "Mifflin–St Jeor resting estimate × activity factor 1.4–1.6, plus a 300–500 kcal surplus. Protein 1.6–2.0 g per kg body weight.";
  if (missing.length > 0) return { maintenance: null, target: null, protein, missing, method };
  const rmr = 10 * weightKg! + 6.25 * p.height_cm! - 5 * p.age! + (p.sex === "male" ? 5 : -161);
  const r50 = (n: number) => Math.round(n / 50) * 50;
  const lo = r50(rmr * 1.4);
  const hi = r50(rmr * 1.6);
  return { maintenance: [lo, hi], target: [lo + 300, hi + 500], protein, missing, method };
}

/** Which program month (1–6) a date falls in, relative to the goal start date. */
export function phaseForDate(date: string, start: string): number {
  const d = diffDays(date, start);
  if (d < 0) return 1;
  return clamp(Math.floor(d / 30.4375) + 1, 1, 6);
}
