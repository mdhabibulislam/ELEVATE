import type { Lesson } from "../../types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

export const week1: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w1d1",
    week: 1,
    day: 1,
    title: "Test format, band descriptors and how the diagnostic works",
    skill: "strategy",
    minutes: 90,
    objective:
      "Describe the format, timing and scoring of all four IELTS Academic modules and explain how this week's diagnostic will set your personal priorities.",
    concept: [
      { type: "h", text: "What you are preparing for" },
      {
        type: "p",
        text: "IELTS Academic reports a band from 0 to 9 for each of four modules and an overall band. Moving from 6.5 to the high sevens and eights is rarely about learning new 'tricks'. It is about removing avoidable errors and meeting the published criteria consistently, which starts with knowing exactly what each module asks of you.",
      },
      {
        type: "table",
        headers: ["Module", "Format", "Time", "Facts that affect your strategy"],
        rows: [
          [
            "Listening",
            "4 parts, 40 questions",
            "About 30 minutes",
            "The recording is played once only. On paper you then get 10 minutes to transfer answers; on computer you type as you listen and get a short checking period instead.",
          ],
          [
            "Academic Reading",
            "3 passages, 40 questions",
            "60 minutes",
            "There is no extra transfer time. Passages generally become more demanding, so the third needs a full share of the hour.",
          ],
          [
            "Writing",
            "Task 1 (at least 150 words) and Task 2 (at least 250 words)",
            "60 minutes",
            "Task 2 is weighted twice as heavily as Task 1. Plan roughly 20 minutes for Task 1 and 40 for Task 2.",
          ],
          [
            "Speaking",
            "3 parts, one-to-one interview",
            "11 to 14 minutes",
            "Part 1: familiar topics. Part 2: one minute to prepare, then a talk of one to two minutes. Part 3: a more abstract discussion.",
          ],
        ],
      },
      { type: "h", text: "How bands are calculated" },
      {
        type: "p",
        text: "Listening and Reading are marked objectively: one mark per question, no penalty for a wrong answer, and the raw score out of 40 is converted to a band. The conversion shifts slightly from one test version to another, but as a rough guide a band of 8 usually needs about 35 correct answers and 8.5 about 37. In other words, your Listening and Reading targets allow only three or four mistakes in the whole paper. A misspelt word or an answer that breaks the word limit costs exactly as much as not understanding the passage.",
      },
      {
        type: "p",
        text: "The overall band is the mean of the four module bands, rounded to the nearest half band. An average ending in .25 goes up to the next half band and one ending in .75 goes up to the next whole band. For example, 8.5 + 8.5 + 7.5 + 7.5 = 32, and 32 divided by 4 gives 8.0 overall.",
      },
      { type: "h", text: "The public criteria for Writing and Speaking" },
      {
        type: "table",
        headers: ["Writing (each worth 25%)", "Speaking (each worth 25%)"],
        rows: [
          ["Task Achievement (Task 1) / Task Response (Task 2)", "Fluency and Coherence"],
          ["Coherence and Cohesion", "Lexical Resource"],
          ["Lexical Resource", "Grammatical Range and Accuracy"],
          ["Grammatical Range and Accuracy", "Pronunciation"],
        ],
      },
      {
        type: "p",
        text: "Examiners award a band for each criterion separately. This matters because a weakness in one criterion cannot be hidden by strength in another: an essay with elegant vocabulary that answers only half the question is held back by Task Response. Broadly, the step from band 6 to band 7 and above requires a position that is clear and developed throughout, paragraphs that each carry one well-supported central idea, vocabulary used with awareness of collocation, and a majority of sentences that are free of error.",
      },
      { type: "h", text: "How this diagnostic week works" },
      {
        type: "list",
        items: [
          "Day 2 and Day 3 measure Reading and Listening accuracy by question type, not just by total score.",
          "Day 4 and Day 5 test ten grammar areas and three vocabulary areas; every question carries a tag so that later lessons can target your weakest tags.",
          "Day 6 records a baseline Task 2 essay and a full Speaking interview, which you assess against the four criteria.",
          "Day 7 is a timed mock followed by structured error analysis.",
        ],
      },
      {
        type: "tip",
        text: "A diagnostic is only useful if it is honest. Do not look anything up, do not pause recordings and do not guess silently: when you are unsure, answer anyway and make a note that you were unsure. A lucky guess hides a gap you need to find.",
      },
    ],
    workedExamples: [
      {
        title: "Working out an overall band",
        body: "A candidate receives Listening 7.5, Reading 7.0, Writing 6.0 and Speaking 6.5. What is the overall band?",
        explanation:
          "Add the four bands: 7.5 + 7.0 + 6.0 + 6.5 = 27. Divide by 4 to get 6.75. An average ending in .75 is rounded up to the next whole band, so the overall result is 7.0. Notice that half a band more in Writing would not have changed the overall band here, whereas half a band less in any module would have pulled it down to 6.5.",
      },
      {
        title: "Deciding which criterion a weakness belongs to",
        body: "Task 2 question: 'Some people think cities should ban private cars from their centres. To what extent do you agree or disagree?' A candidate writes 270 fluent, accurate words describing the history of the car and the types of pollution it causes, but never says whether a ban is a good idea.",
        explanation:
          "The language may be strong, but the essay does not answer the question that was asked: there is no position on the ban. That is a Task Response problem, and it limits the mark for that criterion however good the grammar and vocabulary are. The fix is not better English but better analysis of the question before writing.",
      },
      {
        title: "Turning a target band into a number of permitted errors",
        body: "Your Reading target is 8.5. In a practice test you score 33 out of 40, losing three marks to spelling and word-limit mistakes and four to questions you did not understand.",
        explanation:
          "A band of 8.5 typically needs about 37 correct, so you can afford roughly three errors. Three of your seven errors were mechanical: you knew the answer and still lost the mark. Eliminating those alone would move you from 33 to 36. This is why Week 2 of the programme concentrates on accuracy before speed.",
      },
    ],
    guided: [
      {
        id: "w1d1-g1",
        title: "Format check",
        instructions: "Choose the correct answer. Check each explanation before you move on.",
        questions: [
          {
            id: "w1d1-g1-q1",
            type: "multiple-choice",
            prompt: "How many questions are there in the Listening test?",
            options: ["30", "40", "50", "60"],
            answer: ["40"],
            explanation:
              "Listening has four parts of ten questions each, giving 40 questions. Reading also has 40, which is why both raw scores are out of 40.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-g1-q2",
            type: "multiple-choice",
            prompt: "How are the two Writing tasks weighted?",
            options: [
              "They are weighted equally",
              "Task 1 counts twice as much as Task 2",
              "Task 2 counts twice as much as Task 1",
              "Only Task 2 is marked",
            ],
            answer: ["Task 2 counts twice as much as Task 1"],
            explanation:
              "Task 2 carries double the weight of Task 1, which is why about 40 of the 60 minutes should go to it.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-g1-q3",
            type: "multiple-choice",
            prompt: "In the Academic Reading test, when do you record your final answers?",
            options: [
              "In an extra 10 minutes after the hour",
              "Within the 60 minutes, because no transfer time is added",
              "In an extra 5 minutes after the hour",
              "At any time before the Writing test ends",
            ],
            answer: ["Within the 60 minutes, because no transfer time is added"],
            explanation:
              "Extra transfer time exists only for paper-based Listening. In Reading, anything not recorded when the 60 minutes end is not marked.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-g1-q4",
            type: "multiple-choice",
            prompt: "Which of these is NOT one of the four Speaking criteria?",
            options: ["Pronunciation", "Fluency and Coherence", "Task Response", "Lexical Resource"],
            answer: ["Task Response"],
            explanation:
              "Task Response belongs to Writing Task 2. The Speaking criteria are Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation.",
            tag: "strategy.band-descriptors",
          },
          {
            id: "w1d1-g1-q5",
            type: "multiple-choice",
            prompt: "How long do you have to prepare your talk in Speaking Part 2?",
            options: ["30 seconds", "1 minute", "2 minutes", "There is no preparation time"],
            answer: ["1 minute"],
            explanation:
              "You are given a task card, paper and a pencil, and one minute to make notes before speaking for one to two minutes.",
            tag: "strategy.test-format",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d1-i1",
        title: "Format, scoring and criteria quiz",
        instructions:
          "Answer all ten questions without looking back at the lesson. For typed answers, write a number in figures or words.",
        questions: [
          {
            id: "w1d1-i1-q1",
            type: "multiple-choice",
            prompt: "A candidate scores Listening 6.5, Reading 6.5, Writing 5.5 and Speaking 6.0. What is the overall band?",
            options: ["5.5", "6.0", "6.5", "7.0"],
            answer: ["6.0"],
            explanation:
              "The total is 24.5 and the mean is 6.125. The nearest half band is 6.0; only an average of 6.25 or above would be rounded up to 6.5.",
            tag: "strategy.scoring",
          },
          {
            id: "w1d1-i1-q2",
            type: "multiple-choice",
            prompt: "A candidate scores Listening 8.0, Reading 7.5, Writing 6.5 and Speaking 7.0. What is the overall band?",
            options: ["7.0", "7.25", "7.5", "8.0"],
            answer: ["7.5"],
            explanation:
              "The total is 29 and the mean is 7.25. An average ending in .25 is rounded up to the next half band, giving 7.5.",
            tag: "strategy.scoring",
          },
          {
            id: "w1d1-i1-q3",
            type: "short-answer",
            prompt: "What is the minimum number of words for Writing Task 1?",
            answer: ["150", "one hundred and fifty", "150 words"],
            explanation: "Task 1 requires at least 150 words and Task 2 at least 250 words.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-i1-q4",
            type: "short-answer",
            prompt: "How many minutes are allowed for the Academic Reading test?",
            answer: ["60", "sixty", "60 minutes", "sixty minutes"],
            explanation: "Reading lasts 60 minutes for three passages and 40 questions, with no additional transfer time.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-i1-q5",
            type: "multiple-choice",
            prompt:
              "A Task 2 question asks for the causes of a problem AND possible solutions. A candidate writes accurately and fluently about the causes only. Which criterion is most directly limited?",
            options: ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"],
            answer: ["Task Response"],
            explanation:
              "Task Response measures whether all parts of the question are addressed. Ignoring the 'solutions' half leaves the task only partly answered, whatever the quality of the language.",
            tag: "strategy.band-descriptors",
          },
          {
            id: "w1d1-i1-q6",
            type: "multiple-choice",
            prompt: "How many times is each Listening recording played?",
            options: ["Once", "Twice", "Twice for Part 4 only", "As often as the candidate requests"],
            answer: ["Once"],
            explanation:
              "Every recording is heard once only, so prediction before listening and concentration during it cannot be replaced by a second hearing.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-i1-q7",
            type: "multiple-choice",
            prompt:
              "In the Speaking test a candidate uses accurate grammar and clear pronunciation but stops for several seconds in most answers to search for words and often restarts sentences. Which criterion is most affected?",
            options: ["Pronunciation", "Fluency and Coherence", "Grammatical Range and Accuracy", "Task Achievement"],
            answer: ["Fluency and Coherence"],
            explanation:
              "Long pauses, hesitation and self-repetition are described under Fluency and Coherence. Task Achievement is a Writing Task 1 criterion and does not apply to Speaking.",
            tag: "strategy.band-descriptors",
          },
          {
            id: "w1d1-i1-q8",
            type: "multiple-choice",
            prompt: "Which division of the 60 minutes in Writing best reflects the weighting of the two tasks?",
            options: [
              "30 minutes for each task",
              "About 20 minutes for Task 1 and 40 for Task 2",
              "About 40 minutes for Task 1 and 20 for Task 2",
              "10 minutes for Task 1 and 50 for Task 2",
            ],
            answer: ["About 20 minutes for Task 1 and 40 for Task 2"],
            explanation:
              "Task 2 is worth twice as much and needs at least 250 words, so it should receive roughly two thirds of the time. Ten minutes is too little to write 150 accurate words for Task 1.",
            tag: "strategy.test-format",
          },
          {
            id: "w1d1-i1-q9",
            type: "multiple-choice",
            prompt:
              "An essay contains relevant ideas, but the paragraphs do not build on one another and almost every sentence begins with a linking word such as 'Moreover' or 'Furthermore'. Which criterion is most affected?",
            options: ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Pronunciation"],
            answer: ["Coherence and Cohesion"],
            explanation:
              "Coherence and Cohesion covers the logical progression of ideas and the way linking devices are used. Mechanical or excessive linking is treated as a weakness, not a strength.",
            tag: "strategy.band-descriptors",
          },
          {
            id: "w1d1-i1-q10",
            type: "short-answer",
            prompt: "How many passages are there in the Academic Reading test?",
            answer: ["3", "three"],
            explanation: "There are three passages and 40 questions in total.",
            tag: "strategy.test-format",
          },
        ],
      },
    ],
    errorReview: [
      "Assuming Reading has transfer time like paper-based Listening and running out of time with answers still unrecorded.",
      "Giving Task 1 and Task 2 thirty minutes each, although Task 2 is worth twice as much.",
      "Rounding an overall average down when it ends in .25 or .75 (both are rounded up).",
      "Believing that advanced vocabulary can compensate for not answering every part of the Writing question.",
      "Treating the diagnostic as a test to pass, and looking things up, instead of as a measurement.",
    ],
    completionCriteria: [
      "Score at least 9 out of 10 on the independent quiz.",
      "State from memory the timing and number of questions or tasks in each module.",
      "Name the four Writing criteria and the four Speaking criteria without looking.",
    ],
    tags: ["strategy.test-format", "strategy.band-descriptors", "strategy.scoring"],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w1d2",
    week: 1,
    day: 2,
    title: "Reading baseline: question-type families and accuracy habits",
    skill: "reading",
    minutes: 120,
    objective:
      "Identify the four families of Academic Reading question, apply five accuracy habits to each, and record a baseline accuracy figure for each family.",
    concept: [
      { type: "h", text: "Four families, four ways of reading" },
      {
        type: "p",
        text: "Academic Reading uses more than a dozen question formats, but they fall into four families. Each family asks you to do a different thing with the passage, so each needs a different way of reading. Candidates at 6.5 often read every passage in the same way and lose time and marks as a result.",
      },
      {
        type: "table",
        headers: ["Family", "Formats", "What you must do", "Usually in passage order?", "Typical trap"],
        rows: [
          [
            "Verify",
            "True/False/Not Given, Yes/No/Not Given",
            "Find one specific claim and compare it with the statement",
            "Yes",
            "Choosing FALSE when the passage simply says nothing",
          ],
          [
            "Match",
            "Headings, information to paragraphs, features, sentence endings",
            "Connect ideas to parts of the text",
            "No (sentence endings are the exception)",
            "Matching a repeated word instead of an idea",
          ],
          [
            "Complete",
            "Sentence, summary, note, table, flow-chart completion; diagram labels",
            "Copy the exact word or words from the passage that fill the gap",
            "Usually",
            "Breaking the word limit or changing the form of the word",
          ],
          [
            "Choose and answer",
            "Multiple choice, short-answer questions",
            "Select or supply a detail or the writer's main point",
            "Yes",
            "An option that reuses words from the passage but changes the meaning",
          ],
        ],
      },
      { type: "h", text: "Five accuracy habits" },
      {
        type: "list",
        items: [
          "Read the instruction line first. The word limit and the answer format (letter, numeral, word) are part of the question.",
          "Mark the anchor words in each question: names, numbers and technical terms that cannot easily be paraphrased. Expect everything else to appear in different words.",
          "Locate before you answer. Find the sentence, then read that sentence and the ones on either side slowly.",
          "Demand proof. Be able to put a finger on the words that justify your answer. If you cannot, you are guessing.",
          "Copy, do not compose. In completion tasks, transfer the word exactly as printed, then reread the completed sentence to check that it is grammatical.",
        ],
      },
      { type: "h", text: "Time" },
      {
        type: "p",
        text: "Sixty minutes for three passages gives about twenty minutes each, including recording your answers. A question that has resisted you for ninety seconds should be given your best answer, marked and left: there is no penalty for a wrong answer, and every question is worth one mark regardless of difficulty. Never leave a blank.",
      },
      {
        type: "tip",
        text: "Today is a baseline, so time yourself but finish every question even if you run over. Record two numbers for each set: your score and the minutes used. Later weeks will show whether accuracy, speed or both are improving.",
      },
      {
        type: "example",
        text: "Instruction: 'Choose NO MORE THAN TWO WORDS from the passage.' Passage: 'the birds feed mainly on small freshwater fish'. Gap: 'The birds' diet consists chiefly of ______.' The answer 'freshwater fish' is correct; 'small freshwater fish' has three words and would be marked wrong even though it is true.",
      },
    ],
    workedExamples: [
      {
        title: "Verify family: comparing a claim with the text",
        body: "Text: 'The first bicycles had no pedals; riders pushed themselves along with their feet. Pedals attached to the front wheel appeared some fifty years later.'\nStatement: 'Early bicycles were propelled by pedals on the front wheel.'",
        explanation:
          "Anchor words: 'early bicycles' and 'pedals'. The text says the first bicycles 'had no pedals' and that pedals came 'fifty years later'. The statement says the opposite of the passage, and you can point to the words that contradict it, so the answer is FALSE.",
      },
      {
        title: "Complete family: obeying the word limit",
        body: "Instruction: ONE WORD AND/OR A NUMBER.\nText: 'Work on the dam began in 1931, and it was finished five years later at a cost far above the original budget.'\nSentence: 'The dam took ______ years to build.'",
        explanation:
          "The gap needs a number before 'years'. The text says it was finished 'five years later', so the answer is 'five' (or '5'). Writing 'five years' repeats a word already printed after the gap and breaks the one-word limit. '1931' is a distractor: it is a year, not a length of time.",
      },
      {
        title: "Choose family: rejecting a same-word option",
        body: "Text: 'Although the vaccine was available free of charge, uptake remained low in rural districts, largely because clinics were open only during working hours.'\nQuestion: Why did few rural people receive the vaccine?\nA The vaccine was too expensive.\nB Clinic opening times were inconvenient.\nC Rural districts had no clinics.",
        explanation:
          "A contradicts 'free of charge'. C reuses 'rural districts' and 'clinics' but says something the text does not: clinics existed. B paraphrases 'open only during working hours' as 'opening times were inconvenient'. The correct option usually shares meaning, not vocabulary, with the passage.",
      },
    ],
    guided: [
      {
        id: "w1d2-g1",
        title: "Cooler roofs for warmer cities",
        instructions:
          "Read the passage and answer the questions. For Questions 1 and 2 choose TRUE, FALSE or NOT GIVEN. For Questions 3, 4 and 6 write NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.",
        passage: `Cities are usually warmer than the countryside around them, a pattern known as the urban heat island effect. The difference is greatest not at midday but in the hours after sunset, when concrete and asphalt release the heat they have absorbed during the day. In large cities the night-time gap can exceed seven degrees Celsius.

Dark roofs are a major contributor. A conventional black roof may reflect as little as five per cent of incoming sunlight, whereas a roof coated with a white reflective membrane can reflect more than seventy per cent. Because less heat enters the building, the rooms beneath stay cooler and air conditioners run for fewer hours. A trial in a warehouse district in a hot, dry region recorded a fall of almost one fifth in summer electricity use after the roofs were recoated.

Reflective roofs are not suitable everywhere. In cold climates they can raise winter heating bills, because the building loses the free warmth that a dark roof would have collected. Planted or 'green' roofs avoid this problem to some extent: the soil layer insulates the building in both seasons, and the plants cool the air as water evaporates from their leaves. However, they are heavier and considerably more expensive to install, and many older buildings would need structural strengthening before they could carry one.`,
        questions: [
          {
            id: "w1d2-g1-q1",
            type: "true-false-not-given",
            prompt: "The urban heat island effect is strongest in the middle of the day.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "The passage says the difference is 'greatest not at midday but in the hours after sunset'. The statement contradicts this directly.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-g1-q2",
            type: "true-false-not-given",
            prompt: "White reflective roofs last longer than conventional black roofs.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The passage compares how much sunlight the two roofs reflect ('five per cent' against 'more than seventy per cent') but says nothing about how long either lasts.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-g1-q3",
            type: "sentence-completion",
            prompt: "A standard black roof may reflect only ______ per cent of the sunlight that reaches it.",
            answer: ["five", "5"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'A conventional black roof may reflect as little as five per cent of incoming sunlight.' 'Standard' paraphrases 'conventional'. Seventy per cent refers to the white roof.",
            tag: "reading.completion",
          },
          {
            id: "w1d2-g1-q4",
            type: "sentence-completion",
            prompt: "In cold regions, reflective roofs may increase ______ in winter.",
            answer: ["heating bills"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'In cold climates they can raise winter heating bills.' 'Raise' is paraphrased as 'increase'; 'winter' is already in the sentence, so only 'heating bills' is needed.",
            tag: "reading.completion",
          },
          {
            id: "w1d2-g1-q5",
            type: "multiple-choice",
            prompt: "According to the passage, what is a disadvantage of green roofs?",
            options: [
              "They provide no insulation in winter",
              "They cost much more to install and add weight to the building",
              "They reflect too little sunlight in summer",
              "They increase the use of air conditioning",
            ],
            answer: ["They cost much more to install and add weight to the building"],
            explanation:
              "Green roofs 'are heavier and considerably more expensive to install'. The first option is contradicted: the soil 'insulates the building in both seasons'.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w1d2-g1-q6",
            type: "short-answer",
            prompt: "What evaporates from the leaves of rooftop plants?",
            answer: ["water"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'The plants cool the air as water evaporates from their leaves.'",
            tag: "reading.scanning",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d2-i1",
        title: "Remembering by retrieving",
        instructions:
          "Allow 15 minutes. Questions 1 to 5: choose TRUE, FALSE or NOT GIVEN. Questions 6, 7 and 10: write NO MORE THAN TWO WORDS from the passage. Questions 8 and 9: choose the correct option.",
        passage: `A. Most students revise by reading their notes again and again. The method feels productive: each time the page is read, the material seems more familiar, and familiarity is easily mistaken for knowledge. Yet a large body of research in cognitive psychology suggests that rereading is among the least efficient ways to prepare for an examination.

B. A more effective approach is retrieval practice, in which learners close the book and try to recall what they have studied. In a typical experiment, two groups of students read the same short scientific text. One group then reads it three more times, while the other reads it once more and spends the remaining time writing down everything they can remember. When tested five minutes later, the rereading group usually performs slightly better. When tested a week later, however, the result is reversed, and the retrieval group remembers substantially more.

C. Why should recalling information strengthen memory more than seeing it again? One explanation is that each successful act of retrieval creates additional routes to the stored information, so that it can be reached from more starting points in future. Another is that the effort itself matters. Researchers use the term 'desirable difficulty' for a task that slows learning down in the short term but improves retention in the long term.

D. Retrieval practice also has an indirect benefit. Students who test themselves discover what they do not know, and can direct their remaining study time accordingly. Those who only reread tend to overestimate how much they will remember, a tendency that grows stronger the more often they read.

E. Despite the evidence, surveys consistently find that only a minority of students choose self-testing as their main strategy, and many of those who do use it only to check their knowledge rather than to build it. Teachers can help by setting short, low-stakes quizzes at the start of lessons. Such quizzes need not be graded; indeed, attaching marks may raise anxiety and reduce the benefit. What matters is that students attempt an answer before they are shown the correct one, and that feedback follows quickly.`,
        questions: [
          {
            id: "w1d2-i1-q1",
            type: "true-false-not-given",
            prompt: "Rereading notes gives students the impression that they are learning.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph A: the method 'feels productive' and 'familiarity is easily mistaken for knowledge'. The statement paraphrases this.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-i1-q2",
            type: "true-false-not-given",
            prompt: "In the experiment described, the retrieval group read the text more times than the rereading group.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph B: after the first reading, one group 'reads it three more times' while the other 'reads it once more'. The retrieval group therefore read it fewer times, not more.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-i1-q3",
            type: "true-false-not-given",
            prompt: "The rereading group tends to score higher on a test taken shortly after studying.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph B: 'When tested five minutes later, the rereading group usually performs slightly better.' 'Shortly after' paraphrases 'five minutes later'.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-i1-q4",
            type: "true-false-not-given",
            prompt: "Retrieval practice works better for science subjects than for languages.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The experiment used a 'short scientific text', but the passage never compares subjects and does not mention languages at all.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-i1-q5",
            type: "true-false-not-given",
            prompt: "The more often students reread, the more accurately they predict what they will remember.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph D: rereaders 'tend to overestimate how much they will remember, a tendency that grows stronger the more often they read'. Their predictions become less accurate.",
            tag: "reading.tfng",
          },
          {
            id: "w1d2-i1-q6",
            type: "sentence-completion",
            prompt:
              "Researchers describe a task that slows learning now but improves later retention as a ______.",
            answer: ["desirable difficulty"],
            maxWords: 2,
            explanation:
              "Paragraph C: 'Researchers use the term 'desirable difficulty' for a task that slows learning down in the short term but improves retention in the long term.'",
            tag: "reading.completion",
          },
          {
            id: "w1d2-i1-q7",
            type: "sentence-completion",
            prompt: "Each successful retrieval is thought to create extra ______ to the information held in memory.",
            answer: ["routes"],
            maxWords: 2,
            explanation:
              "Paragraph C: retrieval 'creates additional routes to the stored information'. 'Extra' paraphrases 'additional'; the plural form must be copied exactly.",
            tag: "reading.completion",
          },
          {
            id: "w1d2-i1-q8",
            type: "multiple-choice",
            prompt: "What does the writer say about many of the students who do test themselves?",
            options: [
              "They test themselves too frequently",
              "They use testing to measure what they know, not to strengthen it",
              "They prefer graded quizzes to ungraded ones",
              "They perform worse than students who reread",
            ],
            answer: ["They use testing to measure what they know, not to strengthen it"],
            explanation:
              "Paragraph E: many 'use it only to check their knowledge rather than to build it'. 'Measure' paraphrases 'check' and 'strengthen' paraphrases 'build'.",
            tag: "reading.paraphrase",
          },
          {
            id: "w1d2-i1-q9",
            type: "multiple-choice",
            prompt: "According to paragraph E, what is essential for a classroom quiz to be useful?",
            options: [
              "It is held at the end of the lesson",
              "It counts towards the final grade",
              "Students try to answer before seeing the correct answer",
              "It covers material from the whole course",
            ],
            answer: ["Students try to answer before seeing the correct answer"],
            explanation:
              "'What matters is that students attempt an answer before they are shown the correct one.' Grading is described as unnecessary and possibly harmful, and quizzes are recommended 'at the start of lessons'.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w1d2-i1-q10",
            type: "short-answer",
            prompt: "What may increase if quizzes are given marks?",
            answer: ["anxiety"],
            maxWords: 2,
            explanation: "Paragraph E: 'attaching marks may raise anxiety and reduce the benefit'. 'Increase' paraphrases 'raise'.",
            tag: "reading.scanning",
          },
        ],
      },
    ],
    errorReview: [
      "Answering from memory of the passage or from general knowledge instead of locating the sentence.",
      "Choosing FALSE for a statement the passage never addresses (it should be NOT GIVEN).",
      "Writing three words when the instruction allows two, or repeating a word already printed next to the gap.",
      "Changing the form of a word when copying (for example 'route' for 'routes').",
      "Selecting a multiple-choice option because it repeats words from the passage.",
      "Leaving a question blank instead of recording a best answer.",
    ],
    completionCriteria: [
      "Complete the independent set within 15 minutes and record your score and time.",
      "Score at least 8 out of 10 on the independent set, or note each wrong answer's family for later review.",
      "For every answer, be able to point to the words in the passage that prove it.",
    ],
    tags: ["reading.tfng", "reading.completion", "reading.multiple-choice", "reading.scanning", "reading.paraphrase"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w1d3",
    week: 1,
    day: 3,
    title: "Listening baseline: the four parts, prediction and answer-transfer accuracy",
    skill: "listening",
    minutes: 110,
    objective:
      "Explain what each of the four Listening parts tests, predict the type of answer for every gap before the recording starts, and record answers without mechanical errors.",
    concept: [
      { type: "h", text: "Four parts, rising difficulty" },
      {
        type: "table",
        headers: ["Part", "Situation", "Speakers", "Typical tasks"],
        rows: [
          ["1", "Everyday transaction: a booking, an enquiry, a registration", "Two", "Form and note completion with names, numbers and dates"],
          ["2", "Everyday talk: a tour, a radio item, an induction", "One", "Multiple choice, matching, map or plan labelling"],
          ["3", "Discussion in an educational or training setting", "Two to four", "Multiple choice, matching opinions to speakers"],
          ["4", "Academic lecture", "One", "Note, summary and sentence completion"],
        ],
      },
      {
        type: "p",
        text: "Each part has ten questions and the recording is played once. You are given time to look at the questions before each part begins, and there is a short pause in the middle of Parts 1 to 3. Part 4 normally runs without a break, so all ten questions must be read in advance. For a target of 8.5, Part 1 should be worth ten marks out of ten: the language is simple, and marks are lost there only through spelling, numbers and distraction.",
      },
      { type: "h", text: "Prediction: using the reading time" },
      {
        type: "p",
        text: "Before the recording starts, decide three things about every gap: the grammar of the missing item (noun, verb, adjective, number), the kind of information (a price, a place, a surname, a day) and the words that are likely to signal it. The questions follow the order of the recording, so the words printed before and after each gap act as signposts telling you when to listen hardest.",
      },
      {
        type: "example",
        text: "Notes: 'Deposit: £______' (a number; listen for 'deposit', 'pay in advance', 'up front'). 'Bring: a ______ for the locker' (a singular noun beginning with a consonant sound; perhaps 'padlock' or 'coin').",
      },
      { type: "h", text: "Recording answers accurately" },
      {
        type: "list",
        items: [
          "Spelling counts. A misspelt answer receives no mark, even when it is obvious what you meant.",
          "Obey the word limit in the instruction. Extra words make a correct answer wrong.",
          "Write what the gap needs grammatically. If the notes say 'two ______' and you hear 'photographs', the singular 'photograph' is wrong.",
          "Do not repeat words or symbols already printed beside the gap, such as '£' or 'Road'.",
          "Dates may be written in several forms ('9 October', 'October 9', '9th October'); choose one and use it consistently.",
          "On paper, use the 10 transfer minutes to copy carefully and check number order. On computer, check spelling in the review period at the end.",
        ],
      },
      {
        type: "tip",
        text: "If you miss an answer, let it go at once. The next signpost is already approaching, and trying to recover one mark is the commonest way to lose two more. Guess during the checking time; never leave a blank.",
      },
      {
        type: "p",
        text: "Today you will hear two recordings read by the app's speech synthesis. The voice is not a professional actor, but the task is the same: predict, listen once, write, check. Do not replay the audio before you have marked your answers.",
      },
    ],
    workedExamples: [
      {
        title: "Predicting from a form",
        body: "Form:\nName: Mr Daniel ______\nMembership type: ______\nStart date: ______ May\nMonthly fee: £______",
        explanation:
          "Gap 1 is a surname and will probably be spelt out, so be ready to write letter by letter. Gap 2 is a category such as 'student' or 'off-peak'; several may be mentioned before one is chosen. Gap 3 is a day of the month, so listen for an ordinal such as 'the twelfth'. Gap 4 is a price, and an old price or a discount is a likely distractor. Thirty seconds of prediction turns four unknowns into four narrow listening targets.",
      },
      {
        title: "A correct answer lost in transfer",
        body: "The speaker says: 'The workshop is on the fifteenth of March.' The candidate writes 'Mach 15' on the answer sheet.",
        explanation:
          "The candidate understood perfectly, but 'Mach' is misspelt, so no mark is given. '15 March', 'March 15' and '15th March' would all have been accepted. When you check your answers, read every word letter by letter, not as a whole.",
      },
      {
        title: "Singular or plural?",
        body: "Notes: 'Applicants must supply two ______.' The recording says: 'You'll need to send in a couple of references with the form.'",
        explanation:
          "'A couple of' paraphrases 'two', and the answer is 'references'. The printed word 'two' tells you the noun must be plural, so 'reference' would be marked wrong. Always reread the completed line to check that the grammar works.",
      },
    ],
    guided: [
      {
        id: "w1d3-g1",
        title: "Part 1 style: enrolling on an evening course",
        instructions:
          "Read the form first and predict each answer. Then play the recording once and complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        passageIsAudioScript: true,
        passage: `Speaker A: Good morning, Riverside Arts Centre. How can I help?
Speaker B: Hi. I'd like to enrol on the evening pottery course, if there are still places.
Speaker A: Let me check. Yes, we have places on the beginners' course. It runs on Thursdays, starting on the ninth of October.
Speaker B: Great. What time does it start?
Speaker A: Classes are from half past six until half past eight.
Speaker B: And how much is it?
Speaker A: The ten-week course is one hundred and forty pounds. That includes clay, but you will need to bring your own apron.
Speaker B: Fine. Can I book now?
Speaker A: Of course. Can I take your surname?
Speaker B: It's Garrick. That's G, A, double R, I, C, K.
Speaker A: Thank you. The class is in Studio Three, which is on the first floor, next to the cafe.
Speaker B: Is there parking?
Speaker A: Not at the centre, I'm afraid, but there is a public car park in Mill Lane, about two minutes' walk away.
Speaker B: Perfect. Thanks very much.`,
        questions: [
          {
            id: "w1d3-g1-q1",
            type: "form-completion",
            prompt: "Day of class: ______",
            answer: ["Thursday", "Thursdays"],
            maxWords: 2,
            allowNumber: true,
            explanation: "The receptionist says 'It runs on Thursdays'.",
            tag: "listening.form-completion",
          },
          {
            id: "w1d3-g1-q2",
            type: "form-completion",
            prompt: "Start date: ______",
            answer: ["9 October", "October 9", "9th October", "October 9th"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'Starting on the ninth of October.' A date written as a number and a month is well inside the word limit.",
            tag: "listening.numbers",
          },
          {
            id: "w1d3-g1-q3",
            type: "form-completion",
            prompt: "Course fee: £______",
            answer: ["140"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'The ten-week course is one hundred and forty pounds.' 'Ten' is the number of weeks, not the price. Write the figure; the pound sign is already printed.",
            tag: "listening.numbers",
          },
          {
            id: "w1d3-g1-q4",
            type: "form-completion",
            prompt: "Student must bring: an ______",
            answer: ["apron"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'You will need to bring your own apron.' Clay is included in the fee, so it is a distractor. The article 'an' also tells you the word begins with a vowel sound.",
            tag: "listening.distractors",
          },
          {
            id: "w1d3-g1-q5",
            type: "form-completion",
            prompt: "Surname: ______",
            answer: ["Garrick"],
            maxWords: 2,
            allowNumber: true,
            explanation: "Spelt out as 'G, A, double R, I, C, K'. 'Double R' means the letter is written twice.",
            tag: "listening.spelling",
          },
          {
            id: "w1d3-g1-q6",
            type: "form-completion",
            prompt: "Nearest car park: ______ Lane",
            answer: ["Mill"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'There is a public car park in Mill Lane.' Do not repeat 'Lane', which is already printed.",
            tag: "listening.spelling",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d3-i1",
        title: "Part 2 style: induction for reserve volunteers",
        instructions:
          "Take 45 seconds to read the questions. Play the recording once only. For note-completion questions write NO MORE THAN TWO WORDS AND/OR A NUMBER; for the others choose the correct option.",
        passageIsAudioScript: true,
        passage: `Good morning, everyone, and welcome to Hartwell Marsh Nature Reserve. My name is Priya, and I coordinate the volunteer programme. Before we go outside, I'd like to explain how things work.

The reserve covers sixty-five hectares and was created in nineteen ninety-four on the site of a former gravel quarry. Most visitors come for the birds, and our busiest season is actually winter, not summer, because that is when thousands of ducks and geese arrive from the north.

As volunteers, you will work in one of three teams. The habitat team cuts back reeds and repairs paths. The visitor team works in the information centre and leads guided walks. The third team, survey, counts birds and insects and records the results. If you are not sure which team suits you, you can try each one during your first month.

Sessions run on Tuesdays and Saturdays. We meet at the workshop, not at the main entrance, at quarter to nine, and we finish at about one o'clock. Please wear strong boots. We provide gloves and tools, but you should bring your own waterproof jacket, because the weather changes quickly here.

A few words about safety. The paths near the water can be slippery, so never work alone beside the lake. If there is an accident, call the reserve office on extension two one four. First aid kits are kept in the workshop and in the information centre.

Finally, every volunteer receives a free parking permit, and after six months you will be invited to our training day, where you can learn to identify birds by their song. Any questions before we collect the tools?`,
        questions: [
          {
            id: "w1d3-i1-q1",
            type: "note-completion",
            prompt: "Size of the reserve: ______ hectares",
            answer: ["65", "sixty-five", "sixty five"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'The reserve covers sixty-five hectares.'",
            tag: "listening.numbers",
          },
          {
            id: "w1d3-i1-q2",
            type: "note-completion",
            prompt: "The site was previously a gravel ______",
            answer: ["quarry"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Created ... on the site of a former gravel quarry.' 'Previously' paraphrases 'former'.",
            tag: "listening.spelling",
          },
          {
            id: "w1d3-i1-q3",
            type: "note-completion",
            prompt: "Busiest season: ______",
            answer: ["winter"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'Our busiest season is actually winter, not summer.' Summer is mentioned only to be rejected; 'actually' signals a correction of what you might expect.",
            tag: "listening.distractors",
          },
          {
            id: "w1d3-i1-q4",
            type: "note-completion",
            prompt: "Survey team: counts birds and ______",
            answer: ["insects"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'The third team, survey, counts birds and insects and records the results.' The plural must be kept.",
            tag: "listening.note-completion",
          },
          {
            id: "w1d3-i1-q5",
            type: "note-completion",
            prompt: "Meeting point: the ______",
            answer: ["workshop"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'We meet at the workshop, not at the main entrance.' The main entrance is a distractor.",
            tag: "listening.distractors",
          },
          {
            id: "w1d3-i1-q6",
            type: "multiple-choice",
            prompt: "What time do volunteer sessions begin?",
            options: ["8.15", "8.45", "9.00", "9.15"],
            answer: ["8.45"],
            explanation: "'At quarter to nine', which is 8.45. 'Quarter to' means fifteen minutes before the hour.",
            tag: "listening.numbers",
          },
          {
            id: "w1d3-i1-q7",
            type: "note-completion",
            prompt: "Volunteers must bring: a ______",
            answer: ["waterproof jacket", "jacket"],
            maxWords: 2,
            allowNumber: true,
            explanation:
              "'We provide gloves and tools, but you should bring your own waterproof jacket.' Gloves and tools are supplied, so they are not the answer.",
            tag: "listening.distractors",
          },
          {
            id: "w1d3-i1-q8",
            type: "note-completion",
            prompt: "In an emergency, call extension ______",
            answer: ["214"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'Call the reserve office on extension two one four.'",
            tag: "listening.numbers",
          },
          {
            id: "w1d3-i1-q9",
            type: "note-completion",
            prompt: "After six months: invitation to a ______",
            answer: ["training day"],
            maxWords: 2,
            allowNumber: true,
            explanation: "'After six months you will be invited to our training day.'",
            tag: "listening.note-completion",
          },
          {
            id: "w1d3-i1-q10",
            type: "multiple-choice",
            prompt: "What does every volunteer receive?",
            options: ["A pair of boots", "A free parking permit", "A bird identification book", "A first aid kit"],
            answer: ["A free parking permit"],
            explanation:
              "'Every volunteer receives a free parking permit.' Boots must be worn by volunteers, and first aid kits are kept in two buildings, not given out.",
            tag: "listening.multiple-choice",
          },
        ],
      },
    ],
    errorReview: [
      "Starting to listen without having predicted the type of answer for each gap.",
      "Writing the first item mentioned ('summer', 'main entrance') and not noticing that the speaker rejects it.",
      "Dropping a plural ending ('insect' for 'insects').",
      "Misspelling an everyday word such as 'quarry' or 'Thursday'.",
      "Repeating a printed word or symbol, such as 'Lane' or the pound sign, in the answer.",
      "Dwelling on a missed answer and losing the next one as well.",
    ],
    completionCriteria: [
      "Score 6 out of 6 on the guided Part 1 form (Part 1 should be error-free at your target band).",
      "Score at least 8 out of 10 on the independent set after one hearing.",
      "Classify every lost mark as comprehension, distraction or mechanical (spelling, plural, word limit).",
    ],
    tags: [
      "listening.form-completion",
      "listening.note-completion",
      "listening.numbers",
      "listening.spelling",
      "listening.distractors",
      "listening.multiple-choice",
    ],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w1d4",
    week: 1,
    day: 4,
    title: "Grammar diagnostic",
    skill: "grammar",
    minutes: 100,
    objective:
      "Measure your accuracy in ten core grammar areas and identify the two or three areas that most limit your Writing and Speaking bands.",
    concept: [
      { type: "h", text: "Why grammar is tested today" },
      {
        type: "p",
        text: "Grammatical Range and Accuracy is one quarter of both the Writing and the Speaking mark. To reach the higher bands you need to use a variety of complex structures with flexibility, and most of your sentences need to be free of error. A candidate at 6.5 usually has the range already; what is missing is control. The same handful of slips, repeated in almost every paragraph, is what an examiner notices.",
      },
      {
        type: "p",
        text: "Grammar also earns marks in Listening and Reading. In completion tasks the finished sentence must be grammatical, so recognising that a gap needs a plural noun or a past participle helps you to predict and to check your answer.",
      },
      { type: "h", text: "The ten areas and the rule most often broken" },
      {
        type: "table",
        headers: ["Area", "Rule to check", "Typical slip"],
        rows: [
          ["Articles", "Singular countable nouns need a determiner; uncountable and plural nouns used generally take none", "'Government should invest in the education'"],
          ["Subject-verb agreement", "The verb agrees with the head noun of the subject, not the nearest noun", "'The number of cars have risen'"],
          ["Tenses", "A finished past time takes the past simple; a period up to now takes the present perfect", "'Since 2010 the city built three lines'"],
          ["Prepositions", "Many nouns, verbs and adjectives take a fixed preposition", "'an increase of the number of', 'depends of'"],
          ["Relative clauses", "'That' cannot introduce a non-defining clause; 'whose' shows possession", "'My city, that is large, ...'"],
          ["Conditionals", "Unreal present: if + past, would + verb. Unreal past: if + past perfect, would have + participle", "'If people would recycle more, ...'"],
          ["Punctuation", "A comma follows an introductory clause; an apostrophe marks possession", "'childrens' health'"],
          ["Fragments and run-ons", "Every sentence needs a main clause; two main clauses cannot be joined by a comma alone", "'Prices rose, however demand stayed high.'"],
          ["Comparatives", "'more' or '-er', never both; 'the + comparative, the + comparative' for parallel change", "'more cheaper', 'the more people, air is cleaner'"],
          ["Complex sentences", "Subordinators (although, whereas) join clauses; prepositions (despite) take a noun or -ing form", "'Despite the plan was costly, ...'"],
        ],
      },
      { type: "h", text: "How to take the diagnostic" },
      {
        type: "list",
        items: [
          "Work through the guided questions first, reading every explanation, so that you understand the format.",
          "Answer the twenty independent questions in about fifteen minutes, without reference material.",
          "Do not guess silently. If you would not be confident using the structure in your own essay, note the question number as 'unsure' even if your answer turns out to be right.",
          "Afterwards, count wrong and unsure answers by tag. Two tags with repeated problems are your grammar priorities for the coming weeks.",
        ],
      },
      {
        type: "tip",
        text: "A multiple-choice diagnostic shows whether you recognise correct grammar. It does not prove that you produce it under pressure. Compare today's weak tags with the errors you find in Day 6's essay: the areas that appear in both lists deserve attention first.",
      },
      {
        type: "example",
        text: "Error log entry: 'Q3, grammar.sva, wrong. I matched the verb to the nearest noun (employees) correctly here but missed Q4 (each of the proposals + has). Rule: each / every / the number of take a singular verb.'",
      },
    ],
    workedExamples: [
      {
        title: "Articles: countable or uncountable?",
        body: "Choose the correct sentence.\nA: The government should provide an advice to the young people.\nB: The government should provide advice to young people.",
        explanation:
          "'Advice' is uncountable, so it cannot take 'an'. 'Young people' here means young people in general, so no article is used. Sentence B is correct. Ask two questions of every noun: is it countable, and does the reader know exactly which one I mean?",
      },
      {
        title: "Agreement with a long subject",
        body: "The quality of the roads in many rural areas (has / have) improved over the last decade.",
        explanation:
          "Strip the subject down to its head noun: 'The quality ... has improved'. 'Roads' and 'areas' sit inside prepositional phrases and do not control the verb. The present perfect is right because 'over the last decade' is a period that reaches the present.",
      },
      {
        title: "Repairing a comma splice",
        body: "Online shopping is convenient, however it has damaged many town centres.",
        explanation:
          "'However' is an adverb, not a conjunction, so it cannot join two main clauses after a comma. Three repairs are possible: a full stop ('... convenient. However, it has ...'), a semicolon ('... convenient; however, it has ...'), or a true conjunction ('Although online shopping is convenient, it has ...').",
      },
    ],
    guided: [
      {
        id: "w1d4-g1",
        title: "Warm-up: five structures",
        instructions: "Choose the option that completes the sentence correctly or is correctly written.",
        questions: [
          {
            id: "w1d4-g1-q1",
            type: "multiple-choice",
            prompt: "______ published last year suggests that sleep affects memory.",
            options: ["A research", "Research", "The researches", "An research"],
            answer: ["Research"],
            explanation:
              "'Research' is uncountable: it takes no indefinite article and has no plural. Used here in a general sense, it needs no article at all.",
            tag: "grammar.articles",
          },
          {
            id: "w1d4-g1-q2",
            type: "multiple-choice",
            prompt: "The number of students applying to medical schools ______ risen sharply.",
            options: ["have", "has", "are", "were"],
            answer: ["has"],
            explanation:
              "The head of the subject is 'The number', which is singular. ('A number of students have ...' is different: there the meaning is 'several students'.)",
            tag: "grammar.sva",
          },
          {
            id: "w1d4-g1-q3",
            type: "multiple-choice",
            prompt: "Since 2010, the city ______ three new tram lines.",
            options: ["built", "has built", "builds", "was building"],
            answer: ["has built"],
            explanation:
              "'Since 2010' describes a period beginning in the past and continuing to the present, which calls for the present perfect.",
            tag: "grammar.tenses",
          },
          {
            id: "w1d4-g1-q4",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "Prices rose, however, demand stayed high.",
              "Prices rose; however, demand stayed high.",
              "Prices rose however demand stayed high.",
              "Prices rose, however demand, stayed high.",
            ],
            answer: ["Prices rose; however, demand stayed high."],
            explanation:
              "Two main clauses linked by 'however' need a semicolon or a full stop before it and a comma after it. A comma alone produces a run-on sentence.",
            tag: "grammar.fragments-run-ons",
          },
          {
            id: "w1d4-g1-q5",
            type: "multiple-choice",
            prompt: "If governments ______ more in public transport, congestion would fall.",
            options: ["invest", "invested", "will invest", "would invest"],
            answer: ["invested"],
            explanation:
              "'Would fall' in the main clause signals an unreal present condition: if + past simple, would + verb. 'Would' is not used in the if-clause.",
            tag: "grammar.conditionals",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d4-i1",
        title: "Grammar diagnostic: twenty questions",
        instructions:
          "Allow about 15 minutes. Choose the best option for each question. Note any question where you were unsure, even if you answer it correctly.",
        questions: [
          {
            id: "w1d4-i1-q1",
            type: "multiple-choice",
            prompt: "Unemployment is ______ serious problem in many developing countries.",
            options: ["a", "an", "the", "(no article)"],
            answer: ["a"],
            explanation:
              "'Problem' is a singular countable noun mentioned for the first time, so it needs 'a'. 'Serious' begins with a consonant sound, which rules out 'an'.",
            tag: "grammar.articles",
          },
          {
            id: "w1d4-i1-q2",
            type: "multiple-choice",
            prompt: "______ internet has transformed the way people communicate.",
            options: ["An", "A", "The", "(no article)"],
            answer: ["The"],
            explanation: "There is only one internet, and both writer and reader know which is meant, so the definite article is required.",
            tag: "grammar.articles",
          },
          {
            id: "w1d4-i1-q3",
            type: "multiple-choice",
            prompt: "Neither the manager nor the employees ______ aware of the change.",
            options: ["was", "were", "is", "has been"],
            answer: ["were"],
            explanation:
              "With 'neither ... nor', the verb agrees with the nearer subject. 'The employees' is plural, so the verb is 'were'.",
            tag: "grammar.sva",
          },
          {
            id: "w1d4-i1-q4",
            type: "multiple-choice",
            prompt: "Each of the proposals ______ been examined by the committee.",
            options: ["have", "has", "are", "were"],
            answer: ["has"],
            explanation: "'Each' is singular, even when followed by 'of' and a plural noun, so it takes 'has'.",
            tag: "grammar.sva",
          },
          {
            id: "w1d4-i1-q5",
            type: "multiple-choice",
            prompt: "By the time the report was published, the company ______ its policy.",
            options: ["already changes", "has already changed", "had already changed", "is already changing"],
            answer: ["had already changed"],
            explanation:
              "The change happened before another past event (the publication), so the past perfect is needed to show the earlier action.",
            tag: "grammar.tenses",
          },
          {
            id: "w1d4-i1-q6",
            type: "multiple-choice",
            prompt: "The graph shows that sales ______ steadily between 2005 and 2015.",
            options: ["rose", "have risen", "rise", "are rising"],
            answer: ["rose"],
            explanation:
              "'Between 2005 and 2015' is a finished period in the past, so the past simple is used. The present perfect would need a period that continues to now.",
            tag: "grammar.tenses",
          },
          {
            id: "w1d4-i1-q7",
            type: "multiple-choice",
            prompt: "There was a sharp increase ______ the number of cyclists.",
            options: ["of", "in", "on", "at"],
            answer: ["in"],
            explanation:
              "The noun 'increase' is followed by 'in' for the thing that changes ('an increase in the number') and by 'of' only for the amount ('an increase of 10 per cent').",
            tag: "grammar.prepositions",
          },
          {
            id: "w1d4-i1-q8",
            type: "multiple-choice",
            prompt: "The success of the scheme depends ______ public support.",
            options: ["of", "from", "on", "in"],
            answer: ["on"],
            explanation: "'Depend' always takes 'on' (or 'upon'). 'Depend of' and 'depend from' are common transfer errors from other languages.",
            tag: "grammar.prepositions",
          },
          {
            id: "w1d4-i1-q9",
            type: "multiple-choice",
            prompt: "The scientist ______ research won the prize has now retired.",
            options: ["who", "whose", "which", "whom"],
            answer: ["whose"],
            explanation: "The research belongs to the scientist, so the possessive relative pronoun 'whose' is required.",
            tag: "grammar.relative-clauses",
          },
          {
            id: "w1d4-i1-q10",
            type: "multiple-choice",
            prompt: "Which sentence is correct?",
            options: [
              "My home town, that is on the coast, attracts many tourists.",
              "My home town which is on the coast, attracts many tourists.",
              "My home town, which is on the coast, attracts many tourists.",
              "My home town, where is on the coast, attracts many tourists.",
            ],
            answer: ["My home town, which is on the coast, attracts many tourists."],
            explanation:
              "The clause adds extra information about a place already identified, so it is non-defining: it needs commas on both sides and 'which', never 'that'. 'Where' cannot be the subject of 'is'.",
            tag: "grammar.relative-clauses",
          },
          {
            id: "w1d4-i1-q11",
            type: "multiple-choice",
            prompt: "If the factory had installed filters, the river ______ polluted.",
            options: ["would not be being", "will not have been", "would not have been", "had not been"],
            answer: ["would not have been"],
            explanation:
              "This is an unreal past condition: if + past perfect, would have + past participle. The filters were not installed and the river was polluted.",
            tag: "grammar.conditionals",
          },
          {
            id: "w1d4-i1-q12",
            type: "multiple-choice",
            prompt: "Unless action ______ soon, the species will disappear.",
            options: ["will be taken", "is taken", "would be taken", "was taken"],
            answer: ["is taken"],
            explanation:
              "'Unless' means 'if ... not' and, like 'if', is followed by a present tense when the main clause uses 'will'. 'Will' is not used in the condition clause.",
            tag: "grammar.conditionals",
          },
          {
            id: "w1d4-i1-q13",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "Although the policy was expensive it, proved effective.",
              "Although, the policy was expensive it proved effective.",
              "Although the policy was expensive; it proved effective.",
              "Although the policy was expensive, it proved effective.",
            ],
            answer: ["Although the policy was expensive, it proved effective."],
            explanation:
              "When a subordinate clause comes first, a comma separates it from the main clause. A semicolon cannot follow a subordinate clause, and no comma follows 'although'.",
            tag: "grammar.punctuation",
          },
          {
            id: "w1d4-i1-q14",
            type: "multiple-choice",
            prompt: "Many ______ diets lack sufficient iron.",
            options: ["childrens", "childrens'", "children's", "childs'"],
            answer: ["children's"],
            explanation:
              "'Children' is an irregular plural that does not end in -s, so the possessive is formed with apostrophe + s: 'children's'.",
            tag: "grammar.punctuation",
          },
          {
            id: "w1d4-i1-q15",
            type: "multiple-choice",
            prompt: "Which of these is a complete sentence?",
            options: [
              "Because the population is ageing rapidly.",
              "Which has led to higher healthcare costs.",
              "The population is ageing rapidly.",
              "Especially in rural areas where services are limited.",
            ],
            answer: ["The population is ageing rapidly."],
            explanation:
              "Only this option has a main clause with a subject and a finite verb. The others are fragments: a subordinate clause, a relative clause and an adverbial phrase, each of which must be attached to a main clause.",
            tag: "grammar.fragments-run-ons",
          },
          {
            id: "w1d4-i1-q16",
            type: "multiple-choice",
            prompt: "Which version is correct?",
            options: [
              "Car ownership has risen, as a result, air quality has declined.",
              "Car ownership has risen. As a result, air quality has declined.",
              "Car ownership has risen as a result air quality has declined.",
              "Car ownership has risen, air quality has declined.",
            ],
            answer: ["Car ownership has risen. As a result, air quality has declined."],
            explanation:
              "'As a result' is a linking adverbial, not a conjunction, so the two main clauses must be separated by a full stop or a semicolon. The other versions are run-on sentences.",
            tag: "grammar.fragments-run-ons",
          },
          {
            id: "w1d4-i1-q17",
            type: "multiple-choice",
            prompt: "For short journeys, rail travel is ______ than flying.",
            options: ["more efficienter", "far more efficient", "much more efficiently", "the most efficient"],
            answer: ["far more efficient"],
            explanation:
              "'Efficient' forms its comparative with 'more', and 'far' intensifies it. An adjective, not an adverb, is needed after 'is', and 'than' requires a comparative, not a superlative.",
            tag: "grammar.comparatives",
          },
          {
            id: "w1d4-i1-q18",
            type: "multiple-choice",
            prompt: "The more people cycle to work, ______ the air becomes.",
            options: ["cleaner", "the cleaner", "the more clean", "more cleaner"],
            answer: ["the cleaner"],
            explanation:
              "Parallel change is expressed with 'the + comparative ..., the + comparative ...'. 'Clean' is a one-syllable adjective, so its comparative is 'cleaner'.",
            tag: "grammar.comparatives",
          },
          {
            id: "w1d4-i1-q19",
            type: "multiple-choice",
            prompt: "______ the scheme was costly, it was widely supported.",
            options: ["Despite", "However", "Although", "In spite"],
            answer: ["Although"],
            explanation:
              "A full clause ('the scheme was costly') follows, so a subordinating conjunction is needed. 'Despite' and 'in spite of' take a noun or -ing form, and 'however' cannot join the clauses.",
            tag: "grammar.complex-sentences",
          },
          {
            id: "w1d4-i1-q20",
            type: "multiple-choice",
            prompt: "Not only ______ pollution, but it also saves commuters money.",
            options: ["cycling reduces", "does cycling reduce", "cycling does reduce", "reduces cycling"],
            answer: ["does cycling reduce"],
            explanation:
              "When 'Not only' begins a sentence, the subject and auxiliary are inverted, as in a question: 'Not only does cycling reduce ...'.",
            tag: "grammar.complex-sentences",
          },
        ],
      },
    ],
    errorReview: [
      "Adding 'a' or a plural ending to uncountable nouns such as 'research', 'advice', 'information' and 'equipment'.",
      "Making the verb agree with the nearest noun instead of the head of the subject ('the number of ... have').",
      "Using the present perfect with a finished time expression ('have risen between 2005 and 2015').",
      "Joining two main clauses with a comma and 'however', 'therefore' or 'as a result'.",
      "Putting 'will' or 'would' in the if-clause of a conditional.",
      "Following 'despite' with a full clause instead of a noun phrase.",
    ],
    completionCriteria: [
      "Complete all twenty diagnostic questions in 15 minutes or less.",
      "Record your score out of 20 and list every tag with a wrong or unsure answer.",
      "Name your two weakest grammar tags and write one corrected example sentence for each.",
    ],
    tags: [
      "grammar.articles",
      "grammar.sva",
      "grammar.tenses",
      "grammar.prepositions",
      "grammar.relative-clauses",
      "grammar.conditionals",
      "grammar.punctuation",
      "grammar.fragments-run-ons",
      "grammar.comparatives",
      "grammar.complex-sentences",
    ],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w1d5",
    week: 1,
    day: 5,
    title: "Vocabulary diagnostic and how to learn collocations",
    skill: "vocabulary",
    minutes: 100,
    objective:
      "Measure your control of collocation, word formation and paraphrase, and set up a method for recording vocabulary as chunks instead of single words.",
    concept: [
      { type: "h", text: "What 'good vocabulary' means in IELTS" },
      {
        type: "p",
        text: "Lexical Resource is one of the four criteria in both Writing and Speaking. At the higher bands, examiners look for vocabulary that is used flexibly and precisely, with an awareness of style and collocation, and with few errors in word choice, spelling and word formation. Rare words are not rewarded for their own sake. 'A plethora of myriad issues' impresses nobody; 'a pressing issue', 'to tackle an issue' and 'the issue arises when' show control.",
      },
      {
        type: "p",
        text: "Vocabulary is equally decisive in Reading and Listening, where the correct answer is almost always a paraphrase of the text. Three abilities matter, and today's diagnostic tests each of them.",
      },
      {
        type: "table",
        headers: ["Ability", "What it is", "Example"],
        rows: [
          ["Collocation", "Knowing which words habitually go together", "heavy rain (not 'strong rain'); conduct a survey; highly unlikely"],
          ["Word formation", "Moving between the members of a word family", "destroy, destruction, destructive, destructively"],
          ["Paraphrase", "Recognising or producing the same meaning in different words", "'costs soared' = 'prices rose dramatically'"],
        ],
      },
      { type: "h", text: "Types of collocation worth recording" },
      {
        type: "list",
        items: [
          "Verb + noun: pose a threat, meet demand, raise awareness, reach a conclusion",
          "Adjective + noun: a widespread belief, a sharp decline, scarce resources",
          "Adverb + adjective: highly unlikely, widely available, closely related",
          "Noun + preposition: an increase in, a solution to, a demand for, an impact on",
          "Verb + preposition: depend on, contribute to, result in, benefit from",
        ],
      },
      { type: "h", text: "How to learn collocations" },
      {
        type: "list",
        items: [
          "Record chunks, never single words. Write 'play a crucial role in', not 'role'.",
          "Record the grammar with the chunk: the preposition that follows, whether the noun is countable, a typical subject.",
          "Add one sentence of your own on an IELTS topic, so that the chunk is tied to an idea you may need.",
          "Collect from what you read and hear. When a phrase in a passage strikes you as natural, check which words surround the key noun.",
          "Review by retrieval: cover the collocate and recall it ('______ a threat'), after one day, three days and a week.",
          "Use each new chunk in speaking or writing within 48 hours. Vocabulary you have only recognised is not yet yours.",
        ],
      },
      {
        type: "example",
        text: "Notebook entry. Chunk: 'pose a threat to' (verb + noun + preposition). Typical subjects: climate change, pollution, automation. My sentence: 'Automation poses a serious threat to low-skilled jobs.' Near synonyms: 'endanger', 'put at risk'.",
      },
      {
        type: "tip",
        text: "The quickest gain for many candidates is to stop translating word by word. If you find yourself choosing between 'do', 'make' and 'take' before a noun, that is a collocation question, and guessing will not help: look it up and record the answer.",
      },
    ],
    workedExamples: [
      {
        title: "Choosing a collocate",
        body: "The council has ______ steps to reduce traffic in the city centre.\nA made   B done   C taken   D given",
        explanation:
          "The noun 'steps' (meaning actions) collocates with 'take': 'take steps', 'take measures', 'take action'. 'Make' and 'do' are grammatical verbs, but English speakers do not combine them with 'steps' in this sense. The answer is C. Nothing in the meaning of 'take' predicts this; it has to be learned as a chunk.",
      },
      {
        title: "Working out the word form",
        body: "The ______ (EXPAND) of the airport has been opposed by local residents.",
        explanation:
          "The gap follows 'The' and comes before 'of', so it must be a noun. The noun from 'expand' is 'expansion' (compare 'extend, extension'). Check the spelling: the 'd' of the verb becomes 's'. Two steps always apply: decide the part of speech from the grammar, then recall the correct family member.",
      },
      {
        title: "Recognising a paraphrase",
        body: "Passage: 'Funding for the project was withdrawn after the initial trials proved disappointing.'\nWhich statement matches?\nA The project received more money after early tests.\nB Financial support ended because early results were poor.\nC The trials were cancelled due to lack of funds.",
        explanation:
          "'Funding was withdrawn' = 'financial support ended'; 'initial trials proved disappointing' = 'early results were poor'. B is correct. C reverses cause and effect: the passage says poor trials led to the loss of money, not the other way round. Check the relationship between ideas, not just the individual words.",
      },
    ],
    guided: [
      {
        id: "w1d5-g1",
        title: "Warm-up: three abilities",
        instructions:
          "For multiple-choice questions choose the best option. For word-formation questions type the correct form of the word in capitals (one word).",
        questions: [
          {
            id: "w1d5-g1-q1",
            type: "multiple-choice",
            prompt: "The government should ______ measures to reduce traffic congestion.",
            options: ["do", "make", "take", "give"],
            answer: ["take"],
            explanation: "'Take measures' is the standard collocation, like 'take steps' and 'take action'.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-g1-q2",
            type: "multiple-choice",
            prompt: "______ rain caused flooding across the region.",
            options: ["Strong", "Heavy", "Big", "Hard"],
            answer: ["Heavy"],
            explanation: "Rain, snow and traffic are 'heavy'. Wind is 'strong'. These pairings are fixed by usage.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-g1-q3",
            type: "sentence-completion",
            prompt: "There has been a ______ rise in childhood obesity. (SIGNIFY)",
            answer: ["significant"],
            maxWords: 1,
            explanation: "An adjective is needed between 'a' and the noun 'rise'. The adjective in this family is 'significant'.",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-g1-q4",
            type: "multiple-choice",
            prompt: "Which phrase is closest in meaning to 'a decline in birth rates'?",
            options: [
              "a fall in the number of babies being born",
              "a delay in the age at which people have children",
              "a rise in the size of families",
              "a reduction in infant deaths",
            ],
            answer: ["a fall in the number of babies being born"],
            explanation: "'Decline' = 'fall'; 'birth rates' = 'the number of babies being born'. The other options change the meaning.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w1d5-g1-q5",
            type: "sentence-completion",
            prompt: "The ______ of the new law was delayed by a year. (IMPLEMENT)",
            answer: ["implementation"],
            maxWords: 1,
            explanation: "A noun is required after 'The' and before 'of'. The noun from 'implement' is 'implementation'.",
            tag: "vocab.word-form",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d5-i1",
        title: "Vocabulary diagnostic: eighteen questions",
        instructions:
          "Allow about 15 minutes. Questions 1 to 7 test collocation, 8 to 13 word formation (type one word formed from the word in capitals) and 14 to 18 paraphrase.",
        questions: [
          {
            id: "w1d5-i1-q1",
            type: "multiple-choice",
            prompt: "After analysing the data, the researchers ______ the conclusion that the drug was ineffective.",
            options: ["arrived", "reached", "got", "made"],
            answer: ["reached"],
            explanation:
              "'Reach a conclusion' takes a direct object. 'Arrive' would need 'at' ('arrived at the conclusion'), so it does not fit the sentence as written.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q2",
            type: "multiple-choice",
            prompt: "Rising sea levels ______ a serious threat to coastal cities.",
            options: ["put", "do", "pose", "set"],
            answer: ["pose"],
            explanation: "'Pose a threat (to)' is the fixed verb + noun collocation. 'Pose' is also used with 'risk', 'problem' and 'challenge'.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q3",
            type: "multiple-choice",
            prompt: "The team ______ a survey of 2,000 households.",
            options: ["conducted", "practised", "made", "gave"],
            answer: ["conducted"],
            explanation: "Surveys, research, experiments and interviews are 'conducted' or 'carried out' in academic English.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q4",
            type: "multiple-choice",
            prompt: "Parents ______ a crucial role in a child's early education.",
            options: ["do", "make", "give", "play"],
            answer: ["play"],
            explanation: "The collocation is 'play a role (in)' or 'play a part (in)'.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q5",
            type: "multiple-choice",
            prompt: "It is ______ unlikely that fossil fuels will be replaced within a decade.",
            options: ["strongly", "highly", "deeply", "heavily"],
            answer: ["highly"],
            explanation:
              "'Highly' collocates with 'unlikely', 'likely', 'effective' and 'successful'. 'Strongly' goes with verbs such as 'recommend'; 'deeply' with feelings; 'heavily' with 'dependent' or 'polluted'.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q6",
            type: "multiple-choice",
            prompt: "Farmers are struggling to ______ the growing demand for organic food.",
            options: ["reach", "meet", "fill", "catch"],
            answer: ["meet"],
            explanation: "'Meet demand', 'meet a need', 'meet a target' and 'meet a deadline' all use the same verb.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q7",
            type: "multiple-choice",
            prompt: "The campaign aims to ______ awareness of mental health problems.",
            options: ["rise", "lift", "raise", "grow"],
            answer: ["raise"],
            explanation:
              "'Raise awareness' is the collocation. 'Rise' is intransitive (awareness rises) and cannot take an object.",
            tag: "vocab.collocation",
          },
          {
            id: "w1d5-i1-q8",
            type: "sentence-completion",
            prompt: "The ______ of the rainforest has accelerated in recent years. (DESTROY)",
            answer: ["destruction"],
            maxWords: 1,
            explanation: "A noun is needed after 'The'. 'Destroy' becomes 'destruction' (not 'destroyment').",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-i1-q9",
            type: "sentence-completion",
            prompt: "Tourism is ______ important to the island. (ECONOMY)",
            answer: ["economically"],
            maxWords: 1,
            explanation:
              "The gap modifies the adjective 'important', so an adverb is required: 'economically'. ('Economical' means 'not wasteful' and is a different word.)",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-i1-q10",
            type: "sentence-completion",
            prompt: "Several species of frog are in danger of ______. (EXTINCT)",
            answer: ["extinction"],
            maxWords: 1,
            explanation: "After the preposition 'of' a noun is needed. The noun from 'extinct' is 'extinction'.",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-i1-q11",
            type: "sentence-completion",
            prompt: "The new policy proved highly ______ in reducing waste. (EFFECT)",
            answer: ["effective"],
            maxWords: 1,
            explanation: "'Proved' is followed by an adjective here, and 'highly' modifies it: 'highly effective'.",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-i1-q12",
            type: "sentence-completion",
            prompt: "There is little ______ evidence to support the claim. (SCIENCE)",
            answer: ["scientific"],
            maxWords: 1,
            explanation: "An adjective is needed before the noun 'evidence'. The adjective from 'science' is 'scientific'.",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-i1-q13",
            type: "sentence-completion",
            prompt: "Young children need constant ______ from their teachers. (ENCOURAGE)",
            answer: ["encouragement"],
            maxWords: 1,
            explanation: "The adjective 'constant' must be followed by a noun: 'encouragement', which is uncountable.",
            tag: "vocab.word-form",
          },
          {
            id: "w1d5-i1-q14",
            type: "multiple-choice",
            prompt: "Which sentence is closest in meaning to 'The scheme was abandoned'?",
            options: [
              "The plan was given up",
              "The plan was postponed",
              "The plan was criticised",
              "The plan was completed",
            ],
            answer: ["The plan was given up"],
            explanation: "'Abandon' means to stop doing something before it is finished, which is 'give up'. 'Postponed' means delayed, not ended.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w1d5-i1-q15",
            type: "multiple-choice",
            prompt: "Which phrase is closest in meaning to 'a widespread belief'?",
            options: [
              "an opinion held by many people",
              "a view that is becoming less common",
              "a belief with strong evidence behind it",
              "an idea found only among experts",
            ],
            answer: ["an opinion held by many people"],
            explanation: "'Widespread' means existing among many people or over a large area. It says nothing about evidence or expertise.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w1d5-i1-q16",
            type: "multiple-choice",
            prompt: "Which sentence is closest in meaning to 'Costs have soared'?",
            options: [
              "Prices have remained stable",
              "Prices have risen dramatically",
              "Prices have risen slightly",
              "Prices have begun to fall",
            ],
            answer: ["Prices have risen dramatically"],
            explanation: "'Soar' means to rise quickly and by a large amount. 'Risen slightly' has the right direction but the wrong degree.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w1d5-i1-q17",
            type: "multiple-choice",
            prompt: "Which phrase is closest in meaning to 'scarce resources'?",
            options: [
              "materials that are expensive",
              "supplies that are of poor quality",
              "supplies that are in short supply",
              "materials that are widely available",
            ],
            answer: ["supplies that are in short supply"],
            explanation: "'Scarce' means not available in sufficient quantity. Scarce things are often expensive, but that is a consequence, not the meaning.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w1d5-i1-q18",
            type: "multiple-choice",
            prompt: "Which sentence is closest in meaning to 'The findings were inconclusive'?",
            options: [
              "The results were surprising",
              "The results were incorrect",
              "The results were not published",
              "The results did not give a clear answer",
            ],
            answer: ["The results did not give a clear answer"],
            explanation: "'Inconclusive' means not leading to a definite result or decision. It does not mean wrong.",
            tag: "vocab.paraphrase",
          },
        ],
      },
    ],
    errorReview: [
      "Choosing 'do' or 'make' by translating from another language instead of recalling the English chunk.",
      "Confusing 'rise' (no object) with 'raise' (takes an object).",
      "Supplying the wrong part of speech because the grammar around the gap was not checked first.",
      "Inventing a regular-looking form such as 'destroyment' or 'economical important'.",
      "Accepting a paraphrase with the right topic but the wrong degree or direction ('risen slightly' for 'soared').",
      "Recording new vocabulary as isolated words with a translation and no collocates.",
    ],
    completionCriteria: [
      "Complete the eighteen diagnostic questions in 15 minutes or less and record a score for each of the three tags.",
      "Score at least 14 out of 18, or list the tags below 70% as priorities.",
      "Write five notebook entries in the chunk format shown in the lesson, each with your own example sentence.",
    ],
    tags: ["vocab.collocation", "vocab.word-form", "vocab.paraphrase"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w1d6",
    week: 1,
    day: 6,
    title: "Writing and Speaking baseline",
    skill: "writing",
    minutes: 150,
    objective:
      "Produce a timed Task 2 essay and a recorded three-part Speaking interview, and assess each against the four public criteria to obtain a baseline.",
    concept: [
      { type: "h", text: "Why a baseline, and how to make it honest" },
      {
        type: "p",
        text: "Writing and Speaking are marked by trained examiners using band descriptors, so there is no answer key. What you can do alone is produce a sample under real conditions, keep it, and examine it against the public criteria. The same sample becomes the yardstick against which you judge later work. Write by hand or type according to the test format you will sit, set a timer, and do not use a dictionary, a spell checker or notes.",
      },
      { type: "h", text: "The Task 2 essay" },
      {
        type: "list",
        items: [
          "Time: 40 minutes. Length: at least 250 words; about 270 to 300 is enough to develop ideas without rushing.",
          "First five minutes: analyse the question. Underline the topic, the specific issue and the instruction (discuss both views, to what extent, causes and solutions). Decide your position and two or three main ideas.",
          "Introduction: paraphrase the issue and state your position or outline what you will discuss.",
          "Body paragraphs: one central idea each, stated in a topic sentence, then explained and supported with a reason, a consequence or an example.",
          "Conclusion: restate your position in new words. Add no new ideas.",
          "Last three minutes: check articles, subject-verb agreement, verb tenses and spelling.",
        ],
      },
      { type: "h", text: "The Speaking interview" },
      {
        type: "p",
        text: "Record yourself on a phone or computer. In Part 1 answer each question in two to four sentences: a direct answer, a reason and a detail. In Part 2 take exactly one minute to make notes, then speak for up to two minutes without stopping. In Part 3 give longer answers that state an opinion, explain it and consider another side or an example. Do not write out answers in advance and do not re-record.",
      },
      { type: "h", text: "Self-assessment against the criteria" },
      {
        type: "table",
        headers: ["Criterion", "Question to ask about your own sample"],
        rows: [
          ["Task Response (Writing)", "Did I answer every part of the question, with a clear position that never wavers and ideas that are extended, not just listed?"],
          ["Coherence and Cohesion (Writing)", "Does each paragraph have one clear central idea? Could a reader follow the argument if every linking word were deleted?"],
          ["Lexical Resource (both)", "Did I use precise topic vocabulary and natural collocations? How many spelling or word-form errors can I find?"],
          ["Grammatical Range and Accuracy (both)", "What proportion of my sentences is completely free of error? Did I use a mix of simple and complex sentences?"],
          ["Fluency and Coherence (Speaking)", "Did I keep going without long pauses, without repeating myself and without losing the thread?"],
          ["Pronunciation (Speaking)", "Would a listener understand every word the first time? Do I stress key words and group words into natural chunks?"],
        ],
      },
      {
        type: "tip",
        text: "Do not try to award yourself a band; self-estimates are unreliable. Instead, collect evidence: count error-free sentences, count pauses longer than three seconds, list every repeated word. Evidence can be compared from week to week; an impression cannot.",
      },
      {
        type: "example",
        text: "Evidence note: 'Essay: 263 words, 14 sentences, 8 error-free (57%). Article errors x4, agreement x2. Paragraph 3 has two unrelated ideas. Speaking Part 2: stopped at 1 min 20 s; five pauses over three seconds; said \"good\" nine times.'",
      },
    ],
    workedExamples: [
      {
        title: "Analysing a Task 2 question",
        body: "Question: 'In many cities, old buildings are being demolished to make way for modern ones. Do the advantages of this development outweigh the disadvantages?'",
        explanation:
          "Topic: urban redevelopment. Specific issue: replacing old buildings with modern ones in cities, not building in general. Instruction: weigh advantages against disadvantages and reach a judgement. An answer that lists advantages and disadvantages without saying which is greater has not fully responded, and an answer about tourism or housing in general has drifted from the specific issue. Decide the judgement before writing a word.",
      },
      {
        title: "Developing a body paragraph",
        body: "Weak: 'Public transport is good for the environment. It is also cheap. Many people use it. Governments should improve it.'\nStronger: 'The main benefit of investing in public transport is environmental. A single bus can replace forty cars, so each passenger is responsible for a fraction of the emissions of a driver travelling alone. In cities where frequent services have been introduced, traffic in the centre has fallen and air quality has improved as a result.'",
        explanation:
          "The weak version contains four separate ideas and develops none of them, which limits Task Response and Coherence. The stronger version states one central idea in its first sentence, explains the mechanism (one bus replaces many cars) and gives a consequence. It also shows range: a relative clause, 'so' for result, and the present perfect.",
      },
      {
        title: "Extending a Part 1 answer",
        body: "Question: 'Do you enjoy cooking?'\nShort: 'Yes, I do. I like it.'\nExtended: 'Yes, I do, although I don't get much time for it during the week. At weekends I like trying out new recipes, especially spicy dishes, because it helps me switch off after work.'",
        explanation:
          "The extended answer follows a simple pattern: direct answer, qualification, detail, reason. It takes about ten seconds, which is right for Part 1, and it gives the examiner evidence of vocabulary ('trying out recipes', 'switch off') and grammar ('although', 'because'). The short answer is accurate but gives the examiner nothing to assess.",
      },
    ],
    guided: [
      {
        id: "w1d6-g1",
        title: "Which criterion?",
        instructions:
          "Each item is a comment an examiner might make about a piece of writing or a speaking performance. Choose the criterion it belongs to.",
        questions: [
          {
            id: "w1d6-g1-q1",
            type: "multiple-choice",
            prompt: "Writing: 'The essay discusses only one of the two views in the question.'",
            options: ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"],
            answer: ["Task Response"],
            explanation: "Addressing all parts of the task is the core of Task Response.",
            tag: "writing.criteria",
          },
          {
            id: "w1d6-g1-q2",
            type: "multiple-choice",
            prompt: "Writing: 'Paragraph 2 contains three unrelated points and has no clear central topic.'",
            options: ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"],
            answer: ["Coherence and Cohesion"],
            explanation: "Paragraphing and the logical organisation of ideas within paragraphs belong to Coherence and Cohesion.",
            tag: "writing.task2-structure",
          },
          {
            id: "w1d6-g1-q3",
            type: "multiple-choice",
            prompt: "Writing: 'Frequent errors such as \"make a research\" and \"economical growth\".'",
            options: ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"],
            answer: ["Lexical Resource"],
            explanation: "These are errors of collocation and word formation, which fall under Lexical Resource.",
            tag: "writing.criteria",
          },
          {
            id: "w1d6-g1-q4",
            type: "multiple-choice",
            prompt: "Writing: 'Almost all sentences are simple; subordinate clauses are rare and often faulty.'",
            options: ["Task Response", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"],
            answer: ["Grammatical Range and Accuracy"],
            explanation: "The comment concerns the variety of sentence structures and their accuracy.",
            tag: "writing.criteria",
          },
          {
            id: "w1d6-g1-q5",
            type: "multiple-choice",
            prompt: "Speaking: 'Speech is often flat, and misplaced word stress sometimes makes words hard to recognise.'",
            options: ["Fluency and Coherence", "Lexical Resource", "Grammatical Range and Accuracy", "Pronunciation"],
            answer: ["Pronunciation"],
            explanation: "Stress, rhythm, intonation and intelligibility are assessed under Pronunciation.",
            tag: "speaking.criteria",
          },
          {
            id: "w1d6-g1-q6",
            type: "multiple-choice",
            prompt: "Speaking: 'The candidate hesitates frequently and repeats the same phrases while searching for ideas.'",
            options: ["Fluency and Coherence", "Lexical Resource", "Grammatical Range and Accuracy", "Pronunciation"],
            answer: ["Fluency and Coherence"],
            explanation: "Hesitation, repetition and the ability to keep going are described under Fluency and Coherence.",
            tag: "speaking.criteria",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d6-i1",
        title: "Writing baseline: Task 2",
        instructions:
          "Set a timer for 40 minutes. Write without a dictionary or spell checker. When the time is up, stop, and then complete the self-assessment task.",
        questions: [
          {
            id: "w1d6-i1-t1",
            type: "open-writing",
            prompt:
              "Some people believe that university education should be free for all students. Others think that students should pay for their own studies. Discuss both views and give your own opinion. Write at least 250 words.",
            guidance: [
              "Task Response: have you discussed BOTH views and stated your own opinion clearly, in the introduction or conclusion and consistently throughout?",
              "Coherence and Cohesion: does each body paragraph have one central idea in a topic sentence, followed by explanation and support?",
              "Lexical Resource: underline every collocation you are unsure of and every word you may have misspelt; check them only after you have finished.",
              "Grammatical Range and Accuracy: count your sentences and count those with no error at all. Record the percentage.",
              "Count your words. An answer under 250 words is unlikely to develop its ideas fully.",
            ],
            modelAnswer: `Whether the state or the student should pay for a degree is a question every country with a university system has to answer. Although there are sound reasons for asking graduates to contribute, I believe that the fairest arrangement is one in which tuition is free at the point of entry and the cost is recovered later from those who benefit most.

Those who favour fees argue that graduates are the main beneficiaries of higher education. On average they earn considerably more over a lifetime than people who start work at eighteen, so it seems unreasonable to ask taxpayers on modest incomes, many of whom never attended university, to fund that advantage. Fees may also encourage students to choose their courses carefully and to take their studies seriously, since they have invested their own money.

Supporters of free tuition reply that society as a whole gains from an educated population. Doctors, engineers and teachers provide services that everyone uses, and countries with more graduates tend to be more productive. More importantly, the prospect of a large debt deters talented young people from poorer families, who are more cautious about borrowing than their wealthier peers. When this happens, places go to those who can pay rather than to those who are most able, which is both unjust and wasteful.

In my view, the second argument is the stronger, but the first cannot be ignored. A sensible compromise is to charge nothing in advance and to collect a contribution through the tax system once a graduate's income passes a certain level. This protects access while ensuring that those who profit most from their degree pay something back.

In conclusion, while graduates should contribute to the cost of their education, they should do so after they have benefited, not before they have begun.`,
            minWords: 250,
            tag: "writing.task2-structure",
          },
          {
            id: "w1d6-i1-t2",
            type: "open-writing",
            prompt:
              "Self-assessment. Reread your essay once and write an evidence note of 60 to 100 words: word count, number of sentences, number of error-free sentences, your three most frequent error types, and one paragraph-level weakness.",
            guidance: [
              "Report evidence, not a band estimate.",
              "Compare your error types with your weak tags from the Day 4 grammar diagnostic. Which appear in both?",
              "Compare your essay with the model: does every body paragraph in yours develop a single idea as fully?",
              "Keep this note. You will repeat the same count on later essays.",
            ],
            minWords: 60,
            tag: "writing.criteria",
          },
        ],
      },
      {
        id: "w1d6-i2",
        title: "Speaking baseline: Parts 1 to 3",
        instructions:
          "Record all three parts in one sitting without stopping the recording. Then listen back once and complete the final task.",
        questions: [
          {
            id: "w1d6-i2-t1",
            type: "open-speaking",
            prompt:
              "Part 1. Answer each question aloud in two to four sentences. (1) Do you work or are you a student? (2) What do you enjoy most about it? (3) How do you usually spend your evenings? (4) Do you prefer reading on paper or on a screen? Why? (5) How often do you visit parks or green spaces? (6) Has the area where you live changed much in recent years?",
            guidance: [
              "Give a direct answer first, then a reason and one detail.",
              "Aim for about 10 to 20 seconds per answer; do not give one-word answers or long speeches.",
              "Fluency and Coherence: did you answer without long pauses?",
              "Grammar: did you use the correct tense for habits (present simple) and for change (present perfect)?",
            ],
            seconds: 240,
            tag: "speaking.part1",
          },
          {
            id: "w1d6-i2-t2",
            type: "open-speaking",
            prompt:
              "Part 2. Take one minute to make notes, then speak for one to two minutes. Describe a skill you would like to learn. You should say: what the skill is, why you want to learn it, how you would learn it, and explain how it would be useful to you.",
            guidance: [
              "Use the one minute to note key words for each bullet point, not full sentences.",
              "Keep speaking until two minutes have passed; if you finish early, add an example or a comparison.",
              "Listen back for pauses longer than three seconds and for repeated words.",
              "Did you cover all four points on the card?",
            ],
            seconds: 120,
            tag: "speaking.part2",
          },
          {
            id: "w1d6-i2-t3",
            type: "open-speaking",
            prompt:
              "Part 3. Answer each question in four to six sentences. (1) Why do some adults find it harder than children to learn new skills? (2) Should employers pay for their staff to learn skills that are not directly related to their jobs? (3) How has technology changed the way people learn practical skills? (4) Do you think some skills that are important today will be unnecessary in the future?",
            guidance: [
              "Structure: opinion, reason, example or consequence, and where possible another point of view.",
              "Lexical Resource: did you use topic vocabulary precisely, or rely on 'good', 'bad' and 'important'?",
              "Grammatical Range: did you use conditionals, comparatives or relative clauses?",
              "Pronunciation: would a listener understand every word at the first hearing?",
            ],
            seconds: 300,
            tag: "speaking.part3",
          },
          {
            id: "w1d6-i2-t4",
            type: "open-writing",
            prompt:
              "Listen to your Part 2 recording and write down exactly what you said in the first 45 seconds, including repetitions and fillers. Then note the length of your talk, the number of pauses over three seconds, and any grammar errors you can hear.",
            guidance: [
              "Transcribing your own speech is the most reliable way to find habitual errors.",
              "Mark each error by criterion: fluency, vocabulary, grammar or pronunciation.",
              "Choose one habit to change next week, for example replacing a filler or completing every sentence you start.",
            ],
            tag: "speaking.criteria",
          },
        ],
      },
    ],
    errorReview: [
      "Starting to write without deciding a position, so that the essay's view shifts or never appears.",
      "Discussing only the view you agree with when the question says 'discuss both views'.",
      "Listing many ideas in one paragraph without explaining or supporting any of them.",
      "Finishing under 250 words because too much time went on the introduction.",
      "Giving one-sentence answers in Speaking Part 1 or stopping after one minute in Part 2.",
      "Estimating a band for yourself instead of recording countable evidence.",
    ],
    completionCriteria: [
      "Write a Task 2 essay of at least 250 words within 40 minutes, with no reference tools.",
      "Record Parts 1, 2 and 3 in a single sitting, with a Part 2 talk of at least 90 seconds.",
      "Complete both self-assessment notes with counts (error-free sentences, pauses, error types).",
      "Score at least 5 out of 6 on the criteria-matching exercise.",
    ],
    tags: [
      "writing.task2-structure",
      "writing.criteria",
      "speaking.part1",
      "speaking.part2",
      "speaking.part3",
      "speaking.criteria",
    ],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w1d7",
    week: 1,
    day: 7,
    title: "Weekly mock and review",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Sit this week's mock under exam conditions and classify every lost mark by cause so that next week's study addresses the real reasons for error.",
    concept: [
      { type: "h", text: "Sitting the mock properly" },
      {
        type: "p",
        text: "A mock tells you something only if the conditions match the test. Small comforts, such as a paused recording, a quick look at a dictionary or five extra minutes, produce a score that you cannot reproduce on the day and hide the very problems you need to see.",
      },
      {
        type: "list",
        items: [
          "Sit Listening, Reading and Writing in one session, in that order, with no more than a brief pause between papers. Tiredness in the Writing paper is part of what you are measuring.",
          "Listening: play each recording once, without pausing. If you are practising for the paper test, allow yourself 10 minutes afterwards to transfer answers.",
          "Reading: 60 minutes on a visible timer, including the recording of answers. Stop when the timer stops.",
          "Writing: 60 minutes for both tasks; no dictionary or spell checker.",
          "Put your phone out of reach and tell others not to interrupt you.",
          "Answer every question. An empty space can never earn a mark; a guess sometimes will.",
        ],
      },
      { type: "h", text: "After the mock: a three-step review" },
      {
        type: "list",
        items: [
          "Step 1. Mark your answers, noting only which are wrong. Do not read the correct answers yet.",
          "Step 2. Attempt each wrong question again with no time limit. A question you now get right was lost to time or pressure; one you still get wrong reveals a gap in skill or language.",
          "Step 3. Read the explanations and give each error one cause from the table below.",
        ],
      },
      {
        type: "table",
        headers: ["Cause", "How to recognise it", "What to do about it"],
        rows: [
          ["Location", "You were reading or listening to the wrong part", "Practise skimming, paragraph mapping and using signpost words"],
          ["Question misread", "You answered a different question or ignored the instruction", "Underline the instruction and key words before answering"],
          ["Language gap", "You did not know a word or did not recognise a paraphrase", "Record the item as a chunk and review it by retrieval"],
          ["Trap", "You took a distractor, or confused FALSE with NOT GIVEN", "Study the trap type; demand proof from the text"],
          ["Mechanical", "You knew the answer but lost it to spelling, a plural, the word limit or transfer", "Adopt a fixed checking routine"],
          ["Time", "You ran out of time or rushed the final questions", "Set a time limit per passage and move on when it expires"],
        ],
      },
      {
        type: "p",
        text: "Count the errors in each category. The largest category, not the lowest-scoring module, is your priority. Then write no more than two specific actions for the coming week, for example: 'Check every completion answer against the word limit before moving on' or 'Spend no more than 20 minutes on Passage 1'.",
      },
      {
        type: "tip",
        text: "Mechanical errors are the cheapest marks to recover. If more than a quarter of your errors are mechanical, a checking routine will improve your score faster than any amount of new vocabulary.",
      },
      {
        type: "example",
        text: "Error log line: 'Reading Q17, TFNG, answered FALSE, key NOT GIVEN. Second attempt: still FALSE. Cause: trap. The passage mentioned the topic but made no comparison. Action: for every FALSE, underline the contradicting words.'",
      },
    ],
    workedExamples: [
      {
        title: "Classifying a Listening error",
        body: "Question: 'Collection time: ______'. The candidate wrote '9.00'. The speakers said: 'Is nine o'clock all right?' 'We don't open until half past nine at weekends, I'm afraid.' 'Half past nine, then.'",
        explanation:
          "The candidate understood every word but stopped listening after the first time that was mentioned. This is a trap error: the first candidate answer was rejected by the second speaker. The action is to keep listening until the speakers agree or the topic changes, not to learn more vocabulary.",
      },
      {
        title: "Using the second attempt to separate time from skill",
        body: "In the timed Reading paper a candidate gets Questions 36 to 40 wrong. Untimed, she answers four of the five correctly.",
        explanation:
          "Four of the five errors were caused by time, not by difficulty: with enough minutes she could do them. Only one reflects a real gap. Her priority is pacing in Passages 1 and 2 so that Passage 3 receives a full 20 minutes. Without the second attempt she might have wrongly concluded that Passage 3 was beyond her.",
      },
      {
        title: "Turning a count into an action",
        body: "A candidate's error log for one mock shows: mechanical 6, trap 4, language gap 2, time 1, location 1, question misread 0.",
        explanation:
          "Six of fourteen errors are mechanical, so the first action is a checking routine: reread each completion answer for spelling, plural endings and the word limit. The second is to study distractor patterns, since traps account for four more. Together these two actions address ten of the fourteen lost marks.",
      },
    ],
    guided: [
      {
        id: "w1d7-g1",
        title: "Name the cause",
        instructions: "Read each description of a lost mark and choose the most likely cause.",
        questions: [
          {
            id: "w1d7-g1-q1",
            type: "multiple-choice",
            prompt: "You heard the word 'accommodation' clearly but wrote 'accomodation'.",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Mechanical"],
            explanation: "You understood and identified the right answer; the mark was lost to spelling alone.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-g1-q2",
            type: "multiple-choice",
            prompt: "The instruction said 'Choose TWO letters', and you chose one.",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Question misread"],
            explanation: "The error came from not reading the instruction, not from the text or the recording.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-g1-q3",
            type: "multiple-choice",
            prompt: "You wrote 'Tuesday'. The speaker went on: 'No, sorry, make that Wednesday.'",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Trap"],
            explanation: "The first answer was a distractor that the speaker corrected. You stopped listening too early.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-g1-q4",
            type: "multiple-choice",
            prompt: "You left the last five Reading questions unanswered because Passage 2 took 28 minutes.",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Time"],
            explanation: "The questions were never attempted. The cause is pacing, and blanks should in any case have been filled with guesses.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-g1-q5",
            type: "multiple-choice",
            prompt:
              "The passage said water was 'scarce'; the statement said it was 'in short supply'. You found the sentence but answered NOT GIVEN because you did not connect the two.",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Language gap"],
            explanation: "You were in the right place but did not recognise the paraphrase, which is a vocabulary problem.",
            tag: "strategy.error-analysis",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w1d7-i1",
        title: "Mock procedure and error analysis",
        instructions:
          "Sit this week's mock first. Then answer Questions 1 to 8 and complete the written review task using your own results.",
        questions: [
          {
            id: "w1d7-i1-q1",
            type: "multiple-choice",
            prompt: "Which arrangement is closest to exam conditions?",
            options: [
              "Listening today, Reading tomorrow and Writing at the weekend, each timed",
              "Listening, Reading and Writing in one timed session, with recordings played once",
              "All papers in one session, pausing the recording when a section is difficult",
              "All papers in one session, with a dictionary available for the Writing paper only",
            ],
            answer: ["Listening, Reading and Writing in one timed session, with recordings played once"],
            explanation:
              "The real test runs the three written papers together with no pausing and no reference tools. Any other arrangement removes fatigue or pressure and gives a score you cannot rely on.",
            tag: "strategy.mock-conditions",
          },
          {
            id: "w1d7-i1-q2",
            type: "multiple-choice",
            prompt: "You got a question wrong under time pressure but right at your untimed second attempt. What does this suggest?",
            options: [
              "The answer key is probably wrong",
              "You have a vocabulary gap",
              "The mark was lost to time or pressure, not to a lack of skill",
              "The question type should be avoided",
            ],
            answer: ["The mark was lost to time or pressure, not to a lack of skill"],
            explanation:
              "The second attempt shows you can do the question. The remedy is pacing and calm procedure, not more study of the content.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-i1-q3",
            type: "multiple-choice",
            prompt:
              "You got a question wrong in both attempts. The explanation shows that the answer depended on the word 'deteriorate', which you did not know. What is the cause?",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Language gap"],
            explanation: "More time did not help, and the obstacle was an unknown word. Record it with its collocates ('conditions deteriorate', 'deteriorate rapidly').",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-i1-q4",
            type: "multiple-choice",
            prompt: "During the Listening paper you realise you have missed the answer to Question 14. What should you do?",
            options: [
              "Try to remember what was said until you recover it",
              "Leave it, focus on Question 15 and guess Question 14 at the end",
              "Stop the recording and replay the last minute",
              "Leave Question 14 blank on the answer sheet",
            ],
            answer: ["Leave it, focus on Question 15 and guess Question 14 at the end"],
            explanation:
              "The recording does not wait. Thinking about a missed answer usually costs the next one too. A guess entered later costs nothing, whereas a blank cannot score.",
            tag: "strategy.mock-conditions",
          },
          {
            id: "w1d7-i1-q5",
            type: "multiple-choice",
            prompt: "Five minutes of the Reading paper remain and six questions are unanswered. What is the best use of the time?",
            options: [
              "Read the rest of the passage carefully from the beginning",
              "Enter a best guess for all six, then use what is left on the most promising ones",
              "Concentrate on one question and get it right",
              "Go back and check the answers to Passage 1",
            ],
            answer: ["Enter a best guess for all six, then use what is left on the most promising ones"],
            explanation:
              "There is no penalty for wrong answers and no extra time, so every space should be filled first. Any remaining time can then improve individual guesses.",
            tag: "strategy.mock-conditions",
          },
          {
            id: "w1d7-i1-q6",
            type: "multiple-choice",
            prompt: "Your error log shows that 9 of 14 lost marks were mechanical. What should be your first priority next week?",
            options: [
              "Learning more academic vocabulary",
              "Reading faster",
              "A fixed routine for checking spelling, plurals and word limits",
              "Doing more full mock tests",
            ],
            answer: ["A fixed routine for checking spelling, plurals and word limits"],
            explanation:
              "Mechanical errors are answers you already knew. A checking routine recovers them directly; the other options address problems that the log shows are smaller.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-i1-q7",
            type: "multiple-choice",
            prompt: "Why should the Writing paper in a mock follow straight after Reading?",
            options: [
              "Because the Reading passages supply ideas for the essay",
              "Because tiredness is part of the real test and affects accuracy",
              "Because Writing is marked together with Reading",
              "Because it leaves more time for Speaking",
            ],
            answer: ["Because tiredness is part of the real test and affects accuracy"],
            explanation:
              "On test day Writing comes after about an hour and a half of concentrated work. A mock essay written fresh on another day overstates what you can do.",
            tag: "strategy.mock-conditions",
          },
          {
            id: "w1d7-i1-q8",
            type: "multiple-choice",
            prompt:
              "You chose a paragraph heading because it contained a word that appeared in the paragraph, but the paragraph's main idea was different. What is the cause?",
            options: ["Location", "Question misread", "Language gap", "Trap", "Mechanical", "Time"],
            answer: ["Trap"],
            explanation:
              "A heading that repeats a word from a minor detail is a designed distractor. You were in the right paragraph and understood the words, so the cause is the trap, not location or language.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w1d7-i1-t1",
            type: "open-writing",
            prompt:
              "Write your Week 1 review (80 to 120 words): your raw Listening and Reading scores, the number of errors in each of the six cause categories, your largest category, and exactly two actions for next week.",
            guidance: [
              "Base every figure on your marked mock, including the untimed second attempt.",
              "Actions must be specific and observable, for example 'reread each completion answer against the word limit', not 'be more careful'.",
              "Add one line on Writing: the commonest error type you found in your mock essay.",
              "Keep the review; you will compare it with next week's.",
            ],
            minWords: 80,
            tag: "strategy.error-analysis",
          },
        ],
      },
    ],
    errorReview: [
      "Pausing or replaying the Listening recording during a mock.",
      "Reading the correct answers before attempting the wrong questions a second time.",
      "Looking only at the total score and not at the cause of each lost mark.",
      "Treating every error as a vocabulary problem when many are mechanical or caused by traps.",
      "Leaving blanks on the answer sheet when time runs out.",
      "Setting vague goals such as 'improve reading' instead of two specific actions.",
    ],
    completionCriteria: [
      "Complete the Listening, Reading and Writing papers of the mock in one timed sitting.",
      "Classify every wrong Listening and Reading answer into one of the six causes after an untimed second attempt.",
      "Score at least 7 out of 8 on the error-analysis questions.",
      "Write a review naming your largest error category and two specific actions for Week 2.",
    ],
    tags: ["strategy.error-analysis", "strategy.mock-conditions"],
  },
];
