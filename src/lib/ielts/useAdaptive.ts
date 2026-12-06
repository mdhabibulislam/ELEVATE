"use client";
import { useMemo } from "react";
import * as store from "../store";
import { useApp } from "../app";
import { useReadiness, useToday } from "../hooks";
import { diffDays } from "../dates";
import { ieltsDay } from "../plan";
import { grammarTopics } from "@/content/ielts/grammar";
import { lessonForTag, lessons, questionTag } from "./content";
import { recommend, type Recommendation, type TagStat } from "./adaptive";

/** Accuracy per topic tag from lesson/grammar answers and marked test responses. */
export function useTagStats(): TagStat[] {
  const attempts = store.useRows("lesson_attempts");
  const responses = store.useRows("question_responses");
  return useMemo(() => {
    const m = new Map<string, TagStat>();
    const add = (tag: string | undefined, ok: boolean) => {
      if (!tag) return;
      const s = m.get(tag) ?? { tag, correct: 0, total: 0 };
      s.total++;
      if (ok) s.correct++;
      m.set(tag, s);
    };
    attempts.forEach((a) => Object.entries(a.checked).forEach(([qid, ok]) => add(questionTag(qid), ok)));
    responses.forEach((r) => add(r.tag, r.correct));
    return [...m.values()];
  }, [attempts, responses]);
}

export function resolveTag(tag: string): { title: string; href: string; minutes: number } | null {
  const g = grammarTopics.find((t) => t.tag === tag);
  if (g) return { title: g.title, href: `/ielts/grammar?topic=${g.id}`, minutes: 20 };
  if (tag.startsWith("vocab.")) return { title: "Vocabulary review", href: "/ielts/vocabulary", minutes: 15 };
  const l = lessonForTag(tag);
  return l ? { title: l.title, href: `/ielts/lesson?id=${l.id}`, minutes: Math.min(60, l.minutes) } : null;
}

export function useRecommendations(): Recommendation[] {
  const { ieltsGoal, prefs } = useApp();
  const today = useToday();
  const attempts = store.useRows("lesson_attempts");
  const errors = store.useRows("error_logs");
  const reviews = store.useRows("vocabulary_reviews");
  const tests = store.useRows("test_attempts");
  const tagStats = useTagStats();
  const ready = useReadiness();

  return useMemo(() => {
    if (!ieltsGoal) return [];
    const done = new Set(attempts.filter((a) => a.status === "completed").map((a) => a.lesson_id));
    const day = ieltsDay(today, ieltsGoal);
    const idx = day.kind === "lesson" ? day.index : day.kind === "revision" ? lessons.length : -1;
    const todayLesson = day.kind === "lesson" ? lessons[day.index] : null;
    const missed = lessons.slice(0, Math.max(0, idx)).filter((l) => !done.has(l.id));
    const openErrorsByTag: Record<string, number> = {};
    errors.filter((e) => !e.resolved).forEach((e) => (openErrorsByTag[e.tag] = (openErrorsByTag[e.tag] ?? 0) + 1));
    const reviewed = reviews.filter((r) => r.reviews > 0);
    const lastTimed = tests.filter((t) => t.status === "submitted" && t.mode === "exam" && (t.kind === "reading" || t.kind === "listening")).sort((a, b) => (b.submitted_at ?? "").localeCompare(a.submitted_at ?? ""))[0];
    const week = day.kind === "lesson" ? day.week : 0;
    const mockThisWeek = tests.some((t) => t.mock_group?.startsWith(`w${week}:`));
    return recommend({
      today,
      daysRemaining: diffDays(ieltsGoal.target_date, today),
      studyMinutes: prefs?.study_minutes ?? 120,
      todayLesson: todayLesson ? { id: todayLesson.id, title: todayLesson.title, minutes: todayLesson.minutes, completed: done.has(todayLesson.id) } : null,
      missedLessons: missed.map((l) => ({ id: l.id, title: l.title, minutes: l.minutes })),
      tagStats,
      openErrorsByTag,
      vocabDue: reviews.filter((r) => r.due_date <= today).length,
      vocabLapseRate: reviewed.length >= 10 ? reviewed.filter((r) => r.last_result === "again").length / reviewed.length : null,
      missingAssessments: idx >= 6 ? ready.missing : [],
      timePressure: lastTimed ? { skill: lastTimed.kind, unanswered: (lastTimed.total ?? 0) - Object.values(lastTimed.answers).filter((v) => v.trim()).length, autoSubmitted: lastTimed.auto_submitted } : null,
      resolveTag,
      mockDue: Boolean(todayLesson?.isMockDay) && !mockThisWeek,
    });
  }, [ieltsGoal, prefs?.study_minutes, today, attempts, errors, reviews, tests, tagStats, ready.missing]);
}
