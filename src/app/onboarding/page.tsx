"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { Button, Field, Input, Label, Logo, Notice, ProgressBar, Select, Textarea, Toggle, cx } from "@/components/ui";
import { DEFAULT_SCHEDULE, NOTIFICATION_CATEGORIES, defaultPreferences, useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { addMonths, today } from "@/lib/dates";
import { bmi, bmiCategory, round1 } from "@/lib/fitness";
import { syncReminders } from "@/lib/reminders";

const num = (min: number, max: number, msg: string) => z.coerce.number({ message: msg }).min(min, msg).max(max, msg);
const optBand = z.union([z.literal(""), z.coerce.number().min(0).max(9)]).optional();
const time = z.string().regex(/^\d{2}:\d{2}$/, "Choose a time");

const schema = z.object({
  full_name: z.string().trim().min(1, "Enter your name"),
  age: num(13, 100, "Enter your age (13–100)"),
  sex: z.enum(["male", "female", "unspecified"]),
  height_cm: num(120, 230, "Enter your height in cm"),
  height_confirmed: z.literal(true, { message: "Please confirm your height" }),

  weight: num(25, 250, "Enter your current weight in kg"),
  target_weight: num(25, 250, "Enter your target weight in kg"),
  months: num(1, 24, "1–24 months"),
  health_limitations: z.string(),
  clinician_consulted: z.boolean(),
  medical_ack: z.literal(true, { message: "Please acknowledge this before continuing" }),

  exercise_experience: z.enum(["none", "under-6-months", "6-24-months", "over-2-years"], { message: "Choose one" }),
  training_mode: z.enum(["home", "gym"]),
  equipment: z.array(z.string()),
  dietary_restrictions: z.array(z.string()),

  prev_overall: num(0, 9, "Band 0–9"),
  prev_l: optBand,
  prev_r: optBand,
  prev_w: optBand,
  prev_s: optBand,
  target_overall: num(1, 9, "Band 1–9"),
  target_l: num(1, 9, "Band 1–9"),
  target_r: num(1, 9, "Band 1–9"),
  target_w: num(1, 9, "Band 1–9"),
  target_s: num(1, 9, "Band 1–9"),
  ielts_months: num(1, 12, "1–12 months"),

  wake: time,
  sleep: time,
  workStart: time,
  workEnd: time,
  workout: time,
  lesson: time,
  study_minutes: num(30, 300, "30–300 minutes"),

  quiet_start: time,
  quiet_end: time,
  categories: z.record(z.string(), z.boolean()),
});
type Form = z.infer<typeof schema>;
type In = z.input<typeof schema>;

const STEPS: { title: string; fields: FieldPath<In>[] }[] = [
  { title: "Personal profile", fields: ["full_name", "age", "sex", "height_cm", "height_confirmed"] },
  { title: "Fitness goals and health", fields: ["weight", "target_weight", "months", "health_limitations", "medical_ack"] },
  { title: "Equipment and experience", fields: ["exercise_experience", "training_mode"] },
  { title: "IELTS goals", fields: ["prev_overall", "prev_l", "prev_r", "prev_w", "prev_s", "target_overall", "target_l", "target_r", "target_w", "target_s", "ielts_months"] },
  { title: "Daily schedule", fields: ["wake", "sleep", "workStart", "workEnd", "workout", "lesson", "study_minutes"] },
  { title: "Notifications", fields: ["quiet_start", "quiet_end"] },
  { title: "Review and activate", fields: [] },
];

const EQUIPMENT = ["Resistance band", "Dumbbells", "Backpack for loading", "Sturdy chair", "Pull-up bar", "Barbell and plates", "Machines (gym)", "Bathroom scale"];
const DIET = ["Vegetarian", "No beef", "No fish", "No eggs", "Lactose intolerant", "Nut allergy", "Gluten-free"];

export default function Onboarding() {
  const router = useRouter();
  const { status, userId } = useApp();
  const [step, setStep] = useState(0);
  const f = useForm<In, unknown, Form>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      full_name: "",
      age: "" as never,
      sex: "unspecified",
      height_cm: 167.6,
      height_confirmed: false as never,
      weight: 48,
      target_weight: 60,
      months: 6,
      health_limitations: "",
      clinician_consulted: false,
      medical_ack: false as never,
      exercise_experience: "" as never,
      training_mode: "home",
      equipment: [],
      dietary_restrictions: [],
      prev_overall: 6.5,
      prev_l: "",
      prev_r: "",
      prev_w: "",
      prev_s: "",
      target_overall: 8,
      target_l: 8.5,
      target_r: 8.5,
      target_w: 7.5,
      target_s: 7.5,
      ielts_months: 2,
      wake: DEFAULT_SCHEDULE.wake,
      sleep: DEFAULT_SCHEDULE.sleep,
      workStart: DEFAULT_SCHEDULE.workStart,
      workEnd: DEFAULT_SCHEDULE.workEnd,
      workout: DEFAULT_SCHEDULE.workout,
      lesson: DEFAULT_SCHEDULE.lesson,
      study_minutes: 120,
      quiet_start: "23:00",
      quiet_end: "06:30",
      categories: Object.fromEntries(NOTIFICATION_CATEGORIES.map((c) => [c.key, true])),
    },
  });
  const { register, watch, setValue, formState, trigger, handleSubmit } = f;
  const e = formState.errors;
  const v = watch();

  const next = async () => {
    if (await trigger(STEPS[step].fields)) setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const activate = handleSubmit((d) => {
    const start = today();
    const now = store.nowIso();
    store.put("profiles", {
      id: userId,
      full_name: d.full_name,
      age: d.age,
      sex: d.sex,
      height_cm: d.height_cm,
      height_confirmed: true,
      exercise_experience: d.exercise_experience,
      training_mode: d.training_mode,
      equipment: d.equipment,
      dietary_restrictions: d.dietary_restrictions,
      health_limitations: d.health_limitations,
      medical_ack: true,
      clinician_consulted: d.clinician_consulted,
      onboarded_at: now,
    });
    const wakeMin = Number(d.wake.slice(0, 2)) * 60 + Number(d.wake.slice(3));
    const t = (m: number) => `${String(Math.floor((m % 1440) / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    const schedule = { ...DEFAULT_SCHEDULE, wake: d.wake, sleep: d.sleep, workStart: d.workStart, workEnd: d.workEnd, workout: d.workout, lesson: d.lesson, weigh: t(wakeMin + 15), breakfast: t(wakeMin + 30), practice: t(Number(d.lesson.slice(0, 2)) * 60 + Number(d.lesson.slice(3)) + 45) };
    store.put("user_preferences", { ...defaultPreferences(), id: userId, schedule, study_minutes: d.study_minutes, quiet_start: d.quiet_start, quiet_end: d.quiet_end, notification_categories: d.categories });
    const end = addMonths(start, d.months);
    const step = (d.target_weight - d.weight) / d.months;
    store.put("goals", {
      id: store.naturalId("goals", "weight"),
      kind: "weight",
      start_date: start,
      target_date: end,
      baseline: d.weight,
      target: d.target_weight,
      details: { milestones: Array.from({ length: d.months }, (_, i) => ({ month: i + 1, date: addMonths(start, i + 1), target: round1(d.weight + step * (i + 1)) })) },
    });
    const b = (x: unknown) => (x === "" || x === undefined ? null : Number(x));
    store.put("goals", {
      id: store.naturalId("goals", "ielts"),
      kind: "ielts",
      start_date: start,
      target_date: addMonths(start, d.ielts_months),
      baseline: d.prev_overall,
      target: d.target_overall,
      details: {
        previous: { listening: b(d.prev_l), reading: b(d.prev_r), writing: b(d.prev_w), speaking: b(d.prev_s) },
        targets: { listening: d.target_l, reading: d.target_r, writing: d.target_w, speaking: d.target_s },
      },
    });
    syncReminders(schedule, start);
    router.replace("/today");
  });

  if (status !== "ready") return <div className="flex min-h-dvh items-center justify-center"><Logo size={44} /></div>;

  const h = Number(v.height_cm);
  const w = Number(v.weight);
  const tw = Number(v.target_weight);
  const curBmi = h > 0 && w > 0 ? bmi(w, h) : null;
  const tgtBmi = h > 0 && tw > 0 ? bmi(tw, h) : null;
  const minor = Number(v.age) > 0 && Number(v.age) < 20;
  const perMonth = Number(v.months) > 0 ? (tw - w) / Number(v.months) : 0;
  const toggleIn = (key: "equipment" | "dietary_restrictions", item: string) => {
    const cur = v[key] ?? [];
    setValue(key, cur.includes(item) ? cur.filter((x) => x !== item) : [...cur, item]);
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5" style={{ paddingTop: "calc(var(--safe-top) + 1rem)", paddingBottom: "calc(var(--safe-bottom) + 1rem)" }}>
      <div className="flex items-center justify-between">
        <Logo size={26} wordmark />
        <span className="label text-muted-foreground">
          Step {step + 1} / {STEPS.length}
        </span>
      </div>
      <ProgressBar className="mt-3" value={((step + 1) / STEPS.length) * 100} label="Onboarding progress" />

      <AnimatePresence mode="wait">
        <motion.form key={step} onSubmit={(ev) => ev.preventDefault()} noValidate className="flex-1 py-6" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.18 }}>
          <h1 className="display text-[2.75rem]">{STEPS[step].title}.</h1>

          {step === 0 && (
            <div className="mt-6 space-y-4">
              <Field label="Name" error={e.full_name?.message}>
                <Input autoComplete="name" {...register("full_name")} />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Age" error={e.age?.message}>
                  <Input type="number" inputMode="numeric" {...register("age")} />
                </Field>
                <Field label="Sex" hint="Used only for the energy estimate">
                  <Select {...register("sex")}>
                    <option value="unspecified">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </Select>
                </Field>
              </div>
              <Field label="Height (cm)" hint="Prefilled from 5 ft 6 in ≈ 167.6 cm. Measure and correct it if needed." error={e.height_cm?.message}>
                <Input type="number" inputMode="decimal" step="0.1" {...register("height_cm")} />
              </Field>
              <Check label="I confirm this height is correct" checked={Boolean(v.height_confirmed)} onChange={(c) => setValue("height_confirmed", c as never, { shouldValidate: true })} error={e.height_confirmed?.message} />
            </div>
          )}

          {step === 1 && (
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <Field label="Current (kg)" error={e.weight?.message}>
                  <Input type="number" inputMode="decimal" step="0.1" {...register("weight")} />
                </Field>
                <Field label="Target (kg)" error={e.target_weight?.message}>
                  <Input type="number" inputMode="decimal" step="0.1" {...register("target_weight")} />
                </Field>
                <Field label="Months" error={e.months?.message}>
                  <Input type="number" inputMode="numeric" {...register("months")} />
                </Field>
              </div>
              {curBmi !== null && tgtBmi !== null && (
                <div className="grid grid-cols-2 gap-3 rounded-[14px] border border-border bg-card p-4">
                  <div>
                    <Label>Current BMI</Label>
                    <div className="stat mt-1 text-4xl">{curBmi.toFixed(1)}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{minor ? "Adult categories do not apply under 20" : bmiCategory(curBmi)}</div>
                  </div>
                  <div>
                    <Label>Target BMI</Label>
                    <div className="stat mt-1 text-4xl !text-foreground">{tgtBmi.toFixed(1)}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{round1(perMonth)} kg per month planned</div>
                  </div>
                </div>
              )}
              <Notice tone="warning" title="Before you start">
                {curBmi !== null && curBmi < 18.5 && !minor && <>A BMI below 18.5 is classed as underweight for adults. </>}
                {minor && <>BMI is interpreted differently for people under 20, and this program is written for adults. </>}
                Please see a doctor or registered dietitian before an intensive weight-gain program, to rule out medical causes and agree a safe rate. The monthly milestones are planning targets: gaining {round1(tw - w)} kg in {String(v.months)} months is not guaranteed, may not be appropriate for you, and not all weight gained will be muscle.
              </Notice>
              <Field label="Health limitations, injuries or medication" hint="Leave empty if none. This is shown on your workout screens.">
                <Textarea rows={3} {...register("health_limitations")} />
              </Field>
              <Check label="I have already discussed weight gain with a doctor or dietitian" checked={Boolean(v.clinician_consulted)} onChange={(c) => setValue("clinician_consulted", c)} />
              <Check label="I understand this app gives general guidance, not medical advice" checked={Boolean(v.medical_ack)} onChange={(c) => setValue("medical_ack", c as never, { shouldValidate: true })} error={e.medical_ack?.message} />
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 space-y-5">
              <Field label="Resistance-training experience" error={e.exercise_experience?.message}>
                <Select {...register("exercise_experience")}>
                  <option value="">Select…</option>
                  <option value="none">None</option>
                  <option value="under-6-months">Less than 6 months</option>
                  <option value="6-24-months">6 months to 2 years</option>
                  <option value="over-2-years">More than 2 years</option>
                </Select>
              </Field>
              <Field label="Where will you train?">
                <Select {...register("training_mode")}>
                  <option value="home">At home</option>
                  <option value="gym">In a gym</option>
                </Select>
              </Field>
              <Multi title="Equipment you have" items={EQUIPMENT} selected={v.equipment ?? []} onToggle={(i) => toggleIn("equipment", i)} />
              <Multi title="Dietary restrictions" items={DIET} selected={v.dietary_restrictions ?? []} onToggle={(i) => toggleIn("dietary_restrictions", i)} />
            </div>
          )}

          {step === 3 && (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-muted-foreground">IELTS Academic. Enter your previous official result. Component scores are optional — leave them empty if you do not have them.</p>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Previous overall" error={e.prev_overall?.message}>
                  <Input type="number" inputMode="decimal" step="0.5" {...register("prev_overall")} />
                </Field>
                <Field label="Target overall" error={e.target_overall?.message}>
                  <Input type="number" inputMode="decimal" step="0.5" {...register("target_overall")} />
                </Field>
              </div>
              <div className="rounded-[14px] border border-border bg-card p-4">
                <div className="grid grid-cols-[1fr_1fr_1fr] items-center gap-x-3 gap-y-2.5">
                  <Label>Skill</Label>
                  <Label>Previous</Label>
                  <Label>Target</Label>
                  {(["l", "r", "w", "s"] as const).map((k) => (
                    <Fragmentish key={k} name={{ l: "Listening", r: "Reading", w: "Writing", s: "Speaking" }[k]}>
                      <Input aria-label={`Previous ${k}`} type="number" inputMode="decimal" step="0.5" placeholder="—" {...register(`prev_${k}`)} />
                      <Input aria-label={`Target ${k}`} type="number" inputMode="decimal" step="0.5" {...register(`target_${k}`)} />
                    </Fragmentish>
                  ))}
                </div>
              </div>
              <Field label="Preparation window (months)" hint="The core program is 8 weeks; remaining days become revision." error={e.ielts_months?.message}>
                <Input type="number" inputMode="numeric" {...register("ielts_months")} />
              </Field>
              <Notice>Reaching your target band in this window is a goal, not a promise. The app reports only what your recorded practice shows.</Notice>
            </div>
          )}

          {step === 4 && (
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Wake up" error={e.wake?.message}><Input type="time" {...register("wake")} /></Field>
                <Field label="Sleep" error={e.sleep?.message}><Input type="time" {...register("sleep")} /></Field>
                <Field label="Work starts" error={e.workStart?.message}><Input type="time" {...register("workStart")} /></Field>
                <Field label="Work ends" error={e.workEnd?.message}><Input type="time" {...register("workEnd")} /></Field>
                <Field label="Workout time" error={e.workout?.message}><Input type="time" {...register("workout")} /></Field>
                <Field label="IELTS lesson time" error={e.lesson?.message}><Input type="time" {...register("lesson")} /></Field>
              </div>
              <Field label="Daily IELTS study (minutes)" hint="90–150 recommended. Recommendations are fitted to this budget." error={e.study_minutes?.message}>
                <Input type="number" inputMode="numeric" step="15" {...register("study_minutes")} />
              </Field>
              <p className="text-xs text-muted-foreground">Meal and reminder times are derived from these and can each be edited later in Profile → Settings.</p>
            </div>
          )}

          {step === 5 && (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-muted-foreground">Choose which reminders you want. On iPhone, notifications only work after ELEVATE is added to the Home Screen; you will turn them on from Profile → Notifications once the app is installed.</p>
              <div className="rounded-[14px] border border-border bg-card px-4">
                {NOTIFICATION_CATEGORIES.map((c) => (
                  <div key={c.key} className="flex min-h-14 items-center justify-between gap-3 border-b border-border last:border-b-0">
                    <div>
                      <div className="text-[15px] font-medium">{c.label}</div>
                      <div className="text-xs text-muted-foreground">{c.group}</div>
                    </div>
                    <Toggle label={c.label} checked={v.categories?.[c.key] ?? true} onChange={(on) => setValue("categories", { ...v.categories, [c.key]: on })} />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Quiet hours from" error={e.quiet_start?.message}><Input type="time" {...register("quiet_start")} /></Field>
                <Field label="Quiet hours until" error={e.quiet_end?.message}><Input type="time" {...register("quiet_end")} /></Field>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="mt-6 space-y-3">
              <Summary title="Fitness" rows={[["Start → target", `${w} kg → ${tw} kg`], ["Timeframe", `${String(v.months)} months`], ["BMI", curBmi && tgtBmi ? `${curBmi.toFixed(1)} → ${tgtBmi.toFixed(1)}` : "—"], ["Training", `${v.training_mode === "gym" ? "Gym" : "Home"} · 3 full-body sessions per week`]]} />
              <Summary title="IELTS Academic" rows={[["Previous → target", `${String(v.prev_overall)} → ${String(v.target_overall)}`], ["Component targets", `L ${String(v.target_l)} · R ${String(v.target_r)} · W ${String(v.target_w)} · S ${String(v.target_s)}`], ["Window", `${String(v.ielts_months)} months · 8-week core program`], ["Daily study", `${String(v.study_minutes)} min`]]} />
              <Summary title="Day" rows={[["Wake / sleep", `${v.wake} / ${v.sleep}`], ["Workout", v.workout], ["Lesson", v.lesson]]} />
              {Object.keys(e).length > 0 && <Notice tone="danger">Some earlier answers need attention. Go back and check the highlighted fields.</Notice>}
            </div>
          )}
        </motion.form>
      </AnimatePresence>

      <div className="flex gap-3">
        {step > 0 && (
          <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
            Back
          </Button>
        )}
        {step < STEPS.length - 1 ? (
          <Button block onClick={next}>
            Continue
          </Button>
        ) : (
          <Button block variant="glow" onClick={activate}>
            ACTIVATE MY PLAN
          </Button>
        )}
      </div>
    </div>
  );
}

function Fragmentish({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <>
      <div className="text-[15px] font-medium">{name}</div>
      {children}
    </>
  );
}

function Check({ label, checked, onChange, error }: { label: string; checked: boolean; onChange: (c: boolean) => void; error?: string }) {
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" className="h-5 w-5 shrink-0 accent-[#FF4D00]" checked={checked} onChange={(ev) => onChange(ev.target.checked)} />
        {label}
      </label>
      {error && <span role="alert" className="mt-1 block text-xs text-danger">{error}</span>}
    </div>
  );
}

function Multi({ title, items, selected, onToggle }: { title: string; items: string[]; selected: string[]; onToggle: (i: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => {
          const on = selected.includes(i);
          return (
            <button key={i} type="button" aria-pressed={on} onClick={() => onToggle(i)} className={cx("h-10 rounded-[8px] border px-3 text-sm font-medium", on ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground")}>
              {i}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Summary({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="rounded-[14px] border border-border bg-card p-4">
      <div className="heading mb-2 text-xl text-primary">{title}</div>
      <dl className="space-y-1.5 text-sm">
        {rows.map(([k, val]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right font-medium">{val}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
