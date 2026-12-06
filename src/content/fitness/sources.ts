import type { ResearchSource } from "../types";

/**
 * Evidence base for the ELEVATE fitness and nutrition content.
 *
 * Every entry records only what was read on 2026-12-05. `verificationNote` states exactly which page or
 * record was opened. The user is an underweight novice (BMI about 17.1); most of the peer-reviewed evidence
 * comes from healthy, normal-weight and often resistance-trained adults, so it is applied indirectly and
 * conservatively, and never as a substitute for medical or dietitian advice.
 */
export const researchSources: ResearchSource[] = [
  {
    id: "nhs-weight-gain",
    title: "Healthy ways to gain weight",
    authors: "NHS (National Health Service, UK)",
    year: 2023,
    kind: "official-health-guidance",
    population: "General public (adults) who are underweight or want to gain weight; written for the UK.",
    duration: "Not applicable (public health guidance page; page last reviewed 28 March 2023, next review due 28 March 2026).",
    findings: [
      "Advises gaining weight gradually by adding healthy calories; adults could try adding around 300 to 500 extra calories a day.",
      "Suggests eating smaller meals more often with healthy snacks between meals, adding protein with beans, pulses, fish, eggs and lean meat, and keeping a balanced diet across food groups.",
      "Suggests building muscle with strength training or yoga, and notes exercise can also improve appetite.",
      "Advises not relying on chocolate, cakes and sugary drinks to gain weight, and not filling up on drinks before meals.",
      "Says to speak to a GP if weight was lost suddenly, lost without changing diet or exercise, or if control of food is used to cope with feelings, because this could signal an underlying health condition.",
    ],
    limitations: [
      "General public guidance, not an individual prescription; it gives no protein target, no training programme and no rate of weight gain.",
      "Written for the UK; food examples (cheese, milkshakes, rice pudding) need local substitutes in Bangladesh.",
      "The page's own 'next review due' date (28 March 2026) had passed when it was read.",
    ],
    application:
      "Sets the cautious starting surplus used in the app (about 300 to 500 kcal a day above maintenance, from ordinary foods and extra snacks) and the rule that sudden or unexplained weight loss, or a difficult relationship with food, means seeing a doctor before following any plan.",
    url: "https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/healthy-ways-to-gain-weight/",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The live nhs.uk page could not be opened from this machine (TLS certificate issuer not trusted on this network). The details were confirmed against the Internet Archive capture of the same URL dated 30 November 2026 (web.archive.org/web/20261130010130/). Re-check against the live page when it is reachable.",
  },
  {
    id: "cdc-bmi",
    title: "Adult BMI Categories",
    authors: "Centers for Disease Control and Prevention (CDC)",
    year: 2024,
    kind: "official-health-guidance",
    population: "Adults aged 20 and older (the page directs people aged 2 to 19 to the child and teen BMI percentile calculator).",
    duration: "Not applicable (reference page dated 19 March 2024).",
    findings: [
      "BMI is weight in kilograms divided by the square of height in metres.",
      "For adults 20 and older: underweight is a BMI less than 18.5; healthy weight is 18.5 to less than 25; overweight is 25 to less than 30; obesity is 30 or greater (class 1: 30 to less than 35, class 2: 35 to less than 40, class 3: 40 or greater).",
      "The adult categories are applied regardless of age, sex or race.",
      "BMI is described as a screening measure and one potential health indicator that should be considered with other factors when assessing an individual's health.",
    ],
    limitations: [
      "BMI is a screening measure, not a diagnosis; it does not distinguish muscle from fat or explain why someone is underweight.",
      "The adult cut-offs apply from age 20; the user's age is unconfirmed, and under 20 the CDC uses age- and sex-specific percentiles instead.",
      "This page does not give population-specific cut-offs (for example for South Asian adults).",
    ],
    application:
      "Used to classify the user's starting BMI (about 17.1) as underweight (below 18.5) and to frame 60 kg at about 167.6 cm (BMI about 21.4) as inside the healthy-weight range. Because BMI under 18.5 is a screening flag, the app tells the user to get a medical check before and during the programme.",
    url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The live cdc.gov page could not be opened from this machine (TLS certificate issuer not trusted on this network). The category table, age range and screening caveat were confirmed against the Internet Archive capture of the same URL dated 26 November 2026 (web.archive.org/web/20261126121029/). Re-check against the live page when it is reachable.",
  },
  {
    id: "iraki-2019",
    title: "Nutrition Recommendations for Bodybuilders in the Off-Season: A Narrative Review",
    authors: "Iraki J, Fitschen P, Espinar S, Helms E",
    year: 2019,
    kind: "peer-reviewed",
    population: "Natural bodybuilders in the off-season (muscle-gain) phase; recommendations are split into novice/intermediate and advanced.",
    duration: "Not applicable (narrative review; Sports (Basel) 7(7):154).",
    findings: [
      "Recommends a hyper-energetic diet of roughly 10-20% above maintenance, with a target weight gain of about 0.25-0.5% of body weight per week for novice/intermediate bodybuilders; advanced bodybuilders should be more conservative.",
      "Recommends protein of 1.6-2.2 g/kg/day, about 0.40-0.55 g/kg per meal, spread evenly over 3-6 meals including within 1-2 hours before and after training.",
      "Recommends moderate fat (0.5-1.5 g/kg/day), with the remaining calories from carbohydrate (at least 3-5 g/kg/day) to support resistance exercise.",
      "Notes creatine monohydrate (3-5 g/day), caffeine, beta-alanine and citrulline malate might yield ergogenic effects.",
    ],
    limitations: [
      "A narrative review, not a systematic review or trial; recommendations reflect the authors' synthesis.",
      "Written for bodybuilders who already train and are not underweight; it does not study underweight novices, so it is indirect evidence for this user.",
      "Percent-of-body-weight targets are small in absolute terms at 48 kg (about 0.12-0.24 kg per week); the user's six-month goal implies a faster rate than this range, which is a reason to treat the goal as flexible.",
    ],
    application:
      "Supports a modest surplus and a weekly weight-gain check rather than force-feeding, the 1.6-2.0 g/kg protein range used in the app (inside the review's 1.6-2.2 range), and spreading protein across the day's meals and snacks. Supplements are not required by the app.",
    url: "https://doi.org/10.3390/sports7070154",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The DOI resolves to mdpi.com, which could not be opened from this machine (TLS certificate issuer not trusted). Title, authors, journal, year and abstract were confirmed against the Europe PMC record (PMID 31247944, PMCID PMC6680710). Only the abstract was read, not the full text.",
  },
  {
    id: "morton-2018",
    title:
      "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
    authors:
      "Morton RW, Murphy KT, McKellar SR, Schoenfeld BJ, Henselmans M, Helms E, Aragon AA, Devries MC, Banfield L, Krieger JW, Phillips SM",
    year: 2018,
    kind: "peer-reviewed",
    population: "Healthy adults in randomised controlled trials of resistance training with dietary protein supplementation: 49 studies, 1863 participants, trained and untrained, younger and older.",
    duration: "Included trials had resistance training lasting at least 6 weeks (Br J Sports Med 52(6):376-384).",
    findings: [
      "Protein supplementation significantly increased gains in one-repetition-maximum strength (2.49 kg; 95% CI 0.64 to 4.33) and fat-free mass (0.30 kg; 95% CI 0.09 to 0.52) during prolonged resistance training.",
      "Protein supplementation beyond a total intake of about 1.62 g/kg/day produced no further gains in fat-free mass; the full text gives the 95% CI of that break point as 1.03 to 2.20 g/kg/day and says it may be prudent to recommend about 2.2 g/kg/day for those seeking to maximise gains.",
      "The effect on fat-free mass decreased with increasing age and was larger in resistance-trained than in untrained individuals.",
    ],
    limitations: [
      "The average added benefit of extra protein is small (about 0.3 kg of fat-free mass) compared with the effect of training itself, and smaller still in untrained people.",
      "The 1.62 g/kg/day break point has a wide confidence interval (1.03 to 2.20), so it is an estimate, not a threshold.",
      "Participants were healthy adults; underweight people were not studied as a group, so the result is indirect evidence for this user. The authors also note far less work has been done in women than men.",
    ],
    application:
      "Basis for the lower end of the protein target: about 1.6 g/kg/day (about 77 g at 48 kg), with up to 2.0 g/kg/day allowed, from ordinary foods. Because the benefit in novices is small, the app prioritises total energy intake and consistent training over chasing high protein numbers.",
    url: "https://doi.org/10.1136/bjsports-2017-097608",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "Abstract confirmed against the Europe PMC record (PMID 28698222); the break-point confidence interval (1.03 to 2.20) and the '~2.2 g/kg/d' sentence were confirmed in the free full text on PubMed Central (PMC5867436). The publisher page behind the DOI was not opened.",
  },
  {
    id: "helms-2023",
    title:
      "Effect of Small and Large Energy Surpluses on Strength, Muscle, and Skinfold Thickness in Resistance-Trained Individuals: A Parallel Groups Design",
    authors: "Helms ER, Spence AJ, Sousa C, Kreiger J, Taylor S, Oranchuk DJ, Dieter BP, Watkins CM",
    year: 2023,
    kind: "peer-reviewed",
    population: "Resistance-trained lifters with mixed training experience: 21 randomised, 17 completed (sample reduced by COVID-19).",
    duration: "8 weeks of resistance training 3 days per week (Sports Med Open 9(1):102).",
    findings: [
      "Participants were randomised to maintenance energy, a moderate (5%) surplus or a high (15%) surplus.",
      "There was no evidence that group affected muscle thickness or squat 1-RM; the high-surplus group increased bench press 1-RM more than the other groups.",
      "Skinfold thickness increased more with the high surplus than at maintenance, and body-mass change predicted skinfold change (R2 = 0.49) but only weakly predicted biceps thickness change (R2 = 0.24).",
      "The authors conclude that faster body-mass gain (and by proxy larger surpluses) primarily increases the rate of fat gain rather than augmenting strength or muscle thickness.",
    ],
    limitations: [
      "Very small sample (17 completers across three groups) and only 8 weeks, so estimates are imprecise.",
      "Participants were already resistance-trained and not underweight; an underweight novice may respond differently (and needs to regain body mass, including some fat, for health), so this is indirect evidence.",
      "The authors themselves state the findings are limited to the conditions of this study (moderate volumes, 3 days per week, 8 weeks).",
    ],
    application:
      "Supports keeping the surplus moderate (about 300 to 500 kcal a day) instead of a very large surplus, and adjusting by weekly weight trend. It is not used to argue for a smaller surplus than official guidance suggests, because the user is underweight.",
    url: "https://doi.org/10.1186/s40798-023-00651-y",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The DOI redirects to link.springer.com, which required a cookie/authorisation redirect and was not read. Title, authors, journal, year and abstract were confirmed against the Europe PMC record (PMID 37914977, PMCID PMC10620361). Only the abstract was read; participant sex and exact diet details are therefore not stated here.",
  },
  {
    id: "nhs-strength",
    title: "Strength exercises",
    authors: "NHS (National Health Service, UK)",
    year: 2024,
    kind: "official-health-guidance",
    population: "General public, including people who have not exercised for a while; gentle home exercises, several of them chair-supported.",
    duration: "Not applicable (public health guidance page; page last reviewed 28 February 2024, next review due 28 February 2027).",
    findings: [
      "Describes gentle home strength exercises: sit-to-stand, mini-squats, calf raises, sideways leg lift, leg extension, wall press-up and biceps curls.",
      "Suggests about 5 repetitions for most exercises, 3 sets of 5 to 10 wall press-ups, and 3 sets of 5 biceps curls with each arm using light weights (filled water bottles will do).",
      "Advises building up slowly, gradually increasing repetitions over time, and doing the exercises at least twice a week.",
      "Safety points: use a solid, stable chair without wheels, move slowly and with control, keep the back straight, wear loose comfortable clothing and keep water handy.",
    ],
    limitations: [
      "An entry-level routine aimed at health and mobility, not a muscle-building programme; loads and volumes are low.",
      "Gives no progression scheme beyond gradually adding repetitions.",
    ],
    application:
      "Used for the very first step of the home programme and for exercise descriptions and safety cues (slow controlled movement, stable support, start with few repetitions and build up), which suits an underweight novice who should begin gently.",
    url: "https://www.nhs.uk/live-well/exercise/strength-exercises/",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The live nhs.uk page could not be opened from this machine (TLS certificate issuer not trusted on this network). The details were confirmed against the Internet Archive capture of the same URL dated 4 December 2026 (web.archive.org/web/20261204020942/). Re-check against the live page when it is reachable.",
  },
  {
    id: "who-activity-2020",
    title: "WHO guidelines on physical activity and sedentary behaviour",
    authors: "World Health Organization",
    year: 2020,
    kind: "official-health-guidance",
    population: "All age groups (children, adolescents, adults, older adults), with specific recommendations for pregnant and postpartum women and people living with chronic conditions or disability.",
    duration: "Not applicable (guideline published 2020; ISBN 9789240015128; recommendations are expressed per week).",
    findings: [
      "All adults should undertake 150-300 minutes of moderate-intensity, or 75-150 minutes of vigorous-intensity, aerobic physical activity per week, or an equivalent combination.",
      "Adults should also do muscle-strengthening activities at moderate or greater intensity that involve all major muscle groups on 2 or more days a week (a strong recommendation).",
      "Some physical activity is better than none, and reducing sedentary behaviour is recommended, although evidence was insufficient to set a sedentary-time threshold.",
    ],
    limitations: [
      "Population-level guidance for general health, not a plan for gaining weight or muscle; it does not address underweight adults specifically.",
      "The guideline summary reports no evidence of a dose-response relationship for higher volumes of muscle-strengthening activity, so it does not say how much resistance training is best.",
    ],
    application:
      "Justifies resistance training of all major muscle groups on at least 2 days a week (the app uses 3 non-consecutive sessions) and keeping some light aerobic activity such as walking. For an underweight user the app keeps extra cardio modest so it does not cancel the calorie surplus; that adjustment is the app's own cautious choice, not a WHO statement.",
    url: "https://iris.who.int/handle/10665/336656",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The who.int publication page (who.int/publications/i/item/9789240015128) could not be opened from this machine (TLS certificate issuer not trusted). Title, publisher, date (17 November 2020) and ISBN were confirmed on WHO's official repository (IRIS, handle 10665/336656). The recommendations were confirmed from the peer-reviewed summary of the guideline: Bull FC et al., Br J Sports Med 2020;54(24):1451-1462 (PMID 33239350, PMC7719906). The guideline PDF itself was not read.",
  },
  {
    id: "fct-bangladesh",
    title: "Food Composition Table for Bangladesh",
    authors:
      "Shaheen N, Rahim ATMA, Mohiduzzaman M, Banu CP, Bari ML, Tukun AB, Mannan MA, Bhattacharjee L, Stadlmayr B",
    year: 2013,
    kind: "food-composition-data",
    population: "Foods consumed in Bangladesh.",
    duration: "Not applicable (food composition table; Institute of Nutrition and Food Science and Centre for Advanced Research in Sciences, University of Dhaka).",
    findings: [
      "Listed by FAO/INFOODS on its Asia food composition tables page as the Bangladesh table (2013, English).",
      "INFOODS links a PDF version and an Excel version of the table from that page.",
    ],
    limitations: [
      "Only the INFOODS listing and citation were read for this app; the table's PDF/Excel data were not opened, so no nutrient value in the app is taken from it.",
      "Because of that, local foods such as rui, hilsa, pangas, small fish, chira and jaggery are either represented by the closest USDA record (and labelled as such) or left out.",
    ],
    application:
      "Recorded as the preferred future source for Bangladeshi foods. The current food list uses USDA FoodData Central values instead; replacing the proxy records (rui, hilsa, muri) and adding the omitted local foods from this table is the main planned data improvement.",
    url: "https://www.fao.org/infoods/infoods/tables-and-databases/asia/en/",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The FAO/INFOODS Asia page was opened and the citation (authors, institution, year 2013) confirmed, with its links to FCT_10_2_14_final_version.pdf and FCDB_7_4_14.xlsx on fao.org. The table contents themselves were not read; 'verified' covers the citation and hosting only.",
  },
  {
    id: "usda-fdc",
    title: "USDA FoodData Central",
    authors: "U.S. Department of Agriculture, Agricultural Research Service",
    year: null,
    kind: "food-composition-data",
    population: "Foods as sampled and analysed for the United States food supply (the SR Legacy data type was used for this app).",
    duration: "Not applicable (food composition database; the SR Legacy records used carry a published date of 2019-04-01).",
    findings: [
      "Provides per-100 g energy, protein, total fat and carbohydrate (by difference) for each food record, identified by an FDC ID and, for SR Legacy records, an NDB number.",
      "Every food in the app's food list is computed from one named SR Legacy record; the record name, FDC ID, NDB number and per-100 g figures are stored in each food's sourceRecord.",
    ],
    limitations: [
      "US reference data: Bangladeshi varieties, breeds, fish species and recipes can differ from the US records.",
      "Cooked records contain no added oil, salt or gravy, so real curries and bhajis depend on how much oil is used (oil is listed separately).",
      "Some local foods have no USDA record; rui uses the carp record, hilsa the American shad record, muri a puffed-rice cereal record, roti a commercially prepared chapati record and ghee the anhydrous butter oil record. These are approximations and are labelled in the food names.",
      "Values were read from the FoodData Central search API, which returns figures rounded to about three significant digits.",
    ],
    application:
      "Source of all calorie and macronutrient numbers in the food list and therefore of the meal-template totals. Totals should be read as estimates to within roughly 10 percent at best, good enough for steering a gradual surplus by weekly body-weight trend.",
    url: "https://fdc.nal.usda.gov/",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "The fdc.nal.usda.gov home page was opened, and each record was retrieved by exact description from the official FoodData Central API (api.nal.usda.gov/fdc/v1/foods/search, dataType 'SR Legacy') on 2026-12-05. Individual food detail pages were not opened one by one.",
  },
  {
    id: "jager-2017",
    title: "International Society of Sports Nutrition Position Stand: protein and exercise",
    authors:
      "Jäger R, Kerksick CM, Campbell BI, Cribb PJ, Wells SD, Skwiat TM, Purpura M, Ziegenfuss TN, Ferrando AA, Arent SM, Smith-Ryan AE, Stout JR, Arciero PJ, Ormsbee MJ, Taylor LW, Wilborn CD, Kalman DS, Kreider RB, Willoughby DS, Hoffman JR, Krzykowski JL, Antonio J",
    year: 2017,
    kind: "peer-reviewed",
    population: "Healthy, exercising individuals (position stand of a professional society based on a literature review).",
    duration: "Not applicable (position stand; J Int Soc Sports Nutr 14:20).",
    findings: [
      "For building and maintaining muscle mass, an overall daily protein intake of 1.4-2.0 g/kg/day is stated to be sufficient for most exercising individuals.",
      "General per-serving guidance is 0.25 g of high-quality protein per kg of body weight (or 20-40 g), ideally distributed evenly every 3-4 hours across the day.",
      "Physically active people can obtain their daily protein requirement from whole foods; supplementation is described as a practical option, not a necessity.",
    ],
    limitations: [
      "A position stand from a sports-nutrition society, not a trial; it summarises evidence mostly from healthy, often trained, normal-weight adults.",
      "It does not address underweight individuals or people with medical causes of low weight, so it is indirect evidence for this user.",
    ],
    application:
      "Corroborates the 1.6-2.0 g/kg/day protein range and the choice to reach it with whole foods (eggs, dal, fish, chicken, milk, yogurt) spread over three meals and up to three snacks; at 48 kg, 0.25 g/kg is about 12 g of protein per eating occasion as a minimum worth aiming for.",
    url: "https://doi.org/10.1186/s12970-017-0177-8",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "Title, authors, journal, year and abstract confirmed against the Europe PMC record (PMID 28642676, PMCID PMC5477153). Only the abstract was read; the publisher page behind the DOI was not opened.",
  },
  {
    id: "schoenfeld-2016",
    title: "Effects of Resistance Training Frequency on Measures of Muscle Hypertrophy: A Systematic Review and Meta-Analysis",
    authors: "Schoenfeld BJ, Ogborn D, Krieger JW",
    year: 2016,
    kind: "peer-reviewed",
    population: "Human participants without chronic disease or injury in experimental trials that directly compared weekly resistance-training frequencies (10 studies).",
    duration: "Included trials lasted at least 4 weeks (Sports Med 46(11):1689-1697).",
    findings: [
      "Higher training frequency was associated with a greater hypertrophy effect size than lower frequency (0.49 vs 0.30).",
      "On a volume-equated basis, training a muscle group twice a week promoted superior hypertrophic outcomes to once a week.",
      "The authors infer that major muscle groups should be trained at least twice a week to maximise growth; whether three times is better than twice remained undetermined.",
    ],
    limitations: [
      "Only 10 studies; some planned analyses could not be carried out because of inadequate sample size.",
      "Does not establish that three sessions per muscle per week beat two, and the included participants were not underweight novices specifically, so the evidence is indirect for this user.",
    ],
    application:
      "Supports full-body sessions (A/B/C) on three non-consecutive days so each major muscle group is trained at least twice a week with modest work per session, rather than a once-a-week body-part split.",
    url: "https://doi.org/10.1007/s40279-016-0543-8",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "Title, authors, journal, year and abstract confirmed against the Europe PMC record (PMID 27102172). Only the abstract was read; the publisher page behind the DOI was not opened.",
  },
  {
    id: "schoenfeld-2017",
    title: "Dose-response relationship between weekly resistance training volume and increases in muscle mass: A systematic review and meta-analysis",
    authors: "Schoenfeld BJ, Ogborn D, Krieger JW",
    year: 2017,
    kind: "peer-reviewed",
    population: "Participants of resistance-training studies comparing weekly set volumes: 34 treatment groups from 15 studies.",
    duration: "Not stated in the abstract (J Sports Sci 35(11):1073-1082).",
    findings: [
      "Weekly sets as a continuous variable had a significant effect on muscle-size change; each additional weekly set was associated with an effect-size increase of 0.023 (about 0.37% extra gain).",
      "Higher versus lower volume within studies differed by an effect size of 0.241 (about a 3.9% difference in gain).",
      "Comparing fewer than 5, 5-9 and 10 or more weekly sets per muscle showed only a trend (P = 0.074); the authors describe a graded dose-response relationship.",
    ],
    limitations: [
      "The three-category comparison did not reach statistical significance, and the abstract does not define an upper limit beyond which more volume stops helping.",
      "Only the abstract was read, so participant training status and study durations are not stated here; the result is not specific to underweight novices and says nothing about recovery when energy intake is low.",
    ],
    application:
      "Used to justify starting with low weekly volume (a few sets per muscle group) and adding sets gradually across the six months, since more volume helps on average but each extra set adds little; for an underweight novice, recovery and appetite set the pace.",
    url: "https://doi.org/10.1080/02640414.2016.1210197",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "Title, authors, journal, year and abstract confirmed against the Europe PMC record (PMID 27433992). Only the abstract was read; the publisher page behind the DOI was not opened.",
  },
  {
    id: "acsm-2009",
    title: "American College of Sports Medicine position stand. Progression models in resistance training for healthy adults",
    authors: "American College of Sports Medicine",
    year: 2009,
    kind: "peer-reviewed",
    population: "Healthy adults, with separate recommendations for novice (untrained or returning after several years), intermediate (about 6 months of consistent training) and advanced trainees.",
    duration: "Not applicable (position stand; Med Sci Sports Exerc 41(3):687-708).",
    findings: [
      "For novices, loads corresponding to an 8-12 repetition maximum are recommended.",
      "A 2-10% increase in load is recommended when the individual can perform the current workload for one to two repetitions over the desired number.",
      "Recommended training frequency is 2-3 days per week for novices, 3-4 for intermediate and 4-5 for advanced trainees.",
      "For hypertrophy, emphasis on the 6-12 RM zone with 1- to 2-minute rest periods at a moderate velocity is recommended, with multiple-joint exercises emphasised and large muscle groups trained before small ones.",
    ],
    limitations: [
      "Published in 2009, so it predates more recent evidence on volume, frequency and training close to failure.",
      "Written for healthy adults in general; it does not address underweight individuals, and the stand itself says recommendations must be applied in the context of the individual's goals, physical capacity and training status.",
    ],
    application:
      "Source of the app's novice structure: 2-3 sessions a week, mostly 8-12 repetitions, multi-joint exercises first, and the progression rule of adding a small amount of load (2-10%) only after exceeding the rep target by one to two repetitions with good form. The app applies this conservatively and leaves reps in reserve in early months.",
    url: "https://doi.org/10.1249/MSS.0b013e3181915670",
    accessed: "2026-12-05",
    verified: true,
    verificationNote:
      "Title, journal, year and abstract confirmed against the Europe PMC record (PMID 19204579). Only the abstract was read; the publisher page behind the DOI was not opened.",
  },
];
