"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Card, Chip, Empty, Label, LinkButton, Notice, PageHeader, Row, SectionTitle, Segmented, Textarea } from "@/components/ui";
import { Recorder, RecordingItem, RubricForm } from "@/components/ielts";
import * as store from "@/lib/store";
import { completeTask, recordSkillScore } from "@/lib/actions";
import { useNow, useToday } from "@/lib/hooks";
import { clock, localDate } from "@/lib/dates";
import { speakingSets } from "@/lib/ielts/content";
import { findTest } from "@/lib/ielts/tests";
import { SPEAKING_CRITERIA } from "@/lib/ielts/scoring";
import type { SpeakingSet } from "@/content/types";
import type { TestAttempt } from "@/lib/types";

export default function SpeakingPage() {
  const id = useSearchParams().get("attempt");
  return id ? <Session attemptId={id} /> : <List />;
}

function List() {
  const router = useRouter();
  const attempts = store.useRows("test_attempts").filter((a) => a.kind === "speaking" && !a.mock_group);
  const scores = store.useRows("skill_scores");
  const start = (set: SpeakingSet) => {
    const previous = attempts.some((a) => a.test_id === set.id);
    const a = store.put("test_attempts", { test_id: set.id, test_title: set.topic, provenance: "original-ielts-style", kind: "speaking", mock_group: null, mode: "practice", familiar: previous, status: "active", started_at: store.nowIso(), deadline_at: null, submitted_at: null, auto_submitted: false, interruptions: 0, answers: {}, flags: {}, notes: {}, highlights: {}, position: 0, raw_score: null, total: null, band: null, band_method: null });
    router.push(`/ielts/speaking?attempt=${a.id}`);
  };
  return (
    <div>
      <PageHeader back="/ielts" title="Speaking" kicker="Three parts · 11–14 minutes" />
      <Notice>Record each part, listen back, then rate yourself on the four public criteria or enter a teacher&apos;s marks. Nothing is scored automatically and no audio leaves your own storage.</Notice>
      <Card className="mt-4 !py-1">
        {speakingSets.map((s) => {
          const n = attempts.filter((a) => a.test_id === s.id).length;
          return <Row key={s.id} onClick={() => start(s)} title={s.topic} sub={s.part2.cueCard} right={n > 0 ? <Chip tone="accent">{n}×</Chip> : <Chip>New</Chip>} />;
        })}
      </Card>
      {attempts.length > 0 && (
        <>
          <SectionTitle>Your sessions</SectionTitle>
          <Card className="!py-1">
            {[...attempts].sort((a, b) => b.started_at.localeCompare(a.started_at)).slice(0, 15).map((a) => {
              const sc = scores.find((s) => s.attempt_id === a.id);
              return <Row key={a.id} href={`/ielts/speaking?attempt=${a.id}`} title={a.test_title} sub={a.started_at.slice(0, 10)} right={sc ? <Chip tone="accent">{sc.assessor === "teacher" ? "Teacher" : "Self"} {sc.band.toFixed(1)}</Chip> : <Chip tone="warning">Unassessed</Chip>} />;
            })}
          </Card>
        </>
      )}
    </div>
  );
}

function resolveSet(attempt: TestAttempt): SpeakingSet | undefined {
  return speakingSets.find((s) => s.id === attempt.test_id) ?? findTest(attempt.test_id)?.test.speaking;
}

function Session({ attemptId }: { attemptId: string }) {
  const attempt = store.useRow("test_attempts", attemptId);
  const recordings = store.useRows("speaking_recordings");
  const today = useToday();
  const now = useNow(500);
  const [part, setPart] = useState<"1" | "2" | "3">("1");
  if (!attempt) return <Empty title="Not found" action={<LinkButton href="/ielts/speaking" variant="secondary">Speaking</LinkButton>}>This speaking session does not exist on this device.</Empty>;
  const set = resolveSet(attempt);
  if (!set) return <Empty title="Prompts unavailable">The speaking prompts for this test are not on this device.</Empty>;
  const mine = recordings.filter((r) => r.attempt_id === attemptId);
  const forPart = (p: number) => mine.filter((r) => r.part === p).sort((a, b) => b.recorded_at.localeCompare(a.recorded_at));
  const earlier = recordings.filter((r) => r.set_id === set.id && r.attempt_id !== attemptId && String(r.part) === part).sort((a, b) => b.recorded_at.localeCompare(a.recorded_at)).slice(0, 2);
  const patch = (c: Partial<TestAttempt>) => store.patch("test_attempts", attemptId, c);
  const allParts = [1, 2, 3].every((p) => forPart(p).length > 0);
  // Part 2 preparation: a stored one-minute deadline
  const prepDeadline = attempt.answers.prepDeadline ? Date.parse(attempt.answers.prepDeadline) : null;
  const prepLeft = prepDeadline ? prepDeadline - now : null;

  const saved = (p: 1 | 2 | 3, prompt: string) => (path: string, mime: string, seconds: number) => {
    store.put("speaking_recordings", { set_id: set.id, part: p, prompt, attempt_id: attemptId, storage_path: path, mime, duration_sec: seconds, recorded_at: store.nowIso() });
    completeTask("productive", today);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader back={attempt.mock_group ? "/ielts/mock" : "/ielts/speaking"} title="Speaking" kicker={set.topic} />
      <Segmented label="Part" value={part} onChange={setPart} options={[{ value: "1", label: "Part 1" }, { value: "2", label: "Part 2" }, { value: "3", label: "Part 3" }]} />

      {part === "1" && (
        <Card className="mt-4">
          <Label>Part 1 · familiar topics · 4–5 minutes</Label>
          <ol className="prose-lesson mt-3 list-decimal space-y-2 pl-5 text-[15px]">{set.part1.map((q) => <li key={q}>{q}</li>)}</ol>
          <p className="mt-3 text-xs text-muted-foreground">Answer each question aloud in two to four sentences. Record the whole part as one take.</p>
          <div className="mt-4"><Recorder maxSeconds={330} onSaved={saved(1, set.part1.join(" | "))} /></div>
        </Card>
      )}

      {part === "2" && (
        <Card className="mt-4">
          <Label>Part 2 · long turn · 1 minute to prepare, up to 2 minutes to speak</Label>
          <p className="mt-3 text-[17px] font-semibold leading-snug">{set.part2.cueCard}</p>
          <p className="mt-2 text-sm text-muted-foreground">You should say:</p>
          <ul className="prose-lesson mt-1 list-disc space-y-1 pl-5 text-[15px]">{set.part2.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          <div className="mt-4 rounded-[10px] border border-border bg-[#0b0b0b] p-3.5">
            {prepLeft === null ? (
              <Button size="sm" variant="secondary" onClick={() => patch({ answers: { ...attempt.answers, prepDeadline: new Date(Date.now() + 60000).toISOString() } })}>Start 1-minute preparation</Button>
            ) : prepLeft > 0 ? (
              <div className="flex items-center justify-between"><Label>Preparation</Label><span className="stat text-4xl" role="timer">{clock(prepLeft)}</span></div>
            ) : (
              <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-primary">Preparation over — start speaking.</span><button type="button" className="h-9 text-xs text-muted-foreground underline" onClick={() => patch({ answers: { ...attempt.answers, prepDeadline: "" } })}>Reset</button></div>
            )}
            <Textarea className="mt-3" rows={3} placeholder="Preparation notes (keywords only)" value={attempt.notes.part2 ?? ""} onChange={(e) => patch({ notes: { ...attempt.notes, part2: e.target.value } })} />
          </div>
          <div className="mt-4"><Recorder maxSeconds={120} onSaved={saved(2, set.part2.cueCard)} /></div>
        </Card>
      )}

      {part === "3" && (
        <Card className="mt-4">
          <Label>Part 3 · discussion · 4–5 minutes</Label>
          <ol className="prose-lesson mt-3 list-decimal space-y-2 pl-5 text-[15px]">{set.part3.map((q) => <li key={q}>{q}</li>)}</ol>
          <p className="mt-3 text-xs text-muted-foreground">Give an opinion, a reason, and an example or a contrast for each question.</p>
          <div className="mt-4"><Recorder maxSeconds={330} onSaved={saved(3, set.part3.join(" | "))} /></div>
        </Card>
      )}

      {forPart(Number(part)).length > 0 && (
        <div className="mt-3 space-y-2">
          {forPart(Number(part)).map((r, i) => <RecordingItem key={r.id} id={r.id} label={i === 0 ? "Latest take" : `Take ${forPart(Number(part)).length - i}`} />)}
        </div>
      )}
      {earlier.length > 0 && (
        <>
          <SectionTitle>Compare with an earlier session</SectionTitle>
          <div className="space-y-2">{earlier.map((r) => <RecordingItem key={r.id} id={r.id} label="Earlier session" />)}</div>
        </>
      )}

      <SectionTitle>Assessment</SectionTitle>
      <Card>
        {mine.length === 0 ? (
          <p className="text-sm text-muted-foreground">Record at least one part before assessing.</p>
        ) : (
          <>
            {!allParts && <p className="mb-3 text-xs text-warning">Only {new Set(mine.map((m) => m.part)).size} of 3 parts recorded. A partial session is saved as untimed practice and is not used for the readiness estimate.</p>}
            <RubricForm
              subjectType="speaking"
              subjectId={attemptId}
              criteria={SPEAKING_CRITERIA}
              onSaved={(band, assessor) => {
                const at = store.nowIso();
                patch({ status: "submitted", submitted_at: attempt.submitted_at ?? at });
                const teacher = assessor === "teacher" || store.all("rubric_assessments").some((a) => a.subject_id === attemptId && a.assessor === "teacher");
                const best = store.all("rubric_assessments").filter((a) => a.subject_id === attemptId).sort((x, y) => y.assessed_at.localeCompare(x.assessed_at));
                const use = best.find((a) => a.assessor === "teacher") ?? best[0];
                recordSkillScore({ skill: "speaking", band: use?.band ?? band, raw: null, total: null, date: localDate(new Date(attempt.started_at)), source: attempt.mock_group ? "mock" : "practice", attempt_id: attemptId, mock_group: attempt.mock_group, assessor: teacher ? "teacher" : "self", timed: allParts, familiar: attempt.familiar, method: "Four speaking criteria, manually assessed" }, `attempt|${attemptId}`);
              }}
            />
          </>
        )}
      </Card>
    </div>
  );
}
