"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Pause, Play, RotateCcw, Square, Trash2, Upload } from "lucide-react";
import type { ContentBlock, ObjectiveQuestion, VisualSpec } from "@/content/types";
import { checkWordLimit, criteriaBand } from "@/lib/ielts/scoring";
import * as store from "@/lib/store";
import { fileUrl, saveFile, deleteFile } from "@/lib/sync";
import { clock } from "@/lib/dates";
import { BarsChart, TrendChart } from "./charts";
import { Button, Field, Input, Notice, Segmented, Textarea, cx } from "./ui";

export function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-lesson space-y-4">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h":
            return <h3 key={i} className="heading pt-2 text-xl text-foreground">{b.text}</h3>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "list":
            return <ul key={i} className="list-disc space-y-1.5 pl-5">{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>;
          case "tip":
            return <div key={i} className="rounded-[10px] border-l-2 border-primary bg-[#111] px-4 py-3 text-[15px]"><span className="label mb-1 block text-primary">Tip</span>{b.text}</div>;
          case "example":
            return <div key={i} className="whitespace-pre-wrap rounded-[10px] border border-border bg-[#0c0c0c] px-4 py-3 text-[15px]">{b.text}</div>;
          case "table":
            return (
              <div key={i} className="no-scrollbar overflow-x-auto rounded-[10px] border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#111] text-xs text-muted-foreground"><tr>{b.headers.map((h) => <th key={h} className="p-2.5 font-medium">{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((r, j) => <tr key={j} className="border-t border-border">{r.map((c, k) => <td key={k} className="p-2.5 align-top">{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}

/** Passage text: paragraphs split on blank lines, always in Inter with a comfortable measure. */
export function Passage({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cx("prose-lesson", className)}>
      {text.split(/\n\s*\n/).map((p, i) => <p key={i} className="whitespace-pre-line">{p.trim()}</p>)}
    </div>
  );
}

interface QProps {
  q: ObjectiveQuestion;
  n?: number;
  value: string;
  onChange: (v: string) => void;
  /** when set, the question is locked and shows whether it was right */
  result?: { correct: boolean; answer: string; explanation: string } | null;
  disabled?: boolean;
}

export function QuestionInput({ q, n, value, onChange, result, disabled }: QProps) {
  const locked = Boolean(result) || disabled;
  const limit = !q.options ? checkWordLimit(value, q) : { ok: true as const };
  const manyOptions = q.options && (q.options.length > 5 || q.options.some((o) => o.length > 70) === false && q.options.length > 4);
  return (
    <div className="py-4">
      <p className="text-[15px] leading-relaxed text-foreground">
        {n !== undefined && <span className="mr-2 inline-flex h-6 min-w-6 items-center justify-center rounded bg-[#1c1c1c] px-1.5 text-xs font-semibold tabular-nums">{n}</span>}
        <span className="whitespace-pre-line">{q.prompt}</span>
      </p>
      {q.options ? (
        manyOptions ? (
          <select aria-label={`Answer for question ${n ?? ""}`} disabled={locked} value={value} onChange={(e) => onChange(e.target.value)} className="mt-2.5 h-12 w-full rounded-[10px] border border-border bg-[#0b0b0b] px-3 text-foreground focus:border-primary focus:outline-none">
            <option value="">Choose…</option>
            {q.options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : (
          <div role="radiogroup" aria-label={`Options for question ${n ?? ""}`} className="mt-2.5 space-y-1.5">
            {q.options.map((o) => {
              const on = value === o;
              return (
                <button key={o} type="button" role="radio" aria-checked={on} disabled={locked} onClick={() => onChange(on ? "" : o)} className={cx("flex min-h-11 w-full items-center rounded-[10px] border px-3.5 py-2 text-left text-[15px]", on ? "border-primary bg-primary/10" : "border-border bg-[#0b0b0b]", locked && "opacity-90")}>
                  {o}
                </button>
              );
            })}
          </div>
        )
      ) : (
        <>
          <Input aria-label={`Answer for question ${n ?? ""}`} className="mt-2.5" autoCapitalize="none" autoCorrect="off" spellCheck={false} disabled={locked} value={value} onChange={(e) => onChange(e.target.value)} />
          {!limit.ok && <p className="mt-1 text-xs text-warning">{limit.reason} — this would be marked wrong.</p>}
          {q.maxWords && limit.ok && !result && <p className="mt-1 text-xs text-muted-foreground">No more than {q.maxWords} word{q.maxWords > 1 ? "s" : ""}{q.allowNumber ? " and/or a number" : ""}</p>}
        </>
      )}
      {result && (
        <div className={cx("mt-2.5 rounded-[10px] border px-3.5 py-3 text-sm leading-relaxed", result.correct ? "border-success/40" : "border-danger/40")} role="status">
          <div className={cx("font-semibold", result.correct ? "text-success" : "text-danger")}>{result.correct ? "Correct" : value ? "Incorrect" : "Not answered"}</div>
          {!result.correct && <div className="mt-1 text-[#d6d6d6]">Answer: {result.answer}</div>}
          {result.explanation && <div className="mt-1 text-[#bdbdbd]">{result.explanation}</div>}
        </div>
      )}
    </div>
  );
}

export function Visual({ spec }: { spec: VisualSpec }) {
  if ("steps" in spec) {
    return (
      <figure className="rounded-[12px] border border-border bg-[#0c0c0c] p-4">
        <figcaption className="text-sm font-semibold">{spec.title}</figcaption>
        <p className="mt-1 text-sm text-muted-foreground">{spec.description}</p>
        <ol className="mt-3 space-y-2">
          {spec.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#333] text-xs">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </figure>
    );
  }
  const colors = ["#FF4D00", "#E8E8E8", "#8C8C8C", "#C98A5E", "#5E5E5E", "#FFB38A"];
  const series = spec.series.map((k, i) => ({ key: k, name: k, color: colors[i % colors.length] }));
  return (
    <figure className="rounded-[12px] border border-border bg-[#0c0c0c] p-4">
      <figcaption className="mb-2 text-sm font-semibold">{spec.title}{spec.unit ? ` (${spec.unit})` : ""}</figcaption>
      {spec.kind === "line" && <TrendChart data={spec.data} x={spec.xKey} series={series} yLabel={spec.title} />}
      {spec.kind === "bar" && <BarsChart data={spec.data} x={spec.xKey} bars={series} yLabel={spec.title} />}
      {(spec.kind === "line" || spec.kind === "bar") && (
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">{series.map((s) => <span key={s.key} className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm" style={{ background: s.color }} />{s.name}</span>)}</div>
      )}
      {/* tables and pie data are shown as an exact table so every value is readable */}
      {(spec.kind === "table" || spec.kind === "pie") && (
        <div className="no-scrollbar overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums">
            <thead className="text-xs text-muted-foreground"><tr><th className="p-2 font-medium">{spec.xKey}</th>{spec.series.map((s) => <th key={s} className="p-2 font-medium">{s}</th>)}</tr></thead>
            <tbody>{spec.data.map((r, i) => <tr key={i} className="border-t border-border"><td className="p-2">{String(r[spec.xKey])}</td>{spec.series.map((s) => <td key={s} className="p-2">{String(r[s] ?? "—")}</td>)}</tr>)}</tbody>
          </table>
          {spec.kind === "pie" && <p className="mt-2 text-xs text-muted-foreground">Pie-chart data shown as a table of shares.</p>}
        </div>
      )}
    </figure>
  );
}

/**
 * Reads an original script aloud with the browser's speech synthesis (no external service).
 * exam = one continuous play, no pause or replay.
 */
export function SpeechPlayer({ script, exam, onEnded, label = "Synthetic voice · original practice script" }: { script: string; exam?: boolean; onEnded?: () => void; label?: string }) {
  const [state, setState] = useState<"idle" | "playing" | "paused" | "ended">("idle");
  const [line, setLine] = useState(0);
  const lines = script.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const cancelled = useRef(false);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => () => { cancelled.current = true; if (supported) window.speechSynthesis.cancel(); }, [supported]);

  const speakFrom = (i: number) => {
    const synth = window.speechSynthesis;
    cancelled.current = true;
    synth.cancel();
    cancelled.current = false;
    const voices = synth.getVoices().filter((v) => v.lang.startsWith("en"));
    const speakers: string[] = [];
    const next = (k: number) => {
      if (cancelled.current) return;
      if (k >= lines.length) { setState("ended"); onEnded?.(); return; }
      setLine(k);
      const m = lines[k].match(/^([A-Z][\w .'-]{0,24}):\s*(.*)$/);
      const who = m ? m[1] : "";
      const text = (m ? m[2] : lines[k]).replace(/\b([A-Z])-(?=[A-Z]\b)/g, "$1, ");
      if (who && !speakers.includes(who)) speakers.push(who);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      const idx = Math.max(0, speakers.indexOf(who));
      if (voices.length > 0) u.voice = voices[idx % voices.length];
      u.pitch = voices.length > 1 ? 1 : [1, 0.8, 1.2][idx % 3];
      u.rate = 0.95;
      u.onend = () => next(k + 1);
      u.onerror = () => next(k + 1);
      synth.speak(u);
    };
    setState("playing");
    next(i);
  };

  if (!supported) return <Notice tone="warning">This browser does not support speech synthesis. Read the script after attempting, or import audio.</Notice>;
  return (
    <div className="rounded-[12px] border border-border bg-[#0c0c0c] p-3.5">
      <div className="flex items-center gap-3">
        {state === "idle" && <Button size="sm" onClick={() => speakFrom(0)}><Play size={15} /> Play recording</Button>}
        {state === "playing" && !exam && <Button size="sm" variant="secondary" onClick={() => { window.speechSynthesis.pause(); setState("paused"); }}><Pause size={15} /> Pause</Button>}
        {state === "paused" && <Button size="sm" onClick={() => { window.speechSynthesis.resume(); setState("playing"); }}><Play size={15} /> Resume</Button>}
        {(state === "ended" || state === "paused" || state === "playing") && !exam && <Button size="sm" variant="secondary" onClick={() => speakFrom(0)}><RotateCcw size={15} /> Replay</Button>}
        {state === "playing" && exam && <span className="text-sm font-semibold text-primary">Playing — one play only</span>}
        {state === "ended" && exam && <span className="text-sm text-muted-foreground">Recording finished</span>}
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">{state === "idle" ? "" : `${Math.min(line + 1, lines.length)} / ${lines.length}`}</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#1c1c1c]"><div className="h-full bg-primary transition-[width]" style={{ width: `${state === "idle" ? 0 : state === "ended" ? 100 : (line / Math.max(1, lines.length)) * 100}%` }} /></div>
      <p className="mt-2 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

/** Uploaded audio (e.g. your own Cambridge recordings). exam = no seeking, pausing or replay. */
export function AudioFilePlayer({ path, exam, onEnded }: { path: string; exam?: boolean; onEnded?: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "playing" | "ended">("idle");
  const ref = useRef<HTMLAudioElement>(null);
  useEffect(() => { let live = true; void fileUrl(path).then((u) => live && setUrl(u)); return () => { live = false; }; }, [path]);
  if (!url) return <Notice tone="warning">Audio file is not available on this device. Connect to the internet or re-upload it in Materials.</Notice>;
  if (!exam) return <audio ref={ref} src={url} controls preload="metadata" className="w-full" onEnded={onEnded} />;
  return (
    <div className="rounded-[12px] border border-border bg-[#0c0c0c] p-3.5">
      <audio ref={ref} src={url} preload="auto" onEnded={() => { setState("ended"); onEnded?.(); }} onPause={() => { if (state === "playing" && ref.current && !ref.current.ended) void ref.current.play(); }} />
      {state === "idle" && <Button size="sm" onClick={() => { void ref.current?.play(); setState("playing"); }}><Play size={15} /> Play recording</Button>}
      {state === "playing" && <span className="text-sm font-semibold text-primary">Playing — one play only, no pause</span>}
      {state === "ended" && <span className="text-sm text-muted-foreground">Recording finished</span>}
    </div>
  );
}

/** Microphone recorder using MediaRecorder, with a file-upload fallback. */
export function Recorder({ maxSeconds, onSaved }: { maxSeconds?: number; onSaved: (path: string, mime: string, seconds: number) => void }) {
  const [state, setState] = useState<"idle" | "recording" | "error">("idle");
  const [error, setError] = useState("");
  const [started, setStarted] = useState(0);
  const [now, setNow] = useState(0);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const canRecord = typeof window !== "undefined" && typeof MediaRecorder !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);

  useEffect(() => {
    if (state !== "recording") return;
    const iv = setInterval(() => {
      setNow(Date.now());
      if (maxSeconds && Date.now() - started >= maxSeconds * 1000) rec.current?.stop();
    }, 250);
    return () => clearInterval(iv);
  }, [state, started, maxSeconds]);
  useEffect(() => () => { if (rec.current?.state === "recording") rec.current.stop(); }, []);

  const save = async (blob: Blob, seconds: number) => {
    const path = `${store.userId()}/speaking/${store.uid()}`;
    await saveFile(path, blob);
    onSaved(path, blob.type, Math.round(seconds));
  };

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((m) => MediaRecorder.isTypeSupported(m));
      const r = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunks.current = [];
      const t0 = Date.now();
      r.ondataavailable = (e) => e.data.size > 0 && chunks.current.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setState("idle");
        void save(new Blob(chunks.current, { type: r.mimeType || "audio/webm" }), (Date.now() - t0) / 1000);
      };
      rec.current = r;
      r.start(1000);
      setStarted(t0);
      setNow(t0);
      setState("recording");
    } catch (e) {
      setError(e instanceof Error && e.name === "NotAllowedError" ? "Microphone permission was denied. Allow it in your browser settings, or upload a recording instead." : "The microphone could not be started. Upload a recording instead.");
      setState("error");
    }
  };

  const upload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("audio/") && !file.type.startsWith("video/")) return setError("Choose an audio file.");
    const a = document.createElement("audio");
    a.src = URL.createObjectURL(file);
    a.onloadedmetadata = () => void save(file, Number.isFinite(a.duration) ? a.duration : 0);
    a.onerror = () => void save(file, 0);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {state === "recording" ? (
          <>
            <Button variant="danger" onClick={() => rec.current?.stop()}><Square size={15} /> Stop</Button>
            <span className="heading text-2xl tabular-nums text-primary" role="timer">{clock(now - started)}</span>
            {maxSeconds && <span className="text-xs text-muted-foreground">stops at {clock(maxSeconds * 1000)}</span>}
          </>
        ) : (
          <>
            {canRecord && <Button onClick={start}><Mic size={16} /> Record</Button>}
            <Button variant="secondary" onClick={() => fileInput.current?.click()}><Upload size={16} /> Upload audio</Button>
          </>
        )}
      </div>
      <input ref={fileInput} type="file" accept="audio/*" className="hidden" onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />
      {!canRecord && <p className="mt-2 text-xs text-muted-foreground">In-browser recording is not supported here. Record with your phone&apos;s voice recorder and upload the file.</p>}
      {error && <p role="alert" className="mt-2 text-xs text-warning">{error}</p>}
    </div>
  );
}

export function RecordingItem({ id, label }: { id: string; label: string }) {
  const r = store.useRow("speaking_recordings", id);
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => { let live = true; if (r) void fileUrl(r.storage_path).then((u) => live && setUrl(u)); return () => { live = false; }; }, [r?.storage_path]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!r) return null;
  return (
    <div className="rounded-[10px] border border-border bg-[#0c0c0c] p-3">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{label} · {clock(r.duration_sec * 1000)} · {r.recorded_at.slice(0, 10)}</span>
        <button type="button" aria-label="Delete recording" className="flex h-9 w-9 items-center justify-center" onClick={() => { void deleteFile(r.storage_path); store.remove("speaking_recordings", r.id); }}><Trash2 size={14} /></button>
      </div>
      {url ? <audio src={url} controls preload="metadata" className="w-full" /> : <span className="text-xs text-muted-foreground">Loading…</span>}
    </div>
  );
}

const BANDS = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

/** Manual criterion-based assessment (self or teacher). Never computed automatically. */
export function RubricForm({ subjectType, subjectId, criteria, onSaved }: { subjectType: "writing" | "speaking"; subjectId: string; criteria: string[]; onSaved?: (band: number, assessor: "self" | "teacher") => void }) {
  const existing = store.useRows("rubric_assessments").filter((a) => a.subject_type === subjectType && a.subject_id === subjectId);
  const [assessor, setAssessor] = useState<"self" | "teacher">("self");
  const [scores, setScores] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const complete = criteria.every((c) => scores[c] !== undefined);
  const band = complete ? criteriaBand(criteria.map((c) => scores[c])) : null;
  return (
    <div className="space-y-4">
      {existing.length > 0 && (
        <ul className="space-y-1.5 text-sm">
          {existing.map((a) => (
            <li key={a.id} className="flex justify-between rounded-[10px] border border-border px-3 py-2">
              <span>{a.assessor === "teacher" ? `Teacher${a.assessor_name ? ` (${a.assessor_name})` : ""}` : "Self-assessed"} · {a.assessed_at.slice(0, 10)}</span>
              <span className="font-semibold text-primary">Band {a.band.toFixed(1)}</span>
            </li>
          ))}
        </ul>
      )}
      <Segmented label="Assessor" value={assessor} onChange={setAssessor} options={[{ value: "self", label: "Self-assessment" }, { value: "teacher", label: "Teacher's marks" }]} />
      {assessor === "teacher" && <Field label="Teacher's name (optional)"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>}
      {criteria.map((c) => (
        <div key={c}>
          <div className="mb-1.5 text-sm font-medium">{c}</div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto">
            {BANDS.map((b) => (
              <button key={b} type="button" aria-pressed={scores[c] === b} aria-label={`${c} band ${b}`} onClick={() => setScores({ ...scores, [c]: b })} className={cx("h-10 min-w-11 rounded-[8px] border px-1 text-sm font-semibold tabular-nums", scores[c] === b ? "border-primary bg-primary text-black" : "border-border text-muted-foreground")}>{b}</button>
            ))}
          </div>
        </div>
      ))}
      <Field label="Notes"><Textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
      <p className="text-xs text-muted-foreground">Use the public band descriptors (linked in Profile → Research). The result is the mean of the four criteria rounded down to a half band. A self-assessment is your own judgement, not an examiner&apos;s score.</p>
      <Button
        block
        disabled={!complete}
        onClick={() => {
          store.put("rubric_assessments", { subject_type: subjectType, subject_id: subjectId, assessor, assessor_name: name.trim(), criteria: scores, band: band!, notes: notes.trim(), assessed_at: store.nowIso() });
          onSaved?.(band!, assessor);
          setScores({});
          setNotes("");
        }}
      >
        {band !== null ? `Save assessment · Band ${band.toFixed(1)}` : "Rate all four criteria"}
      </Button>
    </div>
  );
}
