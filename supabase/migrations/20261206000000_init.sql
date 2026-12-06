-- ELEVATE initial schema. Mirrors src/lib/types.ts; every table is private per user (RLS).
-- synced_at is set by the server on every write and drives incremental pull (src/lib/sync.ts).

create or replace function public.set_synced_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.synced_at := clock_timestamp();
  return new;
end $$;

create table public.profiles (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  full_name text not null default '',
  age int,
  sex text not null default 'unspecified',
  height_cm numeric,
  height_confirmed boolean not null default false,
  exercise_experience text,
  training_mode text not null default 'home',
  equipment text[] not null default '{}',
  dietary_restrictions text[] not null default '{}',
  health_limitations text not null default '',
  medical_ack boolean not null default false,
  clinician_consulted boolean not null default false,
  onboarded_at timestamptz
);
create index profiles_user_synced_idx on public.profiles (user_id, synced_at);
create trigger profiles_synced_at before insert or update on public.profiles for each row execute function public.set_synced_at();
alter table public.profiles enable row level security;
create policy "profiles select own" on public.profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy "profiles insert own" on public.profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "profiles update own" on public.profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "profiles delete own" on public.profiles for delete to authenticated using ((select auth.uid()) = user_id);

create table public.user_preferences (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  timezone text,
  schedule jsonb,
  study_minutes int,
  bengali_meanings boolean,
  listening_format text,
  quiet_start text,
  quiet_end text,
  notification_categories jsonb,
  missed_reminders boolean,
  food_budget_bdt numeric,
  food_prices jsonb,
  meal_scale numeric
);
create index user_preferences_user_synced_idx on public.user_preferences (user_id, synced_at);
create trigger user_preferences_synced_at before insert or update on public.user_preferences for each row execute function public.set_synced_at();
alter table public.user_preferences enable row level security;
create policy "user_preferences select own" on public.user_preferences for select to authenticated using ((select auth.uid()) = user_id);
create policy "user_preferences insert own" on public.user_preferences for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "user_preferences update own" on public.user_preferences for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "user_preferences delete own" on public.user_preferences for delete to authenticated using ((select auth.uid()) = user_id);

create table public.goals (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  kind text not null,
  start_date date,
  target_date date,
  baseline numeric,
  target numeric,
  details jsonb
);
create index goals_user_synced_idx on public.goals (user_id, synced_at);
create trigger goals_synced_at before insert or update on public.goals for each row execute function public.set_synced_at();
alter table public.goals enable row level security;
create policy "goals select own" on public.goals for select to authenticated using ((select auth.uid()) = user_id);
create policy "goals insert own" on public.goals for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "goals update own" on public.goals for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "goals delete own" on public.goals for delete to authenticated using ((select auth.uid()) = user_id);

create table public.daily_tasks (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  key text not null,
  status text not null,
  rescheduled_time text,
  snoozed_until timestamptz,
  completed_at timestamptz
);
create index daily_tasks_user_synced_idx on public.daily_tasks (user_id, synced_at);
create trigger daily_tasks_synced_at before insert or update on public.daily_tasks for each row execute function public.set_synced_at();
alter table public.daily_tasks enable row level security;
create policy "daily_tasks select own" on public.daily_tasks for select to authenticated using ((select auth.uid()) = user_id);
create policy "daily_tasks insert own" on public.daily_tasks for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "daily_tasks update own" on public.daily_tasks for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "daily_tasks delete own" on public.daily_tasks for delete to authenticated using ((select auth.uid()) = user_id);

create table public.daily_plans (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  review_notes text,
  went_well text,
  change_tomorrow text
);
create index daily_plans_user_synced_idx on public.daily_plans (user_id, synced_at);
create trigger daily_plans_synced_at before insert or update on public.daily_plans for each row execute function public.set_synced_at();
alter table public.daily_plans enable row level security;
create policy "daily_plans select own" on public.daily_plans for select to authenticated using ((select auth.uid()) = user_id);
create policy "daily_plans insert own" on public.daily_plans for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "daily_plans update own" on public.daily_plans for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "daily_plans delete own" on public.daily_plans for delete to authenticated using ((select auth.uid()) = user_id);

create table public.task_completions (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  key text not null,
  action text not null,
  at timestamptz
);
create index task_completions_user_synced_idx on public.task_completions (user_id, synced_at);
create trigger task_completions_synced_at before insert or update on public.task_completions for each row execute function public.set_synced_at();
alter table public.task_completions enable row level security;
create policy "task_completions select own" on public.task_completions for select to authenticated using ((select auth.uid()) = user_id);
create policy "task_completions insert own" on public.task_completions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "task_completions update own" on public.task_completions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "task_completions delete own" on public.task_completions for delete to authenticated using ((select auth.uid()) = user_id);

create table public.weight_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  weight_kg numeric not null,
  notes text,
  history jsonb
);
create index weight_logs_user_synced_idx on public.weight_logs (user_id, synced_at);
create trigger weight_logs_synced_at before insert or update on public.weight_logs for each row execute function public.set_synced_at();
alter table public.weight_logs enable row level security;
create policy "weight_logs select own" on public.weight_logs for select to authenticated using ((select auth.uid()) = user_id);
create policy "weight_logs insert own" on public.weight_logs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "weight_logs update own" on public.weight_logs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "weight_logs delete own" on public.weight_logs for delete to authenticated using ((select auth.uid()) = user_id);

create table public.body_measurements (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  chest_cm numeric,
  waist_cm numeric,
  hips_cm numeric,
  arm_cm numeric,
  thigh_cm numeric,
  calf_cm numeric
);
create index body_measurements_user_synced_idx on public.body_measurements (user_id, synced_at);
create trigger body_measurements_synced_at before insert or update on public.body_measurements for each row execute function public.set_synced_at();
alter table public.body_measurements enable row level security;
create policy "body_measurements select own" on public.body_measurements for select to authenticated using ((select auth.uid()) = user_id);
create policy "body_measurements insert own" on public.body_measurements for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "body_measurements update own" on public.body_measurements for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "body_measurements delete own" on public.body_measurements for delete to authenticated using ((select auth.uid()) = user_id);

create table public.progress_photos (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  storage_path text not null,
  note text
);
create index progress_photos_user_synced_idx on public.progress_photos (user_id, synced_at);
create trigger progress_photos_synced_at before insert or update on public.progress_photos for each row execute function public.set_synced_at();
alter table public.progress_photos enable row level security;
create policy "progress_photos select own" on public.progress_photos for select to authenticated using ((select auth.uid()) = user_id);
create policy "progress_photos insert own" on public.progress_photos for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "progress_photos update own" on public.progress_photos for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "progress_photos delete own" on public.progress_photos for delete to authenticated using ((select auth.uid()) = user_id);

create table public.workout_sessions (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  session_key text,
  mode text,
  phase int,
  status text,
  started_at timestamptz,
  finished_at timestamptz,
  paused_ms bigint,
  paused_at timestamptz,
  rest_deadline timestamptz,
  plan jsonb,
  cursor jsonb,
  rpe numeric,
  pain boolean,
  fatigue text,
  notes text
);
create index workout_sessions_user_synced_idx on public.workout_sessions (user_id, synced_at);
create trigger workout_sessions_synced_at before insert or update on public.workout_sessions for each row execute function public.set_synced_at();
alter table public.workout_sessions enable row level security;
create policy "workout_sessions select own" on public.workout_sessions for select to authenticated using ((select auth.uid()) = user_id);
create policy "workout_sessions insert own" on public.workout_sessions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "workout_sessions update own" on public.workout_sessions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "workout_sessions delete own" on public.workout_sessions for delete to authenticated using ((select auth.uid()) = user_id);

create table public.workout_sets (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  session_id uuid,
  exercise_id text,
  set_no int,
  reps int,
  weight_kg numeric,
  skipped boolean,
  completed_at timestamptz
);
create index workout_sets_user_synced_idx on public.workout_sets (user_id, synced_at);
create trigger workout_sets_synced_at before insert or update on public.workout_sets for each row execute function public.set_synced_at();
alter table public.workout_sets enable row level security;
create policy "workout_sets select own" on public.workout_sets for select to authenticated using ((select auth.uid()) = user_id);
create policy "workout_sets insert own" on public.workout_sets for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "workout_sets update own" on public.workout_sets for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "workout_sets delete own" on public.workout_sets for delete to authenticated using ((select auth.uid()) = user_id);

create table public.recovery_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  sleep_hours numeric,
  soreness numeric,
  energy numeric,
  symptoms text[],
  notes text
);
create index recovery_logs_user_synced_idx on public.recovery_logs (user_id, synced_at);
create trigger recovery_logs_synced_at before insert or update on public.recovery_logs for each row execute function public.set_synced_at();
alter table public.recovery_logs enable row level security;
create policy "recovery_logs select own" on public.recovery_logs for select to authenticated using ((select auth.uid()) = user_id);
create policy "recovery_logs insert own" on public.recovery_logs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "recovery_logs update own" on public.recovery_logs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "recovery_logs delete own" on public.recovery_logs for delete to authenticated using ((select auth.uid()) = user_id);

create table public.nutrition_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  date date not null,
  slot text,
  template_id text,
  used_alternative boolean,
  completed boolean,
  kcal numeric,
  protein numeric
);
create index nutrition_logs_user_synced_idx on public.nutrition_logs (user_id, synced_at);
create trigger nutrition_logs_synced_at before insert or update on public.nutrition_logs for each row execute function public.set_synced_at();
alter table public.nutrition_logs enable row level security;
create policy "nutrition_logs select own" on public.nutrition_logs for select to authenticated using ((select auth.uid()) = user_id);
create policy "nutrition_logs insert own" on public.nutrition_logs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "nutrition_logs update own" on public.nutrition_logs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "nutrition_logs delete own" on public.nutrition_logs for delete to authenticated using ((select auth.uid()) = user_id);

create table public.lesson_attempts (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  lesson_id text,
  status text,
  step int,
  answers jsonb,
  checked jsonb,
  self_done jsonb,
  score_pct numeric,
  minutes numeric,
  started_at timestamptz,
  completed_at timestamptz
);
create index lesson_attempts_user_synced_idx on public.lesson_attempts (user_id, synced_at);
create trigger lesson_attempts_synced_at before insert or update on public.lesson_attempts for each row execute function public.set_synced_at();
alter table public.lesson_attempts enable row level security;
create policy "lesson_attempts select own" on public.lesson_attempts for select to authenticated using ((select auth.uid()) = user_id);
create policy "lesson_attempts insert own" on public.lesson_attempts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "lesson_attempts update own" on public.lesson_attempts for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "lesson_attempts delete own" on public.lesson_attempts for delete to authenticated using ((select auth.uid()) = user_id);

create table public.vocabulary_reviews (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  vocab_id text,
  stage int,
  due_date date,
  reviews int,
  lapses int,
  last_result text,
  last_reviewed_at timestamptz
);
create index vocabulary_reviews_user_synced_idx on public.vocabulary_reviews (user_id, synced_at);
create trigger vocabulary_reviews_synced_at before insert or update on public.vocabulary_reviews for each row execute function public.set_synced_at();
alter table public.vocabulary_reviews enable row level security;
create policy "vocabulary_reviews select own" on public.vocabulary_reviews for select to authenticated using ((select auth.uid()) = user_id);
create policy "vocabulary_reviews insert own" on public.vocabulary_reviews for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "vocabulary_reviews update own" on public.vocabulary_reviews for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "vocabulary_reviews delete own" on public.vocabulary_reviews for delete to authenticated using ((select auth.uid()) = user_id);

create table public.vocabulary (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  word text,
  pos text,
  meaning text,
  bn text,
  example text,
  collocations text[],
  synonyms text[],
  common_mistake text,
  topic text
);
create index vocabulary_user_synced_idx on public.vocabulary (user_id, synced_at);
create trigger vocabulary_synced_at before insert or update on public.vocabulary for each row execute function public.set_synced_at();
alter table public.vocabulary enable row level security;
create policy "vocabulary select own" on public.vocabulary for select to authenticated using ((select auth.uid()) = user_id);
create policy "vocabulary insert own" on public.vocabulary for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "vocabulary update own" on public.vocabulary for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "vocabulary delete own" on public.vocabulary for delete to authenticated using ((select auth.uid()) = user_id);

create table public.error_logs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  source text,
  tag text,
  question_id text,
  prompt text,
  user_answer text,
  correct_answer text,
  note text,
  resolved boolean,
  at timestamptz
);
create index error_logs_user_synced_idx on public.error_logs (user_id, synced_at);
create trigger error_logs_synced_at before insert or update on public.error_logs for each row execute function public.set_synced_at();
alter table public.error_logs enable row level security;
create policy "error_logs select own" on public.error_logs for select to authenticated using ((select auth.uid()) = user_id);
create policy "error_logs insert own" on public.error_logs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "error_logs update own" on public.error_logs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "error_logs delete own" on public.error_logs for delete to authenticated using ((select auth.uid()) = user_id);

create table public.mock_tests (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  title text,
  provenance text,
  book int,
  test_number int,
  year int,
  status text,
  content jsonb,
  question_count int
);
create index mock_tests_user_synced_idx on public.mock_tests (user_id, synced_at);
create trigger mock_tests_synced_at before insert or update on public.mock_tests for each row execute function public.set_synced_at();
alter table public.mock_tests enable row level security;
create policy "mock_tests select own" on public.mock_tests for select to authenticated using ((select auth.uid()) = user_id);
create policy "mock_tests insert own" on public.mock_tests for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "mock_tests update own" on public.mock_tests for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "mock_tests delete own" on public.mock_tests for delete to authenticated using ((select auth.uid()) = user_id);

create table public.test_attempts (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  test_id text,
  test_title text,
  provenance text,
  kind text,
  mock_group text,
  mode text,
  familiar boolean,
  status text,
  started_at timestamptz,
  deadline_at timestamptz,
  submitted_at timestamptz,
  auto_submitted boolean,
  interruptions int,
  answers jsonb,
  flags jsonb,
  notes jsonb,
  highlights jsonb,
  position int,
  raw_score numeric,
  total numeric,
  band numeric,
  band_method text
);
create index test_attempts_user_synced_idx on public.test_attempts (user_id, synced_at);
create trigger test_attempts_synced_at before insert or update on public.test_attempts for each row execute function public.set_synced_at();
alter table public.test_attempts enable row level security;
create policy "test_attempts select own" on public.test_attempts for select to authenticated using ((select auth.uid()) = user_id);
create policy "test_attempts insert own" on public.test_attempts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "test_attempts update own" on public.test_attempts for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "test_attempts delete own" on public.test_attempts for delete to authenticated using ((select auth.uid()) = user_id);

create table public.question_responses (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  attempt_id uuid,
  question_id text,
  n int,
  type text,
  tag text,
  response text,
  correct boolean,
  correct_answer text,
  explanation text
);
create index question_responses_user_synced_idx on public.question_responses (user_id, synced_at);
create trigger question_responses_synced_at before insert or update on public.question_responses for each row execute function public.set_synced_at();
alter table public.question_responses enable row level security;
create policy "question_responses select own" on public.question_responses for select to authenticated using ((select auth.uid()) = user_id);
create policy "question_responses insert own" on public.question_responses for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "question_responses update own" on public.question_responses for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "question_responses delete own" on public.question_responses for delete to authenticated using ((select auth.uid()) = user_id);

create table public.writing_submissions (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  prompt_id text,
  prompt_text text,
  task int,
  attempt_id uuid,
  text text,
  word_count int,
  status text,
  drafts jsonb,
  started_at timestamptz,
  deadline_at timestamptz,
  submitted_at timestamptz,
  timed boolean
);
create index writing_submissions_user_synced_idx on public.writing_submissions (user_id, synced_at);
create trigger writing_submissions_synced_at before insert or update on public.writing_submissions for each row execute function public.set_synced_at();
alter table public.writing_submissions enable row level security;
create policy "writing_submissions select own" on public.writing_submissions for select to authenticated using ((select auth.uid()) = user_id);
create policy "writing_submissions insert own" on public.writing_submissions for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "writing_submissions update own" on public.writing_submissions for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "writing_submissions delete own" on public.writing_submissions for delete to authenticated using ((select auth.uid()) = user_id);

create table public.speaking_recordings (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  set_id text,
  part int,
  prompt text,
  attempt_id uuid,
  storage_path text,
  mime text,
  duration_sec numeric,
  recorded_at timestamptz
);
create index speaking_recordings_user_synced_idx on public.speaking_recordings (user_id, synced_at);
create trigger speaking_recordings_synced_at before insert or update on public.speaking_recordings for each row execute function public.set_synced_at();
alter table public.speaking_recordings enable row level security;
create policy "speaking_recordings select own" on public.speaking_recordings for select to authenticated using ((select auth.uid()) = user_id);
create policy "speaking_recordings insert own" on public.speaking_recordings for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "speaking_recordings update own" on public.speaking_recordings for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "speaking_recordings delete own" on public.speaking_recordings for delete to authenticated using ((select auth.uid()) = user_id);

create table public.rubric_assessments (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  subject_type text,
  subject_id text,
  assessor text,
  assessor_name text,
  criteria jsonb,
  band numeric,
  notes text,
  assessed_at timestamptz
);
create index rubric_assessments_user_synced_idx on public.rubric_assessments (user_id, synced_at);
create trigger rubric_assessments_synced_at before insert or update on public.rubric_assessments for each row execute function public.set_synced_at();
alter table public.rubric_assessments enable row level security;
create policy "rubric_assessments select own" on public.rubric_assessments for select to authenticated using ((select auth.uid()) = user_id);
create policy "rubric_assessments insert own" on public.rubric_assessments for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "rubric_assessments update own" on public.rubric_assessments for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "rubric_assessments delete own" on public.rubric_assessments for delete to authenticated using ((select auth.uid()) = user_id);

create table public.skill_scores (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  skill text,
  band numeric,
  raw numeric,
  total numeric,
  date date,
  source text,
  attempt_id uuid,
  mock_group text,
  assessor text,
  timed boolean,
  familiar boolean,
  method text
);
create index skill_scores_user_synced_idx on public.skill_scores (user_id, synced_at);
create trigger skill_scores_synced_at before insert or update on public.skill_scores for each row execute function public.set_synced_at();
alter table public.skill_scores enable row level security;
create policy "skill_scores select own" on public.skill_scores for select to authenticated using ((select auth.uid()) = user_id);
create policy "skill_scores insert own" on public.skill_scores for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "skill_scores update own" on public.skill_scores for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "skill_scores delete own" on public.skill_scores for delete to authenticated using ((select auth.uid()) = user_id);

create table public.weekly_reports (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  week_start date,
  data jsonb
);
create index weekly_reports_user_synced_idx on public.weekly_reports (user_id, synced_at);
create trigger weekly_reports_synced_at before insert or update on public.weekly_reports for each row execute function public.set_synced_at();
alter table public.weekly_reports enable row level security;
create policy "weekly_reports select own" on public.weekly_reports for select to authenticated using ((select auth.uid()) = user_id);
create policy "weekly_reports insert own" on public.weekly_reports for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "weekly_reports update own" on public.weekly_reports for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "weekly_reports delete own" on public.weekly_reports for delete to authenticated using ((select auth.uid()) = user_id);

create table public.materials (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  name text,
  mime text,
  size bigint,
  category text,
  tags text[],
  source text,
  storage_path text,
  uploaded_at timestamptz
);
create index materials_user_synced_idx on public.materials (user_id, synced_at);
create trigger materials_synced_at before insert or update on public.materials for each row execute function public.set_synced_at();
alter table public.materials enable row level security;
create policy "materials select own" on public.materials for select to authenticated using ((select auth.uid()) = user_id);
create policy "materials insert own" on public.materials for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "materials update own" on public.materials for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "materials delete own" on public.materials for delete to authenticated using ((select auth.uid()) = user_id);

create table public.material_links (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  material_id uuid,
  target_type text,
  target_id text
);
create index material_links_user_synced_idx on public.material_links (user_id, synced_at);
create trigger material_links_synced_at before insert or update on public.material_links for each row execute function public.set_synced_at();
alter table public.material_links enable row level security;
create policy "material_links select own" on public.material_links for select to authenticated using ((select auth.uid()) = user_id);
create policy "material_links insert own" on public.material_links for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "material_links update own" on public.material_links for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "material_links delete own" on public.material_links for delete to authenticated using ((select auth.uid()) = user_id);

create table public.import_jobs (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  kind text,
  file_name text,
  status text,
  rows int,
  errors text[],
  at timestamptz
);
create index import_jobs_user_synced_idx on public.import_jobs (user_id, synced_at);
create trigger import_jobs_synced_at before insert or update on public.import_jobs for each row execute function public.set_synced_at();
alter table public.import_jobs enable row level security;
create policy "import_jobs select own" on public.import_jobs for select to authenticated using ((select auth.uid()) = user_id);
create policy "import_jobs insert own" on public.import_jobs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "import_jobs update own" on public.import_jobs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "import_jobs delete own" on public.import_jobs for delete to authenticated using ((select auth.uid()) = user_id);

create table public.reminders (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  synced_at timestamptz not null default clock_timestamp(),
  key text,
  category text,
  title text,
  body text,
  time_local text,
  days int[],
  enabled boolean,
  url text
);
create index reminders_user_synced_idx on public.reminders (user_id, synced_at);
create trigger reminders_synced_at before insert or update on public.reminders for each row execute function public.set_synced_at();
alter table public.reminders enable row level security;
create policy "reminders select own" on public.reminders for select to authenticated using ((select auth.uid()) = user_id);
create policy "reminders insert own" on public.reminders for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "reminders update own" on public.reminders for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "reminders delete own" on public.reminders for delete to authenticated using ((select auth.uid()) = user_id);

-- Answer keys for user-imported tests (src/lib/ielts/tests.ts). Own rows only.
create table public.question_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  test_id uuid not null,
  question_id text not null,
  accepted text[] not null default '{}',
  explanation text not null default '',
  created_at timestamptz not null default now(),
  unique (test_id, question_id)
);
alter table public.question_answers enable row level security;
create policy "question_answers select own" on public.question_answers for select to authenticated using ((select auth.uid()) = user_id);
create policy "question_answers insert own" on public.question_answers for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "question_answers update own" on public.question_answers for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Private file bucket: objects live under <user id>/...
insert into storage.buckets (id, name, public) values ('private', 'private', false) on conflict (id) do nothing;
create policy "private bucket read own" on storage.objects for select to authenticated using (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "private bucket insert own" on storage.objects for insert to authenticated with check (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "private bucket update own" on storage.objects for update to authenticated using (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "private bucket delete own" on storage.objects for delete to authenticated using (bucket_id = 'private' and (storage.foldername(name))[1] = (select auth.uid())::text);
