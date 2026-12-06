"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button, Empty, Field, Input, PageHeader, Sheet, Textarea } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { download, logWeight, toCsv } from "@/lib/actions";
import { useToday } from "@/lib/hooks";
import { formatDate } from "@/lib/dates";
import { sortByDate } from "@/lib/fitness";
import type { WeightLog } from "@/lib/types";

export default function WeightHistory() {
  const { weightGoal } = useApp();
  const today = useToday();
  const logs = sortByDate(store.useRows("weight_logs")).reverse();
  const [edit, setEdit] = useState<Partial<WeightLog> | null>(null);
  const [error, setError] = useState("");

  const save = () => {
    const n = Number(String(edit?.weight_kg ?? "").replace(",", "."));
    if (!edit?.date || edit.date > today) return setError("Choose today or a past date.");
    if (!Number.isFinite(n) || n < 25 || n > 250) return setError("Enter a weight between 25 and 250 kg.");
    logWeight(edit.date, Math.round(n * 100) / 100, (edit.notes ?? "").trim());
    setEdit(null);
  };

  return (
    <div>
      <PageHeader back="/fitness" title="Weight" kicker={`${logs.length} weigh-in${logs.length === 1 ? "" : "s"}`} />
      <div className="flex gap-2">
        <Button className="flex-1" onClick={() => { setError(""); setEdit({ date: today, notes: "" }); }}>Add weigh-in</Button>
        <Button variant="secondary" disabled={logs.length === 0} onClick={() => download("elevate-weight.csv", toCsv(logs.map((l) => ({ date: l.date, weight_kg: l.weight_kg, notes: l.notes, edits: l.history.length }))), "text/csv")}>CSV</Button>
      </div>
      {logs.length === 0 ? (
        <div className="mt-4"><Empty title="No weigh-ins yet">Your baseline is {weightGoal?.baseline ?? "—"} kg. Record your first morning weight from the Today screen.</Empty></div>
      ) : (
        <ul className="mt-4 divide-y divide-border rounded-[14px] border border-border bg-card px-4">
          {logs.map((l, i) => {
            const prev = logs[i + 1];
            const d = prev ? l.weight_kg - prev.weight_kg : null;
            return (
              <li key={l.id}>
                <button type="button" className="flex min-h-16 w-full items-center justify-between gap-3 py-3 text-left" onClick={() => { setError(""); setEdit({ ...l }); }}>
                  <span>
                    <span className="block text-[15px] font-medium">{formatDate(l.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span>
                    <span className="text-xs text-muted-foreground">{l.notes || (l.history.length ? `Edited ${l.history.length}×` : "No note")}</span>
                  </span>
                  <span className="text-right">
                    <span className="stat block text-2xl">{l.weight_kg.toFixed(1)}</span>
                    <span className="text-xs tabular-nums text-muted-foreground">{d === null ? "first" : `${d > 0 ? "+" : ""}${d.toFixed(1)} kg`}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <Sheet open={edit !== null} onClose={() => setEdit(null)} title={edit?.id ? "Edit weigh-in" : "Add weigh-in"}>
        {edit && (
          <div className="space-y-3">
            <Field label="Date" hint="One measurement per day. Saving an existing date replaces it and keeps the old value in the edit history.">
              <Input type="date" max={today} value={edit.date ?? ""} disabled={Boolean(edit.id)} onChange={(e) => setEdit({ ...edit, date: e.target.value })} />
            </Field>
            <Field label="Weight (kg)" error={error}>
              <Input inputMode="decimal" value={edit.weight_kg ?? ""} onChange={(e) => setEdit({ ...edit, weight_kg: e.target.value as never })} />
            </Field>
            <Field label="Notes"><Textarea rows={2} value={edit.notes ?? ""} onChange={(e) => setEdit({ ...edit, notes: e.target.value })} /></Field>
            {edit.history && edit.history.length > 0 && (
              <div className="text-xs text-muted-foreground">Edit history: {edit.history.map((h) => `${h.weight_kg} kg (${h.at.slice(0, 16).replace("T", " ")} UTC)`).join(" → ")}</div>
            )}
            <Button block onClick={save}>Save</Button>
            {edit.id && <Button block variant="danger" onClick={() => { store.remove("weight_logs", edit.id!); setEdit(null); }}><Trash2 size={16} /> Delete this weigh-in</Button>}
          </div>
        )}
      </Sheet>
    </div>
  );
}
