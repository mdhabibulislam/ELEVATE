"use client";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Card, Chip, Input, Label, Notice, PageHeader, SectionTitle, Segmented, Stat, cx } from "@/components/ui";
import { useApp, updatePrefs } from "@/lib/app";
import * as store from "@/lib/store";
import { completeTask } from "@/lib/actions";
import { useToday } from "@/lib/hooks";
import { diffDays } from "@/lib/dates";
import { nutritionEstimate } from "@/lib/fitness";
import { foods } from "@/content/fitness/foods";
import { mealTemplates, nutritionFramework } from "@/content/fitness/meals";
import type { Food, MealItem, MealSlot } from "@/content/types";

const foodById = new Map<string, Food>(foods.map((f) => [f.id, f]));
const SLOT_LABEL: Record<MealSlot, string> = { breakfast: "Breakfast", "morning-snack": "Morning snack", lunch: "Lunch", "afternoon-snack": "Afternoon snack", dinner: "Dinner", "evening-snack": "Evening snack" };
const SLOT_TASK: Partial<Record<MealSlot, string>> = { breakfast: "breakfast", lunch: "lunch", "afternoon-snack": "snack", dinner: "dinner" };
const RESTRICTION_TAGS: Record<string, Food["tags"]> = { Vegetarian: ["meat", "fish"], "No fish": ["fish"], "No eggs": ["egg"], "Lactose intolerant": ["dairy"], "Nut allergy": ["nuts"], "Gluten-free": ["gluten"] };

const totals = (items: MealItem[], scale: number) =>
  items.reduce((t, i) => { const f = foodById.get(i.foodId); return f ? { kcal: t.kcal + f.kcal * i.servings * scale, protein: t.protein + f.protein * i.servings * scale } : t; }, { kcal: 0, protein: 0 });

export default function Nutrition() {
  const { profile, prefs, weightGoal } = useApp();
  const date = useToday();
  const logs = store.useRows("nutrition_logs");
  const weights = store.useRows("weight_logs");
  const [tab, setTab] = useState<"today" | "grocery" | "foods">("today");
  const scale = prefs?.meal_scale ?? 1;
  const dayIndex = weightGoal ? Math.max(0, diffDays(date, weightGoal.start_date)) : 0;
  const template = mealTemplates[dayIndex % mealTemplates.length];
  const latest = [...weights].sort((a, b) => b.date.localeCompare(a.date))[0]?.weight_kg ?? weightGoal?.baseline ?? null;
  const est = nutritionEstimate({ age: profile?.age ?? null, sex: profile?.sex ?? "unspecified", height_cm: profile?.height_cm ?? null }, latest);
  const blocked = useMemo(() => new Set((profile?.dietary_restrictions ?? []).flatMap((r) => RESTRICTION_TAGS[r] ?? [])), [profile?.dietary_restrictions]);
  const noBeef = profile?.dietary_restrictions.includes("No beef") || profile?.dietary_restrictions.includes("Vegetarian");
  const conflicts = (items: MealItem[]) => items.map((i) => foodById.get(i.foodId)).filter((f) => f && (f.tags.some((t) => blocked.has(t)) || (noBeef && f.id.includes("beef")))).map((f) => f!.name);

  const todays = logs.filter((l) => l.date === date);
  const eaten = todays.filter((l) => l.completed).reduce((t, l) => ({ kcal: t.kcal + l.kcal, protein: t.protein + l.protein }), { kcal: 0, protein: 0 });
  const planned = template.meals.reduce((t, m) => { const x = totals(m.items, scale); return { kcal: t.kcal + x.kcal, protein: t.protein + x.protein }; }, { kcal: 0, protein: 0 });

  const toggle = (slot: MealSlot, useAlt: boolean, items: MealItem[], completed: boolean) => {
    const t = totals(items, scale);
    store.put("nutrition_logs", { id: store.naturalId("nutrition_logs", `${date}|${slot}`), date, slot, template_id: template.id, used_alternative: useAlt, completed, kcal: Math.round(t.kcal), protein: Math.round(t.protein * 10) / 10 });
    if (completed && SLOT_TASK[slot]) completeTask(SLOT_TASK[slot]!, date);
  };

  return (
    <div>
      <PageHeader back="/fitness" title="Nutrition" kicker={`${template.name} of ${mealTemplates.length} · rotating`} />
      <Segmented label="Nutrition view" value={tab} onChange={setTab} options={[{ value: "today", label: "Today" }, { value: "grocery", label: "Grocery" }, { value: "foods", label: "Food data" }]} />

      {tab === "today" && (
        <>
          <Card className="mt-4">
            <div className="grid grid-cols-2 gap-4">
              <Stat label="Eaten today" value={Math.round(eaten.kcal)} unit="kcal" sub={`of ${Math.round(planned.kcal)} planned`} />
              <Stat label="Protein" value={Math.round(eaten.protein)} unit="g" sub={`of ${Math.round(planned.protein)} g planned`} />
            </div>
            <div className="mt-4 border-t border-border pt-3 text-sm">
              <Label>Your starting range</Label>
              {est.target ? (
                <p className="mt-1 text-[#cfcfcf]">About {est.target[0]}–{est.target[1]} kcal and {est.protein![0]}–{est.protein![1]} g protein per day. Estimated maintenance {est.maintenance![0]}–{est.maintenance![1]} kcal.</p>
              ) : (
                <p className="mt-1 text-[#cfcfcf]">A calorie range is not shown because {est.missing.join(", ")} {est.missing.length === 1 ? "is" : "are"} missing in your profile.{est.protein && ` Protein: ${est.protein[0]}–${est.protein[1]} g per day.`}</p>
              )}
              <p className="mt-1 text-xs text-muted-foreground">{est.method} An estimate with roughly ±10% individual error — confirm with a doctor or dietitian.</p>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="text-sm">Portion scale <span className="text-muted-foreground">({Math.round(scale * 100)}%)</span></span>
              <div className="flex gap-1.5">
                {[0.8, 0.9, 1, 1.1, 1.2].map((s) => (
                  <button key={s} type="button" aria-pressed={scale === s} onClick={() => updatePrefs({ meal_scale: s })} className={cx("h-9 w-12 rounded-[8px] border text-xs font-semibold", scale === s ? "border-primary bg-primary text-black" : "border-border text-muted-foreground")}>{Math.round(s * 100)}</button>
                ))}
              </div>
            </div>
          </Card>

          <div className="mt-3 space-y-2.5">
            {template.meals.map((m) => {
              const log = todays.find((l) => l.slot === m.slot);
              const mainConflicts = conflicts(m.items);
              const useAlt = log ? log.used_alternative : mainConflicts.length > 0 && conflicts(m.alternative).length === 0;
              const items = useAlt ? m.alternative : m.items;
              const t = totals(items, scale);
              const bad = conflicts(items);
              return (
                <Card key={m.slot} className={cx(log?.completed && "border-primary/40")}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="heading text-xl">{SLOT_LABEL[m.slot]}</h2>
                        {m.optional && <Chip>Optional</Chip>}
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">≈ {Math.round(t.kcal)} kcal · {Math.round(t.protein)} g protein</div>
                    </div>
                    <button type="button" aria-pressed={Boolean(log?.completed)} aria-label={`Mark ${SLOT_LABEL[m.slot]} as eaten`} onClick={() => toggle(m.slot, useAlt, items, !log?.completed)} className={cx("flex h-11 w-11 shrink-0 items-center justify-center rounded-full border", log?.completed ? "border-primary bg-primary text-black" : "border-[#333] text-transparent")}>
                      <Check size={20} strokeWidth={3} />
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {items.map((i) => {
                      const f = foodById.get(i.foodId);
                      if (!f) return null;
                      const n = i.servings * scale;
                      return (
                        <li key={i.foodId} className="flex justify-between gap-3">
                          <span>{f.name}{f.bnName && <span className="text-muted-foreground"> · {f.bnName}</span>}</span>
                          <span className="shrink-0 text-right text-muted-foreground">{Math.round(f.grams * n)} g <span className="text-xs">({Math.round(n * 100) / 100} × {f.serving})</span></span>
                        </li>
                      );
                    })}
                  </ul>
                  {bad.length > 0 && <p className="mt-2 text-xs text-warning">Conflicts with your dietary restrictions: {bad.join(", ")}.</p>}
                  <button type="button" className="mt-2 h-9 text-xs text-muted-foreground underline" onClick={() => toggle(m.slot, !useAlt, useAlt ? m.items : m.alternative, false)}>
                    {useAlt ? "Use the main option" : "Swap to the simpler / cheaper alternative"}
                  </button>
                </Card>
              );
            })}
          </div>
          <Notice title="How this plan is built" >
            <ul className="mt-1 list-disc space-y-1 pl-4">{nutritionFramework.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </Notice>
        </>
      )}

      {tab === "grocery" && <Grocery scale={scale} />}

      {tab === "foods" && (
        <>
          <p className="mt-4 text-sm text-muted-foreground">Local dataset. Values are per stated serving, calculated from the source record shown.</p>
          <ul className="mt-3 space-y-2">
            {foods.map((f) => (
              <li key={f.id} className="rounded-[12px] border border-border bg-card p-3.5 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="font-semibold">{f.name}</span>
                  <span className="shrink-0 text-muted-foreground">{f.serving} · {f.state}</span>
                </div>
                <div className="mt-1 tabular-nums text-[#cfcfcf]">{f.kcal} kcal · P {f.protein} g · C {f.carbs} g · F {f.fat} g</div>
                <div className="mt-1 text-xs text-muted-foreground">{f.sourceId === "usda-fdc" ? "USDA FoodData Central" : "Food Composition Table for Bangladesh"} — {f.sourceRecord}</div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function Grocery({ scale }: { scale: number }) {
  const { prefs } = useApp();
  const prices = prefs?.food_prices ?? {};
  // one rotation of all day templates, extended to seven days
  const week = useMemo(() => {
    const grams = new Map<string, number>();
    for (let d = 0; d < 7; d++) for (const m of mealTemplates[d % mealTemplates.length].meals) for (const i of m.items) { const f = foodById.get(i.foodId); if (f) grams.set(f.id, (grams.get(f.id) ?? 0) + f.grams * i.servings * scale); }
    return [...grams.entries()].map(([id, g]) => ({ food: foodById.get(id)!, grams: g })).sort((a, b) => b.grams - a.grams);
  }, [scale]);
  const priced = week.filter((w) => prices[w.food.id] > 0);
  const cost = priced.reduce((s, w) => s + (w.grams / 1000) * prices[w.food.id], 0);
  return (
    <>
      <Card className="mt-4">
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Estimated week" value={priced.length ? Math.round(cost).toLocaleString() : "—"} unit="BDT" sub={`${priced.length} of ${week.length} items priced`} />
          <div>
            <Label>Weekly budget (BDT)</Label>
            <Input className="mt-1.5" inputMode="numeric" placeholder="Not set" value={prefs?.food_budget_bdt ?? ""} onChange={(e) => updatePrefs({ food_budget_bdt: e.target.value ? Number(e.target.value) || null : null })} />
          </div>
        </div>
        {prefs?.food_budget_bdt && priced.length > 0 && <p className={cx("mt-3 text-sm", cost > prefs.food_budget_bdt ? "text-warning" : "text-[#cfcfcf]")}>{cost > prefs.food_budget_bdt ? `About ${Math.round(cost - prefs.food_budget_bdt).toLocaleString()} BDT over budget for the priced items — try the cheaper alternatives.` : "Priced items are within your budget."}</p>}
        <p className="mt-3 text-xs text-muted-foreground">No market prices are built in. Enter what you actually pay per kg (or per litre) and the estimate is calculated from the 7-day plan quantities. Raw-to-cooked weight changes are not converted, so treat this as a rough guide.</p>
      </Card>
      <SectionTitle>7-day list</SectionTitle>
      <ul className="divide-y divide-border rounded-[14px] border border-border bg-card px-4">
        {week.map(({ food, grams }) => (
          <li key={food.id} className="flex items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{food.name}</div>
              <div className="text-xs text-muted-foreground">{grams >= 1000 ? `${(grams / 1000).toFixed(1)} kg` : `${Math.round(grams)} g`} · {food.state}</div>
            </div>
            <div className="relative w-28">
              <Input aria-label={`Price of ${food.name} per kilogram in BDT`} inputMode="numeric" placeholder="BDT / kg" className="!h-10 text-sm" value={prices[food.id] ?? ""} onChange={(e) => { const n = Number(e.target.value); const next = { ...prices }; if (e.target.value && n > 0) next[food.id] = n; else delete next[food.id]; updatePrefs({ food_prices: next }); }} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
