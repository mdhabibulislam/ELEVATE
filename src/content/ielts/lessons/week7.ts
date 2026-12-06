import type { Lesson } from "../../types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

const W7D1_HEADINGS = [
  "Seeds that cannot survive the standard method",
  "The danger of samples that are too narrow",
  "How maintenance can alter a collection",
  "Cut off from change and from companion species",
  "The rising cost of building new facilities",
  "A proposal to replace reserves with freezers",
  "Why tropical forests are disappearing",
];

export const week7: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w7d1",
    week: 7,
    day: 1,
    title: "Timed Reading Drill: One Hard Passage in 18 Minutes",
    skill: "reading",
    minutes: 120,
    objective:
      "Complete a demanding passage with mixed question types in 18 minutes using a fixed pacing routine, then classify every error with a structured post-mortem.",
    concept: [
      {
        type: "p",
        text: "Academic Reading gives you 60 minutes for three passages and 40 questions, and your answers must already be on the answer sheet when time is called: there is no extra transfer time. The third passage is normally the hardest, so many strong candidates plan roughly 17, 20 and 23 minutes. Training on a hard passage in 18 minutes builds a margin that you can spend on test day when a passage turns out to be slower than expected.",
      },
      { type: "h", text: "The 18-minute routine" },
      {
        type: "list",
        items: [
          "Minutes 0-2: read the title, the first sentence of each paragraph and the question types. Write a two-to-four-word label beside each paragraph. Do not try to understand every detail.",
          "Minutes 2-15: answer. Start with question types that follow the order of the text (True/False/Not Given, sentence and summary completion). Leave whole-passage types (headings, global multiple choice) until you have travelled through the text once.",
          "Minutes 15-17: return to flagged questions only. Do not re-check answers you were sure of.",
          "Minutes 17-18: fill every blank, check copied spellings letter by letter and check each word limit.",
        ],
      },
      { type: "h", text: "The 90-second rule" },
      {
        type: "p",
        text: "Every question is worth one mark, so a question that has already cost 90 seconds is a bad investment. Write your best guess, put a small mark beside it and move on. When you return with fresh eyes, the answer is often obvious; if it is not, you have lost nothing because the guess is already recorded.",
      },
      {
        type: "tip",
        text: "Write the clock time at which you should finish (start time plus 18 minutes) at the top of the page before you begin. Checking against a fixed finishing time is faster than calculating minutes used.",
      },
      { type: "h", text: "The post-mortem" },
      {
        type: "p",
        text: "Marking gives you a score; the post-mortem gives you the reason. Before reading any explanation, re-attempt each wrong question with no time limit. If you now get it right, the cause was time or pressure. If you are still wrong, the cause is comprehension or technique. Then give each error exactly one label from the table.",
      },
      {
        type: "table",
        headers: ["Label", "What happened", "Next action"],
        rows: [
          ["Location", "You read the wrong part of the text", "Practise paragraph labelling; scan for names, numbers and rare nouns"],
          ["Paraphrase", "You did not recognise that the text and question said the same thing", "Add the pair to your paraphrase list"],
          ["Logic", "You confused FALSE with NOT GIVEN, or missed a qualifier such as 'some' or 'only'", "Underline qualifiers in the statement before reading the text"],
          ["Instructions", "Too many words, wrong form, misspelt copy", "Final-minute check routine"],
          ["Time", "Right when untimed, wrong or blank when timed", "Apply the 90-second rule more strictly"],
          ["Vocabulary", "A key word in the text was unknown", "Record the word with its sentence; practise guessing from context"],
        ],
      },
      {
        type: "p",
        text: "One labelled error is worth more than ten unexamined ones. Three errors with the same label in a week is a pattern, and patterns are what you train out before the test.",
      },
    ],
    workedExamples: [
      {
        title: "Reading a pacing log",
        body: "A candidate records the clock at four points during an 18-minute drill:\nSkim finished: 3:10\nQuestions 1-7 (TFNG, completion) finished: 9:40\nQuestions 8-11 (headings) finished: 16:50\nQuestions 12-13 (multiple choice): not attempted carefully, guessed at 17:55\nScore: 9/13. Both multiple-choice guesses were wrong, and two headings were wrong.",
        explanation:
          "The skim overran by about a minute, but the real loss is the headings block: more than seven minutes for four questions, almost two minutes each. The two multiple-choice errors should be labelled Time, not Comprehension, because they were never properly attempted. The fix is not 'read faster'; it is to label paragraphs during the skim so that headings can be matched from the labels, and to cap the headings block at five minutes.",
      },
      {
        title: "Post-mortem of one wrong answer",
        body: "Text: 'Although the dam reduced flooding downstream, it did so at the expense of the fisheries on which several villages relied.'\nStatement: 'The dam had no negative effects downstream.'\nCandidate's answer: TRUE. Correct answer: FALSE.",
        explanation:
          "The candidate stopped reading at 'reduced flooding', which sounds positive, and did not process the main clause. 'At the expense of the fisheries' is a negative effect, so the statement is contradicted. Label: Logic. Rule for the mistake notebook: 'When a sentence opens with Although or While, the answer is usually decided by the main clause, so I must read to the full stop before choosing.'",
      },
      {
        title: "Choosing the order of question types",
        body: "A passage has: Questions 1-4 matching headings, Questions 5-9 True/False/Not Given, Questions 10-13 summary completion covering the final two paragraphs.\nOrder chosen: skim and label (2 min) -> 5-9 -> 10-13 -> 1-4.",
        explanation:
          "True/False/Not Given and completion items follow the order of the text, so answering them forces one careful pass through the passage. By the time the candidate reaches the headings, each paragraph has been read and labelled, and the headings can be matched largely from the labels. Doing headings first would mean reading every paragraph twice.",
      },
    ],
    guided: [
      {
        id: "w7d1-g1",
        title: "Warm-up passage: Reading the Rings",
        instructions:
          "Allow 9 minutes. Skim and label the paragraphs in one minute, then answer. For the completion item, use ONE WORD ONLY from the passage. The last question is about time management, not about the passage.",
        passage: `A. Trees in seasonal climates add a layer of wood each year, and the width of that layer reflects the conditions under which it formed. In a favourable year the ring is broad; in a year of drought or cold it is narrow. By measuring sequences of rings and matching their patterns between living trees, old buildings and timber preserved in bogs, researchers have assembled continuous records that in some regions stretch back several thousand years.

B. The method is less straightforward than it sounds. A ring records whatever limited growth in that particular place, and the limiting factor is not always the same. Near the upper edge of a mountain forest, growth is held back chiefly by summer temperature; on a dry lowland slope, it is rainfall that matters. Researchers therefore select their sites deliberately, favouring trees under stress from a single factor, because a comfortable tree growing in deep soil beside a stream tells them very little.

C. Age introduces a further complication. A young tree lays down wide rings simply because its trunk is thin, and the rings narrow as the trunk expands, whatever the weather. This trend has to be removed statistically before any climatic signal can be read, and the removal is a matter of judgement: too little correction leaves the age effect in place, while too much can erase precisely the slow, century-long changes in climate that researchers most want to detect.

D. For these reasons, tree rings are rarely used alone. They are compared with other natural archives, such as layers of ice and lake sediment, and checked against instrument readings for the period in which thermometers existed. Where the different sources agree, confidence is high; where they diverge, the disagreement itself becomes a subject of research.`,
        questions: [
          {
            id: "w7d1-g1-q1",
            type: "true-false-not-given",
            prompt: "Ring records in certain areas cover thousands of years.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph A says researchers have assembled records that 'in some regions stretch back several thousand years'. 'Certain areas' paraphrases 'some regions'.",
            tag: "reading.tfng",
          },
          {
            id: "w7d1-g1-q2",
            type: "true-false-not-given",
            prompt: "Trees growing close to water are especially valuable to researchers.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph B states that a comfortable tree 'beside a stream tells them very little'. That directly contradicts 'especially valuable'.",
            tag: "reading.tfng",
          },
          {
            id: "w7d1-g1-q3",
            type: "true-false-not-given",
            prompt: "The statistical correction for tree age was first developed in the twentieth century.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "Paragraph C explains that the age trend must be removed statistically, but nothing is said about when the technique was developed. No date means no way to confirm or contradict.",
            tag: "reading.tfng",
          },
          {
            id: "w7d1-g1-q4",
            type: "multiple-choice",
            prompt: "What risk does the writer associate with correcting for a tree's age?",
            options: [
              "Genuine long-term climate trends may be removed along with the age effect",
              "The correction cannot be applied to timber taken from buildings",
              "Young trees may be excluded from the record altogether",
              "The results can no longer be compared with ice layers",
            ],
            answer: ["Genuine long-term climate trends may be removed along with the age effect"],
            explanation:
              "Paragraph C: too much correction 'can erase precisely the slow, century-long changes in climate that researchers most want to detect'. The other options are not mentioned.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w7d1-g1-q5",
            type: "sentence-completion",
            prompt: "On a dry lowland slope, the factor that restricts tree growth is ______.",
            answer: ["rainfall"],
            maxWords: 1,
            explanation:
              "Paragraph B: 'on a dry lowland slope, it is rainfall that matters'. 'Restricts growth' paraphrases 'limited growth' and 'held back'.",
            tag: "reading.sentence-completion",
          },
          {
            id: "w7d1-g1-q6",
            type: "multiple-choice",
            prompt:
              "You have spent 90 seconds on one True/False/Not Given item and are torn between FALSE and NOT GIVEN. What is the best action?",
            options: [
              "Write your best guess, mark the question and move on",
              "Re-read the whole passage from the beginning",
              "Leave the answer blank and decide at the end",
              "Keep working until you are certain, because the next question depends on it",
            ],
            answer: ["Write your best guess, mark the question and move on"],
            explanation:
              "Each question carries one mark, so extra minutes here are taken from easier marks later. Recording a guess means nothing is lost if you never get back to it; a blank scores zero for certain.",
            tag: "reading.time-management",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d1-i1",
        title: "Timed drill: The Limits of the Seed Bank",
        instructions:
          "Set a timer for 18 minutes and do not pause it. Questions 1-4: choose the correct heading for paragraphs B-E (there are more headings than paragraphs). Questions 5-7: TRUE, FALSE or NOT GIVEN. Questions 8-9: choose the correct option. Questions 10-12: complete the summary with ONE WORD ONLY from the passage. When the timer ends, stop, mark your work, then carry out the post-mortem before reading the explanations.",
        passage: `A. For more than a century, botanists have regarded the seed bank as an insurance policy against extinction. The logic is appealing: seeds of many species can be dried, cooled to around minus twenty degrees Celsius and stored for decades in a space no larger than a warehouse, at a fraction of the cost of protecting the habitats from which they came. Well over a thousand such facilities now exist worldwide, and their combined holdings run to millions of samples. Yet a growing body of research suggests that the policy contains more exclusions than its holders once assumed.

B. The first difficulty is biological. Conventional storage depends on a seed tolerating the loss of most of its water, and a substantial minority of species produce seeds that do not. These so-called recalcitrant seeds, which are particularly common among the trees of humid tropical forests, die if they are dried and are destroyed by ice crystals if they are frozen while moist. Estimates vary, but roughly one species in twelve is thought to fall into this category, and the proportion is far higher among the large-seeded canopy trees that give rainforests their structure. For such plants the standard freezer offers no protection at all.

C. A second problem concerns what, precisely, is being stored. A collection made from a handful of parent plants on a single day captures only a fraction of the genetic variation present in a wild population. Collectors working under pressure of time and funding have often gathered from the most accessible individuals, those beside a road, for example, and the resulting sample may be both small and unrepresentative. A species can therefore be recorded as 'banked' while the diversity that would allow it to adapt to new conditions remains unprotected.

D. Even well-collected seeds do not last indefinitely. Viability declines in storage at rates that differ enormously between species, and curators must test samples periodically by germinating a portion of them. When germination falls below a set threshold, the sample has to be regenerated: plants are grown from the remaining seeds and a fresh harvest is taken. Regeneration is expensive and, more worryingly, it exposes the material to selection. Plants that happen to thrive in a nursery bed are not necessarily those that would survive on a mountainside, so each cycle risks nudging the collection towards domestication.

E. Critics add that a stored seed is frozen in more than the literal sense. Wild populations continue to evolve in response to shifting temperatures, new pests and altered rainfall, whereas their banked relatives do not. A sample collected fifty years ago is adapted to a climate that, in many regions, no longer exists. Moreover, seeds are stored without the organisms on which the adult plant depends: the fungi that supply nutrients to its roots, or the insects that pollinate its flowers. Returning a species to the wild may fail not because the seeds are dead but because its partners have vanished.

F. None of this amounts to a case for abandoning seed banks. For the majority of species with storable seeds they remain by far the cheapest safeguard available, and techniques such as cryopreservation, in which embryos are stored in liquid nitrogen, are extending their reach to some recalcitrant species, albeit at considerable cost. What the evidence does undermine is the notion that banking can substitute for the protection of living habitats. The more persuasive view treats the two as complementary: the freezer buys time, but only a functioning ecosystem can keep a species evolving.`,
        questions: [
          {
            id: "w7d1-i1-q1",
            type: "matching-headings",
            prompt: "Paragraph B",
            options: W7D1_HEADINGS,
            answer: ["Seeds that cannot survive the standard method"],
            explanation:
              "Paragraph B is about recalcitrant seeds, which die when dried and are destroyed when frozen moist, so 'the standard freezer offers no protection'. Tropical forests are mentioned only as the place where such seeds are common, not as a topic in themselves.",
            tag: "reading.matching-headings",
          },
          {
            id: "w7d1-i1-q2",
            type: "matching-headings",
            prompt: "Paragraph C",
            options: W7D1_HEADINGS,
            answer: ["The danger of samples that are too narrow"],
            explanation:
              "Paragraph C explains that collections from a few accessible plants are 'small and unrepresentative' and miss most genetic variation. 'Too narrow' summarises that idea.",
            tag: "reading.matching-headings",
          },
          {
            id: "w7d1-i1-q3",
            type: "matching-headings",
            prompt: "Paragraph D",
            options: W7D1_HEADINGS,
            answer: ["How maintenance can alter a collection"],
            explanation:
              "Paragraph D describes testing and regeneration (maintenance) and warns that each cycle risks 'nudging the collection towards domestication' (altering it). Cost is mentioned, but it is the cost of regeneration, not of building facilities.",
            tag: "reading.matching-headings",
          },
          {
            id: "w7d1-i1-q4",
            type: "matching-headings",
            prompt: "Paragraph E",
            options: W7D1_HEADINGS,
            answer: ["Cut off from change and from companion species"],
            explanation:
              "Paragraph E makes two points: banked seeds stop evolving while the climate changes, and they are stored without fungi and pollinators. The heading covers both halves.",
            tag: "reading.matching-headings",
          },
          {
            id: "w7d1-i1-q5",
            type: "true-false-not-given",
            prompt: "Storing seeds costs less than conserving the areas where the plants grow.",
            options: TFNG,
            answer: ["TRUE"],
            explanation:
              "Paragraph A: seeds can be stored 'at a fraction of the cost of protecting the habitats from which they came'.",
            tag: "reading.tfng",
          },
          {
            id: "w7d1-i1-q6",
            type: "true-false-not-given",
            prompt: "Recalcitrant seeds can be frozen safely provided they have not been dried first.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph B says these seeds 'are destroyed by ice crystals if they are frozen while moist', so freezing undried seeds is not safe. The statement contradicts the text.",
            tag: "reading.tfng",
          },
          {
            id: "w7d1-i1-q7",
            type: "true-false-not-given",
            prompt: "Collectors are now required to gather seeds from a minimum number of parent plants.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "Paragraph C criticises collections made from 'a handful of parent plants', but no rule or requirement about minimum numbers is mentioned anywhere.",
            tag: "reading.tfng",
          },
          {
            id: "w7d1-i1-q8",
            type: "multiple-choice",
            prompt: "What concern does the writer raise about regenerating stored samples?",
            options: [
              "It favours plants suited to cultivation rather than to the wild",
              "It requires more seeds than most samples contain",
              "It is carried out far less often than it should be",
              "It lowers the germination rate of the fresh harvest",
            ],
            answer: ["It favours plants suited to cultivation rather than to the wild"],
            explanation:
              "Paragraph D: plants that thrive 'in a nursery bed are not necessarily those that would survive on a mountainside', so the collection drifts 'towards domestication'. Frequency, seed numbers and the new harvest's germination rate are not discussed.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w7d1-i1-q9",
            type: "multiple-choice",
            prompt: "Which statement best expresses the writer's overall view of seed banks?",
            options: [
              "They are worthwhile but cannot take the place of habitat protection",
              "They have failed and their funding should be redirected",
              "They will make nature reserves unnecessary once techniques improve",
              "They are useful only for crops and not for wild plants",
            ],
            answer: ["They are worthwhile but cannot take the place of habitat protection"],
            explanation:
              "Paragraph F rejects abandoning seed banks ('the cheapest safeguard available') but also rejects 'the notion that banking can substitute for the protection of living habitats'. The two are 'complementary'.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w7d1-i1-q10",
            type: "summary-completion",
            prompt: "Curators monitor the condition of stored samples by ______ some of the seeds at intervals.",
            answer: ["germinating"],
            maxWords: 1,
            explanation:
              "Paragraph D: curators 'must test samples periodically by germinating a portion of them'. 'At intervals' paraphrases 'periodically'; 'some of' paraphrases 'a portion of'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w7d1-i1-q11",
            type: "summary-completion",
            prompt: "Banked seeds are kept apart from partner organisms, including the ______ that deliver nutrients to a plant's roots.",
            answer: ["fungi"],
            maxWords: 1,
            explanation:
              "Paragraph E: 'the fungi that supply nutrients to its roots'. 'Insects' is wrong because insects pollinate the flowers.",
            tag: "reading.summary-completion",
          },
          {
            id: "w7d1-i1-q12",
            type: "summary-completion",
            prompt: "A costly newer technique keeps plant embryos in liquid ______.",
            answer: ["nitrogen"],
            maxWords: 1,
            explanation:
              "Paragraph F: cryopreservation, 'in which embryos are stored in liquid nitrogen', comes 'at considerable cost'.",
            tag: "reading.summary-completion",
          },
        ],
      },
    ],
    errorReview: [
      "Spending more than two minutes on the initial skim and trying to understand every sentence before looking at the questions.",
      "Doing the matching-headings block first and therefore reading each paragraph twice.",
      "Choosing a heading because it repeats a word from the paragraph (for example 'tropical' or 'cost') rather than because it summarises the whole paragraph.",
      "Answering FALSE when the passage is simply silent on the point, or NOT GIVEN when the passage clearly says the opposite.",
      "Leaving blanks when time runs out instead of recording a guess for every question.",
      "Marking the drill and moving on without re-attempting wrong items untimed and labelling the cause.",
    ],
    completionCriteria: [
      "The 12-question drill was completed in one sitting of 18 minutes with every question answered.",
      "Every wrong answer has been re-attempted untimed and given exactly one post-mortem label.",
      "At least one new rule has been written in the mistake notebook in 'When..., I must...' form.",
    ],
    tags: [
      "reading.time-management",
      "reading.matching-headings",
      "reading.tfng",
      "reading.multiple-choice",
      "reading.summary-completion",
    ],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w7d2",
    week: 7,
    day: 2,
    title: "Timed Listening Drill: Parts 3 and 4 Under Single-Play Conditions",
    skill: "listening",
    minutes: 110,
    objective:
      "Answer Part 3 and Part 4 style questions after a single hearing and use the transcript afterwards to diagnose the exact cause of each lost mark.",
    concept: [
      {
        type: "p",
        text: "The Listening test has four parts and 40 questions, lasts about 30 minutes, and every recording is played once only. On paper you then have 10 minutes to transfer answers to the answer sheet; on computer you type as you listen and have a short period at the end to check. Parts 3 and 4 are where candidates around band 7 lose most of their marks: Part 3 is an academic discussion between up to four speakers, and Part 4 is a lecture with no pause in the middle.",
      },
      { type: "h", text: "Before the recording starts" },
      {
        type: "list",
        items: [
          "Read the instruction line first and circle the word limit.",
          "For each gap, predict the word class and the kind of information: a number, a material, a reason, a plural noun.",
          "Underline the words in each question that are likely to be paraphrased, not repeated.",
          "In Part 4, read all ten questions in the time given, because there is no second pause.",
        ],
      },
      { type: "h", text: "While you listen" },
      {
        type: "list",
        items: [
          "Part 3: wait for the decision. Speakers suggest, object, reconsider and agree. The first option you hear is frequently the one that is rejected.",
          "Part 4: follow the signposts ('the first difficulty', 'a second problem', 'however', 'let me give you three examples'). They tell you which question you are on even when you miss a detail.",
          "If you miss an answer, let it go at once. Chasing it usually costs the next answer as well: two marks for the price of one.",
          "Write while the speaker continues, using short forms you can expand later.",
        ],
      },
      {
        type: "tip",
        text: "Keep one eye on the question after the one you are answering. When you hear its keyword or a paraphrase of it, you know the current answer has passed.",
      },
      { type: "h", text: "After the drill: transcript-based diagnosis" },
      {
        type: "p",
        text: "Mark your answers, then replay the recording once for the wrong items only, without the transcript. Then open the transcript, highlight the answer and the ten words before it, and give each error one label.",
      },
      {
        type: "table",
        headers: ["Label", "What the transcript shows", "Training"],
        rows: [
          ["Not heard", "The answer was clear, but you were still writing or reading", "Look-ahead and prediction practice"],
          ["Misheard", "You wrote a similar-sounding word", "Dictate that sentence three times; note the connected speech"],
          ["Distractor", "You wrote something that was said and then corrected", "Underline correction signals: 'actually', 'but', 'it used to be'"],
          ["Paraphrase", "You did not link the question wording to the spoken wording", "Add the pair to your paraphrase list"],
          ["Spelling or form", "Right word, wrong spelling, or singular for plural", "Personal spelling list, tested weekly"],
          ["Word limit", "Correct information, too many words", "Circle the limit before listening"],
        ],
      },
    ],
    workedExamples: [
      {
        title: "A Part 3 distractor",
        body: "Question: The students will present their findings using  A a poster  B a short film  C a slide presentation\nRecording: 'Shall we just do slides again?' 'Everyone does slides. What about a film?' 'We don't have the editing skills, to be honest. A poster would let us show the map properly.' 'Fine, let's go with that.'",
        explanation:
          "All three options are spoken. Slides are dismissed ('everyone does slides'), the film is rejected for a practical reason, and the poster is accepted with 'Fine, let's go with that'. The answer is A. The agreement phrase, not the first mention, marks the answer.",
      },
      {
        title: "Predicting a Part 4 gap",
        body: "Notes: 'Early paper was made mainly from old ______, which were soaked and beaten.'\nPrediction before listening: plural noun, a material, probably something cheap and reusable.",
        explanation:
          "The verb 'were' shows that the gap needs a plural noun, and 'made from' shows it is a material. With this prediction the listener is waiting for one specific kind of word, so when the lecturer says 'worn-out rags' the answer 'rags' is caught easily, even at speed.",
      },
      {
        title: "Diagnosing an error from the transcript",
        body: "Question: 'Not suitable for roads used by heavy ______.'\nCandidate wrote: lorry. Transcript: '...though not to roads carrying heavy lorries, because the surface is weaker.'",
        explanation:
          "The candidate heard the right word but wrote the singular. Label: Spelling or form. The rule for the notebook is: 'After I write a noun, I must check the grammar of the gap for a plural.' This is a different problem from mishearing and needs a different drill.",
      },
    ],
    guided: [
      {
        id: "w7d2-g1",
        title: "Part 3 practice: the study-spaces survey",
        instructions:
          "Read the questions for 30 seconds, then play the recording ONCE. For the gap questions write ONE WORD AND/OR A NUMBER.",
        passageIsAudioScript: true,
        passage: `Tutor: Come in, both of you. So, how is the survey project on study spaces going?
Maya: Fairly well, Doctor Okafor. We've finished collecting data in the main library, though not in the way we first planned.
Tutor: Oh? What changed?
Daniel: We'd intended to hand out paper questionnaires, but hardly anyone took one. So we switched to short interviews at the exit instead.
Maya: Which took longer, but the answers were much more detailed.
Tutor: Good. And what did students say mattered most to them?
Daniel: I'd assumed it would be noise. Everyone complains about noise.
Maya: But it wasn't. Noise came second. The thing people mentioned most often was lighting, especially those who study in the evening.
Tutor: Interesting. Did you measure anything yourselves, or rely entirely on what people told you?
Maya: We borrowed a sound meter from the engineering department and took readings on each floor. The third floor was the quietest, which surprised us, because it's the one with group tables.
Daniel: We think that's because the group tables are booked in advance, so they're often empty.
Tutor: That's a reasonable explanation, but you'd need the booking records to support it. Now, your sample. How many students did you interview?
Daniel: Sixty-four altogether. We were aiming for a hundred.
Tutor: Sixty-four is acceptable for a pilot, as long as you acknowledge it as a limitation. What about the written report?
Maya: The draft is due on the fourteenth, isn't it?
Tutor: It was, but I've moved it to the twenty-first, because of the public holiday. One piece of advice: don't begin with the literature review. Write your method section first, while the details are fresh.
Daniel: That makes sense. I was going to start with the introduction.
Tutor: Leave that until last. And please include a floor plan as an appendix. Readers will need it.
Maya: We'll do that. Thank you.`,
        questions: [
          {
            id: "w7d2-g1-q1",
            type: "multiple-choice",
            prompt: "How did the students finally collect opinions?",
            options: ["Paper questionnaires", "Interviews at the library exit", "An online form"],
            answer: ["Interviews at the library exit"],
            explanation:
              "Paper questionnaires were the original plan, but 'hardly anyone took one', so they 'switched to short interviews at the exit'. The first method mentioned is the distractor.",
            tag: "listening.section3",
          },
          {
            id: "w7d2-g1-q2",
            type: "multiple-choice",
            prompt: "Which factor did students mention most often?",
            options: ["Noise", "Lighting", "The availability of group tables"],
            answer: ["Lighting"],
            explanation:
              "Daniel 'assumed it would be noise', but Maya corrects him: 'Noise came second. The thing people mentioned most often was lighting.'",
            tag: "listening.section3",
          },
          {
            id: "w7d2-g1-q3",
            type: "note-completion",
            prompt: "Number of students interviewed: ______",
            answer: ["64", "sixty-four"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "Daniel says 'Sixty-four altogether. We were aiming for a hundred.' One hundred was the target, not the result.",
            tag: "listening.section3",
          },
          {
            id: "w7d2-g1-q4",
            type: "note-completion",
            prompt: "New deadline for the draft report: the ______ of the month",
            answer: ["21st", "twenty-first", "21"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "Maya mentions the fourteenth, and the tutor corrects it: 'It was, but I've moved it to the twenty-first.' 'It was, but' is a classic correction signal.",
            tag: "listening.section3",
          },
          {
            id: "w7d2-g1-q5",
            type: "multiple-choice",
            prompt: "Which part of the report does the tutor advise them to write first?",
            options: ["The introduction", "The literature review", "The method section"],
            answer: ["The method section"],
            explanation:
              "The tutor says 'don't begin with the literature review. Write your method section first', and tells Daniel to leave the introduction 'until last'.",
            tag: "listening.section3",
          },
          {
            id: "w7d2-g1-q6",
            type: "sentence-completion",
            prompt: "The tutor asks the students to add a floor ______ as an appendix.",
            answer: ["plan"],
            maxWords: 1,
            explanation: "The tutor says: 'please include a floor plan as an appendix'.",
            tag: "listening.section3",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d2-i1",
        title: "Part 4 drill: Rainwater in the city",
        instructions:
          "You have 45 seconds to read the questions. Play the recording ONCE without pausing. Questions 1-9: complete the notes with ONE WORD AND/OR A NUMBER. Question 10: choose the correct option. Afterwards, replay once for wrong items only, then use the transcript to label each error.",
        passageIsAudioScript: true,
        passage: `Lecturer: Good morning. Today I want to look at how cities deal with rainwater, and at why the approach that served us for a hundred and fifty years is now being questioned.

The traditional solution was simple: get rid of the water as fast as possible. Engineers covered the ground with hard surfaces and built networks of underground pipes to carry rainfall away to the nearest river. This worked tolerably well while cities were small. The trouble is that a paved surface absorbs almost nothing. In a natural landscape, roughly half of the rain that falls soaks into the soil; in a dense city centre the figure can be as low as fifteen per cent. The rest runs off, and it does so quickly, so that pipes designed decades ago are overwhelmed.

There's a second problem, which gets less attention: quality. Water running across roads picks up oil, metals from vehicle brakes, and litter, and delivers all of it, untreated, into rivers.

So what's the alternative? Over the past thirty years, planners have turned to what are usually called sustainable drainage systems. The principle is to slow water down and let it sink in close to where it falls. Let me give you three examples. First, permeable paving: surfaces made with gaps so that water drains through into a layer of gravel beneath. These are well suited to car parks, though not to roads carrying heavy lorries, because the surface is weaker. Second, green roofs. A roof planted with low vegetation can hold back most of the rain from a light shower, and as a bonus it provides insulation for the building. Third, and my own favourite, the rain garden: a shallow hollow filled with sandy soil and tough plants, placed beside a street to collect the runoff.

Now, these measures are not a complete answer. They cope well with ordinary rain, but not with the extreme storms that happen perhaps once in a century, for which pipes are still needed. And they require maintenance. Permeable paving, for instance, becomes blocked with fine sediment and has to be cleaned, typically once a year. The obstacle most often cited by city authorities, however, is not technical at all. It's ownership: nobody is quite sure which department is responsible for looking after a garden that is also a drain.

Next week we'll examine a case study in detail.`,
        questions: [
          {
            id: "w7d2-i1-q1",
            type: "note-completion",
            prompt: "Natural landscape: about ______ of rainfall soaks into the soil",
            answer: ["half"],
            maxWords: 1,
            allowNumber: true,
            explanation: "The lecturer says 'roughly half of the rain that falls soaks into the soil'. 'About' paraphrases 'roughly'.",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q2",
            type: "note-completion",
            prompt: "Dense city centre: the figure may be only ______ per cent",
            answer: ["15", "fifteen"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "'The figure can be as low as fifteen per cent.' Listen for the stress on the first syllable to distinguish fifteen from fifty; here the context ('as low as') also points to the smaller number.",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q3",
            type: "note-completion",
            prompt: "Pollution: runoff carries oil, litter and ______ from vehicle brakes",
            answer: ["metals"],
            maxWords: 1,
            explanation:
              "'Picks up oil, metals from vehicle brakes, and litter.' The notes change the order of the list, so you must listen for the item linked to brakes. The plural form is what was said.",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q4",
            type: "note-completion",
            prompt: "Permeable paving: water passes through to a layer of ______",
            answer: ["gravel"],
            maxWords: 1,
            explanation: "'Water drains through into a layer of gravel beneath.'",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q5",
            type: "note-completion",
            prompt: "Permeable paving: not suitable for roads used by heavy ______",
            answer: ["lorries"],
            maxWords: 1,
            explanation:
              "'Not to roads carrying heavy lorries.' The plural of 'lorry' changes y to ies; 'lorrys' or the singular 'lorry' would be marked wrong.",
            tag: "listening.spelling",
          },
          {
            id: "w7d2-i1-q6",
            type: "note-completion",
            prompt: "Green roofs: additional benefit is ______ for the building",
            answer: ["insulation"],
            maxWords: 1,
            explanation: "'As a bonus it provides insulation for the building.' 'Additional benefit' paraphrases 'bonus'.",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q7",
            type: "note-completion",
            prompt: "Rain garden: a shallow hollow containing ______ soil and tough plants",
            answer: ["sandy"],
            maxWords: 1,
            explanation: "'A shallow hollow filled with sandy soil and tough plants.' The gap before a noun signals an adjective.",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q8",
            type: "note-completion",
            prompt: "Limitation: cannot handle extreme storms that occur about once in a ______",
            answer: ["century"],
            maxWords: 1,
            explanation: "'The extreme storms that happen perhaps once in a century, for which pipes are still needed.'",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q9",
            type: "note-completion",
            prompt: "Maintenance: permeable paving usually needs cleaning once a ______",
            answer: ["year"],
            maxWords: 1,
            explanation: "'Has to be cleaned, typically once a year.' 'Usually' paraphrases 'typically'.",
            tag: "listening.section4",
          },
          {
            id: "w7d2-i1-q10",
            type: "multiple-choice",
            prompt: "According to the lecturer, the obstacle city authorities mention most often is",
            options: [
              "the cost of construction",
              "uncertainty about who is responsible for upkeep",
              "a lack of public support",
            ],
            answer: ["uncertainty about who is responsible for upkeep"],
            explanation:
              "The lecturer says the obstacle 'is not technical at all. It's ownership: nobody is quite sure which department is responsible'. Cost and public support are not mentioned as the main obstacle.",
            tag: "listening.section4",
          },
        ],
      },
    ],
    errorReview: [
      "Writing the first option heard in a Part 3 discussion instead of waiting for the speakers to agree.",
      "Continuing to think about a missed answer and losing the next one as well.",
      "Writing a singular noun when the speaker used, and the gap requires, a plural.",
      "Confusing -teen and -ty numbers such as fifteen and fifty.",
      "Reading the transcript immediately after marking, instead of first replaying the wrong items by ear.",
      "Labelling every error as 'careless' rather than naming the specific cause.",
    ],
    completionCriteria: [
      "Both recordings were played once only before marking.",
      "Every wrong answer has a diagnosis label taken from the table.",
      "Any misspelt or wrongly formed answer has been added to the personal spelling list.",
    ],
    tags: ["listening.section3", "listening.section4", "listening.spelling", "listening.word-limit"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w7d3",
    week: 7,
    day: 3,
    title: "Timed Writing: Task 1 in 20 Minutes",
    skill: "writing",
    minutes: 100,
    objective:
      "Plan, write and check a Task 1 report of at least 150 words in 20 minutes, with a clear overview and logically grouped, accurately selected data.",
    concept: [
      {
        type: "p",
        text: "The Writing paper lasts 60 minutes and Task 2 carries twice the weight of Task 1, so Task 1 must be finished in about 20 minutes. Candidates who overrun here usually damage the essay that matters more. Speed in Task 1 comes from a fixed routine, not from writing faster.",
      },
      { type: "h", text: "The 3-14-3 routine" },
      {
        type: "table",
        headers: ["Minutes", "Stage", "What you produce"],
        rows: [
          ["0-3", "Analyse and plan", "Topic, units and time frame noted; two or three overview features; two body groups"],
          ["3-17", "Write", "Introduction (1 sentence), overview (2 sentences), two body paragraphs"],
          ["17-20", "Check", "Figures against the table, tense, articles, agreement, word count of 150 or more"],
        ],
      },
      { type: "h", text: "The planning questions" },
      {
        type: "list",
        items: [
          "What is measured, in what unit, where and when? This becomes your paraphrased introduction and decides your tense.",
          "What would I say if I could give only two facts? Usually the biggest change and the highest or lowest item. This is your overview.",
          "How can the categories be split into two groups? Common splits: rising versus falling, large versus small, changing versus stable.",
          "Which figures prove each group? Choose starting points, end points, peaks and striking comparisons. You are not required to report every number.",
        ],
      },
      {
        type: "tip",
        text: "Write the overview directly after the introduction. If time runs out, a report with an overview and one and a half body paragraphs is far stronger than one with complete detail and no overview.",
      },
      { type: "h", text: "Language under time pressure" },
      {
        type: "p",
        text: "Use comparison rather than listing: 'more than doubled', 'almost a quarter of the total', 'the only source to decline'. Be exact about the difference between percentages and percentage points: a rise from 9% to 23% is a rise of 14 percentage points, not 14 per cent. Use the past simple for finished years, and do not explain or give opinions: the task is to report what the data shows, not why.",
      },
      {
        type: "example",
        text: "Weak: 'Coal was 120 in 1995, 105 in 2010 and 45 in 2025.' Stronger: 'Coal output declined slightly to 105 TWh by 2010 and then fell sharply to 45 TWh, well under half its original level.'",
      },
      {
        type: "p",
        text: "In the final three minutes, check each figure you have written against the table. A wrong number is an accuracy error under Task Achievement, and it is the easiest kind of error to remove.",
      },
    ],
    workedExamples: [
      {
        title: "A three-minute plan",
        body: "Data: share of passenger journeys by five transport modes in one city, 2000 and 2020 (%).\nPlan notes:\nIntro: table compares % of journeys by 5 modes, Norvale, 2000 v 2020\nOverview: car still no. 1 but big fall; metro + bike grew most\nBody 1 (falling): car 58 -> 41, bus 24 -> 19\nBody 2 (rising / stable): metro 9 -> 23 (now 2nd), bike 4 -> 11, walking 5 -> 6",
        explanation:
          "The plan is under 40 words but it fixes every decision: the paraphrase, the two overview points, the grouping and the figures. Because the grouping is 'falling versus rising', each body paragraph has a clear purpose and the writer never needs to stop and think about what comes next.",
      },
      {
        title: "Three overviews compared",
        body: "A: 'Overall, there were many changes in the table.'\nB: 'Overall, the car was 58% and then 41%, and the metro was 9% and then 23%.'\nC: 'Overall, although the car remained the most common way to travel, its share fell considerably, while the metro and cycling became markedly more popular.'",
        explanation:
          "A says nothing specific and could describe any table. B is specific but lists raw figures without summarising them. C identifies the main features (ranking unchanged at the top, a large fall, two clear rises) without numbers, which belong in the body paragraphs. C is the kind of overview required for band 7 and above.",
      },
      {
        title: "Percentages and percentage points",
        body: "Metro share: 9% in 2000, 23% in 2020.\nSentence 1: 'The metro's share rose by 14%.'\nSentence 2: 'The metro's share rose by 14 percentage points, from 9% to 23%.'\nSentence 3: 'The metro's share more than doubled, from 9% to 23%.'",
        explanation:
          "Sentence 1 is inaccurate: a 14% rise on 9% would give about 10%. Sentences 2 and 3 are both accurate. Sentence 3 is often the best choice under time pressure because 'more than doubled' is a comparison the examiner can verify at a glance.",
      },
    ],
    guided: [
      {
        id: "w7d3-g1",
        title: "Planning decisions: transport in Norvale",
        instructions:
          "Study the table for two minutes, then answer. These questions train the decisions you make in the three-minute planning stage. The final task asks you to write the introduction and overview only.",
        passage: `Share of all passenger journeys by mode of transport in the city of Norvale (%)

Mode          | 2000 | 2020
Private car   |  58  |  41
Bus           |  24  |  19
Metro         |   9  |  23
Bicycle       |   4  |  11
Walking       |   5  |   6
Total         | 100  | 100`,
        questions: [
          {
            id: "w7d3-g1-q1",
            type: "multiple-choice",
            prompt: "Which is the best overview for this table?",
            options: [
              "Overall, the private car remained the leading mode despite a marked decline, while the metro and cycling gained considerable ground.",
              "Overall, the private car was 58% in 2000 and 41% in 2020, and the bus was 24% and 19%.",
              "Overall, transport in Norvale changed a great deal over the twenty years shown.",
              "Overall, people stopped driving because the metro is cheaper and better for the environment.",
            ],
            answer: [
              "Overall, the private car remained the leading mode despite a marked decline, while the metro and cycling gained considerable ground.",
            ],
            explanation:
              "It names the main features without figures: the car is still first, it fell, and two modes rose strongly. The second option lists data, the third is empty, and the fourth invents reasons and wrongly says people 'stopped driving'.",
            tag: "writing.task1-overview",
          },
          {
            id: "w7d3-g1-q2",
            type: "multiple-choice",
            prompt: "Which grouping gives the clearest two body paragraphs?",
            options: [
              "Modes whose share fell (car, bus) and modes whose share rose or held steady (metro, bicycle, walking)",
              "One paragraph for each of the five modes",
              "The first three rows of the table, then the last two rows",
              "All the 2000 figures, then all the 2020 figures",
            ],
            answer: [
              "Modes whose share fell (car, bus) and modes whose share rose or held steady (metro, bicycle, walking)",
            ],
            explanation:
              "Grouping by direction of change gives each paragraph a purpose and encourages comparison. Five mini-paragraphs produce a list, row order is arbitrary, and splitting by year hides the changes that the overview has just promised.",
            tag: "writing.cohesion",
          },
          {
            id: "w7d3-g1-q3",
            type: "multiple-choice",
            prompt: "Which statement about the metro is accurate?",
            options: [
              "Its share more than doubled, overtaking the bus to become the second most used mode.",
              "Its share rose by 14 per cent to become the most used mode.",
              "Its share doubled exactly, to reach the same level as the bus.",
              "Its share rose slightly but remained below that of the bus.",
            ],
            answer: ["Its share more than doubled, overtaking the bus to become the second most used mode."],
            explanation:
              "9% to 23% is more than double, and in 2020 the metro (23%) is above the bus (19%) and below the car (41%). The rise is 14 percentage points, not 14 per cent, and the metro is second, not first.",
            tag: "writing.task-response",
          },
          {
            id: "w7d3-g1-q4",
            type: "multiple-choice",
            prompt: "Which tense should dominate the body paragraphs?",
            options: ["Past simple", "Present perfect", "Present simple", "Future with 'will'"],
            answer: ["Past simple"],
            explanation:
              "Both years, 2000 and 2020, are finished points in the past, so changes are reported with the past simple ('fell', 'rose', 'accounted for'). The present simple is used only for the introduction ('The table compares...').",
            tag: "grammar.tenses",
          },
          {
            id: "w7d3-g1-q5",
            type: "multiple-choice",
            prompt: "Which sentence should be removed from a Task 1 report on this table?",
            options: [
              "This shift probably happened because the city council invested heavily in new metro lines.",
              "Walking was the only mode whose share barely changed, at 5% and 6%.",
              "Cycling almost tripled its share, although it still accounted for only 11% of journeys.",
              "Bus use declined more modestly, from 24% to 19%.",
            ],
            answer: ["This shift probably happened because the city council invested heavily in new metro lines."],
            explanation:
              "The table gives no information about causes. Speculating about reasons is outside the task and wastes words; the other three sentences report and compare data accurately (4% to 11% is almost triple).",
            tag: "writing.task-response",
          },
          {
            id: "w7d3-g1-q6",
            type: "open-writing",
            prompt:
              "In 5 minutes, write ONLY the introduction (one sentence) and the overview (one or two sentences) for the Norvale table.",
            guidance: [
              "Task Achievement: the introduction paraphrases what is measured, where and when; the overview names the main features with no figures.",
              "Coherence and Cohesion: the overview begins with a clear signal such as 'Overall'.",
              "Lexical Resource: avoid copying 'share of all passenger journeys by mode of transport' word for word.",
              "Grammatical Range and Accuracy: present simple for what the table shows, past simple for what happened.",
            ],
            modelAnswer:
              "The table compares the proportions of passenger journeys made by five different means of transport in Norvale in 2000 and 2020. Overall, although the private car was the most common way of travelling in both years, its dominance weakened noticeably. By contrast, the metro and the bicycle became far more widely used, while walking stayed at a similar, low level.",
            minWords: 40,
            tag: "writing.task1-overview",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d3-i1",
        title: "Timed Task 1: electricity generation in Country A",
        instructions:
          "Set a timer for 20 minutes for the writing task (question 1): 3 minutes to plan, 14 to write, 3 to check. Only after the timer ends, answer questions 2-6 to check your handling of the data.",
        passage: `The table below shows the amount of electricity generated from five sources in Country A in 1995, 2010 and 2025.
Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.

Electricity generated by source in Country A (terawatt-hours, TWh)

Source          | 1995 | 2010 | 2025
Coal            | 120  | 105  |  45
Natural gas     |  30  |  70  |  80
Nuclear         |  40  |  40  |  38
Wind and solar  |   2  |  25  |  95
Hydro           |  18  |  20  |  22
Total           | 210  | 260  | 280`,
        questions: [
          {
            id: "w7d3-i1-q1",
            type: "open-writing",
            prompt:
              "Write your full Task 1 report on the Country A table in 20 minutes. Record how many minutes each stage (plan, write, check) actually took.",
            guidance: [
              "Task Achievement: there is a clear overview covering the collapse of coal, the rise of wind and solar and the growth in total output; key figures are accurate; no reasons or opinions are given.",
              "Coherence and Cohesion: data is grouped logically (for example changing sources versus stable sources), not listed row by row; referencing and linkers are used without overuse.",
              "Lexical Resource: a range of change and comparison language ('fell sharply', 'almost quadrupled', 'by far the largest'), with correct collocation and spelling.",
              "Grammatical Range and Accuracy: past simple used consistently for the three years; a mix of complex structures (while, whereas, before + -ing); articles and agreement checked.",
            ],
            modelAnswer:
              "The table shows how much electricity Country A generated from five sources in 1995, 2010 and 2025, measured in terawatt-hours.\n\nOverall, total output rose over the period, and the mix changed fundamentally: coal went from being by far the dominant source to a minor one, while wind and solar grew from almost nothing to become the largest contributor. Nuclear and hydro remained broadly stable.\n\nIn 1995, coal produced 120 TWh, more than half of the 210 TWh total. It declined slightly to 105 TWh by 2010 and then fell sharply to 45 TWh in 2025. Wind and solar followed the opposite path, climbing from just 2 TWh to 25 TWh and then almost quadrupling to 95 TWh, the highest figure for any source in the final year. Natural gas also expanded, more than doubling to 70 TWh by 2010 before levelling off at 80 TWh.\n\nBy contrast, the other two sources barely changed. Nuclear output stayed at 40 TWh until 2010 and dipped marginally to 38 TWh, whereas hydro edged up from 18 to 22 TWh.",
            minWords: 150,
            tag: "writing.task1-overview",
          },
          {
            id: "w7d3-i1-q2",
            type: "multiple-choice",
            prompt: "Which overview best fits the Country A table?",
            options: [
              "Overall, total generation increased, with coal losing its dominant position to wind and solar, while nuclear and hydro changed little.",
              "Overall, coal fell from 120 to 45 TWh and wind and solar rose from 2 to 95 TWh.",
              "Overall, Country A has become a much greener country thanks to sensible government policy.",
              "Overall, all five sources of electricity increased between 1995 and 2025.",
            ],
            answer: [
              "Overall, total generation increased, with coal losing its dominant position to wind and solar, while nuclear and hydro changed little.",
            ],
            explanation:
              "It summarises the total, the main reversal and the stable sources without figures. The second option is detail, the third is opinion and speculation, and the fourth is factually wrong because coal and nuclear fell.",
            tag: "writing.task1-overview",
          },
          {
            id: "w7d3-i1-q3",
            type: "multiple-choice",
            prompt: "Which statement is accurate according to the table?",
            options: [
              "Coal output in 2025 was less than half its 1995 level.",
              "Natural gas output tripled between 1995 and 2010.",
              "Hydro output doubled over the period.",
              "Nuclear output rose steadily throughout.",
            ],
            answer: ["Coal output in 2025 was less than half its 1995 level."],
            explanation:
              "Half of 120 is 60, and coal produced 45 TWh in 2025. Gas went from 30 to 70 (more than double, not triple), hydro rose only from 18 to 22, and nuclear was flat and then fell slightly.",
            tag: "writing.task-response",
          },
          {
            id: "w7d3-i1-q4",
            type: "short-answer",
            prompt: "By how many terawatt-hours did total generation rise between 1995 and 2025? Write a number only.",
            answer: ["70", "seventy"],
            maxWords: 1,
            allowNumber: true,
            explanation: "280 minus 210 is 70. Simple calculated differences like this are useful, verifiable detail for a body paragraph.",
            tag: "writing.task-response",
          },
          {
            id: "w7d3-i1-q5",
            type: "multiple-choice",
            prompt: "Which sentence makes the most effective comparison?",
            options: [
              "By 2025 wind and solar generated more than twice as much electricity as coal.",
              "In 2025 wind and solar was 95 and coal was 45.",
              "Wind and solar was good in 2025 but coal was bad.",
              "In 2025 wind and solar generated 95 TWh. Coal generated 45 TWh. Gas generated 80 TWh.",
            ],
            answer: ["By 2025 wind and solar generated more than twice as much electricity as coal."],
            explanation:
              "95 is more than double 45, and the sentence states the relationship instead of leaving the reader to work it out. The other options list figures or use vague evaluative words.",
            tag: "writing.cohesion",
          },
          {
            id: "w7d3-i1-q6",
            type: "multiple-choice",
            prompt: "Your 20 minutes are over and your final body paragraph is half finished. What should you do?",
            options: [
              "Finish the sentence you are writing and start Task 2 immediately",
              "Take another eight minutes to finish and polish Task 1",
              "Cross out the overview to save time and add more figures",
              "Start Task 1 again on a clean page",
            ],
            answer: ["Finish the sentence you are writing and start Task 2 immediately"],
            explanation:
              "Task 2 carries twice the weight of Task 1, so minutes taken from it cost more than they earn. If the overview is already written, the report is functional; return to it only if time remains at the end.",
            tag: "writing.time-management",
          },
        ],
      },
    ],
    errorReview: [
      "No overview, or an overview that only repeats figures.",
      "Describing every row in order instead of grouping the data.",
      "Writing 'rose by 14%' when the change is 14 percentage points.",
      "Explaining why changes happened or giving a personal opinion.",
      "Mixing present and past tenses when all the dates are in the past.",
      "Spending 25 minutes or more on Task 1 and starting Task 2 late.",
    ],
    completionCriteria: [
      "A report of at least 150 words was completed within 20 minutes on the timer.",
      "The report contains an overview placed directly after the introduction.",
      "Every figure in the report has been checked against the table and any wrong figure corrected.",
      "The actual minutes spent on planning, writing and checking have been recorded.",
    ],
    tags: ["writing.task1-overview", "writing.task-response", "writing.cohesion", "writing.time-management", "grammar.tenses"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w7d4",
    week: 7,
    day: 4,
    title: "Timed Writing: Task 2 in 40 Minutes",
    skill: "writing",
    minutes: 120,
    objective:
      "Produce a fully developed Task 2 essay of at least 250 words in 40 minutes using a 5-30-5 routine and a fixed editing checklist.",
    concept: [
      {
        type: "p",
        text: "Task 2 is worth twice as much as Task 1 and needs at least 250 words. Forty minutes is enough for a strong essay only if you stop deciding things while you write. The 5-30-5 routine moves all the decisions into the first five minutes and all the corrections into the last five.",
      },
      { type: "h", text: "Five minutes to plan" },
      {
        type: "list",
        items: [
          "Minute 1: underline the topic and the instruction words. Name the question type and count the parts you must answer.",
          "Minute 2: decide your position and write it as one short sentence. Do not start until you can.",
          "Minutes 3-4: choose one main idea for each body paragraph and add a reason and a specific example to each.",
          "Minute 5: check the plan against the question. Does every part of the question have a place in the plan?",
        ],
      },
      {
        type: "example",
        text: "Plan for 'Do the advantages of car-free city centres outweigh the disadvantages?': Position: yes, if transport provided. BP1 (disadv): access for disabled / tradespeople; traffic displaced to nearby roads. BP2 (adv): cleaner air where most people are; fewer collisions; shops gain as people stay longer. BP3: disadv can be managed (exemptions, delivery windows). Conclusion: benefits greater.",
      },
      { type: "h", text: "Thirty minutes to write" },
      {
        type: "p",
        text: "Aim for four or five paragraphs and 270-300 words. An introduction of two sentences is enough: paraphrase the issue and state your position. Each body paragraph should move from a topic sentence to an explanation, then to an example or consequence. Writing far more than 300 words usually means more errors and less checking time, not a higher band.",
      },
      {
        type: "tip",
        text: "Check the clock when you finish the first body paragraph. If more than 17 minutes have passed, shorten the remaining paragraphs rather than lose the conclusion: an essay without a conclusion looks unfinished and weakens Task Response.",
      },
      { type: "h", text: "Five minutes to check" },
      {
        type: "table",
        headers: ["Pass", "Look for", "Typical fix"],
        rows: [
          ["1. Task", "Every part of the question answered; position the same in introduction and conclusion", "Add one sentence where a part is missing"],
          ["2. Verbs", "Subject-verb agreement and tense in every sentence", "'The number of cars have' becomes 'has'"],
          ["3. Nouns", "Articles and plurals", "'play important role' becomes 'play an important role'"],
          ["4. Sentences", "Fragments, comma splices, missing full stops", "Join with a conjunction or split in two"],
          ["5. Words", "Repetition, informal words, spelling of your personal problem words", "Replace the third 'problem' with 'issue' or 'difficulty'"],
        ],
      },
      {
        type: "p",
        text: "Read for one kind of error at a time. Reading 'for mistakes' in general finds very little, because your eye follows the meaning you intended. Put your own two most frequent errors at the top of the checklist.",
      },
    ],
    workedExamples: [
      {
        title: "From question to position in two minutes",
        body: "Question: 'Some people think that employers should allow all staff to work from home whenever they wish. To what extent do you agree or disagree?'\nAnalysis notes: topic = working from home; claim = ALL staff, WHENEVER they wish; type = opinion (agree / disagree).\nPosition: largely disagree. Flexibility is valuable, but 'all' and 'whenever' go too far for roles and teams that need presence.",
        explanation:
          "The absolute words 'all' and 'whenever' are part of the claim, so a strong response reacts to them. Stating a position with a reason before writing means the introduction, the topic sentences and the conclusion will all point the same way, which is what examiners mean by a clear position throughout.",
      },
      {
        title: "A body paragraph that develops one idea",
        body: "'The main drawback of car-free zones is reduced accessibility. People with limited mobility, as well as tradespeople who carry heavy equipment, may find it much harder to reach central addresses, and shops that sell bulky goods can lose customers who are unable to drive to the door.'",
        explanation:
          "The topic sentence names one idea (accessibility). The second sentence explains who is affected and how, with concrete groups rather than 'some people'. Nothing new is introduced that is not then explained. This is 'extended and supported', the descriptor that separates band 7 Task Response from band 6.",
      },
      {
        title: "A five-minute edit",
        body: "Draft: 'In conclusion, pedestrian zone bring many benefit to the city centres, however it create problem for a disabled people.'\nEdited: 'In conclusion, pedestrian zones bring many benefits to city centres; however, they create problems for disabled people.'",
        explanation:
          "Pass 2 (verbs) catches 'bring' and 'create' against their subjects. Pass 3 (nouns) catches 'zone', 'benefit', 'problem', the unnecessary 'the' and the wrong 'a'. Pass 4 (sentences) catches the comma splice before 'however'. Six errors are removed in under a minute because each pass looks for one thing.",
      },
    ],
    guided: [
      {
        id: "w7d4-g1",
        title: "Planning and editing decisions",
        instructions:
          "Questions 1-3 and 5-6: choose the best option. Question 4: type one word. All questions refer to this task: 'In many cities, the authorities are turning streets in the centre into car-free zones. Do the advantages of this development outweigh the disadvantages?'",
        questions: [
          {
            id: "w7d4-g1-q1",
            type: "multiple-choice",
            prompt: "What must the essay do to answer this question fully?",
            options: [
              "Discuss both advantages and disadvantages and state clearly which side is stronger",
              "Describe the advantages only, since the writer agrees with the policy",
              "Explain the causes of traffic congestion and suggest solutions",
              "Give a neutral description of both sides without any judgement",
            ],
            answer: ["Discuss both advantages and disadvantages and state clearly which side is stronger"],
            explanation:
              "'Do the advantages outweigh the disadvantages?' requires both sides and a judgement between them. A one-sided essay or a neutral list leaves part of the question unanswered and limits Task Response.",
            tag: "writing.task-response",
          },
          {
            id: "w7d4-g1-q2",
            type: "multiple-choice",
            prompt: "Which thesis statement gives the clearest position?",
            options: [
              "Although this policy creates real difficulties for some residents and businesses, I believe its benefits are considerably greater.",
              "This essay will discuss the advantages and disadvantages of car-free zones.",
              "There are many advantages and many disadvantages to this development.",
              "Car-free zones are a very controversial topic in the modern world today.",
            ],
            answer: [
              "Although this policy creates real difficulties for some residents and businesses, I believe its benefits are considerably greater.",
            ],
            explanation:
              "Only this sentence tells the reader which side outweighs the other. The other three announce or describe the topic without taking a position.",
            tag: "writing.task2-structure",
          },
          {
            id: "w7d4-g1-q3",
            type: "multiple-choice",
            prompt: "What should a five-minute plan contain?",
            options: [
              "Your position and, for each body paragraph, one main idea with a reason and an example",
              "A full first draft of the introduction and conclusion",
              "A list of ten possible ideas so that you can choose while writing",
              "A list of advanced words and idioms to include",
            ],
            answer: ["Your position and, for each body paragraph, one main idea with a reason and an example"],
            explanation:
              "The plan exists to remove decisions from the writing stage. Ten undeveloped ideas postpone the decisions, and drafting whole paragraphs in the plan uses time twice.",
            tag: "writing.task2-structure",
          },
          {
            id: "w7d4-g1-q4",
            type: "error-correction",
            prompt: "One word is wrong. Type the correct form of that word only: 'Pedestrian zones gives residents more space to walk.'",
            answer: ["give"],
            maxWords: 1,
            explanation: "The subject 'zones' is plural, so the verb must be 'give'. Agreement errors are caught in the second pass of the checklist.",
            tag: "grammar.sva",
          },
          {
            id: "w7d4-g1-q5",
            type: "multiple-choice",
            prompt:
              "Choose the best linker: 'Car-free zones reduce pollution in the centre. ______, they can make access harder for people with limited mobility.'",
            options: ["However", "Therefore", "Furthermore", "For instance"],
            answer: ["However"],
            explanation:
              "The second sentence contrasts a drawback with a benefit, so a contrast linker is needed. 'Therefore' signals a result, 'Furthermore' adds a similar point and 'For instance' introduces an example.",
            tag: "writing.cohesion",
          },
          {
            id: "w7d4-g1-q6",
            type: "multiple-choice",
            prompt: "You have five minutes left and a complete essay of about 280 words. What is the best use of the time?",
            options: [
              "Run the checklist passes: task, verbs, nouns, sentences, words",
              "Add a new body paragraph with one more idea",
              "Rewrite the introduction in more impressive language",
              "Count every word precisely",
            ],
            answer: ["Run the checklist passes: task, verbs, nouns, sentences, words"],
            explanation:
              "The essay is already long enough and complete, so the largest remaining gain is removing errors. A rushed extra paragraph adds new errors and is unlikely to be developed.",
            tag: "writing.time-management",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d4-i1",
        title: "Timed Task 2: car-free city centres",
        instructions:
          "Set a timer for 40 minutes. Use the first 5 minutes for question 1 (your plan), the next 30 for question 2 (the essay) and the final 5 to check it. After the timer, answer questions 3-6.",
        questions: [
          {
            id: "w7d4-i1-q1",
            type: "open-writing",
            prompt:
              "PLAN (5 minutes). Task: 'In many cities, the authorities are turning streets in the centre into car-free zones. Do the advantages of this development outweigh the disadvantages?' Write your position in one sentence and note one main idea, a reason and an example for each body paragraph.",
            guidance: [
              "Task Response: the plan covers both advantages and disadvantages and states which side is stronger.",
              "Coherence and Cohesion: each body paragraph has exactly one main idea.",
              "Lexical Resource: note two or three topic collocations you intend to use (for example 'exhaust fumes', 'limited mobility').",
              "Grammatical Range and Accuracy: notes do not need full sentences, but the position sentence should be one you can reuse.",
            ],
            modelAnswer:
              "Position: advantages outweigh disadvantages, provided public transport is adequate. BP1 disadvantages: accessibility (disabled people, tradespeople with equipment, bulky-goods shops); displaced traffic on surrounding roads. BP2 advantages: cleaner air and fewer collisions where most people walk; freed space for seating and markets, so visitors stay longer and shop takings rise. BP3: drawbacks manageable (exemptions, early delivery windows, frequent buses to the edge). Conclusion: restate that benefits are greater with careful planning.",
            minWords: 40,
            tag: "writing.task2-structure",
          },
          {
            id: "w7d4-i1-q2",
            type: "open-writing",
            prompt:
              "ESSAY (30 minutes writing + 5 minutes checking). 'In many cities, the authorities are turning streets in the centre into car-free zones. Do the advantages of this development outweigh the disadvantages?' Give reasons for your answer and include any relevant examples. Write at least 250 words.",
            guidance: [
              "Task Response: both sides are discussed, your judgement is stated in the introduction and repeated consistently in the conclusion, and each main idea is explained and supported.",
              "Coherence and Cohesion: clear paragraphing with one central idea per paragraph; linkers are accurate and not mechanical; pronouns and synonyms tie sentences together.",
              "Lexical Resource: precise topic vocabulary and natural collocations; no memorised phrases; few spelling errors.",
              "Grammatical Range and Accuracy: a mix of simple and complex sentences (concession, relative clauses, conditionals) with most sentences error-free.",
            ],
            modelAnswer:
              "City centres around the world are increasingly being closed to private vehicles. Although this policy creates real difficulties for some residents and businesses, I believe its benefits are considerably greater, provided that it is introduced alongside adequate public transport.\n\nThe main drawback of car-free zones is reduced accessibility. People with limited mobility, as well as tradespeople who carry heavy equipment, may find it much harder to reach central addresses, and shops that sell bulky goods can lose customers who are unable to drive to the door. There is also a risk that traffic is simply displaced: if drivers divert to the surrounding roads, congestion and pollution may worsen in neighbouring districts rather than disappear.\n\nNevertheless, these problems are outweighed by the gains in health and quality of life. Removing vehicles from narrow central streets lowers concentrations of exhaust fumes exactly where the greatest number of people walk, work and eat, and it sharply reduces the likelihood of collisions involving pedestrians. In addition, space that was once devoted to parking can be given over to seating, trees and markets, which tends to attract more visitors on foot. As a result, many retailers who initially oppose such schemes find that their takings rise, because people linger in a pleasant street far longer than they do beside a queue of traffic.\n\nFurthermore, the disadvantages can largely be managed. Exemptions for disabled drivers, timed delivery windows in the early morning and frequent bus or tram services to the edge of the zone address most accessibility concerns, whereas no comparable measure can make a traffic-filled street clean or quiet.\n\nIn conclusion, while pedestrianised centres inconvenience certain groups, I am convinced that the improvements in air quality, safety and commercial vitality make them worthwhile, especially when cities plan carefully for those who still need vehicle access.",
            minWords: 250,
            tag: "writing.task-response",
          },
          {
            id: "w7d4-i1-q3",
            type: "error-correction",
            prompt: "One word is wrong. Type the word that should replace it: 'There are less cars in the centre than there were ten years ago.'",
            answer: ["fewer"],
            maxWords: 1,
            explanation: "'Cars' is a countable plural noun, so 'fewer' is required. 'Less' is used with uncountable nouns such as 'traffic'.",
            tag: "grammar.countability",
          },
          {
            id: "w7d4-i1-q4",
            type: "error-correction",
            prompt: "One word must be deleted. Type that word: 'This essay will discuss about both views before reaching a conclusion.'",
            answer: ["about"],
            maxWords: 1,
            explanation: "'Discuss' is a transitive verb and takes a direct object: 'discuss both views'. The noun takes the preposition ('a discussion about'), the verb does not.",
            tag: "grammar.prepositions",
          },
          {
            id: "w7d4-i1-q5",
            type: "multiple-choice",
            prompt: "Which sentence uses articles correctly?",
            options: [
              "Pollution is a serious problem in the centre of most large cities.",
              "The pollution is serious problem in centre of most large cities.",
              "Pollution is the serious problem in a centre of the most large cities.",
              "A pollution is a serious problem in the centre of the most large cities.",
            ],
            answer: ["Pollution is a serious problem in the centre of most large cities."],
            explanation:
              "'Pollution' in general takes no article; 'a serious problem' is one of several, so singular countable with 'a'; 'the centre' is specific; 'most large cities' is general, so no 'the'.",
            tag: "grammar.articles",
          },
          {
            id: "w7d4-i1-q6",
            type: "multiple-choice",
            prompt: "When the timer ends, your essay is about 220 words long. Which statement is most accurate?",
            options: [
              "The essay is under the 250-word minimum and is likely to lose marks, so pacing and planning need adjusting",
              "Length does not matter as long as the grammar is accurate",
              "The examiner will stop reading at 220 words but will not lower the score",
              "Short essays score higher because they contain fewer mistakes",
            ],
            answer: [
              "The essay is under the 250-word minimum and is likely to lose marks, so pacing and planning need adjusting",
            ],
            explanation:
              "The task instruction is 'at least 250 words'. An under-length essay rarely develops its ideas enough for a high Task Response score. The remedy lies in the plan: two ideas each with a reason and an example reliably produce enough words.",
            tag: "writing.task-response",
          },
        ],
      },
    ],
    errorReview: [
      "Starting to write without a position and discovering your opinion in the conclusion.",
      "Answering only one side of an advantages and disadvantages question, or never saying which side is stronger.",
      "Listing three or four ideas in a paragraph without explaining any of them.",
      "Running out of time before the conclusion.",
      "Using the last five minutes to add content instead of checking.",
      "Checking 'for mistakes' in general rather than one error type per pass.",
    ],
    completionCriteria: [
      "An essay of at least 250 words was completed within 40 minutes, including a written plan and a conclusion.",
      "All five checklist passes were carried out and the number of corrections made in each pass was recorded.",
      "The essay has been compared with the model answer and one concrete improvement to planning or development has been noted.",
    ],
    tags: [
      "writing.task2-structure",
      "writing.task-response",
      "writing.cohesion",
      "writing.time-management",
      "grammar.sva",
      "grammar.articles",
    ],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w7d5",
    week: 7,
    day: 5,
    title: "Full Speaking Simulation and Self-Rating",
    skill: "speaking",
    minutes: 100,
    objective:
      "Record a complete back-to-back simulation of Speaking Parts 1-3 and rate it against the four assessment criteria using evidence from the recording.",
    concept: [
      {
        type: "p",
        text: "The Speaking test is a recorded face-to-face interview lasting 11-14 minutes. Part 1 (4-5 minutes) asks short questions on familiar topics. In Part 2 (3-4 minutes) you have one minute to prepare, with notes allowed, and then speak for one to two minutes on a cue card. Part 3 (4-5 minutes) is a discussion of more abstract questions linked to the Part 2 topic. Practising the parts separately is useful, but it hides the real difficulty: staying fluent and accurate for a quarter of an hour without a break.",
      },
      { type: "h", text: "Setting up the simulation" },
      {
        type: "list",
        items: [
          "Use the app's recorder or a phone. Sit upright at a table and speak at conversation volume.",
          "Run the three parts in one recording with no pauses, re-starts or dictionaries.",
          "Read each question aloud or have it read to you, then answer immediately. In Part 2, time one minute of preparation and stop yourself at two minutes.",
          "If you make a mistake, correct it once and continue, exactly as you would in the test.",
        ],
      },
      { type: "h", text: "Target answer lengths" },
      {
        type: "table",
        headers: ["Part", "Typical answer", "Shape"],
        rows: [
          ["1", "2-3 sentences, about 15-20 seconds", "Answer + reason or detail + small example"],
          ["2", "1 minute 45 seconds to 2 minutes", "Follow the bullets, then add feelings, a comparison or what happened next"],
          ["3", "4-6 sentences, about 30-45 seconds", "Opinion + reason + example + contrast or consequence"],
        ],
      },
      { type: "h", text: "The self-rating routine" },
      {
        type: "list",
        items: [
          "First listening: do not stop the recording. Note your overall impression and mark the times of any long silences.",
          "Second listening: transcribe exactly one minute of Part 2 and one Part 3 answer, including every 'er', repetition and error.",
          "Fluency and Coherence: count pauses longer than two seconds and count self-repetitions. Are ideas linked, or just placed side by side?",
          "Lexical Resource: underline every word used three or more times. Circle any less common or precise items and any paraphrase used to get round a missing word.",
          "Grammatical Range and Accuracy: count the error-free sentences in your transcript and list the complex structures you used.",
          "Pronunciation: mark words you could not understand immediately on replay, and listen for flat intonation or missing word endings.",
        ],
      },
      {
        type: "tip",
        text: "Rate evidence, not feelings. 'I sounded nervous' is not a finding. 'Seven pauses over two seconds in Part 2, five of them before a noun' is a finding that you can train.",
      },
      {
        type: "p",
        text: "Your self-rating is an estimate, not an official band. Its purpose is to show direction: compare this recording with next week's on the same counts, and choose one criterion to work on at a time.",
      },
    ],
    workedExamples: [
      {
        title: "Rating a Part 1 answer",
        body: "Question: 'Do you prefer studying in the morning or in the evening?'\nAnswer A: 'Morning. Because it is quiet.'\nAnswer B: 'Definitely the morning. My mind is much clearer before lunch, so I try to do anything that needs real concentration, like writing, before about eleven. In the evening I can manage lighter tasks, but that's all.'",
        explanation:
          "Answer A is accurate but gives the examiner almost nothing to assess. Answer B takes about 15 seconds, gives a direct answer, a reason, an example and a contrast, and shows range naturally ('anything that needs real concentration', 'I can manage lighter tasks'). It is longer without being a speech, which is the right register for Part 1.",
      },
      {
        title: "Evidence from a one-minute transcript",
        body: "'So I want to talk about... er... cooking. I learned cooking when I was... when I was nineteen, because I moved to another city for study and... er... there was nobody cook for me. At first it was very difficult, I burn many things, but my flatmate, who was really good cook, she show me some basic thing.'\nCounts: 3 filled pauses, 1 repetition; 'cook' or 'cooking' 4 times; errors: 'nobody cook', 'I burn', 'good cook' (article), 'she show', 'basic thing'.",
        explanation:
          "Fluency is reasonable: the pauses are short and the story moves forward. The clearest weakness is grammatical accuracy, specifically past tense endings and articles, since five errors occur in three sentences. The relative clause 'who was really good cook' shows range. The training target is therefore past simple accuracy in narrative, not 'speak faster' or 'use bigger words'.",
      },
      {
        title: "Extending a Part 3 answer",
        body: "Question: 'Why do some adults find it hard to learn new skills?'\nAnswer: 'I think the main obstacle is time rather than ability. Most adults are juggling work and family, so practice gets squeezed into odd moments, and without regular practice progress is slow. On top of that, adults are often afraid of looking foolish, whereas children don't mind making mistakes. So it's less about the brain and more about circumstances and confidence.'",
        explanation:
          "The answer states a position, gives a reason with a consequence, adds a second factor with a contrast ('whereas children...') and closes by summarising. It lasts about 30 seconds. Notice that the speaker generalises ('most adults', 'often') instead of talking about themselves: Part 3 rewards discussion of people in general.",
      },
    ],
    guided: [
      {
        id: "w7d5-g1",
        title: "Rating practice: find the main weakness",
        instructions:
          "Each item gives a short transcript or a situation. Choose the best answer. The aim is to practise matching evidence to the correct criterion before you rate your own recording.",
        questions: [
          {
            id: "w7d5-g1-q1",
            type: "multiple-choice",
            prompt:
              "Transcript: 'I like... er... I like, you know, the the city because... er... it's, how to say, it's... convenient.' Which criterion is most clearly limited here?",
            options: ["Fluency and Coherence", "Lexical Resource", "Grammatical Range and Accuracy", "Pronunciation"],
            answer: ["Fluency and Coherence"],
            explanation:
              "The grammar and vocabulary of the finished sentence are acceptable; the problem is the delivery: repeated words, filled pauses and hesitation within a simple idea.",
            tag: "speaking.fluency",
          },
          {
            id: "w7d5-g1-q2",
            type: "multiple-choice",
            prompt:
              "Transcript: 'My hometown is good. The food is good, the people are good, and the weather is also very good.' Which criterion is most clearly limited?",
            options: ["Lexical Resource", "Fluency and Coherence", "Grammatical Range and Accuracy", "Pronunciation"],
            answer: ["Lexical Resource"],
            explanation:
              "The speaker is fluent and accurate but uses one all-purpose adjective four times. Precise alternatives ('varied', 'welcoming', 'mild') would show range.",
            tag: "speaking.lexical-resource",
          },
          {
            id: "w7d5-g1-q3",
            type: "multiple-choice",
            prompt:
              "Transcript: 'Yesterday I go to the market and I buy many vegetable because my mother want to cook.' Which criterion is most clearly limited?",
            options: ["Grammatical Range and Accuracy", "Lexical Resource", "Fluency and Coherence", "Pronunciation"],
            answer: ["Grammatical Range and Accuracy"],
            explanation:
              "There are four basic errors in one sentence: three past tense verbs left in the base form and a missing plural. The message is clear and fluent, so accuracy is the priority.",
            tag: "speaking.grammar",
          },
          {
            id: "w7d5-g1-q4",
            type: "multiple-choice",
            prompt: "In Part 2 you have covered all the bullet points after 55 seconds. What is the best thing to do?",
            options: [
              "Keep speaking: add how you felt, a comparison with now, or what happened afterwards",
              "Stop and tell the examiner you have finished",
              "Repeat your first point in the same words",
              "Wait silently for the examiner's next question",
            ],
            answer: ["Keep speaking: add how you felt, a comparison with now, or what happened afterwards"],
            explanation:
              "You are expected to speak for one to two minutes, and the examiner will stop you when time is up. Extending with feelings, contrasts or consequences adds new language; repetition and silence add none.",
            tag: "speaking.part2",
          },
          {
            id: "w7d5-g1-q5",
            type: "multiple-choice",
            prompt: "Which finding from a self-rating session is the most useful for planning practice?",
            options: [
              "Six pauses of more than two seconds in Part 2, mostly while searching for a noun",
              "I did not sound very confident",
              "My English is not good enough yet",
              "Part 3 felt quite difficult",
            ],
            answer: ["Six pauses of more than two seconds in Part 2, mostly while searching for a noun"],
            explanation:
              "It is countable, located in a specific part and points to a cause (vocabulary retrieval), so it can be trained and measured again next week. The others are impressions with no action attached.",
            tag: "speaking.self-assessment",
          },
          {
            id: "w7d5-g1-q6",
            type: "multiple-choice",
            prompt: "Which structure suits most Part 3 answers?",
            options: [
              "Opinion, reason, example, then a contrast or consequence",
              "A single short sentence, so that the examiner can ask more questions",
              "A personal story about your childhood lasting two minutes",
              "A list of five different ideas with no explanation",
            ],
            answer: ["Opinion, reason, example, then a contrast or consequence"],
            explanation:
              "Part 3 assesses your ability to discuss and justify ideas. One developed idea with a reason, an example and a qualification shows coherence and range in 30-45 seconds.",
            tag: "speaking.part3",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d5-i1",
        title: "Recorded simulation: Parts 1, 2 and 3",
        instructions:
          "Start one recording and complete questions 1-3 back to back without stopping. Then carry out the two-listening self-rating routine and answer questions 4-6.",
        questions: [
          {
            id: "w7d5-i1-q1",
            type: "open-speaking",
            prompt:
              "PART 1 (about 4.5 minutes). Answer each question in two or three sentences. Daily routine: What is the busiest part of your day? Has your routine changed much in the last few years? Do you think routines are important? Weather: What kind of weather do you enjoy most? Does the weather affect your mood? Has the climate in your area changed since you were a child? Reading: What do you usually read? Do you prefer reading on paper or on a screen? Did you read much as a child?",
            guidance: [
              "Fluency and Coherence: answer directly and without long pauses; each answer has a reason or detail, not just a yes or no.",
              "Lexical Resource: avoid repeating the words of the question; use at least one precise adjective or collocation per topic.",
              "Grammatical Range and Accuracy: the questions invite present, past ('Did you...') and present perfect ('Has... changed'); check that your tenses follow them.",
              "Pronunciation: clear word endings (-s, -ed) and natural stress on the key word of each sentence.",
            ],
            seconds: 270,
            tag: "speaking.part1",
          },
          {
            id: "w7d5-i1-q2",
            type: "open-speaking",
            prompt:
              "PART 2. Prepare for exactly one minute (notes allowed), then speak for up to two minutes. Describe a skill you learned outside school or university. You should say: what the skill is; when and how you learned it; who helped you or what resources you used; and explain why this skill is useful to you.",
            guidance: [
              "Fluency and Coherence: speak for close to two minutes; move through the bullets with clear signals ('As for how I learned it...', 'The reason it matters to me is...').",
              "Lexical Resource: use specific vocabulary for the skill and for learning ('pick up', 'get the hang of', 'trial and error').",
              "Grammatical Range and Accuracy: past simple and past continuous for the story, present tenses for why it is useful now; at least one 'used to' or third conditional if natural.",
              "Pronunciation: vary your intonation so that the story sounds told, not read; chunk long sentences with short pauses in sensible places.",
            ],
            modelAnswer:
              "I'd like to talk about cooking, which I taught myself, more or less, when I was nineteen. I'd just moved to another city to study, and for the first time there was nobody to cook for me. For the first few weeks I lived on instant noodles and toast, and honestly I felt terrible, so I decided I had to learn properly. As for how I learned, it was mostly trial and error. I started by watching short videos and copying them step by step, and I burned quite a lot of rice along the way. I was also lucky that one of my flatmates was a really confident cook. She showed me some basics, like how to hold a knife and how to tell when oil is hot enough, and those small things made a huge difference. The reason this skill matters to me is partly practical: I eat much better and spend far less than I would if I ordered food every day. But it's more than that. Cooking has become the way I switch off after studying, because you can't really worry about an exam while you're chopping onions. And if I hadn't learned to cook, I don't think I'd have made half the friends I have now, because inviting people for a meal turned out to be the easiest way to get to know them.",
            seconds: 120,
            tag: "speaking.part2",
          },
          {
            id: "w7d5-i1-q3",
            type: "open-speaking",
            prompt:
              "PART 3 (about 5 minutes). Answer each question for 30-45 seconds. Which practical skills do you think everyone should learn, and why? Why do some adults find it difficult to learn something new? Is it better to learn a skill from a teacher or by yourself? How has technology changed the way people learn skills? Do you think schools should spend more time on practical skills than on academic subjects? Which skills are likely to become more important in the future?",
            guidance: [
              "Fluency and Coherence: each answer has an opinion, a reason and an example; use a short thinking phrase instead of silence if you need a moment.",
              "Lexical Resource: speak about people in general ('most adults', 'employers', 'younger generations') and use topic vocabulary such as 'hands-on', 'self-taught', 'transferable skills'.",
              "Grammatical Range and Accuracy: include comparison, conditionals ('If schools spent more time on...') and speculation about the future ('is likely to', 'may well').",
              "Pronunciation: stress contrast words ('whereas', 'on the other hand') and keep your voice from dropping to a mumble at the end of long answers.",
            ],
            seconds: 300,
            tag: "speaking.part3",
          },
          {
            id: "w7d5-i1-q4",
            type: "multiple-choice",
            prompt: "How long does the complete IELTS Speaking test last?",
            options: ["11-14 minutes", "5-8 minutes", "20-25 minutes", "30 minutes"],
            answer: ["11-14 minutes"],
            explanation: "The three parts together take 11-14 minutes: roughly 4-5 minutes for Part 1, 3-4 for Part 2 including preparation, and 4-5 for Part 3.",
            tag: "speaking.format",
          },
          {
            id: "w7d5-i1-q5",
            type: "multiple-choice",
            prompt: "What happens during the preparation time in Part 2?",
            options: [
              "You have one minute and may make notes",
              "You have two minutes but may not write anything",
              "You have thirty seconds and may ask the examiner for ideas",
              "There is no preparation time",
            ],
            answer: ["You have one minute and may make notes"],
            explanation: "You are given the cue card, paper and a pencil, and one minute to prepare. Keywords for each bullet are more useful than sentences, which you would not have time to write.",
            tag: "speaking.part2",
          },
          {
            id: "w7d5-i1-q6",
            type: "multiple-choice",
            prompt: "How should you treat the band estimate from your self-rating?",
            options: [
              "As a rough indicator for tracking change, supported by counts from the recording",
              "As an accurate prediction of your test-day band",
              "As meaningless, because only examiners can listen properly",
              "As a reason to stop practising if the estimate is high",
            ],
            answer: ["As a rough indicator for tracking change, supported by counts from the recording"],
            explanation:
              "Self-ratings are not official scores and cannot predict a result, but repeated measurement of the same evidence (pauses, repeated words, error-free sentences) shows reliably whether you are improving.",
            tag: "speaking.self-assessment",
          },
        ],
      },
    ],
    errorReview: [
      "Stopping and restarting the recording after a mistake, which removes the pressure you are trying to practise.",
      "Giving one-word or one-sentence answers in Part 1.",
      "Finishing Part 2 in under a minute because only the bullet points were covered.",
      "Answering Part 3 questions with personal anecdotes only, instead of discussing people in general.",
      "Rating the recording from memory or from feelings instead of from a transcript and counts.",
      "Trying to fix all four criteria at once rather than choosing one target for the next recording.",
    ],
    completionCriteria: [
      "One uninterrupted recording of at least 11 minutes covering Parts 1, 2 and 3 exists.",
      "One minute of Part 2 and one Part 3 answer have been transcribed word for word.",
      "Counts have been recorded for long pauses, words repeated three or more times and error-free sentences.",
      "One criterion and one specific target have been chosen for the next recording.",
    ],
    tags: ["speaking.part1", "speaking.part2", "speaking.part3", "speaking.fluency", "speaking.self-assessment"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w7d6",
    week: 7,
    day: 6,
    title: "Repeated-Error Analysis: The Mistake Notebook",
    skill: "strategy",
    minutes: 100,
    objective:
      "Build a mistake notebook from this week's timed work, convert the three most frequent errors into personal rules and test those rules in a targeted mixed drill.",
    concept: [
      {
        type: "p",
        text: "Moving from 6.5 towards 8 is less about learning new material than about no longer losing marks in the same few ways. Most candidates at this level have between three and six repeated errors that account for the majority of their lost marks. They are invisible while you only count scores, and obvious as soon as you write them down in one place.",
      },
      { type: "h", text: "What goes in the notebook" },
      {
        type: "table",
        headers: ["Column", "What to write", "Example"],
        rows: [
          ["Date and source", "Where the error happened", "Day 1 drill, question 6"],
          ["The error", "What you wrote and what was correct", "Wrote NOT GIVEN; answer FALSE"],
          ["Tag", "The skill and type", "reading.tfng"],
          ["Cause", "One specific reason", "Missed 'while moist'; did not read to the end of the clause"],
          ["Rule", "A 'When..., I must...' instruction", "When a statement has a condition, I must find the same condition in the text"],
          ["Re-test", "Date and result of the next attempt", "Re-test in 3 days: correct"],
        ],
      },
      { type: "h", text: "From error to rule" },
      {
        type: "p",
        text: "A cause describes the past; a rule tells you what to do next time. A good rule names a trigger you can notice during the test and a single action. 'Be more careful' is not a rule because nothing triggers it. 'When I copy a word from the passage, I must compare it letter by letter' is a rule: the trigger is copying, the action is comparing.",
      },
      {
        type: "list",
        items: [
          "Weak: 'I need to improve my grammar.' Strong: 'When I write the number of + plural noun, I must use a singular verb.'",
          "Weak: 'Listen better.' Strong: 'When a speaker says actually, but or it used to be, I must wait for the corrected answer.'",
          "Weak: 'Manage time.' Strong: 'When a reading question passes 90 seconds, I must guess, mark it and move on.'",
        ],
      },
      { type: "h", text: "The three-strikes principle" },
      {
        type: "p",
        text: "One error is an accident. The same tag twice is a warning. Three times is a pattern, and patterns get a dedicated drill: ten to fifteen items of exactly that type, done slowly at first, then under time pressure. Re-test after three days and again after a week. A rule leaves the active list only when you have passed two re-tests in a row.",
      },
      {
        type: "tip",
        text: "Keep a one-page 'top five rules' card at the front of the notebook and read it before every timed practice. Rules that are read just before performance are far more likely to be applied during it.",
      },
      {
        type: "p",
        text: "Review the notebook by tag, not by date. Sorting by tag shows that, for example, four separate listening errors over two weeks were all plural endings. That is one problem with one fix, not four different mistakes.",
      },
    ],
    workedExamples: [
      {
        title: "A complete notebook entry",
        body: "Date and source: Day 2, Part 4 drill, question 5\nThe error: wrote 'lorry'; answer 'lorries'\nTag: listening.spelling\nCause: heard the word correctly but wrote it before checking the gap; 'heavy ______' after 'roads used by' needs a plural\nRule: When I write a countable noun in a gap, I must check whether the sentence needs a plural.\nRe-test: 3 days",
        explanation:
          "The entry separates what happened from why. The cause is not 'careless' but a specific missing check, and the rule has a trigger (writing a countable noun) and an action (check for a plural). Because the tag is recorded, this entry can later be grouped with other form errors.",
      },
      {
        title: "Finding the pattern",
        body: "Entries from one week, sorted by tag:\nreading.tfng x 4 (three of them FALSE answered as NOT GIVEN)\ngrammar.articles x 3\nlistening.spelling x 2\nreading.matching-headings x 1\nwriting.task1-overview x 1",
        explanation:
          "Eleven errors reduce to two patterns. The priority is not 'reading' in general but one confusion inside one question type: treating contradicted statements as not given. The second priority is articles. The single headings and overview errors are logged but do not yet earn a drill.",
      },
      {
        title: "Rewriting a weak rule",
        body: "First attempt: 'I should read True/False/Not Given questions more carefully.'\nRevised: 'When I am about to choose NOT GIVEN, I must first ask: does the text say something that cannot be true at the same time as the statement? If yes, the answer is FALSE.'",
        explanation:
          "The first version cannot be followed because it gives no moment at which to act. The revised version triggers at the exact point of the error (the decision to choose NOT GIVEN) and supplies a test question that distinguishes the two answers.",
      },
    ],
    guided: [
      {
        id: "w7d6-g1",
        title: "Classify the error and choose the rule",
        instructions: "For each situation, choose the best label or the best rule.",
        questions: [
          {
            id: "w7d6-g1-q1",
            type: "multiple-choice",
            prompt:
              "A candidate writes 'the wooden bridge' for a gap marked ONE WORD ONLY. The recording said 'a wooden bridge' and the notes read 'crossed by a wooden ______'. What is the cause?",
            options: [
              "Instructions: the word limit was ignored and words already printed were repeated",
              "Vocabulary: the candidate did not know the word 'bridge'",
              "Misheard: the candidate confused two similar sounds",
              "Paraphrase: the candidate did not recognise a synonym",
            ],
            answer: ["Instructions: the word limit was ignored and words already printed were repeated"],
            explanation:
              "The candidate heard and understood everything. The mark is lost because three words were written where one was allowed, and 'wooden' is already printed in the notes. The answer was simply 'bridge'.",
            tag: "listening.word-limit",
          },
          {
            id: "w7d6-g1-q2",
            type: "multiple-choice",
            prompt: "Which of these is a usable rule for the mistake notebook?",
            options: [
              "When I finish a Task 1 introduction, I must write the overview next, before any figures.",
              "I must try harder in Task 1.",
              "My overviews are usually weak.",
              "Task 1 is my worst task and I need more practice.",
            ],
            answer: ["When I finish a Task 1 introduction, I must write the overview next, before any figures."],
            explanation:
              "It has a trigger (finishing the introduction) and one action (write the overview). The others are intentions or descriptions; none tells you what to do at a particular moment.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w7d6-g1-q3",
            type: "multiple-choice",
            prompt:
              "A candidate gets a matching-headings question wrong in a timed drill but answers it correctly at once when re-attempting without a timer. What is the most likely label?",
            options: ["Time", "Vocabulary", "Paraphrase", "Logic"],
            answer: ["Time"],
            explanation:
              "If the untimed attempt succeeds immediately, comprehension and technique are adequate. The error was produced by pressure or by an earlier question using too many minutes.",
            tag: "reading.time-management",
          },
          {
            id: "w7d6-g1-q4",
            type: "multiple-choice",
            prompt: "According to the three-strikes principle, when does an error earn its own dedicated drill?",
            options: [
              "When the same tag has appeared three times",
              "The first time it appears",
              "Only if it appears in a full mock test",
              "When it has not appeared for two weeks",
            ],
            answer: ["When the same tag has appeared three times"],
            explanation:
              "One occurrence may be chance and two is a warning. Three occurrences show a pattern that will keep costing marks unless it is trained directly.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w7d6-g1-q5",
            type: "multiple-choice",
            prompt: "When can a rule be removed from your active 'top five' card?",
            options: [
              "After two successful re-tests in a row, spaced several days apart",
              "As soon as you have written it down",
              "After reading it three times",
              "Never: every rule stays active until the test",
            ],
            answer: ["After two successful re-tests in a row, spaced several days apart"],
            explanation:
              "Writing or reading a rule does not show that behaviour has changed. Spaced re-tests do, and removing mastered rules keeps the card short enough to be read before every practice.",
            tag: "strategy.error-analysis",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d6-i1",
        title: "Targeted mixed drill",
        instructions:
          "Allow 12 minutes. This drill samples the most common repeated errors at this level. For every item you get wrong, write a full notebook entry with a rule.",
        questions: [
          {
            id: "w7d6-i1-q1",
            type: "error-correction",
            prompt: "One word is wrong. Type the correct word only: 'The number of students who study abroad have risen sharply.'",
            answer: ["has"],
            maxWords: 1,
            explanation: "The subject is 'the number', which is singular, so the verb is 'has'. The plural nouns 'students' and the clause 'who study abroad' are not the subject.",
            tag: "grammar.sva",
          },
          {
            id: "w7d6-i1-q2",
            type: "multiple-choice",
            prompt: "Choose the correct pair: '______ unemployment is ______ serious problem in many cities.'",
            options: ["no article / a", "The / a", "An / the", "no article / the"],
            answer: ["no article / a"],
            explanation: "'Unemployment' is uncountable and general, so it takes no article. 'Problem' is singular and countable, mentioned as one of many, so it takes 'a'.",
            tag: "grammar.articles",
          },
          {
            id: "w7d6-i1-q3",
            type: "sentence-completion",
            prompt: "Complete with the correct form of 'rise': 'Since 2010, the figure ______ steadily.'",
            answer: ["has risen", "has been rising"],
            maxWords: 3,
            explanation: "'Since 2010' connects a past starting point to the present, which requires the present perfect (simple or continuous), not the past simple.",
            tag: "grammar.tenses",
          },
          {
            id: "w7d6-i1-q4",
            type: "multiple-choice",
            prompt: "Choose the correct preposition: 'There was a sharp rise ______ the number of commuters.'",
            options: ["in", "of", "at", "on"],
            answer: ["in"],
            explanation: "'A rise in' is followed by the thing that changes. 'Of' is used before the amount: 'a rise of 10%'.",
            tag: "grammar.prepositions",
          },
          {
            id: "w7d6-i1-q5",
            type: "true-false-not-given",
            prompt:
              "Text: 'The trial was abandoned after two years because its funding ran out.' Statement: 'The trial ended because its results were disappointing.'",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "The text gives a different reason for the same event (lack of funding). When the text supplies its own reason and the statement supplies another, the statement is contradicted, not 'not given'.",
            tag: "reading.tfng",
          },
          {
            id: "w7d6-i1-q6",
            type: "true-false-not-given",
            prompt: "Text: 'The museum attracted record visitor numbers in its first year.' Statement: 'The museum made a profit in its first year.'",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation:
              "High visitor numbers do not tell us about profit: costs are unknown. The text neither confirms nor contradicts the statement, so any answer other than NOT GIVEN relies on an assumption.",
            tag: "reading.tfng",
          },
          {
            id: "w7d6-i1-q7",
            type: "multiple-choice",
            prompt:
              "The instruction is NO MORE THAN TWO WORDS. The speaker says: 'The village is reached by a narrow wooden bridge.' The notes read: 'Access: by a narrow ______'. Which answer is correct?",
            options: ["wooden bridge", "a narrow wooden bridge", "narrow wooden bridge", "the bridge made of wood"],
            answer: ["wooden bridge"],
            explanation: "'A narrow' is already printed, so repeating it is wrong and breaks the limit. 'Wooden bridge' completes the note in two words exactly as heard.",
            tag: "listening.word-limit",
          },
          {
            id: "w7d6-i1-q8",
            type: "multiple-choice",
            prompt: "Choose the natural collocation: 'Rising sea levels ______ a significant threat to coastal cities.'",
            options: ["pose", "make", "do", "give"],
            answer: ["pose"],
            explanation: "The standard academic collocation is 'pose a threat' (also 'present a threat'). 'Make', 'do' and 'give' do not collocate with 'threat' in this sense.",
            tag: "vocab.collocation",
          },
          {
            id: "w7d6-i1-q9",
            type: "error-correction",
            prompt: "Type the correct spelling of the misspelt word: 'The goverment has announced a new policy.'",
            answer: ["government"],
            maxWords: 1,
            explanation: "'Government' keeps the 'n' of 'govern' even though the sound is often dropped in speech. Words whose spelling differs from their pronunciation belong on your personal list.",
            tag: "listening.spelling",
          },
          {
            id: "w7d6-i1-q10",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "Car ownership has risen; as a result, congestion has worsened.",
              "Car ownership has risen, as a result congestion has worsened.",
              "Car ownership has risen as a result, congestion has worsened.",
              "Car ownership has risen, congestion has worsened.",
            ],
            answer: ["Car ownership has risen; as a result, congestion has worsened."],
            explanation:
              "Two independent clauses cannot be joined by a comma alone (a comma splice). A semicolon, or a full stop, is needed before the linking phrase 'as a result', which is then followed by a comma.",
            tag: "grammar.fragments-run-ons",
          },
        ],
      },
    ],
    errorReview: [
      "Recording only the score of a practice set and not the individual errors.",
      "Writing 'careless' as the cause, which hides the real missing step.",
      "Writing rules with no trigger, such as 'be more careful' or 'improve grammar'.",
      "Reviewing the notebook in date order, so that patterns across weeks stay hidden.",
      "Never re-testing, and therefore never finding out whether a rule has changed behaviour.",
    ],
    completionCriteria: [
      "The notebook contains an entry for every error made on Days 1-4 of this week, each with a tag, a cause and a rule.",
      "Entries have been sorted by tag and the three most frequent tags identified.",
      "A 'top five rules' card has been written in 'When..., I must...' form.",
      "The mixed drill has been completed and re-test dates set for any item answered wrongly.",
    ],
    tags: [
      "strategy.error-analysis",
      "grammar.sva",
      "grammar.articles",
      "grammar.tenses",
      "reading.tfng",
      "listening.word-limit",
      "listening.spelling",
    ],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w7d7",
    week: 7,
    day: 7,
    title: "Weekly Mock and Review: Endurance and Pacing",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Sit a full mock test under exam conditions, hold a planned pace across all sections and produce a written review that names the three highest-value errors to fix.",
    concept: [
      {
        type: "p",
        text: "A mock is not a longer practice set. Its purpose is to test the things that single-skill practice cannot: concentration over nearly three hours, pacing decisions when you are tired, and recovery after a section that goes badly. Listening, Reading and Writing are taken one after another with no breaks between them, so today you should do the same. Speaking may be scheduled at a different time, so it can be recorded separately.",
      },
      { type: "h", text: "The papers and a pacing plan" },
      {
        type: "table",
        headers: ["Paper", "Format", "Pacing plan"],
        rows: [
          ["Listening", "4 parts, 40 questions, about 30 minutes, heard once", "Use every pause to read ahead; on paper, 10 minutes to transfer answers at the end"],
          ["Academic Reading", "3 passages, 40 questions, 60 minutes, no extra transfer time", "About 17 / 20 / 23 minutes; answers go straight onto the answer sheet"],
          ["Writing", "2 tasks, 60 minutes", "Task 1: 20 minutes; Task 2: 40 minutes (5 plan, 30 write, 5 check)"],
          ["Speaking", "3 parts, 11-14 minutes", "Record Parts 1-3 back to back"],
        ],
      },
      { type: "h", text: "Mock conditions" },
      {
        type: "list",
        items: [
          "One sitting, phone on silent and out of reach, no dictionary, no pausing the audio.",
          "A visible clock or timer. Write your target finishing times at the top of each paper before you start it.",
          "Handwrite if you will take the paper-based test; type if you will take the computer-delivered test.",
          "Do not mark anything until all three papers are finished.",
        ],
      },
      { type: "h", text: "Endurance" },
      {
        type: "p",
        text: "Errors cluster where attention dips: typically Listening Part 3, the third reading passage, and the second half of the Task 2 essay. Know your own dip in advance. Simple resets help: put the pen down for five seconds between sections, breathe out slowly, and begin the next section as a new test. A bad section is finished business; marks lost there cannot be recovered by thinking about them during the next one.",
      },
      {
        type: "tip",
        text: "There is no penalty for a wrong answer in Listening or Reading. In the final minute of each, make sure no answer space is empty.",
      },
      { type: "h", text: "The review" },
      {
        type: "list",
        items: [
          "Mark Listening and Reading, and record raw scores by part and by passage, not only totals.",
          "Compare actual finishing times with your plan. Where did the plan break?",
          "Label every error with the post-mortem categories from Days 1 and 2 and add the entries to your notebook.",
          "Check the two writing tasks against the checklists from Days 3 and 4.",
          "Choose the three errors that, if fixed, would recover the most marks. These become next week's targets.",
        ],
      },
      {
        type: "p",
        text: "Treat a mock score as one measurement with some noise in it. A single result can be a point or two above or below your real level; the trend across several mocks, and the pattern of errors inside them, tell you much more.",
      },
    ],
    workedExamples: [
      {
        title: "Reading a section breakdown",
        body: "Listening: Part 1 10/10, Part 2 9/10, Part 3 6/10, Part 4 8/10 = 33/40\nReading: Passage 1 12/13, Passage 2 11/13, Passage 3 8/14 = 31/40\nReading times: Passage 1 21 min, Passage 2 22 min, Passage 3 17 min",
        explanation:
          "The totals look similar, but the breakdowns point to different problems. In Listening the loss is concentrated in Part 3, which suggests distractors in multi-speaker discussion. In Reading, Passage 3 was the weakest and also had the least time: four minutes too long on each of the first two passages left only 17 minutes for the hardest text. The first fix is pacing on Passages 1 and 2, not harder reading practice.",
      },
      {
        title: "Recovering during the test",
        body: "Situation: in Listening Part 3 a candidate loses the thread and misses questions 24 and 25.\nResponse: writes a quick guess for both, moves a finger to question 26, reads its keywords and listens for them. At the end, checks that 24 and 25 are not blank.",
        explanation:
          "The damage is limited to two marks. The typical alternative, trying to work out 24 while the recording continues, often costs 26 and 27 as well. Recovery is a skill: locate the next question, re-enter, and leave the lost marks behind.",
      },
      {
        title: "Choosing three targets from a review",
        body: "Review notes: 4 x Listening Part 3 distractor errors; 3 x reading questions unanswered in Passage 3 through lack of time; 5 article errors in Task 2; 1 misspelling; 1 heading error; Task 1 took 24 minutes.\nTargets chosen: (1) Part 3 correction signals; (2) hold Passages 1 and 2 to 37 minutes combined; (3) article pass in the Task 2 check.",
        explanation:
          "The three targets cover the largest clusters of lost marks and each is a trainable behaviour. The single spelling and heading errors are logged but not prioritised. The Task 1 overrun is linked to the pacing target and can be handled with the 3-14-3 routine.",
      },
    ],
    guided: [
      {
        id: "w7d7-g1",
        title: "Pacing decisions before the mock",
        instructions: "Answer these before you begin the mock. They rehearse the decisions you will need to make under pressure.",
        questions: [
          {
            id: "w7d7-g1-q1",
            type: "multiple-choice",
            prompt: "Forty minutes into the Reading paper you are still finishing Passage 2. What should you do?",
            options: [
              "Guess the remaining Passage 2 questions, mark them and start Passage 3 now",
              "Finish Passage 2 carefully, however long it takes",
              "Go back and re-check Passage 1 first",
              "Skip Passage 3 entirely and perfect the first two passages",
            ],
            answer: ["Guess the remaining Passage 2 questions, mark them and start Passage 3 now"],
            explanation:
              "Passage 3 holds about a third of the marks and needs at least 20 minutes. All questions are worth one mark, so protecting time for 13 or 14 untouched questions is worth more than certainty on two or three.",
            tag: "reading.time-management",
          },
          {
            id: "w7d7-g1-q2",
            type: "multiple-choice",
            prompt: "Why should Task 2 receive about 40 of the 60 minutes in Writing?",
            options: [
              "It contributes twice as much as Task 1 to the Writing score and requires at least 250 words",
              "It is always easier than Task 1",
              "Task 1 is not marked if Task 2 is good",
              "The examiner reads Task 2 first",
            ],
            answer: ["It contributes twice as much as Task 1 to the Writing score and requires at least 250 words"],
            explanation: "The weighting and the higher word requirement together justify the 20/40 split. Both tasks are marked, and neither is reliably easier.",
            tag: "writing.time-management",
          },
          {
            id: "w7d7-g1-q3",
            type: "multiple-choice",
            prompt: "You miss two answers in a row in Listening Part 3. What is the best response?",
            options: [
              "Write quick guesses, find the next question and listen for its keywords",
              "Stop writing and try to remember what was said",
              "Wait for the recording to be played again",
              "Leave the rest of Part 3 and read the Part 4 questions",
            ],
            answer: ["Write quick guesses, find the next question and listen for its keywords"],
            explanation:
              "Recordings are played once only, so the lost answers cannot be recovered by waiting. Re-entering at the next question limits the loss to two marks.",
            tag: "listening.section3",
          },
          {
            id: "w7d7-g1-q4",
            type: "multiple-choice",
            prompt: "Which statement about transferring answers is accurate?",
            options: [
              "Reading has no extra transfer time; paper-based Listening has 10 minutes at the end",
              "Both Reading and Listening have 10 minutes of transfer time",
              "Reading has 10 minutes of transfer time; Listening has none",
              "Neither paper requires answers on the answer sheet",
            ],
            answer: ["Reading has no extra transfer time; paper-based Listening has 10 minutes at the end"],
            explanation:
              "In Reading the 60 minutes include everything, so answers should go onto the answer sheet as you work. Paper-based Listening provides 10 minutes after the recording for transfer.",
            tag: "reading.time-management",
          },
          {
            id: "w7d7-g1-q5",
            type: "multiple-choice",
            prompt: "Which set-up gives the most useful mock result?",
            options: [
              "Listening, Reading and Writing in one sitting with no breaks, marked only at the end",
              "One paper per day over three days",
              "All three papers in one day with a long rest and marking after each",
              "Reading and Writing only, since Listening is your strongest skill",
            ],
            answer: ["Listening, Reading and Writing in one sitting with no breaks, marked only at the end"],
            explanation:
              "The three written papers are taken consecutively in the real test, so only a single sitting measures endurance. Marking between papers changes your state of mind in a way that will not happen on test day.",
            tag: "strategy.pacing",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w7d7-i1",
        title: "Format and pacing check",
        instructions: "Complete these six questions immediately after the mock, before marking it. Type numbers as digits.",
        questions: [
          {
            id: "w7d7-i1-q1",
            type: "short-answer",
            prompt: "How many minutes are allowed for the Academic Reading paper? Write a number.",
            answer: ["60", "sixty"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Academic Reading lasts 60 minutes for three passages and 40 questions, with no additional transfer time.",
            tag: "reading.time-management",
          },
          {
            id: "w7d7-i1-q2",
            type: "short-answer",
            prompt: "How many questions are there in the Listening test? Write a number.",
            answer: ["40", "forty"],
            maxWords: 1,
            allowNumber: true,
            explanation: "There are four parts of ten questions each, giving 40 questions in about 30 minutes.",
            tag: "listening.format",
          },
          {
            id: "w7d7-i1-q3",
            type: "multiple-choice",
            prompt: "Which Reading time plan best protects the hardest passage?",
            options: [
              "About 17, 20 and 23 minutes for Passages 1, 2 and 3",
              "About 25, 20 and 15 minutes for Passages 1, 2 and 3",
              "Exactly 30 minutes for Passage 1, then divide the rest",
              "No plan: work until each passage is finished",
            ],
            answer: ["About 17, 20 and 23 minutes for Passages 1, 2 and 3"],
            explanation: "Passages generally increase in difficulty, so giving the most time to the last one matches effort to difficulty. Front-loading time leaves the hardest text with the least.",
            tag: "reading.time-management",
          },
          {
            id: "w7d7-i1-q4",
            type: "multiple-choice",
            prompt: "Which statement about the Writing paper is accurate?",
            options: [
              "You manage the 60 minutes yourself; about 20 minutes for Task 1 and 40 for Task 2 is recommended",
              "The papers are collected after 20 minutes and Task 2 is then handed out",
              "Task 1 and Task 2 carry equal weight",
              "Task 2 requires at least 150 words",
            ],
            answer: ["You manage the 60 minutes yourself; about 20 minutes for Task 1 and 40 for Task 2 is recommended"],
            explanation: "Nobody stops you after 20 minutes, which is exactly why overrunning on Task 1 is so common. Task 2 counts double and requires at least 250 words; Task 1 requires at least 150.",
            tag: "writing.time-management",
          },
          {
            id: "w7d7-i1-q5",
            type: "multiple-choice",
            prompt: "One minute remains in Reading and three answers are blank. What should you do?",
            options: [
              "Fill all three with your best guesses",
              "Leave them blank to avoid losing marks for wrong answers",
              "Use the minute to re-read your first answer",
              "Ask for extra time to transfer answers",
            ],
            answer: ["Fill all three with your best guesses"],
            explanation: "Wrong answers are not penalised, so a guess can only help. There is no extra time in Reading.",
            tag: "reading.time-management",
          },
          {
            id: "w7d7-i1-q6",
            type: "multiple-choice",
            prompt: "What is the first step of the review after marking?",
            options: [
              "Record scores by part and passage and label each error by cause",
              "Take another full mock straight away to get a better score",
              "Read the explanations for the questions you answered correctly",
              "Calculate an overall band and stop there",
            ],
            answer: ["Record scores by part and passage and label each error by cause"],
            explanation: "The breakdown and labels are what turn a score into a plan. Repeating a mock without analysis repeats the same errors.",
            tag: "strategy.error-analysis",
          },
        ],
      },
      {
        id: "w7d7-i2",
        title: "Mock review",
        instructions: "Complete these after marking the mock and labelling your errors.",
        questions: [
          {
            id: "w7d7-i2-q1",
            type: "open-writing",
            prompt:
              "Write a review of today's mock in about 150 words: your raw scores by part and passage, where your pacing plan held or broke, the point at which your concentration dipped, and the three errors you will target next week, each with a 'When..., I must...' rule.",
            guidance: [
              "Task Response: all four elements are included (scores, pacing, concentration, three targets with rules).",
              "Coherence and Cohesion: one short paragraph per element, in a logical order.",
              "Lexical Resource: name errors precisely using the post-mortem labels (distractor, paraphrase, logic, time, instructions).",
              "Grammatical Range and Accuracy: past simple for what happened in the mock, 'will' or 'going to' for the plan; run your personal checklist on this text too.",
            ],
            modelAnswer:
              "I scored 33 in Listening (10, 9, 6, 8) and 31 in Reading (12, 11, 8). In Writing I completed both tasks, but Task 1 took 24 minutes.\n\nMy pacing plan broke in Reading: Passages 1 and 2 took 43 minutes together, which left only 17 minutes for Passage 3, where I guessed three answers. My concentration dipped most clearly in Listening Part 3, where I wrote the first option I heard on four questions.\n\nNext week I will target three errors. First, when a speaker says 'actually' or 'but', I must wait for the corrected answer. Second, when the clock shows 37 minutes in Reading, I must start Passage 3 whatever remains. Third, when I check Task 2, I must do a separate pass for articles, because I found five article errors today.",
            minWords: 120,
            tag: "strategy.error-analysis",
          },
          {
            id: "w7d7-i2-q2",
            type: "open-speaking",
            prompt:
              "Without notes, explain aloud for 90 seconds what went well in today's mock, what went badly and what you will do differently next time. Record yourself.",
            guidance: [
              "Fluency and Coherence: organise the talk in three clear stages and keep going without long pauses.",
              "Lexical Resource: use precise test vocabulary ('ran over time', 'lost the thread', 'misread the instruction').",
              "Grammatical Range and Accuracy: past tenses for the mock, third conditional for regrets ('If I had moved on sooner, I would have...'), future forms for the plan.",
              "Pronunciation: stress the key contrast words ('but', 'whereas', 'next time') so that the structure is easy to follow.",
            ],
            seconds: 90,
            tag: "speaking.fluency",
          },
        ],
      },
    ],
    errorReview: [
      "Taking breaks between papers or pausing the audio, which makes the result unrepresentative.",
      "Marking Listening before starting Reading and letting the score affect the next paper.",
      "Spending too long on Reading Passages 1 and 2 and leaving the hardest passage with the least time.",
      "Leaving answer spaces blank in Listening or Reading.",
      "Overrunning on Task 1 and cutting the Task 2 conclusion.",
      "Recording only the total score and choosing no specific targets for the following week.",
    ],
    completionCriteria: [
      "Listening, Reading and Writing were completed in one sitting under timed conditions with no blank answers.",
      "Raw scores are recorded by part and by passage, with actual finishing times beside the planned ones.",
      "Every Listening and Reading error has a cause label and a notebook entry.",
      "Three targets for next week are written as 'When..., I must...' rules.",
    ],
    tags: [
      "strategy.pacing",
      "strategy.error-analysis",
      "reading.time-management",
      "writing.time-management",
      "listening.section3",
    ],
  },
];
