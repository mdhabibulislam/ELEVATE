"use client";
import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Button, Card, Chip, Field, Input, Label, LinkButton, Notice, Row, SectionTitle, Stat, Textarea, cx } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { completeTask } from "@/lib/actions";
import { useToday } from "@/lib/hooks";
import { addDays, formatDate, weekStart } from "@/lib/dates";
import { CONCERNING_SYMPTOMS, adaptiveReview, phaseForDate } from "@/lib/fitness";
import { scheduledSession } from "@/lib/workout";
import { programPhases, recoveryGuidance, weeklyStructure } from "@/content/fitness/program";

export default function Fitness() {
  const { weightGoal, profile } = useApp();
  const date = useToday();
  const sessions = store.useRows("workout_sessions");
  const weights = store.useRows("weight_logs");
  const recovery = store.useRows("recovery_logs");
  const scheduled = scheduledSession(date);
  const active = sessions.find((s) => s.status === "active" || s.status === "paused");
  const doneToday = sessions.find((s) => s.date === date && s.status === "finished");
  const phase = weightGoal ? phaseForDate(date, weightGoal.start_date) : 1;
  const info = programPhases.find((p) => p.month === phase) ?? programPhases[0];
  const isTraining = scheduled.session !== "rest" && scheduled.session !== "recovery";
  const ws = weekStart(date);
  const week = Array.from({ length: 7 }, (_, i) => addDays(ws, i));
  const recentSymptoms = useMemo(() => [...new Set(recovery.filter((r) => r.date > addDays(date, -14)).flatMap((r) => r.symptoms))], [recovery, date]);
  const review = weightGoal ? adaptiveReview(weights, date, { start: weightGoal.start_date, end: weightGoal.target_date, baseline: weightGoal.baseline, target: weightGoal.target }, recentSymptoms) : null;

  return (
    <div>
      <Label className="!text-primary">Month {phase} of 6 · {info.name}</Label>
      <h1 className="display mt-1 text-[3.25rem]">Train.</h1>

      <Card className="mt-5 border-primary/40">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Label>{formatDate(date, { weekday: "long" })}</Label>
            <div className="heading mt-1 text-3xl">{scheduled.label}</div>
            <p className="mt-1 text-sm text-muted-foreground">
              {active ? "Session in progress – your sets are saved." : doneToday ? "Completed today." : isTraining ? `${profile?.training_mode === "gym" ? "Gym" : "Home"} mode · about ${scheduled.session === "mobility" ? 20 : 50} minutes` : "No resistance training today."}
            </p>
          </div>
          {doneToday && <Chip tone="accent">Done</Chip>}
        </div>
        <div className="mt-4">
          {active ? (
            <LinkButton href="/fitness/workout" variant="glow" block>RESUME WORKOUT</LinkButton>
          ) : isTraining && !doneToday ? (
            <LinkButton href="/fitness/workout" variant="glow" block>START WORKOUT</LinkButton>
          ) : (
            <LinkButton href="/fitness/workout" variant="secondary" block>View sessions</LinkButton>
          )}
        </div>
      </Card>

      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {week.map((d) => {
          const s = weeklyStructure[new Date(d + "T00:00:00Z").getUTCDay() as 0];
          const fin = sessions.some((x) => x.date === d && x.status === "finished");
          const training = s.session !== "rest" && s.session !== "recovery";
          return (
            <div key={d} className={cx("rounded-[10px] border p-2 text-center", d === date ? "border-primary/60" : "border-border", fin && "bg-primary/10")}>
              <div className="text-[10px] font-semibold uppercase text-muted-foreground">{formatDate(d, { weekday: "short" })}</div>
              <div className={cx("heading mt-1 text-lg", fin ? "text-primary" : training ? "text-foreground" : "text-[#555]")}>{s.session === "recovery" ? "REC" : s.session === "rest" ? "OFF" : s.session === "mobility" ? "MOB" : s.session}</div>
            </div>
          );
        })}
      </div>

      <SectionTitle>This phase</SectionTitle>
      <Card>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#cfcfcf]">{info.goals.map((g) => <li key={g}>{g}</li>)}</ul>
      </Card>

      {review && (
        <>
          <SectionTitle>Two-week review</SectionTitle>
          <Notice tone={review.status === "paused-symptoms" || review.status === "rapid-change" ? "danger" : review.status === "behind" ? "warning" : "info"} title={review.status.replace(/-/g, " ")}>
            {review.actualPerWeek !== undefined && (
              <div className="mb-2 flex gap-6">
                <Stat size="sm" label="Actual / week" value={`${review.actualPerWeek > 0 ? "+" : ""}${review.actualPerWeek.toFixed(2)}`} unit="kg" />
                <Stat size="sm" muted label="Planned / week" value={`+${(review.plannedPerWeek ?? 0).toFixed(2)}`} unit="kg" />
              </div>
            )}
            <ul className="space-y-1.5">{review.messages.map((m) => <li key={m}>{m}</li>)}</ul>
          </Notice>
        </>
      )}

      <SectionTitle>More</SectionTitle>
      <Card className="!py-1">
        <Row href="/fitness/nutrition" title="Nutrition" sub="Meal plan, grocery list, budget" right={<ChevronRight size={18} className="text-muted-foreground" />} />
        <Row href="/fitness/weight" title="Weight history" sub="All weigh-ins, edit or add past days" right={<ChevronRight size={18} className="text-muted-foreground" />} />
        <Row href="/fitness/measurements" title="Body measurements and photos" sub="Optional, private" right={<ChevronRight size={18} className="text-muted-foreground" />} />
        <Row href="/fitness/exercises" title="Exercise library" sub="Technique tutorials for every movement" right={<ChevronRight size={18} className="text-muted-foreground" />} />
      </Card>

      <RecoveryLog date={date} />

      <SectionTitle>Recovery guidance</SectionTitle>
      <Card>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#cfcfcf]">{recoveryGuidance.map((g) => <li key={g}>{g}</li>)}</ul>
      </Card>
    </div>
  );
}

function RecoveryLog({ date }: { date: string }) {
  const logs = store.useRows("recovery_logs");
  const id = store.naturalId("recovery_logs", date);
  const cur = logs.find((l) => l.id === id);
  const [sleep, setSleep] = useState<string | null>(null);
  const [soreness, setSoreness] = useState<number | null>(null);
  const [energy, setEnergy] = useState<number | null>(null);
  const [symptoms, setSymptoms] = useState<string[] | null>(null);
  const [notes, setNotes] = useState<string | null>(null);
  const v = {
    sleep: sleep ?? (cur?.sleep_hours?.toString() ?? ""),
    soreness: soreness ?? cur?.soreness ?? null,
    energy: energy ?? cur?.energy ?? null,
    symptoms: symptoms ?? cur?.symptoms ?? [],
    notes: notes ?? cur?.notes ?? "",
  };
  const scale = (label: string, val: number | null, set: (n: number) => void, lo: string, hi: string) => (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">1 {lo} · 5 {hi}</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-pressed={val === n} aria-label={`${label} ${n}`} onClick={() => set(n)} className={cx("h-11 rounded-[8px] border text-sm font-semibold", val === n ? "border-primary bg-primary text-black" : "border-border text-muted-foreground")}>{n}</button>
        ))}
      </div>
    </div>
  );
  return (
    <>
      <SectionTitle>Recovery check</SectionTitle>
      <Card id="recovery" className="space-y-4">
        <Field label="Sleep last night (hours)">
          <Input inputMode="decimal" placeholder="e.g. 7.5" value={v.sleep} onChange={(e) => setSleep(e.target.value)} />
        </Field>
        {scale("Muscle soreness", v.soreness, setSoreness, "none", "severe")}
        {scale("Energy", v.energy, setEnergy, "drained", "strong")}
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">Anything concerning? <span className="font-normal text-muted-foreground">(leave empty if not)</span></legend>
          <div className="flex flex-wrap gap-2">
            {CONCERNING_SYMPTOMS.map((s) => {
              const on = v.symptoms.includes(s);
              return (
                <button key={s} type="button" aria-pressed={on} onClick={() => setSymptoms(on ? v.symptoms.filter((x) => x !== s) : [...v.symptoms, s])} className={cx("h-10 rounded-[8px] border px-3 text-sm", on ? "border-danger bg-danger/10 text-danger" : "border-border text-muted-foreground")}>{s}</button>
              );
            })}
          </div>
        </fieldset>
        {v.symptoms.length > 0 && <Notice tone="danger">Please have this checked by a doctor. Progression suggestions are paused for the next two weeks while a symptom is on record.</Notice>}
        <Field label="Notes"><Textarea rows={2} value={v.notes} onChange={(e) => setNotes(e.target.value)} /></Field>
        <Button
          block
          variant="secondary"
          onClick={() => {
            const h = Number(v.sleep);
            store.put("recovery_logs", { id, date, sleep_hours: v.sleep && Number.isFinite(h) ? h : null, soreness: v.soreness, energy: v.energy, symptoms: v.symptoms, notes: v.notes.trim() });
            completeTask("recovery", date);
            setSleep(null); setSoreness(null); setEnergy(null); setSymptoms(null); setNotes(null);
          }}
        >
          {cur ? "Update recovery check" : "Save recovery check"}
        </Button>
      </Card>
    </>
  );
}
