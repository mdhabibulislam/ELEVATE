"use client";
import { useEffect, useMemo, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { Button, Card, Chip, Empty, Label, LinkButton, Notice, ProgressBar, Stat, Textarea } from "@/components/ui";
import { Blocks, Passage, QuestionInput, SpeechPlayer } from "@/components/ielts";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { completeTask, logError } from "@/lib/actions";
import { useToday } from "@/lib/hooks";
import { ieltsDay } from "@/lib/plan";
import { isObjective, lessonById, lessons } from "@/lib/ielts/content";
import { isCorrect } from "@/lib/ielts/scoring";
import { accuracyBand } from "@/lib/ielts/adaptive";
import { vocabulary } from "@/content/ielts/vocabulary";
import type { ExerciseSet, Lesson, ObjectiveQuestion } from "@/content/types";
import type { LessonAttempt } from "@/lib/types";

const STEPS = ["Learn", "Examples", "Guided practice", "Independent practice", "Error review", "Vocabulary", "Summary"];

export default function LessonPage() {
  const id = useSearchParams().get("id") ?? "";
  const lesson = lessonById.get(id);
  if (!lesson) return <Empty title="Lesson not found" action={<LinkButton href="/ielts" variant="secondary">Back to IELTS</LinkButton>}>This lesson id does not exist.</Empty>;
  return <Player key={lesson.id} lesson={lesson} />;
}

function Player({ lesson }: { lesson: Lesson }) {
  const router = useRouter();
  const { ieltsGoal, prefs } = useApp();
  const today = useToday();
  const attemptId = store.naturalId("lesson_attempts", lesson.id);
  const attempt = store.useRow("lesson_attempts", attemptId);
  const a: LessonAttempt | Omit<LessonAttempt, "id" | "user_id" | "created_at" | "updated_at" | "deleted_at"> = useMemo(() => attempt ?? { lesson_id: lesson.id, status: "in-progress" as const, step: 0, answers: {}, checked: {}, self_done: {}, score_pct: null, minutes: 0, started_at: store.nowIso(), completed_at: null }, [attempt, lesson.id]);
  const save = (changes: Partial<LessonAttempt>) => store.put("lesson_attempts", { ...a, ...changes, id: attemptId });
  const step = Math.min(a.step, STEPS.length - 1);
  const top = useRef<HTMLDivElement>(null);

  // Count active study time while the lesson is open and visible.
  const latest = useRef(a);
  useEffect(() => { latest.current = a; }, [a]);
  useEffect(() => {
    const iv = setInterval(() => {
      if (document.visibilityState !== "visible" || latest.current.status === "completed") return;
      store.put("lesson_attempts", { ...latest.current, minutes: Math.round((latest.current.minutes + 0.5) * 10) / 10, id: attemptId });
    }, 30000);
    return () => clearInterval(iv);
  }, [attemptId]);

  const go = (n: number) => {
    save({ step: n });
    top.current?.scrollIntoView();
    window.scrollTo(0, 0);
  };

  const indep = useMemo(() => lesson.independent.flatMap((s) => s.questions).filter(isObjective), [lesson]);
  const guidedQs = useMemo(() => lesson.guided.flatMap((s) => s.questions).filter(isObjective), [lesson]);
  const indepSubmitted = indep.length === 0 || indep.every((q) => a.checked[q.id] !== undefined);
  const indepCorrect = indep.filter((q) => a.checked[q.id]).length;
  const pct = indep.length ? Math.round((indepCorrect / indep.length) * 100) : null;
  const wrong = [...guidedQs, ...indep].filter((q) => a.checked[q.id] === false);

  const check = (qs: ObjectiveQuestion[]) => {
    const checked = { ...a.checked };
    for (const q of qs) {
      const ok = isCorrect(q, a.answers[q.id]);
      checked[q.id] = ok;
      if (!ok) logError({ source: "lesson", tag: q.tag, question_id: q.id, prompt: q.prompt, user_answer: a.answers[q.id] ?? "", correct_answer: q.answer[0] });
    }
    save({ checked });
  };

  const finish = () => {
    save({ status: "completed", completed_at: a.completed_at ?? store.nowIso(), score_pct: pct, step: STEPS.length - 1 });
    const d = ieltsDay(today, ieltsGoal);
    if (d.kind === "lesson" && lessons[d.index].id === lesson.id) completeTask("lesson", today);
  };

  const weekWords = vocabulary.filter((v) => v.week === lesson.week).slice((lesson.day - 1) * 4, (lesson.day - 1) * 4 + 5);
  const idx = lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = lessons[idx + 1];

  const renderSet = (set: ExerciseSet, mode: "guided" | "independent") => {
    const objective = set.questions.filter(isObjective);
    const allChecked = objective.every((q) => a.checked[q.id] !== undefined);
    return (
      <Card key={set.id} className="mt-4">
        <h3 className="heading text-xl">{set.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{set.instructions}</p>
        {set.passage && !set.passageIsAudioScript && <div className="mt-4 rounded-[10px] border border-border bg-[#0b0b0b] p-4"><Passage text={set.passage} /></div>}
        {set.passage && set.passageIsAudioScript && (
          <div className="mt-4 space-y-3">
            <SpeechPlayer script={set.passage} />
            {allChecked && (
              <details className="rounded-[10px] border border-border bg-[#0b0b0b] p-4">
                <summary className="cursor-pointer text-sm font-semibold">Show transcript</summary>
                <Passage text={set.passage} className="mt-3" />
              </details>
            )}
          </div>
        )}
        <div className="mt-2 divide-y divide-border">
          {set.questions.map((q, i) =>
            isObjective(q) ? (
              <div key={q.id}>
                <QuestionInput q={q} n={i + 1} value={a.answers[q.id] ?? ""} onChange={(v) => save({ answers: { ...a.answers, [q.id]: v } })} result={a.checked[q.id] !== undefined ? { correct: a.checked[q.id], answer: q.answer.join(" / "), explanation: q.explanation } : null} />
                {mode === "guided" && a.checked[q.id] === undefined && (
                  <Button size="sm" variant="secondary" className="mb-4" disabled={!a.answers[q.id]} onClick={() => check([q])}>Check answer</Button>
                )}
              </div>
            ) : (
              <div key={q.id} className="py-4">
                <Chip tone="accent">{q.type === "open-writing" ? "Writing task" : "Speaking task"}</Chip>
                <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed">{q.prompt}</p>
                {q.type === "open-writing" ? (
                  <>
                    <Textarea className="mt-3" rows={8} placeholder="Write your answer here. It is saved automatically." value={a.answers[q.id] ?? ""} onChange={(e) => save({ answers: { ...a.answers, [q.id]: e.target.value } })} />
                    <p className="mt-1 text-xs text-muted-foreground">{(a.answers[q.id] ?? "").trim().split(/\s+/).filter(Boolean).length} words{q.minWords ? ` · aim for at least ${q.minWords}` : ""}</p>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">Speak your answer aloud{q.seconds ? ` for about ${q.seconds} seconds` : ""}. To keep a recording, use IELTS → Speaking.</p>
                )}
                <details className="mt-3 rounded-[10px] border border-border bg-[#0b0b0b] p-3.5 text-sm">
                  <summary className="cursor-pointer font-semibold">Self-check{q.modelAnswer ? " and model answer" : ""}</summary>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[#cfcfcf]">{q.guidance.map((g) => <li key={g}>{g}</li>)}</ul>
                  {q.modelAnswer && <div className="prose-lesson mt-3 whitespace-pre-line border-t border-border pt-3 text-[15px]">{q.modelAnswer}</div>}
                </details>
                <label className="mt-3 flex min-h-11 items-center gap-3 text-sm">
                  <input type="checkbox" className="h-5 w-5 accent-[#FF4D00]" checked={Boolean(a.self_done[q.id])} onChange={(e) => save({ self_done: { ...a.self_done, [q.id]: e.target.checked } })} />
                  I completed this task and checked it against the guidance
                </label>
              </div>
            ),
          )}
        </div>
        {mode === "independent" && objective.length > 0 && !allChecked && (
          <Button block className="mt-2" disabled={objective.some((q) => !a.answers[q.id])} onClick={() => check(objective)}>
            {objective.some((q) => !a.answers[q.id]) ? `Answer all ${objective.length} questions to submit` : "Submit answers"}
          </Button>
        )}
        {mode === "independent" && objective.some((q) => !a.answers[q.id]) && !allChecked && (
          <button type="button" className="mt-1 h-10 w-full text-xs text-muted-foreground underline" onClick={() => check(objective)}>Submit with unanswered questions</button>
        )}
      </Card>
    );
  };

  return (
    <div ref={top} className="mx-auto max-w-2xl">
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Close lesson (progress is saved)" onClick={() => router.push("/ielts")} className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground"><X size={22} /></button>
        <div className="min-w-0 flex-1">
          <ProgressBar value={((step + 1) / STEPS.length) * 100} label="Lesson progress" />
          <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
            <span>{step + 1} / {STEPS.length} · {STEPS[step]}</span>
            <span>~{lesson.minutes} min · {Math.round(a.minutes)} min studied</span>
          </div>
        </div>
      </div>

      <Label className="mt-5 !text-primary">Week {lesson.week} · Day {lesson.day} · {lesson.skill}</Label>
      <h1 className="heading mt-1 text-[2rem] leading-[1.05]">{lesson.title}</h1>

      {step === 0 && (
        <>
          <Card className="mt-4"><Label>Learning objective</Label><p className="mt-1.5 text-[15px] leading-relaxed">{lesson.objective}</p></Card>
          <div className="mt-6"><Blocks blocks={lesson.concept} /></div>
        </>
      )}
      {step === 1 && (
        <div className="mt-4 space-y-4">
          {lesson.workedExamples.map((w) => (
            <Card key={w.title}>
              <h3 className="heading text-xl">{w.title}</h3>
              <div className="prose-lesson mt-3 whitespace-pre-line rounded-[10px] border border-border bg-[#0b0b0b] p-4 text-[15px]">{w.body}</div>
              <Label className="mt-4">Why</Label>
              <p className="prose-lesson mt-1.5 whitespace-pre-line text-[15px]">{w.explanation}</p>
            </Card>
          ))}
        </div>
      )}
      {step === 2 && (lesson.guided.length ? lesson.guided.map((s) => renderSet(s, "guided")) : <p className="mt-4 text-sm text-muted-foreground">No guided practice in this lesson.</p>)}
      {step === 3 && (
        <>
          {lesson.isMockDay && <Notice title="Mock examination day">Sit this week&apos;s full mock first (IELTS → Mock tests), then return to complete the review below.</Notice>}
          {lesson.independent.length ? lesson.independent.map((s) => renderSet(s, "independent")) : <p className="mt-4 text-sm text-muted-foreground">No independent exercise in this lesson.</p>}
          {indepSubmitted && pct !== null && (
            <Card className="mt-4 flex items-center justify-between">
              <Stat label="Independent score" value={`${indepCorrect}/${indep.length}`} sub={`${pct}%`} />
              <Chip tone={pct >= 80 ? "success" : pct >= 60 ? "warning" : "danger"}>{accuracyBand(pct) === "progress" ? "Ready to progress" : accuracyBand(pct) === "revise" ? "Targeted revision" : "Relearn"}</Chip>
            </Card>
          )}
        </>
      )}
      {step === 4 && (
        <div className="mt-4 space-y-4">
          <Card>
            <Label>Typical errors to check your work against</Label>
            <ul className="prose-lesson mt-2 list-disc space-y-1.5 pl-5 text-[15px]">{lesson.errorReview.map((e) => <li key={e}>{e}</li>)}</ul>
          </Card>
          <Card>
            <Label>Your mistakes in this lesson</Label>
            {wrong.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">{indepSubmitted ? "No incorrect answers recorded." : "Submit the independent exercise to see your mistakes here."}</p>
            ) : (
              <ul className="mt-2 divide-y divide-border">
                {wrong.map((q) => (
                  <li key={q.id} className="py-3 text-sm">
                    <p className="whitespace-pre-line">{q.prompt}</p>
                    <p className="mt-1 text-danger">You: {a.answers[q.id] || "—"}</p>
                    <p className="text-success">Answer: {q.answer.join(" / ")}</p>
                    <p className="mt-1 text-[#bdbdbd]">{q.explanation}</p>
                  </li>
                ))}
              </ul>
            )}
            {wrong.length > 0 && <p className="mt-2 text-xs text-muted-foreground">These were added to your mistake notebook.</p>}
          </Card>
        </div>
      )}
      {step === 5 && (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-muted-foreground">Today&apos;s words from the Week {lesson.week} list. They enter your spaced-repetition queue when you review them.</p>
          {weekWords.map((w) => (
            <Card key={w.id}>
              <div className="flex items-baseline justify-between gap-3"><span className="text-lg font-semibold">{w.word}</span><span className="text-xs text-muted-foreground">{w.pos}</span></div>
              <p className="mt-1 text-[15px]">{w.meaning}</p>
              {prefs?.bengali_meanings && <p className="mt-0.5 text-sm text-muted-foreground">{w.bn}</p>}
              <p className="mt-2 text-sm italic text-[#cfcfcf]">{w.example}</p>
              <p className="mt-2 text-xs text-muted-foreground">Collocations: {w.collocations.join(" · ")}</p>
            </Card>
          ))}
          <LinkButton href="/ielts/vocabulary" variant="secondary" block>Open vocabulary review</LinkButton>
        </div>
      )}
      {step === 6 && (
        <div className="mt-4 space-y-4">
          <Card>
            <Label>Completion criteria</Label>
            <ul className="prose-lesson mt-2 list-disc space-y-1.5 pl-5 text-[15px]">{lesson.completionCriteria.map((c) => <li key={c}>{c}</li>)}</ul>
          </Card>
          <Card className="grid grid-cols-3 gap-3">
            <Stat size="sm" label="Independent" value={pct !== null ? `${pct}%` : "—"} sub={pct !== null ? `${indepCorrect}/${indep.length}` : indep.length ? "not submitted" : "no auto-marked items"} />
            <Stat size="sm" muted label="Mistakes" value={wrong.length} />
            <Stat size="sm" muted label="Time" value={Math.round(a.minutes)} unit="min" />
          </Card>
          {pct !== null && (
            <Notice title="Next recommended activity">
              {accuracyBand(pct) === "progress" && (nextLesson ? `80% or higher: move on to “${nextLesson.title}”.` : "80% or higher: you have finished the core programme. Follow the recommendations on the IELTS screen.")}
              {accuracyBand(pct) === "revise" && "Between 60% and 79%: re-read the worked examples, then retry the questions you missed before moving on."}
              {accuracyBand(pct) === "reteach" && "Below 60%: go back to the Learn step and redo the guided practice before the next lesson."}
            </Notice>
          )}
          {a.status === "completed" ? (
            <>
              <Notice>Lesson completed{a.completed_at ? ` on ${a.completed_at.slice(0, 10)}` : ""}.</Notice>
              {nextLesson && <LinkButton href={`/ielts/lesson?id=${nextLesson.id}`} variant="secondary" block>Next lesson: {nextLesson.title}</LinkButton>}
              <Button block variant="ghost" onClick={() => save({ status: "in-progress", step: 0, answers: {}, checked: {}, self_done: {}, score_pct: null, completed_at: null })}>Restart this lesson</Button>
            </>
          ) : (
            <Button block variant="glow" onClick={finish}>{indepSubmitted ? "COMPLETE LESSON" : "COMPLETE WITHOUT SUBMITTING PRACTICE"}</Button>
          )}
        </div>
      )}

      <div className="mt-8 flex gap-3">
        {step > 0 && <Button variant="secondary" onClick={() => go(step - 1)}>Back</Button>}
        {step < STEPS.length - 1 && <Button block onClick={() => go(step + 1)}>{step === 0 ? "Continue to examples" : `Continue · ${STEPS[step + 1]}`}</Button>}
        {step === STEPS.length - 1 && <Button block variant="secondary" onClick={() => router.push("/ielts")}>Save and close</Button>}
      </div>
    </div>
  );
}
