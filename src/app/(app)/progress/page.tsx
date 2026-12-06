"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, Chip, Input, Label, LinkButton, Notice, SectionTitle, Segmented, Select, Stat } from "@/components/ui";
import { BarsChart, ChartCard, Legend, NoData, TrendChart } from "@/components/charts";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { useReadiness, useStudyMinutes, useToday } from "@/lib/hooks";
import { addDays, diffDays, formatDate, weekStart } from "@/lib/dates";
import { bmi, bmiCategory, forecastTargetDate, plannedWeight, rollingSeries, round1, sortByDate, weightStats } from "@/lib/fitness";
import { bestSet, exerciseById, exerciseHistory } from "@/lib/workout";
import { SKILLS, targetTrajectory, type Skill } from "@/lib/ielts/readiness";
import { overallBand } from "@/lib/ielts/scoring";
import { mastery } from "@/lib/ielts/srs";
import { useTagStats } from "@/lib/ielts/useAdaptive";
import { vocabulary } from "@/content/ielts/vocabulary";
import { mealTemplates } from "@/content/fitness/meals";

type Range = "7" | "30" | "90" | "all" | "custom";
const short = (d: string) => formatDate(d, { day: "numeric", month: "short" });

export default function Progress() {
  const router = useRouter();
  const tab = useSearchParams().get("tab") === "ielts" ? "ielts" : "fitness";
  return (
    <div>
      <Label className="!text-primary">Recorded data only</Label>
      <h1 className="display mt-1 text-[3.25rem]">Progress.</h1>
      <div className="mt-4 flex gap-2">
        <Segmented className="flex-1" label="Dashboard" value={tab} onChange={(v) => router.replace(`/progress?tab=${v}`)} options={[{ value: "fitness", label: "Fitness" }, { value: "ielts", label: "IELTS readiness" }]} />
        <LinkButton href="/progress/reports" size="sm" variant="secondary" className="!h-[46px]">Reports</LinkButton>
      </div>
      {tab === "fitness" ? <FitnessDash /> : <IeltsDash />}
    </div>
  );
}

function FitnessDash() {
  const { weightGoal, profile } = useApp();
  const today = useToday();
  const weights = store.useRows("weight_logs");
  const sessions = store.useRows("workout_sessions");
  const sets = store.useRows("workout_sets");
  const nutrition = store.useRows("nutrition_logs");
  const measurements = store.useRows("body_measurements");
  const [range, setRange] = useState<Range>("30");
  const [from, setFrom] = useState(addDays(today, -29));
  const [to, setTo] = useState(today);
  const [exId, setExId] = useState("");

  const start = range === "all" ? "0000-00-00" : range === "custom" ? from : addDays(today, -Number(range) + 1);
  const end = range === "custom" ? to : today;
  const inRange = <T extends { date: string }>(rows: T[]) => rows.filter((r) => r.date >= start && r.date <= end);

  const logged = useMemo(() => sortByDate(weights), [weights]);
  const trainedIds = useMemo(() => [...new Set(sets.filter((s) => !s.skipped).map((s) => s.exercise_id))], [sets]);
  if (!weightGoal) return <Notice>No weight goal set. Add one in Profile → Goals.</Notice>;

  const ws = weightStats(weights, weightGoal.baseline, weightGoal.target, today);
  const latest = ws.latest?.weight_kg ?? null;
  const h = profile?.height_cm ?? null;
  const curBmi = latest && h ? bmi(latest, h) : null;
  const fc = forecastTargetDate(weights, weightGoal.target, today);

  const series = rollingSeries(logged).filter((p) => p.date >= start && p.date <= end).map((p) => ({ label: short(p.date), Actual: p.weight, "7-day average": p.avg, Planned: round1(plannedWeight(p.date, weightGoal.start_date, weightGoal.target_date, weightGoal.baseline, weightGoal.target)) }));

  // monthly change: last weigh-in of each month minus last weigh-in of the previous month (baseline for the first)
  const monthly = (() => {
    const lastByMonth = new Map<string, number>();
    logged.forEach((l) => lastByMonth.set(l.date.slice(0, 7), l.weight_kg));
    let prev = weightGoal.baseline;
    return [...lastByMonth.entries()].map(([m, w]) => { const d = round1(w - prev); prev = w; return { label: formatDate(`${m}-01`, { month: "short", year: "2-digit" }), Change: d }; });
  })();

  const finished = sessions.filter((s) => s.status === "finished" && s.session_key !== "mobility");
  const weeks = (() => {
    const first = weekStart(range === "all" || start < weightGoal.start_date ? weightGoal.start_date : start);
    const out: { label: string; Sessions: number; Planned: number }[] = [];
    for (let w = first; w <= end; w = addDays(w, 7)) out.push({ label: short(w), Sessions: finished.filter((s) => s.date >= w && s.date < addDays(w, 7)).length, Planned: 3 });
    return out.slice(-16);
  })();
  const weeksElapsed = Math.max(1, Math.ceil((diffDays(today, weightGoal.start_date) + 1) / 7));
  const freq = finished.length / weeksElapsed;

  const required = mealTemplates[0].meals.filter((m) => !m.optional).length;
  const adherence = (() => {
    const days = new Map<string, number>();
    inRange(nutrition).filter((n) => n.completed && ["breakfast", "lunch", "dinner"].includes(n.slot)).forEach((n) => days.set(n.date, (days.get(n.date) ?? 0) + 1));
    return [...days.entries()].sort().map(([d, n]) => ({ label: short(d), "Main meals": Math.round((Math.min(n, required) / required) * 100) }));
  })();
  const loggedDays = new Set(nutrition.filter((n) => n.completed).map((n) => n.date)).size;
  const adherencePct = adherence.length ? Math.round(adherence.reduce((s, a) => s + a["Main meals"], 0) / adherence.length) : null;

  const ex = exerciseById.get(exId || trainedIds[0] || "");
  const strength = ex ? exerciseHistory(ex.id, sessions, sets).reverse().filter((s) => s.date >= start && s.date <= end).map((s) => { const b = bestSet(s.sets); return { label: short(s.date), [ex.loadable ? "Best set load" : "Best set"]: b ? (ex.loadable ? (b.weight_kg ?? 0) : (b.reps ?? 0)) : null, Reps: b?.reps ?? null }; }) : [];
  const strengthKey = ex?.loadable ? "Best set load" : "Best set";

  const meas = sortByDate(inRange(measurements)).map((m) => ({ label: short(m.date), Chest: m.chest_cm, Waist: m.waist_cm, Arm: m.arm_cm, Thigh: m.thigh_cm }));

  return (
    <div className="mt-4 space-y-3">
      <Card>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
          <Stat label="Latest" value={latest !== null ? latest.toFixed(1) : "—"} unit="kg" sub={ws.latest ? short(ws.latest.date) : "no weigh-in yet"} />
          <Stat label="7-day avg" value={ws.sevenDayAvg !== null ? ws.sevenDayAvg.toFixed(1) : "—"} unit="kg" />
          <Stat muted label="Baseline" value={weightGoal.baseline.toFixed(1)} unit="kg" />
          <Stat muted label="Target" value={weightGoal.target.toFixed(1)} unit="kg" />
          <Stat label="Gained" value={ws.gained !== null ? `${ws.gained > 0 ? "+" : ""}${ws.gained.toFixed(1)}` : "—"} unit="kg" sub={ws.progressPct !== null ? `${round1(ws.progressPct)}% of planned gain` : undefined} />
          <Stat muted label="Remaining" value={ws.remaining !== null ? ws.remaining.toFixed(1) : "—"} unit="kg" />
          <Stat muted label="Avg / week" value={ws.avgWeeklyChange !== null ? `${ws.avgWeeklyChange > 0 ? "+" : ""}${ws.avgWeeklyChange.toFixed(2)}` : "—"} unit="kg" sub={ws.avgWeeklyChange === null ? "needs 6 weigh-ins over 14 days" : "28-day trend"} />
          <Stat muted label="BMI" value={curBmi !== null ? curBmi.toFixed(1) : "—"} sub={curBmi !== null ? ((profile?.age ?? 20) < 20 ? "adult categories n/a" : bmiCategory(curBmi)) : "needs weight + height"} />
          <Stat muted label="Workouts / wk" value={finished.length ? freq.toFixed(1) : "—"} sub={`${finished.length} sessions · plan 3`} />
          <Stat muted label="Meals" value={adherencePct !== null ? `${adherencePct}%` : "—"} sub={`${loggedDays} day${loggedDays === 1 ? "" : "s"} logged`} />
        </div>
      </Card>

      <div className="space-y-2">
        <Segmented label="Date range" value={range} onChange={setRange} options={[{ value: "7", label: "7 d" }, { value: "30", label: "30 d" }, { value: "90", label: "90 d" }, { value: "all", label: "All" }, { value: "custom", label: "Custom" }]} />
        {range === "custom" && (
          <div className="grid grid-cols-2 gap-2">
            <Input aria-label="From date" type="date" value={from} max={to} onChange={(e) => setFrom(e.target.value)} />
            <Input aria-label="To date" type="date" value={to} min={from} max={today} onChange={(e) => setTo(e.target.value)} />
          </div>
        )}
      </div>

      <ChartCard title="Actual weight vs plan" note="Orange: your weigh-ins. Dashed: straight planning line from baseline to target.">
        {series.length < 2 ? <NoData>At least two weigh-ins in this range are needed to draw a line.{series.length === 1 ? ` One recorded: ${series[0].Actual} kg.` : ""}</NoData> : <><TrendChart data={series} x="label" unit="kg" yLabel="Weight" series={[{ key: "Actual", name: "Actual" }, { key: "Planned", name: "Planned", dashed: true }]} /><Legend items={[{ name: "Actual" }, { name: "Planned (not a prediction)", dashed: true }]} /></>}
      </ChartCard>

      <ChartCard title="Seven-day rolling average" note="Smooths daily fluctuation from water and food.">
        {series.length < 2 ? <NoData>Not enough weigh-ins in this range.</NoData> : <><TrendChart data={series} x="label" unit="kg" yLabel="Rolling average" series={[{ key: "7-day average", name: "7-day average" }, { key: "Actual", name: "Daily", color: "#555", dots: false }]} /><Legend items={[{ name: "7-day average" }, { name: "Daily", color: "#555" }]} /></>}
      </ChartCard>

      <Card>
        <Label>Target-date estimate</Label>
        {fc.status === "insufficient-data" && <p className="mt-2 text-sm text-muted-foreground">Not shown yet. An estimate needs at least 6 weigh-ins spread over 14 days.</p>}
        {fc.status === "not-gaining" && <p className="mt-2 text-sm text-[#cfcfcf]">Your recent trend is {fc.perWeek!.toFixed(2)} kg/week, so no date can be estimated. See the two-week review on the Fitness screen.</p>}
        {fc.status === "estimate" && (
          <>
            <div className="stat mt-2 text-4xl">{formatDate(fc.date!, { day: "numeric", month: "short", year: "numeric" })}</div>
            <p className="mt-1.5 text-sm text-[#cfcfcf]">Uncertain estimate if the last six weeks&apos; trend ({fc.perWeek!.toFixed(2)} kg/week) continued unchanged. Plausible range: {short(fc.earliest!)} to {fc.latest ? formatDate(fc.latest, { day: "numeric", month: "short", year: "numeric" }) : "no clear end date"}. Weight gain usually slows over time; this is not a guarantee.</p>
          </>
        )}
      </Card>

      <ChartCard title="Monthly weight change" note="Last weigh-in of each month minus the previous month's.">
        {monthly.length === 0 ? <NoData>No weigh-ins recorded.</NoData> : <BarsChart data={monthly} x="label" unit="kg" yLabel="Monthly change" bars={[{ key: "Change", name: "Change" }]} />}
      </ChartCard>

      <ChartCard title="Workout consistency" note="Finished resistance sessions per week (Saturday start). Plan: 3.">
        {finished.length === 0 ? <NoData>No finished workouts yet.</NoData> : <><BarsChart data={weeks} x="label" yLabel="Sessions per week" domain={[0, 4]} bars={[{ key: "Sessions", name: "Sessions" }]} /></>}
      </ChartCard>

      <ChartCard title="Strength progression" note="Best set per session for one exercise.">
        {trainedIds.length === 0 ? <NoData>Log a workout to see exercise progression.</NoData> : (
          <>
            <Select aria-label="Exercise" value={ex?.id ?? ""} onChange={(e) => setExId(e.target.value)} className="mb-3">
              {trainedIds.map((id) => <option key={id} value={id}>{exerciseById.get(id)?.name ?? id}</option>)}
            </Select>
            {strength.length < 2 ? <NoData>{strength.length === 1 ? `One session in this range: ${strength[0][strengthKey]} ${ex?.loadable ? "kg" : ex?.unit}.` : "No sessions in this range."} Two are needed for a trend.</NoData> : <TrendChart data={strength} x="label" unit={ex?.loadable ? "kg" : ex?.unit === "seconds" ? "s" : "reps"} yLabel="Strength" series={[{ key: strengthKey, name: ex?.loadable ? "Best set load" : "Best set" }]} />}
          </>
        )}
      </ChartCard>

      <ChartCard title="Nutrition adherence" note="Share of the three main meals marked as eaten, per logged day.">
        {adherence.length === 0 ? <NoData>No meals logged in this range.</NoData> : <BarsChart data={adherence} x="label" unit="%" yLabel="Nutrition adherence" domain={[0, 100]} bars={[{ key: "Main meals", name: "Main meals eaten" }]} />}
      </ChartCard>

      <ChartCard title="Body measurements" note="Centimetres.">
        {meas.length < 2 ? <NoData>{meas.length === 1 ? "One measurement recorded. A second is needed for a trend." : "No measurements in this range."}</NoData> : <><TrendChart data={meas} x="label" unit="cm" yLabel="Body measurements" series={[{ key: "Chest", name: "Chest" }, { key: "Waist", name: "Waist", color: "#E8E8E8" }, { key: "Arm", name: "Arm", color: "#C98A5E" }, { key: "Thigh", name: "Thigh", color: "#8C8C8C" }]} /><Legend items={[{ name: "Chest" }, { name: "Waist", color: "#E8E8E8" }, { name: "Arm", color: "#C98A5E" }, { name: "Thigh", color: "#8C8C8C" }]} /></>}
      </ChartCard>
      <LinkButton href="/fitness/measurements" variant="secondary" block>Measurements and photo comparison</LinkButton>
    </div>
  );
}

function IeltsDash() {
  const { ieltsGoal } = useApp();
  const today = useToday();
  const ready = useReadiness();
  const scores = store.useRows("skill_scores");
  const reviews = store.useRows("vocabulary_reviews");
  const errors = store.useRows("error_logs");
  const study = useStudyMinutes();
  const tagStats = useTagStats();
  // one row per mock group, in order
  const mocks = useMemoMocks(scores);
  if (!ieltsGoal) return <Notice>No IELTS goal set. Add one in Profile → Goals.</Notice>;
  const latestMock = mocks.at(-1);
  const prevMock = mocks.length > 1 ? mocks[mocks.length - 2] : null;
  const gap = ready.overall !== null ? ieltsGoal.target - ready.overall : null;
  const targets = (ieltsGoal.details.targets ?? {}) as Record<Skill, number>;
  const traj = targetTrajectory(ieltsGoal.baseline, ieltsGoal.target);
  const weekly = traj.map((t, i) => {
    const m = mocks.find((x) => x.week === i);
    return { label: i === 0 ? "Base" : `W${i}`, Target: t, Actual: i === 0 ? ieltsGoal.baseline : (m?.overall ?? null) };
  });
  const history = (skill: Skill) => scores.filter((s) => s.skill === skill).sort((a, b) => (a.date + a.created_at).localeCompare(b.date + b.created_at)).map((s) => ({ label: short(s.date), Band: s.band, Target: targets[skill] ?? ieltsGoal.target }));
  const types = tagStats.filter((t) => (t.tag.startsWith("reading.") || t.tag.startsWith("listening.")) && t.total >= 3).map((t) => ({ label: t.tag.replace("reading.", "R ").replace("listening.", "L ").replace(/-/g, " "), Accuracy: Math.round((t.correct / t.total) * 100), n: t.total })).sort((a, b) => a.Accuracy - b.Accuracy).slice(0, 12);
  const studyWeeks = (() => {
    const out: { label: string; Minutes: number }[] = [];
    for (let w = weekStart(ieltsGoal.start_date); w <= today; w = addDays(w, 7)) { let m = 0; for (let d = 0; d < 7; d++) m += study.get(addDays(w, d)) ?? 0; out.push({ label: short(w), Minutes: m }); }
    return out.slice(-10);
  })();
  const vm = { New: 0, Learning: 0, Reviewing: 0, Mastered: 0 };
  const byVocab = new Map(reviews.map((r) => [r.vocab_id, r]));
  vocabulary.forEach((v) => { const m = mastery(byVocab.get(v.id)); vm[(m[0].toUpperCase() + m.slice(1)) as keyof typeof vm]++; });
  const mistakes = (() => { const m = new Map<string, number>(); errors.filter((e) => !e.resolved).forEach((e) => m.set(e.tag, (m.get(e.tag) ?? 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([tag, n]) => ({ label: tag.split(".")[1]?.replace(/-/g, " ") ?? tag, Open: n })); })();

  return (
    <div className="mt-4 space-y-3">
      <Card className="border-primary/40">
        <h2 className="heading text-[1.6rem] leading-[1.05]">If I took IELTS today, what band might I achieve?</h2>
        {ready.overall !== null ? (
          <div className="mt-4 flex items-end gap-5">
            <div className="stat text-[5.5rem]">{ready.overall.toFixed(1)}</div>
            <div className="pb-2">
              <Chip tone="accent">{ready.confidence}</Chip>
              <p className="mt-2 text-sm text-muted-foreground">Target {ieltsGoal.target.toFixed(1)} · gap {gap! > 0 ? gap!.toFixed(1) : "none"}</p>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <div className="heading text-3xl text-muted-foreground">Insufficient assessment data</div>
            <Chip>Insufficient evidence</Chip>
          </div>
        )}
        <ul className="mt-3 space-y-1 text-sm text-[#bdbdbd]">{ready.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        <p className="mt-3 text-xs text-muted-foreground">A practice-based heuristic: each skill is a 50/30/20 weighted average of your three most recent timed, unfamiliar assessments. It is not a statistically validated prediction of an exam result.</p>
      </Card>

      <Card>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
          {SKILLS.map((s) => {
            const e = ready.skills[s];
            return <Stat key={s} label={s} value={e.band !== null ? e.band.toFixed(1) : "—"} muted={e.band === null} sub={e.band !== null ? `${e.basis === "objective" ? "objective" : e.basis === "teacher" ? "teacher-assessed" : e.basis === "self" ? "self-assessed" : "mixed"} · ${e.used.length} test${e.used.length === 1 ? "" : "s"} · target ${targets[s] ?? "—"}` : e.latest ? `latest ${e.latest.band.toFixed(1)} not comparable (untimed or repeated)` : "unassessed"} />;
          })}
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border pt-4 text-sm sm:grid-cols-4">
          <KV k="Previous official" v={ieltsGoal.baseline.toFixed(1)} />
          <KV k="Latest full mock" v={latestMock?.overall != null ? latestMock.overall.toFixed(1) : latestMock ? "Incomplete" : "None yet"} />
          <KV k="Mocks completed" v={String(mocks.filter((m) => m.overall !== null).length)} />
          <KV k="Days remaining" v={String(Math.max(0, diffDays(ieltsGoal.target_date, today)))} />
          <KV k="Strongest skill" v={ready.strongest ?? "—"} />
          <KV k="Weakest assessed" v={ready.weakest ?? "—"} />
          <KV k="Mock-to-mock change" v={latestMock?.overall != null && prevMock?.overall != null ? `${latestMock.overall - prevMock.overall >= 0 ? "+" : ""}${(latestMock.overall - prevMock.overall).toFixed(1)}` : "Needs two full mocks"} />
          <KV k="Target" v={ieltsGoal.target.toFixed(1)} />
        </dl>
      </Card>

      <ChartCard title="Weekly overall band vs target trajectory" note="Dashed line: illustrative planning targets, never achieved scores. Orange: completed full mocks only.">
        <TrendChart data={weekly} x="label" yLabel="Overall band" domain={[Math.max(0, Math.floor(ieltsGoal.baseline) - 1), 9]} series={[{ key: "Actual", name: "Actual mock band" }, { key: "Target", name: "Planning target", dashed: true }]} />
        <Legend items={[{ name: "Actual (official baseline, then full mocks)" }, { name: "Planning target", dashed: true }]} />
        {mocks.filter((m) => m.overall !== null).length === 0 && <p className="mt-2 text-xs text-muted-foreground">No full mock with all four papers assessed yet — only your official baseline is plotted.</p>}
      </ChartCard>

      {SKILLS.map((s) => {
        const h = history(s);
        return (
          <ChartCard key={s} title={`${s} history`} note={s === "writing" || s === "speaking" ? "Manual assessments (self or teacher)." : "Objective scores, approximate band conversion."}>
            {h.length === 0 ? <NoData>No {s} score recorded yet.</NoData> : h.length === 1 ? <NoData>One score recorded: band {h[0].Band.toFixed(1)} on {h[0].label}. A second is needed for a trend.</NoData> : <TrendChart data={h} x="label" height={180} yLabel={`${s} band`} domain={[4, 9]} series={[{ key: "Band", name: "Band" }, { key: "Target", name: "Target", dashed: true }]} />}
          </ChartCard>
        );
      })}

      <ChartCard title="Question-type accuracy" note="Reading and Listening, lowest first. Types with fewer than three answers are hidden.">
        {types.length === 0 ? <NoData>Answer more questions to see accuracy by type.</NoData> : (
          <ul className="space-y-2.5">
            {types.map((t) => (
              <li key={t.label}>
                <div className="mb-1 flex justify-between text-sm"><span className="capitalize">{t.label}</span><span className="tabular-nums text-muted-foreground">{t.Accuracy}% · {t.n}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#1c1c1c]"><div className="h-full rounded-full bg-primary" style={{ width: `${t.Accuracy}%`, opacity: t.Accuracy >= 80 ? 1 : t.Accuracy >= 60 ? 0.7 : 0.45 }} /></div>
              </li>
            ))}
          </ul>
        )}
      </ChartCard>

      <ChartCard title="Weekly study duration" note="Recorded lesson time, submitted papers and timed writing.">
        {studyWeeks.every((w) => w.Minutes === 0) ? <NoData>No study time recorded yet.</NoData> : <BarsChart data={studyWeeks} x="label" unit="min" yLabel="Study minutes" bars={[{ key: "Minutes", name: "Minutes" }]} />}
      </ChartCard>

      <ChartCard title="Vocabulary mastery" note={`${vocabulary.length} bundled entries.`}>
        <div className="grid grid-cols-4 gap-2">
          {Object.entries(vm).map(([k, n]) => <Stat key={k} size="sm" muted={k !== "Mastered"} label={k} value={n} />)}
        </div>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-[#1c1c1c]">
          <div className="bg-primary" style={{ width: `${(vm.Mastered / vocabulary.length) * 100}%` }} />
          <div className="bg-primary/60" style={{ width: `${(vm.Reviewing / vocabulary.length) * 100}%` }} />
          <div className="bg-primary/30" style={{ width: `${(vm.Learning / vocabulary.length) * 100}%` }} />
        </div>
      </ChartCard>

      <ChartCard title="Recurring mistakes" note="Open entries in your mistake notebook by area.">
        {mistakes.length === 0 ? <NoData>No open mistakes recorded.</NoData> : <BarsChart data={mistakes} x="label" yLabel="Open mistakes" bars={[{ key: "Open", name: "Open mistakes" }]} />}
      </ChartCard>
      <SectionTitle>Next step</SectionTitle>
      <LinkButton href="/ielts" variant="secondary" block>See recommended activities</LinkButton>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{k}</dt>
      <dd className="mt-0.5 font-semibold capitalize">{v}</dd>
    </div>
  );
}

function useMemoMocks(scores: ReturnType<typeof store.useRows<"skill_scores">>) {
  return useMemo(() => {
    const m = new Map<string, Partial<Record<Skill, number>> & { date: string }>();
    scores.filter((s) => s.mock_group).forEach((s) => { const g = m.get(s.mock_group!) ?? { date: s.date }; g[s.skill] = s.band; if (s.date < g.date) g.date = s.date; m.set(s.mock_group!, g); });
    return [...m.entries()].map(([id, g]) => ({ id, week: Number(id.split(":")[0].slice(1)) || 0, date: g.date, overall: overallBand(g) })).sort((a, b) => a.date.localeCompare(b.date));
  }, [scores]);
}
