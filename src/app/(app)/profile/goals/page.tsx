"use client";
import { useState } from "react";
import { Button, Card, Field, Input, Notice, PageHeader } from "@/components/ui";
import { useApp } from "@/lib/app";
import * as store from "@/lib/store";
import { diffDays } from "@/lib/dates";
import type { Goal } from "@/lib/types";
function GoalEditor({ goal }: { goal: Goal }) {
  const [target, setTarget] = useState(String(goal.target));
  const [end, setEnd] = useState(goal.target_date);
  const [message, setMessage] = useState("");
  const weight = goal.kind === "weight";
  const [skills, setSkills] = useState<Record<string,number>>(() => Object.fromEntries(["listening","reading","writing","speaking"].map(k => [k, (goal.details.targets as Record<string,number> | undefined)?.[k] ?? goal.target])));
  const save = () => {
    const value = Number(target);
    if (!Number.isFinite(value) || value < (weight ? 25 : 1) || value > (weight ? 250 : 9) || !end || diffDays(end,goal.start_date) <= 0 || (!weight && (value * 2 % 1 !== 0 || Object.values(skills).some(n => !Number.isFinite(n) || n < 1 || n > 9 || n * 2 % 1 !== 0)))) { setMessage("Enter valid targets and an end date after the start date."); return; }
    const details = weight ? { ...goal.details, milestones: [] } : { ...goal.details, targets: skills };
    store.patch("goals", goal.id, { target: value, target_date: end, details });
    setMessage("Goal saved.");
  };
  return <Card className="space-y-3"><h2 className="heading text-2xl">{weight ? "Weight gain" : "IELTS Academic"}</h2><p className="text-sm text-muted-foreground">Baseline: {goal.baseline} · Started {goal.start_date}</p><Field label={weight ? "Target weight (kg)" : "Target overall band"}><Input type="number" min={weight?25:1} max={weight?250:9} step={weight?0.1:0.5} value={target} onChange={e=>setTarget(e.target.value)}/></Field><Field label="Target date"><Input type="date" value={end} onChange={e=>setEnd(e.target.value)}/></Field>{!weight && Object.keys(skills).map(k=><Field key={k} label={k}><Input type="number" min={1} max={9} step={0.5} value={skills[k]} onChange={e=>setSkills({...skills,[k]:Number(e.target.value)})}/></Field>)}<Button block onClick={save}>Save goal</Button>{message && <p role="status" className="text-sm">{message}</p>}</Card>;
}
export default function Goals(){const {weightGoal,ieltsGoal}=useApp();return <div className="space-y-4"><PageHeader title="Goals" back="/profile"/><Notice>Targets are planning estimates, not guarantees. Consult a clinician or dietitian before intensive weight gain.</Notice>{weightGoal&&<GoalEditor goal={weightGoal}/ >}{ieltsGoal&&<GoalEditor goal={ieltsGoal}/ >}</div>}
