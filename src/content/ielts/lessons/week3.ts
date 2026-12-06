import type { Lesson } from "../../types";

// Week 3 — Master Academic Writing.
// All prompts, data sets and model answers below are original and written for this app.

const T1_CHECK: string[] = [
  "Task Achievement: is there a clear overview with no figures in it, and does every figure you quote match the data exactly?",
  "Coherence and Cohesion: are the details grouped logically into two body paragraphs, with each paragraph about one group of features?",
  "Lexical Resource: have you varied trend, comparison and proportion language, and avoided copying the wording of the prompt?",
  "Grammatical Range and Accuracy: are tenses consistent with the time period, and have you checked articles, prepositions (in, by, to, at) and subject-verb agreement?",
];

const T2_CHECK: string[] = [
  "Task Response: does the introduction state your position, and does every part of the question receive a developed answer?",
  "Coherence and Cohesion: does each body paragraph have one central idea, and do your linking words reflect the real logical relationship between sentences?",
  "Lexical Resource: have you used precise topic vocabulary and natural collocations, rather than repeating words from the question?",
  "Grammatical Range and Accuracy: have you mixed simple and complex sentences, and proofread for articles, plurals, verb forms and agreement?",
];

const ESSAY_TYPES: string[] = [
  "Opinion (agree or disagree)",
  "Discussion (both views and your opinion)",
  "Advantages and disadvantages",
  "Problem and solution",
  "Two-part question",
];

const WRITING_CRITERIA_T2: string[] = [
  "Task Response",
  "Coherence and Cohesion",
  "Lexical Resource",
  "Grammatical Range and Accuracy",
];

export const week3: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w3d1",
    week: 3,
    day: 1,
    title: "Task 1: The Introduction and the Overview",
    skill: "writing",
    minutes: 110,
    objective:
      "Write a one-sentence introduction that accurately paraphrases a Task 1 prompt and a two-sentence overview that summarises the main features without quoting figures.",
    concept: [
      {
        type: "p",
        text: "Academic Writing Task 1 asks you to summarise visual information in at least 150 words, and you should spend about 20 minutes on it. It carries one third of the Writing mark; Task 2 carries twice the weight. You are a reporter, not a commentator: you describe what the data shows and never explain why or give an opinion.",
      },
      { type: "h", text: "A plan that works for every chart" },
      {
        type: "list",
        items: [
          "Introduction: one sentence that paraphrases the prompt (what, where, when, how measured).",
          "Overview: two sentences that state the main trends or the most striking contrasts, with no figures.",
          "Detail paragraph 1: the first group of features, supported by selected figures.",
          "Detail paragraph 2: the second group of features, supported by selected figures.",
        ],
      },
      { type: "h", text: "Paraphrasing the prompt" },
      {
        type: "p",
        text: "Copied wording is not counted towards your word total and shows no language of your own. Change three things: the reporting verb, the noun phrase that names what is measured, and the time expression. Do not hunt for synonyms of technical words that have none; 'internet', 'households' and place names can stay. Above all, keep the meaning identical: a percentage must not become a number, and 'households' must not become 'people'.",
      },
      {
        type: "table",
        headers: ["Prompt wording", "Possible paraphrase"],
        rows: [
          ["The graph shows", "The line graph illustrates / compares / gives information about"],
          ["the percentage of households with internet access", "the proportion of homes that were connected to the internet"],
          ["the number of people who visited", "how many people visited / visitor numbers at"],
          ["between 2005 and 2020", "over a 15-year period from 2005 / from 2005 to 2020"],
          ["in three areas", "in three types of area / in urban, suburban and rural districts"],
        ],
      },
      { type: "h", text: "The overview" },
      {
        type: "p",
        text: "The overview is the most important part of the response. The public band descriptors associate a clear overview of the main trends, differences or stages with the stronger bands for Task Achievement, and a response without one is limited however accurate its details are. To find it, cover the numbers with your hand and ask two questions: What is the general direction or pattern? What is the biggest contrast, the highest and lowest item, or the most notable exception?",
      },
      {
        type: "list",
        items: [
          "Begin with 'Overall,' so the examiner can find it immediately.",
          "Place it directly after the introduction; if you run out of time, it is already written.",
          "Report two main features, joined or contrasted with 'while', 'whereas' or 'although'.",
          "Leave all figures for the detail paragraphs.",
        ],
      },
      {
        type: "example",
        text: "Overall, internet access increased in all three types of area, with urban households remaining the best connected throughout. However, the gap between rural areas and the rest narrowed considerably over the period.",
      },
      {
        type: "tip",
        text: "Spend the first three minutes reading the title, the axes and the units, and deciding on your overview before you write a word. A response planned around its overview is almost always better grouped.",
      },
    ],
    workedExamples: [
      {
        title: "Paraphrasing a prompt step by step",
        body: `Prompt: "The graph below shows the percentage of households with internet access in urban, suburban and rural areas of Norland between 2005 and 2020."

Introduction: The line graph illustrates the proportion of homes that were connected to the internet in three types of area in Norland over a 15-year period from 2005.`,
        explanation:
          "Three changes were made. The verb 'shows' became 'illustrates' and the chart type was named. 'The percentage of households with internet access' became 'the proportion of homes that were connected to the internet', which keeps the measure a share, not a count. 'Between 2005 and 2020' became 'over a 15-year period from 2005'. The three areas were summarised as 'three types of area' because they will be named in the overview. Nothing was added and nothing was lost.",
      },
      {
        title: "Building the overview from the data",
        body: `Data (percentage of households with internet access, Norland)
2005: urban 48, suburban 40, rural 15
2010: urban 66, suburban 60, rural 31
2015: urban 81, suburban 78, rural 55
2020: urban 93, suburban 91, rural 79

Overview: Overall, internet access increased in all three types of area, with urban households remaining the best connected throughout. However, the gap between rural areas and the rest narrowed considerably over the period.`,
        explanation:
          "Question one (general direction): every line goes up. Question two (contrast or exception): urban is always highest, and the rural figure starts 33 points behind urban but finishes only 14 behind. Those two observations become the two sentences of the overview. Notice that no figure appears: the 33-point and 14-point gaps belong in a detail paragraph.",
      },
      {
        title: "Weak overview versus strong overview",
        body: `Weak: Overall, urban access rose from 48% to 93%, suburban access from 40% to 91% and rural access from 15% to 79%.

Weak: Overall, the graph shows many changes in the three areas over the years.

Strong: Overall, internet access increased in all three types of area, with urban households remaining the best connected throughout, although rural areas had almost caught up by 2020.`,
        explanation:
          "The first weak version is a list of start and end figures; it reports data but does not summarise it. The second is so general that it could describe any chart. The strong version names the direction (increase in all three), the ranking (urban highest) and the notable change (rural catching up) in words alone.",
      },
    ],
    guided: [
      {
        id: "w3d1-g1",
        title: "Introductions and overviews: guided practice",
        instructions:
          "Use the Norland data below for questions 1 to 3. Then complete the remaining questions and write your own introduction and overview.",
        passage: `Percentage of households with internet access in Norland
2005: urban 48, suburban 40, rural 15
2010: urban 66, suburban 60, rural 31
2015: urban 81, suburban 78, rural 55
2020: urban 93, suburban 91, rural 79`,
        questions: [
          {
            id: "w3d1-g1-q1",
            type: "multiple-choice",
            prompt:
              "The prompt reads: 'The graph below shows the percentage of households with internet access in urban, suburban and rural areas of Norland between 2005 and 2020.' Which is the best introduction?",
            options: [
              "The graph below shows the percentage of households with internet access in urban, suburban and rural areas of Norland between 2005 and 2020.",
              "The line graph illustrates the proportion of homes that were connected to the internet in three types of area in Norland over a 15-year period from 2005.",
              "The line graph illustrates how many people liked using the internet in the cities and villages of Norland from 2005.",
              "This graph clearly shows that the internet became very important in Norland, which I think is a positive change.",
            ],
            answer: [
              "The line graph illustrates the proportion of homes that were connected to the internet in three types of area in Norland over a 15-year period from 2005.",
            ],
            explanation:
              "The first option is copied from the prompt. The third changes the meaning (a share of households becomes a number of people who 'liked' the internet). The fourth adds an opinion. Only the second paraphrases accurately.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-g1-q2",
            type: "multiple-choice",
            prompt: "Which is the best overview of the Norland data?",
            options: [
              "Overall, urban access rose from 48% in 2005 to 93% in 2020, while rural access rose from 15% to 79%.",
              "Overall, internet access increased in all three types of area, with urban households remaining the best connected, although the gap between rural areas and the rest narrowed considerably.",
              "Overall, the graph has three lines which change over the years.",
              "Overall, rural households were the best connected by the end of the period because of government investment.",
            ],
            answer: [
              "Overall, internet access increased in all three types of area, with urban households remaining the best connected, although the gap between rural areas and the rest narrowed considerably.",
            ],
            explanation:
              "A good overview states the general trend and the main contrast without figures. The first option is detail, the third says nothing specific, and the fourth is both inaccurate and speculative about causes.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-g1-q3",
            type: "multiple-choice",
            prompt: "Which sentence does NOT belong in an overview?",
            options: [
              "Overall, access grew in every type of area.",
              "Urban households were the best connected throughout the period.",
              "In 2010, 31% of rural households had access, compared with 60% of suburban ones.",
              "Rural areas saw the fastest growth.",
            ],
            answer: ["In 2010, 31% of rural households had access, compared with 60% of suburban ones."],
            explanation:
              "Specific figures for a single year are supporting detail. The other three sentences describe general patterns and belong in the overview.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-g1-q4",
            type: "sentence-completion",
            prompt:
              "Complete the introduction with ONE reporting verb: 'The bar chart ______ the amount of time teenagers spent on four activities in 2010 and 2020.'",
            answer: ["compares", "shows", "illustrates", "presents", "depicts", "displays"],
            maxWords: 1,
            explanation:
              "Any of these third-person singular reporting verbs fits. 'Compares' is especially suitable when a chart sets two years or several categories side by side.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-g1-q5",
            type: "error-correction",
            prompt:
              "Which version corrects the error in this sentence? 'The graph shows about the number of cars sold in four countries.'",
            options: [
              "The graph shows the number of cars sold in four countries.",
              "The graph shows about the numbers of car sold in four countries.",
              "The graph is showing about the number of cars sold in four countries.",
              "The graph shows information of the number of cars sold in four countries.",
            ],
            answer: ["The graph shows the number of cars sold in four countries."],
            explanation:
              "'Show' takes a direct object: it shows something, not 'about' something. You can write 'gives information about', but not 'shows about'.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-g1-q6",
            type: "open-writing",
            prompt: `Write ONLY the introduction and the overview (two or three sentences in total) for this task.

"The graph below shows the number of students studying three subjects at universities in one country between 2000 and 2020."

Data (thousands of students)
2000: computer science 20, history 30, biology 25
2010: computer science 34, history 27, biology 26
2020: computer science 61, history 22, biology 27`,
            minWords: 40,
            guidance: [
              "Task Achievement: your overview should mention all three subjects (one rising steeply, one falling, one stable) and contain no figures.",
              "Task Achievement: the introduction must still say what is measured (student numbers), where and when.",
              "Lexical Resource: check that you changed the verb, the noun phrase and the time expression of the prompt.",
              "Grammatical Range and Accuracy: past simple throughout, because the period is finished.",
            ],
            modelAnswer:
              "The line graph illustrates how many students were enrolled on university courses in three subjects in one country between 2000 and 2020. Overall, computer science grew dramatically to become by far the most popular of the three, whereas history steadily lost students and enrolment in biology remained almost unchanged.",
            tag: "writing.task1-overview",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d1-i1",
        title: "Introductions, overviews and a full Task 1",
        instructions:
          "Answer questions 1 to 6, then write a complete Task 1 response in about 20 minutes using the Brimley data below.",
        passage: `Bar chart: number of visitors to four attractions in the city of Brimley, 2012 and 2022 (thousands)
Science Museum: 410 (2012), 620 (2022)
Art Gallery: 380 (2012), 350 (2022)
City Zoo: 520 (2012), 540 (2022)
Maritime Museum: 150 (2012), 310 (2022)`,
        questions: [
          {
            id: "w3d1-i1-q1",
            type: "sentence-completion",
            prompt:
              "Complete the paraphrase with a hyphenated number expression: 'between 1990 and 2010' = 'over a ______ period'.",
            answer: ["20-year", "twenty-year", "20 year", "twenty year"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "From 1990 to 2010 is twenty years. In a compound adjective before a noun the unit is singular and hyphenated: 'a 20-year period', not 'a 20-years period'.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-i1-q2",
            type: "multiple-choice",
            prompt: "Which is an accurate paraphrase of 'the percentage of people who were unemployed'?",
            options: [
              "the number of jobless people",
              "the proportion of people who were out of work",
              "the amount of people without works",
              "the percentage of people who were unemployed or retired",
            ],
            answer: ["the proportion of people who were out of work"],
            explanation:
              "A percentage is a proportion, not a number. The third option has two grammar errors, and the fourth adds a group that the prompt does not mention.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-i1-q3",
            type: "multiple-choice",
            prompt: "Which statement about the overview is correct?",
            options: [
              "It should contain the most important exact figures.",
              "It should explain the reasons for the main trends.",
              "It summarises the main trends or contrasts without detailed figures.",
              "It is optional if the detail paragraphs are thorough.",
            ],
            answer: ["It summarises the main trends or contrasts without detailed figures."],
            explanation:
              "The overview is a summary in words. Reasons are never required in Task 1, and a response without an overview is limited for Task Achievement.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-i1-q4",
            type: "multiple-choice",
            prompt:
              "A table shows average house prices in five cities in 2010 and 2020. Prices rose in all five; the capital was the most expensive in both years; the smallest city saw the fastest growth. Which is the best overview?",
            options: [
              "Overall, house prices went up everywhere, with the capital remaining the most expensive city, while the smallest city recorded the fastest increase.",
              "Overall, house prices are too high for young people in all five cities.",
              "Overall, the table gives information about five cities and two years.",
              "Overall, the capital was the most expensive city in 2010.",
            ],
            answer: [
              "Overall, house prices went up everywhere, with the capital remaining the most expensive city, while the smallest city recorded the fastest increase.",
            ],
            explanation:
              "The best overview combines the general trend with the key ranking and the notable exception. The others give an opinion, describe the layout of the table, or mention only one minor point.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-i1-q5",
            type: "multiple-choice",
            prompt: "Which sentence contains an opinion and therefore does not belong in a Task 1 response?",
            options: [
              "Visitor numbers at the zoo changed very little.",
              "The Maritime Museum was the least visited attraction in both years.",
              "The Art Gallery lost visitors, probably because modern art is boring for most families.",
              "The Science Museum became the most popular attraction.",
            ],
            answer: ["The Art Gallery lost visitors, probably because modern art is boring for most families."],
            explanation:
              "The chart shows that the figure fell, not why. Speculating about causes and judging the subject are both outside the task.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-i1-q6",
            type: "sentence-completion",
            prompt:
              "Complete with ONE word: '______, it is clear that sales of electric cars grew far more quickly than sales of petrol cars.'",
            answer: ["Overall", "Generally"],
            maxWords: 1,
            explanation:
              "'Overall' is the clearest signal that the overview has begun. 'Generally' is possible but less common in this position.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d1-i1-q7",
            type: "open-writing",
            prompt: `The bar chart shows the number of visitors to four attractions in the city of Brimley in 2012 and 2022 (data above).

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words in about 20 minutes.`,
            minWords: 150,
            guidance: [
              "Your overview should say that three of the four attractions gained visitors, and identify the most and least visited.",
              "Group the data: for example the two largest attractions in one paragraph and the two smaller ones in another.",
              ...T1_CHECK,
            ],
            modelAnswer: `The bar chart compares how many people visited four attractions in the city of Brimley in two separate years, 2012 and 2022.

Overall, three of the four attractions drew more visitors in 2022 than a decade earlier, with the Art Gallery being the only exception. The Science Museum replaced the City Zoo as the most popular venue, while the Maritime Museum remained the least visited despite growing the fastest.

In 2012, the City Zoo attracted the largest number of visitors, at 520,000, followed by the Science Museum with 410,000. Ten years later the zoo's figure had edged up to 540,000, whereas attendance at the Science Museum had climbed by roughly half to reach 620,000, the highest figure on the chart.

The Art Gallery welcomed 380,000 people in 2012, but this fell slightly to 350,000 by 2022. By contrast, visitor numbers at the Maritime Museum more than doubled, from 150,000 to 310,000, although it was still the smallest of the four attractions in both years.`,
            tag: "writing.task1-overview",
          },
        ],
      },
    ],
    errorReview: [
      "Copying the prompt word for word as the introduction instead of paraphrasing it.",
      "Changing the meaning while paraphrasing, for example turning 'percentage' into 'number' or 'households' into 'people'.",
      "Writing no overview, or hiding it at the end where it is rushed or never finished.",
      "Filling the overview with figures instead of describing the main patterns in words.",
      "Giving opinions or reasons ('because of government policy') that the chart does not show.",
      "Writing 'shows about' or 'the graph is showing' instead of 'shows' or 'gives information about'.",
    ],
    completionCriteria: [
      "Scored at least 9 out of 11 on the automatically marked questions.",
      "Wrote one introduction-plus-overview and one full response of at least 150 words within 20 minutes.",
      "Compared your overview with the model and confirmed that it contains two main features and no figures.",
    ],
    tags: ["writing.task1-overview", "writing.task1-data-language"],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w3d2",
    week: 3,
    day: 2,
    title: "Task 1: Line Graphs and Bar Charts",
    skill: "writing",
    minutes: 120,
    objective:
      "Select and group the key features of a line graph or bar chart and report them with accurate trend and comparison language.",
    concept: [
      {
        type: "p",
        text: "A line graph or bar chart usually contains far more data than you can describe in 150 to 190 words. The task says 'selecting and reporting the main features', so selection is part of what is assessed. A response that mechanically lists every number shows less skill than one that chooses eight to ten figures and explains how they relate.",
      },
      { type: "h", text: "What counts as a key feature" },
      {
        type: "list",
        items: [
          "Starting and finishing points of each line or category.",
          "The highest and lowest values (peaks and low points).",
          "The largest change and anything that stays stable.",
          "Crossover points, where one line overtakes another.",
          "Clear exceptions to the general pattern.",
        ],
      },
      { type: "h", text: "Grouping" },
      {
        type: "p",
        text: "Put similar things together. With trends over time, group lines that move in the same direction (the risers in one paragraph, the fallers in another). With bar charts that have no time dimension, group by size (the largest categories, then the smallest) or by the pattern they share. Never write one paragraph per year or one sentence per bar.",
      },
      { type: "h", text: "Trend language: two structures" },
      {
        type: "table",
        headers: ["Verb + adverb", "There was a/an + adjective + noun", "Meaning"],
        rows: [
          ["rose sharply / steeply", "a sharp / steep rise in", "large, fast increase"],
          ["increased steadily / gradually", "a steady / gradual increase in", "regular, slower increase"],
          ["fell dramatically / plummeted", "a dramatic fall in", "large, fast decrease"],
          ["declined slightly / marginally", "a slight / marginal decline in", "very small decrease"],
          ["remained stable / levelled off", "a period of stability in", "no real change"],
          ["fluctuated", "some fluctuation in", "moved up and down"],
          ["peaked at / reached a peak of", "a peak of", "highest point"],
        ],
      },
      {
        type: "tip",
        text: "Prepositions carry the data. Rose FROM 20 TO 60; rose BY 40 (the size of the change); a rise OF 40; a rise IN sales (what changed); stood AT 20; peaked AT 60.",
      },
      { type: "h", text: "Comparison language" },
      {
        type: "list",
        items: [
          "Multiples: twice as many passengers as; three times as much electricity as; half as many.",
          "Degree: considerably / slightly higher than; far fewer than; almost as popular as.",
          "Contrast: whereas, while, by contrast, compared with.",
          "Ranking: the most common, the second-largest, the least popular.",
        ],
      },
      {
        type: "p",
        text: "Match the tense to the time shown: past simple for finished periods, past perfect for a change completed before a later point ('by 2020 it had fallen to 50'), and 'is projected to' or 'is expected to' for future figures. A chart with no date is described in the present simple.",
      },
      {
        type: "example",
        text: "Bus use declined steadily, from 320,000 passengers a month in 2000 to 210,000 in 2020, whereas tram use more than tripled over the same period.",
      },
    ],
    workedExamples: [
      {
        title: "Selecting and grouping from a line graph",
        body: `Monthly passengers (thousands) using three types of transport in the city of Varden
2000: bus 320, tram 90, bicycle hire 20
2005: bus 300, tram 120, bicycle hire 25
2010: bus 260, tram 180, bicycle hire 60
2015: bus 230, tram 240, bicycle hire 110
2020: bus 210, tram 290, bicycle hire 115

Key features selected: bus highest at first but falls throughout (320 to 210); tram rises throughout and overtakes bus between 2010 and 2015 (90 to 290); bicycle hire lowest throughout, flat to 2005, rises sharply to 2015, then levels off.

Grouping: paragraph 1 = bus (the only falling line); paragraph 2 = tram and bicycle hire (both rising).`,
        explanation:
          "Fifteen figures are available; the selection keeps the start and end of each line, the crossover and the change of pace in bicycle hire. Grouping by direction gives two balanced paragraphs and makes the contrast in the overview easy to support.",
      },
      {
        title: "A detail paragraph using varied trend language",
        body: `In 2000, buses were by far the most widely used form of transport in Varden, carrying 320,000 passengers a month. However, this figure declined steadily over the following two decades, dropping to 260,000 in 2010 and reaching a low of 210,000 in 2020. This represented a fall of roughly a third over the period as a whole.`,
        explanation:
          "The paragraph gives a starting point, a midpoint and an end point rather than all five figures. It uses three different ways of expressing decrease (declined steadily, dropping to, a fall of) and one approximation: 110 out of 320 is about 34%, so 'roughly a third' is accurate.",
      },
      {
        title: "Comparing categories in a bar chart with no time trend",
        body: `Percentage of adults who exercised at least three times a week, by age group and sex (one year)
18-29: men 52, women 48
30-49: men 38, women 41
50-69: men 30, women 36
70 and over: men 18, women 22

Model paragraph: Regular exercise was most common among the youngest adults, about half of whom were active at least three times a week (52% of men and 48% of women). This was the only age group in which men were more active than women. In every older group the pattern was reversed, with women ahead by between three and six percentage points, and participation was lower in each successive age band, at around a fifth of those aged 70 and over.`,
        explanation:
          "With no dates there are no 'rises' or 'falls' over time, so the language is comparative: most common, the only group in which, ahead by, lower in each successive age band, around a fifth. Figures are grouped by pattern (youngest group versus the rest) instead of bar by bar.",
      },
    ],
    guided: [
      {
        id: "w3d2-g1",
        title: "Trend and comparison language: guided practice",
        instructions: "Use the Varden transport data to answer the questions, then write one detail paragraph.",
        passage: `Monthly passengers (thousands) using three types of transport in the city of Varden
2000: bus 320, tram 90, bicycle hire 20
2005: bus 300, tram 120, bicycle hire 25
2010: bus 260, tram 180, bicycle hire 60
2015: bus 230, tram 240, bicycle hire 110
2020: bus 210, tram 290, bicycle hire 115`,
        questions: [
          {
            id: "w3d2-g1-q1",
            type: "sentence-completion",
            prompt:
              "Choose the correct word: 'Between 2000 and 2020, the number of bus passengers ______ steadily from 320,000 to 210,000.'",
            options: ["declined", "fluctuated", "soared", "levelled off"],
            answer: ["declined"],
            explanation:
              "The figure goes down at every point, so it declined. 'Fluctuated' means it moved up and down, 'soared' means it rose very fast, and 'levelled off' means it stopped changing.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-g1-q2",
            type: "sentence-completion",
            prompt:
              "Complete with ONE preposition: 'Tram use rose ______ 200,000 passengers over the period, from 90,000 to 290,000.'",
            answer: ["by"],
            maxWords: 1,
            explanation: "'By' gives the size of the change (290 minus 90). 'To' would give the final figure.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-g1-q3",
            type: "multiple-choice",
            prompt:
              "Which sentence correctly changes 'Bicycle hire increased sharply between 2005 and 2015' into the noun structure?",
            options: [
              "There was a sharp increase in bicycle hire between 2005 and 2015.",
              "There was a sharply increase in bicycle hire between 2005 and 2015.",
              "There had a sharp increase in bicycle hire between 2005 and 2015.",
              "It was a sharp increasing of bicycle hire between 2005 and 2015.",
            ],
            answer: ["There was a sharp increase in bicycle hire between 2005 and 2015."],
            explanation:
              "The adverb 'sharply' becomes the adjective 'sharp' before the noun 'increase', and the structure is 'There was a ... increase in ...'.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-g1-q4",
            type: "multiple-choice",
            prompt: "What is the best way to group the Varden data into two detail paragraphs?",
            options: [
              "One paragraph for 2000 to 2010 and one for 2010 to 2020, giving all three figures for every year.",
              "One paragraph for buses, which fell, and one for trams and bicycle hire, which both rose.",
              "One paragraph listing all fifteen figures in the order of the table, split halfway.",
              "One paragraph for bicycle hire and trams in alphabetical order, then buses.",
            ],
            answer: ["One paragraph for buses, which fell, and one for trams and bicycle hire, which both rose."],
            explanation: "Grouping by direction of change produces a clear contrast and avoids a year-by-year list.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-g1-q5",
            type: "error-correction",
            prompt: "Which version corrects the error? 'The number of tram passengers was increased to 290,000.'",
            options: [
              "The number of tram passengers increased to 290,000.",
              "The number of tram passengers was increase to 290,000.",
              "The number of tram passengers were increased to 290,000.",
              "The number of tram passengers has been increased to 290,000.",
            ],
            answer: ["The number of tram passengers increased to 290,000."],
            explanation:
              "Trend verbs such as increase, rise, fall and decline are used in the active voice when a figure changes by itself. The passive suggests that somebody deliberately increased it.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-g1-q6",
            type: "open-writing",
            prompt:
              "Write the second detail paragraph for the Varden data, describing tram use and bicycle hire. Include the crossover with buses and the change of pace in bicycle hire.",
            minWords: 60,
            guidance: [
              "Task Achievement: include start and end figures for both, the point where trams overtook buses, and the levelling off of bicycle hire after 2015.",
              "Coherence and Cohesion: open with a contrast marker that links back to the paragraph on buses.",
              "Lexical Resource: use at least three different trend expressions and one multiple (for example 'more than tripled').",
              "Grammatical Range and Accuracy: check prepositions with every figure (from, to, by, at).",
            ],
            modelAnswer:
              "In contrast, the other two forms of transport became more popular. Tram use grew steadily throughout the period, more than tripling from 90,000 passengers a month in 2000 to 290,000 in 2020, and it overtook the bus between 2010 and 2015. Bicycle hire started from a much lower base of 20,000 and changed little until 2005, after which it rose sharply to 110,000 in 2015 before levelling off at 115,000.",
            tag: "writing.task1-trends",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d2-i1",
        title: "Line graph language and a full Task 1",
        instructions:
          "Question 3 refers to the Varden figures for 2020 (repeated below). Answer questions 1 to 7, then write a full response on the Estavia data in about 20 minutes.",
        passage: `Varden, 2020 (thousand passengers a month): bus 210, tram 290, bicycle hire 115

Line graph: electricity generated in Estavia by source, 1990 to 2020 (terawatt-hours)
1990: coal 120, gas 40, nuclear 60, renewables 10
2000: coal 130, gas 70, nuclear 60, renewables 15
2010: coal 95, gas 100, nuclear 58, renewables 45
2020: coal 50, gas 110, nuclear 55, renewables 105`,
        questions: [
          {
            id: "w3d2-i1-q1",
            type: "sentence-completion",
            prompt: "Complete with ONE word: 'Sales ______ at 5,000 units in 2018 before falling back the following year.'",
            answer: ["peaked"],
            maxWords: 1,
            explanation: "'Peaked at' introduces the highest point. The alternative noun structure is 'reached a peak of'.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q2",
            type: "sentence-completion",
            prompt: "Choose the correct word: 'The figure remained ______ at around 40% throughout the decade.'",
            options: ["stable", "steep", "dramatic", "gradual"],
            answer: ["stable"],
            explanation:
              "'Remained stable' means there was no significant change. The other adjectives describe the speed or size of a change and cannot follow 'remained' here.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q3",
            type: "sentence-completion",
            prompt:
              "Choose the correct phrase: 'In 2020, trams carried more than twice ______ passengers as the bicycle hire scheme.'",
            options: ["as many", "so many", "more", "as much"],
            answer: ["as many"],
            explanation:
              "The pattern is 'twice as many + countable noun + as'. Passengers are countable, so 'as much' is wrong. 290 is about two and a half times 115, so 'more than twice' is accurate.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q4",
            type: "multiple-choice",
            prompt:
              "Nuclear output in Estavia went from 60 to 55 terawatt-hours over thirty years. Which adverb best describes this fall?",
            options: ["marginally", "dramatically", "steeply", "rapidly"],
            answer: ["marginally"],
            explanation:
              "A fall of 5 units in thirty years is very small and slow, so 'fell marginally' or 'declined slightly' is accurate. Exaggerated adverbs are an accuracy error.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q5",
            type: "multiple-choice",
            prompt: "A graph includes forecasts up to 2040. Which sentence uses an appropriate verb form?",
            options: [
              "By 2040, the population is projected to reach 9 million.",
              "By 2040, the population reached 9 million.",
              "By 2040, the population has reached 9 million.",
              "By 2040, the population was reaching 9 million.",
            ],
            answer: ["By 2040, the population is projected to reach 9 million."],
            explanation:
              "Future figures are predictions, so use 'is projected to', 'is expected to' or 'is forecast to'. Past tenses cannot describe a future date.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q6",
            type: "error-correction",
            prompt: "Which version corrects the error? 'There was a dramatic rise of the number of users.'",
            options: [
              "There was a dramatic rise in the number of users.",
              "There was a dramatic rise on the number of users.",
              "There was a dramatically rise in the number of users.",
              "There were a dramatic rise at the number of users.",
            ],
            answer: ["There was a dramatic rise in the number of users."],
            explanation:
              "Use 'a rise in' for the thing that changed and 'a rise of' for the amount: 'a rise in users', 'a rise of 20%'.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q7",
            type: "multiple-choice",
            prompt: "Which of the following is NOT a key feature worth selecting from a line graph?",
            options: [
              "The point at which one line overtakes another",
              "The highest value reached by each line",
              "The exact figure for every category in every year",
              "A line that stays almost flat while the others change",
            ],
            answer: ["The exact figure for every category in every year"],
            explanation:
              "Reporting every figure is listing, not selecting. Crossovers, peaks and stable lines are exactly the features that deserve a mention.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d2-i1-q8",
            type: "open-writing",
            prompt: `The line graph shows the amount of electricity generated from four sources in Estavia between 1990 and 2020 (data above).

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words in about 20 minutes.`,
            minWords: 150,
            guidance: [
              "The overview should capture the shift from coal to gas and renewables, and the stability of nuclear power.",
              "Mention the crossover in 2010, when gas overtook coal, and coal's peak in 2000.",
              ...T1_CHECK,
            ],
            modelAnswer: `The line graph illustrates how much electricity was produced from four different energy sources in Estavia between 1990 and 2020, measured in terawatt-hours.

Overall, there was a clear shift away from coal towards gas and renewables, while nuclear output hardly changed. Coal was by far the leading source at the start of the period, but by the end it had fallen to last place, with gas and renewables the two main sources.

In 1990, coal generated 120 terawatt-hours, twice as much as nuclear and three times as much as gas. After peaking at 130 in 2000, coal production fell steeply, to 95 in 2010 and then to only 50 in 2020. Nuclear power, by contrast, remained almost flat, slipping marginally from 60 to 55 terawatt-hours over the three decades.

Gas-fired generation rose steadily from 40 terawatt-hours in 1990 to 100 in 2010, at which point it overtook coal, and then increased more slowly to 110. The most dramatic growth was in renewables: having stood at just 10 terawatt-hours in 1990, the figure tripled between 2000 and 2010 and then more than doubled to 105 in 2020.`,
            tag: "writing.task1-trends",
          },
        ],
      },
    ],
    errorReview: [
      "Describing every figure in order instead of selecting peaks, low points, crossovers and start and end values.",
      "Using trend verbs in the passive ('was increased', 'was dropped') when the figure changed by itself.",
      "Confusing 'rose by 40' (the change) with 'rose to 40' (the final value), or writing 'a rise of sales' instead of 'a rise in sales'.",
      "Exaggerating small changes with 'dramatically' or 'plummeted', which makes the report inaccurate.",
      "Using time-trend language ('increased over the years') for a bar chart that compares categories in a single year.",
      "Mixing tenses, for example the present simple for a period that ended in 2020.",
    ],
    completionCriteria: [
      "Scored at least 10 out of 12 on the automatically marked questions.",
      "Wrote the Estavia response in 20 minutes with at least 150 words and two clearly grouped detail paragraphs.",
      "Used at least five different trend or comparison expressions and checked each quoted figure against the data.",
    ],
    tags: ["writing.task1-trends", "writing.task1-overview", "writing.task1-data-language"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w3d3",
    week: 3,
    day: 3,
    title: "Task 1: Tables, Pie Charts and Accurate Data Language",
    skill: "writing",
    minutes: 120,
    objective:
      "Report the main features of tables and pie charts using accurate proportion language and honest approximations.",
    concept: [
      {
        type: "p",
        text: "Tables and pie charts test the same skills as graphs, but they hide the patterns. A table has no lines to show you a trend, and a pie chart shows shares of a whole instead of quantities. Your job is to find the pattern first and then express proportions precisely.",
      },
      { type: "h", text: "Reading a table quickly" },
      {
        type: "list",
        items: [
          "Scan each column and circle its highest and lowest figure.",
          "Scan each row and note whether it rises, falls or stays level.",
          "Look for one pattern that holds for most rows (for example, 'the older the group, the higher the figure') and one exception.",
          "Check totals and units: thousands, percentages, hours per week.",
        ],
      },
      { type: "h", text: "Pie charts" },
      {
        type: "p",
        text: "A single pie chart is described by size: the largest slices first, then the smallest, grouping minor categories together. Two pie charts from different years are described by change: which shares grew, which shrank and which stayed the same. Remember that a larger share does not always mean a larger quantity if the total has changed, so write about 'the proportion of' or 'the share of' unless totals are given.",
      },
      { type: "h", text: "Fractions and approximations" },
      {
        type: "table",
        headers: ["Figure", "Accurate wording"],
        rows: [
          ["10%", "a tenth / one in ten"],
          ["19%", "just under a fifth / almost one in five"],
          ["24%", "just under a quarter / almost a quarter"],
          ["33%", "a third / one in three"],
          ["48%", "just under half / nearly half"],
          ["52%", "just over half / slightly more than half"],
          ["68%", "just over two thirds"],
          ["74%", "almost three quarters"],
        ],
      },
      {
        type: "p",
        text: "Approximating shows range, but only when it is honest. 48% is 'just under half', never simply 'half', and 30% is 'three in ten' or 'just under a third', not 'a third'. A useful habit is to give the fraction in words and the exact figure in brackets the first time: 'almost three quarters (74%)'.",
      },
      { type: "h", text: "Verbs and nouns for shares" },
      {
        type: "list",
        items: [
          "Housing accounted for / made up / constituted / represented 33% of spending.",
          "The largest share of spending went on housing.",
          "The proportion of / the percentage of / the share of income spent on food fell.",
          "The figure for transport was 15%.",
        ],
      },
      {
        type: "tip",
        text: "'Percent' follows a number (30 percent, 30%); 'percentage' is the noun (the percentage of students). Use 'the number of' with countable nouns (the number of people) and 'the amount of' with uncountable nouns (the amount of money).",
      },
      {
        type: "example",
        text: "Housing accounted for just under a quarter of household spending in 1995 (24%), but by 2020 this had risen to a third, making it the largest single category.",
      },
    ],
    workedExamples: [
      {
        title: "Two pie charts: describing change in shares",
        body: `Household spending in Lumeria by category (percentage of total)
1995: housing 24, food 30, transport 14, leisure 10, clothing 12, other 10
2020: housing 33, food 19, transport 15, leisure 16, clothing 6, other 11

Overview: Overall, housing replaced food as the largest area of household expenditure, and the share spent on leisure also grew, whereas the proportions devoted to food and clothing fell markedly. Spending on transport and other items was almost unchanged.`,
        explanation:
          "The overview is organised by direction of change: two categories up, two down, two stable. It identifies the largest slice in each year without quoting percentages. All six categories are covered in two sentences, which is possible only because they were grouped.",
      },
      {
        title: "A table: finding the pattern and the exception",
        body: `Main source of news by age group, 2023 (percentage of each group)
16-24: television 21, online 74, print 5
25-44: television 34, online 58, print 8
45-64: television 55, online 30, print 15
65 and over: television 68, online 10, print 22

Model paragraph: Online sources dominated among younger adults, being the main source of news for almost three quarters of 16-24-year-olds (74%) and nearly three in five of those aged 25 to 44. Among people aged 45 and over, however, television took over: just over half of the 45-64 group and around two thirds of the oldest group relied on it. Print was the least popular source in every group except the over-65s, of whom roughly one in five still preferred newspapers.`,
        explanation:
          "The pattern is that online use falls and television use rises with age; the exception is print, which is last everywhere except among the oldest group, where online is last. Each approximation is checked: 74 is almost 75, 58 is nearly 60, 55 is just over half, 68 is about two thirds, 22 is roughly one in five.",
      },
      {
        title: "Correcting inaccurate data language",
        body: `Draft: The percent of people who use online news is three quarters in young people. The amount of old people who read print is a quarter. Half of the 45-64 group watch television.

Improved: The percentage of young adults who relied on online news was almost three quarters. The number of older people who preferred print was much smaller, at just over a fifth of that age group. Slightly more than half of the 45-64 group relied on television.`,
        explanation:
          "Four corrections: 'percent' becomes the noun 'percentage'; 'amount of people' becomes 'number of people'; the approximations are made honest (74% is almost three quarters, 22% is just over a fifth and not a quarter, 55% is slightly more than half); and the tense becomes past because the data is from 2023.",
      },
    ],
    guided: [
      {
        id: "w3d3-g1",
        title: "Proportion language: guided practice",
        instructions: "Use the Lumeria spending data to answer the questions, then write one detail paragraph.",
        passage: `Household spending in Lumeria by category (percentage of total)
1995: housing 24, food 30, transport 14, leisure 10, clothing 12, other 10
2020: housing 33, food 19, transport 15, leisure 16, clothing 6, other 11`,
        questions: [
          {
            id: "w3d3-g1-q1",
            type: "multiple-choice",
            prompt: "Which phrase accurately describes the share of spending on housing in 1995?",
            options: ["just under a quarter", "exactly a quarter", "a fifth", "nearly a third"],
            answer: ["just under a quarter"],
            explanation: "The figure is 24%, one point below a quarter (25%). A fifth is 20% and a third is 33%.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-g1-q2",
            type: "multiple-choice",
            prompt: "Which phrase accurately describes the share of spending on housing in 2020?",
            options: ["about a third", "about a quarter", "about half", "about two fifths"],
            answer: ["about a third"],
            explanation: "33% is one third. A quarter is 25%, two fifths is 40% and half is 50%.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-g1-q3",
            type: "sentence-completion",
            prompt: "Complete with ONE word: 'In 1995, food ______ for 30% of household spending.'",
            answer: ["accounted"],
            maxWords: 1,
            explanation:
              "'Accounted for' is the verb that takes the preposition 'for' with a share. 'Made up' and 'represented' are alternatives but are not followed by 'for'.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-g1-q4",
            type: "error-correction",
            prompt: "Which version corrects the error? 'The percent of spending on clothing halved.'",
            options: [
              "The percentage of spending on clothing halved.",
              "The percents of spending on clothing halved.",
              "The percent in spending on clothing halved.",
              "The percentage of spending on clothing was halved by people.",
            ],
            answer: ["The percentage of spending on clothing halved."],
            explanation:
              "'Percentage' is the noun; 'percent' is used after a number. The figure fell from 12% to 6%, so 'halved' is exact.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-g1-q5",
            type: "sentence-completion",
            prompt: "Choose the correct word: 'The ______ of money spent on leisure rose over the period.'",
            options: ["amount", "number", "few", "many"],
            answer: ["amount"],
            explanation:
              "Money is uncountable, so it takes 'amount'. 'Number' is used with countable plural nouns such as 'people' or 'households'.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-g1-q6",
            type: "open-writing",
            prompt:
              "Write one detail paragraph describing the main changes in Lumerian household spending between 1995 and 2020. Use at least three fractions or approximations.",
            minWords: 70,
            guidance: [
              "Task Achievement: cover the rise in housing and leisure, the fall in food and clothing, and the stability of transport and other items.",
              "Task Achievement: check every approximation against the data (for example, 19% is slightly less than a fifth).",
              "Lexical Resource: vary the verbs for shares (accounted for, made up, the share devoted to).",
              "Grammatical Range and Accuracy: use the past perfect at least once for a change completed by 2020.",
            ],
            modelAnswer:
              "The most striking changes concerned housing and food. Housing accounted for just under a quarter of household spending in 1995 (24%), but this had risen to a third by 2020, making it the largest category. Food moved in the opposite direction, falling from 30% to slightly less than a fifth. Spending on clothing halved, from 12% to 6%, whereas the share devoted to leisure grew from a tenth to 16%. Transport and other items changed very little, each rising by a single percentage point.",
            tag: "writing.task1-data-language",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d3-i1",
        title: "Tables and proportions, plus a full Task 1",
        instructions:
          "Use the news table for questions 1 to 7. Then write a full response on the Halden University table in about 20 minutes.",
        passage: `Main source of news by age group, 2023 (percentage of each group)
16-24: television 21, online 74, print 5
25-44: television 34, online 58, print 8
45-64: television 55, online 30, print 15
65 and over: television 68, online 10, print 22

International students at Halden University by region of origin (percentage of all international students)
East Asia: 38 (2010), 31 (2020)
South Asia: 12 (2010), 27 (2020)
Europe: 30 (2010), 18 (2020)
Africa: 8 (2010), 14 (2020)
The Americas: 12 (2010), 10 (2020)
Total number of international students: 4,200 (2010), 7,500 (2020)`,
        questions: [
          {
            id: "w3d3-i1-q1",
            type: "sentence-completion",
            prompt:
              "Choose the accurate phrase: 'Among 16-24-year-olds, ______ used online sources as their main source of news.'",
            options: ["almost three quarters", "just over three quarters", "two thirds", "nearly half"],
            answer: ["almost three quarters"],
            explanation: "74% is one point below 75%, so 'almost three quarters' is accurate; 'just over' would be wrong.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-i1-q2",
            type: "sentence-completion",
            prompt:
              "Complete with ONE word or a number: 'Only one in ______ people aged 65 and over got their news mainly online.'",
            answer: ["ten", "10"],
            maxWords: 1,
            allowNumber: true,
            explanation: "10% is one in ten.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-i1-q3",
            type: "multiple-choice",
            prompt: "Which is the best overview of the news table?",
            options: [
              "Overall, the older the age group, the more it relied on television and print, whereas online sources dominated among younger adults.",
              "Overall, 74% of young people used online news and 68% of old people used television.",
              "Overall, the table shows four age groups and three news sources in 2023.",
              "Overall, online news was the most popular source in every age group.",
            ],
            answer: [
              "Overall, the older the age group, the more it relied on television and print, whereas online sources dominated among younger adults.",
            ],
            explanation:
              "It states the pattern across all groups in words. The second option is detail, the third describes the layout, and the fourth is false for the two older groups.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d3-i1-q4",
            type: "multiple-choice",
            prompt: "Which phrase accurately describes the share of over-65s who relied on television (68%)?",
            options: ["just over two thirds", "just under two thirds", "three quarters", "a little over half"],
            answer: ["just over two thirds"],
            explanation: "Two thirds is about 67%, so 68% is just over two thirds. Three quarters (75%) would overstate it.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-i1-q5",
            type: "error-correction",
            prompt: "Which version corrects the error? 'The amount of people who read newspapers was low.'",
            options: [
              "The number of people who read newspapers was low.",
              "The amount of peoples who read newspapers was low.",
              "The amounts of people who read newspapers were low.",
              "The number of people who read newspapers were low.",
            ],
            answer: ["The number of people who read newspapers was low."],
            explanation:
              "People are countable, so use 'the number of'. The verb agrees with 'number' (singular): 'the number ... was'.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-i1-q6",
            type: "sentence-completion",
            prompt: "Choose the correct word: 'Print was the least popular source in every age group ______ the over-65s.'",
            options: ["except", "despite", "unless", "without"],
            answer: ["except"],
            explanation:
              "Print has the lowest figure in the three younger groups; among the over-65s, online (10%) is lower than print (22%). 'Except' introduces the one exception.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-i1-q7",
            type: "multiple-choice",
            prompt: "Which sentence reports the data for the 45-64 age group accurately?",
            options: [
              "Just over half of 45-64-year-olds relied on television, nearly twice the proportion who used online sources.",
              "Exactly half of 45-64-year-olds relied on television, the same proportion as used online sources.",
              "A third of 45-64-year-olds relied mainly on print.",
              "Online sources were the main source of news for most 45-64-year-olds.",
            ],
            answer: [
              "Just over half of 45-64-year-olds relied on television, nearly twice the proportion who used online sources.",
            ],
            explanation:
              "Television is 55% (just over half) and online is 30%; 55 is a little less than twice 30, so 'nearly twice' is accurate. Print is 15%, not a third.",
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d3-i1-q8",
            type: "open-writing",
            prompt: `The table shows the regions of origin of international students at Halden University in 2010 and 2020, and the total number of international students in each year (data above).

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words in about 20 minutes.`,
            minWords: 150,
            guidance: [
              "The overview should mention both the growth in the total and the change in the mix of regions.",
              "Use at least four fractions or approximations and make sure each one is accurate.",
              ...T1_CHECK,
            ],
            modelAnswer: `The table gives information about where international students at Halden University came from in 2010 and 2020, together with the total number enrolled in each year.

Overall, the international student population grew considerably, and its make-up became more balanced. East Asia remained the largest source region, but South Asia and Africa gained a much greater share, largely at the expense of Europe.

The total number of overseas students rose from 4,200 to 7,500, an increase of almost 80 per cent. In 2010, just under two fifths of them (38%) were from East Asia and three in ten were European, so these two regions together accounted for over two thirds of the total. A decade later, their shares had dropped to 31% and 18% respectively.

By contrast, the proportion of students from South Asia more than doubled, from 12% to 27%, making it the second-largest group. The figure for Africa also climbed markedly, from 8% to 14%. Students from the Americas made up roughly one in ten of the total in both years, with only a marginal fall from 12% to 10%.`,
            tag: "writing.task1-data-language",
          },
        ],
      },
    ],
    errorReview: [
      "Rounding dishonestly, for example calling 48% 'half' or 22% 'a quarter' without 'just under' or 'almost'.",
      "Writing 'the percent of' instead of 'the percentage of', or 'the amount of people' instead of 'the number of people'.",
      "Describing every cell of a table row by row instead of finding one pattern and one exception.",
      "Treating a larger share as a larger quantity when the totals for the two years are different.",
      "Using a plural verb after 'the number of' ('the number of students were') or a singular verb after 'a number of'.",
    ],
    completionCriteria: [
      "Scored at least 10 out of 12 on the automatically marked questions.",
      "Wrote the Halden University response in 20 minutes with at least 150 words.",
      "Checked every fraction and approximation in your response against the data and found no inaccurate rounding.",
    ],
    tags: ["writing.task1-data-language", "writing.task1-overview"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w3d4",
    week: 3,
    day: 4,
    title: "Task 1: Maps and Process Diagrams",
    skill: "writing",
    minutes: 120,
    objective:
      "Describe a process using the passive voice and clear sequencing, and describe changes between two maps using accurate location and change language.",
    concept: [
      {
        type: "p",
        text: "Maps and processes contain no numbers, so candidates who have practised only graphs often panic. The four-part plan still applies: introduction, overview, two detail paragraphs. What changes is the language. Because the app cannot display images in lessons, each diagram here is given as a written list of stages or features.",
      },
      { type: "h", text: "Process diagrams" },
      {
        type: "p",
        text: "The overview of a process states how many stages there are, where it begins and ends, and whether it is linear or a cycle. In the detail paragraphs every stage must be mentioned, in order, because omitting a stage is omitting a key feature. Divide the stages at a natural halfway point.",
      },
      {
        type: "list",
        items: [
          "Manufacturing processes: present simple passive, because the action matters and the person does not (the paper is sorted; the bottles are labelled).",
          "Natural processes: mostly present simple active (the eggs hatch; water evaporates).",
          "Sequencing: first, next, then, after that, subsequently, at the following stage, finally.",
          "Linking two stages in one sentence: once / after it has been dried, ...; before being packed, ...; ..., after which it is cooled.",
          "Purpose and result: in order to remove the ink; so that the juice is extracted.",
        ],
      },
      {
        type: "example",
        text: "Once the paper has been sorted, it is shredded and mixed with water to form a pulp, which is then cleaned before the ink is removed.",
      },
      { type: "h", text: "Maps" },
      {
        type: "p",
        text: "The overview of a pair of maps states the general nature of the change (more residential, more commercial, less green space) and anything important that stayed the same. Organise the details by area (north of the river, then south) or by type of change. Choose the tense from the dates: two past dates take the past simple; a past date compared with the present takes the present perfect; a proposed plan takes the future ('will be built', 'is planned to').",
      },
      {
        type: "table",
        headers: ["Type of change", "Useful language (usually passive)"],
        rows: [
          ["Removal", "was demolished / knocked down / cleared / removed"],
          ["Replacement", "was replaced by / made way for / on the site of the former ..."],
          ["Addition", "was built / constructed / added / a new ... has been opened"],
          ["Alteration", "was extended / enlarged / converted into / pedestrianised / relocated to"],
          ["No change", "remains unchanged / is still in its original position"],
        ],
      },
      {
        type: "list",
        items: [
          "Compass points: in the north-east corner; to the south of the river; on the western side.",
          "Relative position: next to, adjacent to, opposite, between, along the riverbank, at the end of Main Road.",
          "Do not write 'on the left' or 'at the top' when the map has a compass.",
        ],
      },
      {
        type: "tip",
        text: "For both task types, count before you write: the number of stages in a process, or the number of changes on a map. The count goes into your overview and stops you leaving anything out.",
      },
    ],
    workedExamples: [
      {
        title: "Process: overview and first detail paragraph",
        body: `Diagram (described): how recycled paper is produced
1. Waste paper is collected from households and offices.
2. It is sorted by grade and contaminants such as staples and plastic are removed.
3. It is shredded and mixed with water and chemicals to form pulp.
4. The pulp is cleaned and ink is removed by passing air bubbles through it.
5. The pulp is sprayed onto a moving mesh conveyor and water drains away.
6. The sheet is pressed between heated rollers and dried.
7. The paper is wound onto large reels.
8. The reels are cut to size and delivered to printers.

Model: The diagram illustrates how waste paper is recycled to make new paper.

Overall, this is a linear process made up of eight main stages, beginning with the collection of used paper and ending with the delivery of the finished product to printers.

First, waste paper is collected from households and offices. It is then sorted by grade, and contaminants such as staples and plastic are removed. Once this has been done, the paper is shredded and mixed with water and chemicals so that it forms a pulp. At the fourth stage, the pulp is cleaned and air bubbles are passed through it in order to remove the ink.`,
        explanation:
          "The overview gives the number of stages, the type of process and its start and end. In the detail paragraph every verb describing a manufacturing step is passive (is collected, are removed, is shredded), while 'forms' is active because the pulp forms by itself. Four different sequencing devices are used: First, then, Once this has been done, At the fourth stage.",
      },
      {
        title: "Maps: describing change by area",
        body: `Maps (described): the village of Mersham in 1990 and today
1990: farmland north of the river; one road bridge; a small fishing harbour in the east; a row of cottages along Main Road; a primary school in the west; woodland in the south-west corner.
Today: a housing estate on the former farmland; the road bridge plus a new footbridge; the harbour is now a marina with a café and car park; the cottages are unchanged; the school is larger and has a sports field; half of the woodland has been replaced by a supermarket.

Model overview: Overall, Mersham has become considerably more developed, with housing and commercial facilities taking the place of farmland and woodland, while the original cottages have survived.

Model detail sentence: In the east, the fishing harbour has been converted into a marina, and a café and car park have been added beside it.`,
        explanation:
          "Because one map shows 'today', the present perfect passive is used (has been converted, have been added). The overview names the general direction of change and the one thing that did not change. The detail sentence begins with a location phrase so that the reader always knows where on the map they are.",
      },
      {
        title: "Joining stages to avoid a list",
        body: `List-like: The pulp is sprayed onto a conveyor. The water drains away. The sheet is pressed. The sheet is dried. The paper is wound onto reels.

Improved: Next, the pulp is sprayed onto a moving mesh conveyor, where the water drains away, leaving a thin sheet. This sheet is pressed between heated rollers and dried, after which it is wound onto large reels.`,
        explanation:
          "A relative clause (where the water drains away), a participle clause (leaving a thin sheet) and 'after which' turn five short sentences into two. This improves cohesion and shows grammatical range without adding any information that is not in the diagram.",
      },
    ],
    guided: [
      {
        id: "w3d4-g1",
        title: "Process language: guided practice",
        instructions: "Use the description of the paper-recycling diagram to answer the questions, then write one paragraph.",
        passage: `How recycled paper is produced
1. Waste paper is collected from households and offices.
2. It is sorted by grade and contaminants such as staples and plastic are removed.
3. It is shredded and mixed with water and chemicals to form pulp.
4. The pulp is cleaned and ink is removed by passing air bubbles through it.
5. The pulp is sprayed onto a moving mesh conveyor and water drains away.
6. The sheet is pressed between heated rollers and dried.
7. The paper is wound onto large reels.
8. The reels are cut to size and delivered to printers.`,
        questions: [
          {
            id: "w3d4-g1-q1",
            type: "sentence-completion",
            prompt: "Choose the correct form: 'First, waste paper ______ from households and offices.'",
            options: ["is collected", "collects", "is collecting", "has collected"],
            answer: ["is collected"],
            explanation:
              "The paper does not collect anything; it receives the action, so the present simple passive is needed.",
            tag: "grammar.passive",
          },
          {
            id: "w3d4-g1-q2",
            type: "sentence-completion",
            prompt: "Choose the best word: '______ the paper has been sorted, it is shredded and mixed with water.'",
            options: ["Once", "While", "Unless", "During"],
            answer: ["Once"],
            explanation:
              "'Once' + present perfect shows that one stage is complete before the next begins. 'While' would mean the two stages happen at the same time.",
            tag: "writing.task1-process",
          },
          {
            id: "w3d4-g1-q3",
            type: "sentence-completion",
            prompt:
              "Complete with the correct form of the verb in brackets (TWO words): 'The pulp is cleaned and the ink ______ (remove).'",
            answer: ["is removed"],
            maxWords: 2,
            explanation: "'Ink' is uncountable and singular, and it receives the action: is + past participle.",
            tag: "grammar.passive",
          },
          {
            id: "w3d4-g1-q4",
            type: "multiple-choice",
            prompt: "Which is the best overview of the process?",
            options: [
              "Overall, the process consists of eight main stages, beginning with the collection of waste paper and ending with the delivery of new paper to printers.",
              "Overall, recycling paper is very good for the environment and everyone should do it.",
              "Overall, first the paper is collected and then it is sorted.",
              "Overall, the diagram shows a process.",
            ],
            answer: [
              "Overall, the process consists of eight main stages, beginning with the collection of waste paper and ending with the delivery of new paper to printers.",
            ],
            explanation:
              "A process overview gives the number of stages and the start and end points. Opinions are not required, and the first two steps alone are detail, not a summary.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d4-g1-q5",
            type: "error-correction",
            prompt: "Which version corrects the error? 'After that, the pulp sprays onto a mesh conveyor.'",
            options: [
              "After that, the pulp is sprayed onto a mesh conveyor.",
              "After that, the pulp spraying onto a mesh conveyor.",
              "After that, the pulp has sprayed onto a mesh conveyor.",
              "After that, the pulp is spray onto a mesh conveyor.",
            ],
            answer: ["After that, the pulp is sprayed onto a mesh conveyor."],
            explanation: "The pulp is acted upon by a machine, so the passive (is + past participle) is required.",
            tag: "grammar.passive",
          },
          {
            id: "w3d4-g1-q6",
            type: "open-writing",
            prompt:
              "Write one paragraph describing stages 5 to 8 of the paper-recycling process. Join at least two stages in a single sentence using 'after which', 'before' or a relative clause.",
            minWords: 50,
            guidance: [
              "Task Achievement: all four stages (spraying and draining, pressing and drying, winding, cutting and delivery) must appear in order.",
              "Coherence and Cohesion: use a different sequencing device for each sentence instead of repeating 'then'.",
              "Lexical Resource: reuse the technical nouns from the diagram (conveyor, rollers, reels) accurately; do not invent synonyms for them.",
              "Grammatical Range and Accuracy: use the present simple passive for actions done to the paper and the active for things that happen by themselves (water drains away).",
            ],
            modelAnswer:
              "In the second half of the process, the clean pulp is sprayed onto a moving mesh conveyor, where the water drains away, leaving a thin sheet. This sheet is then pressed between heated rollers and dried, after which the finished paper is wound onto large reels. Finally, the reels are cut to the required size before being delivered to printers.",
            tag: "writing.task1-process",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d4-i1",
        title: "Maps and a full process task",
        instructions:
          "Use the Mersham maps for questions 1 to 5 and question 7. Question 6 is separate. Finish with a full Task 1 response on the apple juice process in about 20 minutes.",
        passage: `MAPS: the village of Mersham in 1990 and today
1990: farmland north of the river; one road bridge; a small fishing harbour in the east; a row of cottages along Main Road; a primary school in the west; woodland in the south-west corner.
Today: a housing estate on the former farmland; the road bridge plus a new footbridge; the harbour is now a marina with a café and car park; the cottages are unchanged; the school is larger and has a sports field; half of the woodland has been replaced by a supermarket.

PROCESS: how apple juice is produced commercially
1. Ripe apples are picked by hand in orchards.
2. They are transported by lorry to the factory.
3. They are washed and inspected; damaged fruit is removed and sent for animal feed.
4. The apples are crushed into pulp in a mill.
5. The pulp is pressed to extract the juice; the solid residue is used as compost.
6. The juice is filtered.
7. It is pasteurised (heated briefly to 85°C) to kill bacteria.
8. It is cooled, bottled and labelled.
9. The bottles are packed into boxes and distributed to supermarkets.`,
        questions: [
          {
            id: "w3d4-i1-q1",
            type: "sentence-completion",
            prompt: "Choose the correct form: 'The farmland north of the river ______ by a housing estate.'",
            options: ["has been replaced", "has replaced", "is replacing", "replaces"],
            answer: ["has been replaced"],
            explanation:
              "The comparison is between 1990 and today, so the present perfect is used, and the farmland receives the action, so it is passive.",
            tag: "writing.task1-maps",
          },
          {
            id: "w3d4-i1-q2",
            type: "sentence-completion",
            prompt:
              "Choose the correct location: 'The supermarket stands in the ______ corner of the village, where part of the woodland used to be.'",
            options: ["south-west", "north-east", "north-west", "south-east"],
            answer: ["south-west"],
            explanation: "The woodland was in the south-west corner, and the supermarket occupies half of that site.",
            tag: "writing.task1-maps",
          },
          {
            id: "w3d4-i1-q3",
            type: "sentence-completion",
            prompt: "Choose the best verb: 'The fishing harbour has been ______ into a marina.'",
            options: ["converted", "demolished", "removed", "constructed"],
            answer: ["converted"],
            explanation:
              "'Converted into' means changed from one use to another, and it is the only option that collocates with 'into a marina'.",
            tag: "writing.task1-maps",
          },
          {
            id: "w3d4-i1-q4",
            type: "multiple-choice",
            prompt: "Which is the best overview of the two maps?",
            options: [
              "Overall, the village has become considerably more developed, with housing and commercial facilities taking the place of farmland and woodland, while the original cottages have survived.",
              "Overall, a footbridge has been built across the river.",
              "Overall, Mersham is now a much nicer place to live than it was in 1990.",
              "Overall, the maps show Mersham in two different years.",
            ],
            answer: [
              "Overall, the village has become considerably more developed, with housing and commercial facilities taking the place of farmland and woodland, while the original cottages have survived.",
            ],
            explanation:
              "It summarises the general direction of change and notes what stayed the same. A single change is detail, and 'much nicer' is an opinion.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d4-i1-q5",
            type: "sentence-completion",
            prompt: "Complete with ONE preposition: 'A footbridge has been built ______ the river.'",
            answer: ["across", "over"],
            maxWords: 1,
            explanation: "A bridge goes across or over a river.",
            tag: "writing.task1-maps",
          },
          {
            id: "w3d4-i1-q6",
            type: "multiple-choice",
            prompt: "Two maps show a town in 1980 and in 2000. Which sentence uses the correct tense?",
            options: [
              "Between 1980 and 2000, a factory was built on the eastern side of the town.",
              "Between 1980 and 2000, a factory has been built on the eastern side of the town.",
              "Between 1980 and 2000, a factory is built on the eastern side of the town.",
              "Between 1980 and 2000, a factory will be built on the eastern side of the town.",
            ],
            answer: ["Between 1980 and 2000, a factory was built on the eastern side of the town."],
            explanation:
              "Both dates are in the past and the period is finished, so the past simple passive is correct. The present perfect is used only when one of the maps shows the present.",
            tag: "writing.task1-maps",
          },
          {
            id: "w3d4-i1-q7",
            type: "open-writing",
            prompt:
              "Write one detailed paragraph describing all the changes that have taken place in Mersham since 1990. Organise it by area and begin most sentences with a location phrase.",
            minWords: 80,
            guidance: [
              "Task Achievement: include the housing estate, the footbridge, the marina with its café and car park, the enlarged school, the supermarket and the unchanged cottages.",
              "Coherence and Cohesion: move around the map in a logical order (for example north, east, west, south-west).",
              "Lexical Resource: use at least four different change verbs (built, converted, enlarged, cleared, added).",
              "Grammatical Range and Accuracy: present perfect passive for changes up to today; check singular and plural agreement (has been / have been).",
            ],
            modelAnswer:
              "North of the river, the most noticeable change is that the farmland has disappeared completely and a housing estate has been built in its place. A footbridge has also been constructed across the river, so the village now has two crossings instead of one. In the east, the fishing harbour has been converted into a marina, and a café and car park have been added beside it. To the west, the primary school has been enlarged and now has a sports field, while roughly half of the woodland in the south-west corner has been cleared to make way for a supermarket. The row of cottages along Main Road is the only feature that remains unchanged.",
            tag: "writing.task1-maps",
          },
          {
            id: "w3d4-i1-q8",
            type: "open-writing",
            prompt: `The diagram shows how apple juice is produced commercially (stages listed above).

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words in about 20 minutes.`,
            minWords: 150,
            guidance: [
              "Task Achievement: the overview should give the number of stages, the start and end points and mention the two by-products; all nine stages must appear in the details.",
              "Coherence and Cohesion: divide the stages into two paragraphs at a natural point and vary your sequencing language.",
              "Lexical Resource: keep technical words from the diagram (pasteurised, residue, compost) and paraphrase the ordinary ones.",
              "Grammatical Range and Accuracy: present simple passive throughout, with at least one 'once' or 'after which' clause and one clause of purpose.",
            ],
            modelAnswer: `The diagram illustrates the stages by which apples are turned into bottled juice on a commercial scale.

Overall, this is a linear process consisting of nine steps, beginning with the harvesting of fruit in the orchard and ending with the delivery of the finished product to shops. Two by-products are also generated along the way, neither of which is wasted.

In the first stage, ripe apples are picked by hand and then taken by lorry to the factory. On arrival, they are washed and inspected, and any damaged fruit is removed and sent away to be used as animal feed. The remaining apples are crushed in a mill until they form a pulp.

Next, the pulp is pressed so that the juice is extracted, while the solid residue that is left behind is turned into compost. The juice is subsequently filtered and pasteurised, which involves heating it briefly to 85°C in order to kill bacteria. Once it has cooled, the juice is bottled and labelled. Finally, the bottles are packed into boxes and distributed to supermarkets.`,
            tag: "writing.task1-process",
          },
        ],
      },
    ],
    errorReview: [
      "Using the active voice for manufacturing steps ('the factory workers wash the apples' or 'the pulp sprays') instead of the passive.",
      "Leaving out a stage of the process, or describing stages out of order.",
      "Repeating 'then' or 'after that' in every sentence instead of varying sequencing and joining stages.",
      "Using the past simple for a map that shows the present, or the present perfect for two finished past dates.",
      "Writing 'on the left' or 'at the top' when the map has compass points, or giving no location at all.",
      "Adding explanations or opinions that are not in the diagram ('this is good for the environment').",
    ],
    completionCriteria: [
      "Scored at least 9 out of 11 on the automatically marked questions.",
      "Wrote the apple juice response in 20 minutes with at least 150 words and all nine stages included.",
      "Wrote the Mersham paragraph using at least four different change verbs and a location phrase in most sentences.",
    ],
    tags: ["writing.task1-process", "writing.task1-maps", "grammar.passive", "writing.task1-overview"],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w3d5",
    week: 3,
    day: 5,
    title: "Task 2: Essay Types, Question Analysis and a Reliable Structure",
    skill: "writing",
    minutes: 130,
    objective:
      "Identify the five common Task 2 essay types, analyse a question accurately, and plan a four-paragraph essay with a thesis statement that answers the question directly.",
    concept: [
      {
        type: "p",
        text: "Task 2 is a formal essay of at least 250 words, for which you should allow about 40 minutes. It carries twice the weight of Task 1, so it deserves the larger share of your time and practice. The most common reason capable writers are held back is not language: it is answering a slightly different question from the one that was set.",
      },
      { type: "h", text: "Analysing the question in two minutes" },
      {
        type: "list",
        items: [
          "Topic: what general subject is this about? (for example, public transport)",
          "Focus: what exactly is claimed or asked about it? Underline limiting words such as 'the best way', 'all', 'only', 'young adults', 'in cities'.",
          "Instruction: what must you do? (agree or disagree, discuss both views, weigh advantages, give causes and solutions, answer two questions)",
          "Parts: count them. Every part needs a developed answer.",
        ],
      },
      { type: "h", text: "Five essay types and how to organise them" },
      {
        type: "table",
        headers: ["Type", "Typical instruction", "Body paragraph 1", "Body paragraph 2"],
        rows: [
          ["Opinion", "To what extent do you agree or disagree?", "The other side, or your first reason", "Your main reasons"],
          ["Discussion", "Discuss both views and give your own opinion.", "View A and why people hold it", "View B, including why you favour it"],
          ["Advantages and disadvantages", "Do the advantages outweigh the disadvantages?", "The side you consider weaker", "The side you consider stronger"],
          ["Problem and solution", "What problems does this cause? What can be done?", "The main problems or causes", "Measures matched to those problems"],
          ["Two-part question", "Why is this the case? Is it a positive or negative development?", "Answer to question 1", "Answer to question 2"],
        ],
      },
      { type: "h", text: "The four-paragraph structure" },
      {
        type: "list",
        items: [
          "Introduction (40 to 60 words): one sentence paraphrasing the topic, one sentence giving your thesis.",
          "Body 1 (90 to 110 words): one central idea, explained and illustrated.",
          "Body 2 (90 to 110 words): one central idea, explained and illustrated.",
          "Conclusion (30 to 50 words): restate your position and summarise the main reasons; no new arguments.",
        ],
      },
      { type: "h", text: "The thesis statement" },
      {
        type: "p",
        text: "The thesis is the sentence in your introduction that answers the question. It must match the instruction: an opinion question needs your degree of agreement; an 'outweigh' question needs a statement of which side is greater; a two-part question needs a brief answer to both parts. A thesis such as 'This essay will discuss both sides' answers nothing and leaves your position unclear.",
      },
      {
        type: "example",
        text: "While I accept that a year of community service could benefit both individuals and society, I disagree that it should be made compulsory.",
      },
      {
        type: "tip",
        text: "Divide the 40 minutes roughly as 5 minutes to analyse and plan, 30 to write and 5 to check. A four-line plan (thesis, idea for body 1, idea for body 2, examples) is enough, and it protects you from drifting off the question.",
      },
    ],
    workedExamples: [
      {
        title: "Analysing a question",
        body: `Question: "Some people argue that all young adults should be required to do a year of unpaid community service before starting work or university. To what extent do you agree or disagree?"

Topic: community service for young adults.
Focus: ALL young adults; REQUIRED (compulsory); UNPAID; a YEAR; BEFORE work or university.
Instruction: give your opinion and say how far you agree.
Type: opinion.

Thesis: While I accept that such a scheme could benefit both individuals and society, I disagree that it should be made compulsory.`,
        explanation:
          "The limiting words matter. An essay about whether volunteering is good in general would miss the focus, which is compulsion for everyone. The thesis shows a clear position (disagreement with making it compulsory) while acknowledging the other side, which sets up body 1 (benefits) and body 2 (why compulsion is wrong).",
      },
      {
        title: "Planning a discussion essay",
        body: `Question: "Some people think that governments should spend money on public libraries, while others believe this money would be better spent on providing free internet access for everyone. Discuss both views and give your own opinion."

Plan
Thesis: Both have value, but free internet access is the better investment provided some library services are kept.
Body 1 (libraries): quiet study space and trained staff; important for children and older people without digital skills. Example: a student in a crowded home who revises in the library.
Body 2 (internet + my view): reaches far more people, including rural areas; access to jobs, courses and public services at any hour. Example: a jobseeker in a village applying online. Concession: libraries can become the places where access and help are provided.
Conclusion: prioritise connectivity; keep libraries as access points.`,
        explanation:
          "Each view receives a full paragraph, and the writer's opinion appears in the thesis, in body 2 and in the conclusion, so the position is clear throughout. Each body paragraph has one central idea and one specific example planned in advance.",
      },
      {
        title: "Introductions for two other types",
        body: `Advantages and disadvantages: "In many cities, an increasing number of people work from home rather than travelling to an office. Do the advantages of this development outweigh the disadvantages?"
Introduction: In many cities, a growing proportion of employees now do their jobs from home instead of commuting to an office. Although this trend has some real drawbacks, I would argue that these are outweighed by the benefits it brings to workers and to cities themselves.

Two-part: "Nowadays many people choose to buy second-hand goods rather than new ones. Why is this the case? Is this a positive or negative development?"
Introduction: Buying used clothes, furniture and electronics has become increasingly common in recent years. This is mainly because of rising prices and growing concern about waste, and in my view it is a largely positive trend.`,
        explanation:
          "In the first introduction the thesis answers the 'outweigh' question directly. In the second, the thesis gives a short answer to both questions (the reasons, then the evaluation), so the reader knows exactly what each body paragraph will do.",
      },
    ],
    guided: [
      {
        id: "w3d5-g1",
        title: "Essay types, focus and thesis: guided practice",
        instructions: "Identify the essay type or choose the best answer, then write one introduction.",
        questions: [
          {
            id: "w3d5-g1-q1",
            type: "multiple-choice",
            prompt:
              "Identify the essay type: 'Some people think that governments should spend money on public libraries, while others believe this money would be better spent on providing free internet access for everyone. Discuss both views and give your own opinion.'",
            options: ESSAY_TYPES,
            answer: ["Discussion (both views and your opinion)"],
            explanation: "The instruction 'Discuss both views and give your own opinion' defines a discussion essay.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-g1-q2",
            type: "multiple-choice",
            prompt:
              "Identify the essay type: 'Many young people today leave their home towns to find work in large cities. What problems does this cause for the towns they leave, and what measures could be taken to address them?'",
            options: ESSAY_TYPES,
            answer: ["Problem and solution"],
            explanation: "The question asks for problems and for measures to address them.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-g1-q3",
            type: "multiple-choice",
            prompt:
              "Identify the essay type: 'Nowadays many people choose to buy second-hand goods rather than new ones. Why is this the case? Is this a positive or negative development?'",
            options: ESSAY_TYPES,
            answer: ["Two-part question"],
            explanation:
              "There are two separate direct questions (reasons, then evaluation). Each needs its own body paragraph.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-g1-q4",
            type: "multiple-choice",
            prompt:
              "Which is the best thesis statement for: 'All young adults should be required to do a year of unpaid community service before starting work or university. To what extent do you agree or disagree?'",
            options: [
              "This essay will discuss the advantages and disadvantages of community service.",
              "Community service is an interesting topic which many people talk about nowadays.",
              "While I accept that such a scheme could benefit young people, I disagree that it should be made compulsory.",
              "There are many reasons for and against this idea.",
            ],
            answer: [
              "While I accept that such a scheme could benefit young people, I disagree that it should be made compulsory.",
            ],
            explanation:
              "Only this option states how far the writer agrees. The others announce a topic without taking a position, which leaves the question unanswered.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-g1-q5",
            type: "multiple-choice",
            prompt:
              "Question: 'Some people think that the best way to reduce traffic congestion in cities is to make public transport free. To what extent do you agree or disagree?' What must your essay focus on?",
            options: [
              "Whether free public transport is the best way to reduce congestion",
              "The causes of traffic congestion in modern cities",
              "Whether public transport is better than driving in general",
              "The history of public transport",
            ],
            answer: ["Whether free public transport is the best way to reduce congestion"],
            explanation:
              "The limiting words are 'the best way' and 'free'. You must evaluate this particular measure, possibly comparing it with other measures, not write generally about traffic.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-g1-q6",
            type: "open-writing",
            prompt: `Write ONLY the introduction (two sentences: paraphrase and thesis) for this question.

"Many young people today leave their home towns to find work in large cities. What problems does this cause for the towns they leave, and what measures could be taken to address them?"`,
            minWords: 35,
            guidance: [
              "Task Response: your thesis should signal both parts, the problems and the measures.",
              "Coherence and Cohesion: the paraphrase comes first and the thesis follows from it naturally.",
              "Lexical Resource: avoid copying phrases such as 'leave their home towns' and 'large cities'; paraphrase them.",
              "Grammatical Range and Accuracy: aim for one complex sentence, for example with 'although', 'which' or 'if'.",
            ],
            modelAnswer:
              "In many countries, growing numbers of young adults are moving away from the places where they grew up in search of employment in major urban centres. This trend leaves smaller towns with an ageing population and a weakened local economy, but these problems can be reduced if governments and businesses create attractive opportunities outside the big cities.",
            tag: "writing.task2-structure",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d5-i1",
        title: "Structure check and a full Task 2 essay",
        instructions: "Answer questions 1 to 7, then write a full essay in about 40 minutes.",
        questions: [
          {
            id: "w3d5-i1-q1",
            type: "multiple-choice",
            prompt:
              "Identify the essay type: 'In many cities, an increasing number of people work from home rather than travelling to an office. Do the advantages of this development outweigh the disadvantages?'",
            options: ESSAY_TYPES,
            answer: ["Advantages and disadvantages"],
            explanation:
              "'Do the advantages outweigh the disadvantages?' requires you to weigh both sides and say which is greater.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q2",
            type: "multiple-choice",
            prompt:
              "Identify the essay type: 'The most important aim of science should be to improve people's lives. To what extent do you agree or disagree?'",
            options: ESSAY_TYPES,
            answer: ["Opinion (agree or disagree)"],
            explanation: "'To what extent do you agree or disagree?' asks for your opinion and how strongly you hold it.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q3",
            type: "multiple-choice",
            prompt: "Which plan is most suitable for the body of a problem and solution essay?",
            options: [
              "Body 1: the main problems; Body 2: practical measures matched to those problems",
              "Body 1: arguments for; Body 2: arguments against",
              "Body 1: the history of the issue; Body 2: your personal experience",
              "Body 1: three problems and three solutions; Body 2: a longer conclusion",
            ],
            answer: ["Body 1: the main problems; Body 2: practical measures matched to those problems"],
            explanation:
              "Each part of the question gets its own paragraph, and solutions are most convincing when each one clearly addresses a problem you have described.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q4",
            type: "multiple-choice",
            prompt: "Which thesis fully answers 'Do the advantages of working from home outweigh the disadvantages?'",
            options: [
              "Although home working can isolate employees, I believe its benefits are considerably greater.",
              "Working from home has both advantages and disadvantages.",
              "In this essay I will examine the advantages and then the disadvantages.",
              "Many people work from home nowadays because of technology.",
            ],
            answer: ["Although home working can isolate employees, I believe its benefits are considerably greater."],
            explanation:
              "The question asks which side is greater. Only the first option makes that judgement; the others simply repeat the topic.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q5",
            type: "short-answer",
            prompt: "What is the minimum number of words for a Task 2 response? Write a number.",
            answer: ["250", "250 words", "two hundred and fifty"],
            maxWords: 4,
            allowNumber: true,
            explanation: "Task 2 requires at least 250 words; Task 1 requires at least 150.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q6",
            type: "multiple-choice",
            prompt: "Which is the most sensible way to divide the 40 minutes recommended for Task 2?",
            options: [
              "About 5 minutes planning, 30 minutes writing and 5 minutes checking",
              "40 minutes writing, with no planning, to produce as many words as possible",
              "20 minutes planning and 20 minutes writing",
              "10 minutes writing the introduction, then whatever time is left for the rest",
            ],
            answer: ["About 5 minutes planning, 30 minutes writing and 5 minutes checking"],
            explanation:
              "A short plan keeps the essay on the question, and a final check catches avoidable grammar and spelling slips.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q7",
            type: "multiple-choice",
            prompt: "What should the conclusion of a Task 2 essay do?",
            options: [
              "Restate your position and summarise your main reasons without adding new arguments",
              "Introduce a new and stronger argument that was not mentioned earlier",
              "Repeat the introduction word for word",
              "Apologise for any ideas you were unable to include",
            ],
            answer: ["Restate your position and summarise your main reasons without adding new arguments"],
            explanation:
              "The conclusion confirms the answer to the question. New arguments belong in the body, where they can be developed.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d5-i1-q8",
            type: "open-writing",
            prompt: `Write about the following topic in about 40 minutes.

"Some people argue that all young adults should be required to do a year of unpaid community service before starting work or university. To what extent do you agree or disagree?"

Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
            minWords: 250,
            guidance: [
              "Your essay must deal with compulsion for all young adults, not simply whether volunteering is a good thing.",
              "Use four paragraphs: introduction with thesis, two body paragraphs each with one central idea, and a conclusion.",
              ...T2_CHECK,
            ],
            modelAnswer: `It is sometimes suggested that every young adult should be obliged to spend a year doing unpaid work in the community before entering employment or higher education. While I accept that such a scheme could benefit both individuals and society, I disagree that it should be made compulsory.

Admittedly, a year of community service has clear attractions. Young people who help in care homes, schools or conservation projects are likely to develop patience, teamwork and a sense of responsibility that classroom study rarely provides. Local services, many of which are short of staff, would also gain thousands of extra helpers. A teenager who spends twelve months assisting elderly residents, for instance, may well become a more considerate citizen and a more employable one.

Nevertheless, I believe that forcing everyone to take part would do more harm than good. The first problem is financial: a year without pay is manageable for those whose parents can support them, but it places a real burden on young people from poorer families, who often need to earn money as soon as they leave school. In addition, work that is done unwillingly tends to be done badly. Charities and hospitals depend on volunteers who are motivated, and supervising large numbers of reluctant eighteen-year-olds could cost these organisations more time than it saves. Finally, a compulsory year would delay the training of future doctors, engineers and teachers, whose skills society needs just as urgently.

In conclusion, although community service can be a valuable experience, I do not think it should be imposed on all young adults. A better approach would be for governments to encourage voluntary schemes, for example by offering participants help with tuition fees, so that those who take part do so by choice.`,
            tag: "writing.task2-structure",
          },
        ],
      },
    ],
    errorReview: [
      "Writing about the general topic instead of the specific claim, for example ignoring limiting words such as 'all', 'only', 'the best way' or 'compulsory'.",
      "Giving no clear position in an opinion essay, or stating it only in the conclusion.",
      "Answering only one part of a two-part or problem and solution question.",
      "Using a thesis that merely announces the essay ('This essay will discuss both sides') instead of answering the question.",
      "Introducing a new argument in the conclusion.",
      "Writing a memorised introduction that does not fit the question that was actually set.",
    ],
    completionCriteria: [
      "Identified the essay type correctly in all five type-identification questions.",
      "Wrote a four-line plan before the full essay and kept to it.",
      "Completed the full essay in 40 minutes with at least 250 words and a thesis that states your position.",
    ],
    tags: ["writing.task2-structure"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w3d6",
    week: 3,
    day: 6,
    title: "Task 2: Developing Arguments, Natural Cohesion and Grammatical Range",
    skill: "writing",
    minutes: 130,
    objective:
      "Develop each body paragraph from point to explanation, example and link, connect ideas without mechanical linkers, and use a controlled range of complex sentences.",
    concept: [
      {
        type: "p",
        text: "At band 6.5 the ideas in an essay are usually relevant but under-developed: a paragraph offers three reasons in three sentences and explains none of them. Higher bands in the public descriptors refer to main ideas that are extended and supported. One well-developed idea is worth more than three bare ones.",
      },
      { type: "h", text: "Point, explain, example, link" },
      {
        type: "list",
        items: [
          "Point: one clear topic sentence that answers part of the question.",
          "Explain: why or how is this true? Trace the chain of cause and effect one or two steps further than feels necessary.",
          "Example: a specific, believable illustration. A typical person or situation is better than an invented statistic or a made-up study.",
          "Link: a closing sentence that connects the idea back to the question or to your position.",
        ],
      },
      {
        type: "example",
        text: "Point: The main benefit of home working is the time it saves. Explain: Without a daily commute, employees gain hours that can be spent on rest, exercise or family. Example: Someone who used to spend two hours a day on crowded trains can now use that time to cook proper meals or collect their children from school. Link: As a result, they are likely to be both healthier and more productive.",
      },
      { type: "h", text: "Cohesion without mechanical linkers" },
      {
        type: "p",
        text: "Cohesion is not the number of linking words you use. The public descriptors treat over-use and mechanical use of cohesive devices as a weakness, so 'Firstly, Secondly, Moreover, Furthermore' at the start of every sentence works against you. Skilled writers connect sentences mainly through meaning.",
      },
      {
        type: "table",
        headers: ["Device", "Example"],
        rows: [
          ["Reference words (this, these, such, it, they)", "Fares could be cut. This measure would attract new passengers."],
          ["Summary nouns (this trend, this problem, such a policy)", "Young people are leaving. This trend weakens local economies."],
          ["Lexical chains (related vocabulary)", "commuting ... the journey ... crowded trains ... travel costs"],
          ["Linkers inside the sentence", "The scheme is popular, although it is expensive to run."],
          ["Logical order", "cause before effect; general before specific; problem before solution"],
        ],
      },
      {
        type: "tip",
        text: "Before you add a linker, ask what the relationship really is: addition, contrast, cause, result or example. If you cannot name it, the linker is probably wrong. 'Moreover' adds a further point of the same kind; it does not introduce a contrast or an example.",
      },
      { type: "h", text: "Grammatical range that stays accurate" },
      {
        type: "list",
        items: [
          "Concession: Although online courses are convenient, they lack face-to-face contact.",
          "Relative clauses: Students who work part-time often manage their time better.",
          "Conditionals: If governments invested more in rail, fewer people would travel by car.",
          "Participle clauses: Faced with rising rents, many young people stay with their parents.",
          "Passives for formal distance: It is often argued that ...; Fines should be imposed on ...",
        ],
      },
      {
        type: "p",
        text: "Range matters only when it is controlled. A long sentence with three errors does more damage than two accurate shorter ones. Aim for a natural mixture: some simple sentences for emphasis, and complex sentences where two ideas genuinely belong together.",
      },
    ],
    workedExamples: [
      {
        title: "A fully developed body paragraph",
        body: `Question: "In many cities, an increasing number of people work from home rather than travelling to an office. Do the advantages of this development outweigh the disadvantages?"

The main disadvantage of home working is the loss of everyday contact with colleagues. People who rarely meet their team in person may feel isolated, and new recruits in particular miss the chance to learn by observing experienced staff. A graduate who joins a company remotely, for example, cannot simply turn to the next desk to ask a quick question, so their progress may be slower. There is also a risk that the boundary between work and private life becomes blurred, which can lead to longer hours and stress.`,
        explanation:
          "Sentence 1 is the point. Sentence 2 explains who is affected and how. Sentence 3 is a specific, believable example with its consequence. Sentence 4 extends the same central idea (the human cost) instead of starting an unrelated one. Only two explicit linkers are used (for example, also); the rest of the cohesion comes from reference and vocabulary: colleagues, team, staff, recruits, graduate.",
      },
      {
        title: "Replacing mechanical linking",
        body: `Mechanical: Firstly, public transport is cheap. Secondly, public transport reduces pollution. Moreover, public transport reduces traffic. Furthermore, public transport is good for old people. Therefore, governments should invest in public transport.

Improved: Investment in public transport benefits a city in two connected ways. Because buses and trains carry far more passengers than private cars, every commuter who switches to them reduces both congestion and exhaust emissions. These services are also a lifeline for residents who cannot drive, such as many older people, who would otherwise struggle to reach shops and clinics. For these reasons, I believe public funding for such networks is fully justified.`,
        explanation:
          "The mechanical version lists four undeveloped points and repeats 'public transport' five times. The improved version selects related ideas, explains the cause (because ...), uses reference (them, These services, such networks) and a lexical chain (buses and trains, commuter, networks), and ends with a link to the writer's position.",
      },
      {
        title: "Upgrading grammatical range without losing accuracy",
        body: `Simple: Many young people leave small towns. They want jobs. The towns lose workers. The towns become poorer.

Upgraded: Many young people leave small towns in search of work, which deprives those communities of the very workers they need. If this trend continues, local economies will inevitably decline.`,
        explanation:
          "A non-defining relative clause (which deprives ...), a first conditional (If this trend continues, ... will ...) and the summary noun phrase 'this trend' combine four short sentences into two. Each structure is used because the ideas are logically connected, not for decoration.",
      },
    ],
    guided: [
      {
        id: "w3d6-g1",
        title: "Development and cohesion: guided practice",
        instructions: "Answer the questions, then write one fully developed body paragraph.",
        questions: [
          {
            id: "w3d6-g1-q1",
            type: "multiple-choice",
            prompt:
              "What is the function of this sentence in a body paragraph? 'Someone who used to spend two hours a day on crowded trains can now use that time to collect their children from school.'",
            options: ["Point", "Explanation", "Example", "Link"],
            answer: ["Example"],
            explanation: "It illustrates the general claim about saved time with a specific, typical case.",
            tag: "writing.task2-development",
          },
          {
            id: "w3d6-g1-q2",
            type: "multiple-choice",
            prompt: "Which sentence best EXPLAINS the point 'Tourism can damage fragile natural environments'?",
            options: [
              "Large numbers of visitors erode footpaths, disturb wildlife and generate waste that remote areas have no means of processing.",
              "Tourism is one of the biggest industries in the world today.",
              "In my opinion, this is a very serious problem nowadays.",
              "Furthermore, tourism also creates many jobs for local people.",
            ],
            answer: [
              "Large numbers of visitors erode footpaths, disturb wildlife and generate waste that remote areas have no means of processing.",
            ],
            explanation:
              "An explanation shows how or why the point is true. The other options change the subject, merely repeat the claim, or introduce an opposing idea.",
            tag: "writing.task2-development",
          },
          {
            id: "w3d6-g1-q3",
            type: "sentence-completion",
            prompt:
              "Choose the best linker: 'Many cities have invested heavily in cycle lanes. ______, the number of people cycling to work has barely changed.'",
            options: ["Nevertheless", "Therefore", "Furthermore", "For instance"],
            answer: ["Nevertheless"],
            explanation:
              "The second sentence is an unexpected contrast with the first, so a concessive linker is needed. 'Therefore' signals a result and 'Furthermore' signals addition.",
            tag: "writing.cohesion",
          },
          {
            id: "w3d6-g1-q4",
            type: "sentence-completion",
            prompt:
              "Complete with a reference word (ONE or TWO words): 'Governments could raise taxes on sugary drinks. ______ measure has already reduced consumption in several countries.'",
            answer: ["This", "Such a", "That"],
            maxWords: 2,
            explanation:
              "'This measure' or 'Such a measure' refers back to the whole idea in the previous sentence and avoids repeating it.",
            tag: "writing.cohesion",
          },
          {
            id: "w3d6-g1-q5",
            type: "multiple-choice",
            prompt: "Which pair of sentences is linked most naturally?",
            options: [
              "Rents in city centres have risen sharply. As a result, many young workers now live far from their jobs and face long commutes.",
              "Rents in city centres have risen sharply. Moreover, on the other hand, many young workers live far from their jobs.",
              "Rents in city centres have risen sharply. Firstly, many young workers live far from their jobs. Secondly, commutes.",
              "Rents in city centres have risen sharply. Besides, in addition, furthermore, young workers live far from their jobs.",
            ],
            answer: [
              "Rents in city centres have risen sharply. As a result, many young workers now live far from their jobs and face long commutes.",
            ],
            explanation:
              "The relationship is cause and result, so one accurate linker is enough. Stacking linkers or using ones with the wrong meaning is mechanical and confusing.",
            tag: "writing.cohesion",
          },
          {
            id: "w3d6-g1-q6",
            type: "open-writing",
            prompt: `Write ONE body paragraph (point, explanation, example, link) supporting this view:

"Schools should teach practical skills such as cooking and managing money."`,
            minWords: 90,
            guidance: [
              "Task Response: one central idea only, explained and supported by a specific, believable example.",
              "Coherence and Cohesion: use no more than two or three explicit linkers; rely on reference words and related vocabulary for the rest.",
              "Lexical Resource: use topic collocations such as 'plan a budget', 'take out a loan', 'prepare a balanced meal'.",
              "Grammatical Range and Accuracy: include at least one relative clause and one conditional or concession clause.",
            ],
            modelAnswer:
              "The strongest argument for teaching practical skills at school is that every young person will need them, whatever career they choose. Not all parents have the time or knowledge to show their children how to plan a budget or prepare a balanced meal, so those who do not learn these things at home may never learn them at all. A student who leaves school without understanding how interest works, for example, can easily take out a loan that they are unable to repay. If schools devoted even one lesson a week to such skills, they would give all pupils, and not only the fortunate ones, a fairer start to adult life.",
            tag: "writing.task2-development",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d6-i1",
        title: "Cohesion, grammar range and a full Task 2 essay",
        instructions: "Answer questions 1 to 7, then write a full essay in about 40 minutes.",
        questions: [
          {
            id: "w3d6-i1-q1",
            type: "sentence-completion",
            prompt: "Choose the correct relative pronoun: 'Students ______ work part-time often manage their time better.'",
            options: ["who", "which", "whose", "whom"],
            answer: ["who"],
            explanation: "'Who' is the subject relative pronoun for people. 'Which' is for things and 'whose' shows possession.",
            tag: "grammar.relative-clauses",
          },
          {
            id: "w3d6-i1-q2",
            type: "sentence-completion",
            prompt: "Choose the correct form: 'If governments invested more in rail, fewer people ______ by car.'",
            options: ["would travel", "will travel", "travelled", "would have travelled"],
            answer: ["would travel"],
            explanation:
              "This is a second conditional about an imagined present or future situation: if + past simple, would + infinitive.",
            tag: "grammar.conditionals",
          },
          {
            id: "w3d6-i1-q3",
            type: "error-correction",
            prompt: "Which version corrects the error? 'The number of people working from home have increased.'",
            options: [
              "The number of people working from home has increased.",
              "The number of people working from home have been increased.",
              "The numbers of people working from home has increased.",
              "The number of people working from home are increasing.",
            ],
            answer: ["The number of people working from home has increased."],
            explanation: "The subject is 'the number' (singular), so the verb is 'has'.",
            tag: "grammar.subject-verb-agreement",
          },
          {
            id: "w3d6-i1-q4",
            type: "sentence-completion",
            prompt: "Choose the best linker: 'Public transport in the city is cheap; ______, it is often unreliable.'",
            options: ["however", "moreover", "therefore", "for example"],
            answer: ["however"],
            explanation: "Cheap (positive) and unreliable (negative) are in contrast, so 'however' is the only logical choice.",
            tag: "writing.cohesion",
          },
          {
            id: "w3d6-i1-q5",
            type: "multiple-choice",
            prompt:
              "Which sentence works best as the LINK at the end of a paragraph arguing that home working benefits cities?",
            options: [
              "With fewer commuters on the roads, cities therefore become cleaner and less congested, which is a clear gain for everyone who lives in them.",
              "Another advantage is that people can wear comfortable clothes at home.",
              "For example, my cousin works from home three days a week.",
              "Cities are places where many people live and work.",
            ],
            answer: [
              "With fewer commuters on the roads, cities therefore become cleaner and less congested, which is a clear gain for everyone who lives in them.",
            ],
            explanation:
              "A link sentence draws the conclusion of the paragraph and ties it back to the argument. The other options start a new point, give an example or state the obvious.",
            tag: "writing.task2-development",
          },
          {
            id: "w3d6-i1-q6",
            type: "sentence-completion",
            prompt: "Choose the correct word: '______ online courses are convenient, they lack face-to-face contact.'",
            options: ["Although", "Despite", "However", "Because"],
            answer: ["Although"],
            explanation:
              "'Although' introduces a clause (subject + verb). 'Despite' must be followed by a noun or -ing form, and 'However' cannot join two clauses in this way.",
            tag: "writing.cohesion",
          },
          {
            id: "w3d6-i1-q7",
            type: "multiple-choice",
            prompt: "Which example would be the most effective support in a Task 2 essay?",
            options: [
              "A parent who no longer commutes can take their children to school and still start work on time.",
              "A recent study by a famous university found that exactly 87.3% of workers are happier at home.",
              "Everybody knows that this is true.",
              "My friend told me about this once.",
            ],
            answer: ["A parent who no longer commutes can take their children to school and still start work on time."],
            explanation:
              "A specific, typical situation is convincing and honest. Invented statistics and vague appeals to what 'everybody knows' weaken an argument.",
            tag: "writing.task2-development",
          },
          {
            id: "w3d6-i1-q8",
            type: "open-writing",
            prompt: `Write about the following topic in about 40 minutes.

"In many cities, an increasing number of people work from home rather than travelling to an office. Do the advantages of this development outweigh the disadvantages?"

Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
            minWords: 250,
            guidance: [
              "State in the introduction which side you consider greater, and keep to that judgement in the conclusion.",
              "Develop each body paragraph with point, explanation, example and link; do not list more than two main ideas per paragraph.",
              "Count your explicit linkers afterwards: if nearly every sentence starts with one, replace some with reference words.",
              ...T2_CHECK,
            ],
            modelAnswer: `In many cities, a growing proportion of employees now do their jobs from home instead of commuting to an office. Although this trend has some real drawbacks, I would argue that these are outweighed by the benefits it brings to workers and to cities themselves.

The main disadvantage of home working is the loss of everyday contact with colleagues. People who rarely meet their team in person may feel isolated, and new recruits in particular miss the chance to learn by observing experienced staff. A graduate who joins a company remotely, for example, cannot simply turn to the next desk to ask a quick question, so their progress may be slower. There is also a risk that the boundary between work and private life becomes blurred, which can lead to longer hours and stress.

Despite these problems, the advantages seem to me more significant. The most obvious is the time and money saved by not commuting. Someone who used to spend two hours a day on crowded trains can now devote that time to family, exercise or rest, and this tends to improve both well-being and productivity. Such flexibility is especially valuable for parents and for people with disabilities, many of whom were previously excluded from certain jobs. Cities benefit as well: with fewer vehicles on the roads at peak times, congestion and air pollution are reduced. Moreover, the difficulties mentioned above can be managed, since many firms now ask staff to attend the office once or twice a week precisely to maintain personal contact.

In conclusion, while working from home can weaken relationships at work and make it harder to switch off, I believe its benefits for individuals and for urban life are considerably greater, particularly when it is combined with regular days in the office.`,
            tag: "writing.task2-development",
          },
        ],
      },
    ],
    errorReview: [
      "Listing three or four reasons in one paragraph without explaining or illustrating any of them.",
      "Starting almost every sentence with a linker (Firstly, Secondly, Moreover, Furthermore, In addition).",
      "Using a linker with the wrong meaning, for example 'Moreover' before a contrast or 'On the other hand' before an additional point.",
      "Inventing statistics or research ('a study showed that 87% ...') instead of giving a believable example.",
      "Writing 'Despite' or 'In spite of' directly before a full clause, or joining two sentences with 'however' and only a comma.",
      "Attempting very long sentences that lose control of agreement, tense or word order.",
    ],
    completionCriteria: [
      "Scored at least 10 out of 12 on the automatically marked questions.",
      "Labelled point, explanation, example and link in both body paragraphs of your own essay.",
      "Wrote the full essay in 40 minutes with at least 250 words and no more than about eight explicit sentence-opening linkers.",
    ],
    tags: [
      "writing.task2-development",
      "writing.cohesion",
      "grammar.relative-clauses",
      "grammar.conditionals",
      "grammar.subject-verb-agreement",
    ],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w3d7",
    week: 3,
    day: 7,
    title: "Weekly Mock and Review: Self-Assessing Your Writing",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Complete this week's mock under timed conditions and review your Writing systematically against the four public assessment criteria to identify your two most frequent weaknesses.",
    concept: [
      {
        type: "p",
        text: "Today you sit the weekly mock and then review it. For the Writing section, keep strictly to 60 minutes: about 20 minutes for Task 1 (at least 150 words) and about 40 minutes for Task 2 (at least 250 words). Write without a dictionary, a grammar checker or the lessons open. The review afterwards is where most of the learning happens.",
      },
      { type: "h", text: "What a self-check can and cannot do" },
      {
        type: "p",
        text: "Writing is assessed by trained examiners using four criteria, each worth a quarter of the mark for the task: Task Achievement (Task 1) or Task Response (Task 2), Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy. A self-check does not reproduce an examiner's band and you should not treat it as a score. Its purpose is to find patterns: the same kinds of weakness appearing week after week, which you can then practise deliberately.",
      },
      { type: "h", text: "A checklist for each criterion" },
      {
        type: "table",
        headers: ["Criterion", "Questions to ask about your own script"],
        rows: [
          [
            "Task Achievement / Task Response",
            "Task 1: Is there a clear overview? Are key features selected and are all figures accurate? Task 2: Is every part of the question answered? Is my position clear from introduction to conclusion? Are main ideas extended and supported? Is the minimum length reached?",
          ],
          [
            "Coherence and Cohesion",
            "Does each paragraph have one central topic? Could a reader follow the order of ideas without effort? Are linkers accurate and not over-used? Are reference words (this, these, it) clear?",
          ],
          [
            "Lexical Resource",
            "Have I repeated the same words or copied the prompt? Are collocations natural? Is the style appropriately formal? How many spelling errors are there?",
          ],
          [
            "Grammatical Range and Accuracy",
            "Is there a mix of simple and complex sentences? How many sentences are completely error-free? Which error types recur: articles, agreement, tenses, prepositions, punctuation?",
          ],
        ],
      },
      { type: "h", text: "The review routine" },
      {
        type: "list",
        items: [
          "Wait before you review, ideally until the next day; you will see your writing more objectively.",
          "Read once for content only (first criterion). Highlight the overview, the thesis and each topic sentence. If you cannot find one, that is your first finding.",
          "Read again for organisation. Circle every linker and check that each one has the right meaning.",
          "Read a third time sentence by sentence for vocabulary and grammar. Underline each error and write its type in the margin.",
          "Count the error types and record the two most frequent in your error log.",
          "Rewrite one paragraph correctly, then compare your script with the model answer for ideas and organisation, not to copy its wording.",
        ],
      },
      {
        type: "tip",
        text: "Count error-free sentences. If fewer than half of your sentences are free of errors, accuracy should take priority over adding more complex structures next week.",
      },
      {
        type: "p",
        text: "Finally, look back over the week. Task 1: introduction, overview, trends, proportions, processes and maps. Task 2: question analysis, thesis, four-paragraph structure, developed arguments and natural cohesion. Choose one Task 1 skill and one Task 2 skill to revisit before Week 4 begins.",
      },
    ],
    workedExamples: [
      {
        title: "Reviewing a Task 1 paragraph against the criteria",
        body: `Student paragraph: "The table show the hours of students in 2003 and 2023. In 2003, lectures was 16 hours, independent study was 14 hours and paid work was 6 hours. In 2023, lectures was 13 hours, independent study was 11 hours and paid work was 12 hours. I think students today are lazier."

Review notes
Task Achievement: no overview; figures listed, not compared; an opinion is given.
Coherence and Cohesion: organised by year, so the reader must do the comparing.
Lexical Resource: 'hours' and 'was' repeated; no trend or comparison vocabulary.
Grammatical Range and Accuracy: 'The table show', 'lectures was' (agreement); only simple sentences.

Rewrite: Overall, students spent less time on academic work in 2023 than in 2003, whereas the time they devoted to paid employment increased. Class time fell from 16 to 13 hours a week and private study from 14 to 11, while the hours spent in paid work doubled, from 6 to 12.`,
        explanation:
          "The review looks at one criterion at a time and names specific findings instead of guessing a score. The rewrite fixes the largest problem first (no overview, no comparison); the grammar and vocabulary improve almost automatically once the figures are compared instead of listed.",
      },
      {
        title: "Reviewing a Task 2 paragraph against the criteria",
        body: `Student paragraph: "Firstly, cars cause pollution. Secondly, cars cause noise. Thirdly, cars are dangerous for peoples. Moreover, shops need cars. In conclusion, cars are bad."

Review notes
Task Response: four ideas, none developed; the fourth contradicts the others and the position is unclear.
Coherence and Cohesion: mechanical linkers; 'Moreover' introduces a contrast; 'In conclusion' inside a body paragraph.
Lexical Resource: 'cars' five times; 'bad' is vague.
Grammatical Range and Accuracy: 'peoples'; only simple sentences.

Rewrite: The strongest argument for removing cars from city centres is that it makes them healthier and safer. Traffic is a major source of both air pollution and noise, and streets crowded with vehicles put pedestrians at constant risk. When a shopping street is closed to cars, the same space can be given to wider pavements and trees, which makes it a place where people want to spend time.`,
        explanation:
          "The rewrite keeps one central idea (health and safety), explains it, gives a concrete illustration and removes the contradictory point so that it can be treated properly in another paragraph. This is the same point, explanation, example pattern practised on Day 6.",
      },
    ],
    guided: [
      {
        id: "w3d7-g1",
        title: "Error-analysis exercise",
        instructions:
          "Read the two student extracts and answer the questions. The first extract is from a Task 1 response about a table of students' weekly hours; the second is from a Task 2 essay about banning cars from city centres.",
        passage: `Extract A (Task 1): The table show the hours of students in 2003 and 2023. In 2003, lectures was 16 hours, independent study was 14 hours, paid work was 6 hours, socialising was 15 hours and online entertainment was 4 hours. In 2023, lectures was 13 hours, independent study was 11 hours, paid work was 12 hours, socialising was 9 hours and online entertainment was 14 hours. I think students today are lazier because they use the internet too much.

Extract B (Task 2): Firstly, cars cause pollution. Secondly, cars cause noise. Thirdly, cars are dangerous for peoples. Moreover, shops need cars. In conclusion, cars are bad.`,
        questions: [
          {
            id: "w3d7-g1-q1",
            type: "multiple-choice",
            prompt: "What is the main Task Achievement weakness of Extract A?",
            options: [
              "It lists every figure without an overview or any comparison.",
              "It is written in the past tense.",
              "It mentions both years.",
              "It uses the word 'table'.",
            ],
            answer: ["It lists every figure without an overview or any comparison."],
            explanation:
              "Task 1 asks you to select main features and make comparisons. Reporting all ten figures in order, with no overview, does neither.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d7-g1-q2",
            type: "multiple-choice",
            prompt: "What is wrong with the final sentence of Extract A?",
            options: [
              "It gives a personal opinion and a reason, which Task 1 does not ask for.",
              "It is too short.",
              "It should be placed at the beginning.",
              "It uses the present tense.",
            ],
            answer: ["It gives a personal opinion and a reason, which Task 1 does not ask for."],
            explanation: "Task 1 is a factual summary. Opinions and speculation about causes are outside the task.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d7-g1-q3",
            type: "error-correction",
            prompt: "Which version corrects the grammar of the first sentence of Extract A?",
            options: [
              "The table shows how many hours students spent on five activities in 2003 and 2023.",
              "The table show how many hours students spends on five activities in 2003 and 2023.",
              "The table are showing the hours of students in 2003 and 2023.",
              "The table shown the hours of students in 2003 and 2023.",
            ],
            answer: ["The table shows how many hours students spent on five activities in 2003 and 2023."],
            explanation:
              "'The table' is singular, so the verb is 'shows'. The corrected version also says clearly what the hours refer to.",
            tag: "grammar.subject-verb-agreement",
          },
          {
            id: "w3d7-g1-q4",
            type: "multiple-choice",
            prompt:
              "Extract A repeats the structure 'X was N hours' ten times. Which revision best improves the range of language while staying accurate?",
            options: [
              "Paid work doubled from 6 to 12 hours a week, while time spent socialising fell by six hours.",
              "Paid work was 6 hours and then paid work was 12 hours.",
              "Paid work increased enormously to 12 hours, which is far too much for students.",
              "Paid work tripled from 6 to 12 hours a week.",
            ],
            answer: ["Paid work doubled from 6 to 12 hours a week, while time spent socialising fell by six hours."],
            explanation:
              "6 to 12 is exactly double, and socialising fell from 15 to 9, a drop of six. The third option adds an opinion and the fourth is inaccurate.",
            tag: "writing.task1-trends",
          },
          {
            id: "w3d7-g1-q5",
            type: "multiple-choice",
            prompt: "What is the most useful next step for the writer of Extract B?",
            options: [
              "Choose one or two of the ideas and develop each with an explanation and an example.",
              "Add two more reasons so that the paragraph is longer.",
              "Replace 'Firstly' and 'Secondly' with 'First of all' and 'In the second place'.",
              "Use longer words instead of 'bad'.",
            ],
            answer: ["Choose one or two of the ideas and develop each with an explanation and an example."],
            explanation:
              "The central weakness is undeveloped ideas. More bare reasons, or different linkers on the same list, would not address it.",
            tag: "writing.task2-development",
          },
          {
            id: "w3d7-g1-q6",
            type: "multiple-choice",
            prompt: "Which approach to reviewing your own mock is the most reliable?",
            options: [
              "Check each criterion separately against a written checklist, a day later if possible, and record the errors that recur.",
              "Read the script once quickly and estimate a band from your overall impression.",
              "Count the number of long words and linking words you used.",
              "Compare only the word count with the model answer.",
            ],
            answer: [
              "Check each criterion separately against a written checklist, a day later if possible, and record the errors that recur.",
            ],
            explanation:
              "A self-check cannot give you an examiner's band, but a criterion-by-criterion review reliably reveals patterns that you can work on.",
            tag: "writing.task2-structure",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w3d7-i1",
        title: "Writing mock: Task 1 and Task 2",
        instructions:
          "Answer questions 1 to 5 as a warm-up. Then set a timer for 60 minutes and complete both writing tasks without stopping: about 20 minutes for Task 1 and 40 minutes for Task 2. Review your work with the checklist afterwards.",
        passage: `TASK 1 DATA
Table: average number of hours per week that full-time university students in one country spent on five activities
Lectures and classes: 16 (2003), 13 (2023)
Independent study: 14 (2003), 11 (2023)
Paid work: 6 (2003), 12 (2023)
Socialising in person: 15 (2003), 9 (2023)
Online entertainment: 4 (2003), 14 (2023)`,
        questions: [
          {
            id: "w3d7-i1-q1",
            type: "multiple-choice",
            prompt:
              "Which criterion does this description belong to? 'Addresses all parts of the task and presents a clear position throughout the response.'",
            options: WRITING_CRITERIA_T2,
            answer: ["Task Response"],
            explanation: "Covering every part of the question and maintaining a clear position are matters of Task Response.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d7-i1-q2",
            type: "multiple-choice",
            prompt:
              "Which criterion does this description belong to? 'Sequences information and ideas logically, with a clear central topic in each paragraph.'",
            options: WRITING_CRITERIA_T2,
            answer: ["Coherence and Cohesion"],
            explanation: "Logical sequencing, paragraphing and linking are assessed under Coherence and Cohesion.",
            tag: "writing.cohesion",
          },
          {
            id: "w3d7-i1-q3",
            type: "multiple-choice",
            prompt:
              "Which criterion does this description belong to? 'Uses less common vocabulary with some awareness of style and collocation, with occasional spelling errors.'",
            options: WRITING_CRITERIA_T2,
            answer: ["Lexical Resource"],
            explanation: "Range of vocabulary, collocation, style and spelling all belong to Lexical Resource.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d7-i1-q4",
            type: "multiple-choice",
            prompt: "You finish Task 1 in your mock and count 138 words. What is the most sensible conclusion?",
            options: [
              "The response is under length and probably omits key features; next time plan two full detail paragraphs before writing.",
              "It does not matter, because only Task 2 has a word minimum.",
              "You should add your opinion about the data to reach 150 words.",
              "You should copy the question again at the end to reach 150 words.",
            ],
            answer: [
              "The response is under length and probably omits key features; next time plan two full detail paragraphs before writing.",
            ],
            explanation:
              "Task 1 requires at least 150 words. A short response usually lacks detail, and padding with opinion or copied wording does not help.",
            tag: "writing.task1-overview",
          },
          {
            id: "w3d7-i1-q5",
            type: "short-answer",
            prompt: "About how many minutes should you spend on Task 2? Write a number.",
            answer: ["40", "forty", "40 minutes", "forty minutes"],
            maxWords: 2,
            allowNumber: true,
            explanation: "About 40 minutes for Task 2 and about 20 for Task 1, because Task 2 carries twice the weight.",
            tag: "writing.task2-structure",
          },
          {
            id: "w3d7-i1-q6",
            type: "open-writing",
            prompt: `WRITING TASK 1 (about 20 minutes)

The table shows the average number of hours per week that full-time university students in one country spent on five activities in 2003 and 2023 (data above).

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
            minWords: 150,
            guidance: [
              "The overview should contrast the activities that lost time (classes, private study, socialising in person) with those that gained time (paid work, online entertainment).",
              "Group by direction of change, not by year.",
              ...T1_CHECK,
            ],
            modelAnswer: `The table compares the average amount of time that full-time university students in one country devoted to five activities each week in 2003 and 2023.

Overall, students spent less time on academic work and face-to-face socialising in 2023 than twenty years earlier, whereas the hours given to paid employment and online entertainment increased substantially.

In 2003, attending lectures and classes took up the most time, at 16 hours a week, closely followed by socialising in person (15 hours) and independent study (14 hours). By 2023, all three figures had fallen. Class time dropped to 13 hours and private study to 11, while the time spent meeting friends saw the steepest decline, falling by six hours to just 9.

The opposite trend can be seen in the remaining two activities. The number of hours students worked for pay doubled, from 6 to 12 per week. Online entertainment grew even more sharply: having accounted for only 4 hours a week in 2003, it rose to 14 hours in 2023, more than three times the earlier figure, making it the single most time-consuming activity in the table.`,
            tag: "writing.task1-data-language",
          },
          {
            id: "w3d7-i1-q7",
            type: "open-writing",
            prompt: `WRITING TASK 2 (about 40 minutes)

"Some people think that city centres should be closed to private cars, while others believe this would damage local businesses. Discuss both views and give your own opinion."

Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
            minWords: 250,
            guidance: [
              "Both views need a developed paragraph, and your own opinion must be clear in the introduction and the conclusion.",
              "After writing, label point, explanation, example and link in each body paragraph.",
              ...T2_CHECK,
            ],
            modelAnswer: `Whether private cars should be banned from city centres is a question that divides opinion. Some people see such a ban as essential for healthier and more pleasant cities, while others fear that it would drive customers away from local shops. In my view, restricting cars is the right policy, provided that it is introduced alongside good alternatives.

Those who oppose a ban argue that many businesses depend on customers who arrive by car. A furniture shop or a supermarket, for instance, sells goods that are difficult to carry home on a bus, and shoppers may prefer an out-of-town retail park with free parking. If enough of them make that choice, small independent shops in the centre could lose so much trade that they are forced to close, leaving the area emptier than before.

Nevertheless, I find the arguments for car-free centres more convincing. Traffic is a major source of air pollution and noise, and streets crowded with vehicles are dangerous for pedestrians and cyclists. When cars are removed, the same space can be used for wider pavements, trees and outdoor seating, which makes the centre a place where people want to spend time. Moreover, the fear of lost trade can be addressed. If a city provides frequent public transport, park-and-ride sites on its outskirts and delivery services for bulky purchases, most shoppers will still be able to reach the centre easily. Indeed, an attractive pedestrian street may well bring in more visitors than a congested one, because people tend to stay longer and visit more shops.

In conclusion, while a sudden ban could hurt some retailers, I am convinced that closing city centres to private cars benefits residents and, with proper planning, businesses as well.`,
            tag: "writing.task2-development",
          },
        ],
      },
    ],
    errorReview: [
      "Spending more than 20 minutes on Task 1 and leaving Task 2, which carries twice the weight, unfinished or under 250 words.",
      "Skipping the plan under time pressure and drifting away from the question halfway through the essay.",
      "Reviewing by overall impression and guessing a band instead of checking each criterion separately.",
      "Correcting individual mistakes without recording their type, so the same error returns the following week.",
      "Reading the model answer first and copying its phrases, instead of reviewing your own script before comparing.",
    ],
    completionCriteria: [
      "Completed both writing tasks within 60 minutes with at least 150 and 250 words respectively.",
      "Reviewed both scripts against all four criteria using the checklist and wrote at least one finding for each criterion.",
      "Recorded your two most frequent error types in the error log and rewrote one paragraph correctly.",
    ],
    tags: [
      "writing.task1-overview",
      "writing.task1-trends",
      "writing.task1-data-language",
      "writing.task2-structure",
      "writing.task2-development",
      "writing.cohesion",
    ],
  },
];
