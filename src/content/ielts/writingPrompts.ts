import type { WritingPrompt } from "../types";

/**
 * ELEVATE original IELTS-style Writing prompts with model answers.
 * All data in the Task 1 visuals is invented for practice and refers to fictional places.
 * Model answers are illustrations of strong writing; they carry no official band score.
 */

const T1_RUBRIC =
  "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.";

const T2_RUBRIC =
  "Give reasons for your answer and include any relevant examples from your own knowledge or experience.";

export const writingPrompts: WritingPrompt[] = [
  // ───────────────────────── Task 1 ─────────────────────────
  {
    id: "wt1-01",
    task: 1,
    category: "line",
    prompt: `The graph below shows the average number of passengers per day (in thousands) using three types of public transport in the fictional city of Norhaven between 2000 and 2020.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "line",
      title: "Daily public transport passengers in Norhaven, 2000–2020 (fictional data)",
      unit: "thousand passengers per day",
      xKey: "year",
      series: ["Bus", "Tram", "Ferry"],
      data: [
        { year: "2000", Bus: 120, Tram: 20, Ferry: 15 },
        { year: "2005", Bus: 110, Tram: 35, Ferry: 16 },
        { year: "2010", Bus: 95, Tram: 60, Ferry: 14 },
        { year: "2015", Bus: 80, Tram: 85, Ferry: 15 },
        { year: "2020", Bus: 70, Tram: 100, Ferry: 15 },
      ],
    },
    modelAnswer: `The line graph illustrates how many people travelled each day by bus, tram and ferry in the city of Norhaven over a twenty-year period, from 2000 to 2020.

Overall, bus use declined steadily while tram travel rose dramatically, so that trams had replaced buses as the most popular form of transport by the end of the period. Ferry use, by contrast, remained low and virtually unchanged.

In 2000, buses were by far the dominant mode, carrying 120,000 passengers a day, six times the figure for trams (20,000). Over the following two decades, however, bus numbers fell consistently, dropping to 95,000 in 2010 and reaching a low of 70,000 in 2020.

Tram passengers followed the opposite trend. Their number tripled to 60,000 by 2010 and continued to climb, overtaking buses in 2015 (85,000 against 80,000) and peaking at 100,000 in the final year. Meanwhile, the ferry attracted only around 15,000 daily passengers throughout, fluctuating by no more than 2,000 during the entire period.`,
    modelNotes: [
      "Task Achievement: the overview comes straight after the introduction and identifies the three key trends (bus down, tram up and overtaking, ferry flat) without quoting figures.",
      "Task Achievement: data is selected, not listed. Start, mid-point, crossover and end values are reported, and comparisons such as 'six times the figure' and 'tripled' add analysis.",
      "Coherence and Cohesion: one body paragraph per trend, linked by 'however', 'the opposite trend', 'meanwhile' and 'by contrast'.",
      "Lexical Resource: precise trend language ('declined steadily', 'rose dramatically', 'peaking at', 'virtually unchanged') is used without repetition.",
      "Grammatical Range and Accuracy: past perfect for a completed change ('had replaced'), participle clauses ('carrying…', 'dropping…', 'overtaking…') and accurate past simple throughout.",
    ],
  },
  {
    id: "wt1-02",
    task: 1,
    category: "bar",
    prompt: `The chart below shows the percentage of adults in four fictional towns who took regular exercise in 2010 and 2020.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "bar",
      title: "Adults taking regular exercise in four towns, 2010 and 2020 (fictional data)",
      unit: "% of adults",
      xKey: "town",
      series: ["2010", "2020"],
      data: [
        { town: "Aldmoor", "2010": 32, "2020": 48 },
        { town: "Calder Bay", "2010": 45, "2020": 47 },
        { town: "Fenhurst", "2010": 28, "2020": 41 },
        { town: "Stonewick", "2010": 38, "2020": 30 },
      ],
    },
    modelAnswer: `The bar chart compares the proportion of adults who exercised regularly in four towns, namely Aldmoor, Calder Bay, Fenhurst and Stonewick, in two separate years, 2010 and 2020.

Overall, participation rose in three of the four towns, with Stonewick being the only place to record a decline. Calder Bay had the highest figure at the start, but it had been narrowly overtaken by Aldmoor by 2020.

In 2010, Calder Bay led with 45% of adults exercising regularly, followed by Stonewick at 38%. The figures for Aldmoor and Fenhurst were noticeably lower, at 32% and 28% respectively.

A decade later, the picture had changed considerably. Aldmoor experienced the largest increase, of 16 percentage points, to reach 48%, the highest level of any town in either year. Fenhurst also saw substantial growth, climbing to 41%, whereas Calder Bay rose only marginally, to 47%. In contrast, the proportion in Stonewick fell by 8 points to 30%, which meant that the town dropped from second place to last.`,
    modelNotes: [
      "Task Achievement: the overview states the general direction (three rises, one fall) and the change in ranking, which are the main features of this chart.",
      "Coherence and Cohesion: the body is organised by year (2010, then 2020), so the reader can follow the change easily; 'respectively', 'whereas' and 'in contrast' make comparisons explicit.",
      "Task Achievement: every town is covered and all key figures are accurate, with calculated differences ('16 percentage points', 'fell by 8 points') showing real comparison.",
      "Lexical Resource: varied ways of expressing proportion and change ('the proportion of adults', 'participation', 'rose only marginally', 'substantial growth').",
      "Grammatical Range and Accuracy: past perfect passive ('had been narrowly overtaken'), a 'with + -ing' clause and a relative clause ('which meant that…') are all controlled accurately.",
    ],
  },
  {
    id: "wt1-03",
    task: 1,
    category: "pie",
    prompt: `The pie charts below show how households in the fictional country of Meridia divided their spending among six categories in 1990 and 2020.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "pie",
      title: "Household spending in Meridia by category, 1990 and 2020 (fictional data)",
      unit: "% of household spending",
      xKey: "category",
      series: ["1990", "2020"],
      data: [
        { category: "Housing", "1990": 22, "2020": 34 },
        { category: "Food", "1990": 30, "2020": 18 },
        { category: "Transport", "1990": 15, "2020": 14 },
        { category: "Leisure", "1990": 8, "2020": 16 },
        { category: "Clothing", "1990": 10, "2020": 5 },
        { category: "Other", "1990": 15, "2020": 13 },
      ],
    },
    modelAnswer: `The two pie charts compare the way in which household spending in Meridia was divided among six categories in 1990 and 2020.

Overall, housing replaced food as the largest area of expenditure, and the share devoted to leisure doubled. Spending on food and clothing, meanwhile, shrank considerably, while the remaining categories changed very little.

In 1990, food accounted for the biggest proportion of the household budget, at 30%, followed by housing at 22%. By 2020, these positions had been reversed: housing had grown to just over a third of all spending (34%), whereas food had fallen to 18%. Clothing showed a similar downward trend, halving from 10% to only 5%. Interestingly, housing and food together made up exactly the same share, 52%, in both years.

By contrast, leisure became far more significant, rising from 8%, the smallest share in 1990, to 16% three decades later. Transport remained almost unchanged, at 15% and 14% respectively, and the proportion spent on other items dipped slightly, from 15% to 13%.`,
    modelNotes: [
      "Task Achievement: the overview picks out the most striking changes (housing overtakes food; leisure doubles) and groups the stable categories together.",
      "Coherence and Cohesion: categories are grouped logically, with the two that swapped places and the other falling category first, then the rising and stable ones, instead of going round each pie in order.",
      "Lexical Resource: a good range of proportion language ('accounted for', 'just over a third', 'halving', 'the smallest share', 'dipped slightly').",
      "Grammatical Range and Accuracy: 'By 2020' is correctly followed by the past perfect ('had been reversed', 'had grown', 'had fallen'), and appositive phrases are punctuated accurately.",
    ],
  },
  {
    id: "wt1-04",
    task: 1,
    category: "table",
    prompt: `The table below gives information about four fictional universities in 2023.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "table",
      title: "Four universities compared, 2023 (fictional data)",
      xKey: "university",
      series: [
        "Students (thousands)",
        "International students (%)",
        "Graduates employed within six months (%)",
      ],
      data: [
        {
          university: "Ashford",
          "Students (thousands)": 12,
          "International students (%)": 30,
          "Graduates employed within six months (%)": 91,
        },
        {
          university: "Brightwater",
          "Students (thousands)": 28,
          "International students (%)": 12,
          "Graduates employed within six months (%)": 78,
        },
        {
          university: "Kingsmere",
          "Students (thousands)": 19,
          "International students (%)": 22,
          "Graduates employed within six months (%)": 85,
        },
        {
          university: "Northgate",
          "Students (thousands)": 35,
          "International students (%)": 8,
          "Graduates employed within six months (%)": 74,
        },
      ],
    },
    modelAnswer: `The table compares four universities in 2023 in terms of their size, the proportion of their students who came from overseas and how quickly their graduates found work.

Overall, the smaller institutions had both the most international student bodies and the best employment outcomes, while the reverse was true of the larger ones.

Northgate was the biggest university, with 35,000 students, followed by Brightwater with 28,000. Kingsmere was considerably smaller, at 19,000, and Ashford, with only 12,000, had roughly a third as many students as Northgate.

Despite its size, Ashford had the highest share of international students, at 30%, and the highest graduate employment rate, with 91% in work within six months. Kingsmere ranked second on both measures (22% and 85%). At Brightwater, by contrast, only 12% of students came from abroad and 78% of graduates were employed, and Northgate recorded the lowest figures in both categories, at 8% and 74% respectively. There was thus a gap of 17 percentage points in employment between the smallest and the largest university.`,
    modelNotes: [
      "Task Achievement: the overview identifies a pattern across all three columns (smaller universities score higher on the other two measures) and does not merely restate the headings.",
      "Coherence and Cohesion: one paragraph deals with size and the next links the two percentage measures, so twelve separate figures are presented in a clear order.",
      "Task Achievement: comparisons are quantified ('roughly a third as many', 'a gap of 17 percentage points'), which goes beyond copying numbers.",
      "Lexical Resource: accurate paraphrase of the column headings ('came from overseas', 'found work', 'employment outcomes').",
      "Grammatical Range and Accuracy: concession ('Despite its size'), comparative and superlative structures, and 'respectively' are used correctly.",
    ],
  },
  {
    id: "wt1-05",
    task: 1,
    category: "mixed",
    prompt: `The bar chart below shows the number of tourists who visited the fictional island of Saltmere in each season of 2022. The table shows how much visitors spent per day on average and how long they stayed.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "table",
      title:
        "Tourism on Saltmere by season, 2022 (fictional data) – bar chart: visitors; table: daily spending and length of stay",
      xKey: "season",
      series: ["Visitors (thousands)", "Average daily spending ($)", "Average stay (nights)"],
      data: [
        { season: "Spring", "Visitors (thousands)": 40, "Average daily spending ($)": 60, "Average stay (nights)": 4 },
        { season: "Summer", "Visitors (thousands)": 95, "Average daily spending ($)": 85, "Average stay (nights)": 7 },
        { season: "Autumn", "Visitors (thousands)": 35, "Average daily spending ($)": 70, "Average stay (nights)": 3 },
        { season: "Winter", "Visitors (thousands)": 10, "Average daily spending ($)": 110, "Average stay (nights)": 2 },
      ],
    },
    modelAnswer: `The bar chart shows how many tourists visited Saltmere in each season of 2022, while the table gives their average daily expenditure and length of stay.

Overall, summer was by far the busiest season and the one in which people stayed longest. However, the small number of visitors who came in winter spent the most per day.

Visitor numbers peaked at 95,000 in summer, more than double the spring figure of 40,000. Autumn attracted slightly fewer people, at 35,000, and only 10,000 tourists came in winter, roughly a tenth of the summer total. Altogether, 180,000 people travelled to the island during the year.

Length of stay followed a similar pattern: summer tourists remained for a week on average, compared with four nights in spring, three in autumn and just two in winter. Daily spending, by contrast, was highest in winter, at $110 per person, well above the $85 recorded in summer. Autumn visitors spent $70 a day, and those arriving in spring were the most economical, at only $60.`,
    modelNotes: [
      "Task Achievement: both visuals are introduced and the overview connects them (the busiest season is not the one with the highest daily spending), which is what a two-source task requires.",
      "Coherence and Cohesion: the first body paragraph covers the chart and the second covers the table, with 'followed a similar pattern' and 'by contrast' linking the two sources.",
      "Lexical Resource: synonyms prevent repetition ('tourists', 'visitors', 'people'; 'expenditure', 'spending'; 'remained', 'stayed').",
      "Grammatical Range and Accuracy: comparative structures ('more than double', 'roughly a tenth of', 'well above') and reduced relative clauses ('those arriving in spring') are accurate.",
    ],
  },
  {
    id: "wt1-06",
    task: 1,
    category: "map",
    prompt: `The maps below show the fictional village of Elmbridge in 1990 and today.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "map",
      title: "The village of Elmbridge in 1990 and today (fictional)",
      description:
        "Two maps of the same village. A main road runs from west to east through the middle of both maps, and a river runs along the southern edge. The features of the 1990 map are listed first, followed by the features of the present-day map.",
      steps: [
        "1990: The whole area north of the main road is farmland.",
        "1990: A row of small shops and a post office stand on the south side of the main road, in the centre of the village.",
        "1990: There is a primary school in the east and an area of woodland in the west.",
        "1990: A footbridge crosses the river in the south; there is nothing on the southern bank.",
        "Today: The farmland has been replaced by a housing estate, reached by a new roundabout on the main road.",
        "Today: The row of shops has become a supermarket with a car park, and the post office is now a café.",
        "Today: The primary school is still in the east but has been extended and has a sports field beside it.",
        "Today: Half of the woodland in the west has been cleared for a business park; the rest remains.",
        "Today: The footbridge has been replaced by a road bridge leading to a new railway station on the southern bank of the river.",
      ],
    },
    modelAnswer: `The two maps illustrate how the village of Elmbridge has developed between 1990 and the present day.

Overall, Elmbridge has been transformed from a small rural settlement into a much larger and better-connected community, with farmland and woodland giving way to housing, commercial premises and new transport links.

In 1990, the entire area north of the main road was farmland. This has since been replaced by a housing estate, which is reached via a new roundabout on the main road. In the west, half of the woodland has been cleared to make room for a business park, although the remaining trees are still standing.

South of the road, the row of shops in the centre has been converted into a supermarket with its own car park, and the former post office is now a café. The primary school in the east is still in the same place, but it has been extended and given a sports field. Finally, the footbridge over the river has been replaced by a road bridge, which leads to a newly built railway station on the southern bank.`,
    modelNotes: [
      "Task Achievement: the overview summarises the nature of the change (rural to larger and better connected) before any detail is given, and every change on the map is reported.",
      "Coherence and Cohesion: the description is organised by area (north of the road, the west, south of the road, the river), with clear location phrases opening most sentences.",
      "Lexical Resource: precise verbs of change ('replaced', 'cleared', 'converted into', 'extended', 'giving way to') avoid repeating 'changed'.",
      "Grammatical Range and Accuracy: the present perfect passive is used consistently for changes up to now ('has been replaced', 'has been converted'), contrasted with the past simple for 1990.",
    ],
  },
  {
    id: "wt1-07",
    task: 1,
    category: "process",
    prompt: `The diagram below shows how olive oil is produced.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "process",
      title: "The production of olive oil",
      description:
        "A linear flow diagram with eight stages, from picking the olives to delivering bottled oil to shops. One by-product (solid waste) leaves the process at the separation stage.",
      steps: [
        "Harvesting: ripe olives are picked in autumn, by hand or with mechanical shakers.",
        "Transport and cleaning: the olives are taken to a mill, where a blower removes leaves and twigs.",
        "Washing: the olives are washed in cold water.",
        "Crushing: a rotating grinder crushes the olives, including the stones, into a thick paste.",
        "Stirring: the paste is stirred slowly for 30–40 minutes so that small drops of oil join together.",
        "Separation: the paste is spun in a centrifuge, which separates the oil from water and solid waste (the waste is sent away to be used as fuel).",
        "Filtering and storage: the oil is filtered and stored in steel tanks.",
        "Bottling and delivery: the oil is put into dark glass bottles and delivered to shops.",
      ],
    },
    modelAnswer: `The diagram illustrates the stages by which olives are turned into bottled olive oil.

Overall, the process consists of eight main steps, beginning with the harvesting of the fruit and ending with the delivery of the finished product to shops. It involves cleaning, crushing and separating, and it produces solid waste as a by-product.

In the first stage, ripe olives are picked in autumn, either by hand or by mechanical shakers. They are then transported to a mill, where a blower removes any leaves and twigs. After this, the olives are washed in cold water.

Next, the clean olives, including their stones, are crushed by a rotating grinder to form a thick paste. This paste is stirred slowly for 30 to 40 minutes so that tiny drops of oil join together. It is subsequently spun in a centrifuge, which separates the oil from the water and solid matter. The solid waste is sent away to be used as fuel, while the oil is filtered and stored in steel tanks. Finally, it is bottled in dark glass and distributed to retailers.`,
    modelNotes: [
      "Task Achievement: the overview gives the number of stages, the start and end points and the by-product, which are the 'main features' of a process diagram.",
      "Coherence and Cohesion: a wide range of sequencers ('In the first stage', 'then', 'After this', 'Next', 'subsequently', 'Finally') makes the order unmistakable without repeating 'then'.",
      "Grammatical Range and Accuracy: the present simple passive is used throughout ('are picked', 'is stirred', 'is spun'), with purpose and relative clauses adding complexity.",
      "Lexical Resource: the wording of the diagram is paraphrased where possible ('distributed to retailers', 'solid matter', 'the finished product').",
    ],
  },
  {
    id: "wt1-08",
    task: 1,
    category: "bar",
    prompt: `The chart below shows the average number of hours per week that people in three age groups in the fictional country of Varland spent on four leisure activities in 2022.\n\n${T1_RUBRIC}`,
    visual: {
      kind: "bar",
      title: "Weekly hours spent on leisure activities by age group, Varland, 2022 (fictional data)",
      unit: "hours per week",
      xKey: "activity",
      series: ["16–24", "25–54", "55+"],
      data: [
        { activity: "Watching television", "16–24": 8, "25–54": 12, "55+": 22 },
        { activity: "Using social media", "16–24": 18, "25–54": 10, "55+": 4 },
        { activity: "Reading", "16–24": 3, "25–54": 4, "55+": 9 },
        { activity: "Playing sport", "16–24": 6, "25–54": 4, "55+": 2 },
      ],
    },
    modelAnswer: `The bar chart compares the amount of time that three age groups in Varland devoted each week to four leisure activities in 2022.

Overall, the youngest group spent most time on social media, whereas television dominated the leisure time of the two older groups, particularly the over-55s. Time spent on television and reading increased with age, while the opposite was true of social media and sport.

People aged 16 to 24 used social media for 18 hours a week, more than twice as long as they watched television (8 hours). In contrast, those aged 55 and over watched 22 hours of television but spent only 4 hours on social media. The middle group fell between these extremes, at 12 and 10 hours respectively.

The other two activities were less time-consuming. Reading occupied 9 hours a week among the oldest group, three times the figure for the youngest (3 hours), with 25- to 54-year-olds at 4 hours. Sport, by contrast, was most popular with young adults, at 6 hours, declining to 4 hours and then just 2 in the older groups.`,
    modelNotes: [
      "Task Achievement: the overview captures the two age-related patterns (television and reading rise with age; social media and sport fall), which is far more useful than describing each bar.",
      "Coherence and Cohesion: the two major activities are compared in one paragraph and the two minor ones in another, a clear and logical grouping.",
      "Task Achievement: all twelve values are reported accurately, and multiples ('more than twice as long', 'three times the figure') show comparison.",
      "Lexical Resource: flexible reference to the groups ('the youngest group', 'young adults', 'the over-55s', 'the middle group') avoids repetition.",
      "Grammatical Range and Accuracy: accurate comparative clauses and participle phrases ('declining to…'), with consistent past simple.",
    ],
  },

  // ───────────────────────── Task 2 ─────────────────────────
  {
    id: "wt2-01",
    task: 2,
    category: "opinion",
    prompt: `Some people believe that university education should be free for all students, regardless of their family's income.\n\nTo what extent do you agree or disagree?\n\n${T2_RUBRIC}`,
    modelAnswer: `Whether governments should pay the full cost of higher education for every student is a matter of considerable debate. While I accept that free tuition has clear benefits, I believe that it should be reserved for those who cannot otherwise afford to study, and not offered to everyone.

The strongest argument for abolishing fees is that it opens university to talented young people from poorer backgrounds. In many countries, the prospect of graduating with a large debt discourages capable students from applying at all, which wastes their potential and reinforces existing inequality. A society also gains when more of its citizens are highly educated, since graduates tend to earn more, pay more tax and fill essential roles such as teaching and medicine.

Nevertheless, making tuition free for all, including the children of wealthy families, seems to me a poor use of limited public money. Graduates usually enjoy higher lifetime earnings than non-graduates, so it is reasonable to ask those who can afford it to contribute to a benefit they will personally receive. If the state pays for everybody, the funds must come from general taxation, which means that people who never attended university, many of them on modest incomes, end up subsidising future lawyers and bankers. Moreover, when budgets are stretched, universal free tuition often leads to overcrowded lecture halls and falling standards, which harms the very students it was meant to help.

A fairer approach, in my view, is a system based on means. Students from low-income households should pay nothing and receive grants for living costs, while those from richer families pay fees in proportion to what they can afford.

In conclusion, although I support free university education for those in financial need, I disagree that it should be extended to all students, because targeted support achieves the same social goals at a far lower cost.`,
    modelNotes: [
      "Task Response: the position (partial disagreement: free for those in need, not for all) is stated in the introduction, developed in every paragraph and restated in the conclusion, so it is clear throughout.",
      "Task Response: the opposing view is given a full, fair paragraph before it is answered, which shows the 'extent' of agreement the question asks about.",
      "Coherence and Cohesion: each paragraph has one central idea, and 'Nevertheless', 'Moreover' and 'A fairer approach' signal the direction of the argument.",
      "Lexical Resource: topic-specific collocations are used naturally ('abolishing fees', 'lifetime earnings', 'general taxation', 'a system based on means', 'targeted support').",
      "Grammatical Range and Accuracy: a mix of conditionals, relative clauses and concessive clauses ('While I accept…', 'although I support…') with accurate punctuation.",
    ],
  },
  {
    id: "wt2-02",
    task: 2,
    category: "opinion",
    prompt: `In many organisations, employees are now allowed to work from home for most of the week. Some people think that this is a positive development for both workers and employers.\n\nTo what extent do you agree or disagree?\n\n${T2_RUBRIC}`,
    modelAnswer: `The rapid spread of remote working has changed the daily routine of millions of employees. In my opinion, this is largely a positive development for staff and companies alike, provided that some regular contact in person is preserved.

For workers, the most obvious gain is time. Someone who no longer commutes for two hours a day can spend that time with family, exercising or simply resting, and is likely to begin work in a better frame of mind. Working from home also gives people greater control over their schedule, which is particularly valuable for parents and for those caring for elderly relatives. In addition, employees save a considerable amount of money on transport and meals.

Employers benefit as well. A company whose staff work mainly from home can rent a smaller office and reduce its spending on electricity and equipment. It can also recruit from a much wider area, since applicants no longer need to live within travelling distance. Furthermore, many firms find that staff who are trusted to manage their own time are more loyal and less likely to resign, which lowers the cost of hiring and training replacements.

Admittedly, remote working has drawbacks. New employees may find it harder to learn from experienced colleagues, and some people feel isolated when every conversation takes place on a screen. Creative work, too, often depends on informal discussion that is difficult to reproduce online. However, these problems can be reduced if teams meet in the office on one or two fixed days each week, an arrangement that keeps most of the advantages of home working.

In conclusion, I agree that allowing employees to work from home for most of the week benefits both sides. As long as organisations make time for face-to-face collaboration, the gains in well-being, flexibility and cost clearly outweigh the disadvantages.`,
    modelNotes: [
      "Task Response: both groups named in the question (workers and employers) receive a separate, fully developed paragraph, so every part of the task is addressed.",
      "Task Response: the position is clear but qualified ('largely positive, provided that…'), and the counter-argument paragraph is answered with a concrete solution.",
      "Coherence and Cohesion: topic sentences ('For workers…', 'Employers benefit as well.', 'Admittedly…') make the structure easy to follow, and referencing ('these problems', 'an arrangement that…') avoids repetition.",
      "Lexical Resource: natural collocations such as 'a better frame of mind', 'within travelling distance' and 'face-to-face collaboration'.",
      "Grammatical Range and Accuracy: complex noun phrases and relative clauses ('A company whose staff work mainly from home…') alongside conditionals with 'provided that' and 'as long as'.",
    ],
  },
  {
    id: "wt2-03",
    task: 2,
    category: "discussion",
    prompt: `Some people think that children should begin learning a foreign language at primary school, while others believe it is better to wait until secondary school.\n\nDiscuss both these views and give your own opinion.\n\n${T2_RUBRIC}`,
    modelAnswer: `Opinions differ on the ideal age at which children should start studying a foreign language. Some favour introducing it in primary school, whereas others would delay it until secondary level. This essay will consider both positions before explaining why I support an early start.

Those who prefer to wait argue that young children should first build a solid foundation in their mother tongue. In the early years, pupils are still learning to read and write, and adding another language may reduce the time available for these basic skills. It is also claimed that older students learn more efficiently, because they can understand grammatical rules and study independently. Finally, there is a practical objection: many primary schools lack teachers who are qualified to teach a language well, and poor teaching may do more harm than good.

On the other hand, supporters of an early start point out that young children absorb new sounds with remarkable ease. A child who begins at seven is far more likely to develop natural pronunciation than one who begins at twelve. Younger pupils are also less self-conscious, so they are willing to sing, play games and make mistakes in front of their classmates, which is exactly how confidence in speaking grows. In addition, starting early simply provides more years of exposure, which matters because mastering a language is a slow process.

In my view, the benefits of beginning at primary school are greater, provided that lessons are short, enjoyable and focused on listening and speaking instead of written grammar. The shortage of skilled teachers is a real difficulty, but it is a reason to invest in training, not to postpone learning.

In conclusion, although waiting until secondary school has some logic, I believe children gain most when a foreign language is introduced early and taught in an appropriate way.`,
    modelNotes: [
      "Task Response: both views are discussed at similar length and with specific reasons, and the writer's own opinion is announced in the introduction and justified in a separate paragraph.",
      "Task Response: the opinion paragraph does more than choose a side; it answers the strongest objection from the other view (the shortage of teachers).",
      "Coherence and Cohesion: the classic four-part structure (view A, view B, opinion, conclusion) is signposted with 'Those who prefer to wait…', 'On the other hand…' and 'In my view…'.",
      "Lexical Resource: precise education vocabulary ('mother tongue', 'self-conscious', 'years of exposure', 'natural pronunciation').",
      "Grammatical Range and Accuracy: reporting structures for other people's views ('argue that', 'It is also claimed that', 'point out that') keep the discussion objective.",
    ],
  },
  {
    id: "wt2-04",
    task: 2,
    category: "discussion",
    prompt: `Some people believe that the best way to reduce traffic congestion in cities is to build more roads. Others argue that improving public transport is a more effective solution.\n\nDiscuss both these views and give your own opinion.\n\n${T2_RUBRIC}`,
    modelAnswer: `Traffic congestion is a daily frustration in most large cities, and there is disagreement about how it should be tackled. While some people call for additional roads, others maintain that better public transport is the answer. I will examine both views and argue that the second is more convincing.

The case for building roads appears straightforward. If the same number of vehicles is spread over more lanes, journeys ought to become faster. New ring roads can also carry lorries and long-distance traffic around a city instead of through its centre, which relieves pressure on residential streets. For businesses that depend on deliveries, and for people living in suburbs with no bus service, extra road capacity seems the most direct solution.

However, experience suggests that this relief is usually temporary. When driving becomes easier, more people choose to drive, and within a few years the new roads are as crowded as the old ones. Construction is also extremely expensive and consumes land that could be used for housing or parks. Investing in public transport, by contrast, addresses the cause of the problem, which is the number of cars. A single tram can carry as many passengers as a hundred or more cars while occupying a fraction of the space. If services are frequent, reliable and affordable, many commuters will willingly leave their vehicles at home, and those who must drive will find the roads clearer as a result.

In my opinion, therefore, public transport should be the priority. Some road improvements will always be necessary, particularly to remove dangerous junctions, but they cannot keep pace with demand in a growing city.

In conclusion, although new roads may bring short-term benefits, I believe that improving buses, trams and trains is the more effective and lasting way to reduce congestion, because it reduces the number of vehicles instead of making room for more.`,
    modelNotes: [
      "Task Response: the road-building view is explained on its own terms before it is evaluated, so the discussion is balanced even though the writer disagrees with it.",
      "Task Response: ideas are extended with cause and effect (easier driving leads to more drivers, which brings back congestion) and are not simply listed.",
      "Coherence and Cohesion: clear progression from view to counter-view to opinion; cohesive devices such as 'However', 'by contrast', 'therefore' and 'as a result' are used accurately and sparingly.",
      "Lexical Resource: topic vocabulary is precise ('ring roads', 'road capacity', 'residential streets', 'keep pace with demand').",
      "Grammatical Range and Accuracy: first conditionals, relative clauses and a final 'because' clause that sums up the reasoning in one sentence.",
    ],
  },
  {
    id: "wt2-05",
    task: 2,
    category: "advantages-disadvantages",
    prompt: `In many countries, more and more people are choosing to shop online instead of in local stores.\n\nDo the advantages of this trend outweigh the disadvantages?\n\n${T2_RUBRIC}`,
    modelAnswer: `Buying goods over the internet has become routine in many parts of the world, and local shops are losing customers as a result. Although this shift has damaging effects on town centres, I believe that its advantages are greater overall.

The main benefit of online shopping is convenience. Customers can compare thousands of products at any hour without leaving home, which saves time and travel. This is especially valuable for people in remote areas, for those with disabilities and for anyone who works long hours. Prices are often lower as well, because online retailers do not have to pay for premises in expensive locations. In addition, the range available is far wider than any single store could stock, so unusual items, such as specialist books or spare parts, are simple to find.

There are, however, clear disadvantages. As spending moves online, small independent shops struggle to survive, and when they close, jobs disappear and high streets become empty and less attractive. For many elderly residents, a visit to the local shops is also an important source of social contact, which a website cannot replace. Furthermore, the delivery of millions of individual parcels generates packaging waste and additional traffic.

Nevertheless, I do not think these problems cancel out the gains. Many small businesses have themselves begun selling online and now reach customers they could never have attracted before. Town centres can adapt by offering what the internet cannot, such as cafés, services and events, and the environmental cost of deliveries can be reduced through electric vans and shared collection points.

In conclusion, while the growth of online shopping undoubtedly harms some traditional retailers and the communities around them, it offers consumers greater choice, lower prices and valuable flexibility. For these reasons, I believe the advantages outweigh the disadvantages.`,
    modelNotes: [
      "Task Response: the question 'Do the advantages outweigh the disadvantages?' is answered directly in the introduction and the conclusion, and the fourth paragraph explains why one side is weightier.",
      "Task Response: advantages and disadvantages are each developed with specific groups and consequences (remote residents, elderly people, independent shops).",
      "Coherence and Cohesion: 'There are, however…' and 'Nevertheless…' mark the two turns in the argument; pronoun reference ('this shift', 'these problems') ties paragraphs together.",
      "Lexical Resource: appropriate retail vocabulary ('premises', 'independent shops', 'high streets', 'collection points').",
      "Grammatical Range and Accuracy: varied sentence openings, modal perfect ('could never have attracted') and passives ('can be reduced') are used accurately.",
    ],
  },
  {
    id: "wt2-06",
    task: 2,
    category: "problem-solution",
    prompt: `In many cities, large amounts of food are thrown away by households, shops and restaurants.\n\nWhat problems does this cause, and what measures could be taken to reduce it?\n\n${T2_RUBRIC}`,
    modelAnswer: `In cities around the world, a remarkable quantity of edible food ends up in the bin. This essay will outline the main problems that result from this waste and suggest several practical ways of reducing it.

The first problem is environmental. Producing food requires land, water, energy and fertiliser, so when food is discarded, all of these resources have been used for nothing. Moreover, food that is buried in landfill sites rots and releases methane, a gas that contributes significantly to climate change. The second problem is economic. Households that throw away a fifth of what they buy are effectively wasting part of their income, while local councils must spend large sums on collecting and disposing of rubbish. Finally, there is a moral dimension: it is difficult to justify destroying good food when, in the same city, some families cannot afford enough to eat.

Fortunately, a number of measures could improve the situation. At the level of the household, public campaigns could teach people to plan meals, store food correctly and understand that a 'best before' date concerns quality, not safety. Supermarkets, for their part, could stop promotions that encourage customers to buy more than they need, and could sell misshapen fruit and vegetables at a discount instead of rejecting them. Governments also have a role to play. They could require large shops and restaurants to donate unsold food to charities, and could charge businesses according to the weight of food waste they produce. Any waste that remains should be collected separately and turned into compost or energy.

In conclusion, food waste damages the environment, costs families and cities money and is hard to defend ethically. However, through a combination of education, changes in retail practice and firm regulation, I believe it could be reduced substantially within a few years.`,
    modelNotes: [
      "Task Response: both questions are answered in balance, with three distinct problems (environmental, economic, moral) and solutions aimed at three actors (households, retailers, government).",
      "Task Response: the solutions match the sources named in the prompt (households, shops and restaurants), which shows close reading of the task.",
      "Coherence and Cohesion: a simple 'problems paragraph, solutions paragraph' structure with internal signposting ('The first problem…', 'The second…', 'Finally…', 'for their part').",
      "Lexical Resource: accurate topic vocabulary ('landfill sites', 'methane', 'misshapen', 'unsold food', 'retail practice').",
      "Grammatical Range and Accuracy: 'could' is used consistently for proposals, with relative clauses, a colon to introduce an explanation and parallel lists.",
    ],
  },
  {
    id: "wt2-07",
    task: 2,
    category: "problem-solution",
    prompt: `In many countries, young people are leaving the countryside in large numbers to live and work in cities.\n\nWhat problems does this cause for rural areas, and what could be done to encourage young people to stay?\n\n${T2_RUBRIC}`,
    modelAnswer: `The movement of young adults from villages to cities is a well-established trend in many parts of the world. This essay will describe the difficulties it creates for rural communities and propose some ways in which the next generation might be persuaded to remain.

The most serious consequence is an ageing population. When people in their twenties leave, those who remain are mainly elderly, and there are too few workers to run farms, shops and essential services. As pupil numbers fall, village schools are forced to close, which gives the few remaining families a further reason to move away. A similar cycle affects bus routes, clinics and local businesses, so that the community gradually becomes less viable. There is also a cultural loss, since traditional skills, dialects and festivals disappear when no young people are present to inherit them.

Several measures could help to reverse this decline. The first priority is employment. Governments could offer tax reductions to companies that establish offices or factories in small towns, and could provide grants for young people who wish to start their own businesses there. Secondly, fast and reliable internet access is essential, because it allows residents to work remotely for employers based elsewhere, something that has become far more common in recent years. Thirdly, the quality of rural life needs to improve. Investment in affordable housing, transport links and leisure facilities would make villages more attractive to people who currently feel that only a city can offer them an enjoyable social life.

In conclusion, the departure of young people leaves rural areas with ageing populations, declining services and a weakened culture. Nevertheless, I am convinced that with better job opportunities, digital connections and living conditions, many would choose to build their future in the place where they grew up.`,
    modelNotes: [
      "Task Response: the problems are explained as a chain of effects (fewer young adults, schools close, more families leave), which is fuller development than a list.",
      "Task Response: each solution targets a cause of the migration (jobs, connectivity, quality of life), so the two halves of the essay are logically connected.",
      "Coherence and Cohesion: 'The first priority…', 'Secondly…', 'Thirdly…' order the solutions clearly, and the conclusion summarises both halves in two sentences.",
      "Lexical Resource: less common items are used accurately ('ageing population', 'viable', 'inherit', 'reverse this decline').",
      "Grammatical Range and Accuracy: passives ('are forced to close', 'might be persuaded'), 'so that' result clauses and relative clauses are handled without error.",
    ],
  },
  {
    id: "wt2-08",
    task: 2,
    category: "two-part",
    prompt: `Nowadays, many people change their career several times during their working lives.\n\nWhy is this the case? Is this a positive or a negative development?\n\n${T2_RUBRIC}`,
    modelAnswer: `A generation or two ago, it was common to remain in one occupation, and often with one employer, until retirement. Today this is increasingly unusual. This essay will explain why people now change careers more often and argue that the trend is, on the whole, a positive one.

There are two main reasons for the change. The first is the pace of technological progress. Automation and digital tools have eliminated many traditional roles, from typesetters to bank clerks, while creating entirely new ones, so workers are frequently obliged to retrain. The second reason is a change in attitudes. People live and work longer than before, and they expect their jobs to provide satisfaction as well as an income. Since online courses and evening classes make it relatively easy to gain new qualifications, someone who feels bored or undervalued at forty no longer has to accept the situation.

In my view, this development is largely beneficial. Individuals who move into a field that suits them better tend to be more motivated and productive, and the experience they bring from a previous profession can be extremely valuable. A former nurse who becomes a designer of medical software, for instance, understands the needs of hospital staff far better than most programmers. The economy also benefits when labour moves readily from declining industries to growing ones.

It must be admitted that there are disadvantages. Changing direction usually means a period of lower pay and uncertainty, and employers may hesitate to invest in training staff who are likely to leave. However, these costs are generally temporary, and they are smaller than the cost of remaining for decades in work that has become unsuitable or unnecessary.

In conclusion, people change careers more often because of technological change and higher expectations of work, and I believe this flexibility is good for both individuals and society.`,
    modelNotes: [
      "Task Response: the two questions are answered in separate paragraphs (causes, then evaluation), and the introduction tells the reader that both will be covered.",
      "Task Response: the evaluation is supported by a specific, plausible example (the nurse who designs medical software) and by an honest paragraph on drawbacks that is then weighed against the benefits.",
      "Coherence and Cohesion: 'The first is…', 'The second reason is…', 'In my view…', 'It must be admitted that…' guide the reader through each step of the argument.",
      "Lexical Resource: precise word choice ('obliged to retrain', 'undervalued', 'declining industries', 'on the whole').",
      "Grammatical Range and Accuracy: present perfect for recent change ('have eliminated'), participle clauses ('while creating…') and comparative structures are used accurately and flexibly.",
    ],
  },
];
