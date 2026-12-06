import type { MealTemplate } from "../types";

/**
 * Day templates built only from food ids in foods.ts.
 *
 * Totals are NOT stored here: the app computes them from foods.ts and scales them to the user's target.
 * As designed (all optional snacks included) each day lands very roughly at 2,400-2,550 kcal and
 * 95-96 g protein using the USDA-based values in foods.ts; without the optional snacks a day is roughly
 * 1,900-2,050 kcal. Cooking oil is listed explicitly because the cooked food records contain no added fat.
 */
export const mealTemplates: MealTemplate[] = [
  {
    id: "day-1",
    name: "Day 1",
    meals: [
      {
        slot: "breakfast",
        optional: false,
        items: [
          { foodId: "roti-atta", servings: 2 },
          { foodId: "egg-omelet", servings: 1 },
          { foodId: "mixed-vegetables-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 0.5 },
        ],
        alternative: [
          { foodId: "bread-white", servings: 2 },
          { foodId: "egg-boiled", servings: 1 },
          { foodId: "banana", servings: 1 },
        ],
      },
      {
        slot: "morning-snack",
        optional: true,
        items: [
          { foodId: "banana", servings: 1 },
          { foodId: "peanuts-roasted", servings: 1 },
        ],
        alternative: [
          { foodId: "muri-puffed-rice", servings: 1 },
          { foodId: "peanuts-roasted", servings: 1 },
        ],
      },
      {
        slot: "lunch",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "masoor-dal-raw", servings: 0.5 },
          { foodId: "rui-fish-cooked", servings: 1 },
          { foodId: "spinach-cooked", servings: 1 },
          { foodId: "mustard-oil", servings: 1 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "masoor-dal-raw", servings: 1 },
          { foodId: "egg-boiled", servings: 2 },
          { foodId: "spinach-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "afternoon-snack",
        optional: true,
        items: [
          { foodId: "milk-whole", servings: 1 },
          { foodId: "dates", servings: 1 },
        ],
        alternative: [
          { foodId: "milk-powder-whole", servings: 1 },
          { foodId: "banana", servings: 1 },
        ],
      },
      {
        slot: "dinner",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "egg-boiled", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "pumpkin-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "masoor-dal-raw", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "evening-snack",
        optional: true,
        items: [{ foodId: "yogurt-plain", servings: 1 }],
        alternative: [{ foodId: "banana", servings: 1 }],
      },
    ],
  },
  {
    id: "day-2",
    name: "Day 2",
    meals: [
      {
        slot: "breakfast",
        optional: false,
        items: [
          { foodId: "oats-dry", servings: 1.5 },
          { foodId: "milk-whole", servings: 1 },
          { foodId: "banana", servings: 1 },
          { foodId: "peanut-butter", servings: 0.5 },
        ],
        alternative: [
          { foodId: "semolina-dry", servings: 1.5 },
          { foodId: "milk-whole", servings: 1 },
          { foodId: "banana", servings: 1 },
        ],
      },
      {
        slot: "morning-snack",
        optional: true,
        items: [
          { foodId: "bread-white", servings: 1 },
          { foodId: "egg-boiled", servings: 1 },
        ],
        alternative: [
          { foodId: "muri-puffed-rice", servings: 1 },
          { foodId: "peanuts-roasted", servings: 1 },
        ],
      },
      {
        slot: "lunch",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "chicken-curry-cut-cooked", servings: 1 },
          { foodId: "bottle-gourd-cooked", servings: 1 },
          { foodId: "mixed-vegetables-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "egg-boiled", servings: 2 },
          { foodId: "lentils-cooked", servings: 1 },
          { foodId: "mixed-vegetables-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "afternoon-snack",
        optional: true,
        items: [{ foodId: "chola-cooked", servings: 1 }],
        alternative: [{ foodId: "peanuts-roasted", servings: 1 }],
      },
      {
        slot: "dinner",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "masoor-dal-raw", servings: 0.5 },
          { foodId: "eggplant-cooked", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "mustard-oil", servings: 1 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "masoor-dal-raw", servings: 0.5 },
          { foodId: "egg-omelet", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "evening-snack",
        optional: true,
        items: [{ foodId: "mango", servings: 1 }],
        alternative: [{ foodId: "banana", servings: 1 }],
      },
    ],
  },
  {
    id: "day-3",
    name: "Day 3",
    meals: [
      {
        slot: "breakfast",
        optional: false,
        items: [
          { foodId: "roti-atta", servings: 2 },
          { foodId: "chola-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 0.5 },
        ],
        alternative: [
          { foodId: "bread-white", servings: 2 },
          { foodId: "peanut-butter", servings: 1 },
        ],
      },
      {
        slot: "morning-snack",
        optional: true,
        items: [
          { foodId: "milk-whole", servings: 1 },
          { foodId: "muri-puffed-rice", servings: 1 },
        ],
        alternative: [
          { foodId: "milk-powder-whole", servings: 1 },
          { foodId: "muri-puffed-rice", servings: 1 },
        ],
      },
      {
        slot: "lunch",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "tilapia-cooked", servings: 1 },
          { foodId: "masoor-dal-raw", servings: 0.5 },
          { foodId: "amaranth-leaves-cooked", servings: 1 },
          { foodId: "mustard-oil", servings: 1 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "egg-boiled", servings: 2 },
          { foodId: "masoor-dal-raw", servings: 0.5 },
          { foodId: "amaranth-leaves-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "afternoon-snack",
        optional: true,
        items: [
          { foodId: "banana", servings: 1 },
          { foodId: "peanuts-roasted", servings: 1 },
        ],
        alternative: [
          { foodId: "sweet-potato-boiled", servings: 1 },
          { foodId: "peanuts-roasted", servings: 1 },
        ],
      },
      {
        slot: "dinner",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "egg-omelet", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "bottle-gourd-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "mung-dal-cooked", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "evening-snack",
        optional: true,
        items: [{ foodId: "mango", servings: 1 }],
        alternative: [{ foodId: "guava", servings: 1 }],
      },
    ],
  },
  {
    id: "day-4",
    name: "Day 4",
    meals: [
      {
        slot: "breakfast",
        optional: false,
        items: [
          { foodId: "semolina-dry", servings: 1.5 },
          { foodId: "milk-whole", servings: 1 },
          { foodId: "ghee", servings: 1 },
          { foodId: "dates", servings: 1 },
        ],
        alternative: [
          { foodId: "oats-dry", servings: 1.5 },
          { foodId: "milk-whole", servings: 1 },
          { foodId: "banana", servings: 1 },
        ],
      },
      {
        slot: "morning-snack",
        optional: true,
        items: [
          { foodId: "egg-boiled", servings: 1 },
          { foodId: "banana", servings: 1 },
        ],
        alternative: [
          { foodId: "peanuts-roasted", servings: 1 },
          { foodId: "banana", servings: 1 },
        ],
      },
      {
        slot: "lunch",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "beef-braised", servings: 1 },
          { foodId: "mixed-vegetables-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 0.5 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 2 },
          { foodId: "chicken-curry-cut-cooked", servings: 1 },
          { foodId: "mixed-vegetables-cooked", servings: 1 },
          { foodId: "soybean-oil", servings: 1 },
        ],
      },
      {
        slot: "afternoon-snack",
        optional: true,
        items: [
          { foodId: "muri-puffed-rice", servings: 1 },
          { foodId: "coconut-fresh", servings: 1 },
        ],
        alternative: [
          { foodId: "muri-puffed-rice", servings: 1 },
          { foodId: "peanuts-roasted", servings: 1 },
        ],
      },
      {
        slot: "dinner",
        optional: false,
        items: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "hilsa-cooked", servings: 0.5 },
          { foodId: "spinach-cooked", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "mustard-oil", servings: 0.5 },
        ],
        alternative: [
          { foodId: "rice-parboiled-cooked", servings: 1.5 },
          { foodId: "egg-boiled", servings: 2 },
          { foodId: "spinach-cooked", servings: 1 },
          { foodId: "potato-boiled", servings: 1 },
          { foodId: "mustard-oil", servings: 0.5 },
        ],
      },
      {
        slot: "evening-snack",
        optional: true,
        items: [{ foodId: "guava", servings: 1 }],
        alternative: [{ foodId: "yogurt-plain", servings: 1 }],
      },
    ],
  },
];

/**
 * Starting framework for the nutrition targets. Each note names the source id (see sources.ts) it rests on.
 * These are starting points, not prescriptions.
 */
export const nutritionFramework = {
  surplusKcal: [300, 500] as const,
  proteinGPerKg: [1.6, 2.0] as const,
  notes: [
    "[cdc-bmi] [nhs-weight-gain] A BMI below 18.5 is classed as underweight and BMI is only a screening measure, so every number here is a starting point pending advice from a doctor or dietitian. See a doctor first if weight was lost suddenly or without a change in diet or exercise, or if eating is used to cope with feelings.",
    "[nhs-weight-gain] Gain gradually by adding around 300 to 500 kcal a day above what currently keeps weight stable, using ordinary meals plus snacks between meals rather than sweets and sugary drinks.",
    "[iraki-2019] [helms-2023] A modest surplus with a weekly weight check is preferred over a very large one: the off-season review suggests about 0.25-0.5% of body weight per week for novices, and in a small 8-week trial of trained lifters larger surpluses mainly added fat. Both sources studied people who were not underweight, so if weight is not rising after two to three weeks, add food in small steps rather than treating these as limits.",
    "[morton-2018] [jager-2017] Protein target 1.6-2.0 g per kg per day (about 77-96 g at 48 kg). Extra gains from protein levelled off around 1.6 g/kg/day in a meta-analysis (95% CI 1.03 to 2.20), and the ISSN position stand considers 1.4-2.0 g/kg/day sufficient for most exercising people, so there is no need to go higher.",
    "[jager-2017] [iraki-2019] Spread protein over the day's meals and snacks (eggs, dal, fish, chicken, milk, yogurt, peanuts) instead of one large serving; whole foods are enough and supplements are optional.",
    "[usda-fdc] [fct-bangladesh] Calories and macros come from US reference records (some local foods use the closest available record and no added cooking fat is included except the oil listed), so treat totals as estimates and steer by the weekly trend in body weight, not by the exact numbers.",
  ],
};
