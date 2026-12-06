import type { Lesson } from "../../types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const PARAS_AE = ["A", "B", "C", "D", "E"];
const PARAS_AF = ["A", "B", "C", "D", "E", "F"];

const TRAM_HEADINGS = [
  "i. The decline of an early transport system",
  "ii. Environmental arguments for new lines",
  "iii. Why construction costs are hard to control",
  "iv. A benefit that buses fail to deliver",
  "v. Opposition from local shopkeepers",
  "vi. Lessons from a project that went wrong",
  "vii. How passengers pay for their journeys",
];

const TREE_HEADINGS = [
  "i. Putting a price on what trees provide",
  "ii. An unequal distribution within cities",
  "iii. A cooling effect with two causes",
  "iv. Why newly planted trees often fail",
  "v. Trees and mental well-being",
  "vi. The wrong tree in the wrong place",
  "vii. A natural way of handling rainwater",
  "viii. The history of street planting",
  "ix. Competition for space underground",
];

const QUEUE_HEADINGS = [
  "i. The importance of being treated equally",
  "ii. Keeping customers busy",
  "iii. The cost of employing more staff",
  "iv. How memories of waiting are formed",
];

const CAUSES = ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"];

export const week2: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w2d1",
    week: 2,
    day: 1,
    title: "Skimming and scanning",
    skill: "reading",
    minutes: 110,
    objective:
      "Skim a passage in under three minutes to produce a paragraph map, and scan for names, numbers and paraphrased key words without rereading the whole text.",
    concept: [
      { type: "h", text: "Three reading speeds" },
      {
        type: "p",
        text: "A Reading passage of 800 to 900 words cannot be read carefully three times in twenty minutes, and it does not need to be. Efficient candidates change speed according to purpose. They skim once to learn what the passage is about and where things are, they scan to find the part that a question refers to, and only then do they read intensively, a sentence or two at a time, to decide the answer.",
      },
      {
        type: "table",
        headers: ["Speed", "Purpose", "What your eyes do", "Time"],
        rows: [
          ["Skim", "Gist and layout of the whole passage", "Title, first one or two sentences of each paragraph, last sentence of the passage", "2 to 3 minutes"],
          ["Scan", "Find one specific item", "Sweep down the text without reading, looking for a shape: a capital letter, a figure, a key word or its paraphrase", "Seconds per item"],
          ["Read intensively", "Decide the answer", "Read the located sentence and its neighbours word by word", "As long as needed"],
        ],
      },
      { type: "h", text: "Skimming: building a paragraph map" },
      {
        type: "p",
        text: "As you skim, write two to four words beside each paragraph saying what it does: 'origin of idea', 'construction problems', 'decline', 'modern use'. This map takes a minute to make and saves several, because when a question mentions restoration you already know which paragraph to go to. Pay attention to words that signal a turn, such as 'however', 'yet' and 'despite': the main point of a paragraph often comes after them, not before.",
      },
      {
        type: "tip",
        text: "Skimming is not fast reading of every word. If you are moving your eyes along every line, you are reading, and you will run out of time. Skip examples, figures and lists on the first pass; you will return to them only if a question sends you there.",
      },
      { type: "h", text: "Scanning: searching, not reading" },
      {
        type: "list",
        items: [
          "Choose the search target from the question. Names, places, dates, figures and technical terms rarely change, so they are the best anchors.",
          "When the question has no such anchor, list two or three likely paraphrases before you scan. For 'cost' you might meet 'price', 'budget', 'expense' or a sum of money.",
          "Use your paragraph map to choose where to start. Scan that paragraph first, not the whole text.",
          "When you find the target, stop and read the whole sentence, and usually the one before and after it. The first figure you see is not necessarily the answer.",
          "Check that the item you found answers the question that was asked. A passage may contain several dates or amounts close together.",
        ],
      },
      {
        type: "example",
        text: "Question: 'When did commercial traffic on the canal end?' Anchor: none that is certain to be repeated, so predict: 'closed', 'stopped', 'last', a year. Map says paragraph D is about decline. In D there are three years; only one is attached to 'closed to commercial boats'.",
      },
      {
        type: "p",
        text: "Remember that questions in most formats follow the order of the passage. Once you have located the answer to one question, the answer to the next is normally further on, not behind you. The main exceptions are matching tasks, where the paragraph map does the work instead.",
      },
    ],
    workedExamples: [
      {
        title: "Skimming one paragraph",
        body: "Paragraph: 'The lighthouse was not the first structure on the rock. Two earlier towers, one of timber and one of stone, had been swept away by storms within a few years of completion. What distinguished the third design was the shape of its base, which curved outwards like the trunk of an oak and spread the force of the waves.'",
        explanation:
          "First sentence: there were earlier structures. The second sentence gives detail about them, so a skimmer skips it. The phrase 'What distinguished the third design' signals the point of the paragraph. Map note: 'earlier failures; why 3rd design worked'. Ten seconds of attention have produced a note that will answer any question about where the design is discussed.",
      },
      {
        title: "Scanning for a figure among several",
        body: "Text: 'The survey began in 1998 with 40 volunteers. By 2005 the number had grown to 650, and the most recent count, in 2019, involved more than 2,000 people at 310 sites.'\nQuestion: How many sites were included in the most recent count?",
        explanation:
          "The text contains seven figures. Scanning for 'sites' takes you to '310 sites'; reading the full clause confirms that it belongs to 'the most recent count, in 2019'. The answer is 310. Candidates who scan only for 'most recent count' and take the nearest number write 2,000, which is the number of people.",
      },
      {
        title: "Scanning for a paraphrase",
        body: "Question: 'What did critics say about the cost of the stadium?'\nText: '... Opponents of the scheme complained that the budget had tripled since the plans were first approved ...'",
        explanation:
          "Neither 'critics' nor 'cost' appears. A prepared scanner is looking for 'opponents', 'objected', 'complained' and for 'budget', 'price', 'expense' or a sum of money, and so recognises the sentence at once. Thinking of paraphrases before you scan is what makes scanning work at the higher bands.",
      },
    ],
    guided: [
      {
        id: "w2d1-g1",
        title: "The canal that changed a town",
        instructions:
          "First skim the passage for 60 seconds and note the topic of each paragraph. Then answer the questions by scanning. For typed answers use NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.",
        passage: `A. When the Ashby Canal opened in 1794, the market town of Wetherby Cross had fewer than 3,000 inhabitants and a single industry, wool. Within forty years the population had risen to 19,000, and the town's potteries were sending goods to ports on both coasts.

B. The canal was the idea of a local landowner, Josiah Kemble, who had seen how water transport lowered the price of coal elsewhere. Before the canal, coal reached the town by packhorse, and each animal could carry about 120 kilograms. A single canal boat, pulled by one horse, could move thirty tonnes.

C. Construction took six years and cost £84,000, almost double the original estimate. The greatest difficulty was the Harrow Hill tunnel, which was 1,100 metres long and flooded twice before it was completed. The engineer, Thomas Dunmore, solved the problem by lining the tunnel with brick set in a new kind of waterproof mortar.

D. The canal's commercial life was short. A railway reached the town in 1851, and by 1870 the canal was carrying less than a tenth of its former traffic. It was finally closed to commercial boats in 1932.

E. Today the canal has a different purpose. Restored by volunteers between 1988 and 2003, it attracts around 250,000 visitors a year, most of them walkers and cyclists using the towpath rather than boat owners.`,
        questions: [
          {
            id: "w2d1-g1-q1",
            type: "short-answer",
            prompt: "In which year did the canal open?",
            answer: ["1794"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph A: 'When the Ashby Canal opened in 1794'. Scan for 'opened' and a four-digit number.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-g1-q2",
            type: "short-answer",
            prompt: "Who first proposed building the canal?",
            answer: ["Josiah Kemble", "Kemble"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "Paragraph B: 'The canal was the idea of a local landowner, Josiah Kemble'. 'Proposed' paraphrases 'was the idea of'. Thomas Dunmore was the engineer, not the proposer.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-g1-q3",
            type: "short-answer",
            prompt: "What weight of goods could one canal boat carry?",
            answer: ["thirty tonnes", "30 tonnes"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "Paragraph B: 'A single canal boat ... could move thirty tonnes.' The figure of 120 kilograms belongs to a packhorse.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-g1-q4",
            type: "sentence-completion",
            prompt: "The Harrow Hill tunnel was ______ metres in length.",
            answer: ["1,100", "1100"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph C: 'the Harrow Hill tunnel, which was 1,100 metres long'. The capitalised name is the anchor for scanning.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-g1-q5",
            type: "matching-information",
            prompt: "Which paragraph describes what the canal is used for now?",
            options: PARAS_AE,
            answer: ["E"],
            explanation:
              "Paragraph E opens 'Today the canal has a different purpose' and describes visitors, walkers and cyclists. A paragraph map noting 'modern use' answers this without rereading.",
            tag: "reading.skimming",
          },
          {
            id: "w2d1-g1-q6",
            type: "short-answer",
            prompt: "In which year did commercial boats stop using the canal?",
            answer: ["1932"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "Paragraph D: 'It was finally closed to commercial boats in 1932.' The years 1851 (the railway arrived) and 1870 (traffic had fallen) are distractors in the same paragraph.",
            tag: "reading.scanning",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d1-i1",
        title: "The disappearing night",
        instructions:
          "Allow 14 minutes. Skim for two minutes and write a paragraph map before reading the questions. Questions 1 to 4: choose the paragraph, A to F, that contains the information. Questions 5 to 10: write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.",
        passage: `A. For most of human history, a clear night revealed several thousand stars to the naked eye. Today, a person standing in the centre of a large city may see fewer than fifty. The cause is not dirt in the air but artificial light, which is scattered by the atmosphere and forms a glowing dome known as skyglow.

B. Measuring skyglow is harder than it sounds. Satellites can record light travelling upwards, but most are insensitive to the blue wavelengths produced by modern LED lamps, so they underestimate the problem. For this reason researchers have turned to the public. In one long-running project, volunteers compare the sky above their homes with a set of eight star charts and report which chart matches best. After analysing more than a decade of these reports, the organisers concluded that the night sky was brightening far faster than satellite data had suggested.

C. The consequences go beyond astronomy. Many animals depend on darkness. Newly hatched sea turtles find the ocean by heading for the brightest horizon, which was once the moonlit water; on developed coasts they crawl inland towards street lamps instead. Migrating birds, which navigate partly by the stars, circle illuminated towers until they are exhausted. Insects are drawn to lamps in vast numbers, removing them from the food supply of bats and other night hunters.

D. Human health may also be affected. Light at night suppresses melatonin, the hormone that prepares the body for sleep. Shift workers have been studied most closely, but even low levels of light entering a bedroom have been linked with poorer sleep.

E. Unlike many environmental problems, light pollution is technically easy to reverse: when the lamps are switched off, the effect disappears at once. Practical measures include fitting shields so that lamps shine only downwards, choosing warmer colours with less blue, and dimming street lighting after midnight. The village of Corran Moor replaced all 340 of its street lamps with shielded models and reduced its energy bill by forty per cent.

F. Progress is nevertheless slow. Brighter streets are widely believed to be safer, although studies of crime and road accidents have produced mixed results. Until that belief is examined, darkness is likely to remain in retreat.`,
        questions: [
          {
            id: "w2d1-i1-q1",
            type: "matching-information",
            prompt: "a comparison of two ways of measuring the problem",
            options: PARAS_AF,
            answer: ["B"],
            explanation:
              "Paragraph B sets satellites, which 'underestimate the problem', against volunteers using 'eight star charts', and compares their findings.",
            tag: "reading.skimming",
          },
          {
            id: "w2d1-i1-q2",
            type: "matching-information",
            prompt: "examples of ways in which light pollution can be reduced",
            options: PARAS_AF,
            answer: ["E"],
            explanation:
              "Paragraph E lists 'practical measures': 'fitting shields', 'choosing warmer colours' and 'dimming street lighting after midnight'.",
            tag: "reading.skimming",
          },
          {
            id: "w2d1-i1-q3",
            type: "matching-information",
            prompt: "a reference to an effect on the human body",
            options: PARAS_AF,
            answer: ["D"],
            explanation: "Paragraph D: 'Light at night suppresses melatonin, the hormone that prepares the body for sleep.'",
            tag: "reading.skimming",
          },
          {
            id: "w2d1-i1-q4",
            type: "matching-information",
            prompt: "a common opinion that the evidence does not clearly support",
            options: PARAS_AF,
            answer: ["F"],
            explanation:
              "Paragraph F: 'Brighter streets are widely believed to be safer, although studies ... have produced mixed results.' 'Widely believed' = 'common opinion'.",
            tag: "reading.skimming",
          },
          {
            id: "w2d1-i1-q5",
            type: "sentence-completion",
            prompt: "From the centre of a big city, fewer than ______ stars may be visible.",
            answer: ["fifty", "50"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph A: 'a person standing in the centre of a large city may see fewer than fifty'. 'Several thousand' refers to the past.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-i1-q6",
            type: "short-answer",
            prompt: "How many star charts do the volunteers compare the sky with?",
            answer: ["eight", "8"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph B: volunteers compare the sky 'with a set of eight star charts'.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-i1-q7",
            type: "short-answer",
            prompt: "Which animals circle lit towers until they are exhausted?",
            answer: ["migrating birds", "birds"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph C: 'Migrating birds ... circle illuminated towers until they are exhausted.' 'Lit' paraphrases 'illuminated'.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-i1-q8",
            type: "short-answer",
            prompt: "Which hormone is suppressed by light at night?",
            answer: ["melatonin"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph D: 'Light at night suppresses melatonin'. Copy the spelling letter by letter.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-i1-q9",
            type: "short-answer",
            prompt: "How many street lamps were replaced in Corran Moor?",
            answer: ["340"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph E: the village 'replaced all 340 of its street lamps'. The capitalised place name is the scanning anchor.",
            tag: "reading.scanning",
          },
          {
            id: "w2d1-i1-q10",
            type: "sentence-completion",
            prompt: "Corran Moor cut its energy bill by ______ per cent.",
            answer: ["forty", "40"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Paragraph E: it 'reduced its energy bill by forty per cent'. 'Cut' paraphrases 'reduced'.",
            tag: "reading.scanning",
          },
        ],
      },
    ],
    errorReview: [
      "Reading every word on the first pass and calling it skimming.",
      "Scanning the whole passage for each question instead of using a paragraph map to choose where to start.",
      "Taking the first number found near a key word without reading the full sentence.",
      "Scanning only for the exact words of the question when the passage uses a paraphrase.",
      "Writing a true fact from the wrong part of the sentence (the packhorse figure for the boat).",
    ],
    completionCriteria: [
      "Produce a paragraph map of the independent passage in two minutes or less.",
      "Score at least 80% (8 out of 10) on the independent set within 14 minutes.",
      "Locate each scanning answer in under 30 seconds on a second timed run.",
    ],
    tags: ["reading.skimming", "reading.scanning"],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w2d2",
    week: 2,
    day: 2,
    title: "Paraphrase recognition",
    skill: "reading",
    minutes: 110,
    objective:
      "Recognise seven common types of paraphrase between question and passage, and reject options that copy the passage's words while changing its meaning.",
    concept: [
      { type: "h", text: "Why the question never looks like the passage" },
      {
        type: "p",
        text: "If questions repeated the words of the passage, Reading would be a matching exercise for the eyes. Instead, the test checks that you understand meaning, so the idea in the passage is expressed again in different language. Almost every question you answered last week depended on a paraphrase. Recognising how paraphrases are built makes them much easier to see.",
      },
      {
        type: "table",
        headers: ["Type", "Passage", "Question"],
        rows: [
          ["Synonym", "chemical sprays are seldom required", "pesticides are rarely needed"],
          ["Word-form change", "the population grew rapidly", "rapid population growth"],
          ["Active / passive", "volunteers restored the canal", "the canal was restored by volunteers"],
          ["General for specific", "drought, frost or storms", "weather conditions"],
          ["Negative for positive", "the result was not unusual", "the result was fairly common"],
          ["Numbers reworded", "a quarter of running costs", "25 per cent of operating expenses"],
          ["Cause and effect reordered", "because lamps are costly, profits are low", "low profits result from the cost of lighting"],
        ],
      },
      { type: "h", text: "Anchors and flexible words" },
      {
        type: "p",
        text: "In each question, separate the anchors from the flexible words. Anchors are items with no convenient synonym: proper names, dates, technical terms. They will probably appear unchanged and tell you where to look. Flexible words are ordinary verbs, adjectives and general nouns, and you should expect them to be replaced. Before you look at the passage, ask yourself how each flexible word might be expressed differently.",
      },
      {
        type: "example",
        text: "Statement: 'Electricity makes up about 25 per cent of operating expenses.' Anchor: electricity. Flexible: 'makes up' (accounts for, represents), '25 per cent' (a quarter), 'operating expenses' (running costs).",
      },
      { type: "h", text: "The same-word trap" },
      {
        type: "p",
        text: "Wrong options in multiple-choice questions, and FALSE or NOT GIVEN statements, are often built from words taken directly from the passage and rearranged into a different meaning. Correct options usually share few words with the text. When an option looks very familiar, treat that as a reason to check it more carefully, not as evidence that it is right.",
      },
      {
        type: "list",
        items: [
          "Check the qualifiers: 'some' is not 'most', 'may' is not 'will', 'rarely' is not 'never'.",
          "Check the direction: 'A caused B' is not 'B caused A'.",
          "Check the scope: a claim about 'salad leaves' is not a claim about 'all crops'.",
          "Check who holds the view: the writer, or people the writer is reporting.",
        ],
      },
      {
        type: "tip",
        text: "After each practice set, write down the pairs you met: 'seldom required = rarely needed', 'disused = no longer in use'. The same pairs return again and again, and a personal list of fifty is one of the most useful things you can own.",
      },
    ],
    workedExamples: [
      {
        title: "Matching a statement to a sentence",
        body: "Passage: 'Attendance at the museum, which had been falling for a decade, recovered sharply once the entrance charge was abolished.'\nStatement: 'Visitor numbers rose markedly after admission became free.'",
        explanation:
          "'Attendance' = 'visitor numbers' (word-form and synonym). 'Recovered sharply' = 'rose markedly'. 'The entrance charge was abolished' = 'admission became free' (negative idea expressed positively). Every content word has changed, yet the meaning is the same, so the statement is TRUE.",
      },
      {
        title: "A same-word distractor",
        body: "Passage: 'Although the drug reduced symptoms in most patients, a small minority experienced severe headaches.'\nA Most patients experienced severe headaches.\nB A few people suffered serious side effects.",
        explanation:
          "Option A is built entirely from the passage's words ('most patients', 'experienced severe headaches') but joins two halves that do not belong together. Option B shares almost no words with the text: 'a small minority' = 'a few people', 'severe headaches' = the more general 'serious side effects'. B is correct.",
      },
      {
        title: "Qualifiers change the answer",
        body: "Passage: 'The method is currently profitable only for crops that grow quickly and sell at a high price.'\nStatement: 'The method cannot be profitable.'",
        explanation:
          "'Only for' certain crops means that it is profitable for some crops. The statement removes the qualifier and turns a limited claim into an absolute one, so it contradicts the passage: FALSE. Read small words such as 'only', 'currently' and 'yet' as carefully as the long ones.",
      },
    ],
    guided: [
      {
        id: "w2d2-g1",
        title: "Farming upwards",
        instructions:
          "Read the passage. For each question, find the sentence in the passage and identify the paraphrase before you answer. Question 6: write ONE WORD from the passage.",
        passage: `Vertical farms grow crops indoors on stacked shelves under artificial light. Supporters point out that such farms use up to ninety-five per cent less water than conventional fields, because the water that plants do not absorb is captured and recirculated. Since the growing rooms are sealed, pests are rare and chemical sprays are seldom required. Harvests are also unaffected by drought, frost or storms, so supermarkets can be supplied with the same quantity every week of the year.

The chief obstacle is energy. Replacing free sunlight with electric lamps is costly, and in most countries electricity accounts for roughly a quarter of a vertical farm's running costs. As a result, the method is currently profitable only for crops that grow quickly and sell at a high price, such as salad leaves and herbs. Staple foods like wheat and rice, which need large amounts of light to produce relatively cheap grain, cannot yet be grown economically indoors.

Location offers a partial answer. A farm built inside a city can deliver produce within hours of picking, which cuts transport costs and reduces the amount of food that spoils before it is sold. Several operators have therefore converted disused warehouses near city centres rather than constructing new buildings on cheaper land outside town.`,
        questions: [
          {
            id: "w2d2-g1-q1",
            type: "multiple-choice",
            prompt: "What does the passage say about pesticides in vertical farms?",
            options: [
              "They are banned in sealed rooms",
              "They are hardly ever needed",
              "They are recirculated with the water",
              "They are applied every week",
            ],
            answer: ["They are hardly ever needed"],
            explanation:
              "'Chemical sprays are seldom required': 'chemical sprays' = 'pesticides', 'seldom required' = 'hardly ever needed'. The other options reuse 'sealed', 'recirculated' and 'every week' with different meanings.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-g1-q2",
            type: "true-false-not-given",
            prompt: "Indoor harvests are not influenced by weather conditions.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "'Harvests are also unaffected by drought, frost or storms.' 'Weather conditions' is a general term for the three specific examples; 'unaffected' = 'not influenced'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-g1-q3",
            type: "true-false-not-given",
            prompt: "In most countries, electricity makes up about 25 per cent of a vertical farm's operating expenses.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "'Electricity accounts for roughly a quarter of a vertical farm's running costs.' 'A quarter' = '25 per cent', 'roughly' = 'about', 'running costs' = 'operating expenses'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-g1-q4",
            type: "true-false-not-given",
            prompt: "Rice can now be grown at a profit in vertical farms.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "'Staple foods like wheat and rice ... cannot yet be grown economically indoors.' 'Economically' here means 'at a profit', and the passage denies it.",
            tag: "reading.tfng",
          },
          {
            id: "w2d2-g1-q5",
            type: "multiple-choice",
            prompt: "Why have some operators set up farms in old warehouses near city centres?",
            options: [
              "Land there is cheaper than outside town",
              "New buildings are not permitted in cities",
              "Being close to customers lowers delivery costs and waste",
              "Warehouses need less artificial light",
            ],
            answer: ["Being close to customers lowers delivery costs and waste"],
            explanation:
              "A city farm 'cuts transport costs and reduces the amount of food that spoils'. 'Therefore' links this to the choice of warehouses. The first option reverses the passage, which says land outside town is cheaper.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-g1-q6",
            type: "sentence-completion",
            prompt: "Water that is not taken up by the plants is collected and ______.",
            answer: ["recirculated"],
            maxWords: 1,
            explanation:
              "'The water that plants do not absorb is captured and recirculated.' 'Taken up' = 'absorb', 'collected' = 'captured', so the gap is the remaining word.",
            tag: "reading.completion",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d2-i1",
        title: "Why everything takes longer than planned",
        instructions:
          "Allow 15 minutes. For TRUE / FALSE / NOT GIVEN questions choose one option. For Question 7 write NO MORE THAN THREE WORDS from the passage. For the others choose the correct option.",
        passage: `A. Ask people how long a task will take and they will usually give an answer that is too short. Students predict that an essay will be finished days before the deadline; builders promise that a kitchen will be ready in three weeks; governments announce that a new railway will open in five years. Psychologists call this persistent optimism the planning fallacy.

B. The error is remarkably resistant to experience. In one frequently repeated type of study, students are asked to estimate when they will complete a major piece of coursework and also to say when they would finish if everything went as badly as it possibly could. Typically, fewer than half finish by their best estimate, and a substantial number are not finished even by their worst-case date. When asked about past assignments, the same students readily admit that they were usually late. Knowing about previous delays does not seem to make new forecasts any more realistic.

C. The explanation appears to lie in the way forecasts are constructed. People tend to imagine the task in front of them step by step, as a story in which each stage follows smoothly from the last. This 'inside view' leaves no room for the illness, the computer failure or the urgent request from a colleague that cannot be predicted individually but, taken together, are almost certain to occur.

D. The remedy is to take an 'outside view': to ignore the details of the present project and ask instead how long similar projects have taken in the past. Some public bodies now require planners to base budgets for bridges and tunnels on the recorded cost overruns of earlier schemes of the same type, a technique known as reference class forecasting.

E. Interestingly, the bias is much weaker when people estimate for others. Observers who have no personal stake in a project tend to give longer and more accurate predictions than the person who will do the work. Asking a colleague how long your own task will take may therefore be the cheapest forecasting tool available.`,
        questions: [
          {
            id: "w2d2-i1-q1",
            type: "true-false-not-given",
            prompt: "People generally underestimate the time they need to complete a task.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph A: people 'will usually give an answer that is too short'. 'Too short' an answer = an underestimate; 'usually' = 'generally'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-i1-q2",
            type: "true-false-not-given",
            prompt: "Most students in these studies complete their work by the date they first predicted.",
            options: TFNG,
            answer: ["FALSE"],
            explanation: "Paragraph B: 'fewer than half finish by their best estimate'. 'Fewer than half' contradicts 'most'.",
            tag: "reading.tfng",
          },
          {
            id: "w2d2-i1-q3",
            type: "true-false-not-given",
            prompt: "Students who remember being late in the past make more accurate predictions.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph B: 'Knowing about previous delays does not seem to make new forecasts any more realistic.' 'More realistic forecasts' = 'more accurate predictions', and the passage denies it.",
            tag: "reading.tfng",
          },
          {
            id: "w2d2-i1-q4",
            type: "true-false-not-given",
            prompt: "The planning fallacy is more common among students than among builders.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "Paragraph A mentions both students and builders as examples, but nowhere compares how often each group makes the error.",
            tag: "reading.tfng",
          },
          {
            id: "w2d2-i1-q5",
            type: "multiple-choice",
            prompt: "What does the writer mean by the 'inside view'?",
            options: [
              "Thinking through the particular stages of one's own task",
              "Asking the opinion of people inside the organisation",
              "Using records of similar projects",
              "Keeping an estimate private",
            ],
            answer: ["Thinking through the particular stages of one's own task"],
            explanation:
              "Paragraph C: people 'imagine the task in front of them step by step'. Using records of similar projects is the 'outside view' in paragraph D.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-i1-q6",
            type: "multiple-choice",
            prompt: "Which sentence best expresses the point made at the end of paragraph C?",
            options: [
              "Illness is the commonest reason for delay",
              "Most interruptions could be predicted with more care",
              "Some interruption is very likely, although nobody can say which one",
              "Colleagues' requests should be refused during a project",
            ],
            answer: ["Some interruption is very likely, although nobody can say which one"],
            explanation:
              "Events that 'cannot be predicted individually but, taken together, are almost certain to occur': 'almost certain' = 'very likely'; 'cannot be predicted individually' = 'nobody can say which one'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-i1-q7",
            type: "sentence-completion",
            prompt: "Basing budgets on the overruns of earlier, similar schemes is called ______.",
            answer: ["reference class forecasting"],
            maxWords: 3,
            explanation:
              "Paragraph D: 'a technique known as reference class forecasting'. 'Is called' paraphrases 'known as'. All three words are needed and fit the limit.",
            tag: "reading.completion",
          },
          {
            id: "w2d2-i1-q8",
            type: "true-false-not-given",
            prompt: "Reference class forecasting has reduced the cost of building bridges.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "Paragraph D says some public bodies 'require' the technique for bridge and tunnel budgets, but gives no information about whether costs have fallen.",
            tag: "reading.tfng",
          },
          {
            id: "w2d2-i1-q9",
            type: "true-false-not-given",
            prompt: "People with nothing to gain or lose from a project predict its length better than those carrying it out.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph E: 'Observers who have no personal stake ... give longer and more accurate predictions than the person who will do the work.' 'No personal stake' = 'nothing to gain or lose'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d2-i1-q10",
            type: "multiple-choice",
            prompt: "What does the writer suggest in the final sentence?",
            options: [
              "Hire a professional forecaster",
              "Get someone else to estimate how long your task will take",
              "Add a fixed percentage to every estimate",
              "Avoid telling colleagues about your deadlines",
            ],
            answer: ["Get someone else to estimate how long your task will take"],
            explanation:
              "'Asking a colleague how long your own task will take may therefore be the cheapest forecasting tool available.' 'Cheapest' rules out hiring a professional.",
            tag: "reading.paraphrase",
          },
        ],
      },
    ],
    errorReview: [
      "Searching the passage for the exact words of the question and concluding that the information is missing.",
      "Choosing the option that contains the most words from the passage.",
      "Ignoring qualifiers such as 'only', 'most', 'fewer than half' and 'yet'.",
      "Accepting a statement that reverses cause and effect.",
      "Treating a specific example in the passage as different from the general term in the question ('storms' and 'weather').",
      "Not keeping a record of paraphrase pairs met in practice.",
    ],
    completionCriteria: [
      "Score at least 80% (8 out of 10) on the independent set within 15 minutes.",
      "For every question in the independent set, write down the paraphrase pair that links question and passage.",
      "Add at least ten paraphrase pairs from today's passages to your vocabulary notebook.",
    ],
    tags: ["reading.paraphrase", "reading.tfng", "reading.completion"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w2d3",
    week: 2,
    day: 3,
    title: "Matching headings",
    skill: "reading",
    minutes: 110,
    objective:
      "Choose the heading that expresses the main idea of each paragraph by summarising the paragraph first and rejecting headings that match only a detail.",
    concept: [
      { type: "h", text: "What the task tests" },
      {
        type: "p",
        text: "In a matching headings task you are given a list of headings, usually numbered with Roman numerals, and asked to choose one for each paragraph or section. There are always more headings than paragraphs, and each heading can be used once at most. The task tests whether you can tell the main idea of a paragraph from its supporting details. It is the one common task in which careful scanning for individual words works against you.",
      },
      { type: "h", text: "A reliable procedure" },
      {
        type: "list",
        items: [
          "Read the headings once, quickly, and notice pairs that look alike. The difference between two similar headings is usually what the question turns on.",
          "Read the first paragraph. Pay most attention to the opening two sentences and the last one, but do not stop there.",
          "Before looking at the headings again, say in five or six words of your own what the paragraph is mainly about.",
          "Choose the heading that is closest to your summary. It will normally be a paraphrase, not a repetition of the paragraph's words.",
          "Test the choice: does the heading cover most of the paragraph, or only one sentence?",
          "If two headings remain, write both, move on, and come back. Later paragraphs often remove one of them.",
        ],
      },
      { type: "h", text: "Where the main idea hides" },
      {
        type: "p",
        text: "The topic sentence is often the first sentence, but not always. A paragraph may open by linking back to the previous one, or by stating a view that it then rejects. Words such as 'however', 'yet', 'in fact' and 'but' frequently introduce the real point. A paragraph that begins 'Trams are also quieter and cleaner, but it was the effect on development that convinced councils' is about development, not noise.",
      },
      {
        type: "table",
        headers: ["Distractor type", "How it works", "Defence"],
        rows: [
          ["Detail heading", "Matches one sentence or example in the paragraph", "Ask whether the heading covers the whole paragraph"],
          ["Same-word heading", "Repeats a noticeable word from the paragraph", "Compare ideas, not vocabulary"],
          ["Neighbour heading", "Fits the paragraph before or after", "Finish reading the paragraph before choosing"],
          ["Too-broad heading", "Names the topic of the whole passage", "Prefer the heading that fits this paragraph only"],
        ],
      },
      {
        type: "tip",
        text: "When a headings task comes first in a set of questions, do it first. The work of summarising each paragraph gives you a paragraph map that speeds up every other question on the passage.",
      },
      {
        type: "example",
        text: "Paragraph summary in your own words: 'young trees die without aftercare'. Heading list includes 'Why newly planted trees often fail' and 'The wrong tree in the wrong place'. The first matches your summary; the second is about choice of species, which this paragraph never discusses.",
      },
      {
        type: "p",
        text: "On the answer sheet you write only the numeral, for example 'iv'. Copy it carefully: writing 'vi' for 'iv' is a common and entirely avoidable way to lose a mark.",
      },
    ],
    workedExamples: [
      {
        title: "Main idea after a turn",
        body: "Paragraph: 'Bamboo is often praised for the speed at which it grows, and some species add almost a metre in a day. Yet speed is not what makes it valuable to builders. Weight for weight, its fibres resist stretching better than steel, and a hollow stem bends in an earthquake where a rigid wall would crack.'\nHeadings: i. A plant of remarkable growth   ii. Structural qualities that suit construction",
        explanation:
          "The first sentence is about growth, and heading i repeats that idea. But 'Yet' turns the paragraph: everything after it concerns strength and flexibility in building. Heading ii covers two of the three sentences and the writer's actual point. The first sentence is an introduction that the writer sets aside.",
      },
      {
        title: "Rejecting a detail heading",
        body: "Paragraph: 'Night-shift workers report more accidents on the journey home than day workers. They are also more likely to suffer from digestive complaints, and long-term studies link shift work with heart disease. One hospital found that nurses on rotating shifts took twice as many days of sick leave.'\nHeadings: i. A study of hospital staff   ii. The health costs of working at night",
        explanation:
          "Heading i matches only the final sentence, which is one example among four pieces of evidence. Heading ii covers accidents, digestive complaints, heart disease and sick leave together. A heading must fit the paragraph as a whole, so ii is correct.",
      },
      {
        title: "Separating two similar headings",
        body: "Headings: i. Reasons for the decline in bee numbers   ii. Consequences of the decline in bee numbers\nParagraph: 'With fewer bees to carry pollen, orchards in several regions now produce smaller harvests, and some growers hire workers to pollinate blossom by hand with brushes.'",
        explanation:
          "Both headings share the same topic, so the difference between them, reasons or consequences, decides the answer. The paragraph describes what happens as a result of there being fewer bees: smaller harvests and hand pollination. These are consequences, so the answer is ii. Noticing the pair before reading makes the choice quick.",
      },
    ],
    guided: [
      {
        id: "w2d3-g1",
        title: "The return of the tram",
        instructions:
          "The passage has four paragraphs, A to D. Choose the correct heading for each paragraph from the list. There are more headings than paragraphs. Then answer Question 5.",
        passage: `A. In the early twentieth century, electric trams ran through the streets of almost every large city. Within fifty years most had vanished. As private cars multiplied, trams were blamed for blocking the road, and the buses that replaced them needed no rails or overhead wires and could be rerouted overnight. Track was lifted or simply buried under asphalt, and only a handful of networks survived.

B. The revival that began in the 1980s was driven less by nostalgia than by economics. Planners noticed that a new bus route, however frequent, rarely persuaded investors to build nearby, since a route that can be moved tomorrow offers no guarantee. Rails set in the street are a visible promise that the service will still be there in thirty years. Along new tram lines, land values rose and derelict districts attracted housing and offices in a way that bus corridors had never achieved. Trams are also quieter and cleaner at street level, but it was the effect on development that convinced city councils.

C. Not every scheme has been a success. One city opened its line five years late and at more than twice the planned budget, after disputes between the council and its contractors halted work for months. Streets were dug up repeatedly, shops lost customers, and the route was cut to half its intended length. Later inquiries concluded that the contract had been signed before the design was finished and that nobody had been given clear authority to settle disagreements. Cities planning tramways now study the report closely.

D. Supporters increasingly stress a different advantage. A tram powered by electricity produces no exhaust in the street, and when that electricity comes from renewable sources its carbon emissions per passenger are a small fraction of a car's. Steel wheels on steel rails also shed far less of the fine dust that rubber tyres leave behind, a form of pollution that electric cars and buses do not eliminate. For cities under legal pressure to improve air quality, these points now carry as much weight as any economic case.`,
        questions: [
          {
            id: "w2d3-g1-q1",
            type: "matching-headings",
            prompt: "Paragraph A",
            options: TRAM_HEADINGS,
            answer: ["i. The decline of an early transport system"],
            explanation:
              "The paragraph moves from trams in 'almost every large city' to 'most had vanished' and 'only a handful of networks survived'. Every sentence concerns the disappearance of the original trams.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-g1-q2",
            type: "matching-headings",
            prompt: "Paragraph B",
            options: TRAM_HEADINGS,
            answer: ["iv. A benefit that buses fail to deliver"],
            explanation:
              "The paragraph contrasts bus routes, which 'rarely persuaded investors to build nearby', with tram lines, where 'land values rose'. The environmental remark is set aside by 'but it was the effect on development that convinced city councils', so heading ii is a detail distractor.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-g1-q3",
            type: "matching-headings",
            prompt: "Paragraph C",
            options: TRAM_HEADINGS,
            answer: ["vi. Lessons from a project that went wrong"],
            explanation:
              "The paragraph describes one failed scheme ('five years late', 'twice the planned budget'), what 'later inquiries concluded', and ends 'Cities planning tramways now study the report closely'. Failure plus what was learned = heading vi.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-g1-q4",
            type: "matching-headings",
            prompt: "Paragraph D",
            options: TRAM_HEADINGS,
            answer: ["ii. Environmental arguments for new lines"],
            explanation:
              "'No exhaust', 'carbon emissions', 'fine dust' and 'air quality' are all environmental points, introduced as 'a different advantage' that supporters stress.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-g1-q5",
            type: "multiple-choice",
            prompt: "Paragraph C mentions that the line cost 'more than twice the planned budget'. Why is heading iii ('Why construction costs are hard to control') still wrong?",
            options: [
              "Because the paragraph does not mention money",
              "Because cost is one detail of a single failed project; the paragraph does not explain why costs in general are hard to control",
              "Because heading iii has already been used for paragraph B",
              "Because headings containing 'why' are never correct",
            ],
            answer: [
              "Because cost is one detail of a single failed project; the paragraph does not explain why costs in general are hard to control",
            ],
            explanation:
              "The budget is one of several symptoms (delay, disruption, a shortened route), and the paragraph's point is what went wrong in one case and what others learned. A heading must cover the whole paragraph, not one figure in it.",
            tag: "reading.matching-headings",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d3-i1",
        title: "What street trees do",
        instructions:
          "Allow 14 minutes. Questions 1 to 6: choose the correct heading for paragraphs A to F from the list of nine headings. Questions 7 and 8 ask about headings that are NOT used.",
        passage: `A. On a hot afternoon, the air beneath a mature street tree can be several degrees cooler than the air above nearby paving. Part of the explanation is simply shade: leaves intercept sunlight before it can heat the ground. The other part is less obvious. Trees draw water from the soil and release it through their leaves as vapour, a process that absorbs heat from the surrounding air in much the same way as sweat cools the skin.

B. Trees also change what happens when it rains. In a paved street almost all rainfall runs straight into the drains, and during a storm the volume can overwhelm them. A tree canopy catches a share of the rain and holds it on leaves and bark, from where much of it evaporates. What does reach the ground soaks into the open soil around the trunk instead of running off. Some cities now plant trees in specially designed pits that store stormwater, treating them as part of the drainage system.

C. Benefits of this kind used to be regarded as pleasant but impossible to count. That has changed. Software developed for foresters now converts a tree's species, size and position into an annual figure for the energy it saves, the pollution it filters and the stormwater it holds back. A survey using this approach in one large city put the combined worth of its street trees at many millions a year, a figure the parks department promptly used to defend its budget.

D. The benefits are not shared evenly, however. Maps of canopy cover almost always show the same pattern: leafy, shaded streets in wealthy districts and bare ones in poorer areas, where residents are also less likely to have gardens or air conditioning. Because large trees take decades to grow, today's map often reflects planting decisions made generations ago.

E. Closing the gap is harder than buying saplings. A young street tree faces compacted soil, road salt, drought and vandalism, and in some cities a third are lost within five years. Survival improves dramatically when someone is responsible for watering during the first three summers, yet planting campaigns are usually judged by the number of trees put in the ground, not the number still alive later.

F. Species choice matters too. Fast-growing trees give quick results but may have weak branches or roots that lift pavements, while some popular species release pollen that aggravates allergies or produce fruit that makes paths slippery. Foresters increasingly recommend planting a wide mix of species suited to each site, partly so that a single pest or disease cannot destroy a whole avenue.`,
        questions: [
          {
            id: "w2d3-i1-q1",
            type: "matching-headings",
            prompt: "Paragraph A",
            options: TREE_HEADINGS,
            answer: ["iii. A cooling effect with two causes"],
            explanation:
              "The air is 'several degrees cooler'; 'part of the explanation is simply shade' and 'the other part' is water released as vapour. Two causes of one cooling effect.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q2",
            type: "matching-headings",
            prompt: "Paragraph B",
            options: TREE_HEADINGS,
            answer: ["vii. A natural way of handling rainwater"],
            explanation:
              "The whole paragraph concerns rain: the canopy 'catches a share of the rain', water 'soaks into the open soil', and trees are treated 'as part of the drainage system'.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q3",
            type: "matching-headings",
            prompt: "Paragraph C",
            options: TREE_HEADINGS,
            answer: ["i. Putting a price on what trees provide"],
            explanation:
              "Benefits once 'impossible to count' are now converted into 'an annual figure', and a survey 'put the combined worth ... at many millions a year'. 'Worth' and 'figure' are paraphrased as 'a price'.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q4",
            type: "matching-headings",
            prompt: "Paragraph D",
            options: TREE_HEADINGS,
            answer: ["ii. An unequal distribution within cities"],
            explanation:
              "'The benefits are not shared evenly': 'leafy, shaded streets in wealthy districts and bare ones in poorer areas'. 'Not shared evenly' = 'unequal distribution'.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q5",
            type: "matching-headings",
            prompt: "Paragraph E",
            options: TREE_HEADINGS,
            answer: ["iv. Why newly planted trees often fail"],
            explanation:
              "'A young street tree faces compacted soil, road salt, drought and vandalism, and ... a third are lost within five years.' The paragraph gives the reasons young trees die and what improves survival.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q6",
            type: "matching-headings",
            prompt: "Paragraph F",
            options: TREE_HEADINGS,
            answer: ["vi. The wrong tree in the wrong place"],
            explanation:
              "'Species choice matters too': weak branches, lifting roots, pollen and slippery fruit are all problems of unsuitable species, and the remedy is 'species suited to each site'.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q7",
            type: "multiple-choice",
            prompt: "Which unused heading might tempt a careless reader of paragraph D because of the phrase 'decisions made generations ago'?",
            options: TREE_HEADINGS,
            answer: ["viii. The history of street planting"],
            explanation:
              "The phrase refers to the past, but only in one clause explaining today's unequal pattern. The paragraph gives no history of planting, so heading viii matches a detail, not the main idea.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d3-i1-q8",
            type: "multiple-choice",
            prompt: "Which unused heading might tempt a careless reader of paragraph F because of the phrase 'roots that lift pavements'?",
            options: TREE_HEADINGS,
            answer: ["ix. Competition for space underground"],
            explanation:
              "Roots are below ground, but they appear in a list of four separate drawbacks of badly chosen species. Nothing in the paragraph discusses competition for underground space.",
            tag: "reading.matching-headings",
          },
        ],
      },
    ],
    errorReview: [
      "Choosing a heading because it shares a word with the paragraph.",
      "Reading only the first sentence and missing a turn signalled by 'however', 'yet' or 'but'.",
      "Selecting a heading that describes one example or figure instead of the whole paragraph.",
      "Not noticing two similar headings in the list before starting to read.",
      "Refusing to move on when two headings seem possible, instead of noting both and returning.",
      "Miscopying a Roman numeral, such as 'vi' for 'iv'.",
    ],
    completionCriteria: [
      "Score at least 80% on the independent set (7 out of 8) within 14 minutes.",
      "Write a summary of five or six words for each of paragraphs A to F before looking at the headings.",
      "For each unused heading, state in one sentence why it does not fit any paragraph.",
    ],
    tags: ["reading.matching-headings", "reading.skimming"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w2d4",
    week: 2,
    day: 4,
    title: "True / False / Not Given",
    skill: "reading",
    minutes: 120,
    objective:
      "Decide between TRUE, FALSE and NOT GIVEN by testing each statement against a located sentence, and explain precisely how NOT GIVEN differs from FALSE.",
    concept: [
      { type: "h", text: "Three answers, three tests" },
      {
        type: "p",
        text: "The task asks whether statements agree with the information in the passage. It is the question type on which candidates aiming for the higher bands most often lose marks, almost always by confusing FALSE with NOT GIVEN. The cure is to apply a separate test for each answer.",
      },
      {
        type: "table",
        headers: ["Answer", "Meaning", "Test"],
        rows: [
          ["TRUE", "The passage says the same thing, usually in other words", "Can I point to words that express the whole statement?"],
          ["FALSE", "The passage says something that cannot be true if the statement is true", "Can I point to words that the statement contradicts?"],
          ["NOT GIVEN", "The passage does not provide the information needed to decide", "Have I found the topic, but nothing that confirms or contradicts this particular claim?"],
        ],
      },
      { type: "h", text: "FALSE needs evidence too" },
      {
        type: "p",
        text: "FALSE is not the answer for anything that 'isn't there'. A FALSE statement is one the passage actively rules out. If the passage says the timber was felled 'within a single winter', the statement that it was cut 'over several years' is FALSE, because both cannot be true. To correct a FALSE statement you would change the statement to match the passage. To settle a NOT GIVEN statement you would need information the passage never supplies.",
      },
      { type: "h", text: "How NOT GIVEN statements are made" },
      {
        type: "list",
        items: [
          "A comparison the passage does not make: the text describes A and B but never says which is larger, older or better.",
          "A cause the passage does not state: two events are mentioned, and the statement claims one led to the other.",
          "An added detail: where something was made, who paid, how long it took.",
          "An opinion or reaction the passage does not report.",
          "A generalisation from one example: the passage mentions one case and the statement says 'all' or 'most'.",
        ],
      },
      {
        type: "tip",
        text: "Use only the passage. If you know from general knowledge that a statement is true, but the passage does not say so, the answer is NOT GIVEN. The question is always 'what does this text say?', never 'what is the case?'.",
      },
      { type: "h", text: "Procedure" },
      {
        type: "list",
        items: [
          "Statements follow the order of the passage. Use the previous answer's location as your starting point.",
          "Mark the anchor words and, above all, the claim: the verb, the qualifier (all, most, first, only) and any comparison.",
          "Locate the relevant sentence by scanning for the anchor or a paraphrase of it.",
          "Read that sentence and its neighbours, then apply the three tests in order.",
          "If you have searched the right area and found the topic but not the claim, choose NOT GIVEN and move on. Do not search the whole passage for something that is not there.",
        ],
      },
      {
        type: "p",
        text: "A related task, Yes / No / Not Given, uses the same logic but concerns the writer's views or claims instead of facts. Always check which of the two you are answering, and record the answer in the form the instructions give: writing TRUE where YES is required can lose the mark.",
      },
    ],
    workedExamples: [
      {
        title: "FALSE: a direct contradiction",
        body: "Passage: 'The bridge was built entirely of local limestone, quarried less than two kilometres from the site.'\nStatement: 'The stone for the bridge was imported from another region.'",
        explanation:
          "Anchor: stone, bridge. Claim: imported from another region. The passage says the limestone was 'local' and 'quarried less than two kilometres from the site'. Stone cannot be both local and imported from another region, so the statement is contradicted: FALSE.",
      },
      {
        title: "NOT GIVEN: the topic is present, the claim is not",
        body: "Passage: 'The bridge was built entirely of local limestone, quarried less than two kilometres from the site.'\nStatement: 'Limestone was chosen because it was cheaper than brick.'",
        explanation:
          "The passage confirms that limestone was used, which makes the statement feel familiar. But the claim is about the reason for the choice and a comparison of cost with brick. The passage gives no reason and never mentions brick or price. Nothing confirms the claim and nothing contradicts it: NOT GIVEN.",
      },
      {
        title: "A qualifier that turns TRUE into FALSE",
        body: "Passage: 'Some of the earliest maps were drawn on clay tablets, though most surviving examples are on parchment.'\nStatement A: 'Clay was among the materials used for early maps.'\nStatement B: 'Most early maps that survive today are made of clay.'",
        explanation:
          "Statement A is TRUE: 'some of the earliest maps were drawn on clay tablets'. Statement B is FALSE: the passage says 'most surviving examples are on parchment', which contradicts 'most ... are made of clay'. The two statements use the same vocabulary; the qualifiers 'among' and 'most' decide the answers.",
      },
    ],
    guided: [
      {
        id: "w2d4-g1",
        title: "The causeway in the fen",
        instructions:
          "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN. For each FALSE answer, find the words that the statement contradicts.",
        passage: `In 2009 a farmer draining a field at Ardley Fen struck a line of oak posts with his plough. Archaeologists who were called to the site soon realised that the posts had once supported a wooden causeway running for almost a kilometre across what had been open marsh. Tree-ring dating showed that the timber had all been felled within a single winter, about 3,300 years ago.

The waterlogged peat had preserved objects that normally rot away. Alongside the posts the team recovered wooden bowls, a length of rope made from twisted bark, and part of a wheel, the oldest yet found in the region. There were also more than two hundred bronze items, including swords, spearheads and pins. Many of the weapons had been deliberately bent or broken before they entered the water.

This last detail has shaped the interpretation of the site. Damaged weapons are unlikely to have been lost by accident, and most researchers now believe that they were offerings, placed in the marsh as part of a ritual. Why the practice arose is unknown, though it began at a time when the climate was becoming wetter and farmland was being lost to flooding.

The causeway itself was maintained for roughly three centuries and then abandoned. Since the excavation, falling water levels in the surrounding fields have begun to dry out the peat, and the remaining timbers are decaying faster than they can be recorded.`,
        questions: [
          {
            id: "w2d4-g1-q1",
            type: "true-false-not-given",
            prompt: "The causeway was first discovered by archaeologists who were surveying the area.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "'A farmer draining a field ... struck a line of oak posts with his plough. Archaeologists ... were called to the site' afterwards. The discovery was the farmer's, which contradicts the statement.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-g1-q2",
            type: "true-false-not-given",
            prompt: "The trees used for the posts were cut down over a period of several years.",
            options: TFNG,
            answer: ["FALSE"],
            explanation: "'The timber had all been felled within a single winter.' 'A single winter' and 'several years' cannot both be true.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-g1-q3",
            type: "true-false-not-given",
            prompt: "No older wheel has been discovered in the region.",
            options: TFNG,
            answer: ["TRUE"],
            explanation: "'Part of a wheel, the oldest yet found in the region.' If it is the oldest found, no older one has been discovered.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-g1-q4",
            type: "true-false-not-given",
            prompt: "The bronze weapons had been manufactured locally.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The passage lists the bronze items and says many were 'deliberately bent or broken', but it gives no information about where they were made.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-g1-q5",
            type: "true-false-not-given",
            prompt: "Most researchers think the weapons fell into the marsh by accident.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "'Damaged weapons are unlikely to have been lost by accident, and most researchers now believe that they were offerings.' The majority view is the opposite of the statement.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-g1-q6",
            type: "true-false-not-given",
            prompt: "The causeway was abandoned because the area flooded.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The passage says the causeway 'was maintained for roughly three centuries and then abandoned' and gives no reason. Flooding is mentioned earlier, in connection with farmland when the offerings began, not as the cause of abandonment.",
            tag: "reading.tfng",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d4-i1",
        title: "How the world agreed on the time",
        instructions:
          "Allow 14 minutes. Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN for each of the ten statements.",
        passage: `Before the nineteenth century, time was a local matter. Each town set its clocks by the sun, so that noon was the moment when the sun stood highest overhead. Because the sun reaches that point later the further west one goes, clocks in a western town ran several minutes behind those in a town to the east. In Britain, for example, Bristol was about ten minutes behind London. When the fastest transport was a horse-drawn coach, nobody was inconvenienced.

The railways changed this. A timetable is useless if every station on the line keeps a different time, and the risk was not only missed connections: on single-track lines, trains travelling in opposite directions relied on the clock to avoid meeting. In 1840 the Great Western Railway began to run all its services on London time, and other British companies soon followed. Many towns resisted, and for some years certain public clocks were fitted with two minute hands, one for local time and one for railway time. It was not until 1880 that a single time became legally binding throughout Great Britain.

The problem was greater in North America, where the distances were continental. By the 1870s American railways were using dozens of different operating times, and a traveller crossing the country had to reset a watch again and again. The solution came from the railway companies rather than from the government. On 18 November 1883 they divided the United States into four time zones, each one hour apart. Most cities adopted the new system at once, although it had no force in law in the United States until 1918.

The following year, delegates from twenty-five countries met in Washington to choose a prime meridian, the line of zero longitude from which the world's time would be counted. The meridian passing through Greenwich, near London, was selected, largely because most of the world's sea charts already used it. The decision was not unanimous. France abstained and continued to set its clocks by Paris for a further twenty-seven years.

The conference could only recommend, and individual countries adopted zone time gradually over the following decades.`,
        questions: [
          {
            id: "w2d4-i1-q1",
            type: "true-false-not-given",
            prompt: "Before the 1800s, clocks in different towns showed different times.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "'Time was a local matter. Each town set its clocks by the sun', so that western clocks 'ran several minutes behind' eastern ones.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q2",
            type: "true-false-not-given",
            prompt: "Clocks in towns to the west were ahead of those further east.",
            options: TFNG,
            answer: ["FALSE"],
            explanation: "'Clocks in a western town ran several minutes behind those in a town to the east.' 'Behind' contradicts 'ahead'.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q3",
            type: "true-false-not-given",
            prompt: "A coach journey from Bristol to London took more than a day.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The passage mentions Bristol, London and horse-drawn coaches, but only to compare clock times. It says nothing about how long the journey took.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q4",
            type: "true-false-not-given",
            prompt: "Differences in local time created a danger of collisions on some railway lines.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "'On single-track lines, trains travelling in opposite directions relied on the clock to avoid meeting.' 'Avoid meeting' is a paraphrase of avoiding a collision, and 'the risk' is named explicitly.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q5",
            type: "true-false-not-given",
            prompt: "The Great Western Railway was the first railway company in the world to adopt a standard time.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The passage says it began using London time in 1840 and that 'other British companies soon followed'. It makes no claim about railways elsewhere in the world, so 'first in the world' cannot be confirmed or contradicted.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q6",
            type: "true-false-not-given",
            prompt: "Some public clocks displayed local time and railway time together.",
            options: TFNG,
            answer: ["TRUE"],
            explanation: "'Certain public clocks were fitted with two minute hands, one for local time and one for railway time.'",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q7",
            type: "true-false-not-given",
            prompt: "Time zones were introduced in the United States in 1883 by the national government.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "'The solution came from the railway companies rather than from the government.' The date is right, but the statement names the wrong body, so it is contradicted.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q8",
            type: "true-false-not-given",
            prompt: "The time-zone system gained legal status in the United States in 1918.",
            options: TFNG,
            answer: ["TRUE"],
            explanation: "'It had no force in law in the United States until 1918.' 'No force in law until' = 'gained legal status in'.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q9",
            type: "true-false-not-given",
            prompt: "It was the British delegates who proposed the Greenwich meridian at the conference.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The passage says Greenwich 'was selected' and gives the reason (sea charts), but it does not say which delegation proposed it. Assuming it was the British is outside knowledge or guesswork.",
            tag: "reading.tfng",
          },
          {
            id: "w2d4-i1-q10",
            type: "true-false-not-given",
            prompt: "France began to use Greenwich-based time as soon as the conference ended.",
            options: TFNG,
            answer: ["FALSE"],
            explanation: "France 'continued to set its clocks by Paris for a further twenty-seven years', which contradicts 'as soon as the conference ended'.",
            tag: "reading.tfng",
          },
        ],
      },
    ],
    errorReview: [
      "Choosing FALSE because the information 'is not in the passage'; that is the definition of NOT GIVEN.",
      "Choosing NOT GIVEN because the passage uses different words from the statement, without checking for a paraphrase.",
      "Using general knowledge to answer TRUE when the passage is silent.",
      "Overlooking a qualifier or comparison ('first in the world', 'most', 'only').",
      "Treating two events mentioned in the passage as cause and effect when the passage does not link them.",
      "Spending several minutes searching the whole passage for a claim that is not given.",
    ],
    completionCriteria: [
      "Score at least 80% (8 out of 10) on the independent set within 14 minutes.",
      "For every FALSE answer, quote the words in the passage that the statement contradicts.",
      "For every NOT GIVEN answer, state in a few words what information is missing.",
    ],
    tags: ["reading.tfng", "reading.paraphrase", "reading.scanning"],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w2d5",
    week: 2,
    day: 5,
    title: "Listening distractors and self-correction",
    skill: "listening",
    minutes: 100,
    objective:
      "Identify the six common distractor patterns in Listening and hold an answer open until the speakers have confirmed, corrected or rejected it.",
    concept: [
      { type: "h", text: "What a distractor is" },
      {
        type: "p",
        text: "A distractor is information that fits the gap or matches an option but is not the answer. The speakers mention it and then correct it, reject it or attach it to something else. Distractors are not unfair tricks: real conversations are full of changed minds and corrected details, and the test checks that you can follow them. They are most frequent in Parts 1 and 3, where two people negotiate, and they are the main reason strong listeners drop marks in sections they find easy.",
      },
      {
        type: "table",
        headers: ["Pattern", "What you hear", "Typical signals"],
        rows: [
          ["Self-correction", "A speaker gives a detail and immediately changes it", "no, sorry; actually; I mean; wait"],
          ["Correction by the other speaker", "One speaker states something and the other puts it right", "I'm afraid; in fact; not quite; that was last year"],
          ["Changed situation", "An old arrangement is replaced by a new one", "used to; originally; until March; it's gone up to; we've moved"],
          ["Rejected suggestion", "An idea is proposed and turned down", "I'd rather; that won't work; the problem with that is; I can't do"],
          ["Several similar items", "Two prices, dates or names are mentioned close together", "standard ... but electric; this term ... last term"],
          ["Expectation against fact", "A speaker says what they assumed, then what was found", "I assumed; I thought; so did I, but; surprisingly"],
        ],
      },
      { type: "h", text: "The technique: hold the answer open" },
      {
        type: "list",
        items: [
          "Write the first possible answer lightly, or hold it in mind, and keep listening. Do not treat it as final.",
          "Listen for a signal of change. If one comes, replace the answer with the new information.",
          "The answer is settled only when the speakers agree ('Half past nine, then'; 'Let's go with that') or move to the next topic.",
          "In multiple-choice questions, expect to hear every option mentioned. The answer is the option that matches the meaning of the question, not the one whose words you hear.",
          "Read the question stem carefully in the preparation time. 'What did they decide?' and 'What did Tom suggest first?' have different answers in the same conversation.",
        ],
      },
      {
        type: "example",
        text: "'It's Helen Marsh. No, sorry, put it under my friend's name, she's paying. That's Dana Okoro.' Candidate answer one: Marsh. Signal: 'No, sorry'. Final answer: Okoro.",
      },
      {
        type: "tip",
        text: "Agreement words are as useful as correction words. 'Fine', 'OK', 'agreed', 'right' and 'let's do that' usually mark the moment an answer becomes final. Train yourself to notice them.",
      },
      {
        type: "p",
        text: "Intonation carries information as well. A rising, hesitant 'Is nine o'clock all right?' is a proposal that may be refused, while a falling 'Half past nine, then' closes the matter. When you review today's scripts, mark every proposal and every confirmation, and notice how rarely the first thing mentioned is the answer.",
      },
    ],
    workedExamples: [
      {
        title: "Changed situation",
        body: "Notes: 'Deposit required: £______'\nSpeaker A: You'll need to leave a deposit. It used to be fifty pounds, but it's gone up to sixty this year.",
        explanation:
          "Two figures are heard within a few seconds. 'Used to be' marks fifty as the old amount, and 'it's gone up to' introduces the current one. The answer is 60. A listener who writes at the first number and stops attending will write 50.",
      },
      {
        title: "Rejected suggestion in multiple choice",
        body: "Question: How will the students present their results?\nA in a table   B in a bar chart   C in a pie chart\nSpeaker A: Should we show the results in a table?\nSpeaker B: A table's hard to read on a screen. I'd rather use a bar chart. A pie chart won't work, because the categories overlap.\nSpeaker A: Agreed.",
        explanation:
          "All three options are mentioned. The table is proposed and criticised ('hard to read'). The pie chart is ruled out ('won't work'). The bar chart is preferred ('I'd rather') and then confirmed by the other speaker ('Agreed'). The answer is B. The confirmation is what closes the question.",
      },
      {
        title: "Expectation against fact",
        body: "Notes: 'Largest source of litter: ______'\nSpeaker A: And what did it show was the main source? I assumed bottles.\nSpeaker B: So did I. Bottles came second. Food packaging was the largest category.",
        explanation:
          "'I assumed' announces an expectation, and expectations in IELTS recordings are usually overturned. 'Bottles came second' confirms that bottles are not the answer. 'The largest category' paraphrases 'largest source'. The answer is 'food packaging'.",
      },
    ],
    guided: [
      {
        id: "w2d5-g1",
        title: "Part 1 style: hiring bicycles",
        instructions:
          "Read the questions, then play the recording once. Every question has at least one distractor. For typed answers write NO MORE THAN THREE WORDS AND/OR A NUMBER.",
        passageIsAudioScript: true,
        passage: `Speaker A: Good afternoon, Castle Cycle Hire.
Speaker B: Hello. I'd like to hire two bikes for this weekend, please.
Speaker A: Certainly. Is that for Saturday and Sunday?
Speaker B: Just Saturday. Actually, no, we are staying until Sunday evening, so both days, please.
Speaker A: Fine. Standard bikes are eighteen pounds a day. Electric ones are thirty-five.
Speaker B: We'll take standard. Oh, wait, my friend has a bad knee. Could we have one of each?
Speaker A: Of course. One standard and one electric. What time would you like to collect them?
Speaker B: Is nine o'clock all right?
Speaker A: We don't open until half past nine at weekends, I'm afraid.
Speaker B: Half past nine, then.
Speaker A: And can I take a name?
Speaker B: It's Helen Marsh. No, sorry, put it under my friend's name, she's paying. That's Dana Okoro. O, K, O, R, O.
Speaker A: Thank you. You will need to leave a deposit. It used to be fifty pounds, but it has gone up to sixty this year.
Speaker B: That's fine. Do you supply helmets?
Speaker A: Helmets and locks are included. We sell maps for two pounds, but there is a free one on our website.
Speaker B: I'll just download that. Where exactly are you?
Speaker A: We were next to the station until March, but we have moved to the old market hall on Bridge Street.`,
        questions: [
          {
            id: "w2d5-g1-q1",
            type: "multiple-choice",
            prompt: "For which days does the customer hire the bikes?",
            options: ["Saturday only", "Sunday only", "Saturday and Sunday", "Friday to Sunday"],
            answer: ["Saturday and Sunday"],
            explanation:
              "'Just Saturday. Actually, no, we are staying until Sunday evening, so both days, please.' 'Actually, no' signals a self-correction.",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-g1-q2",
            type: "multiple-choice",
            prompt: "Which bikes does the customer finally order?",
            options: ["Two standard bikes", "Two electric bikes", "One standard and one electric bike", "One electric bike only"],
            answer: ["One standard and one electric bike"],
            explanation:
              "'We'll take standard. Oh, wait ... Could we have one of each?' The assistant confirms: 'One standard and one electric.'",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-g1-q3",
            type: "form-completion",
            prompt: "Collection time: ______",
            answer: ["9.30", "9:30", "half past nine", "nine thirty"],
            maxWords: 3,
            allowNumber: true,
            explanation:
              "The customer proposes nine o'clock, but 'We don't open until half past nine at weekends', and the customer agrees: 'Half past nine, then.'",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-g1-q4",
            type: "form-completion",
            prompt: "Booking surname: ______",
            answer: ["Okoro"],
            maxWords: 3,
            allowNumber: true,
            explanation:
              "'It's Helen Marsh. No, sorry, put it under my friend's name ... Dana Okoro. O, K, O, R, O.' Marsh is corrected; the spelt name is the answer.",
            tag: "listening.spelling",
          },
          {
            id: "w2d5-g1-q5",
            type: "form-completion",
            prompt: "Deposit: £______",
            answer: ["60", "sixty"],
            maxWords: 3,
            allowNumber: true,
            explanation: "'It used to be fifty pounds, but it has gone up to sixty this year.' 'Used to be' marks fifty as out of date.",
            tag: "listening.numbers",
          },
          {
            id: "w2d5-g1-q6",
            type: "multiple-choice",
            prompt: "Where is the shop now?",
            options: [
              "Next to the station",
              "In the old market hall on Bridge Street",
              "Opposite the castle",
              "Beside the bridge at the station",
            ],
            answer: ["In the old market hall on Bridge Street"],
            explanation:
              "'We were next to the station until March, but we have moved to the old market hall on Bridge Street.' The past tense and 'until March' mark the station as the former location.",
            tag: "listening.distractors",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d5-i1",
        title: "Part 3 style: planning a presentation",
        instructions:
          "Take 45 seconds to read the questions. Play the recording once only. For typed answers write NO MORE THAN THREE WORDS AND/OR A NUMBER.",
        passageIsAudioScript: true,
        passage: `Speaker A: So, Tom, we need to finalise the presentation on plastic waste. Have you thought about the title?
Speaker B: I had Oceans of Plastic, Maya, but the tutor said our focus is rivers, so what about Rivers of Plastic?
Speaker A: Better. How long do we have? I thought it was fifteen minutes.
Speaker B: That was last term. This time it's ten minutes, plus five for questions.
Speaker A: Right. So who is doing the introduction?
Speaker B: I was going to, but you are better at explaining the background. I'll do the data section instead.
Speaker A: OK, I'll open. For the data, are we using the national survey?
Speaker B: I looked at it, but it's from two thousand and twelve, so it's out of date. The city council's report is more recent, and it covers our river.
Speaker A: Good. And what did it show was the main source? I assumed bottles.
Speaker B: So did I. Bottles came second. Food packaging was the largest category, and fishing line was a long way behind.
Speaker A: Interesting. Should we show the results in a table?
Speaker B: A table is hard to read on a screen. I'd rather use a bar chart. A pie chart won't work, because the categories overlap.
Speaker A: Agreed. Now, the tutor wants a recommendation at the end. I'd suggest a deposit scheme for bottles.
Speaker B: But bottles aren't the main problem. Shouldn't we recommend something about packaging, like a charge on takeaway containers?
Speaker A: True. Let's go with the charge. When shall we practise? Wednesday?
Speaker B: I've got a lab on Wednesday. Thursday morning?
Speaker A: I can't do mornings. Thursday afternoon, at two, in the library?
Speaker B: Thursday afternoon is fine, but the library is too quiet for rehearsing. Let's book a seminar room.
Speaker A: Fine, I'll book it.`,
        questions: [
          {
            id: "w2d5-i1-q1",
            type: "note-completion",
            prompt: "Final title of the presentation: ______",
            answer: ["Rivers of Plastic"],
            maxWords: 3,
            allowNumber: true,
            explanation:
              "Tom 'had Oceans of Plastic', but 'the tutor said our focus is rivers, so what about Rivers of Plastic?' Maya agrees: 'Better.'",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q2",
            type: "multiple-choice",
            prompt: "How long is the presentation itself, not counting questions?",
            options: ["5 minutes", "10 minutes", "15 minutes", "20 minutes"],
            answer: ["10 minutes"],
            explanation:
              "Maya thought fifteen, but 'That was last term. This time it's ten minutes, plus five for questions.' Five is the question time and fifteen the old rule.",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q3",
            type: "multiple-choice",
            prompt: "Who will give the introduction?",
            options: ["Tom", "Maya", "The tutor", "Tom and Maya together"],
            answer: ["Maya"],
            explanation:
              "Tom says 'I was going to, but you are better at explaining the background', and Maya replies 'OK, I'll open'. 'Was going to' signals a changed plan.",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q4",
            type: "multiple-choice",
            prompt: "Which source of data will they use?",
            options: ["The national survey", "The city council's report", "A university study", "Their own survey of the river"],
            answer: ["The city council's report"],
            explanation:
              "The national survey is 'out of date'; 'The city council's report is more recent, and it covers our river.' Maya accepts: 'Good.'",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q5",
            type: "short-answer",
            prompt: "In which year was the national survey carried out?",
            answer: ["2012"],
            maxWords: 3,
            allowNumber: true,
            explanation: "'It's from two thousand and twelve, so it's out of date.'",
            tag: "listening.numbers",
          },
          {
            id: "w2d5-i1-q6",
            type: "note-completion",
            prompt: "Largest category of plastic waste: ______",
            answer: ["food packaging", "packaging"],
            maxWords: 3,
            allowNumber: true,
            explanation:
              "Both students assumed bottles, but 'Bottles came second. Food packaging was the largest category, and fishing line was a long way behind.'",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q7",
            type: "multiple-choice",
            prompt: "How will they display the results?",
            options: ["In a table", "In a bar chart", "In a pie chart", "In a line graph"],
            answer: ["In a bar chart"],
            explanation:
              "A table is 'hard to read on a screen' and a pie chart 'won't work'; 'I'd rather use a bar chart', and Maya says 'Agreed'.",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q8",
            type: "multiple-choice",
            prompt: "What will they recommend?",
            options: [
              "A deposit scheme for bottles",
              "A charge on takeaway containers",
              "A ban on fishing line",
              "More litter bins beside the river",
            ],
            answer: ["A charge on takeaway containers"],
            explanation:
              "Maya suggests a deposit scheme, Tom objects that 'bottles aren't the main problem' and proposes 'a charge on takeaway containers'; Maya confirms: 'Let's go with the charge.'",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q9",
            type: "multiple-choice",
            prompt: "When will they practise?",
            options: ["Wednesday afternoon", "Thursday morning", "Thursday afternoon", "Friday afternoon"],
            answer: ["Thursday afternoon"],
            explanation:
              "Wednesday is ruled out by Tom's lab and Thursday morning by Maya ('I can't do mornings'). 'Thursday afternoon is fine' confirms the answer.",
            tag: "listening.distractors",
          },
          {
            id: "w2d5-i1-q10",
            type: "note-completion",
            prompt: "Place for the practice session: a ______",
            answer: ["seminar room"],
            maxWords: 3,
            allowNumber: true,
            explanation:
              "Maya proposes the library, but 'the library is too quiet for rehearsing. Let's book a seminar room', and she agrees: 'Fine, I'll book it.'",
            tag: "listening.distractors",
          },
        ],
      },
    ],
    errorReview: [
      "Writing the first figure, name or day that is mentioned and then ceasing to listen for that question.",
      "Missing correction signals such as 'actually', 'no, sorry', 'used to' and 'I was going to'.",
      "Choosing a multiple-choice option because its words were heard, although the speakers rejected it.",
      "Not noticing who makes the final decision when one speaker proposes and the other refuses.",
      "Answering what a speaker expected ('I assumed bottles') instead of what was found.",
      "Failing to read the question stem closely enough to know whether it asks for the first idea or the final decision.",
    ],
    completionCriteria: [
      "Score at least 80% (8 out of 10) on the independent set after one hearing.",
      "On a second hearing with the script visible, mark every correction signal and every confirmation word.",
      "For each wrong answer, name the distractor pattern from the table that caused it.",
    ],
    tags: ["listening.distractors", "listening.numbers", "listening.spelling"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w2d6",
    week: 2,
    day: 6,
    title: "Spelling, numbers and word limits in completion tasks",
    skill: "listening",
    minutes: 100,
    objective:
      "Record completion answers in Listening and Reading with correct spelling, correct number forms and strict respect for the word limit.",
    concept: [
      { type: "h", text: "Marks lost after the answer was found" },
      {
        type: "p",
        text: "Completion answers are marked as right or wrong, with no half marks. An answer that is misspelt, that breaks the word limit or that turns a plural into a singular scores nothing, however well you understood. At a target of 8.5 you can afford about three errors in forty questions, so none of them should be mechanical. Today's lesson is a set of rules and a checking routine.",
      },
      { type: "h", text: "Reading the word limit" },
      {
        type: "table",
        headers: ["Instruction", "Accepted", "Not accepted"],
        rows: [
          ["ONE WORD ONLY", "quarry", "a quarry; gravel quarry"],
          ["ONE WORD AND/OR A NUMBER", "17; March; 17 March", "the 17 March meeting"],
          ["NO MORE THAN TWO WORDS", "foil packets; packets", "sealed foil packets"],
          ["NO MORE THAN TWO WORDS AND/OR A NUMBER", "340 street lamps; living trees", "about 340 street lamps"],
        ],
      },
      {
        type: "list",
        items: [
          "Articles and prepositions count as words. If 'a' or 'the' would take you over the limit, leave it out.",
          "A number written in figures counts as a number, not a word. A hyphenated word such as 'part-time' counts as one word.",
          "Do not repeat words, units or symbols that are already printed beside the gap.",
          "In Reading, the words must come from the passage and must not be changed in form. In Listening, write the words you hear.",
          "The completed sentence must be grammatical. Use this to check singular and plural endings.",
        ],
      },
      { type: "h", text: "Spelling" },
      {
        type: "p",
        text: "Both British and American spellings are accepted, and capital letters are not required, so writing every answer in capitals is allowed and avoids doubts about handwriting. Names of people and places that are not common words are normally spelt out in the recording. Be ready for 'double R', and for letters that are easily confused when heard: A, E and I; G and J; M and N; B, P and V. Common words such as days, months and everyday nouns are not spelt out, and you are expected to know them.",
      },
      { type: "h", text: "Numbers" },
      {
        type: "list",
        items: [
          "Thirteen to nineteen are stressed on the final syllable; thirty to ninety are stressed on the first. 'Fifteen' and 'fifty' are confused more often than any other pair, and speakers frequently clarify them.",
          "'Oh' means zero in telephone and reference numbers; 'double seven' means 77.",
          "Write numbers as figures. It is quicker, it cannot be misspelt, and it never counts against the word limit.",
          "Times: 'quarter to nine' is 8.45; 'half past six' is 6.30. Dates: '4 July' and 'July 4' are equally acceptable.",
          "Codes and postcodes mix letters and figures; write them in the order you hear them.",
        ],
      },
      {
        type: "tip",
        text: "Checking routine for every completion answer: (1) count the words against the limit; (2) read the completed sentence for grammar and plural endings; (3) check the spelling letter by letter; (4) check that you have not repeated a printed word or unit.",
      },
      {
        type: "example",
        text: "Gap: 'Fee: £______'. Heard: 'four hundred and fifteen pounds ... Four hundred and fifty? ... No, four one five. Fifteen.' Answer: 415. Writing '£415 pounds' repeats the printed symbol and adds an unnecessary word.",
      },
    ],
    workedExamples: [
      {
        title: "Trimming an answer to the limit",
        body: "Instruction: NO MORE THAN TWO WORDS.\nPassage: 'Before storage, seeds are sealed in airtight foil packets.'\nSentence: 'The dried seeds are kept in ______.'",
        explanation:
          "'Airtight foil packets' is three words and would be marked wrong. The essential noun phrase is 'foil packets'; the adjective 'airtight' can be dropped without changing the meaning the sentence needs. Never solve the problem by writing all three words and hoping: the limit is absolute.",
      },
      {
        title: "Fifteen or fifty?",
        body: "Speaker A: The fee is four hundred and fifteen pounds.\nSpeaker B: Four hundred and fifty?\nSpeaker A: No, four one five. Fifteen.",
        explanation:
          "The second speaker's question is a deliberate distractor, and the first speaker's reply removes the doubt by giving the digits separately. When a number is repeated digit by digit, that version is the one to trust. The answer is 415.",
      },
      {
        title: "A spelt name with a doubled letter",
        body: "Speaker: 'The address is seventeen Quarry Road. Quarry is Q, U, A, double R, Y.'\nForm: 'Address: 17 ______ Road'",
        explanation:
          "Write the letters as they are given: Q, U, A, R, R, Y. 'Double R' means two Rs, giving 'Quarry'. The number 17 and the word 'Road' are already printed, so the answer is the single word 'Quarry'.",
      },
    ],
    guided: [
      {
        id: "w2d6-g1",
        title: "Reading completions: keeping seeds alive",
        instructions:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. Apply the four-step checking routine to every answer. Question 6 is multiple choice.",
        passage: `Seed banks store the seeds of crops and wild plants so that varieties are not lost when farming changes or disaster strikes. Before storage, seeds are dried until their moisture content falls to about five per cent, sealed in foil packets and placed in rooms kept at minus eighteen degrees Celsius. Under these conditions the seeds of many cereals remain alive for centuries, although those of some tropical fruits cannot survive drying at all and must be preserved as living trees in field collections.

Stored seed does not last for ever. Every few years a sample from each packet is placed on damp paper to see what proportion will sprout, a procedure known as a germination test. When the figure drops below eighty-five per cent, the remaining seeds are sown, and a fresh generation is harvested to replace them.

The largest collections are held by national governments, but farmers themselves maintain thousands of small community banks. These lend seed at planting time and are repaid after harvest, usually with an extra quantity added as interest. Because the seed is grown every season rather than frozen, local varieties continue to adapt to changing weather, which gives community banks an advantage that frozen collections lack.`,
        questions: [
          {
            id: "w2d6-g1-q1",
            type: "sentence-completion",
            prompt: "Seeds are dried until their moisture content is roughly ______ per cent.",
            answer: ["five", "5"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'Dried until their moisture content falls to about five per cent.' 'Per cent' is printed after the gap and must not be repeated. Eighty-five per cent belongs to the germination test.",
            tag: "reading.completion",
          },
          {
            id: "w2d6-g1-q2",
            type: "sentence-completion",
            prompt: "After drying, the seeds are sealed in ______.",
            answer: ["foil packets"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Sealed in foil packets'. Two words, copied exactly, with the plural ending.",
            tag: "listening.word-limit",
          },
          {
            id: "w2d6-g1-q3",
            type: "sentence-completion",
            prompt: "Some tropical fruit species have to be kept as ______ in field collections.",
            answer: ["living trees"],
            maxWords: 2,
            allowNumber: true,
            explanation: "They 'must be preserved as living trees in field collections'. 'Kept' paraphrases 'preserved'.",
            tag: "reading.completion",
          },
          {
            id: "w2d6-g1-q4",
            type: "sentence-completion",
            prompt: "The check on what proportion of seeds will sprout is called a ______.",
            answer: ["germination test"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'A procedure known as a germination test.' The article 'a' is already printed before the gap, so writing 'a germination test' would repeat it and exceed two words.",
            tag: "listening.word-limit",
          },
          {
            id: "w2d6-g1-q5",
            type: "sentence-completion",
            prompt: "Community banks are usually repaid with an additional amount of seed as ______.",
            answer: ["interest"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Repaid after harvest, usually with an extra quantity added as interest.' 'Additional amount' = 'extra quantity'.",
            tag: "reading.completion",
          },
          {
            id: "w2d6-g1-q6",
            type: "multiple-choice",
            prompt:
              "The instruction is NO MORE THAN TWO WORDS from the passage. Sentence: 'The biggest collections belong to ______.' Which answer would be marked correct?",
            options: ["the national governments", "national governments", "governments of nations", "by national governments"],
            answer: ["national governments"],
            explanation:
              "'The largest collections are held by national governments.' Only 'national governments' is within two words, taken from the passage and grammatical after 'belong to'. The first and last options have three words; the third changes the passage's words.",
            tag: "listening.word-limit",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d6-i1",
        title: "Part 1 style: registering for a summer course",
        instructions:
          "Read the form for 45 seconds. Play the recording once. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer. Afterwards, apply the checking routine before you mark.",
        passageIsAudioScript: true,
        passage: `Speaker A: Good morning, Lakeside Language School, admissions office.
Speaker B: Hello. I'd like to register for the summer academic writing course.
Speaker A: Of course. Can I take your full name?
Speaker B: It's Tomasz Wysocki. Tomasz is T, O, M, A, S, Z, and the surname is W, Y, S, O, C, K, I.
Speaker A: Thank you. And your year of birth?
Speaker B: Nineteen ninety-eight.
Speaker A: Which course dates would you like? We have one starting on the sixth of June and another on the fourth of July.
Speaker B: The July one, please.
Speaker A: That runs for three weeks. The fee is four hundred and fifteen pounds, and that includes the course book.
Speaker B: Four hundred and fifty?
Speaker A: No, four one five. Fifteen.
Speaker B: Right. Is accommodation available?
Speaker A: Yes, in Fenwick Hall. That's F, E, N, W, I, C, K. A single room is ninety pounds a week.
Speaker B: I'll take that. What's the address, so I can tell my family?
Speaker A: It's seventeen Quarry Road. Quarry is Q, U, A, double R, Y. And the postcode is L, K, four, seven, B, D.
Speaker B: Thank you. What do I need to bring on the first day?
Speaker A: Your passport, and two photographs for your student card.
Speaker B: And what time should I arrive?
Speaker A: Registration opens at eight fifteen, and classes begin at nine. You will have a short placement test first, which takes forty minutes.
Speaker B: Great. Thank you for your help.`,
        questions: [
          {
            id: "w2d6-i1-q1",
            type: "form-completion",
            prompt: "Surname: ______",
            answer: ["Wysocki"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Spelt out as 'W, Y, S, O, C, K, I'. Tomasz is the first name, which the form does not ask for.",
            tag: "listening.spelling",
          },
          {
            id: "w2d6-i1-q2",
            type: "form-completion",
            prompt: "Year of birth: ______",
            answer: ["1998"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Nineteen ninety-eight.' Write the year in figures.",
            tag: "listening.numbers",
          },
          {
            id: "w2d6-i1-q3",
            type: "form-completion",
            prompt: "Course start date: ______",
            answer: ["4 July", "July 4", "4th July", "July 4th"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "Two dates are offered, 'the sixth of June and ... the fourth of July', and the caller chooses 'The July one'. The June date is a distractor.",
            tag: "listening.numbers",
          },
          {
            id: "w2d6-i1-q4",
            type: "form-completion",
            prompt: "Course fee: £______",
            answer: ["415"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'Four hundred and fifteen pounds ... Four hundred and fifty? No, four one five. Fifteen.' The clarification digit by digit settles it.",
            tag: "listening.numbers",
          },
          {
            id: "w2d6-i1-q5",
            type: "form-completion",
            prompt: "Accommodation: ______ Hall",
            answer: ["Fenwick"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'In Fenwick Hall. That's F, E, N, W, I, C, K.' 'Hall' is already printed.",
            tag: "listening.spelling",
          },
          {
            id: "w2d6-i1-q6",
            type: "form-completion",
            prompt: "Cost of a single room: £______ a week",
            answer: ["90", "ninety"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'A single room is ninety pounds a week.' Ninety is stressed on the first syllable; 'nineteen' would be stressed on the last.",
            tag: "listening.numbers",
          },
          {
            id: "w2d6-i1-q7",
            type: "form-completion",
            prompt: "Address: 17 ______ Road",
            answer: ["Quarry"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Quarry is Q, U, A, double R, Y.' 'Double R' means two Rs.",
            tag: "listening.spelling",
          },
          {
            id: "w2d6-i1-q8",
            type: "form-completion",
            prompt: "Postcode: ______",
            answer: ["LK4 7BD", "LK47BD"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'The postcode is L, K, four, seven, B, D.' Write the letters and figures in the order heard.",
            tag: "listening.spelling",
          },
          {
            id: "w2d6-i1-q9",
            type: "form-completion",
            prompt: "Bring on first day: passport and two ______",
            answer: ["photographs", "photos"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Your passport, and two photographs for your student card.' After 'two' the noun must be plural.",
            tag: "listening.word-limit",
          },
          {
            id: "w2d6-i1-q10",
            type: "form-completion",
            prompt: "Length of placement test: ______ minutes",
            answer: ["40", "forty"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'A short placement test first, which takes forty minutes.' Eight fifteen and nine are clock times, not durations. Note the spelling 'forty', without a 'u'.",
            tag: "listening.numbers",
          },
        ],
      },
    ],
    errorReview: [
      "Writing three words where two are allowed, usually by including an article or an adjective.",
      "Repeating a unit, symbol or word printed beside the gap ('£415 pounds', 'Quarry Road Road').",
      "Confusing -teen and -ty numbers and ignoring the speaker's clarification.",
      "Writing a single letter where the speaker said 'double'.",
      "Dropping the plural -s after a number or 'two'.",
      "Misspelling common words that are never spelt out, such as 'forty', 'February' and 'Wednesday'.",
    ],
    completionCriteria: [
      "Score 6 out of 6 on the guided Reading completions.",
      "Score at least 9 out of 10 on the independent form after one hearing.",
      "Apply the four-step checking routine to every answer and record how many errors it caught before marking.",
    ],
    tags: ["listening.spelling", "listening.numbers", "listening.word-limit", "reading.completion"],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w2d7",
    week: 2,
    day: 7,
    title: "Weekly mock and review",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Sit the second weekly mock while applying this week's accuracy techniques, then measure by question type and error cause how your results have changed since Week 1.",
    concept: [
      { type: "h", text: "The purpose of this mock" },
      {
        type: "p",
        text: "Last week's mock told you where you stood. This one tests something narrower: whether the techniques of Week 2 hold under time pressure. Techniques that work in a quiet lesson are often abandoned in a test, when the clock makes old habits feel safer. Before you begin, write down three process goals. A process goal describes what you will do, not the score you hope for.",
      },
      {
        type: "list",
        items: [
          "Reading: skim each passage for two to three minutes and write a paragraph map before answering.",
          "Reading: for every FALSE, underline the contradicting words; for every NOT GIVEN, note what is missing.",
          "Listening: predict the type of answer for each gap in the preparation time, and hold every answer open until it is confirmed.",
          "Both: run the four-step check (word limit, grammar, spelling, repeated words) on every completion answer.",
        ],
      },
      { type: "h", text: "Conditions" },
      {
        type: "p",
        text: "Use the same conditions as last week: Listening, Reading and Writing in one sitting, recordings played once, 60 minutes for Reading including the recording of answers, no reference tools, and no blank answers. Keep the rough notes you make during the test, because the paragraph maps and underlinings are evidence of whether you kept to your process goals.",
      },
      { type: "h", text: "Review in four steps" },
      {
        type: "list",
        items: [
          "Mark the papers, then attempt each wrong question again without a time limit before reading the answers.",
          "Give each error one of the six causes: location, question misread, language gap, trap, mechanical, time.",
          "Calculate accuracy for each question type you met: correct answers divided by questions attempted.",
          "Compare both sets of figures with last week's review.",
        ],
      },
      {
        type: "table",
        headers: ["What changed since Week 1", "What it means", "Next step"],
        rows: [
          ["Mechanical errors fell", "The checking routine is working", "Keep it; it must become automatic"],
          ["Trap errors fell but time errors rose", "You are more careful but slower", "Normal at this stage; speed work comes after accuracy"],
          ["TFNG accuracy unchanged", "FALSE and NOT GIVEN are still confused", "Repeat Day 4 and write the evidence for every answer"],
          ["Language-gap errors dominate", "Paraphrases are not being recognised", "Extend your list of paraphrase pairs; review by retrieval"],
          ["Errors spread evenly", "No single cause dominates", "Target the weakest question type by accuracy instead"],
        ],
      },
      {
        type: "tip",
        text: "Judge this mock first by whether you kept your process goals, and only second by the score. Scores in single tests go up and down for reasons that have nothing to do with your ability, such as the topic of a passage. Habits kept under pressure are what carry over to the next test.",
      },
      {
        type: "example",
        text: "Review line: 'Week 1: 14 errors (mechanical 6, trap 4, language 2, time 1, location 1). Week 2: 10 errors (mechanical 1, trap 3, language 3, time 3). TFNG 5/8 then 7/9. Process goals: paragraph maps yes; hold-open in Listening forgotten in Part 3. Actions: hold-open drill; add 15 paraphrase pairs.'",
      },
    ],
    workedExamples: [
      {
        title: "Checking a process goal against the evidence",
        body: "A candidate's goal was 'paragraph map for every passage'. Her notes show a map for Passages 1 and 2 and nothing for Passage 3, where she scored 8 out of 14 after 11 out of 13 on each of the first two.",
        explanation:
          "The goal was dropped exactly where time pressure was greatest, and accuracy fell with it. The conclusion is not that Passage 3 was too hard, but that the technique has to be protected by pacing: a strict 20 minutes for each of the first two passages leaves time to map the third.",
      },
      {
        title: "Reading a type-by-type comparison",
        body: "Week 1: matching headings 3/6, TFNG 5/8, completion 9/12. Week 2: matching headings 6/7, TFNG 5/9, completion 12/13.",
        explanation:
          "Headings rose from 50% to about 86% and completion from 75% to about 92%, so the techniques of Days 3 and 6 are working. TFNG fell slightly, from about 63% to about 56%. The priority is clear: return to the three tests for TRUE, FALSE and NOT GIVEN, and write the evidence for each answer until the habit is fixed.",
      },
      {
        title: "A slower but more accurate paper",
        body: "In Week 1 a candidate finished Reading with four minutes to spare and scored 30. In Week 2 he did not reach the last three questions, guessed them, and scored 33.",
        explanation:
          "Accuracy on attempted questions has clearly improved, and the cost is speed. This is the expected pattern in an accuracy phase and not a reason to return to old habits. The time errors will be addressed by pacing practice; the gains in accuracy would be lost if he went back to rushing.",
      },
    ],
    guided: [
      {
        id: "w2d7-g1",
        title: "Diagnose the Week 2 error",
        instructions: "Each item describes a mark lost in a mock. Choose the most likely cause.",
        questions: [
          {
            id: "w2d7-g1-q1",
            type: "multiple-choice",
            prompt:
              "The passage mentioned a museum and its visitors but did not say whether numbers had risen. The statement said they had risen. You answered FALSE.",
            options: CAUSES,
            answer: ["Trap"],
            explanation:
              "You found the right place and understood the words, but chose FALSE where nothing contradicted the statement. Confusing FALSE with NOT GIVEN is a trap error.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w2d7-g1-q2",
            type: "multiple-choice",
            prompt: "The instruction said NO MORE THAN TWO WORDS. You wrote 'the germination test'.",
            options: CAUSES,
            answer: ["Mechanical"],
            explanation: "You identified the correct answer and lost the mark by exceeding the word limit with an article.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w2d7-g1-q3",
            type: "multiple-choice",
            prompt:
              "The question asked for the heading of Paragraph D. You could not see how 'not shared evenly' related to any heading, because you did not link it with 'unequal distribution'.",
            options: CAUSES,
            answer: ["Language gap"],
            explanation: "The obstacle was an unrecognised paraphrase, which is a vocabulary problem, not a problem of technique.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w2d7-g1-q4",
            type: "multiple-choice",
            prompt:
              "A question asked which year a canal closed. The paragraph contained 1851, 1870 and 1932, and you wrote 1851 because it came first.",
            options: CAUSES,
            answer: ["Trap"],
            explanation:
              "You were in the right paragraph and took the first figure without reading the sentence it belonged to. Several similar items placed together are a designed distractor.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w2d7-g1-q5",
            type: "multiple-choice",
            prompt:
              "The question asked 'What did the students decide to recommend?' You answered with the first suggestion one student made, because you thought the question asked what was suggested first.",
            options: CAUSES,
            answer: ["Question misread"],
            explanation:
              "The question asked for the decision, and you answered a different question. Reading the stem closely in the preparation time prevents this.",
            tag: "strategy.error-analysis",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w2d7-i1",
        title: "Accuracy check: the psychology of queues",
        instructions:
          "Do this set after marking your mock, as a final check of the week's techniques. Allow 12 minutes. Questions 1 to 4: TRUE, FALSE or NOT GIVEN. Questions 5 and 6: write NO MORE THAN TWO WORDS from the passage. Question 7: choose the heading for paragraph D. Question 8: choose the correct option. Then complete the written review.",
        passage: `A. Nobody enjoys waiting in line, yet research on queues shows that the length of the wait is only one of several factors that determine how unpleasant it feels. Managers who understand the others can improve customer satisfaction without serving anyone faster.

B. The first is occupation. Time spent doing nothing seems longer than time spent doing something, which is why lifts in tall buildings are often surrounded by mirrors: people who can check their appearance complain less about delays. One airport is said to have reduced complaints about baggage delays not by speeding up the luggage but by moving the arrival gates further from the carousel, so that passengers spent the time walking instead of standing.

C. Uncertainty is the second factor. A wait of unknown length is more stressful than a known one, even if the known one is longer. Displays that count down the minutes until the next train do nothing to make the train arrive sooner, but passengers who can see them judge their wait to be shorter than passengers at stations without displays.

D. Fairness matters at least as much. People will tolerate a long queue if they believe that everyone is served in order, but they become angry when a later arrival is served first. This explains why many customers prefer a single line feeding several counters to separate lines for each counter. With separate lines, the average wait is the same, but there is always a neighbouring queue that appears to be moving faster.

E. Finally, the end of the experience colours the memory of the whole. A queue that speeds up towards the end is remembered more favourably than one of the same total length that slows down. For this reason some theme parks deliberately overstate the expected wait on their signs, so that visitors reach the ride sooner than they were told and leave with the impression of good service.`,
        questions: [
          {
            id: "w2d7-i1-q1",
            type: "true-false-not-given",
            prompt: "Customers can be made more satisfied with a queue even if the waiting time stays the same.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph A: managers 'can improve customer satisfaction without serving anyone faster'. 'Without serving anyone faster' = the waiting time stays the same.",
            tag: "reading.tfng",
          },
          {
            id: "w2d7-i1-q2",
            type: "true-false-not-given",
            prompt: "The airport dealt with complaints by delivering luggage more quickly.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph B: it reduced complaints 'not by speeding up the luggage but by moving the arrival gates further from the carousel'. The statement is directly contradicted.",
            tag: "reading.tfng",
          },
          {
            id: "w2d7-i1-q3",
            type: "true-false-not-given",
            prompt: "Countdown displays reduce the time that passengers actually wait for a train.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph C: displays 'do nothing to make the train arrive sooner'. They change how long the wait is judged to be, not its real length.",
            tag: "reading.tfng",
          },
          {
            id: "w2d7-i1-q4",
            type: "true-false-not-given",
            prompt: "A single-line system is cheaper for a business to run than separate lines.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "Paragraph D compares the two systems for fairness and average wait ('the average wait is the same') but says nothing about what either costs to operate.",
            tag: "reading.tfng",
          },
          {
            id: "w2d7-i1-q5",
            type: "sentence-completion",
            prompt: "The second factor that affects how a wait feels is ______.",
            answer: ["uncertainty"],
            maxWords: 2,
            explanation: "Paragraph C: 'Uncertainty is the second factor.' One word is enough; nothing needs to be added.",
            tag: "reading.completion",
          },
          {
            id: "w2d7-i1-q6",
            type: "sentence-completion",
            prompt: "Where there are separate lines, a ______ always seems to be moving more quickly.",
            answer: ["neighbouring queue"],
            maxWords: 2,
            explanation:
              "Paragraph D: 'there is always a neighbouring queue that appears to be moving faster'. The article 'a' is printed, so the answer is exactly two words.",
            tag: "reading.completion",
          },
          {
            id: "w2d7-i1-q7",
            type: "matching-headings",
            prompt: "Paragraph D",
            options: QUEUE_HEADINGS,
            answer: ["i. The importance of being treated equally"],
            explanation:
              "'Fairness matters at least as much': people accept a queue if 'everyone is served in order'. 'Fairness' = 'being treated equally'. Heading ii fits paragraph B and heading iv fits paragraph E.",
            tag: "reading.matching-headings",
          },
          {
            id: "w2d7-i1-q8",
            type: "multiple-choice",
            prompt: "Why do some theme parks overstate waiting times on their signs?",
            options: [
              "To discourage visitors from joining the longest queues",
              "So that visitors are pleasantly surprised when the wait is shorter than expected",
              "Because waiting times are impossible to calculate accurately",
              "To persuade visitors to buy tickets that let them skip the queue",
            ],
            answer: ["So that visitors are pleasantly surprised when the wait is shorter than expected"],
            explanation:
              "Paragraph E: 'so that visitors reach the ride sooner than they were told and leave with the impression of good service'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w2d7-i1-t1",
            type: "open-writing",
            prompt:
              "Write your Week 2 review (100 to 140 words): raw Listening and Reading scores for both mocks, errors by cause for both weeks, accuracy for each question type this week, whether you kept each process goal, and two actions for Week 3.",
            guidance: [
              "Use the same six cause categories as last week so that the figures can be compared.",
              "State each process goal and answer yes, partly or no, with evidence from your rough notes.",
              "Identify the question type with the lowest accuracy and the cause category with the most errors; they may point to different actions.",
              "Add one line on Writing: did the error types from your Week 1 essay reappear in this mock's essay?",
            ],
            minWords: 100,
            tag: "strategy.error-analysis",
          },
        ],
      },
    ],
    errorReview: [
      "Abandoning the paragraph map or the checking routine when time becomes short.",
      "Judging the week only by the total score and ignoring changes in error causes.",
      "Changing mock conditions between weeks, so that the two results cannot be compared.",
      "Reading the answer explanations before attempting the wrong questions a second time.",
      "Returning to fast, careless reading because the more accurate method felt slow.",
      "Writing review actions that are too general to act on.",
    ],
    completionCriteria: [
      "Complete the mock in one sitting under the same conditions as Week 1.",
      "Score at least 80% (7 out of 8) on the accuracy-check set.",
      "Produce a table of errors by cause and accuracy by question type for both weeks.",
      "Write a review that reports on each process goal and names two specific actions for Week 3.",
    ],
    tags: [
      "strategy.error-analysis",
      "strategy.mock-conditions",
      "reading.tfng",
      "reading.completion",
      "reading.matching-headings",
    ],
  },
];
