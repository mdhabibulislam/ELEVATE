/**
 * Deterministic study-recommendation rules. This is a rule table, not artificial intelligence:
 * every recommendation carries the rule and the recorded evidence that triggered it.
 */

export interface TagStat {
  tag: string;
  correct: number;
  total: number;
}

export interface AdaptiveInput {
  today: string;
  daysRemaining: number | null;
  studyMinutes: number;
  /** lesson scheduled for today, null outside the 56-day core programme */
  todayLesson: { id: string; title: string; minutes: number; completed: boolean } | null;
  /** scheduled before today and never completed, oldest first */
  missedLessons: { id: string; title: string; minutes: number }[];
  tagStats: TagStat[];
  /** unresolved mistake-notebook entries per tag */
  openErrorsByTag: Record<string, number>;
  vocabDue: number;
  vocabLapseRate: number | null;
  missingAssessments: string[];
  /** latest timed reading/listening attempt ended with unanswered questions or automatic submission */
  timePressure: { skill: string; unanswered: number; autoSubmitted: boolean } | null;
  /** resolves a tag to the place where it is taught */
  resolveTag: (tag: string) => { title: string; href: string; minutes: number } | null;
  mockDue: boolean;
}

export interface Recommendation {
  id: string;
  title: string;
  /** the rule + evidence, shown to the user */
  why: string;
  href: string;
  minutes: number;
  priority: number;
  rule: string;
}

export const MIN_EVIDENCE = 5;

export function accuracyBand(pct: number): "reteach" | "revise" | "progress" {
  if (pct < 60) return "reteach";
  if (pct < 80) return "revise";
  return "progress";
}

const label = (tag: string) => tag.split(".").slice(1).join(" ").replace(/-/g, " ") || tag;

export function recommend(input: AdaptiveInput): Recommendation[] {
  const recs: Recommendation[] = [];
  const examSoon = input.daysRemaining !== null && input.daysRemaining <= 14;

  if (input.mockDue) {
    recs.push({
      id: "mock",
      title: "Sit this week's mock examination",
      why: "A full timed mock is scheduled every week. It is the only source of comparable scores for your readiness estimate.",
      href: "/ielts/mock",
      minutes: 180,
      priority: 95,
      rule: "Weekly mock scheduled",
    });
  }

  if (input.todayLesson && !input.todayLesson.completed) {
    recs.push({
      id: `lesson:${input.todayLesson.id}`,
      title: input.todayLesson.title,
      why: "Today's scheduled lesson in the eight-week programme.",
      href: `/ielts/lesson?id=${input.todayLesson.id}`,
      minutes: input.todayLesson.minutes,
      priority: 90,
      rule: "Scheduled lesson",
    });
  }

  for (const skill of input.missingAssessments) {
    recs.push({
      id: `assess:${skill}`,
      title: `Record a ${skill} assessment`,
      why: `There is no timed ${skill} score yet, so an overall estimate cannot be calculated.`,
      href: skill === "writing" ? "/ielts/writing" : skill === "speaking" ? "/ielts/speaking" : "/ielts/mock",
      minutes: skill === "speaking" ? 15 : 60,
      priority: 70,
      rule: "Missing skill assessment",
    });
  }

  if (input.vocabDue > 0) {
    const weak = input.vocabLapseRate !== null && input.vocabLapseRate > 0.3;
    recs.push({
      id: "vocab",
      title: `Review ${input.vocabDue} vocabulary item${input.vocabDue === 1 ? "" : "s"}`,
      why: weak
        ? `${input.vocabDue} due today. ${Math.round(input.vocabLapseRate! * 100)}% of recent reviews were forgotten, so those words return on shorter intervals.`
        : `${input.vocabDue} due today by the spaced-repetition schedule.`,
      href: "/ielts/vocabulary",
      minutes: Math.min(20, Math.max(5, Math.ceil(input.vocabDue / 3))),
      priority: 80,
      rule: weak ? "Weak vocabulary retention" : "Revision due",
    });
  }

  // Performance bands per tag
  const judged = input.tagStats
    .filter((t) => t.total >= MIN_EVIDENCE)
    .map((t) => ({ ...t, pct: (t.correct / t.total) * 100 }))
    .sort((a, b) => a.pct - b.pct);
  let weakShown = 0;
  for (const t of judged) {
    const band = accuracyBand(t.pct);
    if (band === "progress") continue;
    if (weakShown >= (examSoon ? 2 : 3)) break;
    const target = input.resolveTag(t.tag);
    if (!target) continue;
    weakShown++;
    const evidence = `${t.correct}/${t.total} correct (${Math.round(t.pct)}%) on ${label(t.tag)}`;
    recs.push({
      id: `tag:${t.tag}`,
      title: band === "reteach" ? `Relearn: ${target.title}` : `Targeted revision: ${target.title}`,
      why:
        band === "reteach"
          ? `${evidence}. Below 60% – go back to the teaching and foundation practice.`
          : `${evidence}. Between 60% and 79% – targeted revision before moving on.` + (examSoon ? " Prioritised because the exam is within two weeks." : ""),
      href: target.href,
      minutes: target.minutes,
      priority: (band === "reteach" ? 75 : 60) + (examSoon ? 10 : 0),
      rule: band === "reteach" ? "Below 60%" : "60–79%",
    });
  }

  // Repeated grammar errors from the mistake notebook
  const grammar = Object.entries(input.openErrorsByTag)
    .filter(([tag, n]) => tag.startsWith("grammar.") && n >= 3)
    .sort((a, b) => b[1] - a[1])[0];
  if (grammar && !recs.some((r) => r.id === `tag:${grammar[0]}`)) {
    const target = input.resolveTag(grammar[0]);
    if (target) {
      recs.push({
        id: `grammar:${grammar[0]}`,
        title: `Fix a repeated error: ${target.title}`,
        why: `${grammar[1]} unresolved ${label(grammar[0])} mistakes in your notebook. Repeated errors are prioritised over new grammar.`,
        href: target.href,
        minutes: target.minutes,
        priority: 72,
        rule: "Repeated grammar error",
      });
    }
  }

  if (input.timePressure && (input.timePressure.autoSubmitted || input.timePressure.unanswered >= 3)) {
    recs.push({
      id: "timing",
      title: "Timed drill: one passage in 20 minutes",
      why: `Your last timed ${input.timePressure.skill} paper ${input.timePressure.autoSubmitted ? "ran out of time" : `left ${input.timePressure.unanswered} questions unanswered`}. Practise pacing under a strict limit.`,
      href: input.timePressure.skill === "listening" ? "/ielts/listening" : "/ielts/reading",
      minutes: 25,
      priority: 68,
      rule: "Poor time management",
    });
  }

  if (input.missedLessons.length > 0) {
    const m = input.missedLessons[0];
    recs.push({
      id: `missed:${m.id}`,
      title: `Catch up: ${m.title}`,
      why: `${input.missedLessons.length} scheduled lesson${input.missedLessons.length === 1 ? " was" : "s were"} not completed. The oldest is rescheduled into your next free study slot.`,
      href: `/ielts/lesson?id=${m.id}`,
      minutes: m.minutes,
      priority: examSoon ? 40 : 55,
      rule: "Missed lesson",
    });
  }

  recs.sort((a, b) => b.priority - a.priority);

  // Fit to the available study time, always keeping the top item.
  const out: Recommendation[] = [];
  let used = 0;
  for (const r of recs) {
    if (out.length === 0 || used + r.minutes <= input.studyMinutes || r.minutes <= 15) {
      out.push(r);
      used += r.minutes;
    }
  }
  return out;
}
