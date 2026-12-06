"use client";
import { useState } from "react";
import { Button, Card, Chip, Input, PageHeader, Row } from "@/components/ui";
import { useApp, DEFAULT_SCHEDULE } from "@/lib/app";
import { useToday } from "@/lib/hooks";
import { addDays, formatDate, formatTime12 } from "@/lib/dates";
import { buildDay, mergeTimeline } from "@/lib/plan";
import * as store from "@/lib/store";
export default function Calendar() {
  const today = useToday();
  const [selected, setSelected] = useState<string | null>(null);
  const date = selected ?? today;
  const { prefs, weightGoal, ieltsGoal } = useApp();
  const rows = store.useRows("daily_tasks");
  const tasks = mergeTimeline(buildDay(date, prefs?.schedule ?? DEFAULT_SCHEDULE, weightGoal, ieltsGoal), rows, date);
  return <div><PageHeader title="Calendar" back="/today" kicker={formatDate(date)} />
    <div className="mb-4 flex items-center gap-2"><Button variant="secondary" onClick={() => setSelected(addDays(date, -1))}>Prev</Button><Input aria-label="Calendar date" type="date" value={date} onChange={e => setSelected(e.target.value || null)} /><Button variant="secondary" onClick={() => setSelected(addDays(date, 1))}>Next</Button></div>
    <Button variant="ghost" onClick={() => setSelected(null)}>Go to today</Button>
    <Card className="mt-3 !py-1">{tasks.length ? tasks.map(t => <Row key={t.key} href={date === today ? t.href : undefined} title={t.title} sub={`${formatTime12(t.time)} · ${t.detail}`} right={<Chip tone={t.status === "done" ? "success" : "neutral"}>{t.status}</Chip>} />) : <p className="py-4 text-sm text-muted-foreground">No tasks scheduled for this date.</p>}</Card>
    {date !== today && <p className="mt-3 text-xs text-muted-foreground">Preview only. Open today&apos;s tasks to record activity.</p>}</div>;
}
