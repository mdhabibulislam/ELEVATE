/**
 * Transparent rule-based writing checks.
 * These are mechanical observations (length, paragraphing, selected patterns). They do not reproduce an examiner's band.
 */

export interface WritingCheck {
  id: string;
  label: string;
  status: "pass" | "warn" | "info";
  detail: string;
}

export function wordCount(text: string): number {
  const m = text.trim().match(/[A-Za-z0-9ঀ-৿]+(?:['’\-][A-Za-z0-9]+)*/g);
  return m ? m.length : 0;
}

export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n|\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

const LINKERS = ["however", "moreover", "furthermore", "in addition", "therefore", "consequently", "nevertheless", "on the other hand", "in conclusion", "firstly", "secondly", "finally", "for example", "for instance", "as a result"];
const INFORMAL = ["gonna", "wanna", "kids", "stuff", "a lot of", "lots of", "things", "nowadays", "etc"];
const CONTRACTION = /\b\w+n['’]t\b|\b(i|you|we|they|he|she|it)['’](m|re|ve|ll|d|s)\b/gi;
const OVERVIEW = /\b(overall|in general|generally|it is clear that|it can be seen that|the most striking)\b/i;
const OPINION = /\b(i (strongly |firmly |completely |partly )?(believe|agree|disagree|think)|in my (opinion|view)|my view is|this essay (will )?argue)/i;

export function runWritingChecks(text: string, task: 1 | 2): WritingCheck[] {
  const out: WritingCheck[] = [];
  const wc = wordCount(text);
  const min = task === 1 ? 150 : 250;
  out.push({
    id: "length",
    label: `Minimum ${min} words`,
    status: wc >= min ? "pass" : "warn",
    detail: wc >= min ? `${wc} words.` : `${wc} words – ${min - wc} short. Under-length answers are penalised.`,
  });
  if (wc > min * 1.45) {
    out.push({ id: "overlong", label: "Length control", status: "info", detail: `${wc} words is well above the minimum. Extra length costs time and creates more room for errors.` });
  }

  const paras = paragraphs(text);
  const wantMin = task === 1 ? 3 : 4;
  out.push({
    id: "paragraphs",
    label: "Paragraphing",
    status: paras.length >= wantMin ? "pass" : "warn",
    detail: `${paras.length} paragraph${paras.length === 1 ? "" : "s"} detected. ${task === 1 ? "A typical Task 1 answer has an introduction, an overview and two detail paragraphs." : "A typical Task 2 essay has an introduction, two or three body paragraphs and a conclusion."}`,
  });
  const short = paras.filter((p) => wordCount(p) < 25).length;
  if (paras.length >= 3 && short > 1) {
    out.push({ id: "thin", label: "Paragraph development", status: "warn", detail: `${short} paragraphs have fewer than 25 words. Body paragraphs normally need a point, an explanation and support.` });
  }

  if (task === 1) {
    out.push({
      id: "overview",
      label: "Overview signal",
      status: OVERVIEW.test(text) ? "pass" : "warn",
      detail: OVERVIEW.test(text) ? "An overview phrase was found. Check that it states the main trends without figures." : "No overview phrase such as “Overall,” was found. A clear overview is required for higher Task Achievement bands.",
    });
    if (OPINION.test(text)) out.push({ id: "t1-opinion", label: "No personal opinion in Task 1", status: "warn", detail: "An opinion phrase was found. Task 1 reports information only." });
  } else {
    out.push({
      id: "position",
      label: "Position signal",
      status: OPINION.test(text) ? "pass" : "info",
      detail: OPINION.test(text) ? "A position phrase was found. Check that the same position is maintained to the conclusion." : "No explicit position phrase was found. If the question asks for your opinion, make your position clear in the introduction and conclusion.",
    });
    const last = paras.at(-1) ?? "";
    out.push({
      id: "conclusion",
      label: "Conclusion",
      status: /\b(in conclusion|to conclude|to sum up|in summary|overall)\b/i.test(last) ? "pass" : "info",
      detail: /\b(in conclusion|to conclude|to sum up|in summary|overall)\b/i.test(last) ? "The final paragraph is signalled as a conclusion." : "The final paragraph is not clearly signalled as a conclusion.",
    });
  }

  const lower = text.toLowerCase();
  const contractions = text.match(CONTRACTION) ?? [];
  if (contractions.length > 0) out.push({ id: "contractions", label: "Formal register", status: "warn", detail: `Contractions found: ${[...new Set(contractions.map((c) => c.toLowerCase()))].slice(0, 5).join(", ")}. Write full forms in academic writing.` });
  const informal = INFORMAL.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(lower));
  if (informal.length > 0) out.push({ id: "informal", label: "Word choice", status: "info", detail: `Informal or vague items found: ${informal.join(", ")}. Consider more precise alternatives.` });

  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => wordCount(s) > 0);
  const starts = sentences.map((s) => LINKERS.find((l) => s.toLowerCase().startsWith(l))).filter(Boolean) as string[];
  if (sentences.length >= 6 && starts.length / sentences.length > 0.5) {
    out.push({ id: "mechanical", label: "Cohesion", status: "info", detail: `${starts.length} of ${sentences.length} sentences start with a linking phrase. Mechanical linking can limit Coherence and Cohesion; use reference and substitution too.` });
  }
  const counts = new Map<string, number>();
  starts.forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1));
  const repeated = [...counts.entries()].filter(([, n]) => n >= 3).map(([w]) => w);
  if (repeated.length > 0) out.push({ id: "repeat-linker", label: "Repeated linker", status: "info", detail: `Used three or more times at the start of a sentence: ${repeated.join(", ")}.` });

  const long = sentences.filter((s) => wordCount(s) > 45).length;
  if (long > 0) out.push({ id: "long-sentences", label: "Sentence control", status: "info", detail: `${long} sentence${long === 1 ? " is" : "s are"} longer than 45 words. Check punctuation and clarity.` });
  if (/\bi\b/.test(text)) out.push({ id: "lowercase-i", label: "Capitalisation", status: "warn", detail: "Lower-case “i” found. The pronoun “I” is always capitalised." });
  if (/ {2,}| ,| \./.test(text)) out.push({ id: "spacing", label: "Spacing and punctuation", status: "info", detail: "Irregular spacing around punctuation was found." });
  return out;
}
