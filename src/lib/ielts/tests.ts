"use client";
/** Test registry (bundled originals + privately imported tests), attempt lifecycle and marking. */
import type { PracticeTest } from "@/content/types";
import * as store from "../store";
import { apiFetch, supabase } from "../supabase";
import { localDate } from "../dates";
import { logError, recordSkillScore } from "../actions";
import { bundledTests, paperQuestions, stripAnswers } from "./content";
import { isCorrect, rawToBand } from "./scoring";
import type { MockTestRow, TestAttempt } from "../types";

export type PaperKind = "listening" | "reading";
export interface AnswerKey {
  answer: string[];
  explanation: string;
}

export interface TestEntry {
  id: string;
  title: string;
  provenance: PracticeTest["provenance"];
  book?: number;
  testNumber?: number;
  status: "bundled" | "verified" | "awaiting-verification";
  test: PracticeTest;
}

export function allTests(rows: MockTestRow[]): TestEntry[] {
  const bundled: TestEntry[] = bundledTests.map((t) => ({ id: t.id, title: t.title, provenance: t.provenance, status: "bundled", test: t }));
  const imported: TestEntry[] = rows.map((r) => ({
    id: r.id,
    title: r.title,
    provenance: r.provenance as PracticeTest["provenance"],
    book: r.book ?? undefined,
    testNumber: r.test_number ?? undefined,
    status: r.status,
    test: { ...(r.content as PracticeTest), id: r.id, title: r.title },
  }));
  return [...imported, ...bundled];
}

export function findTest(id: string): TestEntry | undefined {
  return allTests(store.all("mock_tests")).find((t) => t.id === id);
}

export const PROVENANCE_LABEL: Record<string, string> = {
  "original-ielts-style": "Original IELTS-style practice",
  "authentic-cambridge-upload": "Authentic Cambridge material (your upload)",
  "official-sample": "Official sample test",
  "external-resource": "External resource",
};

/** Exam durations in minutes. Listening depends on the delivery format chosen in settings. */
export function paperMinutes(kind: "listening" | "reading" | "writing", listeningFormat: "paper" | "computer"): number {
  if (kind === "reading") return 60;
  if (kind === "writing") return 60;
  return listeningFormat === "computer" ? 32 : 40;
}

export function startAttempt(entry: TestEntry, kind: TestAttempt["kind"], mode: "exam" | "practice", opts: { mockGroup?: string | null; listeningFormat: "paper" | "computer" }): TestAttempt {
  const previous = store.all("test_attempts").some((a) => a.test_id === entry.id && a.kind === kind && a.status === "submitted");
  const minutes = kind === "speaking" ? null : paperMinutes(kind, opts.listeningFormat);
  return store.put("test_attempts", {
    test_id: entry.id,
    test_title: entry.title,
    provenance: entry.provenance,
    kind,
    mock_group: opts.mockGroup ?? null,
    mode,
    familiar: previous,
    status: "active",
    started_at: store.nowIso(),
    deadline_at: mode === "exam" && minutes ? new Date(Date.now() + minutes * 60000).toISOString() : null,
    submitted_at: null,
    auto_submitted: false,
    interruptions: 0,
    answers: {},
    flags: {},
    notes: {},
    highlights: {},
    position: 0,
    raw_score: null,
    total: null,
    band: null,
    band_method: null,
  });
}

// ── imported tests: keys are stored apart from the question content ──

const keyStore = (testId: string) => `answer-keys:${testId}`;

/** Saves an imported test. The synced row holds no answers; keys go to the answer-key table (not readable during an exam). */
export async function saveImportedTest(test: PracticeTest, meta: { title: string; provenance: string; book: number | null; testNumber: number | null; year: number | null; verified: boolean }) {
  const id = store.uid();
  const keys: Record<string, AnswerKey> = {};
  let count = 0;
  for (const kind of ["listening", "reading"] as const) for (const { q } of paperQuestions(test, kind)) { keys[q.id] = { answer: q.answer, explanation: q.explanation }; count++; }
  store.put("mock_tests", { id, title: meta.title, provenance: meta.provenance, book: meta.book, test_number: meta.testNumber, year: meta.year, status: meta.verified ? "verified" : "awaiting-verification", content: stripAnswers({ ...test, id }), question_count: count });
  await store.kvSet(keyStore(id), keys);
  const sb = supabase();
  if (sb) {
    const rows = Object.entries(keys).map(([question_id, k]) => ({ user_id: store.userId(), test_id: id, question_id, accepted: k.answer, explanation: k.explanation }));
    // insert-only table: the client can write keys but can never read them back
    const { error } = await sb.from("question_answers").upsert(rows, { onConflict: "test_id,question_id" });
    if (error) console.error("Answer key upload failed; keys remain on this device only.", error.message);
  }
  return id;
}

async function loadKeys(entry: TestEntry, kind: PaperKind, attempt: TestAttempt): Promise<Record<string, AnswerKey> | null> {
  if (entry.status === "bundled") return Object.fromEntries(paperQuestions(entry.test, kind).map(({ q }) => [q.id, { answer: q.answer, explanation: q.explanation }]));
  const local = await store.kvGet<Record<string, AnswerKey>>(keyStore(entry.id));
  if (local) return local;
  // Another device imported this test. The server first locks the attempt as submitted, then releases the key.
  const res = await apiFetch("/api/exams/score", { method: "POST", body: JSON.stringify({ attempt_id: attempt.id, test_id: entry.id, answers: attempt.answers }) }).catch(() => null);
  if (!res || !res.ok) return null;
  return ((await res.json()) as { keys: Record<string, AnswerKey> }).keys;
}

export interface SubmitResult {
  ok: boolean;
  error?: string;
}

/** Marks a Listening/Reading attempt, stores per-question responses, the band (40-question papers) and mistakes. */
export async function submitAttempt(attemptId: string, auto = false): Promise<SubmitResult> {
  const attempt = store.get("test_attempts", attemptId);
  if (!attempt || attempt.status === "submitted") return { ok: true };
  if (attempt.kind !== "listening" && attempt.kind !== "reading") return { ok: false, error: "Not an objective paper" };
  const entry = findTest(attempt.test_id);
  if (!entry) return { ok: false, error: "Test content is not available on this device." };
  const kind = attempt.kind;
  const questions = paperQuestions(entry.test, kind);
  const keys = await loadKeys(entry, kind, attempt);
  if (!keys) return { ok: false, error: "The answer key is not available offline on this device. Your answers are saved; submit again when you are online." };

  let correct = 0;
  for (const { n, q } of questions) {
    const key = keys[q.id] ?? { answer: [], explanation: "" };
    const response = attempt.answers[q.id] ?? "";
    const ok = isCorrect({ ...q, answer: key.answer }, response);
    if (ok) correct++;
    store.put("question_responses", { id: store.naturalId("question_responses", `${attemptId}|${q.id}`), attempt_id: attemptId, question_id: q.id, n, type: q.type, tag: q.tag, response, correct: ok, correct_answer: key.answer.join(" / "), explanation: key.explanation });
    if (!ok) logError({ source: "test", tag: q.tag, question_id: q.id, prompt: q.prompt, user_answer: response, correct_answer: key.answer[0] ?? "" });
  }
  const total = questions.length;
  const band = rawToBand(kind, correct, total, entry.test.bandTable?.[kind]);
  const now = store.nowIso();
  store.patch("test_attempts", attemptId, { status: "submitted", submitted_at: now, auto_submitted: auto, raw_score: correct, total, band: band?.band ?? null, band_method: band?.method ?? null });
  if (band) {
    recordSkillScore(
      { skill: kind, band: band.band, raw: correct, total, date: localDate(new Date(now)), source: attempt.mock_group ? "mock" : "practice", attempt_id: attemptId, mock_group: attempt.mock_group, assessor: "objective", timed: attempt.mode === "exam", familiar: attempt.familiar, method: band.method },
      `attempt|${attemptId}`,
    );
  }
  return { ok: true };
}

/** Next test for a weekly mock: prefer an unseen imported test from the suggested Cambridge book, then any unseen test. */
export function pickMockTest(tests: TestEntry[], attempts: TestAttempt[], preferredBook: number): { entry: TestEntry; unseen: boolean } | null {
  const seen = new Set(attempts.map((a) => a.test_id));
  const full = tests.filter((t) => t.test.listening && t.test.reading && t.status !== "awaiting-verification");
  const unseen = full.filter((t) => !seen.has(t.id));
  const pick = unseen.find((t) => t.book === preferredBook) ?? unseen.find((t) => t.provenance === "authentic-cambridge-upload") ?? unseen[0];
  if (pick) return { entry: pick, unseen: true };
  return full[0] ? { entry: full[0], unseen: false } : null;
}
