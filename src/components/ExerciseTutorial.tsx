"use client";
import { useEffect, useState } from "react";
import type { Exercise } from "@/content/types";
import { researchSources } from "@/content/fitness/sources";
import * as store from "@/lib/store";
import { fileUrl } from "@/lib/sync";
import { Chip, Label } from "./ui";

/** Uploaded media linked to an exercise (Profile → Materials → assign to exercise). No stock media is bundled. */
function LinkedMedia({ exerciseId }: { exerciseId: string }) {
  const links = store.useRows("material_links");
  const materials = store.useRows("materials");
  const mine = links.filter((l) => l.target_type === "exercise" && l.target_id === exerciseId).map((l) => materials.find((m) => m.id === l.material_id)).filter(Boolean);
  const [urls, setUrls] = useState<Record<string, string>>({});
  const key = mine.map((m) => m!.id).join(",");
  useEffect(() => {
    let live = true;
    void Promise.all(mine.map(async (m) => [m!.id, await fileUrl(m!.storage_path)] as const)).then((pairs) => {
      if (live) setUrls(Object.fromEntries(pairs.filter(([, u]) => u) as [string, string][]));
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  if (mine.length === 0) return <p className="rounded-[10px] border border-dashed border-border p-3 text-xs text-muted-foreground">No tutorial media attached. Upload your own photo or video in Profile → Materials and assign it to this exercise.</p>;
  return (
    <div className="space-y-2">
      {mine.map((m) =>
        !urls[m!.id] ? null : m!.mime.startsWith("video/") ? (
          <video key={m!.id} src={urls[m!.id]} controls playsInline className="w-full rounded-[10px]" />
        ) : m!.mime.startsWith("image/") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={m!.id} src={urls[m!.id]} alt={m!.name} className="w-full rounded-[10px]" />
        ) : null,
      )}
    </div>
  );
}

export function ExerciseTutorial({ exercise: ex }: { exercise: Exercise }) {
  const sources = ex.sourceIds.map((id) => researchSources.find((s) => s.id === id)).filter(Boolean);
  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-[#d6d6d6]">
      <div className="flex flex-wrap gap-1.5">
        <Chip tone="accent">{ex.difficulty}</Chip>
        {ex.muscleGroups.map((m) => <Chip key={m}>{m}</Chip>)}
      </div>
      <LinkedMedia exerciseId={ex.id} />
      <div>
        <Label>Equipment</Label>
        <p className="mt-1">{ex.equipment.length ? ex.equipment.join(", ") : "None"}</p>
      </div>
      <div>
        <Label>Starting position</Label>
        <p className="mt-1">{ex.startingPosition}</p>
      </div>
      <div>
        <Label>Steps</Label>
        <ol className="mt-1.5 list-decimal space-y-1.5 pl-5">{ex.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </div>
      <div>
        <Label>Breathing</Label>
        <p className="mt-1">{ex.breathing}</p>
      </div>
      <div>
        <Label>Common mistakes</Label>
        <ul className="mt-1.5 list-disc space-y-1 pl-5">{ex.commonMistakes.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
      <div>
        <Label className="!text-warning">Safety</Label>
        <ul className="mt-1.5 list-disc space-y-1 pl-5">{ex.safety.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
      {sources.length > 0 && (
        <div>
          <Label>General guidance reference</Label>
          <ul className="mt-1.5 space-y-1 text-sm">
            {sources.map((s) => (
              <li key={s!.id}>
                <a className="underline" href={s!.url} target="_blank" rel="noreferrer noopener">{s!.title}</a>
              </li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-muted-foreground">Coaching text is original to this app; the reference supports muscle-strengthening activity in general, not this exact exercise.</p>
        </div>
      )}
    </div>
  );
}
