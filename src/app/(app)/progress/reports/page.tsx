"use client";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, Card, Label, PageHeader, Stat } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { download, toCsv } from "@/lib/actions";
import { useReadiness, useStudyMinutes, useToday } from "@/lib/hooks";
import { addDays, formatDate, weekStart } from "@/lib/dates";
import { fitnessReport, ieltsReport, type Advice } from "@/lib/reports";
import { exerciseById } from "@/lib/workout";
import { resolveTag, useTagStats } from "@/lib/ielts/useAdaptive";

const v = (n: number | null, unit = "", digits = 1) => (n === null ? "—" : `${n.toFixed(digits)}${unit}`);

export default function Reports() {
  const { weightGoal, ieltsGoal } = useApp();
  const today = useToday();
  const [ws, setWs] = useState(() => weekStart(today));
  const weights = store.useRows("weight_logs");
  const sessions = store.useRows("workout_sessions");
  const sets = store.useRows("workout_sets");
  const nutrition = store.useRows("nutrition_logs");
  const recovery = store.useRows("recovery_logs");
  const scores = store.useRows("skill_scores");
  const errors = store.useRows("error_logs");
  const reviews = store.useRows("vocabulary_reviews");
  const lessons = store.useRows("lesson_attempts");
  const study = useStudyMinutes();
  const tagStats = useTagStats();
  const ready = useReadiness();
  const we = addDays(ws, 6);

  const fit = useMemo(() => fitnessReport(ws, { weights, sessions, sets, nutrition, recovery, goal: weightGoal, exerciseName: (id) => exerciseById.get(id)?.name ?? id }), [ws, weights, sessions, sets, nutrition, recovery, weightGoal]);
  const ie = useMemo(
    () => ieltsReport(ws, { scores, errors, reviews, study, lessonsCompleted: lessons.filter((l) => l.completed_at && !l.lesson_id.startsWith("grammar:") && l.completed_at.slice(0, 10) >= ws && l.completed_at.slice(0, 10) <= we).length, tagStats, goal: ieltsGoal, readiness: ready, tagTitle: (t) => resolveTag(t)?.title ?? null }),
    [ws, we, scores, errors, reviews, study, lessons, tagStats, ieltsGoal, ready],
  );

  // Keep a snapshot of finished weeks so reports are available on other devices and offline.
  useEffect(() => {
    if (we >= today) return;
    const id = store.naturalId("weekly_reports", ws);
    if (!store.get("weekly_reports", id)) store.put("weekly_reports", { id, week_start: ws, data: { fitness: fit, ielts: ie } });
  }, [ws, we, today, fit, ie]);

  const exportJson = () => download(`elevate-report-${ws}.json`, JSON.stringify({ fitness: fit, ielts: ie }, null, 2));
  const exportCsv = () => {
    const flat = (o: Record<string, unknown>, section: string) => Object.entries(o).filter(([, val]) => typeof val !== "object" || val === null).map(([metric, value]) => ({ week_start: ws, section, metric, value }));
    const rows = [...flat(fit as never, "fitness"), ...flat(ie as never, "ielts"), ...Object.entries(ie.skills).map(([k, s]) => ({ week_start: ws, section: "ielts", metric: `${k}_band`, value: s.band })), ...fit.actions.map((a, i) => ({ week_start: ws, section: "fitness", metric: `action_${i + 1}`, value: `${a.text} [${a.evidence}]` })), ...ie.plan.map((a, i) => ({ week_start: ws, section: "ielts", metric: `plan_${i + 1}`, value: `${a.text} [${a.evidence}]` }))];
    download(`elevate-report-${ws}.csv`, toCsv(rows), "text/csv");
  };

  return (
    <div>
      <div className="no-print"><PageHeader back="/progress" title="Weekly report" /></div>
      <div className="no-print flex items-center justify-between gap-2">
        <Button size="sm" variant="secondary" aria-label="Previous week" onClick={() => setWs(addDays(ws, -7))}><ChevronLeft size={16} /></Button>
        <div className="text-center text-sm font-semibold">{formatDate(ws)} – {formatDate(we, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}{we >= today && <span className="block text-xs font-normal text-muted-foreground">Week in progress</span>}</div>
        <Button size="sm" variant="secondary" aria-label="Next week" disabled={addDays(ws, 7) > today} onClick={() => setWs(addDays(ws, 7))}><ChevronRight size={16} /></Button>
      </div>
      <h2 className="hidden text-xl font-bold print:block">ELEVATE weekly report · {ws} to {we}</h2>

      <h2 className="display mt-7 text-4xl">Fitness.</h2>
      <Card className="mt-3">
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
          <Stat label="Current weight" value={v(fit.currentWeight)} unit="kg" sub={`${fit.weighIns} weigh-ins`} />
          <Stat muted label="Previous week" value={v(fit.previousWeekWeight)} unit="kg" />
          <Stat label="7-day average" value={v(fit.sevenDayAvg)} unit="kg" />
          <Stat label="Weekly change" value={fit.weeklyChange === null ? "—" : `${fit.weeklyChange > 0 ? "+" : ""}${fit.weeklyChange.toFixed(1)}`} unit="kg" sub="average vs previous average" />
          <Stat label="Workouts" value={`${fit.workoutsDone}/${fit.workoutsPlanned}`} />
          <Stat muted label="Main meals" value={fit.mainMealsPossible ? `${fit.mainMealsEaten}/${fit.mainMealsPossible}` : "—"} sub={`${fit.mealsLoggedDays} days logged`} />
          <Stat muted label="Avg sleep" value={v(fit.avgSleep)} unit="h" />
          <Stat muted label="Strength gains" value={fit.strength.length} />
        </div>
        {fit.strength.length > 0 && (
          <div className="mt-4 border-t border-border pt-3">
            <Label>Strength progression</Label>
            <ul className="mt-1.5 space-y-1 text-sm">{fit.strength.map((s) => <li key={s.exercise}>{s.exercise}: {s.from} → <span className="font-semibold text-primary">{s.to}</span></li>)}</ul>
          </div>
        )}
        {(fit.recoveryNotes.length > 0 || fit.symptoms.length > 0) && (
          <div className="mt-4 border-t border-border pt-3">
            <Label>Recovery notes</Label>
            {fit.symptoms.length > 0 && <p className="mt-1.5 text-sm text-danger">Symptoms: {fit.symptoms.join(", ")}</p>}
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#cfcfcf]">{fit.recoveryNotes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
      </Card>
      <AdviceList title="Recommended next actions" items={fit.actions} />

      <h2 className="display mt-9 text-4xl">IELTS.</h2>
      <Card className="mt-3">
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
          <Stat label="This week's mock" value={ie.currentMock !== null ? ie.currentMock.toFixed(1) : "—"} sub={ie.mockIncomplete ? "insufficient assessment data" : ie.currentMock === null ? "no mock sat" : undefined} />
          <Stat muted label="Previous mock" value={v(ie.previousMock)} />
          <Stat label="Practice estimate" value={v(ie.estimate)} sub={ie.confidence} />
          <Stat muted label="Target" value={v(ie.target)} sub={ie.estimate !== null && ie.target !== null ? `gap ${Math.max(0, ie.target - ie.estimate).toFixed(1)}` : undefined} />
          {(Object.keys(ie.skills) as (keyof typeof ie.skills)[]).map((k) => <Stat key={k} size="sm" muted={ie.skills[k].band === null} label={k} value={v(ie.skills[k].band)} sub={ie.skills[k].assessor ?? "not assessed"} />)}
          <Stat size="sm" muted label="Study" value={ie.studyMinutes} unit="min" />
          <Stat size="sm" muted label="Lessons" value={ie.lessonsCompleted} />
          <Stat size="sm" muted label="Vocab reviewed" value={ie.vocabReviewed} />
          <Stat size="sm" muted label="Retention" value={ie.vocabRetention !== null ? `${ie.vocabRetention}%` : "—"} sub={ie.vocabRetention === null ? "needs 5 reviews" : undefined} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3 text-sm">
          <div><dt className="text-xs text-muted-foreground">Strongest skill</dt><dd className="font-semibold capitalize">{ie.strongest ?? "—"}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Weakest assessed skill</dt><dd className="font-semibold capitalize">{ie.weakest ?? "—"}</dd></div>
        </dl>
        {ie.repeatedMistakes.length > 0 && (
          <div className="mt-4 border-t border-border pt-3">
            <Label>Repeated mistakes this week</Label>
            <ul className="mt-1.5 space-y-1 text-sm">{ie.repeatedMistakes.map((m) => <li key={m.tag} className="flex justify-between"><span className="capitalize">{m.tag.replace(".", " · ").replace(/-/g, " ")}</span><span className="tabular-nums text-muted-foreground">{m.count}</span></li>)}</ul>
          </div>
        )}
      </Card>
      <AdviceList title="Recommended plan for next week" items={ie.plan} />

      <div className="no-print mt-6 grid grid-cols-3 gap-2">
        <Button variant="secondary" onClick={exportCsv}>CSV</Button>
        <Button variant="secondary" onClick={exportJson}>JSON</Button>
        <Button variant="secondary" onClick={() => window.print()}>Print</Button>
      </div>
    </div>
  );
}

function AdviceList({ title, items }: { title: string; items: Advice[] }) {
  return (
    <Card className="mt-3">
      <Label>{title}</Label>
      <ol className="mt-2 space-y-3">
        {items.map((a, i) => (
          <li key={a.text} className="flex gap-3">
            <span className="heading text-xl text-primary">{i + 1}</span>
            <span>
              <span className="block text-[15px] font-medium leading-snug">{a.text}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{a.evidence}</span>
            </span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
