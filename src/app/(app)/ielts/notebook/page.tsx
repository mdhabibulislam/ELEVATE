"use client";
import { useMemo, useState } from "react";
import { Button, Card, Chip, Empty, Field, Input, LinkButton, PageHeader, Segmented, Sheet, Textarea } from "@/components/ui";
import * as store from "@/lib/store";
import { resolveTag } from "@/lib/ielts/useAdaptive";

export default function Notebook() {
  const errors = store.useRows("error_logs");
  const [show, setShow] = useState<"open" | "resolved">("open");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ tag: "grammar.articles", prompt: "", user_answer: "", correct_answer: "", note: "" });
  const list = errors.filter((e) => (show === "open" ? !e.resolved : e.resolved)).sort((a, b) => b.at.localeCompare(a.at));
  const byTag = useMemo(() => {
    const m = new Map<string, number>();
    errors.filter((e) => !e.resolved).forEach((e) => m.set(e.tag, (m.get(e.tag) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [errors]);
  return (
    <div>
      <PageHeader back="/ielts" title="Mistakes" kicker="Notebook" right={<Button size="sm" variant="secondary" onClick={() => setAdding(true)}>Add</Button>} />
      {byTag.length > 0 && (
        <Card>
          <div className="label text-muted-foreground">Recurring areas</div>
          <ul className="mt-2 space-y-2">
            {byTag.slice(0, 6).map(([tag, n]) => {
              const t = resolveTag(tag);
              return (
                <li key={tag} className="flex items-center justify-between gap-3 text-sm">
                  <span className="capitalize">{tag.replace(".", " · ").replace(/-/g, " ")}</span>
                  <span className="flex items-center gap-2">
                    {n >= 3 && <Chip tone="warning">Repeated</Chip>}
                    <span className="tabular-nums text-muted-foreground">{n}</span>
                    {t && <LinkButton href={t.href} size="sm" variant="secondary">Practise</LinkButton>}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
      <Segmented className="mt-3" label="Filter" value={show} onChange={setShow} options={[{ value: "open", label: `Open (${errors.filter((e) => !e.resolved).length})` }, { value: "resolved", label: "Resolved" }]} />
      {list.length === 0 ? (
        <div className="mt-4"><Empty title={show === "open" ? "No open mistakes" : "Nothing resolved yet"}>Wrong answers from lessons, grammar quizzes and tests are collected here automatically. You can also add errors from your own writing.</Empty></div>
      ) : (
        <ul className="mt-3 space-y-2">
          {list.slice(0, 80).map((e) => (
            <li key={e.id} className="rounded-[14px] border border-border bg-card p-3.5 text-sm leading-relaxed">
              <div className="flex items-start justify-between gap-2">
                <Chip>{e.tag.replace(".", " · ").replace(/-/g, " ")}</Chip>
                <span className="text-xs text-muted-foreground">{e.source} · {e.at.slice(0, 10)}</span>
              </div>
              <p className="mt-2 whitespace-pre-line">{e.prompt}</p>
              <p className="mt-1 text-danger">You: {e.user_answer || "—"}</p>
              <p className="text-success">Correct: {e.correct_answer}</p>
              <Textarea className="mt-2 !min-h-0" rows={1} placeholder="Your rule or note (e.g. “the + superlative”)" defaultValue={e.note} onBlur={(ev) => ev.target.value !== e.note && store.patch("error_logs", e.id, { note: ev.target.value })} />
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => store.patch("error_logs", e.id, { resolved: !e.resolved })}>{e.resolved ? "Reopen" : "Mark resolved"}</Button>
                <Button size="sm" variant="ghost" onClick={() => store.remove("error_logs", e.id)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Sheet open={adding} onClose={() => setAdding(false)} title="Add a mistake">
        <div className="space-y-3">
          <Field label="Area">
            <select className="h-12 w-full rounded-[10px] border border-border bg-[#0b0b0b] px-3" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })}>
              {["grammar.articles", "grammar.prepositions", "grammar.sva", "grammar.tenses", "grammar.relative-clauses", "grammar.complex-sentences", "grammar.conditionals", "grammar.comparatives", "grammar.punctuation", "grammar.fragments-run-ons", "vocab.collocation", "vocab.word-form", "listening.spelling", "writing.cohesion", "writing.task-response"].map((t) => <option key={t} value={t}>{t.replace(".", " · ").replace(/-/g, " ")}</option>)}
            </select>
          </Field>
          <Field label="What I wrote or said"><Input value={form.user_answer} onChange={(e) => setForm({ ...form, user_answer: e.target.value })} /></Field>
          <Field label="Correct version"><Input value={form.correct_answer} onChange={(e) => setForm({ ...form, correct_answer: e.target.value })} /></Field>
          <Field label="Context (optional)"><Input value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} /></Field>
          <Field label="Rule to remember"><Input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></Field>
          <Button block disabled={!form.user_answer.trim() || !form.correct_answer.trim()} onClick={() => { store.put("error_logs", { source: "manual", tag: form.tag, question_id: store.uid(), prompt: form.prompt.trim() || "From my own writing", user_answer: form.user_answer.trim(), correct_answer: form.correct_answer.trim(), note: form.note.trim(), resolved: false, at: store.nowIso() }); setAdding(false); setForm({ ...form, prompt: "", user_answer: "", correct_answer: "", note: "" }); }}>Save</Button>
        </div>
      </Sheet>
    </div>
  );
}
