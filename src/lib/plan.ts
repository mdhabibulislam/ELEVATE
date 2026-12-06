/** Builds the daily timeline from the user's schedule, the training week and the IELTS calendar. */
import { addDays, diffDays, minutesOf, weekday } from "./dates";
import type { DailyTask, Goal, Schedule, TaskCategory, TaskStatus } from "./types";
import { weeklyStructure } from "@/content/fitness/program";
import { lessons } from "./ielts/content";

export interface TaskDef {
  key: string;
  time: string;
  title: string;
  detail: string;
  category: TaskCategory;
  minutes: number;
  href: string;
  /** label of the main action button */
  action: string;
}

export interface TimelineItem extends TaskDef {
  status: TaskStatus;
  snoozed_until: string | null;
  originalTime: string;
}

/** Lesson scheduled for a date (56-day core programme), or a revision marker for the remaining days. */
export function ieltsDay(date: string, goal: Goal | undefined): { kind: "none" } | { kind: "lesson"; index: number; week: number; day: number } | { kind: "revision"; n: number } {
  if (!goal) return { kind: "none" };
  const i = diffDays(date, goal.start_date);
  if (i < 0 || date > goal.target_date) return { kind: "none" };
  if (i < lessons.length) return { kind: "lesson", index: i, week: Math.floor(i / 7) + 1, day: (i % 7) + 1 };
  return { kind: "revision", n: i - lessons.length + 1 };
}

export function lessonDate(index: number, goal: Goal): string {
  return addDays(goal.start_date, index);
}

export function buildDay(date: string, s: Schedule, weightGoal: Goal | undefined, ieltsGoal: Goal | undefined): TaskDef[] {
  const tasks: TaskDef[] = [];
  const fitnessActive = weightGoal && date >= weightGoal.start_date;
  if (fitnessActive) {
    tasks.push({ key: "weigh", time: s.weigh, title: "Morning weight check-in", detail: "After waking, before eating", category: "weight", minutes: 2, href: "/today#weight", action: "Log weight" });
    tasks.push({ key: "breakfast", time: s.breakfast, title: "Breakfast", detail: "See today's meal plan", category: "meal", minutes: 20, href: "/fitness/nutrition", action: "Open meal" });
    const day = weeklyStructure[weekday(date) as 0 | 1 | 2 | 3 | 4 | 5 | 6];
    if (day.session === "rest") {
      tasks.push({ key: "rest", time: s.workout, title: "Rest day", detail: "No training. Eat and sleep well.", category: "recovery", minutes: 0, href: "/fitness", action: "Recovery log" });
    } else if (day.session === "recovery") {
      tasks.push({ key: "recovery", time: s.workout, title: "Recovery day", detail: "Easy walk and a quick recovery check", category: "recovery", minutes: 20, href: "/fitness#recovery", action: "Recovery log" });
    } else {
      tasks.push({
        key: "workout",
        time: s.workout,
        title: day.label,
        detail: day.session === "mobility" ? "Light mobility session" : "Resistance training",
        category: "workout",
        minutes: day.session === "mobility" ? 20 : 50,
        href: "/fitness/workout",
        action: "Start",
      });
    }
    tasks.push({ key: "lunch", time: s.lunch, title: "Lunch", detail: "See today's meal plan", category: "meal", minutes: 30, href: "/fitness/nutrition", action: "Open meal" });
    tasks.push({ key: "snack", time: s.snack, title: "Afternoon snack", detail: "Optional, helps reach your intake", category: "meal", minutes: 10, href: "/fitness/nutrition", action: "Open meal" });
    tasks.push({ key: "dinner", time: s.dinner, title: "Dinner", detail: "See today's meal plan", category: "meal", minutes: 30, href: "/fitness/nutrition", action: "Open meal" });
  }

  const ielts = ieltsDay(date, ieltsGoal);
  if (ielts.kind === "lesson") {
    const l = lessons[ielts.index];
    tasks.push({ key: "vocab", time: s.vocab, title: "Vocabulary revision", detail: "Spaced-repetition review", category: "vocab", minutes: 10, href: "/ielts/vocabulary", action: "Review" });
    if (l.isMockDay) {
      tasks.push({ key: "mock", time: s.lesson, title: `Week ${ielts.week} mock examination`, detail: "Full timed test – all four papers", category: "mock", minutes: 180, href: "/ielts/mock", action: "Open" });
      tasks.push({ key: "lesson", time: s.speaking, title: l.title, detail: "Review and error analysis", category: "ielts", minutes: Math.min(l.minutes, 45), href: `/ielts/lesson?id=${l.id}`, action: "Start" });
    } else {
      tasks.push({ key: "lesson", time: s.lesson, title: l.title, detail: `Week ${ielts.week} · Day ${ielts.day} · ${l.skill}`, category: "ielts", minutes: l.minutes, href: `/ielts/lesson?id=${l.id}`, action: "Start" });
      const productive = ielts.day % 2 === 0 ? { t: "Speaking practice", h: "/ielts/speaking" } : { t: "Writing practice", h: "/ielts/writing" };
      tasks.push({ key: "productive", time: s.speaking, title: productive.t, detail: "One timed task with self-assessment", category: "ielts", minutes: 20, href: productive.h, action: "Open" });
    }
  } else if (ielts.kind === "revision") {
    tasks.push({ key: "vocab", time: s.vocab, title: "Vocabulary revision", detail: "Spaced-repetition review", category: "vocab", minutes: 10, href: "/ielts/vocabulary", action: "Review" });
    tasks.push({ key: "revision", time: s.lesson, title: `Revision day ${ielts.n}`, detail: "Follow today's recommended activities", category: "ielts", minutes: 90, href: "/ielts", action: "Open" });
  }

  if (tasks.length > 0) {
    tasks.push({ key: "review", time: s.review, title: "Daily review", detail: "What went well, what to change tomorrow", category: "review", minutes: 5, href: "/today#review", action: "Review" });
  }
  return tasks.sort((a, b) => minutesOf(a.time) - minutesOf(b.time));
}

export function mergeTimeline(defs: TaskDef[], rows: DailyTask[], date: string): TimelineItem[] {
  const byKey = new Map(rows.filter((r) => r.date === date).map((r) => [r.key, r]));
  return defs
    .map((d) => {
      const r = byKey.get(d.key);
      return {
        ...d,
        originalTime: d.time,
        time: r?.rescheduled_time ?? d.time,
        status: r?.status ?? ("pending" as TaskStatus),
        snoozed_until: r?.snoozed_until ?? null,
      };
    })
    .sort((a, b) => minutesOf(a.time) - minutesOf(b.time));
}
