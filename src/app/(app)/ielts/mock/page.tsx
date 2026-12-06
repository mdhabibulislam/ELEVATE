"use client";
import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Chip, Label, LinkButton, Notice, PageHeader, SectionTitle, cx } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { completeTask } from "@/lib/actions";
import { useToday } from "@/lib/hooks";
import { addDays, diffDays, formatDate } from "@/lib/dates";
import { MOCK_BOOK_BY_WEEK, WEEK_TITLES } from "@/lib/ielts/content";
import { overallBand } from "@/lib/ielts/scoring";
import { allTests, pickMockTest, PROVENANCE_LABEL, startAttempt } from "@/lib/ielts/tests";
import { cambridgeEditions } from "@/content/ielts/cambridge";
import type { TestAttempt } from "@/lib/types";

const PAPERS = ["listening", "reading", "writing", "speaking"] as const;
type Paper = (typeof PAPERS)[number];

export default function MockPage() {
  const router = useRouter();
  const { ieltsGoal, prefs } = useApp();
  const today = useToday();
  const rows = store.useRows("mock_tests");
  const attempts = store.useRows("test_attempts");
  const scores = store.useRows("skill_scores");
  const tests = useMemo(() => allTests(rows), [rows]);
  const week = ieltsGoal ? Math.min(8, Math.max(1, Math.floor(diffDays(today, ieltsGoal.start_date) / 7) + 1)) : 1;

  const groups = useMemo(() => {
    const m = new Map<string, TestAttempt[]>();
    attempts.filter((a) => a.mock_group).forEach((a) => m.set(a.mock_group!, [...(m.get(a.mock_group!) ?? []), a]));
    return [...m.entries()].map(([id, list]) => ({ id, week: Number(id.split(":")[0].slice(1)), list, started: list.map((a) => a.started_at).sort()[0] })).sort((a, b) => b.started.localeCompare(a.started));
  }, [attempts]);
  const current = groups.find((g) => g.week === week);
  const currentDone = Boolean(current && PAPERS.every((p) => current.list.some((a) => a.kind === p && (a.status === "submitted" || p === "speaking"))));
  useEffect(() => {
    if (currentDone) completeTask("mock", today);
  }, [currentDone, today]);
  const suggestion = pickMockTest(tests, attempts, MOCK_BOOK_BY_WEEK[week - 1]);

  const bandFor = (groupId: string, p: Paper) => scores.find((s) => s.mock_group === groupId && s.skill === p);
  const open = (a: TestAttempt) => router.push(a.kind === "writing" ? `/ielts/writing?attempt=${a.id}` : a.kind === "speaking" ? `/ielts/speaking?attempt=${a.id}` : a.status === "submitted" ? `/ielts/results?attempt=${a.id}` : `/ielts/exam?attempt=${a.id}`);

  const startPaper = (groupId: string, testId: string, p: Paper) => {
    const entry = tests.find((t) => t.id === testId);
    if (!entry) return;
    const a = startAttempt(entry, p, "exam", { mockGroup: groupId, listeningFormat: prefs?.listening_format ?? "computer" });
    if (p === "speaking") store.patch("test_attempts", a.id, { deadline_at: null });
    open(a);
  };

  const renderGroup = (g: (typeof groups)[number]) => {
    const testId = g.list[0].test_id;
    const bands = Object.fromEntries(PAPERS.map((p) => [p, bandFor(g.id, p)?.band ?? null])) as Record<Paper, number | null>;
    const overall = overallBand(bands);
    const nextPaper = PAPERS.find((p) => !g.list.some((a) => a.kind === p));
    return (
      <Card key={g.id} className={cx(g.week === week && "border-primary/40")}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Label>Week {g.week} mock · {g.started.slice(0, 10)}</Label>
            <div className="mt-1 text-[15px] font-semibold">{g.list[0].test_title}</div>
            <div className="text-xs text-muted-foreground">{PROVENANCE_LABEL[g.list[0].provenance]}{g.list.some((a) => a.familiar) ? " · repeated paper" : ""}</div>
          </div>
          <div className="text-right">
            <Label>Overall</Label>
            {overall !== null ? <div className="stat mt-1 text-4xl">{overall.toFixed(1)}</div> : <div className="heading mt-1 max-w-[9rem] text-sm text-muted-foreground">Insufficient assessment data</div>}
          </div>
        </div>
        <ul className="mt-3 divide-y divide-border border-t border-border">
          {PAPERS.map((p) => {
            const a = g.list.find((x) => x.kind === p);
            const sc = bandFor(g.id, p);
            const objective = p === "listening" || p === "reading";
            return (
              <li key={p} className="flex min-h-14 items-center justify-between gap-3 py-2">
                <div>
                  <div className="text-[15px] font-medium capitalize">{p}</div>
                  <div className="text-xs text-muted-foreground">
                    {!a ? "Not started" : a.status === "active" ? "In progress" : objective ? `${a.raw_score}/${a.total}${a.auto_submitted ? " · auto-submitted" : ""}` : sc ? `${sc.assessor === "teacher" ? "Teacher-assessed" : "Self-assessed"}` : "Submitted · unassessed"}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {sc && <span className="stat text-2xl">{sc.band.toFixed(1)}</span>}
                  {a ? <Button size="sm" variant="secondary" onClick={() => open(a)}>{a.status === "active" && p !== "speaking" ? "Resume" : objective ? "Review" : sc ? "Open" : "Assess"}</Button> : p === nextPaper ? <Button size="sm" onClick={() => startPaper(g.id, testId, p)}>Start</Button> : null}
                </div>
              </li>
            );
          })}
        </ul>
        {overall !== null && <p className="mt-2 text-xs text-muted-foreground">Mean of four papers with official rounding. Listening and Reading bands use an approximate conversion{PAPERS.some((p) => bandFor(g.id, p)?.assessor === "self") ? "; Writing/Speaking include self-assessment" : ""}.</p>}
      </Card>
    );
  };

  return (
    <div>
      <PageHeader back="/ielts" title="Mock tests" kicker={`Week ${week} · ${WEEK_TITLES[week - 1]}`} />
      {current ? (
        renderGroup(current)
      ) : (
        <Card className="border-primary/40">
          <Label>This week&apos;s mock</Label>
          {suggestion ? (
            <>
              <div className="mt-1 heading text-2xl">{suggestion.entry.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{PROVENANCE_LABEL[suggestion.entry.provenance]}. Suggested source for week {week}: Cambridge IELTS {MOCK_BOOK_BY_WEEK[week - 1]}{suggestion.entry.book === MOCK_BOOK_BY_WEEK[week - 1] ? "" : " (not uploaded — using the next unseen paper)"}.</p>
              {!suggestion.unseen && <Notice tone="warning">Every available paper has been attempted. A repeat will be marked familiar and excluded from readiness. Import a new paper in Profile → Materials.</Notice>}
              <p className="mt-3 text-sm text-[#cfcfcf]">Listening → Reading → Writing → Speaking. Allow about three hours. Each paper has its own stored deadline and submits automatically.</p>
              <Button block variant="glow" className="mt-4" onClick={() => startPaper(`w${week}:${store.uid()}`, suggestion.entry.id, "listening")}>START WEEKLY MOCK TEST</Button>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">No complete test is available. Import one in Profile → Materials.</p>
          )}
        </Card>
      )}

      <SectionTitle>Eight-week schedule</SectionTitle>
      <Card className="!p-0">
        <ul className="divide-y divide-border">
          {MOCK_BOOK_BY_WEEK.map((book, i) => {
            const g = groups.find((x) => x.week === i + 1);
            const date = ieltsGoal ? addDays(ieltsGoal.start_date, i * 7 + 6) : null;
            const have = tests.some((t) => t.book === book);
            const bands = g ? (Object.fromEntries(PAPERS.map((p) => [p, bandFor(g.id, p)?.band ?? null])) as Record<Paper, number | null>) : null;
            const o = bands ? overallBand(bands) : null;
            return (
              <li key={book} className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <div className="text-[15px] font-medium">Week {i + 1}{date ? ` · ${formatDate(date)}` : ""}</div>
                  <div className="text-xs text-muted-foreground">Cambridge IELTS {book} · {have ? "uploaded" : "awaiting upload"}</div>
                </div>
                {o !== null ? <span className="stat text-2xl">{o.toFixed(1)}</span> : g ? <Chip tone="warning">Incomplete</Chip> : i + 1 === week ? <Chip tone="accent">This week</Chip> : i + 1 < week ? <Chip>Missed</Chip> : <Chip>Upcoming</Chip>}
              </li>
            );
          })}
        </ul>
      </Card>

      {groups.filter((g) => g !== current).length > 0 && (
        <>
          <SectionTitle>Previous mocks</SectionTitle>
          <div className="space-y-3">{groups.filter((g) => g !== current).map(renderGroup)}</div>
        </>
      )}

      <SectionTitle right={<LinkButton href="/profile/materials" size="sm" variant="secondary">Import</LinkButton>}>Cambridge library</SectionTitle>
      <p className="mb-3 text-sm text-muted-foreground">Ten editions, four tests each. Nothing from these books is bundled: a test appears here only after you import material you own.</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {cambridgeEditions.map((e) => {
          const mine = tests.filter((t) => t.book === e.book);
          return (
            <div key={e.book} className="rounded-[12px] border border-border bg-card p-3">
              <div className="heading text-2xl">IELTS {e.book}</div>
              <div className="text-xs text-muted-foreground">{e.year}{e.verified ? "" : " · unverified"}</div>
              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4].map((n) => {
                  const t = mine.find((x) => x.testNumber === n);
                  const sat = t && attempts.some((a) => a.test_id === t.id && a.status === "submitted");
                  return <span key={n} title={t ? (sat ? "Attempted" : t.status === "verified" ? "Uploaded, unseen" : "Awaiting verification") : "Awaiting upload"} className={cx("flex h-7 flex-1 items-center justify-center rounded text-xs font-semibold", sat ? "bg-primary text-black" : t ? "border border-primary text-primary" : "border border-[#2a2a2a] text-[#555]")}>{n}</span>;
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground"><span>Outlined grey: awaiting upload</span><span className="text-primary">Outlined orange: uploaded, unseen</span><span>Filled: attempted</span></div>
    </div>
  );
}
