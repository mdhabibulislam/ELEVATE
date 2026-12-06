/** Practice-based readiness heuristic. Not a statistically validated exam prediction. */
import { roundBand } from "./scoring";

export type Skill = "listening" | "reading" | "writing" | "speaking";
export const SKILLS: Skill[] = ["listening", "reading", "writing", "speaking"];

export interface ScoreInput {
  skill: Skill;
  band: number;
  date: string;
  created_at?: string;
  assessor: "objective" | "self" | "teacher";
  timed: boolean;
  familiar: boolean;
  mock_group?: string | null;
}

export interface SkillEstimate {
  skill: Skill;
  /** weighted mean (unrounded) – null when no comparable assessment exists */
  value: number | null;
  /** value rounded to the nearest half band for display */
  band: number | null;
  used: ScoreInput[];
  basis: "objective" | "teacher" | "self" | "mixed" | "none";
  latest: ScoreInput | null;
}

const WEIGHTS = [0.5, 0.3, 0.2];

/** Weighted average of up to three most recent timed, unfamiliar assessments (50/30/20, renormalised when fewer exist). */
export function skillEstimate(skill: Skill, scores: ScoreInput[]): SkillEstimate {
  const all = scores
    .filter((s) => s.skill === skill)
    .sort((a, b) => (b.date + (b.created_at ?? "")).localeCompare(a.date + (a.created_at ?? "")));
  const comparable = all.filter((s) => s.timed && !s.familiar).slice(0, 3);
  if (comparable.length === 0) return { skill, value: null, band: null, used: [], basis: "none", latest: all[0] ?? null };
  const w = WEIGHTS.slice(0, comparable.length);
  const wsum = w.reduce((a, b) => a + b, 0);
  const value = comparable.reduce((s, x, i) => s + x.band * w[i], 0) / wsum;
  const kinds = new Set(comparable.map((c) => c.assessor));
  const basis = kinds.size > 1 ? "mixed" : (comparable[0].assessor as SkillEstimate["basis"]);
  return { skill, value, band: roundBand(value), used: comparable, basis, latest: all[0] ?? null };
}

export type Confidence = "Insufficient evidence" | "Preliminary estimate" | "Practice-based estimate" | "Includes independent assessment";

export interface Readiness {
  skills: Record<Skill, SkillEstimate>;
  overall: number | null;
  confidence: Confidence;
  missing: Skill[];
  strongest: Skill | null;
  weakest: Skill | null;
  notes: string[];
}

export function readiness(scores: ScoreInput[]): Readiness {
  const skills = Object.fromEntries(SKILLS.map((s) => [s, skillEstimate(s, scores)])) as Record<Skill, SkillEstimate>;
  const missing = SKILLS.filter((s) => skills[s].value === null);
  const assessed = SKILLS.filter((s) => skills[s].value !== null);
  const notes: string[] = [];

  let strongest: Skill | null = null;
  let weakest: Skill | null = null;
  if (assessed.length >= 2) {
    const sorted = [...assessed].sort((a, b) => skills[b].value! - skills[a].value!);
    if (skills[sorted[0]].value !== skills[sorted[sorted.length - 1]].value) {
      strongest = sorted[0];
      weakest = sorted[sorted.length - 1];
    }
  }

  if (missing.length > 0) {
    notes.push(`No timed, unfamiliar assessment yet for: ${missing.join(", ")}.`);
    return { skills, overall: null, confidence: "Insufficient evidence", missing, strongest, weakest, notes };
  }

  const mean = SKILLS.reduce((s, k) => s + skills[k].value!, 0) / 4;
  const overall = roundBand(mean);
  const minCount = Math.min(...SKILLS.map((k) => skills[k].used.length));
  const independent = (["writing", "speaking"] as Skill[]).every((k) => skills[k].used.some((u) => u.assessor === "teacher"));
  let confidence: Confidence = "Preliminary estimate";
  if (minCount >= 2) confidence = "Practice-based estimate";
  if (independent) confidence = "Includes independent assessment";
  if (!independent) notes.push("Writing and/or Speaking rely on self-assessment, which tends to be less reliable than an examiner or teacher.");
  if (minCount < 2) notes.push("Based on a single assessment for at least one skill.");
  return { skills, overall, confidence, missing, strongest, weakest, notes };
}

/** Illustrative planning trajectory (targets, never achievements). Index 0 = baseline. */
export function targetTrajectory(baseline: number, target: number): number[] {
  const steps = [0, 0, 1, 1, 2, 2, 2, 3, 3];
  const span = Math.max(0, target - baseline);
  return steps.map((s) => roundBand(baseline + (span * s) / 3));
}
