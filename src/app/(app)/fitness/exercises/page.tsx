"use client";
import { useMemo, useState } from "react";
import { Input, PageHeader, Segmented, Sheet } from "@/components/ui";
import { ExerciseTutorial } from "@/components/ExerciseTutorial";
import { exercises } from "@/content/fitness/exercises";
import type { Exercise } from "@/content/types";

export default function ExerciseLibrary() {
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<"all" | "home" | "gym">("all");
  const [open, setOpen] = useState<Exercise | null>(null);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return exercises.filter((e) => (mode === "all" || e.modes.includes(mode)) && (!s || e.name.toLowerCase().includes(s) || e.muscleGroups.some((m) => m.toLowerCase().includes(s))));
  }, [q, mode]);
  return (
    <div>
      <PageHeader back="/fitness" title="Exercises" kicker={`${exercises.length} movements`} />
      <div className="space-y-3">
        <Input type="search" placeholder="Search by name or muscle" aria-label="Search exercises" value={q} onChange={(e) => setQ(e.target.value)} />
        <Segmented label="Mode" value={mode} onChange={setMode} options={[{ value: "all", label: "All" }, { value: "home", label: "Home" }, { value: "gym", label: "Gym" }]} />
      </div>
      <ul className="mt-4 divide-y divide-border rounded-[14px] border border-border bg-card px-4">
        {list.map((e) => (
          <li key={e.id}>
            <button type="button" onClick={() => setOpen(e)} className="flex min-h-16 w-full items-center justify-between gap-3 py-3 text-left">
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-semibold">{e.name}</span>
                <span className="text-xs text-muted-foreground">{e.muscleGroups.join(", ")} · {e.equipment.join(", ") || "no equipment"}</span>
              </span>
              <span className="shrink-0 text-xs uppercase text-muted-foreground">{e.difficulty}</span>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="py-8 text-center text-sm text-muted-foreground">No exercise matches “{q}”.</li>}
      </ul>
      <Sheet open={open !== null} onClose={() => setOpen(null)} title={open?.name ?? ""}>
        {open && <ExerciseTutorial exercise={open} />}
      </Sheet>
    </div>
  );
}
