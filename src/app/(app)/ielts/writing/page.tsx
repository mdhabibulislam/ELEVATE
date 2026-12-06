"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Card, Chip, Empty, Label, LinkButton, Notice, PageHeader, Row, SectionTitle, Segmented, Sheet, cx } from "@/components/ui";
import { RubricForm, Visual } from "@/components/ielts";
import * as store from "@/lib/store";
import { completeTask, recordSkillScore } from "@/lib/actions";
import { useNow, useToday } from "@/lib/hooks";
import { clock, localDate } from "@/lib/dates";
import { writingPrompts } from "@/lib/ielts/content";
import { findTest } from "@/lib/ielts/tests";
import { WRITING_CRITERIA_T1, WRITING_CRITERIA_T2, writingBand } from "@/lib/ielts/scoring";
import { runWritingChecks, wordCount } from "@/lib/ielts/writingChecks";
import type { WritingPrompt } from "@/content/types";
import type { RubricAssessment, WritingSubmission } from "@/lib/types";

const CHECKLIST: Record<1 | 2, string[]> = {
  1: ["Introduction paraphrases the prompt (no copied phrases)", "Clear overview of the main trends or features, without figures", "Key features selected and grouped logically, with accurate data", "Comparisons made where relevant", "No opinion or explanation of causes", "Checked articles, agreement and tense consistency"],
  2: ["Every part of the question is answered", "Position is clear in the introduction and consistent to the end", "Each body paragraph has one central idea, explained and supported", "Ideas progress logically; linking is not mechanical", "Vocabulary is precise; no memorised phrases", "Checked articles, agreement, tenses and punctuation"],
};

function promptFor(sub: Pick<WritingSubmission, "prompt_id" | "prompt_text" | "task">): WritingPrompt {
  return writingPrompts.find((p) => p.id === sub.prompt_id) ?? { id: sub.prompt_id, task: sub.task, category: "imported", prompt: sub.prompt_text };
}

/** Best available assessment for a submission: teacher marks take precedence over self-assessment. */
function bestAssessment(all: RubricAssessment[], subId: string) {
  const mine = all.filter((a) => a.subject_type === "writing" && a.subject_id === subId).sort((a, b) => b.assessed_at.localeCompare(a.assessed_at));
  return mine.find((a) => a.assessor === "teacher") ?? mine[0];
}

/** Recomputes the Writing skill score after an assessment is saved. */
function refreshScore(sub: WritingSubmission) {
  const assessments = store.all("rubric_assessments");
  const date = localDate(new Date(sub.submitted_at ?? sub.updated_at));
  if (sub.attempt_id) {
    const pair = store.all("writing_submissions").filter((s) => s.attempt_id === sub.attempt_id);
    const a1 = bestAssessment(assessments, pair.find((s) => s.task === 1)?.id ?? "");
    const a2 = bestAssessment(assessments, pair.find((s) => s.task === 2)?.id ?? "");
    if (!a1 || !a2) return;
    const attempt = store.get("test_attempts", sub.attempt_id);
    const assessor = a1.assessor === "teacher" && a2.assessor === "teacher" ? "teacher" : "self";
    recordSkillScore({ skill: "writing", band: writingBand(a1.band, a2.band), raw: null, total: null, date, source: "mock", attempt_id: sub.attempt_id, mock_group: attempt?.mock_group ?? null, assessor, timed: true, familiar: attempt?.familiar ?? false, method: "Task 1 and Task 2 criteria; Task 2 weighted double" }, `attempt|${sub.attempt_id}`);
    return;
  }
  const a = bestAssessment(assessments, sub.id);
  if (!a) return;
  recordSkillScore({ skill: "writing", band: a.band, raw: null, total: null, date, source: "practice", attempt_id: null, mock_group: null, assessor: a.assessor, timed: sub.timed, familiar: false, method: `Single Task ${sub.task} assessed on four criteria (not a full Writing paper)` }, `writing|${sub.id}`);
}

export default function WritingPage() {
  const params = useSearchParams();
  const subId = params.get("sub");
  const attemptId = params.get("attempt");
  if (attemptId) return <MockWriting attemptId={attemptId} />;
  if (subId) return <Single subId={subId} />;
  return <List />;
}

function List() {
  const router = useRouter();
  const subs = store.useRows("writing_submissions");
  const assessments = store.useRows("rubric_assessments");
  const [task, setTask] = useState<"1" | "2">("2");
  const [pick, setPick] = useState<WritingPrompt | null>(null);
  const start = (p: WritingPrompt, timed: boolean) => {
    const s = store.put("writing_submissions", { prompt_id: p.id, prompt_text: p.prompt, task: p.task, attempt_id: null, text: "", word_count: 0, status: "draft", drafts: [], started_at: store.nowIso(), deadline_at: timed ? new Date(Date.now() + (p.task === 1 ? 20 : 40) * 60000).toISOString() : null, submitted_at: null, timed });
    router.push(`/ielts/writing?sub=${s.id}`);
  };
  const recent = subs.filter((s) => !s.attempt_id).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  return (
    <div>
      <PageHeader back="/ielts" title="Writing" kicker="Academic · Task 1 and Task 2" />
      <Segmented label="Task" value={task} onChange={setTask} options={[{ value: "1", label: "Task 1 · 150+ words" }, { value: "2", label: "Task 2 · 250+ words" }]} />
      <Card className="mt-3 !py-1">
        {writingPrompts.filter((p) => String(p.task) === task).map((p) => {
          const done = subs.filter((s) => s.prompt_id === p.id && s.status === "submitted").length;
          return <Row key={p.id} onClick={() => setPick(p)} title={<span className="capitalize">{p.category.replace(/-/g, " ")}</span>} sub={<span className="line-clamp-2">{p.prompt}</span>} right={done > 0 ? <Chip tone="accent">{done}×</Chip> : undefined} />;
        })}
      </Card>
      {recent.length > 0 && (
        <>
          <SectionTitle>Your writing</SectionTitle>
          <Card className="!py-1">
            {recent.slice(0, 12).map((s) => {
              const a = bestAssessment(assessments, s.id);
              return <Row key={s.id} href={`/ielts/writing?sub=${s.id}`} title={`Task ${s.task} · ${s.word_count} words`} sub={`${s.status === "draft" ? "Draft" : "Submitted"} · ${s.updated_at.slice(0, 10)}${s.timed ? " · timed" : ""}`} right={a ? <Chip tone="accent">{a.assessor === "teacher" ? "Teacher" : "Self"} {a.band.toFixed(1)}</Chip> : s.status === "submitted" ? <Chip tone="warning">Unassessed</Chip> : <Chip>Draft</Chip>} />;
            })}
          </Card>
        </>
      )}
      <Sheet open={pick !== null} onClose={() => setPick(null)} title={pick ? `Task ${pick.task}` : ""}>
        {pick && (
          <div className="space-y-3">
            <p className="whitespace-pre-line text-[15px] leading-relaxed">{pick.prompt}</p>
            <Button block variant="glow" onClick={() => start(pick, true)}>START TIMED · {pick.task === 1 ? 20 : 40} MIN</Button>
            <Button block variant="secondary" onClick={() => start(pick, false)}>Write untimed</Button>
          </div>
        )}
      </Sheet>
    </div>
  );
}

/** Text editor with debounced autosave and periodic draft snapshots. */
function Editor({ sub, locked }: { sub: WritingSubmission; locked: boolean }) {
  const [text, setText] = useState(sub.text);
  const lastSnapshot = useRef(Date.parse(sub.started_at));
  const latest = useRef(sub);
  useEffect(() => { latest.current = sub; }, [sub]);
  useEffect(() => {
    if (text === latest.current.text) return;
    const t = setTimeout(() => {
      const cur = latest.current;
      let drafts = cur.drafts;
      if (Date.now() - lastSnapshot.current > 120000 && cur.text.trim()) {
        drafts = [...cur.drafts, { at: store.nowIso(), text: cur.text }].slice(-10);
        lastSnapshot.current = Date.now();
      }
      store.patch("writing_submissions", cur.id, { text, word_count: wordCount(text), drafts });
    }, 700);
    return () => clearTimeout(t);
  }, [text]);
  const wc = wordCount(text);
  const min = sub.task === 1 ? 150 : 250;
  return (
    <div>
      <textarea aria-label={`Task ${sub.task} answer`} disabled={locked} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoCorrect="off" className="min-h-[46dvh] w-full rounded-[12px] border border-border bg-[#0b0b0b] p-4 text-base leading-[1.75] text-foreground focus:border-primary focus:outline-none disabled:opacity-80" placeholder="Start writing. Your work is saved automatically on this device." />
      <div className="mt-1.5 flex justify-between text-xs">
        <span className={cx("font-semibold tabular-nums", wc >= min ? "text-success" : "text-muted-foreground")}>{wc} words · minimum {min}</span>
        <span className="text-muted-foreground">{text === sub.text ? "Saved" : "Saving…"}{sub.drafts.length ? ` · ${sub.drafts.length} earlier draft${sub.drafts.length === 1 ? "" : "s"}` : ""}</span>
      </div>
    </div>
  );
}

function PromptCard({ p }: { p: WritingPrompt }) {
  return (
    <Card>
      <Label>Task {p.task} · suggested {p.task === 1 ? 20 : 40} minutes · at least {p.task === 1 ? 150 : 250} words</Label>
      <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed">{p.prompt}</p>
      {p.visual && <div className="mt-3"><Visual spec={p.visual} /></div>}
    </Card>
  );
}

function Review({ sub }: { sub: WritingSubmission }) {
  const p = promptFor(sub);
  const checks = useMemo(() => runWritingChecks(sub.text, sub.task), [sub.text, sub.task]);
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  return (
    <div className="space-y-4">
      <Card>
        <Label>Automatic checks</Label>
        <ul className="mt-2 space-y-2.5">
          {checks.map((c) => (
            <li key={c.id} className="flex gap-2.5 text-sm">
              <span className={cx("mt-1.5 h-2 w-2 shrink-0 rounded-full", c.status === "pass" ? "bg-success" : c.status === "warn" ? "bg-warning" : "bg-[#555]")} />
              <span><span className="font-semibold">{c.label}.</span> <span className="text-[#cfcfcf]">{c.detail}</span></span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">These are mechanical rule checks (length, paragraphing, selected patterns). They cannot judge ideas, accuracy or vocabulary and do not produce a band.</p>
      </Card>
      <Card>
        <Label>Assessment checklist</Label>
        <ul className="mt-2">
          {CHECKLIST[sub.task].map((c) => (
            <li key={c}>
              <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5 shrink-0 accent-[#FF4D00]" checked={Boolean(ticks[c])} onChange={(e) => setTicks({ ...ticks, [c]: e.target.checked })} />{c}</label>
            </li>
          ))}
        </ul>
      </Card>
      {p.modelAnswer && (
        <details className="rounded-[14px] border border-border bg-card p-4">
          <summary className="cursor-pointer text-sm font-semibold">Compare with the model answer</summary>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            <div><Label>Your answer · {sub.word_count} words</Label><div className="prose-lesson mt-2 whitespace-pre-line text-[15px]">{sub.text || "—"}</div></div>
            <div><Label>Model answer · {wordCount(p.modelAnswer)} words</Label><div className="prose-lesson mt-2 whitespace-pre-line text-[15px]">{p.modelAnswer}</div></div>
          </div>
          {p.modelNotes && <ul className="mt-3 list-disc space-y-1 border-t border-border pt-3 pl-5 text-sm text-[#cfcfcf]">{p.modelNotes.map((n) => <li key={n}>{n}</li>)}</ul>}
          <p className="mt-2 text-xs text-muted-foreground">An original sample written for this app, not an official answer.</p>
        </details>
      )}
      {sub.drafts.length > 0 && (
        <details className="rounded-[14px] border border-border bg-card p-4">
          <summary className="cursor-pointer text-sm font-semibold">Draft history ({sub.drafts.length})</summary>
          <ul className="mt-2 space-y-2">{sub.drafts.map((d) => <li key={d.at} className="rounded-[10px] border border-border p-3 text-sm"><Label>{d.at.slice(0, 16).replace("T", " ")} UTC · {wordCount(d.text)} words</Label><p className="mt-1 line-clamp-4 whitespace-pre-line text-[#cfcfcf]">{d.text}</p></li>)}</ul>
        </details>
      )}
      <Card>
        <Label>Band assessment</Label>
        <div className="mt-3"><RubricForm subjectType="writing" subjectId={sub.id} criteria={sub.task === 1 ? WRITING_CRITERIA_T1 : WRITING_CRITERIA_T2} onSaved={() => refreshScore(store.get("writing_submissions", sub.id)!)} /></div>
      </Card>
    </div>
  );
}

function Single({ subId }: { subId: string }) {
  const sub = store.useRow("writing_submissions", subId);
  const now = useNow(1000);
  const today = useToday();
  const submit = () => {
    if (!sub) return;
    store.patch("writing_submissions", sub.id, { status: "submitted", submitted_at: store.nowIso() });
    completeTask("productive", today);
  };
  const left = sub?.deadline_at ? Date.parse(sub.deadline_at) - now : null;
  useEffect(() => {
    // timed task: lock automatically at the deadline (after the editor's autosave has flushed)
    if (sub && sub.status === "draft" && left !== null && left <= -1500) submit();
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!sub) return <Empty title="Not found" action={<LinkButton href="/ielts/writing" variant="secondary">Writing</LinkButton>}>This piece of writing does not exist on this device.</Empty>;
  const p = promptFor(sub);
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader back="/ielts/writing" title={`Task ${sub.task}`} kicker={sub.status === "draft" ? (sub.timed ? "Timed" : "Untimed draft") : "Submitted"} right={sub.status === "draft" && left !== null ? <span className={cx("heading text-3xl tabular-nums", left < 5 * 60000 ? "text-danger" : "text-primary")} role="timer">{clock(left)}</span> : undefined} />
      <PromptCard p={p} />
      <div className="mt-4"><Editor key={sub.status} sub={sub} locked={sub.status === "submitted"} /></div>
      {sub.status === "draft" ? (
        <Button block className="mt-4" onClick={() => setTimeout(submit, 800)}>Submit for review</Button>
      ) : (
        <div className="mt-6"><Review sub={sub} /></div>
      )}
    </div>
  );
}

/** Writing paper of a mock examination: both tasks share one 60-minute deadline. */
function MockWriting({ attemptId }: { attemptId: string }) {
  const attempt = store.useRow("test_attempts", attemptId);
  const subs = store.useRows("writing_submissions").filter((s) => s.attempt_id === attemptId);
  const now = useNow(1000);
  const [task, setTask] = useState<"1" | "2">("1");
  const entry = attempt ? findTest(attempt.test_id) : undefined;
  const w = entry?.test.writing;
  useEffect(() => {
    if (!attempt || !w || subs.length > 0) return;
    for (const p of [w.task1, w.task2]) store.put("writing_submissions", { id: store.naturalId("writing_submissions", `${attemptId}|${p.task}`), prompt_id: p.id, prompt_text: p.prompt, task: p.task, attempt_id: attemptId, text: "", word_count: 0, status: "draft", drafts: [], started_at: attempt.started_at, deadline_at: attempt.deadline_at, submitted_at: null, timed: true });
  }, [attempt, w, subs.length, attemptId]);
  const left = attempt?.deadline_at ? Date.parse(attempt.deadline_at) - now : null;
  const submit = (auto: boolean) => {
    const at = store.nowIso();
    store.all("writing_submissions").filter((s) => s.attempt_id === attemptId).forEach((s) => store.patch("writing_submissions", s.id, { status: "submitted", submitted_at: at }));
    store.patch("test_attempts", attemptId, { status: "submitted", submitted_at: at, auto_submitted: auto });
  };
  useEffect(() => {
    if (attempt?.status === "active" && left !== null && left <= -1500) submit(true);
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!attempt || !w) return <Empty title="Not found" action={<LinkButton href="/ielts/mock" variant="secondary">Mock tests</LinkButton>}>This writing paper is not available.</Empty>;
  const sub = subs.find((s) => String(s.task) === task);
  const active = attempt.status === "active";
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader back="/ielts/mock" title="Writing" kicker={`${attempt.test_title} · 60 minutes`} right={active && left !== null ? <span className={cx("heading text-3xl tabular-nums", left < 5 * 60000 ? "text-danger" : "text-primary")} role="timer">{clock(left)}</span> : undefined} />
      <Segmented label="Task" value={task} onChange={setTask} options={[{ value: "1", label: `Task 1 · ${subs.find((s) => s.task === 1)?.word_count ?? 0} words` }, { value: "2", label: `Task 2 · ${subs.find((s) => s.task === 2)?.word_count ?? 0} words` }]} />
      <div className="mt-3"><PromptCard p={task === "1" ? w.task1 : w.task2} /></div>
      {sub && <div className="mt-4"><Editor key={`${sub.id}-${sub.status}`} sub={sub} locked={!active} /></div>}
      {active ? (
        <>
          <Notice>Task 2 carries twice the weight of Task 1. A common split is 20 minutes for Task 1 and 40 for Task 2.</Notice>
          <Button block className="mt-3" onClick={() => setTimeout(() => submit(false), 800)}>Submit Writing paper</Button>
        </>
      ) : (
        sub && (
          <div className="mt-6">
            <Notice title="Unassessed until rated">A Writing band appears in your results only after both tasks have a self or teacher assessment.</Notice>
            <div className="mt-4"><Review sub={sub} /></div>
          </div>
        )
      )}
    </div>
  );
}
