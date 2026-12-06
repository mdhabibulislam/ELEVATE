"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, Chip, Empty, Label, LinkButton, Notice, PageHeader, SectionTitle, Segmented, Stat, cx } from "@/components/ui";
import { Passage } from "@/components/ielts";
import * as store from "@/lib/store";
import { clock } from "@/lib/dates";
import { findTest, PROVENANCE_LABEL } from "@/lib/ielts/tests";

export default function Results() {
  const id = useSearchParams().get("attempt") ?? "";
  const attempt = store.useRow("test_attempts", id);
  const all = store.useRows("question_responses");
  const responses = useMemo(() => all.filter((r) => r.attempt_id === id).sort((a, b) => a.n - b.n), [all, id]);
  const [filter, setFilter] = useState<"wrong" | "all">("wrong");
  if (!attempt || attempt.status !== "submitted") return <Empty title="No result" action={<LinkButton href="/ielts" variant="secondary">Back to IELTS</LinkButton>}>This attempt has not been submitted.</Empty>;
  const entry = findTest(attempt.test_id);
  const byType = new Map<string, { c: number; t: number }>();
  responses.forEach((r) => { const x = byType.get(r.type) ?? { c: 0, t: 0 }; x.t++; if (r.correct) x.c++; byType.set(r.type, x); });
  const unanswered = responses.filter((r) => !r.response.trim()).length;
  const shown = filter === "wrong" ? responses.filter((r) => !r.correct) : responses;
  const duration = attempt.submitted_at ? Date.parse(attempt.submitted_at) - Date.parse(attempt.started_at) : 0;
  const sections = attempt.kind === "listening" ? (entry?.test.listening?.sections ?? []) : [];

  return (
    <div>
      <PageHeader back={attempt.mock_group ? "/ielts/mock" : `/ielts/${attempt.kind}`} title="Result" kicker={`${attempt.test_title} · ${attempt.kind}`} />
      <Card>
        <div className="grid grid-cols-3 gap-3">
          <Stat size="lg" label="Correct" value={attempt.raw_score ?? 0} sub={`of ${attempt.total}`} />
          <Stat size="lg" label="Band" value={attempt.band !== null ? attempt.band.toFixed(1) : "—"} sub={attempt.band !== null ? "approximate" : "not a 40-question paper"} />
          <Stat size="lg" muted label="Time" value={clock(duration)} sub={attempt.auto_submitted ? "auto-submitted at deadline" : attempt.mode} />
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <Chip>{PROVENANCE_LABEL[attempt.provenance] ?? attempt.provenance}</Chip>
          <Chip tone={attempt.mode === "exam" ? "accent" : "neutral"}>{attempt.mode === "exam" ? "Timed exam conditions" : "Practice mode"}</Chip>
          {attempt.familiar && <Chip tone="warning">Repeated paper</Chip>}
          {unanswered > 0 && <Chip tone="warning">{unanswered} unanswered</Chip>}
          {attempt.interruptions > 0 && <Chip>{attempt.interruptions} interruption{attempt.interruptions === 1 ? "" : "s"}</Chip>}
        </div>
        {attempt.band_method && <p className="mt-3 text-xs text-muted-foreground">{attempt.band_method}. Real conversion varies slightly between test versions.</p>}
        {(attempt.familiar || attempt.mode !== "exam") && <p className="mt-1 text-xs text-muted-foreground">This score is excluded from the readiness estimate because it is {attempt.familiar ? "a repeated paper" : "not timed"}.</p>}
      </Card>

      <SectionTitle>By question type</SectionTitle>
      <Card className="space-y-3">
        {[...byType.entries()].sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t).map(([type, v]) => (
          <div key={type}>
            <div className="mb-1 flex justify-between text-sm"><span className="capitalize">{type.replace(/-/g, " ")}</span><span className="tabular-nums text-muted-foreground">{v.c}/{v.t}</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#1c1c1c]"><div className={cx("h-full rounded-full", v.c / v.t >= 0.8 ? "bg-primary" : v.c / v.t >= 0.6 ? "bg-warning" : "bg-danger")} style={{ width: `${(v.c / v.t) * 100}%` }} /></div>
          </div>
        ))}
      </Card>

      <SectionTitle right={<Segmented label="Filter" className="w-44" value={filter} onChange={setFilter} options={[{ value: "wrong", label: "Mistakes" }, { value: "all", label: "All" }]} />}>Answers</SectionTitle>
      {shown.length === 0 ? (
        <Notice>No mistakes on this paper.</Notice>
      ) : (
        <ul className="divide-y divide-border rounded-[14px] border border-border bg-card px-4">
          {shown.map((r) => (
            <li key={r.id} className="py-3.5 text-sm leading-relaxed">
              <div className="flex items-start gap-2.5">
                <span className={cx("mt-0.5 inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded px-1 text-xs font-semibold tabular-nums", r.correct ? "bg-success/20 text-success" : "bg-danger/20 text-danger")}>{r.n}</span>
                <div className="min-w-0">
                  <div className={r.correct ? "text-success" : "text-danger"}>You: {r.response || "—"}</div>
                  {!r.correct && <div className="text-[#d6d6d6]">Answer: {r.correct_answer}</div>}
                  {r.explanation && <div className="mt-1 text-[#bdbdbd]">{r.explanation}</div>}
                  <Label className="mt-1.5">{r.type.replace(/-/g, " ")}</Label>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {sections.some((s) => s.script) && (
        <>
          <SectionTitle>Transcripts</SectionTitle>
          <div className="space-y-2">
            {sections.map((s) => s.script && (
              <details key={s.n} className="rounded-[14px] border border-border bg-card p-4">
                <summary className="cursor-pointer text-sm font-semibold">Part {s.n} · {s.title}</summary>
                <Passage text={s.script} className="mt-3" />
              </details>
            ))}
          </div>
        </>
      )}
      <div className="mt-6 flex gap-2">
        <LinkButton href="/ielts/notebook" variant="secondary" block>Mistake notebook</LinkButton>
        <LinkButton href="/progress?tab=ielts" variant="secondary" block>Readiness</LinkButton>
      </div>
    </div>
  );
}
