"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Flag, Grid3x3, Highlighter, StickyNote, X } from "lucide-react";
import { Button, Chip, Empty, LinkButton, Notice, Segmented, Sheet, Textarea, cx } from "@/components/ui";
import { AudioFilePlayer, QuestionInput, SpeechPlayer } from "@/components/ielts";
import * as store from "@/lib/store";
import { useNow } from "@/lib/hooks";
import { clock } from "@/lib/dates";
import { paperQuestions } from "@/lib/ielts/content";
import { findTest, submitAttempt, PROVENANCE_LABEL, type TestEntry } from "@/lib/ielts/tests";
import type { TestAttempt } from "@/lib/types";

export default function ExamPage() {
  const id = useSearchParams().get("attempt") ?? "";
  const attempt = store.useRow("test_attempts", id);
  const tests = store.useRows("mock_tests");
  const entry = useMemo(() => (attempt ? findTest(attempt.test_id) : undefined), [attempt?.test_id, tests]); // eslint-disable-line react-hooks/exhaustive-deps
  const router = useRouter();
  useEffect(() => {
    if (attempt?.status === "submitted") router.replace(`/ielts/results?attempt=${attempt.id}`);
  }, [attempt?.status, attempt?.id, router]);
  if (!attempt || !entry) return <Empty title="Attempt not found" action={<LinkButton href="/ielts" variant="secondary">Back to IELTS</LinkButton>}>This examination attempt does not exist on this device.</Empty>;
  if (attempt.kind !== "listening" && attempt.kind !== "reading") return <Empty title="Wrong paper" action={<LinkButton href="/ielts/mock" variant="secondary">Mock tests</LinkButton>}>Writing and Speaking papers open from their own screens.</Empty>;
  if (attempt.status === "submitted") return null;
  return <Paper attempt={attempt} entry={entry} kind={attempt.kind} />;
}

function Paper({ attempt, entry, kind }: { attempt: TestAttempt; entry: TestEntry; kind: "listening" | "reading" }) {
  const router = useRouter();
  const now = useNow(1000);
  const exam = attempt.mode === "exam";
  const questions = useMemo(() => paperQuestions(entry.test, kind), [entry, kind]);
  const parts = kind === "reading" ? (entry.test.reading?.passages ?? []) : (entry.test.listening?.sections ?? []);
  const part = Math.min(attempt.position, Math.max(0, parts.length - 1));
  const [view, setView] = useState<"text" | "questions">(kind === "reading" ? "text" : "questions");
  const [nav, setNav] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [selection, setSelection] = useState("");
  const passageRef = useRef<HTMLDivElement>(null);
  const patch = (c: Partial<TestAttempt>) => store.patch("test_attempts", attempt.id, c);

  // Remaining time always comes from the stored deadline, so reloads and suspensions cannot stretch the exam.
  const remaining = attempt.deadline_at ? Date.parse(attempt.deadline_at) - now : null;
  const elapsed = now - Date.parse(attempt.started_at);
  const answered = questions.filter((q) => (attempt.answers[q.q.id] ?? "").trim()).length;

  const submit = async (auto: boolean) => {
    if (submitting) return;
    setSubmitting(true);
    const r = await submitAttempt(attempt.id, auto);
    setSubmitting(false);
    if (!r.ok) setError(r.error ?? "Could not submit.");
  };

  useEffect(() => {
    if (remaining !== null && remaining <= 0 && !submitting && !error) {
      const timer = setTimeout(() => void submit(true), 0);
      return () => clearTimeout(timer);
    }
  }, [remaining]); // eslint-disable-line react-hooks/exhaustive-deps

  // Count interruptions (app sent to background) for the result report.
  const latest = useRef(attempt);
  useEffect(() => { latest.current = attempt; }, [attempt]);
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible") store.patch("test_attempts", latest.current.id, { interruptions: latest.current.interruptions + 1 });
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const onSel = () => {
      const s = window.getSelection();
      const text = s && passageRef.current && s.anchorNode && passageRef.current.contains(s.anchorNode) ? s.toString().trim() : "";
      setSelection(text.length >= 2 && text.length <= 300 && !text.includes("\n") ? text : "");
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, []);

  const partQuestions = questions.filter((q) => q.part === part);
  const groups = parts[part]?.groups ?? [];
  const highlights = attempt.highlights[String(part)] ?? [];
  const passageText = kind === "reading" ? (entry.test.reading!.passages[part]?.text ?? "") : "";
  const section = kind === "listening" ? entry.test.listening!.sections[part] : null;

  const jump = (n: number) => {
    const q = questions.find((x) => x.n === n);
    if (!q) return;
    patch({ position: q.part });
    setView("questions");
    setNav(false);
    setTimeout(() => document.getElementById(`q-${n}`)?.scrollIntoView({ block: "center" }), 60);
  };

  const questionsPane = (
    <div>
      {groups.map((g) => (
        <section key={g.id} className="mb-5 rounded-[14px] border border-border bg-card px-4 pt-4">
          <p className="text-sm font-semibold leading-relaxed">{g.instructions}</p>
          {g.stimulus && <div className="mt-3 whitespace-pre-line rounded-[10px] border border-border bg-[#0b0b0b] p-3.5 text-[15px] leading-relaxed">{g.stimulus}</div>}
          {g.sharedOptions && g.sharedOptions.some((o) => o.length > 3) && (
            <ul className="mt-3 space-y-1 rounded-[10px] border border-border bg-[#0b0b0b] p-3.5 text-sm">{g.sharedOptions.map((o) => <li key={o}>{o}</li>)}</ul>
          )}
          <div className="divide-y divide-border">
            {g.questions.map((q) => {
              const n = partQuestions.find((x) => x.q.id === q.id)?.n ?? 0;
              return (
                <div key={q.id} id={`q-${n}`} className="relative">
                  <button type="button" aria-pressed={Boolean(attempt.flags[q.id])} aria-label={`Flag question ${n} for review`} onClick={() => patch({ flags: { ...attempt.flags, [q.id]: !attempt.flags[q.id] } })} className={cx("absolute right-0 top-2.5 flex h-10 w-10 items-center justify-center rounded-full", attempt.flags[q.id] ? "text-primary" : "text-[#444]")}>
                    <Flag size={16} fill={attempt.flags[q.id] ? "currentColor" : "none"} />
                  </button>
                  <div className="pr-9">
                    <QuestionInput q={q} n={n} value={attempt.answers[q.id] ?? ""} onChange={(v) => patch({ answers: { ...attempt.answers, [q.id]: v } })} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );

  const textPane =
    kind === "reading" ? (
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="heading text-2xl">{entry.test.reading!.passages[part]?.title}</h2>
          <div className="flex shrink-0 gap-1">
            <Button size="sm" variant="secondary" disabled={!selection} onClick={() => { patch({ highlights: { ...attempt.highlights, [String(part)]: [...new Set([...highlights, selection])] } }); window.getSelection()?.removeAllRanges(); setSelection(""); }}>
              <Highlighter size={15} /> Highlight
            </Button>
            {highlights.length > 0 && <Button size="sm" variant="ghost" onClick={() => patch({ highlights: { ...attempt.highlights, [String(part)]: [] } })}>Clear</Button>}
          </div>
        </div>
        <div ref={passageRef} className="prose-lesson rounded-[14px] border border-border bg-card p-4">
          {passageText.split(/\n\s*\n/).map((p, i) => <p key={i}>{mark(p.trim(), highlights)}</p>)}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Select text, then tap Highlight.</p>
      </div>
    ) : (
      <div className="space-y-3">
        <h2 className="heading text-2xl">Part {part + 1} · {section?.title}</h2>
        <p className="text-sm text-muted-foreground">{section?.context}</p>
        {section?.audioMaterialId ? <AudioFilePlayer key={part} path={section.audioMaterialId} exam={exam} /> : section?.script ? <SpeechPlayer key={part} script={section.script} exam={exam} /> : <Notice tone="warning">No audio or script is attached to this section. Add the audio in Materials and re-import the test.</Notice>}
        {exam && <p className="text-xs text-muted-foreground">Exam mode: the recording plays once without pausing. The transcript is hidden until you submit.</p>}
      </div>
    );

  return (
    <div className="-mx-4 -mt-4">
      <header className="glass-nav sticky top-0 z-30 border-b border-white/[0.06] px-3" style={{ paddingTop: "var(--safe-top)" }}>
        <div className="flex h-14 items-center gap-2">
          <button type="button" aria-label="Leave examination (answers are saved, the clock keeps running)" onClick={() => router.push("/ielts")} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground"><X size={22} /></button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs text-muted-foreground">{entry.title} · {kind} · {exam ? "exam" : "practice"}</div>
            <div className="text-xs text-muted-foreground">{answered}/{questions.length} answered</div>
          </div>
          <div className={cx("heading text-2xl tabular-nums", remaining !== null && remaining < 5 * 60000 ? "text-danger" : remaining !== null ? "text-primary" : "text-foreground")} role="timer" aria-label={remaining !== null ? "Time remaining" : "Time elapsed"}>
            {clock(remaining !== null ? remaining : elapsed)}
          </div>
          <button type="button" aria-label="Notes" onClick={() => setNotesOpen(true)} className="flex h-11 w-10 items-center justify-center text-muted-foreground"><StickyNote size={19} /></button>
          <button type="button" aria-label="Question navigator" onClick={() => setNav(true)} className="flex h-11 w-10 items-center justify-center text-muted-foreground"><Grid3x3 size={19} /></button>
        </div>
        <div className="flex items-center gap-2 pb-2">
          <Segmented className="flex-1" label={kind === "reading" ? "Passage" : "Section"} value={String(part)} onChange={(v) => patch({ position: Number(v) })} options={parts.map((_, i) => ({ value: String(i), label: `${kind === "reading" ? "Passage" : "Part"} ${i + 1}` }))} />
        </div>
        {kind === "reading" && (
          <div className="pb-2 lg:hidden">
            <Segmented label="View" value={view} onChange={setView} options={[{ value: "text", label: "Passage" }, { value: "questions", label: `Questions ${partQuestions[0]?.n ?? ""}–${partQuestions.at(-1)?.n ?? ""}` }]} />
          </div>
        )}
      </header>

      <div className="px-4 pt-4">
        {entry.provenance !== "authentic-cambridge-upload" && <p className="mb-3 text-xs text-muted-foreground">{PROVENANCE_LABEL[entry.provenance]} — not an authentic past paper.</p>}
        {error && <Notice tone="danger" title="Not submitted">{error}</Notice>}
        {kind === "reading" ? (
          <div className="lg:grid lg:grid-cols-2 lg:gap-5">
            <div className={cx(view === "text" ? "block" : "hidden", "lg:sticky lg:top-40 lg:block lg:max-h-[calc(100dvh-11rem)] lg:overflow-y-auto")}>{textPane}</div>
            <div className={cx(view === "questions" ? "block" : "hidden", "lg:block")}>{questionsPane}</div>
          </div>
        ) : (
          <>
            {textPane}
            <div className="mt-4">{questionsPane}</div>
          </>
        )}
        <div className="mt-2 flex gap-2">
          {part > 0 && <Button variant="secondary" onClick={() => { patch({ position: part - 1 }); window.scrollTo(0, 0); }}>Previous</Button>}
          {part < parts.length - 1 ? <Button block variant="secondary" onClick={() => { patch({ position: part + 1 }); setView(kind === "reading" ? "text" : "questions"); window.scrollTo(0, 0); }}>Next {kind === "reading" ? "passage" : "part"}</Button> : <Button block onClick={() => setConfirm(true)}>Submit paper</Button>}
        </div>
      </div>

      <Sheet open={nav} onClose={() => setNav(false)} title="Questions">
        <div className="mb-3 flex gap-3 text-xs text-muted-foreground">
          <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-primary align-middle" />Answered</span>
          <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-[#444] align-middle" />Unanswered</span>
          <span><Flag size={11} className="mr-1 inline text-primary" fill="currentColor" />Flagged</span>
        </div>
        <div className="grid grid-cols-8 gap-1.5">
          {questions.map(({ n, q }) => {
            const has = (attempt.answers[q.id] ?? "").trim();
            return (
              <button key={q.id} type="button" onClick={() => jump(n)} aria-label={`Question ${n}${has ? ", answered" : ", unanswered"}${attempt.flags[q.id] ? ", flagged" : ""}`} className={cx("relative h-10 rounded-[8px] border text-sm font-semibold tabular-nums", has ? "border-primary bg-primary text-black" : "border-[#333] text-muted-foreground")}>
                {n}
                {attempt.flags[q.id] && <Flag size={9} className={cx("absolute right-0.5 top-0.5", has ? "text-black" : "text-primary")} fill="currentColor" />}
              </button>
            );
          })}
        </div>
        <Button block className="mt-4" onClick={() => { setNav(false); setConfirm(true); }}>Submit paper</Button>
      </Sheet>

      <Sheet open={notesOpen} onClose={() => setNotesOpen(false)} title={`Notes · ${kind === "reading" ? "Passage" : "Part"} ${part + 1}`}>
        <Textarea rows={8} placeholder="Private notes for this part. Saved with the attempt." value={attempt.notes[String(part)] ?? ""} onChange={(e) => patch({ notes: { ...attempt.notes, [String(part)]: e.target.value } })} />
      </Sheet>

      <Sheet open={confirm} onClose={() => setConfirm(false)} title="Submit paper?">
        <div className="space-y-3 text-sm">
          <div className="flex flex-wrap gap-2">
            <Chip tone="accent">{answered} answered</Chip>
            {questions.length - answered > 0 && <Chip tone="warning">{questions.length - answered} unanswered</Chip>}
            {Object.values(attempt.flags).filter(Boolean).length > 0 && <Chip>{Object.values(attempt.flags).filter(Boolean).length} flagged</Chip>}
          </div>
          <p className="text-muted-foreground">Answers cannot be changed after submission. There is no penalty for a wrong answer, so do not leave gaps.</p>
          <Button block disabled={submitting} onClick={() => void submit(false).then(() => setConfirm(false))}>{submitting ? "Marking…" : "Submit and mark"}</Button>
          <Button block variant="secondary" onClick={() => setConfirm(false)}>Keep working</Button>
        </div>
      </Sheet>
    </div>
  );
}

/** Wraps previously highlighted strings in <mark>. */
function mark(text: string, highlights: string[]) {
  if (highlights.length === 0) return text;
  const esc = highlights.filter(Boolean).sort((a, b) => b.length - a.length).map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (esc.length === 0) return text;
  const re = new RegExp(`(${esc.join("|")})`, "g");
  return text.split(re).map((piece, i) => (highlights.includes(piece) ? <mark key={i} className="hl">{piece}</mark> : piece));
}
