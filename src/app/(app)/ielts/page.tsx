"use client";
import Link from "next/link";
import { useState } from "react";
import { BookOpenText, Check, ChevronRight, Headphones, Languages, Mic, NotebookPen, PenLine, SpellCheck, Timer } from "lucide-react";
import { Card, Chip, Label, LinkButton, SectionTitle, Stat, cx } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { useReadiness, useToday } from "@/lib/hooks";
import { diffDays, formatDate } from "@/lib/dates";
import { ieltsDay, lessonDate } from "@/lib/plan";
import { WEEK_TITLES, lessons } from "@/lib/ielts/content";
import { useRecommendations } from "@/lib/ielts/useAdaptive";

const MODULES = [
  { href: "/ielts/reading", label: "Reading", icon: BookOpenText },
  { href: "/ielts/listening", label: "Listening", icon: Headphones },
  { href: "/ielts/writing", label: "Writing", icon: PenLine },
  { href: "/ielts/speaking", label: "Speaking", icon: Mic },
  { href: "/ielts/vocabulary", label: "Vocabulary", icon: Languages },
  { href: "/ielts/grammar", label: "Grammar", icon: SpellCheck },
  { href: "/ielts/mock", label: "Mock tests", icon: Timer },
  { href: "/ielts/notebook", label: "Mistakes", icon: NotebookPen },
];

export default function Ielts() {
  const { ieltsGoal } = useApp();
  const today = useToday();
  const attempts = store.useRows("lesson_attempts");
  const ready = useReadiness();
  const recs = useRecommendations();
  const day = ieltsDay(today, ieltsGoal);
  const todayLesson = day.kind === "lesson" ? lessons[day.index] : null;
  const curWeek = day.kind === "lesson" ? day.week : day.kind === "revision" ? 8 : 1;
  const [openWeek, setOpenWeek] = useState(curWeek);
  const status = (id: string) => attempts.find((a) => a.lesson_id === id)?.status;
  const completed = lessons.filter((l) => status(l.id) === "completed").length;
  const todayDone = todayLesson ? status(todayLesson.id) === "completed" : false;

  return (
    <div>
      <Label className="!text-primary">{day.kind === "lesson" ? `Week ${day.week} · ${WEEK_TITLES[day.week - 1]}` : day.kind === "revision" ? `Revision day ${day.n}` : "IELTS Academic"}</Label>
      <h1 className="display mt-1 text-[3.25rem]">Learn.</h1>

      <Card className="mt-5 grid grid-cols-3 gap-3">
        <Stat label="Estimate" value={ready.overall !== null ? ready.overall.toFixed(1) : "—"} sub={ready.overall !== null ? ready.confidence : "Insufficient data"} />
        <Stat muted label="Target" value={ieltsGoal ? ieltsGoal.target.toFixed(1) : "—"} sub={ieltsGoal ? `official ${ieltsGoal.baseline.toFixed(1)}` : undefined} />
        <Stat muted label="Days left" value={ieltsGoal ? Math.max(0, diffDays(ieltsGoal.target_date, today)) : "—"} sub={`${completed}/${lessons.length} lessons`} />
      </Card>

      {todayLesson && (
        <Card className="mt-3 border-primary/40">
          <Label>Today · Day {day.kind === "lesson" ? day.day : ""} · {todayLesson.skill} · ~{todayLesson.minutes} min</Label>
          <h2 className="heading mt-1.5 text-[1.75rem] leading-[1.05]">{todayLesson.title}</h2>
          <p className="mt-2 text-sm text-[#cfcfcf]">{todayLesson.objective}</p>
          <div className="mt-4">
            {todayDone ? <LinkButton href={`/ielts/lesson?id=${todayLesson.id}`} variant="secondary" block>Completed · review lesson</LinkButton> : <LinkButton href={`/ielts/lesson?id=${todayLesson.id}`} variant="glow" block>{status(todayLesson.id) ? "CONTINUE TODAY'S LESSON" : "START TODAY'S LESSON"}</LinkButton>}
          </div>
        </Card>
      )}

      <SectionTitle>Recommended next</SectionTitle>
      {recs.length === 0 ? (
        <Card><p className="text-sm text-muted-foreground">Nothing is outstanding. Recommendations appear from your recorded answers, due revisions and missing assessments.</p></Card>
      ) : (
        <div className="space-y-2">
          {recs.map((r, i) => (
            <Link key={r.id} href={r.href} className="flex items-start gap-3 rounded-[14px] border border-border bg-card p-3.5">
              <span className="heading mt-0.5 w-6 text-xl text-primary">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold">{r.title}</span>
                <span className="mt-0.5 block text-sm text-[#bdbdbd]">{r.why}</span>
                <span className="mt-1.5 flex gap-1.5"><Chip>{r.rule}</Chip><Chip>{r.minutes} min</Chip></span>
              </span>
              <ChevronRight size={18} className="mt-1 shrink-0 text-muted-foreground" />
            </Link>
          ))}
          <p className="text-xs text-muted-foreground">Selected by fixed rules from your recorded results — not by AI. Rules are listed in Profile → Research.</p>
        </div>
      )}

      <SectionTitle>Modules</SectionTitle>
      <div className="grid grid-cols-4 gap-2">
        {MODULES.map((m) => (
          <Link key={m.href} href={m.href} className="flex h-[76px] flex-col items-center justify-center gap-1.5 rounded-[12px] border border-border bg-card text-xs font-medium active:bg-[#151515]">
            <m.icon size={20} className="text-primary" />
            {m.label}
          </Link>
        ))}
      </div>

      <SectionTitle>Eight-week programme</SectionTitle>
      <div className="space-y-2">
        {WEEK_TITLES.map((title, w) => {
          const list = lessons.filter((l) => l.week === w + 1);
          const done = list.filter((l) => status(l.id) === "completed").length;
          const open = openWeek === w + 1;
          return (
            <div key={title} className={cx("rounded-[14px] border bg-card", curWeek === w + 1 ? "border-primary/40" : "border-border")}>
              <button type="button" aria-expanded={open} onClick={() => setOpenWeek(open ? 0 : w + 1)} className="flex min-h-16 w-full items-center justify-between gap-3 px-4 text-left">
                <span>
                  <span className="label block text-muted-foreground">Week {w + 1}</span>
                  <span className="heading text-xl">{title}</span>
                </span>
                <span className="text-sm tabular-nums text-muted-foreground">{done}/{list.length}</span>
              </button>
              {open && (
                <ul className="border-t border-border px-4">
                  {list.map((l) => {
                    const st = status(l.id);
                    const idx = lessons.indexOf(l);
                    const isToday = todayLesson?.id === l.id;
                    return (
                      <li key={l.id} className="border-b border-border last:border-b-0">
                        <Link href={`/ielts/lesson?id=${l.id}`} className="flex min-h-14 items-center gap-3 py-2.5">
                          <span className={cx("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold", st === "completed" ? "border-primary bg-primary text-black" : isToday ? "border-primary text-primary" : "border-[#333] text-muted-foreground")}>{st === "completed" ? <Check size={13} strokeWidth={3.5} /> : l.day}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[15px] font-medium">{l.title}</span>
                            <span className="text-xs text-muted-foreground">{ieltsGoal ? formatDate(lessonDate(idx, ieltsGoal)) : ""} · {l.skill} · {l.minutes} min{st === "in-progress" ? " · in progress" : ""}</span>
                          </span>
                          {isToday && <Chip tone="accent">Today</Chip>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">After day 56 the remaining days of your window are revision days driven by the recommendations above.</p>
    </div>
  );
}
