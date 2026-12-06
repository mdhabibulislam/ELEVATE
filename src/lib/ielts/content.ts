/** Bundled, original IELTS content assembled into the shapes the app uses. */
import type { Lesson, ObjectiveQuestion, OpenTask, PracticeTest, QuestionGroup } from "@/content/types";
import { week1 } from "@/content/ielts/lessons/week1";
import { week2 } from "@/content/ielts/lessons/week2";
import { week3 } from "@/content/ielts/lessons/week3";
import { week4 } from "@/content/ielts/lessons/week4";
import { week5 } from "@/content/ielts/lessons/week5";
import { week6 } from "@/content/ielts/lessons/week6";
import { week7 } from "@/content/ielts/lessons/week7";
import { week8 } from "@/content/ielts/lessons/week8";
import { reading1 } from "@/content/ielts/tests/reading1";
import { reading2 } from "@/content/ielts/tests/reading2";
import { listening1 } from "@/content/ielts/tests/listening1";
import { listening2 } from "@/content/ielts/tests/listening2";
import { writingPrompts } from "@/content/ielts/writingPrompts";
import { speakingSets } from "@/content/ielts/speakingSets";
import { grammarTopics } from "@/content/ielts/grammar";

export const lessons: Lesson[] = [...week1, ...week2, ...week3, ...week4, ...week5, ...week6, ...week7, ...week8];
export const lessonById = new Map(lessons.map((l) => [l.id, l]));

export const WEEK_TITLES = [
  "Establish your baseline",
  "Build accuracy",
  "Master academic writing",
  "Speak with confidence",
  "Advanced comprehension",
  "Band 8 techniques",
  "Exam simulation",
  "Final readiness",
];

/** Suggested Cambridge book for each weekly mock (week index 0–7). */
export const MOCK_BOOK_BY_WEEK = [14, 15, 16, 17, 18, 19, 20, 21];

const t1 = writingPrompts.filter((w) => w.task === 1);
const t2 = writingPrompts.filter((w) => w.task === 2);

export const bundledTests: PracticeTest[] = [
  {
    id: "elevate-practice-1",
    title: "ELEVATE Practice Test 1",
    provenance: "original-ielts-style",
    listening: listening1,
    reading: reading1,
    writing: { task1: t1[0], task2: t2[0] },
    speaking: speakingSets[0],
  },
  {
    id: "elevate-practice-2",
    title: "ELEVATE Practice Test 2",
    provenance: "original-ielts-style",
    listening: listening2,
    reading: reading2,
    writing: { task1: t1[1], task2: t2[1] },
    speaking: speakingSets[1],
  },
];

export interface NumberedQuestion {
  n: number;
  q: ObjectiveQuestion;
  group: QuestionGroup;
  /** index of the passage / section the question belongs to */
  part: number;
}

/** Flattens a Listening or Reading paper into questions numbered 1…N in order. */
export function paperQuestions(test: PracticeTest, kind: "listening" | "reading"): NumberedQuestion[] {
  const parts = kind === "listening" ? (test.listening?.sections ?? []) : (test.reading?.passages ?? []);
  const out: NumberedQuestion[] = [];
  let n = 1;
  parts.forEach((p, part) =>
    p.groups.forEach((group) =>
      group.questions.forEach((q) => {
        out.push({ n: n++, q, group, part });
      }),
    ),
  );
  return out;
}

export const isObjective = (q: ObjectiveQuestion | OpenTask): q is ObjectiveQuestion => q.type !== "open-writing" && q.type !== "open-speaking";

export function lessonObjectiveQuestions(l: Lesson): ObjectiveQuestion[] {
  return [...l.guided, ...l.independent].flatMap((s) => s.questions).filter(isObjective);
}

/** question id → tag for every bundled lesson and grammar question (used by the adaptive engine). */
let tagIndex: Map<string, string> | null = null;
export function questionTag(id: string): string | undefined {
  if (!tagIndex) {
    tagIndex = new Map();
    for (const l of lessons) for (const q of lessonObjectiveQuestions(l)) tagIndex.set(q.id, q.tag);
    for (const t of grammarTopics) for (const q of t.questions) tagIndex.set(q.id, q.tag);
  }
  return tagIndex.get(id);
}

/** First lesson that teaches a tag. */
export function lessonForTag(tag: string): Lesson | undefined {
  return lessons.find((l) => l.tags.includes(tag)) ?? lessons.find((l) => l.tags.some((t) => t.split(".")[0] === tag.split(".")[0] && tag.startsWith(t)));
}

/** Removes answers and explanations so a paper can be stored / synced without its key. */
export function stripAnswers(test: PracticeTest): PracticeTest {
  const strip = (groups: QuestionGroup[]) => groups.map((g) => ({ ...g, questions: g.questions.map((q) => ({ ...q, answer: [], explanation: "" })) }));
  return {
    ...test,
    listening: test.listening && { sections: test.listening.sections.map((s) => ({ ...s, groups: strip(s.groups) })) },
    reading: test.reading && { passages: test.reading.passages.map((p) => ({ ...p, groups: strip(p.groups) })) },
  };
}

export { writingPrompts, speakingSets };
