"use client";
import { useSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Button, Card, Chip, Label, LinkButton, PageHeader, Row, Stat } from "@/components/ui";
import { Blocks, QuestionInput } from "@/components/ielts";
import * as store from "@/lib/store";
import { logError } from "@/lib/actions";
import { isCorrect } from "@/lib/ielts/scoring";
import { accuracyBand } from "@/lib/ielts/adaptive";
import { grammarTopics } from "@/content/ielts/grammar";
import type { LessonAttempt } from "@/lib/types";
import type { GrammarTopic } from "@/content/types";

export default function Grammar() {
  const id = useSearchParams().get("topic");
  const topic = grammarTopics.find((t) => t.id === id);
  const attempts = store.useRows("lesson_attempts");
  const errors = store.useRows("error_logs");
  if (topic) return <Topic key={topic.id} topic={topic} />;
  return (
    <div>
      <PageHeader back="/ielts" title="Grammar" kicker={`${grammarTopics.length} topics`} />
      <LinkButton href="/ielts/notebook" variant="secondary" block>Mistake notebook · {errors.filter((e) => !e.resolved).length} open</LinkButton>
      <Card className="mt-3 !py-1">
        {grammarTopics.map((t) => {
          const a = attempts.find((x) => x.lesson_id === `grammar:${t.id}`);
          const open = errors.filter((e) => !e.resolved && e.tag === t.tag).length;
          return (
            <Row key={t.id} href={`/ielts/grammar?topic=${t.id}`} title={t.title} sub={a?.score_pct != null ? `Last quiz ${a.score_pct}%${open ? ` · ${open} open mistakes` : ""}` : open ? `${open} open mistakes` : "Not attempted"} right={<>{open >= 3 && <Chip tone="warning">Repeated</Chip>}<ChevronRight size={18} className="text-muted-foreground" /></>} />
          );
        })}
      </Card>
    </div>
  );
}

function Topic({ topic }: { topic: GrammarTopic }) {
  const id = store.naturalId("lesson_attempts", `grammar:${topic.id}`);
  const attempt = store.useRow("lesson_attempts", id);
  const a: Omit<LessonAttempt, keyof import("@/lib/types").BaseRow> = attempt ?? { lesson_id: `grammar:${topic.id}`, status: "in-progress" as const, step: 0, answers: {}, checked: {}, self_done: {}, score_pct: null, minutes: 0, started_at: store.nowIso(), completed_at: null };
  const save = (c: Partial<typeof a>) => store.put("lesson_attempts", { ...a, ...c, id });
  const submitted = topic.questions.every((q) => a.checked[q.id] !== undefined);
  const correct = topic.questions.filter((q) => a.checked[q.id]).length;
  const pct = Math.round((correct / topic.questions.length) * 100);

  const submit = () => {
    const checked: Record<string, boolean> = {};
    for (const q of topic.questions) {
      checked[q.id] = isCorrect(q, a.answers[q.id]);
      if (!checked[q.id]) logError({ source: "grammar", tag: q.tag, question_id: q.id, prompt: q.prompt, user_answer: a.answers[q.id] ?? "", correct_answer: q.answer[0] });
      else {
        // a later correct answer resolves the earlier notebook entry for the same question
        const e = store.get("error_logs", store.naturalId("error_logs", `grammar|${q.id}`));
        if (e && !e.resolved) store.patch("error_logs", e.id, { resolved: true });
      }
    }
    const score = Math.round((Object.values(checked).filter(Boolean).length / topic.questions.length) * 100);
    save({ checked, status: "completed", completed_at: store.nowIso(), score_pct: score, minutes: Math.max(a.minutes, 15) });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader back="/ielts/grammar" title={topic.title} kicker="Grammar" />
      <Blocks blocks={topic.explanation} />
      <h2 className="heading mt-8 text-2xl">Wrong → right</h2>
      <div className="mt-3 space-y-2.5">
        {topic.examples.map((e) => (
          <Card key={e.wrong} className="text-[15px] leading-relaxed">
            <p className="text-danger line-through decoration-danger/50">{e.wrong}</p>
            <p className="mt-1 text-success">{e.right}</p>
            <p className="mt-1.5 text-sm text-muted-foreground">{e.why}</p>
          </Card>
        ))}
      </div>
      <h2 className="heading mt-8 text-2xl">Practice</h2>
      <Card className="mt-3">
        <div className="divide-y divide-border">
          {topic.questions.map((q, i) => (
            <QuestionInput key={q.id} q={q} n={i + 1} value={a.answers[q.id] ?? ""} onChange={(v) => save({ answers: { ...a.answers, [q.id]: v } })} result={submitted ? { correct: a.checked[q.id], answer: q.answer.join(" / "), explanation: q.explanation } : null} />
          ))}
        </div>
        {!submitted ? (
          <Button block onClick={submit}>Submit answers</Button>
        ) : (
          <div className="mt-2 space-y-3">
            <div className="flex items-center justify-between">
              <Stat label="Score" value={`${correct}/${topic.questions.length}`} sub={`${pct}%`} />
              <Chip tone={pct >= 80 ? "success" : pct >= 60 ? "warning" : "danger"}>{accuracyBand(pct) === "progress" ? "Secure" : accuracyBand(pct) === "revise" ? "Revise" : "Relearn"}</Chip>
            </div>
            <Label>{accuracyBand(pct) === "progress" ? "80% or higher: this topic is secure for now." : accuracyBand(pct) === "revise" ? "60–79%: re-read the rules you missed and retry." : "Below 60%: study the explanation again before retrying."}</Label>
            <Button block variant="secondary" onClick={() => save({ answers: {}, checked: {}, status: "in-progress", score_pct: null, completed_at: null })}>Retry quiz</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
