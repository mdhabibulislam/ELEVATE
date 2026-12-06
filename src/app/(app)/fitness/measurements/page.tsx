"use client";
import { useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button, Card, Empty, Field, Input, Notice, PageHeader, SectionTitle, Select } from "@/components/ui";
import * as store from "@/lib/store";
import { deleteFile, fileUrl, saveFile } from "@/lib/sync";
import { useToday } from "@/lib/hooks";
import { formatDate } from "@/lib/dates";
import { sortByDate } from "@/lib/fitness";

const FIELDS = [
  ["chest_cm", "Chest"],
  ["waist_cm", "Waist"],
  ["hips_cm", "Hips"],
  ["arm_cm", "Upper arm"],
  ["thigh_cm", "Thigh"],
  ["calf_cm", "Calf"],
] as const;
type Key = (typeof FIELDS)[number][0];

export default function Measurements() {
  const today = useToday();
  const rows = sortByDate(store.useRows("body_measurements")).reverse();
  const [form, setForm] = useState<Record<Key, string>>({ chest_cm: "", waist_cm: "", hips_cm: "", arm_cm: "", thigh_cm: "", calf_cm: "" });
  const [date, setDate] = useState(today);
  const any = Object.values(form).some((v) => v && Number(v) > 0);
  const save = () => {
    const num = (s: string) => (s && Number(s) > 0 ? Math.round(Number(s) * 10) / 10 : null);
    store.put("body_measurements", { id: store.naturalId("body_measurements", date), date, chest_cm: num(form.chest_cm), waist_cm: num(form.waist_cm), hips_cm: num(form.hips_cm), arm_cm: num(form.arm_cm), thigh_cm: num(form.thigh_cm), calf_cm: num(form.calf_cm) });
    setForm({ chest_cm: "", waist_cm: "", hips_cm: "", arm_cm: "", thigh_cm: "", calf_cm: "" });
  };
  return (
    <div>
      <PageHeader back="/fitness" title="Body" kicker="Measurements and photos" />
      <Card className="space-y-3">
        <Field label="Date"><Input type="date" max={today} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        <div className="grid grid-cols-3 gap-3">
          {FIELDS.map(([k, label]) => (
            <Field key={k} label={`${label} (cm)`}>
              <Input inputMode="decimal" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
            </Field>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Measure relaxed, at the same place each time. Every field is optional. Every two to four weeks is enough.</p>
        <Button block variant="secondary" disabled={!any} onClick={save}>Save measurements</Button>
      </Card>

      <SectionTitle>History</SectionTitle>
      {rows.length === 0 ? (
        <Empty title="No measurements yet">Record a baseline now so month 6 can be compared with something real.</Empty>
      ) : (
        <div className="no-scrollbar overflow-x-auto rounded-[14px] border border-border bg-card">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                <th className="p-3 font-medium">Date</th>
                {FIELDS.map(([, l]) => <th key={l} className="p-3 font-medium">{l}</th>)}
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-border tabular-nums">
                  <td className="p-3">{formatDate(r.date, { day: "numeric", month: "short", year: "2-digit" })}</td>
                  {FIELDS.map(([k]) => <td key={k} className="p-3">{r[k] ?? "—"}</td>)}
                  <td className="p-1"><button type="button" aria-label={`Delete measurements from ${r.date}`} className="flex h-10 w-10 items-center justify-center text-muted-foreground" onClick={() => store.remove("body_measurements", r.id)}><Trash2 size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Photos today={today} />
    </div>
  );
}

function usePhotoUrl(path: string | undefined) {
  const [result, setResult] = useState<{ path: string; url: string | null } | null>(null);
  useEffect(() => {
    let live = true;
    let objectUrl: string | null = null;
    if (path) void fileUrl(path).then((u) => {
      objectUrl = u;
      if (live) setResult({ path, url: u });
      else if (u?.startsWith("blob:")) URL.revokeObjectURL(u);
    }).catch(() => { if (live) setResult({ path, url: null }); });
    return () => { live = false; if (objectUrl?.startsWith("blob:")) URL.revokeObjectURL(objectUrl); };
  }, [path]);
  return result?.path === path ? result?.url ?? null : null;
}

function Photos({ today }: { today: string }) {
  const photos = sortByDate(store.useRows("progress_photos"));
  const input = useRef<HTMLInputElement>(null);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const before = photos.find((p) => p.id === a) ?? photos[0];
  const after = photos.find((p) => p.id === b) ?? photos.at(-1);
  const [error, setError] = useState("");

  const upload = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Choose an image file.");
    if (file.size > 12 * 1024 * 1024) return setError("Image is larger than 12 MB.");
    setError("");
    const id = store.uid();
    const path = `${store.userId()}/photos/${id}`;
    await saveFile(path, file);
    store.put("progress_photos", { id, date: today, storage_path: path, note: "" });
  };

  return (
    <>
      <SectionTitle right={<Button size="sm" variant="secondary" onClick={() => input.current?.click()}>Add photo</Button>}>Progress photos</SectionTitle>
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = ""; }} />
      {error && <p role="alert" className="mb-2 text-xs text-danger">{error}</p>}
      <Notice>Optional and private. Photos are stored on this device and, when an account is configured, in your private storage bucket. They are never public.</Notice>
      {photos.length === 0 ? null : photos.length === 1 ? (
        <p className="mt-3 text-sm text-muted-foreground">One photo saved ({photos[0].date}). Add a second on a later date to compare.</p>
      ) : (
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Before"><Select value={before?.id} onChange={(e) => setA(e.target.value)}>{photos.map((p) => <option key={p.id} value={p.id}>{p.date}</option>)}</Select></Field>
            <Field label="After"><Select value={after?.id} onChange={(e) => setB(e.target.value)}>{photos.map((p) => <option key={p.id} value={p.id}>{p.date}</option>)}</Select></Field>
          </div>
          {before && after && <Compare beforePath={before.storage_path} afterPath={after.storage_path} beforeLabel={before.date} afterLabel={after.date} />}
        </div>
      )}
      {photos.length > 0 && (
        <ul className="mt-3 divide-y divide-border rounded-[14px] border border-border bg-card px-4">
          {photos.map((p) => (
            <li key={p.id} className="flex min-h-12 items-center justify-between text-sm">
              {formatDate(p.date, { day: "numeric", month: "short", year: "numeric" })}
              <button type="button" aria-label={`Delete photo from ${p.date}`} className="flex h-10 w-10 items-center justify-center text-muted-foreground" onClick={() => { void deleteFile(p.storage_path); store.remove("progress_photos", p.id); }}><Trash2 size={15} /></button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Horizontal before/after drag comparison. Works with pointer, touch and keyboard (range input). */
function Compare({ beforePath, afterPath, beforeLabel, afterLabel }: { beforePath: string; afterPath: string; beforeLabel: string; afterLabel: string }) {
  const b = usePhotoUrl(beforePath);
  const a = usePhotoUrl(afterPath);
  const [pos, setPos] = useState(50);
  if (!a || !b) return <div className="flex aspect-[3/4] items-center justify-center rounded-[14px] border border-border text-sm text-muted-foreground">Loading photos…</div>;
  return (
    <div className="relative aspect-[3/4] select-none overflow-hidden rounded-[14px] border border-border bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a} alt={`After, ${afterLabel}`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b} alt={`Before, ${beforeLabel}`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-black">↔</span>
      </div>
      <span className="label absolute left-3 top-3 rounded bg-black/70 px-2 py-1">Before · {beforeLabel}</span>
      <span className="label absolute right-3 top-3 rounded bg-black/70 px-2 py-1">After · {afterLabel}</span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Comparison position" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}
