"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarDays, Check, ChevronRight, Clock, MoreHorizontal } from "lucide-react";
import { Button, Card, Chip, Field, Input, Label, LinkButton, ProgressBar, SectionTitle, Sheet, Stat, Textarea, cx } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { logWeight, setTask } from "@/lib/actions";
import { buildDay, mergeTimeline, type TimelineItem } from "@/lib/plan";
import { useNow, useReadiness, useStudyMinutes, useToday } from "@/lib/hooks";
import { diffDays, formatTime12, hhmm, localTime, minutesOf } from "@/lib/dates";
import { round1, weightStats } from "@/lib/fitness";

const signed = (n: number) => `${n > 0 ? "+" : ""}${round1(n).toFixed(1)}`;

export default function Today() {
  const { profile, prefs, weightGoal, ieltsGoal } = useApp();
  const date = useToday();
  const now = useNow(30_000);
  const tasks = store.useRows("daily_tasks");
  const weights = store.useRows("weight_logs");
  const study = useStudyMinutes();
  const ready = useReadiness();
  const [sheet, setSheet] = useState<TimelineItem | null>(null);

  const timeline = useMemo(() => (prefs ? mergeTimeline(buildDay(date, prefs.schedule, weightGoal, ieltsGoal), tasks, date) : []), [prefs, date, weightGoal, ieltsGoal, tasks]);
  const done = timeline.filter((t) => t.status === "done").length;
  const handled = timeline.filter((t) => t.status === "done" || t.status === "skipped").length;
  const nowMin = minutesOf(localTime(new Date(now)));
  const next = timeline.find((t) => t.status === "pending" || t.status === "snoozed");
  const ws = weightGoal ? weightStats(weights, weightGoal.baseline, weightGoal.target, date) : null;
  const workout = timeline.find((t) => t.category === "workout" || t.category === "recovery");

  const mission = (() => {
    if (timeline.length === 0) return "Nothing is scheduled today.";
    if (handled === timeline.length) return `All ${timeline.length} activities handled. ${done} completed.`;
    if (done === 0) return next ? `${timeline.length} activities planned. First: ${next.title} at ${formatTime12(next.time)}.` : `${timeline.length} activities planned.`;
    return `${done} of ${timeline.length} done.${next ? ` Next: ${next.title} at ${formatTime12(next.time)}.` : ""}`;
  })();

  return (
    <div>
      <Label className="!text-primary">{profile?.full_name ? `${profile.full_name.split(" ")[0]} ·` : ""} Day {weightGoal ? Math.max(1, diffDays(date, weightGoal.start_date) + 1) : 1}</Label>
      <h1 className="display mt-1 text-[3.25rem]">Today&apos;s mission.</h1>
      <p className="mt-2 text-[15px] text-[#bdbdbd]">{mission}</p>

      {/* Goal summary – asymmetric: fitness leads, IELTS beside it */}
      <div className="mt-6 grid grid-cols-5 gap-3">
        <Card className="col-span-5 sm:col-span-3">
          <div className="flex items-start justify-between">
            <Label>Fitness</Label>
            <Link href="/progress" className="text-xs text-muted-foreground">Details</Link>
          </div>
          {ws && weightGoal ? (
            <>
              <div className="mt-3 flex items-end gap-5">
                <Stat size="lg" label="Current" value={ws.latest ? ws.latest.weight_kg.toFixed(1) : weightGoal.baseline.toFixed(1)} unit="kg" sub={ws.latest ? undefined : "Baseline – no weigh-in yet"} />
                <Stat size="sm" muted label="Target" value={weightGoal.target.toFixed(1)} unit="kg" />
              </div>
              <ProgressBar className="mt-4" value={ws.progressClamped} label="Weight goal progress" />
              <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
                <KV k="Gained" v={ws.gained !== null ? `${signed(ws.gained)} kg` : "—"} />
                <KV k="Remaining" v={ws.remaining !== null ? `${round1(ws.remaining).toFixed(1)} kg` : "—"} />
                <KV k="Timeline" v={`${Math.round(Math.min(100, Math.max(0, (diffDays(date, weightGoal.start_date) / Math.max(1, diffDays(weightGoal.target_date, weightGoal.start_date))) * 100)))}% elapsed`} />
              </dl>
            </>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">No weight goal set.</p>
          )}
        </Card>
        <Card className="col-span-5 sm:col-span-2">
          <div className="flex items-start justify-between">
            <Label>IELTS Academic</Label>
            <Link href="/progress?tab=ielts" className="text-xs text-muted-foreground">Details</Link>
          </div>
          {ieltsGoal ? (
            <>
              <div className="mt-3 flex items-end gap-5">
                <Stat size="lg" label="Practice estimate" value={ready.overall !== null ? ready.overall.toFixed(1) : "—"} sub={ready.overall !== null ? ready.confidence : "Insufficient assessment data"} />
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
                <KV k="Official" v={ieltsGoal.baseline.toFixed(1)} />
                <KV k="Target" v={ieltsGoal.target.toFixed(1)} />
                <KV k="Days left" v={String(Math.max(0, diffDays(ieltsGoal.target_date, date)))} />
              </dl>
            </>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">No IELTS goal set.</p>
          )}
        </Card>
      </div>

      {weightGoal && <WeightCheckIn date={date} />}

      <SectionTitle
        right={
          <Link href="/calendar" className="flex h-10 items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays size={16} /> Calendar
          </Link>
        }
      >
        Timeline
      </SectionTitle>
      <ol className="relative">
        {timeline.map((t) => {
          const past = minutesOf(t.time) < nowMin;
          const isNext = next?.key === t.key;
          return (
            <li key={t.key} className="flex gap-3">
              <div className="flex w-[52px] shrink-0 flex-col items-end pt-3.5">
                <span className={cx("text-xs font-semibold tabular-nums", isNext ? "text-primary" : "text-muted-foreground")}>{formatTime12(t.time).replace(" ", " ")}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className={cx("mt-4 flex h-4 w-4 items-center justify-center rounded-full border", t.status === "done" ? "border-primary bg-primary" : isNext ? "border-primary" : "border-[#333]")}>{t.status === "done" && <Check size={11} strokeWidth={3.5} className="text-black" />}</span>
                <span className="w-px flex-1 bg-[#1f1f1f]" />
              </div>
              <div className={cx("mb-2.5 min-w-0 flex-1 rounded-[14px] border bg-card p-3.5", isNext ? "border-primary/50" : "border-border", (t.status === "done" || t.status === "skipped") && "opacity-55")}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className={cx("text-[15px] font-semibold", t.status === "skipped" && "line-through")}>{t.title}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      {t.category.toUpperCase()}
                      {t.minutes > 0 && ` · ${t.minutes} min`} · {t.detail}
                    </div>
                  </div>
                  <button type="button" aria-label={`Options for ${t.title}`} onClick={() => setSheet(t)} className="-mr-1.5 -mt-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground active:bg-[#1a1a1a]">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {t.status === "pending" || t.status === "snoozed" ? (
                    <>
                      <LinkButton href={t.href} size="sm" variant={isNext ? "primary" : "secondary"}>
                        {t.action} <ChevronRight size={15} />
                      </LinkButton>
                      <Button size="sm" variant="secondary" onClick={() => setTask(date, t.key, "done")}>
                        <Check size={15} /> Done
                      </Button>
                      {t.status === "snoozed" && <Chip tone="warning">Snoozed</Chip>}
                      {t.status === "pending" && past && !isNext && <Chip>Overdue</Chip>}
                      {t.time !== t.originalTime && <Chip>Moved</Chip>}
                    </>
                  ) : (
                    <>
                      <Chip tone={t.status === "done" ? "accent" : "neutral"}>{t.status === "done" ? "Completed" : "Skipped"}</Chip>
                      <button type="button" className="h-9 px-1 text-xs text-muted-foreground underline" onClick={() => setTask(date, t.key, "pending")}>
                        Undo
                      </button>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <SectionTitle>Daily progress</SectionTitle>
      <Card>
        <div className="grid grid-cols-3 gap-3">
          <Stat size="md" label="Completed" value={done} sub={`of ${timeline.length}`} />
          <Stat size="md" muted label="Remaining" value={timeline.length - handled} />
          <Stat size="md" muted label="Study" value={study.get(date) ?? 0} unit="min" />
        </div>
        <ProgressBar className="mt-4" value={timeline.length ? (done / timeline.length) * 100 : 0} label="Activities completed today" />
        <dl className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Workout</dt>
            <dd className="text-right">{workout ? `${workout.title} · ${workout.status === "done" ? "completed" : workout.status}` : "None scheduled"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Next</dt>
            <dd className="text-right">{next ? `${next.title} · ${formatTime12(next.time)}` : "Nothing left today"}</dd>
          </div>
        </dl>
      </Card>

      <DailyReview date={date} />

      <Sheet open={sheet !== null} onClose={() => setSheet(null)} title={sheet?.title ?? ""}>
        {sheet && <TaskActions item={sheet} date={date} onDone={() => setSheet(null)} />}
      </Sheet>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{k}</dt>
      <dd className="mt-0.5 font-semibold tabular-nums">{v}</dd>
    </div>
  );
}

function TaskActions({ item, date, onDone }: { item: TimelineItem; date: string; onDone: () => void }) {
  const [time, setTime] = useState(item.time);
  const act = (fn: () => void) => () => {
    fn();
    onDone();
  };
  const snooze = (min: number, timestamp: number) => {
    const until = new Date(timestamp + min * 60000);
    setTask(date, item.key, "snoozed", { snoozed_until: until.toISOString(), rescheduled_time: hhmm(minutesOf(localTime(until))) });
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Scheduled {formatTime12(item.originalTime)}
        {item.minutes > 0 && ` · about ${item.minutes} minutes`}
      </p>
      <div className="grid grid-cols-2 gap-2">
        <LinkButton href={item.href} variant="primary">Start</LinkButton>
        <Button variant="secondary" onClick={act(() => setTask(date, item.key, "done"))}>Complete</Button>
        <Button variant="secondary" onClick={() => { snooze(30, Date.now()); onDone(); }}><Clock size={16} /> Snooze 30 min</Button>
        <Button variant="secondary" onClick={act(() => setTask(date, item.key, "skipped"))}>Skip today</Button>
      </div>
      <div className="flex items-end gap-2 pt-1">
        <div className="flex-1">
          <Field label="Reschedule to">
            <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </Field>
        </div>
        <Button variant="secondary" disabled={!/^\d{2}:\d{2}$/.test(time) || time === item.time} onClick={act(() => setTask(date, item.key, "pending", { rescheduled_time: time }))}>
          Move
        </Button>
      </div>
    </div>
  );
}

function WeightCheckIn({ date }: { date: string }) {
  const { weightGoal } = useApp();
  const weights = store.useRows("weight_logs");
  const tasks = store.useRows("daily_tasks");
  const todayLog = weights.find((w) => w.date === date);
  const previous = [...weights].filter((w) => w.date < date).sort((a, b) => b.date.localeCompare(a.date))[0];
  const task = tasks.find((t) => t.date === date && t.key === "weigh");
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [error, setError] = useState("");
  if (!weightGoal) return null;
  const ws = weightStats(weights, weightGoal.baseline, weightGoal.target, date);

  const save = () => {
    const n = Number(value.replace(",", "."));
    if (!Number.isFinite(n) || n < 25 || n > 250) return setError("Enter a weight between 25 and 250 kg.");
    const ref = previous?.weight_kg ?? weightGoal.baseline;
    if (Math.abs(n - ref) > 5 && !error.startsWith("That is")) return setError(`That is ${round1(Math.abs(n - ref))} kg different from your last value (${ref} kg). Tap save again if it is correct.`);
    logWeight(date, Math.round(n * 100) / 100, notes.trim());
    setEditing(false);
    setError("");
  };

  if (todayLog && !editing) {
    return (
      <Card id="weight" className="mt-3">
        <div className="flex items-start justify-between">
          <Label>Today&apos;s weight</Label>
          <button
            type="button"
            className="-mt-2 h-10 text-xs text-muted-foreground underline"
            onClick={() => {
              setValue(String(todayLog.weight_kg));
              setNotes(todayLog.notes);
              setShowNotes(Boolean(todayLog.notes));
              setEditing(true);
            }}
          >
            Edit
          </button>
        </div>
        <div className="mt-1 flex items-end gap-6">
          <div className="stat text-6xl">
            {todayLog.weight_kg.toFixed(1)}
            <span className="ml-1 text-2xl text-muted-foreground">kg</span>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm sm:grid-cols-4">
          <KV k="Vs previous" v={previous ? `${signed(todayLog.weight_kg - previous.weight_kg)} kg` : "First entry"} />
          <KV k="From baseline" v={`${signed(todayLog.weight_kg - weightGoal.baseline)} kg`} />
          <KV k="7-day average" v={ws.sevenDayAvg !== null ? `${ws.sevenDayAvg.toFixed(1)} kg` : "—"} />
          <KV k="To target" v={`${round1(weightGoal.target - todayLog.weight_kg).toFixed(1)} kg`} />
        </dl>
        {todayLog.history.length > 0 && <p className="mt-3 text-xs text-muted-foreground">Edited {todayLog.history.length}× today · previous value {todayLog.history.at(-1)!.weight_kg} kg</p>}
        {todayLog.notes && <p className="mt-2 text-sm text-[#bdbdbd]">“{todayLog.notes}”</p>}
      </Card>
    );
  }

  if (task?.status === "skipped" && !editing) {
    return (
      <Card id="weight" className="mt-3 flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">Weight check-in skipped today. No value is recorded.</span>
        <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>Log now</Button>
      </Card>
    );
  }

  return (
    <Card id="weight" className="mt-3 border-primary/40">
      <h2 className="heading text-[1.7rem]">What is your weight today?</h2>
      <p className="mt-1 text-xs text-muted-foreground">{previous ? `Previous: ${previous.weight_kg} kg on ${previous.date}` : `Baseline: ${weightGoal.baseline} kg`} · weigh after waking, before eating</p>
      <div className="mt-4 flex items-stretch gap-2">
        <div className="relative flex-1">
          <Input aria-label="Weight in kilograms" inputMode="decimal" placeholder="0.0" value={value} onChange={(e) => { setValue(e.target.value); setError(""); }} className="!h-[52px] pr-12 text-xl font-semibold tabular-nums" />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">kg</span>
        </div>
        <Button variant="glow" className="!h-[52px]" disabled={!value} onClick={save}>SAVE</Button>
      </div>
      {error && <p role="alert" className="mt-2 text-xs text-warning">{error}</p>}
      {showNotes && <Textarea className="mt-2" rows={2} placeholder="Optional note (sleep, illness, time of day…)" value={notes} onChange={(e) => setNotes(e.target.value)} />}
      <div className="mt-2 flex flex-wrap gap-x-4">
        {!showNotes && <button type="button" className="h-10 text-xs text-muted-foreground underline" onClick={() => setShowNotes(true)}>Add note</button>}
        {!todayLog && (
          <>
            <button type="button" className="h-10 text-xs text-muted-foreground underline" onClick={() => setTask(date, "weigh", "snoozed", { snoozed_until: new Date(Date.now() + 3600000).toISOString(), rescheduled_time: hhmm(minutesOf(localTime()) + 60) })}>Remind me later</button>
            <button type="button" className="h-10 text-xs text-muted-foreground underline" onClick={() => setTask(date, "weigh", "skipped")}>Skip today</button>
          </>
        )}
        {editing && <button type="button" className="h-10 text-xs text-muted-foreground underline" onClick={() => setEditing(false)}>Cancel</button>}
      </div>
    </Card>
  );
}

function DailyReview({ date }: { date: string }) {
  const plans = store.useRows("daily_plans");
  const id = store.naturalId("daily_plans", date);
  const cur = plans.find((p) => p.id === id);
  const [well, setWell] = useState<string | null>(null);
  const [change, setChange] = useState<string | null>(null);
  const w = well ?? cur?.went_well ?? "";
  const c = change ?? cur?.change_tomorrow ?? "";
  const dirty = w !== (cur?.went_well ?? "") || c !== (cur?.change_tomorrow ?? "");
  return (
    <>
      <SectionTitle>Daily review</SectionTitle>
      <Card id="review" className="space-y-3">
        <Field label="What went well today?">
          <Textarea rows={2} value={w} onChange={(e) => setWell(e.target.value)} />
        </Field>
        <Field label="What will you change tomorrow?">
          <Textarea rows={2} value={c} onChange={(e) => setChange(e.target.value)} />
        </Field>
        <Button
          block
          variant="secondary"
          disabled={!dirty}
          onClick={() => {
            store.put("daily_plans", { id, date, review_notes: "", went_well: w.trim(), change_tomorrow: c.trim() });
            setTask(date, "review", "done");
            setWell(null);
            setChange(null);
          }}
        >
          {cur && !dirty ? "Saved" : "Save daily review"}
        </Button>
      </Card>
    </>
  );
}
