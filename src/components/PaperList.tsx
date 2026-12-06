"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Chip, LinkButton, Notice, PageHeader, Sheet } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { allTests, paperMinutes, PROVENANCE_LABEL, startAttempt, type TestEntry } from "@/lib/ielts/tests";

/** Reading / Listening paper list with practice and exam modes. */
export function PaperList({ kind }: { kind: "listening" | "reading" }) {
  const router = useRouter();
  const { prefs } = useApp();
  const tests = allTests(store.useRows("mock_tests")).filter((t) => (kind === "reading" ? t.test.reading : t.test.listening));
  const attempts = store.useRows("test_attempts").filter((a) => a.kind === kind);
  const [pick, setPick] = useState<TestEntry | null>(null);
  const fmt = prefs?.listening_format ?? "computer";
  const begin = (mode: "exam" | "practice") => {
    if (!pick) return;
    const a = startAttempt(pick, kind, mode, { listeningFormat: fmt });
    router.push(`/ielts/exam?attempt=${a.id}`);
  };
  return (
    <div>
      <PageHeader back="/ielts" title={kind === "reading" ? "Reading" : "Listening"} kicker="Academic · 40 questions" />
      <Notice>
        {kind === "reading" ? "Three passages, 40 questions, 60 minutes with no extra transfer time." : `Four parts, 40 questions, about 30 minutes${fmt === "computer" ? " plus 2 minutes to check answers (computer-delivered)" : " plus transfer time (paper-based setting)"}. Change the format in Profile → Settings.`}
      </Notice>
      <div className="mt-4 space-y-2.5">
        {tests.map((t) => {
          const mine = attempts.filter((a) => a.test_id === t.id);
          const active = mine.find((a) => a.status === "active");
          const last = mine.filter((a) => a.status === "submitted").sort((a, b) => (b.submitted_at ?? "").localeCompare(a.submitted_at ?? ""))[0];
          return (
            <Card key={t.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-[15px] font-semibold">{t.title}</h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">{PROVENANCE_LABEL[t.provenance]}</p>
                </div>
                {last ? <Chip tone="accent">{last.raw_score}/{last.total}{last.band !== null ? ` · ${last.band.toFixed(1)}` : ""}</Chip> : <Chip>Unseen</Chip>}
              </div>
              {t.status === "awaiting-verification" && <p className="mt-2 text-xs text-warning">Awaiting verification — check the answer key in Materials before using this for a scored test.</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                {active ? <LinkButton size="sm" href={`/ielts/exam?attempt=${active.id}`}>Resume attempt</LinkButton> : <Button size="sm" onClick={() => setPick(t)}>Start</Button>}
                {last && <LinkButton size="sm" variant="secondary" href={`/ielts/results?attempt=${last.id}`}>Last result</LinkButton>}
              </div>
            </Card>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">To add authentic Cambridge papers you own, import them in Profile → Materials. Unseen papers are best kept for the weekly mock.</p>

      <Sheet open={pick !== null} onClose={() => setPick(null)} title={pick?.title ?? ""}>
        <div className="space-y-3">
          {attempts.some((a) => a.test_id === pick?.id && a.status === "submitted") && <Notice tone="warning">You have already sat this paper. A repeat is marked as familiar and excluded from the readiness estimate.</Notice>}
          <Button block variant="glow" onClick={() => begin("exam")}>EXAM MODE · {paperMinutes(kind, fmt)} MIN</Button>
          <p className="text-xs text-muted-foreground">{kind === "listening" ? "Recording plays once, no pausing, transcript hidden. " : ""}Timed, answers hidden until submission, submits automatically at the deadline.</p>
          <Button block variant="secondary" onClick={() => begin("practice")}>Practice mode · untimed</Button>
          <p className="text-xs text-muted-foreground">{kind === "listening" ? "Pause and replay freely; transcript available after you submit. " : ""}Not counted towards readiness.</p>
        </div>
      </Sheet>
    </div>
  );
}
