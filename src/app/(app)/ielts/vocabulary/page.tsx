"use client";
import { useMemo, useState } from "react";
import { Button, Card, Chip, Empty, Input, PageHeader, ProgressBar, Segmented, Stat, cx } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { completeTask } from "@/lib/actions";
import { useToday } from "@/lib/hooks";
import { diffDays } from "@/lib/dates";
import { INTERVALS, mastery, nextReview, type Recall } from "@/lib/ielts/srs";
import { vocabulary } from "@/content/ielts/vocabulary";
import type { VocabEntry } from "@/content/types";

const NEW_PER_DAY = 8;

export default function Vocabulary() {
  const { prefs, ieltsGoal } = useApp();
  const today = useToday();
  const reviews = store.useRows("vocabulary_reviews");
  const custom = store.useRows("vocabulary");
  const [tab, setTab] = useState<"review" | "library">("review");
  const [revealed, setRevealed] = useState(false);
  const [q, setQ] = useState("");
  const [sessionDone, setSessionDone] = useState(0);

  const all: VocabEntry[] = useMemo(() => [...vocabulary, ...custom.map((c) => ({ id: c.id, word: c.word, pos: c.pos, meaning: c.meaning, bn: c.bn, example: c.example, collocations: c.collocations, synonyms: c.synonyms, commonMistake: c.common_mistake, topic: c.topic || "custom", week: 0 }))], [custom]);
  const byVocab = useMemo(() => new Map(reviews.map((r) => [r.vocab_id, r])), [reviews]);
  const week = ieltsGoal ? Math.min(8, Math.max(1, Math.floor(diffDays(today, ieltsGoal.start_date) / 7) + 1)) : 8;
  const due = all.filter((v) => { const r = byVocab.get(v.id); return r && r.due_date <= today; });
  const introducedToday = reviews.filter((r) => r.created_at.slice(0, 10) === new Date().toISOString().slice(0, 10)).length;
  const fresh = all.filter((v) => !byVocab.has(v.id) && v.week <= week).slice(0, Math.max(0, NEW_PER_DAY - introducedToday));
  const queue = [...due, ...fresh];
  const card = queue[0];
  const counts = { new: 0, learning: 0, reviewing: 0, mastered: 0 };
  all.forEach((v) => counts[mastery(byVocab.get(v.id))]++);

  const answer = (result: Recall) => {
    const prev = byVocab.get(card.id) ?? null;
    const next = nextReview(prev, result, today);
    store.put("vocabulary_reviews", { id: store.naturalId("vocabulary_reviews", card.id), vocab_id: card.id, ...next, last_result: result, last_reviewed_at: store.nowIso() });
    setRevealed(false);
    setSessionDone((n) => n + 1);
    if (queue.length === 1) completeTask("vocab", today);
  };

  const filtered = useMemo(() => { const s = q.trim().toLowerCase(); return all.filter((v) => !s || v.word.toLowerCase().includes(s) || v.topic.toLowerCase().includes(s) || v.meaning.toLowerCase().includes(s)); }, [q, all]);

  return (
    <div>
      <PageHeader back="/ielts" title="Vocabulary" kicker={`${all.length} entries`} />
      <Card className="grid grid-cols-4 gap-2">
        <Stat size="sm" label="Due" value={due.length} />
        <Stat size="sm" muted label="Learning" value={counts.learning} />
        <Stat size="sm" muted label="Reviewing" value={counts.reviewing} />
        <Stat size="sm" muted label="Mastered" value={counts.mastered} />
      </Card>
      <Segmented className="mt-3" label="Vocabulary view" value={tab} onChange={setTab} options={[{ value: "review", label: `Review (${queue.length})` }, { value: "library", label: "Library" }]} />

      {tab === "review" && (
        !card ? (
          <div className="mt-4"><Empty title="Nothing due">{sessionDone > 0 ? `You reviewed ${sessionDone} item${sessionDone === 1 ? "" : "s"} this session. ` : ""}The next words appear when their revision date arrives. Up to {NEW_PER_DAY} new words are introduced per day.</Empty></div>
        ) : (
          <div className="mt-4">
            <ProgressBar value={(sessionDone / (sessionDone + queue.length)) * 100} label="Review session progress" />
            <Card className="mt-3 min-h-[320px]">
              <div className="flex items-center justify-between">
                <Chip tone={byVocab.has(card.id) ? "neutral" : "accent"}>{byVocab.has(card.id) ? `Review · interval ${INTERVALS[byVocab.get(card.id)!.stage]}d` : "New"}</Chip>
                <span className="text-xs text-muted-foreground">{card.topic}</span>
              </div>
              <div className="mt-6 text-center">
                <div className="text-[2rem] font-semibold leading-tight">{card.word}</div>
                <div className="mt-1 text-sm text-muted-foreground">{card.pos}</div>
              </div>
              {!revealed ? (
                <p className="mt-8 text-center text-sm text-muted-foreground">Say the meaning and one collocation to yourself, then reveal.</p>
              ) : (
                <div className="mt-6 space-y-3 text-[15px] leading-relaxed">
                  <p>{card.meaning}</p>
                  {prefs?.bengali_meanings && card.bn && <p className="text-muted-foreground">{card.bn}</p>}
                  <p className="italic text-[#cfcfcf]">{card.example}</p>
                  <p className="text-sm"><span className="text-muted-foreground">Collocations: </span>{card.collocations.join(" · ")}</p>
                  {card.synonyms.length > 0 && <p className="text-sm"><span className="text-muted-foreground">Synonyms: </span>{card.synonyms.join(", ")}</p>}
                  {card.commonMistake && <p className="rounded-[10px] border border-border bg-[#0b0b0b] p-3 text-sm"><span className="label mb-1 block text-warning">Common mistake</span>{card.commonMistake}</p>}
                </div>
              )}
            </Card>
            {!revealed ? (
              <Button block className="mt-3" onClick={() => setRevealed(true)}>Reveal</Button>
            ) : (
              <div className="mt-3 grid grid-cols-3 gap-2">
                <Button variant="secondary" onClick={() => answer("again")}>Forgot</Button>
                <Button onClick={() => answer("good")}>Recalled</Button>
                <Button variant="secondary" onClick={() => answer("easy")}>Easy</Button>
              </div>
            )}
            <p className="mt-2 text-center text-xs text-muted-foreground">Forgot → tomorrow · Recalled → next interval ({INTERVALS.join(", ")} days) · Easy → skips one interval</p>
          </div>
        )
      )}

      {tab === "library" && (
        <div className="mt-4">
          <Input type="search" aria-label="Search vocabulary" placeholder="Search word, meaning or topic" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="mt-3 divide-y divide-border rounded-[14px] border border-border bg-card px-4">
            {filtered.slice(0, 120).map((v) => {
              const r = byVocab.get(v.id);
              const m = mastery(r);
              return (
                <li key={v.id} className="py-3">
                  <details>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="min-w-0"><span className="font-semibold">{v.word}</span> <span className="text-xs text-muted-foreground">{v.pos}</span><span className="block truncate text-sm text-muted-foreground">{v.meaning}</span></span>
                      <span className={cx("shrink-0 text-xs font-semibold uppercase", m === "mastered" ? "text-primary" : "text-muted-foreground")}>{m}</span>
                    </summary>
                    <div className="mt-2 space-y-1.5 text-sm text-[#cfcfcf]">
                      {prefs?.bengali_meanings && v.bn && <p>{v.bn}</p>}
                      <p className="italic">{v.example}</p>
                      <p>Collocations: {v.collocations.join(" · ")}</p>
                      {v.synonyms.length > 0 && <p>Synonyms: {v.synonyms.join(", ")}</p>}
                      {v.commonMistake && <p className="text-muted-foreground">Mistake: {v.commonMistake}</p>}
                      <p className="text-xs text-muted-foreground">{r ? `Next revision ${r.due_date} · ${r.reviews} reviews · ${r.lapses} lapses` : v.week ? `Introduced in week ${v.week}` : "Imported"}</p>
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
          {filtered.length > 120 && <p className="mt-2 text-center text-xs text-muted-foreground">Showing 120 of {filtered.length}. Search to narrow the list.</p>}
        </div>
      )}
    </div>
  );
}
