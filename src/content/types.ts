/**
 * Content schemas for everything bundled with ELEVATE.
 * Bundled content is original (written for this app) or a link/citation to an external source.
 * Nothing here is authentic Cambridge / IELTS exam material — that only enters via the private import workflow.
 */

// ───────────────────────── Sources ─────────────────────────

export type EvidenceKind = "peer-reviewed" | "official-health-guidance" | "food-composition-data";

export interface ResearchSource {
  /** stable kebab-case id, referenced from exercises / foods / methodology */
  id: string;
  title: string;
  authors: string;
  year: number | null;
  kind: EvidenceKind;
  population: string;
  duration: string;
  findings: string[];
  limitations: string[];
  /** how this source is applied to the user's program */
  application: string;
  url: string;
  /** ISO date the URL was opened */
  accessed: string;
  /** true only if the page was actually fetched and the details above were confirmed against it */
  verified: boolean;
  verificationNote?: string;
}

export type IeltsSkill = "listening" | "reading" | "writing" | "speaking";

export interface IeltsSource {
  id: string;
  title: string;
  organization: string;
  year: number | null;
  skill: IeltsSkill | "all";
  url: string;
  accessed: string;
  authenticity: "official-ielts-partner" | "publisher" | "supplementary-teacher";
  usageRights: string;
  localAvailability: "link-only" | "upload-required" | "bundled-original";
  verified: boolean;
  note?: string;
}

export interface CambridgeEdition {
  book: number;
  year: number;
  /** true only if confirmed against Cambridge's catalogue */
  verified: boolean;
  catalogueUrl?: string;
  note?: string;
}

// ───────────────────────── Fitness ─────────────────────────

export type TrainingMode = "home" | "gym";

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: string[];
  equipment: string[];
  modes: TrainingMode[];
  difficulty: "beginner" | "intermediate";
  /** reps = count repetitions, seconds = timed hold */
  unit: "reps" | "seconds";
  /** true when external load (kg) can be recorded */
  loadable: boolean;
  startingPosition: string;
  steps: string[];
  breathing: string;
  commonMistakes: string[];
  safety: string[];
  /** ids of exercises that can be substituted */
  alternatives: string[];
  sourceIds: string[];
}

export type SessionKey = "A" | "B" | "C" | "mobility";

export interface SessionItem {
  exerciseId: string;
  sets: number;
  repMin: number;
  repMax: number;
  restSec: number;
  note?: string;
}

export interface ProgramPhase {
  month: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  goals: string[];
  /** plain-language rule for when load/reps may go up in this phase */
  progressionGuidance: string;
  /** target effort, e.g. "Stop 3–4 reps before failure" */
  effortGuidance: string;
  sessions: Record<TrainingMode, Record<SessionKey, SessionItem[]>>;
}

export type MealSlot = "breakfast" | "morning-snack" | "lunch" | "afternoon-snack" | "dinner" | "evening-snack";

export interface Food {
  id: string;
  name: string;
  bnName?: string;
  /** human serving description, e.g. "1 cup cooked (158 g)" */
  serving: string;
  grams: number;
  state: "raw" | "cooked" | "as-sold";
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  /** id of a ResearchSource with kind food-composition-data */
  sourceId: string;
  /** exact source record / food code / description used */
  sourceRecord: string;
  tags: ("dairy" | "egg" | "fish" | "meat" | "nuts" | "gluten" | "vegan")[];
  groceryUnit: string;
}

export interface MealItem {
  foodId: string;
  servings: number;
}

export interface MealTemplate {
  id: string;
  name: string;
  meals: {
    slot: MealSlot;
    optional: boolean;
    items: MealItem[];
    /** cheaper or simpler swap for the whole meal */
    alternative: MealItem[];
  }[];
}

// ───────────────────────── IELTS ─────────────────────────

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "example"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type QuestionType =
  | "multiple-choice"
  | "true-false-not-given"
  | "yes-no-not-given"
  | "matching-headings"
  | "matching-information"
  | "matching-features"
  | "matching-sentence-endings"
  | "sentence-completion"
  | "summary-completion"
  | "note-completion"
  | "form-completion"
  | "table-completion"
  | "flowchart-completion"
  | "diagram-labelling"
  | "map-labelling"
  | "short-answer"
  | "error-correction";

/**
 * An automatically marked question.
 * - If `options` is present the learner picks one option and `answer` MUST contain the exact option string.
 *   (TFNG uses options ["TRUE","FALSE","NOT GIVEN"]; YNNG uses ["YES","NO","NOT GIVEN"].)
 * - Otherwise the learner types text and `answer` lists every accepted answer (compared case-insensitively
 *   after trimming/collapsing whitespace — no fuzzy matching, so list real alternatives such as "10" and "ten").
 */
export interface ObjectiveQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: string[];
  answer: string[];
  /** e.g. 2 for "NO MORE THAN TWO WORDS" */
  maxWords?: number;
  /** word limit wording allows "AND/OR A NUMBER" */
  allowNumber?: boolean;
  explanation: string;
  /** adaptive-engine topic tag, e.g. "reading.tfng", "grammar.articles", "listening.spelling" */
  tag: string;
}

/** Productive task: no automatic mark; learner self-checks against guidance / model answer. */
export interface OpenTask {
  id: string;
  type: "open-writing" | "open-speaking";
  prompt: string;
  guidance: string[];
  modelAnswer?: string;
  minWords?: number;
  /** speaking: suggested speaking time in seconds */
  seconds?: number;
  tag: string;
}

export interface ExerciseSet {
  id: string;
  title: string;
  instructions: string;
  /** reading text or listening script the questions refer to (original text only) */
  passage?: string;
  /** when true `passage` is a listening script: it is spoken with the browser's speech synthesis and hidden until review */
  passageIsAudioScript?: boolean;
  questions: (ObjectiveQuestion | OpenTask)[];
}

export type LessonSkill = IeltsSkill | "vocabulary" | "grammar" | "strategy" | "mock";

export interface Lesson {
  /** "w1d1" … "w8d7" */
  id: string;
  week: number;
  day: number;
  title: string;
  skill: LessonSkill;
  /** estimated minutes, 90–150 for a full day */
  minutes: number;
  objective: string;
  concept: ContentBlock[];
  workedExamples: { title: string; body: string; explanation: string }[];
  guided: ExerciseSet[];
  independent: ExerciseSet[];
  /** typical errors for the learner to check their own work against */
  errorReview: string[];
  completionCriteria: string[];
  /** adaptive-engine tags this lesson teaches */
  tags: string[];
  /** day 7 of each week: the lesson wraps the weekly mock examination */
  isMockDay?: boolean;
}

export interface VocabEntry {
  id: string;
  word: string;
  pos: string;
  meaning: string;
  bn: string;
  example: string;
  collocations: string[];
  synonyms: string[];
  commonMistake: string;
  topic: string;
  /** curriculum week (1–8) in which the word is introduced */
  week: number;
}

export interface GrammarTopic {
  id: string;
  title: string;
  /** adaptive-engine tag, e.g. "grammar.articles" */
  tag: string;
  explanation: ContentBlock[];
  examples: { wrong: string; right: string; why: string }[];
  questions: ObjectiveQuestion[];
}

export interface QuestionGroup {
  id: string;
  type: QuestionType;
  instructions: string;
  /** shared option list for matching groups (questions then repeat it in `options`) */
  sharedOptions?: string[];
  /** summary / notes / table text containing numbered gaps such as "(14) ____" */
  stimulus?: string;
  questions: ObjectiveQuestion[];
}

export type VisualSpec =
  | {
      kind: "line" | "bar" | "pie" | "table";
      title: string;
      unit?: string;
      /** key in each data row used for the category / x axis */
      xKey: string;
      series: string[];
      data: Record<string, string | number>[];
    }
  | { kind: "process" | "map"; title: string; description: string; steps: string[] };

export type Provenance =
  | "original-ielts-style"
  | "authentic-cambridge-upload"
  | "official-sample"
  | "external-resource";

export interface WritingPrompt {
  id: string;
  task: 1 | 2;
  /** task 1: line/bar/pie/table/map/process/mixed; task 2: opinion/discussion/advantages-disadvantages/problem-solution/two-part */
  category: string;
  prompt: string;
  visual?: VisualSpec;
  modelAnswer?: string;
  /** notes on why the model answer works */
  modelNotes?: string[];
}

export interface SpeakingSet {
  id: string;
  topic: string;
  part1: string[];
  part2: { cueCard: string; bullets: string[] };
  part3: string[];
}

export interface PracticeTest {
  id: string;
  title: string;
  provenance: Provenance;
  book?: number;
  testNumber?: number;
  year?: number;
  listening?: {
    sections: {
      n: 1 | 2 | 3 | 4;
      title: string;
      context: string;
      /** original tests: script spoken by browser speech synthesis; imported tests: transcript if supplied */
      script?: string;
      /** imported tests: id of the uploaded audio material */
      audioMaterialId?: string;
      groups: QuestionGroup[];
    }[];
  };
  reading?: {
    passages: {
      n: 1 | 2 | 3;
      title: string;
      /** paragraphs separated by a blank line; start a paragraph with "A. " etc. when questions refer to lettered paragraphs */
      text: string;
      groups: QuestionGroup[];
    }[];
  };
  writing?: { task1: WritingPrompt; task2: WritingPrompt };
  speaking?: SpeakingSet;
  /** test-specific raw-score → band table if the source publishes one: [minimumCorrect, band][] */
  bandTable?: { listening?: [number, number][]; reading?: [number, number][] };
}
