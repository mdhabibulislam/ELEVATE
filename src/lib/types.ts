/**
 * Row types. Local IndexedDB rows have exactly the same shape as the Supabase tables
 * (see supabase/migrations), so sync is a plain upsert/select per table.
 */
export interface BaseRow {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Profile extends BaseRow {
  full_name: string;
  age: number | null;
  sex: "male" | "female" | "unspecified";
  height_cm: number | null;
  height_confirmed: boolean;
  exercise_experience: "none" | "under-6-months" | "6-24-months" | "over-2-years" | null;
  training_mode: "home" | "gym";
  equipment: string[];
  dietary_restrictions: string[];
  health_limitations: string;
  /** user acknowledged the medical-assessment recommendation */
  medical_ack: boolean;
  /** user has spoken to a clinician / dietitian about weight gain */
  clinician_consulted: boolean;
  onboarded_at: string | null;
}

export interface Schedule {
  wake: string;
  weigh: string;
  breakfast: string;
  workout: string;
  vocab: string;
  lunch: string;
  snack: string;
  lesson: string;
  practice: string;
  dinner: string;
  speaking: string;
  review: string;
  sleep: string;
  workStart: string;
  workEnd: string;
}

export interface UserPreferences extends BaseRow {
  timezone: string;
  schedule: Schedule;
  study_minutes: number;
  bengali_meanings: boolean;
  listening_format: "paper" | "computer";
  quiet_start: string;
  quiet_end: string;
  notification_categories: Record<string, boolean>;
  missed_reminders: boolean;
  food_budget_bdt: number | null;
  /** user-entered grocery prices in BDT keyed by food id – never prefilled */
  food_prices: Record<string, number>;
  meal_scale: number;
}

export interface Goal extends BaseRow {
  kind: "weight" | "ielts";
  start_date: string;
  target_date: string;
  baseline: number;
  target: number;
  /** ielts: component targets + previous component scores; weight: monthly milestones */
  details: Record<string, unknown>;
}

export type TaskStatus = "pending" | "done" | "skipped" | "snoozed";
export type TaskCategory = "weight" | "meal" | "workout" | "recovery" | "ielts" | "vocab" | "mock" | "review";

export interface DailyTask extends BaseRow {
  date: string;
  key: string;
  status: TaskStatus;
  /** HH:MM override when rescheduled */
  rescheduled_time: string | null;
  snoozed_until: string | null;
  completed_at: string | null;
}

export interface DailyPlan extends BaseRow {
  date: string;
  review_notes: string;
  went_well: string;
  change_tomorrow: string;
}

export interface TaskCompletion extends BaseRow {
  date: string;
  key: string;
  action: TaskStatus | "rescheduled";
  at: string;
}

export interface WeightLog extends BaseRow {
  date: string;
  weight_kg: number;
  notes: string;
  history: { weight_kg: number; at: string }[];
}

export interface BodyMeasurement extends BaseRow {
  date: string;
  chest_cm: number | null;
  waist_cm: number | null;
  hips_cm: number | null;
  arm_cm: number | null;
  thigh_cm: number | null;
  calf_cm: number | null;
}

export interface ProgressPhoto extends BaseRow {
  date: string;
  storage_path: string;
  note: string;
}

export interface WorkoutSession extends BaseRow {
  date: string;
  session_key: string;
  mode: "home" | "gym";
  phase: number;
  status: "active" | "paused" | "finished" | "abandoned";
  started_at: string;
  finished_at: string | null;
  /** accumulated paused milliseconds */
  paused_ms: number;
  paused_at: string | null;
  /** UTC ISO deadline of the running rest timer, null when none */
  rest_deadline: string | null;
  /** exercise order with substitutions applied */
  plan: { exerciseId: string; sets: number; repMin: number; repMax: number; restSec: number }[];
  cursor: { item: number; set: number };
  rpe: number | null;
  pain: boolean;
  fatigue: "normal" | "high" | null;
  notes: string;
}

export interface WorkoutSet extends BaseRow {
  session_id: string;
  exercise_id: string;
  set_no: number;
  reps: number | null;
  weight_kg: number | null;
  skipped: boolean;
  completed_at: string;
}

export interface RecoveryLog extends BaseRow {
  date: string;
  sleep_hours: number | null;
  soreness: number | null;
  energy: number | null;
  symptoms: string[];
  notes: string;
}

export interface NutritionLog extends BaseRow {
  date: string;
  slot: string;
  template_id: string;
  used_alternative: boolean;
  completed: boolean;
  kcal: number;
  protein: number;
}

export interface LessonAttempt extends BaseRow {
  lesson_id: string;
  status: "in-progress" | "completed";
  step: number;
  answers: Record<string, string>;
  checked: Record<string, boolean>;
  self_done: Record<string, boolean>;
  score_pct: number | null;
  minutes: number;
  started_at: string;
  completed_at: string | null;
}

export interface VocabReview extends BaseRow {
  vocab_id: string;
  stage: number;
  due_date: string;
  reviews: number;
  lapses: number;
  last_result: "again" | "good" | "easy" | null;
  last_reviewed_at: string | null;
}

export interface ErrorLog extends BaseRow {
  source: "lesson" | "test" | "grammar" | "manual";
  tag: string;
  question_id: string;
  prompt: string;
  user_answer: string;
  correct_answer: string;
  note: string;
  resolved: boolean;
  at: string;
}

export interface MockTestRow extends BaseRow {
  title: string;
  provenance: string;
  book: number | null;
  test_number: number | null;
  year: number | null;
  status: "awaiting-verification" | "verified";
  /** PracticeTest JSON with answers and explanations stripped */
  content: unknown;
  question_count: number;
}

export interface TestAttempt extends BaseRow {
  test_id: string;
  test_title: string;
  provenance: string;
  /** which paper: one skill or the full sequence */
  kind: "listening" | "reading" | "writing" | "speaking";
  /** groups the four papers of one full mock */
  mock_group: string | null;
  mode: "exam" | "practice";
  familiar: boolean;
  status: "active" | "submitted";
  started_at: string;
  /** UTC ISO; remaining time is always derived from this, never from a ticking counter */
  deadline_at: string | null;
  submitted_at: string | null;
  auto_submitted: boolean;
  interruptions: number;
  answers: Record<string, string>;
  flags: Record<string, boolean>;
  notes: Record<string, string>;
  highlights: Record<string, string[]>;
  position: number;
  raw_score: number | null;
  total: number | null;
  band: number | null;
  band_method: string | null;
}

export interface QuestionResponse extends BaseRow {
  attempt_id: string;
  question_id: string;
  n: number;
  type: string;
  tag: string;
  response: string;
  correct: boolean;
  correct_answer: string;
  explanation: string;
}

export interface WritingSubmission extends BaseRow {
  prompt_id: string;
  prompt_text: string;
  task: 1 | 2;
  attempt_id: string | null;
  text: string;
  word_count: number;
  status: "draft" | "submitted";
  drafts: { at: string; text: string }[];
  started_at: string;
  deadline_at: string | null;
  submitted_at: string | null;
  timed: boolean;
}

export interface SpeakingRecording extends BaseRow {
  set_id: string;
  part: 1 | 2 | 3;
  prompt: string;
  attempt_id: string | null;
  storage_path: string;
  mime: string;
  duration_sec: number;
  recorded_at: string;
}

export interface RubricAssessment extends BaseRow {
  subject_type: "writing" | "speaking";
  subject_id: string;
  assessor: "self" | "teacher";
  assessor_name: string;
  criteria: Record<string, number>;
  band: number;
  notes: string;
  assessed_at: string;
}

export interface SkillScore extends BaseRow {
  skill: "listening" | "reading" | "writing" | "speaking";
  band: number;
  raw: number | null;
  total: number | null;
  date: string;
  source: "mock" | "practice";
  attempt_id: string | null;
  mock_group: string | null;
  assessor: "objective" | "self" | "teacher";
  timed: boolean;
  familiar: boolean;
  method: string;
}

export interface WeeklyReport extends BaseRow {
  week_start: string;
  data: unknown;
}

export interface Material extends BaseRow {
  name: string;
  mime: string;
  size: number;
  category: string;
  tags: string[];
  source: string;
  storage_path: string;
  uploaded_at: string;
}

export interface MaterialLink extends BaseRow {
  material_id: string;
  target_type: "lesson" | "exam" | "workout" | "exercise";
  target_id: string;
}

export interface ImportJob extends BaseRow {
  kind: string;
  file_name: string;
  status: "parsed" | "needs-verification" | "verified" | "failed";
  rows: number;
  errors: string[];
  at: string;
}

export interface CustomVocab extends BaseRow {
  word: string;
  pos: string;
  meaning: string;
  bn: string;
  example: string;
  collocations: string[];
  synonyms: string[];
  common_mistake: string;
  topic: string;
}

export interface Reminder extends BaseRow {
  key: string;
  category: string;
  title: string;
  body: string;
  time_local: string;
  days: number[];
  enabled: boolean;
  url: string;
}

export interface TableMap {
  profiles: Profile;
  user_preferences: UserPreferences;
  goals: Goal;
  daily_tasks: DailyTask;
  daily_plans: DailyPlan;
  task_completions: TaskCompletion;
  weight_logs: WeightLog;
  body_measurements: BodyMeasurement;
  progress_photos: ProgressPhoto;
  workout_sessions: WorkoutSession;
  workout_sets: WorkoutSet;
  recovery_logs: RecoveryLog;
  nutrition_logs: NutritionLog;
  lesson_attempts: LessonAttempt;
  vocabulary_reviews: VocabReview;
  vocabulary: CustomVocab;
  error_logs: ErrorLog;
  mock_tests: MockTestRow;
  test_attempts: TestAttempt;
  question_responses: QuestionResponse;
  writing_submissions: WritingSubmission;
  speaking_recordings: SpeakingRecording;
  rubric_assessments: RubricAssessment;
  skill_scores: SkillScore;
  weekly_reports: WeeklyReport;
  materials: Material;
  material_links: MaterialLink;
  import_jobs: ImportJob;
  reminders: Reminder;
}

export type TableName = keyof TableMap;

export const SYNC_TABLES: TableName[] = [
  "profiles",
  "user_preferences",
  "goals",
  "daily_tasks",
  "daily_plans",
  "task_completions",
  "weight_logs",
  "body_measurements",
  "progress_photos",
  "workout_sessions",
  "workout_sets",
  "recovery_logs",
  "nutrition_logs",
  "lesson_attempts",
  "vocabulary_reviews",
  "vocabulary",
  "error_logs",
  "mock_tests",
  "test_attempts",
  "question_responses",
  "writing_submissions",
  "speaking_recordings",
  "rubric_assessments",
  "skill_scores",
  "weekly_reports",
  "materials",
  "material_links",
  "import_jobs",
  "reminders",
];
