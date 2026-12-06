"use client";
import * as store from "./store";
import { weekday } from "./dates";
import type { Schedule } from "./types";

interface Seed {
  key: string;
  category: string;
  title: string;
  body: string;
  time: string;
  days: number[];
  url: string;
}

const ALL = [0, 1, 2, 3, 4, 5, 6];

export function reminderSeeds(s: Schedule, ieltsStart: string | null): Seed[] {
  const mockDay = ieltsStart ? (weekday(ieltsStart) + 6) % 7 : 5;
  return [
    { key: "weigh", category: "weight", title: "Record today's weight", body: "Step on the scale before breakfast.", time: s.weigh, days: ALL, url: "/today#weight" },
    { key: "breakfast", category: "meal", title: "Breakfast", body: "Open today's meal plan.", time: s.breakfast, days: ALL, url: "/fitness/nutrition" },
    { key: "workout", category: "workout", title: "Workout", body: "Your session is ready.", time: s.workout, days: [6, 1, 3], url: "/fitness/workout" },
    { key: "mobility", category: "workout", title: "Light mobility", body: "Twenty easy minutes.", time: s.workout, days: [4], url: "/fitness/workout" },
    { key: "recovery", category: "workout", title: "Recovery day", body: "Easy walk and a quick recovery check.", time: s.workout, days: [0, 2], url: "/fitness#recovery" },
    { key: "vocab", category: "vocab", title: "Vocabulary revision", body: "Review the words due today.", time: s.vocab, days: ALL, url: "/ielts/vocabulary" },
    { key: "lunch", category: "meal", title: "Lunch", body: "Open today's meal plan.", time: s.lunch, days: ALL, url: "/fitness/nutrition" },
    { key: "snack", category: "meal", title: "Afternoon snack", body: "A snack helps you reach today's intake.", time: s.snack, days: ALL, url: "/fitness/nutrition" },
    { key: "lesson", category: "ielts", title: "IELTS daily lesson", body: "Today's lesson is ready.", time: s.lesson, days: ALL.filter((d) => d !== mockDay), url: "/ielts" },
    { key: "mock", category: "mock", title: "Weekly mock examination", body: "Set aside about three hours without interruptions.", time: s.lesson, days: [mockDay], url: "/ielts/mock" },
    { key: "practice", category: "ielts", title: "IELTS practice", body: "Continue with today's recommended practice.", time: s.practice, days: ALL.filter((d) => d !== mockDay), url: "/ielts" },
    { key: "dinner", category: "meal", title: "Dinner", body: "Open today's meal plan.", time: s.dinner, days: ALL, url: "/fitness/nutrition" },
    { key: "productive", category: "ielts", title: "Speaking or Writing", body: "One timed task with self-assessment.", time: s.speaking, days: ALL.filter((d) => d !== mockDay), url: "/ielts" },
    { key: "review", category: "review", title: "Daily review", body: "What went well? What changes tomorrow?", time: s.review, days: ALL, url: "/today#review" },
    { key: "fitness-review", category: "report", title: "Weekly fitness review", body: "Your weekly fitness report is ready.", time: "10:00", days: [5], url: "/progress/reports" },
    { key: "weekly-report", category: "report", title: "Weekly progress report", body: "See this week's results and next week's plan.", time: "20:00", days: [5], url: "/progress/reports" },
  ];
}

/** Creates missing reminders and moves existing ones when the schedule changes. User on/off choices are kept. */
export function syncReminders(s: Schedule, ieltsStart: string | null, opts: { resetTimes?: boolean } = {}) {
  for (const seed of reminderSeeds(s, ieltsStart)) {
    const id = store.naturalId("reminders", seed.key);
    const cur = store.get("reminders", id);
    if (cur && !opts.resetTimes) continue;
    store.put("reminders", {
      id,
      key: seed.key,
      category: seed.category,
      title: seed.title,
      body: seed.body,
      time_local: seed.time,
      days: seed.days,
      enabled: cur?.enabled ?? true,
      url: seed.url,
    });
  }
}
