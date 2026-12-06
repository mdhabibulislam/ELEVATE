import type { ProgramPhase, SessionItem, SessionKey, TrainingMode } from "../types";

/**
 * Six-month beginner program for ELEVATE. Original content.
 * For exercises whose unit is "seconds" (planks, stretches), repMin/repMax are seconds per set.
 * Phases describe what the plan looks like; they never authorise a load increase by themselves.
 */

// ───────────────────────── Weekly structure ─────────────────────────

export const weeklyStructure: Record<
  0 | 1 | 2 | 3 | 4 | 5 | 6,
  { session: SessionKey | "recovery" | "rest"; label: string }
> = {
  0: { session: "recovery", label: "Recovery" },
  1: { session: "B", label: "Full Body B" },
  2: { session: "recovery", label: "Recovery" },
  3: { session: "C", label: "Full Body C" },
  4: { session: "mobility", label: "Light mobility" },
  5: { session: "rest", label: "Rest" },
  6: { session: "A", label: "Full Body A" },
};

// ───────────────────────── Helpers ─────────────────────────

type Sessions = Record<SessionKey, SessionItem[]>;

function item(
  exerciseId: string,
  sets: number,
  repMin: number,
  repMax: number,
  restSec: number,
  note?: string,
): SessionItem {
  return note === undefined
    ? { exerciseId, sets, repMin, repMax, restSec }
    : { exerciseId, sets, repMin, repMax, restSec, note };
}

/** main compound lift, 8–12 reps */
const main = (id: string, sets: number, note?: string) => item(id, sets, 8, 12, sets >= 3 ? 120 : 90, note);
/** single-leg work, reps per leg */
const single = (id: string, sets: number, note?: string) =>
  item(id, sets, 8, 10, 90, note ?? "Reps per leg. Hold a support if balance limits you.");
/** accessory, lighter and slightly higher reps */
const acc = (id: string, sets: number, note?: string) => item(id, sets, 10, 15, 60, note);
/** timed hold in seconds */
const hold = (id: string, sets: number, secMin: number, secMax: number, note?: string) =>
  item(id, sets, secMin, secMax, 60, note ?? "Seconds per set. End the hold when form slips.");
/** slow core reps */
const core = (id: string, sets: number, note?: string) =>
  item(id, sets, 6, 10, 60, note ?? "One rep = both sides. Move slowly.");

/** copy a session set, limiting every item to a maximum number of sets */
function capSets(sessions: Sessions, maxSets: number): Sessions {
  const cap = (items: SessionItem[]) => items.map((i) => ({ ...i, sets: Math.min(i.sets, maxSets) }));
  return { A: cap(sessions.A), B: cap(sessions.B), C: cap(sessions.C), mobility: cap(sessions.mobility) };
}

// ───────────────────────── Mobility sessions (same in both modes) ─────────────────────────

const mobilityBasic = (): SessionItem[] => [
  item("cat-cow", 1, 8, 10, 15, "Slow, gentle reps."),
  item("worlds-greatest-stretch", 1, 4, 6, 20, "Reps per side. Back knee may rest on the floor."),
  item("hip-flexor-stretch", 2, 20, 30, 15, "Seconds per side."),
  item("thoracic-rotation", 1, 8, 10, 15, "Reps per side."),
  item("hamstring-stretch", 2, 20, 30, 15, "Seconds per side. Mild stretch only."),
  item("childs-pose", 1, 45, 60, 0, "Seconds. Slow breathing to finish."),
];

const mobilityFull = (): SessionItem[] => [
  item("cat-cow", 1, 8, 10, 15, "Slow, gentle reps."),
  item("worlds-greatest-stretch", 2, 4, 6, 20, "Reps per side."),
  item("hip-flexor-stretch", 2, 30, 45, 15, "Seconds per side."),
  item("thoracic-rotation", 1, 8, 10, 15, "Reps per side."),
  item("towel-shoulder-dislocate", 2, 8, 10, 20, "Wide grip, pain-free range only."),
  item("hamstring-stretch", 2, 30, 45, 15, "Seconds per side. Mild stretch only."),
];

// ───────────────────────── Shared notes ─────────────────────────

const LIGHT = "Start with a load that feels easy; technique first.";
const BW_FIRST = "Bodyweight only until every rep is controlled, then add light load.";
const TABLE = "Only on a table that cannot tip. If unsure, do the backpack row instead.";
const PUSHUP_FALLBACK = "If you cannot reach the minimum reps with good form, use knee push-ups.";
const BAR_INTRO =
  "Optional. Begin with an empty or light training bar inside a rack with safety bars, ideally with staff or a coach checking. Stay with the goblet squat if not ready.";

// ───────────────────────── Phase 1: FOUNDATION ─────────────────────────

const foundationHome: Sessions = {
  A: [
    main("chair-squat", 2),
    main("glute-bridge", 2),
    main("incline-push-up", 2, "Use a surface high enough to keep 3–4 reps in reserve."),
    main("table-row", 2, TABLE),
    core("dead-bug", 2),
    acc("calf-raise", 2, "Bodyweight, holding a support."),
  ],
  B: [
    single("step-up", 2, "Reps per leg. Low step, hand on a rail or wall."),
    main("glute-bridge", 2),
    main("incline-push-up", 2),
    main("backpack-row", 2, "Reps per arm. " + LIGHT),
    core("bird-dog", 2),
    acc("lateral-raise", 2, "Small water bottles are enough."),
  ],
  C: [
    main("bodyweight-squat", 2),
    main("backpack-romanian-deadlift", 2, "Practise the hinge with an almost empty backpack."),
    main("incline-push-up", 2),
    main("table-row", 2, TABLE),
    hold("plank", 2, 15, 30, "Seconds. Knees down if needed."),
    acc("biceps-curl", 2, LIGHT),
  ],
  mobility: mobilityBasic(),
};

const foundationGym: Sessions = {
  A: [
    main("leg-press", 2, "Lightest setting. Ask staff to show the safety catches."),
    main("glute-bridge", 2),
    main("machine-chest-press", 2, LIGHT),
    main("lat-pulldown", 2, LIGHT),
    core("dead-bug", 2),
    acc("calf-raise", 2, "Bodyweight, holding a support."),
  ],
  B: [
    main("goblet-squat", 2, "Very light dumbbell. " + LIGHT),
    main("dumbbell-romanian-deadlift", 2, "Light dumbbells; learn the hip hinge."),
    main("incline-push-up", 2, "Hands on a bench or fixed bar."),
    main("seated-cable-row", 2, LIGHT),
    core("bird-dog", 2),
    acc("lateral-raise", 2, "Lightest dumbbells available."),
  ],
  C: [
    main("leg-press", 2),
    main("hip-thrust", 2, BW_FIRST),
    main("machine-chest-press", 2),
    main("dumbbell-row", 2, "Reps per arm. " + LIGHT),
    hold("plank", 2, 15, 30, "Seconds. Knees down if needed."),
    acc("biceps-curl", 2, LIGHT),
  ],
  mobility: mobilityBasic(),
};

// ───────────────────────── Phase 2: BUILD ─────────────────────────

const buildHome: Sessions = {
  A: [
    main("bodyweight-squat", 3),
    main("glute-bridge", 3, "Pause two seconds at the top."),
    main("knee-push-up", 3, "Stay with incline push-ups if you cannot reach 8 clean reps."),
    main("table-row", 3, TABLE),
    core("dead-bug", 2),
    acc("calf-raise", 2),
  ],
  B: [
    single("split-squat", 2),
    main("backpack-romanian-deadlift", 3),
    main("incline-push-up", 3, "Lower surface than in month 1 if the logged reps allow."),
    main("backpack-row", 3, "Reps per arm."),
    core("bird-dog", 2),
    acc("lateral-raise", 2),
  ],
  C: [
    main("goblet-squat", 3, "Hug a light backpack to the chest."),
    main("hip-thrust", 2, BW_FIRST),
    main("knee-push-up", 3),
    main("table-row", 3, TABLE),
    hold("plank", 2, 20, 40),
    acc("biceps-curl", 2),
  ],
  mobility: mobilityBasic(),
};

const buildGym: Sessions = {
  A: [
    main("goblet-squat", 3),
    main("dumbbell-romanian-deadlift", 3),
    main("machine-chest-press", 3),
    main("lat-pulldown", 3),
    core("dead-bug", 2),
    acc("calf-raise", 2),
  ],
  B: [
    main("leg-press", 3),
    main("hip-thrust", 2, BW_FIRST),
    main("dumbbell-bench-press", 3, LIGHT),
    main("seated-cable-row", 3),
    core("bird-dog", 2),
    acc("lateral-raise", 2),
  ],
  C: [
    single("split-squat", 2),
    main("dumbbell-romanian-deadlift", 3),
    main("dumbbell-overhead-press", 2, "Seated, very light. " + LIGHT),
    main("dumbbell-row", 3, "Reps per arm."),
    hold("plank", 2, 20, 40),
    acc("biceps-curl", 2),
  ],
  mobility: mobilityBasic(),
};

// ───────────────────────── Phase 3: DEVELOP ─────────────────────────

const developHome: Sessions = {
  A: [
    main("goblet-squat", 3),
    main("backpack-romanian-deadlift", 3),
    main("push-up", 3, PUSHUP_FALLBACK),
    main("table-row", 3, TABLE),
    hold("plank", 2, 30, 45),
    acc("calf-raise", 2),
    acc("triceps-extension", 2, LIGHT),
  ],
  B: [
    single("split-squat", 3),
    main("hip-thrust", 3),
    main("knee-push-up", 3),
    main("backpack-row", 3, "Reps per arm."),
    hold("side-plank", 2, 15, 25, "Seconds per side. Bent-knee version is fine."),
    acc("lateral-raise", 2),
  ],
  C: [
    single("step-up", 3, "Reps per leg. Add a light backpack only if bodyweight reps are steady."),
    main("backpack-romanian-deadlift", 3),
    main("push-up", 3, PUSHUP_FALLBACK),
    main("backpack-row", 3, "Reps per arm."),
    core("dead-bug", 2),
    acc("biceps-curl", 2),
  ],
  mobility: mobilityFull(),
};

const developGym: Sessions = {
  A: [
    main("goblet-squat", 3),
    main("dumbbell-romanian-deadlift", 3),
    main("dumbbell-bench-press", 3),
    main("lat-pulldown", 3),
    hold("plank", 2, 30, 45),
    acc("calf-raise", 2),
    acc("triceps-extension", 2, LIGHT),
  ],
  B: [
    main("leg-press", 3),
    main("hip-thrust", 3),
    main("dumbbell-overhead-press", 3),
    main("seated-cable-row", 3),
    hold("side-plank", 2, 15, 25, "Seconds per side. Bent-knee version is fine."),
    acc("lateral-raise", 2),
  ],
  C: [
    single("split-squat", 3),
    main("dumbbell-romanian-deadlift", 3),
    main("machine-chest-press", 3),
    main("dumbbell-row", 3, "Reps per arm."),
    core("dead-bug", 2),
    acc("biceps-curl", 2),
  ],
  mobility: mobilityFull(),
};

// ───────────────────────── Phase 4: PROGRESS ─────────────────────────

const progressHome: Sessions = {
  A: [
    main("goblet-squat", 3),
    main("backpack-romanian-deadlift", 3),
    main("push-up", 3, PUSHUP_FALLBACK),
    main("table-row", 3, TABLE + " Straighten the legs to make it harder only when the logged reps allow."),
    hold("plank", 2, 30, 60),
    acc("calf-raise", 2),
    acc("triceps-extension", 2),
  ],
  B: [
    single("split-squat", 3),
    main("hip-thrust", 3),
    item("pike-push-up", 2, 6, 10, 90, "New movement: shallow range first. Use incline push-ups if shoulders complain."),
    main("backpack-row", 3, "Reps per arm."),
    hold("side-plank", 2, 20, 30, "Seconds per side."),
    acc("lateral-raise", 2),
  ],
  C: [
    single("step-up", 3, "Reps per leg."),
    main("backpack-romanian-deadlift", 3),
    main("push-up", 3, PUSHUP_FALLBACK),
    main("backpack-row", 3, "Reps per arm."),
    core("bird-dog", 2),
    acc("biceps-curl", 2),
    acc("band-pull-apart", 2, "Optional: only if you have a light band."),
  ],
  mobility: mobilityFull(),
};

const progressGym: Sessions = {
  A: [
    main("barbell-back-squat", 3, BAR_INTRO),
    main("dumbbell-romanian-deadlift", 3),
    main("dumbbell-bench-press", 3),
    main("lat-pulldown", 3),
    hold("plank", 2, 30, 60),
    acc("calf-raise", 2),
    acc("triceps-extension", 2),
  ],
  B: [
    main("leg-press", 3),
    main("hip-thrust", 3),
    main("dumbbell-overhead-press", 3),
    main("seated-cable-row", 3),
    hold("side-plank", 2, 20, 30, "Seconds per side."),
    acc("lateral-raise", 2),
  ],
  C: [
    single("split-squat", 3),
    main("dumbbell-romanian-deadlift", 3),
    main("machine-chest-press", 3),
    item("assisted-pull-up", 2, 6, 10, 120, "New movement: use plenty of assistance. Lat pulldown is a fine substitute."),
    main("dumbbell-row", 2, "Reps per arm."),
    core("bird-dog", 2),
    acc("biceps-curl", 2),
  ],
  mobility: mobilityFull(),
};

// ───────────────────────── Phase 5: CONSOLIDATE ─────────────────────────

const FOURTH_SET = "The 4th set is optional: do it only if the first three were all at RPE 8 or below with good technique.";

const consolidateHome: Sessions = {
  A: [
    main("goblet-squat", 4, FOURTH_SET),
    main("backpack-romanian-deadlift", 3),
    main("push-up", 3, PUSHUP_FALLBACK),
    main("table-row", 4, TABLE + " " + FOURTH_SET),
    hold("plank", 2, 30, 60),
    acc("calf-raise", 2),
    acc("triceps-extension", 2),
  ],
  B: [
    single("split-squat", 3),
    main("hip-thrust", 3),
    item("pike-push-up", 3, 6, 10, 90, "Use incline push-ups if shoulders complain."),
    main("backpack-row", 3, "Reps per arm."),
    hold("side-plank", 2, 20, 35, "Seconds per side."),
    acc("lateral-raise", 2),
  ],
  C: [
    single("step-up", 3, "Reps per leg."),
    main("backpack-romanian-deadlift", 3),
    main("push-up", 4, PUSHUP_FALLBACK + " " + FOURTH_SET),
    main("backpack-row", 3, "Reps per arm."),
    core("dead-bug", 2),
    acc("biceps-curl", 2),
    acc("band-pull-apart", 2, "Optional: only if you have a light band."),
  ],
  mobility: mobilityFull(),
};

const consolidateGym: Sessions = {
  A: [
    main("barbell-back-squat", 4, "Goblet squat remains a valid choice. " + FOURTH_SET),
    main("dumbbell-romanian-deadlift", 3),
    main("dumbbell-bench-press", 3),
    main("lat-pulldown", 4, FOURTH_SET),
    hold("plank", 2, 30, 60),
    acc("calf-raise", 2),
    acc("triceps-extension", 2),
  ],
  B: [
    main("leg-press", 3),
    main("hip-thrust", 3),
    main("dumbbell-overhead-press", 3),
    main("seated-cable-row", 3),
    hold("side-plank", 2, 20, 35, "Seconds per side."),
    acc("lateral-raise", 2),
  ],
  C: [
    single("split-squat", 3),
    main("dumbbell-romanian-deadlift", 3),
    main("dumbbell-bench-press", 4, FOURTH_SET),
    item("assisted-pull-up", 3, 6, 10, 120, "Lat pulldown is a fine substitute."),
    main("dumbbell-row", 2, "Reps per arm."),
    core("dead-bug", 2),
    acc("biceps-curl", 2),
  ],
  mobility: mobilityFull(),
};

// ───────────────────────── Guidance text ─────────────────────────

const PROGRESSION_RULE =
  "Progress is earned from your log, not from the calendar. Increase the load (or move to the harder variation) on an exercise only when, in two consecutive sessions, you completed every set at the top of the rep range with good technique, rated the effort RPE 8 or lower, and had no pain. Then make the smallest increase available (about 1–2 kg, one extra book or bottle, or a slightly lower incline). If those conditions are not met, repeat the same load. A new week or a new month is never a reason to add weight.";

const sessions = (home: Sessions, gym: Sessions): Record<TrainingMode, Sessions> => ({ home, gym });

// ───────────────────────── Phases ─────────────────────────

export const programPhases: ProgramPhase[] = [
  {
    month: 1,
    name: "FOUNDATION",
    goals: [
      "Learn safe technique for the squat, hinge, push, pull and core patterns.",
      "Build the habit of three short full-body sessions per week.",
      "Log every set honestly: reps, load and how hard it felt.",
      "Finish each session feeling you could have done more.",
    ],
    progressionGuidance:
      "This month is about technique, so keep loads light and first add reps within the 8–12 range. " +
      PROGRESSION_RULE,
    effortGuidance:
      "Stay far from failure: stop each set with at least 3–4 good reps left (about RPE 5–6). Two sets per exercise is enough. Every rep should look the same as the first.",
    sessions: sessions(foundationHome, foundationGym),
  },
  {
    month: 2,
    name: "BUILD",
    goals: [
      "Move to three sets on the main squat, hinge, push and pull exercises if recovery is good.",
      "Introduce slightly harder variations such as knee push-ups, split squats and goblet squats.",
      "Keep technique identical as the work increases.",
      "Keep recovery habits steady: sleep, regular meals and easy walking.",
    ],
    progressionGuidance:
      "If the third set makes you noticeably sore or tired for more than two days, go back to two sets for a week. " +
      PROGRESSION_RULE,
    effortGuidance:
      "Stop each set with about 3 reps left (RPE 6–7). The last rep should be no slower or shakier than the first few.",
    sessions: sessions(buildHome, buildGym),
  },
  {
    month: 3,
    name: "DEVELOP",
    goals: [
      "Develop strength in the 8–12 rep range with three sets on main lifts.",
      "Introduce full push-ups (home) and more free-weight pressing (gym) where the log shows readiness.",
      "Add side planks and a small amount of arm and shoulder accessory work.",
      "Review the log every two weeks to see which exercises are ready to progress.",
    ],
    progressionGuidance:
      "A harder variation is treated like a load increase: switch only when the easier one meets the rule below, and keep the easier one if it does not. " +
      PROGRESSION_RULE,
    effortGuidance:
      "Stop each set with 2–3 reps left (RPE 7). Accessories stay easy at RPE 6–7. No set should be taken to failure.",
    sessions: sessions(developHome, developGym),
  },
  {
    month: 4,
    name: "PROGRESS",
    goals: [
      "Continue small, log-justified increases on the main lifts.",
      "Introduce one new demanding movement per mode (pike push-up at home; optional barbell squat and assisted pull-up in the gym) at very easy effort.",
      "Watch for accumulated fatigue and respond early.",
      "Keep three sessions per week consistent.",
    ],
    progressionGuidance:
      "New movements start light and are optional; staying with the previous variation is always acceptable. If fatigue accumulates (poor sleep, persistent soreness, reps dropping across two sessions, low motivation), take an optional lighter recovery week: keep the same exercises but do two sets at roughly 80–90% of the usual load, then resume. " +
      PROGRESSION_RULE,
    effortGuidance:
      "Main lifts: stop with about 2 reps left (RPE 7–8). New movements: RPE 6 at most. Never above RPE 8.",
    sessions: sessions(progressHome, progressGym),
  },
  {
    month: 5,
    name: "CONSOLIDATE",
    goals: [
      "Consolidate technique at the loads you have reached rather than chasing new ones.",
      "Use an optional fourth set on one main lift per session when recovery allows.",
      "Keep every set at RPE 8 or below with consistent form.",
      "Maintain the recovery routine and the optional lighter week when needed.",
    ],
    progressionGuidance:
      "Four sets is the maximum and is optional; drop back to three whenever recovery, sleep or appetite suffers. The lighter recovery week from month 4 remains available at any time. " +
      PROGRESSION_RULE,
    effortGuidance:
      "Main lifts: stop with about 2 reps left (RPE 7–8). If a set reaches RPE 9, end that exercise for the day and keep the same load next time.",
    sessions: sessions(consolidateHome, consolidateGym),
  },
  {
    month: 6,
    name: "EVALUATE",
    goals: [
      "Return to three sets and train with your best technique.",
      "Compare the log with month 1: loads, reps, variations and how sessions feel.",
      "Note which exercises progressed and which stalled, without testing one-rep maximums.",
      "Decide the next block with realistic expectations, and with professional advice if weight or health is not moving as hoped.",
    ],
    progressionGuidance:
      "Evaluation means reviewing the log, not maximal testing; do not attempt one-rep maximums. Changes in strength and body weight vary between people and are not guaranteed. " +
      PROGRESSION_RULE,
    effortGuidance:
      "Stop with 2–3 reps left (RPE 7–8). Quality over quantity: three clean sets on main lifts, two on accessories.",
    sessions: sessions(capSets(consolidateHome, 3), capSets(consolidateGym, 3)),
  },
];

// ───────────────────────── Recovery ─────────────────────────

export const recoveryGuidance: string[] = [
  "Sleep: aim for a regular 7–9 hours a night; training is only the signal, and recovery mostly happens while you rest.",
  "Recovery days: an easy 15–30 minute walk at a pace where you can talk comfortably is enough. It should leave you fresher, not tired.",
  "Eat regular meals and drink water through the day, especially around training; skipping meals makes recovery and weight gain harder.",
  "Normal soreness is a dull, both-sided muscle ache that appears a day or two after training and fades within about three days. Light movement usually helps.",
  "Pain is different: sharp, sudden, one-sided, in a joint, or getting worse during a set. Stop that exercise, do not push through it, and use an alternative or rest.",
  "Stop exercising and seek medical advice promptly for chest pain or pressure, fainting or severe dizziness, unusual breathlessness, palpitations, or pain or swelling that does not settle within a few days.",
  "This app gives general fitness information, not medical care. If you are underweight, have a health condition, or are unsure whether exercise is safe for you, talk to a doctor before starting and whenever something worries you.",
];
