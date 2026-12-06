/** IELTS marking and band calculations. Deterministic – no fuzzy matching. */

export interface Markable {
  id: string;
  options?: string[];
  answer: string[];
  maxWords?: number;
  allowNumber?: boolean;
}

/** Case-insensitive, whitespace-normalised, punctuation-tolerant comparison key. */
export function normalizeAnswer(s: string): string {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/[.,;:!?"()]+$/g, "")
    .replace(/^["(]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const NUMBER_RE = /^[£$€৳]?\d[\d,.:/]*(st|nd|rd|th|%|am|pm|kg|km|cm|m)?$/i;

/** Counts words the way the IELTS rubric does: a number counts as a number, hyphenated words count as one word. */
export function countAnswerWords(s: string): { words: number; numbers: number } {
  const tokens = normalizeAnswer(s).split(" ").filter(Boolean);
  let words = 0;
  let numbers = 0;
  for (const t of tokens) {
    if (NUMBER_RE.test(t)) numbers++;
    else words++;
  }
  return { words, numbers };
}

export type WordLimitResult = { ok: true } | { ok: false; reason: string };

export function checkWordLimit(response: string, q: Pick<Markable, "maxWords" | "allowNumber">): WordLimitResult {
  if (!q.maxWords || !response.trim()) return { ok: true };
  const { words, numbers } = countAnswerWords(response);
  if (q.allowNumber) {
    if (words > q.maxWords) return { ok: false, reason: `More than ${q.maxWords} word${q.maxWords > 1 ? "s" : ""}` };
    if (numbers > 1) return { ok: false, reason: "More than one number" };
    return { ok: true };
  }
  if (words + numbers > q.maxWords) return { ok: false, reason: `More than ${q.maxWords} word${q.maxWords > 1 ? "s" : ""}` };
  return { ok: true };
}

/** Marks one response. Options questions need the exact option; typed answers must equal an accepted answer after normalisation. */
export function isCorrect(q: Markable, response: string | undefined): boolean {
  if (!response || !response.trim()) return false;
  const r = normalizeAnswer(response);
  if (!q.answer.some((a) => normalizeAnswer(a) === r)) return false;
  if (!q.options && !checkWordLimit(response, q).ok) return false;
  return true;
}

export interface MarkResult {
  correct: number;
  total: number;
  byQuestion: Record<string, boolean>;
}

export function markAll(questions: Markable[], answers: Record<string, string>): MarkResult {
  const byQuestion: Record<string, boolean> = {};
  let correct = 0;
  for (const q of questions) {
    const ok = isCorrect(q, answers[q.id]);
    byQuestion[q.id] = ok;
    if (ok) correct++;
  }
  return { correct, total: questions.length, byQuestion };
}

/**
 * Raw score → band, 40-question papers.
 * IELTS publishes indicative anchors only (Listening 16/23/30/35 and Academic Reading 15/23/30/35 → bands 5/6/7/8) and
 * states that conversion varies slightly by test version. The intermediate rows below are the widely used approximation,
 * so every result produced from these tables is labelled approximate.
 */
export const LISTENING_TABLE: [number, number][] = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1],
];
export const ACADEMIC_READING_TABLE: [number, number][] = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1],
];

export const APPROX_METHOD = "Approximate conversion: official indicative anchors (bands 5–8) with interpolated half bands";
export const TEST_TABLE_METHOD = "Test-specific conversion table supplied with the imported test";

export function rawToBand(skill: "listening" | "reading", correct: number, total: number, testTable?: [number, number][]): { band: number; method: string } | null {
  // Band conversion is only defined for complete 40-question papers.
  if (total !== 40) return null;
  const table = testTable && testTable.length > 0 ? [...testTable].sort((a, b) => b[0] - a[0]) : skill === "listening" ? LISTENING_TABLE : ACADEMIC_READING_TABLE;
  const method = testTable && testTable.length > 0 ? TEST_TABLE_METHOD : APPROX_METHOD;
  for (const [min, band] of table) if (correct >= min) return { band, method };
  return { band: 0, method };
}

/**
 * Official rounding: the mean of the four components is rounded to the nearest half band;
 * a mean ending in .25 rounds up to the next half band and .75 rounds up to the next whole band.
 */
export function roundBand(mean: number): number {
  return Math.floor(mean * 2 + 0.5 + 1e-9) / 2;
}

export function overallBand(c: { listening?: number | null; reading?: number | null; writing?: number | null; speaking?: number | null }): number | null {
  const v = [c.listening, c.reading, c.writing, c.speaking];
  if (v.some((x) => x === null || x === undefined || Number.isNaN(x))) return null;
  return roundBand((v as number[]).reduce((a, b) => a + b, 0) / 4);
}

/** Writing: Task 2 carries twice the weight of Task 1. Result rounded down to the nearest half band, as examiners do not round up. */
export function writingBand(task1: number, task2: number): number {
  return Math.floor(((task1 + task2 * 2) / 3) * 2 + 1e-9) / 2;
}

/** A criterion-based band is the mean of the four criteria rounded down to the nearest half band. */
export function criteriaBand(scores: number[]): number {
  if (scores.length === 0) return 0;
  return Math.floor((scores.reduce((a, b) => a + b, 0) / scores.length) * 2 + 1e-9) / 2;
}

export const WRITING_CRITERIA_T1 = ["Task Achievement", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"];
export const WRITING_CRITERIA_T2 = ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"];
export const SPEAKING_CRITERIA = ["Fluency and Coherence", "Lexical Resource", "Grammatical Range and Accuracy", "Pronunciation"];
