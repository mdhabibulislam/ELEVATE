/** Weekly reports, built only from recorded rows. Every recommendation names the evidence or rule behind it. */
import { addDays } from "./dates";
import { round1, sevenDayAverage, sortByDate } from "./fitness";
import { overallBand } from "./ielts/scoring";
import { accuracyBand, MIN_EVIDENCE, type TagStat } from "./ielts/adaptive";
import type { ErrorLog, Goal, NutritionLog, RecoveryLog, SkillScore, VocabReview, WeightLog, WorkoutSession, WorkoutSet } from "./types";

export interface Advice {
  text: string;
  evidence: string;
}

export interface FitnessReport {
  weekStart: string;
  weekEnd: string;
  currentWeight: number | null;
  previousWeekWeight: number | null;
  sevenDayAvg: number | null;
  previousSevenDayAvg: number | null;
  weeklyChange: number | null;
  weighIns: number;
  workoutsDone: number;
  workoutsPlanned: number;
  strength: { exercise: string; from: string; to: string }[];
  mealsLoggedDays: number;
  mainMealsEaten: number;
  mainMealsPossible: number;
  avgSleep: number | null;
  recoveryNotes: string[];
  symptoms: string[];
  actions: Advice[];
}

export interface IeltsReport {
  weekStart: string;
  weekEnd: string;
  currentMock: number | null;
  previousMock: number | null;
  mockIncomplete: boolean;
  skills: Record<"listening" | "reading" | "writing" | "speaking", { band: number | null; assessor: string | null }>;
  estimate: number | null;
  confidence: string;
  target: number | null;
  strongest: string | null;
  weakest: string | null;
  repeatedMistakes: { tag: string; count: number }[];
  studyMinutes: number;
  lessonsCompleted: number;
  vocabReviewed: number;
  vocabRetention: number | null;
  plan: Advice[];
}

const inWeek = (d: string, s: string, e: string) => d >= s && d <= e;

export function fitnessReport(
  weekStart: string,
  d: { weights: WeightLog[]; sessions: WorkoutSession[]; sets: WorkoutSet[]; nutrition: NutritionLog[]; recovery: RecoveryLog[]; goal: Goal | undefined; exerciseName: (id: string) => string },
): FitnessReport {
  const weekEnd = addDays(weekStart, 6);
  const prevEnd = addDays(weekStart, -1);
  const weights = sortByDate(d.weights);
  const thisWeek = weights.filter((w) => inWeek(w.date, weekStart, weekEnd));
  const lastWeek = weights.filter((w) => inWeek(w.date, addDays(weekStart, -7), prevEnd));
  const avg = thisWeek.length ? sevenDayAverage(weights, weekEnd) : null;
  const prevAvg = lastWeek.length ? sevenDayAverage(weights, prevEnd) : null;
  const sessions = d.sessions.filter((s) => s.status === "finished" && s.session_key !== "mobility");
  const done = sessions.filter((s) => inWeek(s.date, weekStart, weekEnd));
  const before = sessions.filter((s) => s.date < weekStart);
  const best = (list: WorkoutSession[], ex: string) => {
    const ids = new Set(list.map((s) => s.id));
    const all = d.sets.filter((s) => ids.has(s.session_id) && s.exercise_id === ex && !s.skipped && s.reps !== null);
    if (!all.length) return null;
    return all.reduce((b, s) => ((s.weight_kg ?? 0) > (b.weight_kg ?? 0) || ((s.weight_kg ?? 0) === (b.weight_kg ?? 0) && (s.reps ?? 0) > (b.reps ?? 0)) ? s : b));
  };
  const fmt = (s: { reps: number | null; weight_kg: number | null }) => `${s.reps}${s.weight_kg ? ` × ${s.weight_kg} kg` : " reps"}`;
  const strength: FitnessReport["strength"] = [];
  for (const ex of new Set(d.sets.filter((s) => done.some((x) => x.id === s.session_id)).map((s) => s.exercise_id))) {
    const now = best(done, ex);
    const prev = best(before, ex);
    if (now && prev && ((now.weight_kg ?? 0) > (prev.weight_kg ?? 0) || ((now.weight_kg ?? 0) === (prev.weight_kg ?? 0) && (now.reps ?? 0) > (prev.reps ?? 0)))) strength.push({ exercise: d.exerciseName(ex), from: fmt(prev), to: fmt(now) });
  }
  const meals = d.nutrition.filter((n) => inWeek(n.date, weekStart, weekEnd) && n.completed);
  const main = meals.filter((n) => ["breakfast", "lunch", "dinner"].includes(n.slot)).length;
  const mealDays = new Set(meals.map((m) => m.date)).size;
  const rec = d.recovery.filter((r) => inWeek(r.date, weekStart, weekEnd));
  const sleeps = rec.map((r) => r.sleep_hours).filter((x): x is number => x !== null);
  const symptoms = [...new Set(rec.flatMap((r) => r.symptoms))];
  const weeklyChange = avg !== null && prevAvg !== null ? avg - prevAvg : null;
  const plannedPerWeek = d.goal ? ((d.goal.target - d.goal.baseline) / Math.max(1, (Date.parse(d.goal.target_date) - Date.parse(d.goal.start_date)) / 86400000)) * 7 : null;

  const actions: Advice[] = [];
  if (symptoms.length) actions.push({ text: "See a doctor before increasing food or training load.", evidence: `Symptoms logged this week: ${symptoms.join(", ")}.` });
  if (thisWeek.length < 4) actions.push({ text: "Weigh in on at least four mornings next week.", evidence: `${thisWeek.length} weigh-in${thisWeek.length === 1 ? "" : "s"} recorded; averages are unreliable below four.` });
  if (done.length < 3) actions.push({ text: "Protect all three training days next week.", evidence: `${done.length} of 3 planned sessions were finished.` });
  if (mealDays > 0 && main < mealDays * 3 * 0.8) actions.push({ text: "Close the gap on main meals before changing the plan.", evidence: `${main} of ${mealDays * 3} main meals were marked eaten on the ${mealDays} logged days.` });
  if (mealDays === 0) actions.push({ text: "Tick off meals as you eat them so intake can be reviewed.", evidence: "No meals were logged this week." });
  if (weeklyChange !== null && plannedPerWeek !== null && !symptoms.length) {
    if (weeklyChange < plannedPerWeek * 0.5) actions.push({ text: "Review meal completion and sleep; consider one extra snack. Do not jump to large increases.", evidence: `7-day average changed ${round1(weeklyChange)} kg against ${round1(plannedPerWeek)} kg planned.` });
    else if (weeklyChange > plannedPerWeek * 1.6) actions.push({ text: "No extra food needed; keep training consistent.", evidence: `7-day average changed ${round1(weeklyChange)} kg against ${round1(plannedPerWeek)} kg planned.` });
  }
  if (sleeps.length && sleeps.reduce((a, b) => a + b, 0) / sleeps.length < 7) actions.push({ text: "Aim for 7–9 hours of sleep.", evidence: `Average logged sleep was ${round1(sleeps.reduce((a, b) => a + b, 0) / sleeps.length)} hours.` });
  if (!actions.length) actions.push({ text: "Keep the current plan.", evidence: "Training, logging and weight trend were all in line with the plan this week." });

  return {
    weekStart,
    weekEnd,
    currentWeight: thisWeek.at(-1)?.weight_kg ?? null,
    previousWeekWeight: lastWeek.at(-1)?.weight_kg ?? null,
    sevenDayAvg: avg !== null ? round1(avg) : null,
    previousSevenDayAvg: prevAvg !== null ? round1(prevAvg) : null,
    weeklyChange: weeklyChange !== null ? round1(weeklyChange) : null,
    weighIns: thisWeek.length,
    workoutsDone: done.length,
    workoutsPlanned: 3,
    strength,
    mealsLoggedDays: mealDays,
    mainMealsEaten: main,
    mainMealsPossible: mealDays * 3,
    avgSleep: sleeps.length ? round1(sleeps.reduce((a, b) => a + b, 0) / sleeps.length) : null,
    recoveryNotes: rec.map((r) => r.notes).filter(Boolean),
    symptoms,
    actions,
  };
}

export function ieltsReport(
  weekStart: string,
  d: { scores: SkillScore[]; errors: ErrorLog[]; reviews: VocabReview[]; study: Map<string, number>; lessonsCompleted: number; tagStats: TagStat[]; goal: Goal | undefined; readiness: { overall: number | null; confidence: string; strongest: string | null; weakest: string | null; missing: string[] }; tagTitle: (tag: string) => string | null },
): IeltsReport {
  const weekEnd = addDays(weekStart, 6);
  const groups = new Map<string, { date: string; b: Partial<Record<string, number>>; a: Partial<Record<string, string>> }>();
  d.scores.filter((s) => s.mock_group).forEach((s) => {
    const g = groups.get(s.mock_group!) ?? { date: s.date, b: {}, a: {} };
    g.b[s.skill] = s.band;
    g.a[s.skill] = s.assessor;
    if (s.date < g.date) g.date = s.date;
    groups.set(s.mock_group!, g);
  });
  const ordered = [...groups.values()].sort((x, y) => x.date.localeCompare(y.date));
  const thisMock = ordered.filter((g) => inWeek(g.date, weekStart, weekEnd)).at(-1);
  const prior = ordered.filter((g) => g.date < weekStart && overallBand(g.b) !== null).at(-1);
  const skills = Object.fromEntries((["listening", "reading", "writing", "speaking"] as const).map((k) => [k, { band: thisMock?.b[k] ?? null, assessor: thisMock?.a[k] ?? null }])) as IeltsReport["skills"];
  const weekErrors = d.errors.filter((e) => inWeek(e.at.slice(0, 10), weekStart, weekEnd));
  const counts = new Map<string, number>();
  weekErrors.forEach((e) => counts.set(e.tag, (counts.get(e.tag) ?? 0) + 1));
  const repeated = [...counts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([tag, count]) => ({ tag, count }));
  let minutes = 0;
  for (let i = 0; i < 7; i++) minutes += d.study.get(addDays(weekStart, i)) ?? 0;
  const reviewed = d.reviews.filter((r) => r.last_reviewed_at && inWeek(r.last_reviewed_at.slice(0, 10), weekStart, weekEnd));
  const retention = reviewed.length >= 5 ? Math.round((reviewed.filter((r) => r.last_result !== "again").length / reviewed.length) * 100) : null;

  const plan: Advice[] = [];
  if (!thisMock) plan.push({ text: "Sit a full timed mock next week.", evidence: "No mock examination was recorded this week." });
  else if (overallBand(thisMock.b) === null) plan.push({ text: "Complete and assess the missing papers of this week's mock.", evidence: `Unassessed: ${(["listening", "reading", "writing", "speaking"] as const).filter((k) => thisMock.b[k] === undefined).join(", ")}.` });
  d.readiness.missing.forEach((m) => plan.push({ text: `Record a timed ${m} assessment.`, evidence: `No comparable ${m} score exists, so no overall estimate can be given.` }));
  const weak = d.tagStats.filter((t) => t.total >= MIN_EVIDENCE).map((t) => ({ ...t, pct: Math.round((t.correct / t.total) * 100) })).sort((a, b) => a.pct - b.pct).slice(0, 3);
  for (const t of weak) {
    const band = accuracyBand(t.pct);
    if (band === "progress") continue;
    plan.push({ text: `${band === "reteach" ? "Relearn" : "Revise"}: ${d.tagTitle(t.tag) ?? t.tag}.`, evidence: `${t.correct}/${t.total} correct (${t.pct}%) — rule: ${band === "reteach" ? "below 60% → reteach" : "60–79% → targeted revision"}.` });
  }
  repeated.filter((r) => r.tag.startsWith("grammar.")).slice(0, 1).forEach((r) => plan.push({ text: `Prioritise grammar: ${d.tagTitle(r.tag) ?? r.tag}.`, evidence: `${r.count} mistakes in this area this week — rule: repeated grammar error.` }));
  if (retention !== null && retention < 70) plan.push({ text: "Keep daily vocabulary reviews short and regular.", evidence: `${retention}% of this week's reviews were recalled; forgotten words return on shorter intervals.` });
  if (minutes < 420) plan.push({ text: "Raise study time towards your daily budget.", evidence: `${minutes} minutes recorded this week.` });
  if (!plan.length) plan.push({ text: "Continue the programme as scheduled.", evidence: "No rule was triggered by this week's recorded results." });

  return {
    weekStart,
    weekEnd,
    currentMock: thisMock ? overallBand(thisMock.b) : null,
    previousMock: prior ? overallBand(prior.b) : null,
    mockIncomplete: Boolean(thisMock && overallBand(thisMock.b) === null),
    skills,
    estimate: d.readiness.overall,
    confidence: d.readiness.confidence,
    target: d.goal?.target ?? null,
    strongest: d.readiness.strongest,
    weakest: d.readiness.weakest,
    repeatedMistakes: repeated,
    studyMinutes: minutes,
    lessonsCompleted: d.lessonsCompleted,
    vocabReviewed: reviewed.length,
    vocabRetention: retention,
    plan,
  };
}
