"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, BookOpen, Pause, Play, SkipForward, X } from "lucide-react";
import { Button, Card, Chip, Field, Input, Label, Notice, PageHeader, ProgressBar, Segmented, Sheet, Textarea, cx } from "@/components/ui";
import { ExerciseTutorial } from "@/components/ExerciseTutorial";
import { useApp, updateProfile } from "@/lib/app";
import * as store from "@/lib/store";
import { completeTask } from "@/lib/actions";
import { useNow, useToday } from "@/lib/hooks";
import { clock } from "@/lib/dates";
import { phaseForDate, progressionAdvice } from "@/lib/fitness";
import { describeSets, exerciseById, exerciseHistory, scheduledSession, sessionPlan } from "@/lib/workout";
import { programPhases } from "@/content/fitness/program";
import type { SessionKey, TrainingMode } from "@/content/types";
import type { WorkoutSession } from "@/lib/types";

const KEYS: { value: SessionKey; label: string }[] = [
  { value: "A", label: "Full Body A" },
  { value: "B", label: "Full Body B" },
  { value: "C", label: "Full Body C" },
  { value: "mobility", label: "Mobility" },
];

export default function WorkoutPage() {
  const sessions = store.useRows("workout_sessions");
  const active = sessions.find((s) => s.status === "active" || s.status === "paused");
  return active ? <Player session={active} /> : <Preview />;
}

function Preview() {
  const router = useRouter();
  const { profile, weightGoal } = useApp();
  const date = useToday();
  const sessions = store.useRows("workout_sessions");
  const sets = store.useRows("workout_sets");
  const scheduled = scheduledSession(date);
  const isTraining = scheduled.session !== "rest" && scheduled.session !== "recovery";
  const [key, setKey] = useState<SessionKey>(isTraining ? (scheduled.session as SessionKey) : "A");
  const mode: TrainingMode = profile?.training_mode ?? "home";
  const phase = weightGoal ? phaseForDate(date, weightGoal.start_date) : 1;
  const phaseInfo = programPhases.find((p) => p.month === phase) ?? programPhases[0];
  const plan = sessionPlan(phase, mode, key);
  const doneToday = sessions.find((s) => s.date === date && s.status === "finished");

  const start = () => {
    store.put("workout_sessions", {
      date,
      session_key: key,
      mode,
      phase,
      status: "active",
      started_at: store.nowIso(),
      finished_at: null,
      paused_ms: 0,
      paused_at: null,
      rest_deadline: null,
      plan: plan.map((p) => ({ exerciseId: p.exerciseId, sets: p.sets, repMin: p.repMin, repMax: p.repMax, restSec: p.restSec })),
      cursor: { item: 0, set: 1 },
      rpe: null,
      pain: false,
      fatigue: null,
      notes: "",
    });
  };

  return (
    <div>
      <PageHeader back="/fitness" kicker={`Month ${phase} · ${phaseInfo.name}`} title={KEYS.find((k) => k.value === key)!.label} />
      {!isTraining && <Notice title={`Today is a ${scheduled.label.toLowerCase()} day`}>No training is scheduled. Recovery is part of the program — you can still choose a session below if you missed one this week.</Notice>}
      {doneToday && <Notice title="Already trained today">You finished a session today. A second session is not recommended.</Notice>}
      {profile?.health_limitations && <Notice tone="warning" title="Your health note">{profile.health_limitations}</Notice>}

      <div className="mt-4 space-y-3">
        <Segmented label="Session" value={key} onChange={setKey} options={KEYS} />
        <Segmented label="Training mode" value={mode} onChange={(m) => updateProfile({ training_mode: m })} options={[{ value: "home", label: "Home" }, { value: "gym", label: "Gym" }]} />
      </div>

      <Card className="mt-4">
        <Label>Effort</Label>
        <p className="mt-1 text-sm text-[#cfcfcf]">{phaseInfo.effortGuidance}</p>
        <Label className="mt-3">Progression</Label>
        <p className="mt-1 text-sm text-[#cfcfcf]">{phaseInfo.progressionGuidance}</p>
      </Card>

      <ul className="mt-4 space-y-2">
        {plan.map((item, i) => {
          const ex = exerciseById.get(item.exerciseId);
          if (!ex) return null;
          const hist = exerciseHistory(ex.id, sessions, sets);
          const advice = progressionAdvice(hist, item, ex.loadable);
          return (
            <li key={item.exerciseId} className="rounded-[14px] border border-border bg-card p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</div>
                  <div className="text-[15px] font-semibold">{ex.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {item.sets} × {item.repMin}–{item.repMax} {ex.unit === "seconds" ? "sec" : "reps"} · rest {item.restSec}s
                  </div>
                </div>
                {advice.action === "increase" && <Chip tone="accent">Progress</Chip>}
                {advice.action === "reduce" && <Chip tone="danger">Ease off</Chip>}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{hist[0] ? `Last (${hist[0].date}): ${describeSets(hist[0].sets, ex.unit)}. ` : ""}{advice.reason}</p>
              {item.note && <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>}
            </li>
          );
        })}
      </ul>

      <div className="sticky bottom-0 -mx-4 mt-5 bg-gradient-to-t from-background via-background to-transparent px-4 pb-2 pt-6">
        <Button block variant="glow" onClick={start}>START WORKOUT</Button>
        <Button block variant="ghost" onClick={() => router.push("/fitness/exercises")}>Browse exercise library</Button>
      </div>
    </div>
  );
}

function Player({ session }: { session: WorkoutSession }) {
  const router = useRouter();
  const now = useNow(500);
  const allSessions = store.useRows("workout_sessions");
  const allSets = store.useRows("workout_sets");
  const mySets = useMemo(() => allSets.filter((s) => s.session_id === session.id), [allSets, session.id]);
  const [tutorial, setTutorial] = useState(false);
  const [swap, setSwap] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [reps, setReps] = useState<string | null>(null);
  const [weight, setWeight] = useState<string | null>(null);

  const { item: idx, set: setNo } = session.cursor;
  const complete = idx >= session.plan.length;
  const item = session.plan[Math.min(idx, session.plan.length - 1)];
  const ex = exerciseById.get(item.exerciseId)!;
  const paused = session.status === "paused";
  const elapsed = (paused && session.paused_at ? Date.parse(session.paused_at) : now) - Date.parse(session.started_at) - session.paused_ms;
  // The rest timer is a stored deadline, so it stays correct after the phone suspends the page.
  const restLeft = session.rest_deadline && !paused ? Date.parse(session.rest_deadline) - now : 0;
  const hist = exerciseHistory(ex.id, allSessions, allSets);
  const lastSame = hist[0]?.sets[setNo - 1] ?? hist[0]?.sets.at(-1);
  const prevThis = mySets.filter((s) => s.exercise_id === ex.id).sort((a, b) => b.set_no - a.set_no)[0];
  const repsVal = reps ?? String(prevThis?.reps ?? lastSame?.reps ?? item.repMin);
  const weightVal = weight ?? (prevThis?.weight_kg ?? lastSame?.weight_kg ?? "").toString();
  const totalSets = session.plan.reduce((n, p) => n + p.sets, 0);
  const doneSets = session.plan.slice(0, idx).reduce((n, p) => n + p.sets, 0) + (complete ? 0 : setNo - 1);

  const advance = (skipped: boolean, timestamp: number) => {
    store.put("workout_sets", {
      id: store.naturalId("workout_sets", `${session.id}|${idx}|${setNo}`),
      session_id: session.id,
      exercise_id: ex.id,
      set_no: setNo,
      reps: skipped ? null : Math.max(0, Math.round(Number(repsVal) || 0)),
      weight_kg: skipped || !ex.loadable || weightVal === "" ? null : Math.max(0, Number(weightVal) || 0),
      skipped,
      completed_at: store.nowIso(),
    });
    const lastSet = setNo >= item.sets;
    const cursor = lastSet ? { item: idx + 1, set: 1 } : { item: idx, set: setNo + 1 };
    const more = cursor.item < session.plan.length;
    store.patch("workout_sessions", session.id, { cursor, rest_deadline: more && !skipped ? new Date(timestamp + item.restSec * 1000).toISOString() : null });
    if (lastSet) {
      setReps(null);
      setWeight(null);
    }
    if (!more) setFinishing(true);
  };

  const togglePause = () => {
    if (paused) {
      const pausedFor = session.paused_at ? Date.now() - Date.parse(session.paused_at) : 0;
      store.patch("workout_sessions", session.id, {
        status: "active",
        paused_at: null,
        paused_ms: session.paused_ms + pausedFor,
        rest_deadline: session.rest_deadline ? new Date(Date.parse(session.rest_deadline) + pausedFor).toISOString() : null,
      });
    } else store.patch("workout_sessions", session.id, { status: "paused", paused_at: store.nowIso() });
  };

  const substitute = (id: string) => {
    const plan = session.plan.map((p, i) => (i === idx ? { ...p, exerciseId: id } : p));
    store.patch("workout_sessions", session.id, { plan });
    setSwap(false);
    setReps(null);
    setWeight(null);
  };

  return (
    <div className="flex min-h-[calc(100dvh-3rem)] flex-col">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Leave workout (progress is saved)" onClick={() => router.push("/fitness")} className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground">
          <X size={22} />
        </button>
        <div className="text-center">
          <Label>{paused ? "Paused" : "Workout time"}</Label>
          <div className="heading text-2xl tabular-nums">{clock(elapsed)}</div>
        </div>
        <button type="button" aria-label={paused ? "Resume" : "Pause"} onClick={togglePause} className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground">
          {paused ? <Play size={20} /> : <Pause size={20} />}
        </button>
      </div>
      <ProgressBar className="mt-3" value={(doneSets / totalSets) * 100} label="Workout progress" />

      {complete ? (
        <div className="my-auto text-center">
          <h1 className="display text-5xl">All sets done.</h1>
          <p className="mt-2 text-sm text-muted-foreground">Record how it felt to finish the session.</p>
          <Button variant="glow" className="mt-6" onClick={() => setFinishing(true)}>FINISH WORKOUT</Button>
        </div>
      ) : (
        <>
          <div className="mt-6">
            <Label className="!text-primary">
              Exercise {idx + 1} of {session.plan.length} · {ex.muscleGroups.slice(0, 2).join(", ")}
            </Label>
            <h1 className="display mt-1 text-[2.75rem]">{ex.name}</h1>
            <div className="mt-2 flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setTutorial(true)}><BookOpen size={15} /> How to</Button>
              <Button size="sm" variant="secondary" onClick={() => setSwap(true)}><ArrowLeftRight size={15} /> Substitute</Button>
            </div>
          </div>

          <Card className="mt-5">
            <div className="flex items-end justify-between">
              <div>
                <Label>Set</Label>
                <div className="stat mt-1 text-6xl">
                  {setNo}
                  <span className="text-3xl text-muted-foreground"> / {item.sets}</span>
                </div>
              </div>
              <div className="text-right">
                <Label>Target</Label>
                <div className="heading mt-1 text-3xl">
                  {item.repMin}–{item.repMax} <span className="text-lg text-muted-foreground">{ex.unit === "seconds" ? "sec" : "reps"}</span>
                </div>
              </div>
            </div>
            <div className={cx("mt-4 grid gap-3", ex.loadable ? "grid-cols-2" : "grid-cols-1")}>
              <Field label={ex.unit === "seconds" ? "Seconds held" : "Reps done"}>
                <Input inputMode="numeric" value={repsVal} onChange={(e) => setReps(e.target.value)} className="text-center text-xl font-semibold" />
              </Field>
              {ex.loadable && (
                <Field label="Weight (kg)">
                  <Input inputMode="decimal" placeholder="0" value={weightVal} onChange={(e) => setWeight(e.target.value)} className="text-center text-xl font-semibold" />
                </Field>
              )}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{hist[0] ? `Previous session (${hist[0].date}): ${describeSets(hist[0].sets, ex.unit)}` : "No previous session recorded for this exercise."}</p>
          </Card>

          {restLeft > 0 && (
            <Card className="mt-3 flex items-center justify-between border-primary/40" >
              <div>
                <Label>Rest</Label>
                <div className="stat mt-1 text-5xl" role="timer" aria-live="off">{clock(restLeft)}</div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => store.patch("workout_sessions", session.id, { rest_deadline: new Date(Date.parse(session.rest_deadline!) + 30000).toISOString() })}>+30s</Button>
                <Button size="sm" variant="secondary" onClick={() => store.patch("workout_sessions", session.id, { rest_deadline: null })}>Skip rest</Button>
              </div>
            </Card>
          )}
          {session.rest_deadline && restLeft <= 0 && !paused && <p className="mt-3 text-center text-sm font-semibold text-primary" role="status">Rest complete — start your next set.</p>}

          <div className="mt-auto space-y-2 pt-6">
            <Button block variant="glow" disabled={paused} onClick={() => advance(false, Date.now())}>COMPLETE SET</Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" disabled={paused} onClick={() => advance(true, Date.now())}><SkipForward size={16} /> Skip set</Button>
              <Button variant="secondary" onClick={() => setFinishing(true)}>Finish workout</Button>
            </div>
          </div>
        </>
      )}

      <Sheet open={tutorial} onClose={() => setTutorial(false)} title={ex.name}>
        <ExerciseTutorial exercise={ex} />
      </Sheet>
      <Sheet open={swap} onClose={() => setSwap(false)} title="Substitute exercise">
        <p className="mb-3 text-sm text-muted-foreground">Alternatives that train the same movement. The change applies to this session only.</p>
        <div className="space-y-2">
          {ex.alternatives.map((id) => exerciseById.get(id)).filter(Boolean).map((a) => (
            <button key={a!.id} type="button" onClick={() => substitute(a!.id)} className="flex w-full items-center justify-between rounded-[12px] border border-border bg-card p-3.5 text-left">
              <span>
                <span className="block text-[15px] font-semibold">{a!.name}</span>
                <span className="text-xs text-muted-foreground">{a!.equipment.join(", ") || "No equipment"} · {a!.modes.join(" / ")}</span>
              </span>
              <ArrowLeftRight size={16} className="text-muted-foreground" />
            </button>
          ))}
          {ex.alternatives.length === 0 && <p className="text-sm text-muted-foreground">No alternatives listed for this exercise.</p>}
        </div>
      </Sheet>
      <Sheet open={finishing} onClose={() => setFinishing(false)} title="Finish workout">
        <FinishForm session={session} setsDone={mySets.filter((s) => !s.skipped).length} totalSets={totalSets} onDone={() => router.replace("/fitness")} />
      </Sheet>
    </div>
  );
}

function FinishForm({ session, setsDone, totalSets, onDone }: { session: WorkoutSession; setsDone: number; totalSets: number; onDone: () => void }) {
  const [rpe, setRpe] = useState(6);
  const [pain, setPain] = useState(false);
  const [fatigue, setFatigue] = useState<"normal" | "high">("normal");
  const [notes, setNotes] = useState("");
  const finish = (status: "finished" | "abandoned") => {
    const pausedFor = session.paused_at ? Date.now() - Date.parse(session.paused_at) : 0;
    store.patch("workout_sessions", session.id, { status, finished_at: store.nowIso(), paused_at: null, paused_ms: session.paused_ms + pausedFor, rest_deadline: null, rpe: status === "finished" ? rpe : null, pain, fatigue, notes: notes.trim() });
    if (status === "finished") completeTask("workout", session.date);
    onDone();
  };
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{setsDone} of {totalSets} sets completed.</p>
      <Field label={`Overall effort: ${rpe} / 10`} hint="6 = could have done much more · 8 = two reps left · 10 = nothing left">
        <input type="range" min={1} max={10} step={1} value={rpe} onChange={(e) => setRpe(Number(e.target.value))} className="h-11 w-full accent-[#FF4D00]" />
      </Field>
      <Segmented label="Fatigue" value={fatigue} onChange={setFatigue} options={[{ value: "normal", label: "Normal fatigue" }, { value: "high", label: "Excessive fatigue" }]} />
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input type="checkbox" className="h-5 w-5 accent-[#FF4D00]" checked={pain} onChange={(e) => setPain(e.target.checked)} />
        I felt pain (not ordinary muscle effort) during this session
      </label>
      {(pain || fatigue === "high") && <Notice tone="warning">No load increases will be suggested after this session. If pain persists or is sharp, stop training that movement and have it assessed by a doctor or physiotherapist.</Notice>}
      <Field label="Notes">
        <Textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>
      <Button block variant="primary" disabled={setsDone === 0} onClick={() => finish("finished")}>SAVE WORKOUT</Button>
      <Button block variant="danger" onClick={() => finish("abandoned")}>Discard session</Button>
    </div>
  );
}
