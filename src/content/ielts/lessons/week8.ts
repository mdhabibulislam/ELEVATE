import type { Lesson } from "../../types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

export const week8: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w8d1",
    week: 8,
    day: 1,
    title: "Final Grammar Review: The High-Frequency Error Drill",
    skill: "grammar",
    minutes: 100,
    objective:
      "Identify and correct the eight grammar error types that most often limit Writing and Speaking scores, using a fixed proofreading order.",
    concept: [
      {
        type: "p",
        text: "For a band 7 in Grammatical Range and Accuracy, most of your sentences need to be error-free; for band 8, the great majority, with only occasional slips. At this stage you do not need new structures. You need the structures you already use to come out clean. Eight error families cause most of the damage, and each has a quick test you can apply while checking.",
      },
      {
        type: "table",
        headers: ["Error family", "Quick test", "Example of the fix"],
        rows: [
          ["Articles", "Singular countable noun? It needs a determiner. General uncountable or plural? Usually no article.", "'plays important role' -> 'plays an important role'"],
          ["Subject-verb agreement", "Find the head noun of the subject and ignore what follows 'of' or 'who'.", "'The number of cars have' -> 'has'"],
          ["Tenses", "Finished time (in 2010) = past simple; since/for up to now = present perfect; before another past time = past perfect.", "'Since 2010 it rose' -> 'has risen'"],
          ["Prepositions", "Learn the noun or verb together with its preposition.", "'a rise of unemployment' -> 'a rise in unemployment'"],
          ["Relative clauses", "People: who/whose; things: which/that; possession: whose. No comma before a defining clause; 'that' never after a comma.", "'the city, that I visited' -> 'the city, which I visited'"],
          ["Conditionals", "No 'will' or 'would' in the if-clause. Second: if + past, would + verb. Third: if + past perfect, would have + past participle.", "'If they would invest' -> 'If they invested'"],
          ["Punctuation", "Comma after a fronted linker; no apostrophe in possessive 'its'.", "'However the figure fell' -> 'However, the figure fell'"],
          ["Fragments and run-ons", "Every sentence needs a main clause; two main clauses need a conjunction, semicolon or full stop.", "'Because it is cheap.' is a fragment"],
        ],
      },
      { type: "h", text: "Agreement traps" },
      {
        type: "list",
        items: [
          "'The number of + plural' takes a singular verb; 'a number of + plural' takes a plural verb.",
          "'One of the + plural noun' takes a singular verb: 'One of the reasons is...'.",
          "Uncountable nouns are singular and have no plural form: information, research, advice, equipment, evidence.",
        ],
      },
      { type: "h", text: "Sentence boundaries" },
      {
        type: "p",
        text: "A fragment is a piece of a sentence punctuated as if it were complete, most often a subordinate clause beginning with 'because', 'although' or 'which'. A run-on, or comma splice, is two complete sentences joined by nothing or by a comma alone. Words such as 'however', 'therefore' and 'as a result' are not conjunctions: they cannot join two clauses with only a comma.",
      },
      {
        type: "example",
        text: "Comma splice: 'Rents have risen, however wages have not.' Correct: 'Rents have risen; however, wages have not.' or 'Rents have risen, but wages have not.'",
      },
      { type: "h", text: "Proofreading order" },
      {
        type: "p",
        text: "Check verbs first (agreement, tense, conditionals), then nouns (articles, plurals), then sentence boundaries and punctuation. Put the two families that appear most often in your mistake notebook at the front of the queue.",
      },
      {
        type: "tip",
        text: "In Speaking, do not stop to repair every slip. Correct a clear error once if you notice it immediately, then keep going: frequent self-correction costs more in fluency than it gains in accuracy.",
      },
    ],
    workedExamples: [
      {
        title: "Finding the head noun",
        body: "Sentence: 'The quality of the courses offered by these colleges vary widely.'\nSubject: the quality (of the courses offered by these colleges)\nCorrected: 'The quality of the courses offered by these colleges varies widely.'",
        explanation:
          "The verb agrees with 'quality', not with the nearest noun 'colleges'. Putting everything after 'of' in brackets is the fastest way to see the true subject in a long noun phrase.",
      },
      {
        title: "Defining and non-defining relative clauses",
        body: "A: 'Students who work part-time often struggle to meet deadlines.'\nB: 'Students, who work part-time, often struggle to meet deadlines.'",
        explanation:
          "Sentence A, without commas, identifies which students: only those with part-time jobs. Sentence B, with commas, claims that all students work part-time and all struggle, which is probably not what the writer means. The commas change the meaning, not just the style.",
      },
      {
        title: "Repairing a run-on three ways",
        body: "Run-on: 'Public transport is expensive, many people prefer to drive.'\n1. 'Public transport is expensive, so many people prefer to drive.'\n2. 'Public transport is expensive; consequently, many people prefer to drive.'\n3. 'Because public transport is expensive, many people prefer to drive.'",
        explanation:
          "Version 1 adds a coordinating conjunction, version 2 uses a semicolon with a linking adverb, and version 3 turns the first clause into a subordinate clause. All three are correct; using each of them at different points in an essay also demonstrates range.",
      },
    ],
    guided: [
      {
        id: "w8d1-g1",
        title: "Guided mixed drill",
        instructions: "Choose the correct option, or type the missing form where no options are given. Apply the quick test from the table before answering.",
        questions: [
          {
            id: "w8d1-g1-q1",
            type: "multiple-choice",
            prompt: "Choose the correct pair: '______ research shows that ______ environment in which children grow up shapes their later health.'",
            options: ["no article / the", "The / an", "A / the", "no article / an"],
            answer: ["no article / the"],
            explanation:
              "'Research' is uncountable and used generally here, so it takes no article and can never take 'a'. 'Environment' is made specific by the clause 'in which children grow up', so it takes 'the'.",
            tag: "grammar.articles",
          },
          {
            id: "w8d1-g1-q2",
            type: "sentence-completion",
            prompt: "Complete with the correct present form of 'be': 'One of the main reasons for these delays ______ poor planning.'",
            answer: ["is"],
            maxWords: 1,
            explanation: "The head of the subject is 'one', which is singular. 'Reasons' and 'delays' follow 'of' and 'for' and do not control the verb.",
            tag: "grammar.sva",
          },
          {
            id: "w8d1-g1-q3",
            type: "multiple-choice",
            prompt: "Choose the correct verb form: 'The proportion stood at 20% in 2000. By 2020, it ______ to 45%.'",
            options: ["had risen", "has risen", "rises", "is rising"],
            answer: ["had risen"],
            explanation:
              "'By 2020' looks back from a past point to a change completed before it, which is the past perfect. The present perfect cannot be used with a finished past time.",
            tag: "grammar.tenses",
          },
          {
            id: "w8d1-g1-q4",
            type: "multiple-choice",
            prompt: "Choose the correct preposition: 'Spending on health accounted ______ a fifth of the budget.'",
            options: ["for", "of", "to", "in"],
            answer: ["for"],
            explanation: "The verb is 'account for'. It is one of the most useful verbs for describing shares in Task 1 and always takes 'for'.",
            tag: "grammar.prepositions",
          },
          {
            id: "w8d1-g1-q5",
            type: "multiple-choice",
            prompt: "Which sentence contains a correct relative clause?",
            options: [
              "The city, whose population has doubled since 1990, now faces a housing shortage.",
              "The city, which population has doubled since 1990, now faces a housing shortage.",
              "The city, that population has doubled since 1990, now faces a housing shortage.",
              "The city, who its population has doubled since 1990, now faces a housing shortage.",
            ],
            answer: ["The city, whose population has doubled since 1990, now faces a housing shortage."],
            explanation: "Possession is expressed with 'whose', for things as well as people. 'Which population' and 'who its population' are not possible, and 'that' cannot follow a comma.",
            tag: "grammar.relative-clauses",
          },
          {
            id: "w8d1-g1-q6",
            type: "multiple-choice",
            prompt: "Which of the following is a complete, correctly formed sentence?",
            options: [
              "Although the costs are high, the benefits are greater.",
              "Although the costs are high.",
              "Because many people working from home.",
              "Which is why cities invest in public transport.",
            ],
            answer: ["Although the costs are high, the benefits are greater."],
            explanation:
              "Only this option contains a main clause ('the benefits are greater'). The others are fragments: two are subordinate clauses standing alone, and one has no finite verb ('working').",
            tag: "grammar.fragments-run-ons",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d1-i1",
        title: "Independent mixed drill",
        instructions: "Allow 12 minutes. Do not look back at the table. Add every wrong answer to your mistake notebook with its tag.",
        questions: [
          {
            id: "w8d1-i1-q1",
            type: "sentence-completion",
            prompt: "Complete with the correct form of 'invest': 'If governments ______ more in public transport, fewer people would drive to work.'",
            answer: ["invested"],
            maxWords: 1,
            explanation: "'Would drive' in the main clause shows a second conditional (an unreal present or future situation), so the if-clause takes the past simple. 'Would invest' is not possible in the if-clause.",
            tag: "grammar.conditionals",
          },
          {
            id: "w8d1-i1-q2",
            type: "multiple-choice",
            prompt: "Choose the correct ending: 'If the policy had been introduced earlier, much of the damage ______.'",
            options: ["could have been avoided", "can be avoided", "will be avoided", "would be avoid"],
            answer: ["could have been avoided"],
            explanation: "'Had been introduced' is past perfect, so this is a third conditional about an unreal past. The main clause needs would/could + have + past participle, here in the passive.",
            tag: "grammar.conditionals",
          },
          {
            id: "w8d1-i1-q3",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "The figure rose until 2010. However, it fell sharply in 2015.",
              "The figure rose until 2010, however it fell sharply in 2015.",
              "The figure rose until 2010 however, it fell sharply in 2015.",
              "The figure rose until 2010. However it, fell sharply in 2015.",
            ],
            answer: ["The figure rose until 2010. However, it fell sharply in 2015."],
            explanation: "'However' is an adverb, not a conjunction. It begins a new sentence (or follows a semicolon) and is followed by a comma.",
            tag: "grammar.punctuation",
          },
          {
            id: "w8d1-i1-q4",
            type: "multiple-choice",
            prompt: "Which version correctly repairs this run-on? 'Tuition fees have increased many students now work part-time.'",
            options: [
              "Tuition fees have increased, so many students now work part-time.",
              "Tuition fees have increased, many students now work part-time.",
              "Tuition fees have increased so, many students now work part-time.",
              "Tuition fees have increased. So that many students now work part-time.",
            ],
            answer: ["Tuition fees have increased, so many students now work part-time."],
            explanation: "A comma plus the coordinating conjunction 'so' joins two main clauses correctly. A comma alone is a comma splice, and 'So that many students...' is a fragment.",
            tag: "grammar.fragments-run-ons",
          },
          {
            id: "w8d1-i1-q5",
            type: "error-correction",
            prompt: "One article is missing. Type the missing word only: 'Tourism plays important role in the economy of the region.'",
            answer: ["an"],
            maxWords: 1,
            explanation: "'Role' is a singular countable noun and needs a determiner; before the vowel sound of 'important' the article is 'an'. 'Play an important role in' is a fixed collocation.",
            tag: "grammar.articles",
          },
          {
            id: "w8d1-i1-q6",
            type: "multiple-choice",
            prompt: "Which sentence has correct subject-verb agreement throughout?",
            options: [
              "The number of applicants has risen, and a number of them have been rejected.",
              "The number of applicants have risen, and a number of them has been rejected.",
              "The number of applicants have risen, and a number of them have been rejected.",
              "The number of applicants has risen, and a number of them has been rejected.",
            ],
            answer: ["The number of applicants has risen, and a number of them have been rejected."],
            explanation: "'The number of' refers to one figure and takes a singular verb. 'A number of' means 'several' and takes a plural verb.",
            tag: "grammar.sva",
          },
          {
            id: "w8d1-i1-q7",
            type: "sentence-completion",
            prompt: "Complete with the correct form of 'double': 'Between 1990 and 2000, sales of electric bicycles ______.'",
            answer: ["doubled"],
            maxWords: 1,
            explanation: "'Between 1990 and 2000' is a finished period, so the past simple is required. The present perfect is wrong with a completed past time frame.",
            tag: "grammar.tenses",
          },
          {
            id: "w8d1-i1-q8",
            type: "sentence-completion",
            prompt: "Type the missing preposition: 'The unemployment rate peaked ______ 12% in 2015.'",
            answer: ["at"],
            maxWords: 1,
            explanation: "A figure 'peaks at', 'stands at' or 'remains at' a level. 'In' is used for the year, not the value.",
            tag: "grammar.prepositions",
          },
          {
            id: "w8d1-i1-q9",
            type: "multiple-choice",
            prompt: "Which sentence means that only some employees received extra pay?",
            options: [
              "Employees who had completed the training received a bonus.",
              "Employees, who had completed the training, received a bonus.",
              "Employees, which had completed the training, received a bonus.",
              "Employees who had completed the training, received a bonus.",
            ],
            answer: ["Employees who had completed the training received a bonus."],
            explanation:
              "Without commas the clause is defining: it selects the employees who had trained. With commas it would mean all employees had trained. 'Which' is not used for people, and a single comma between subject and verb is wrong.",
            tag: "grammar.relative-clauses",
          },
          {
            id: "w8d1-i1-q10",
            type: "multiple-choice",
            prompt: "Choose the correct option: 'The company increased ______ profits, although several of its ______ complained about pay.'",
            options: ["its / employees", "it's / employees", "its / employee's", "it's / employees'"],
            answer: ["its / employees"],
            explanation: "Possessive 'its' has no apostrophe; 'it's' means 'it is' or 'it has'. 'Employees' is a simple plural here, with nothing possessed, so it takes no apostrophe either.",
            tag: "grammar.punctuation",
          },
        ],
      },
    ],
    errorReview: [
      "Making the verb agree with the nearest noun instead of the head of the subject.",
      "Using the present perfect with a finished time such as 'in 2010' or 'between 1990 and 2000'.",
      "Putting 'would' in the if-clause of a conditional.",
      "Joining two sentences with a comma before 'however' or 'therefore'.",
      "Omitting 'a' or 'an' before singular countable nouns, or adding 'the' to general plural and uncountable nouns.",
      "Writing 'it's' for the possessive 'its'.",
    ],
    completionCriteria: [
      "All 16 questions attempted with at least 13 correct.",
      "Every wrong answer has been added to the mistake notebook with its grammar tag and a rule.",
      "A personal proofreading order has been written with your two most frequent error families first.",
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
    ],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w8d2",
    week: 8,
    day: 2,
    title: "Vocabulary Revision: Collocation and Paraphrase Across Core Topics",
    skill: "vocabulary",
    minutes: 100,
    objective:
      "Consolidate natural collocations and accurate paraphrase for six common IELTS topics so that they can be produced without hesitation in Writing and Speaking.",
    concept: [
      {
        type: "p",
        text: "At band 7 and above, Lexical Resource is judged less by rare words than by whether words sit together naturally and mean exactly what you intend. 'Make a research' and 'strong traffic' are understandable, but they mark the writer as below band 7 far more clearly than the absence of a word like 'ubiquitous'. In the last week, revise in chunks: the unit to remember is the collocation, not the single word.",
      },
      { type: "h", text: "Core collocations by topic" },
      {
        type: "table",
        headers: ["Topic", "Verb + noun", "Adjective + noun"],
        rows: [
          ["Environment", "curb emissions, pose a threat, deplete resources", "renewable energy, irreversible damage"],
          ["Education", "acquire skills, attend lectures, meet a deadline", "vocational training, academic achievement"],
          ["Technology", "raise privacy concerns, bridge the digital divide", "technological breakthrough, widespread adoption"],
          ["Health", "lead a sedentary lifestyle, reduce the risk of", "preventive care, a balanced diet"],
          ["Cities", "alleviate congestion, tackle a housing shortage", "heavy traffic, affordable housing"],
          ["Work", "meet a target, pursue a career", "job satisfaction, a heavy workload"],
        ],
      },
      { type: "h", text: "Three ways to paraphrase" },
      {
        type: "list",
        items: [
          "Synonym or near-synonym, checked for collocation: 'reduce pollution' -> 'cut pollution', but not 'shorten pollution'.",
          "Change the word form: 'the economy grew rapidly' -> 'there was rapid economic growth'.",
          "Change the structure: 'many people think' -> 'it is widely believed'; 'causes' -> 'is responsible for' or 'results in'.",
        ],
      },
      {
        type: "example",
        text: "Question wording: 'More and more people are moving to cities.' Paraphrase: 'A growing proportion of the population is relocating to urban areas.' Three changes: quantity phrase, verb and noun phrase.",
      },
      { type: "h", text: "Accuracy before ambition" },
      {
        type: "p",
        text: "A paraphrase that changes the meaning is worse than repetition. 'Children' are not 'teenagers'; 'most' is not 'all'; 'a rise' is not 'a peak'. Technical words often have no true synonym, so it is acceptable to repeat 'carbon dioxide' or 'unemployment'. In Reading and Listening the same skill works in reverse: the answer is usually signalled by a paraphrase of the question, so every pair you learn helps you in all four papers.",
      },
      {
        type: "tip",
        text: "For each topic, prepare six collocations you can produce instantly. Test yourself by covering the right-hand word and saying the phrase aloud in a full sentence. Recognition is not enough; under exam pressure you can only use what you can retrieve in a second or two.",
      },
      {
        type: "p",
        text: "Avoid memorised 'impressive' phrases such as 'every coin has two sides' or 'in this day and age'. Examiners recognise them at once, and they add nothing to your meaning.",
      },
    ],
    workedExamples: [
      {
        title: "Upgrading a sentence with collocations",
        body: "Original: 'The government should do something to make traffic less and make the air better.'\nRevised: 'The government should take measures to alleviate congestion and improve air quality.'",
        explanation:
          "Nothing rare has been added. 'Do something' becomes 'take measures', 'make traffic less' becomes 'alleviate congestion' and 'make the air better' becomes 'improve air quality'. Each replacement is a standard collocation, which is exactly what the Lexical Resource descriptors reward.",
      },
      {
        title: "Paraphrasing a Task 2 question in the introduction",
        body: "Question: 'Some people think that schools should teach practical skills such as cooking and managing money.'\nIntroduction: 'It is sometimes argued that the school curriculum ought to include everyday competences, for example preparing meals and handling personal finances.'",
        explanation:
          "The structure changes ('Some people think' -> 'It is sometimes argued'), the verb phrase changes ('should teach' -> 'ought to include'), and the examples are reworded without changing their meaning. 'School' is kept because it has no natural synonym here; forcing one would sound odd.",
      },
      {
        title: "When a synonym goes wrong",
        body: "Original: 'The number of elderly people increased.'\nAttempt: 'The amount of ancient people enlarged.'\nBetter: 'The elderly population grew.'",
        explanation:
          "'Amount' is used with uncountable nouns, 'ancient' describes civilisations and objects rather than living people, and 'enlarge' is used for physical size. Each word is a dictionary synonym but breaks collocation. The better version changes the word form and structure instead, which is safer.",
      },
    ],
    guided: [
      {
        id: "w8d2-g1",
        title: "Collocation check: one item per topic",
        instructions: "Choose the option that forms a natural academic collocation or the most accurate paraphrase.",
        questions: [
          {
            id: "w8d2-g1-q1",
            type: "multiple-choice",
            prompt: "Environment: 'Stricter regulations are needed to ______ carbon emissions.'",
            options: ["curb", "shorten", "decline", "lower down"],
            answer: ["curb"],
            explanation: "'Curb emissions' (also 'cut' or 'reduce') is the standard collocation. 'Shorten' is for length or time, 'decline' takes no object, and 'lower down' is not a standard phrase.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-g1-q2",
            type: "multiple-choice",
            prompt: "Education: 'Internships allow students to ______ practical skills.'",
            options: ["acquire", "learn up", "know", "earn"],
            answer: ["acquire"],
            explanation: "Skills are 'acquired', 'developed' or 'gained'. 'Know skills' and 'earn skills' are not natural, and 'learn up' does not exist.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-g1-q3",
            type: "multiple-choice",
            prompt: "Technology: which is the most accurate paraphrase of 'Technology has changed how we communicate'?",
            options: [
              "Digital tools have transformed the way people interact.",
              "Machines have stopped people from talking to each other.",
              "Technology has changed how we communicate with each other nowadays.",
              "Communication has invented new technology.",
            ],
            answer: ["Digital tools have transformed the way people interact."],
            explanation:
              "It keeps the meaning while changing subject, verb and object. The second option changes the meaning, the third is almost a copy, and the fourth reverses cause and effect.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w8d2-g1-q4",
            type: "multiple-choice",
            prompt: "Health: 'Office workers who sit all day and rarely exercise are said to lead a ______ lifestyle.'",
            options: ["sedentary", "stationary", "motionless", "static"],
            answer: ["sedentary"],
            explanation: "'A sedentary lifestyle' is the fixed collocation for a way of life with little physical activity. The other adjectives describe objects that are not moving.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-g1-q5",
            type: "multiple-choice",
            prompt: "Cities: 'A new tram line was built to ______ congestion in the centre.'",
            options: ["alleviate", "delete", "heal", "shrink down"],
            answer: ["alleviate"],
            explanation: "Congestion is 'alleviated', 'eased' or 'reduced'. 'Delete' is for text or data and 'heal' for injuries.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-g1-q6",
            type: "multiple-choice",
            prompt: "Work: 'Surveys suggest that flexible hours increase job ______, meaning that employees feel more fulfilled.'",
            options: ["satisfaction", "satisfactory", "pleasure", "happiness"],
            answer: ["satisfaction"],
            explanation: "'Job satisfaction' is the established noun + noun collocation. 'Satisfactory' is an adjective, and 'job pleasure' or 'job happiness' are not used.",
            tag: "vocab.collocation",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d2-i1",
        title: "Consolidation drill",
        instructions: "Allow 12 minutes. For typed answers write ONE word. Afterwards, say each completed sentence aloud once.",
        questions: [
          {
            id: "w8d2-i1-q1",
            type: "sentence-completion",
            prompt: "Complete the collocation with ONE verb in the correct form: 'Deforestation ______ a serious threat to biodiversity.'",
            answer: ["poses", "presents", "represents"],
            maxWords: 1,
            explanation: "'Pose a threat' is the most common academic collocation; 'present' and 'represent' are also used. The subject is singular, so the verb takes -s.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-i1-q2",
            type: "multiple-choice",
            prompt: "Which is the best formal paraphrase of 'more and more people'?",
            options: ["a growing number of people", "a big amount of people", "the most people", "people more and more"],
            answer: ["a growing number of people"],
            explanation: "'A growing number of' fits countable plural nouns and keeps the idea of increase. 'Amount' is for uncountable nouns, and 'the most people' changes the meaning.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w8d2-i1-q3",
            type: "multiple-choice",
            prompt: "Which of these is NOT a natural collocation?",
            options: ["make research", "conduct research", "carry out research", "undertake research"],
            answer: ["make research"],
            explanation: "Research is 'conducted', 'carried out', 'undertaken' or simply 'done'. 'Make research' is a common transfer error from other languages.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-i1-q4",
            type: "multiple-choice",
            prompt: "Choose the natural adjective: 'Commuters face ______ traffic on the ring road every morning.'",
            options: ["heavy", "strong", "big", "thick"],
            answer: ["heavy"],
            explanation: "English uses 'heavy' for traffic, rain and workload. 'Strong traffic' and 'big traffic' are not used.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-i1-q5",
            type: "sentence-completion",
            prompt: "Write the noun formed from 'urban' that means the growth of cities: 'Rapid ______ has put pressure on housing.'",
            answer: ["urbanisation", "urbanization"],
            maxWords: 1,
            explanation: "'Urbanisation' (British spelling) or 'urbanization' (American spelling) is the process noun. Both spellings are accepted in IELTS if used consistently.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w8d2-i1-q6",
            type: "multiple-choice",
            prompt: "Which phrase is the most appropriate academic alternative to 'old people'?",
            options: ["the elderly", "the olds", "ancient people", "aged persons of oldness"],
            answer: ["the elderly"],
            explanation: "'The elderly', 'older people' and 'senior citizens' are standard. 'Ancient' refers to the distant past, and 'the olds' is not standard English.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w8d2-i1-q7",
            type: "multiple-choice",
            prompt: "Choose the best verb: 'Governments must ______ the root causes of obesity rather than only its symptoms.'",
            options: ["address", "answer", "speak", "repair"],
            answer: ["address"],
            explanation: "Causes, issues and problems are 'addressed' or 'tackled'. 'Answer' collocates with questions, and 'repair' with objects.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-i1-q8",
            type: "multiple-choice",
            prompt: "Choose the natural collocation: 'Junior doctors often complain of a ______ workload.'",
            options: ["heavy", "large-sized", "strong", "hard-working"],
            answer: ["heavy"],
            explanation: "'A heavy workload' is the fixed adjective + noun collocation ('demanding' is also possible). 'Hard-working' describes people, not workloads.",
            tag: "vocab.collocation",
          },
          {
            id: "w8d2-i1-q9",
            type: "multiple-choice",
            prompt: "Which sentence paraphrases 'Remote work makes some employees feel lonely' most accurately?",
            options: [
              "Working from home can leave some staff with a sense of isolation.",
              "Working from home makes all employees unhappy.",
              "Remote work is the loneliest kind of job.",
              "Some employees feel that remote work is far away.",
            ],
            answer: ["Working from home can leave some staff with a sense of isolation."],
            explanation:
              "It keeps the quantity ('some'), the cause and the effect while changing the wording. The second option changes 'some' to 'all' and 'lonely' to 'unhappy'; the others change the meaning entirely.",
            tag: "vocab.paraphrase",
          },
          {
            id: "w8d2-i1-q10",
            type: "sentence-completion",
            prompt: "Complete with ONE noun: 'Regular exercise reduces the ______ of heart disease.'",
            answer: ["risk", "likelihood", "incidence"],
            maxWords: 1,
            explanation: "'Reduce the risk of' is the core health collocation; 'likelihood' and 'incidence' are accurate formal alternatives. 'Danger' and 'chance' are less natural after 'reduces the'.",
            tag: "vocab.collocation",
          },
        ],
      },
    ],
    errorReview: [
      "Using a dictionary synonym without checking what it collocates with ('enlarge the number', 'ancient people').",
      "Paraphrasing so freely that the meaning changes, especially quantities such as 'some', 'most' and 'all'.",
      "Using 'amount of' with countable nouns and 'number of' with uncountable nouns.",
      "Transferring verb + noun combinations from your first language ('make research', 'do a mistake').",
      "Inserting memorised sayings and cliches to sound advanced.",
    ],
    completionCriteria: [
      "All 16 questions attempted with at least 13 correct.",
      "Six collocations for each of the six topics can be said aloud from memory in full sentences.",
      "Every collocation answered wrongly has been written in the notebook with an example sentence of your own.",
    ],
    tags: ["vocab.collocation", "vocab.paraphrase"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w8d3",
    week: 8,
    day: 3,
    title: "Writing Review: Overview Quality, Position and Development",
    skill: "writing",
    minutes: 120,
    objective:
      "Diagnose and rewrite weak Task 1 overviews and under-developed Task 2 paragraphs so that they show a clear overview, a consistent position and fully extended ideas.",
    concept: [
      {
        type: "p",
        text: "Two features separate band 6 from band 7 and above in Writing more reliably than any others. In Task 1 it is the overview: a clear summary of the main trends, differences or stages. In Task 2 it is a position that is clear throughout, supported by main ideas that are extended rather than listed. Today you practise repairing both, because repairing a weak paragraph is the quickest way to learn to see the weakness in your own writing.",
      },
      { type: "h", text: "Testing an overview" },
      {
        type: "list",
        items: [
          "Does it describe the whole data set, not one row or one year?",
          "Does it state the most important change or contrast, and the highest or lowest item where relevant?",
          "Is it free of detailed figures? Numbers belong in the body paragraphs.",
          "Could it only be about this chart? If it would fit any chart ('there were many changes'), it is empty.",
        ],
      },
      {
        type: "example",
        text: "Empty: 'Overall, the figures changed a lot.' Data-listing: 'Overall, television was 150 minutes and then 70.' Effective: 'Overall, social media replaced television as teenagers' main leisure activity, while reading remained a minor pursuit.'",
      },
      { type: "h", text: "Testing a position" },
      {
        type: "p",
        text: "Read only your introduction, the first sentence of each body paragraph and your conclusion. A reader should be able to state your answer to the question from those sentences alone, and it should be the same answer each time. In a 'discuss both views' essay, your own opinion must be explicit. In a 'to what extent' essay, 'I partly agree' is acceptable only if you say which part.",
      },
      { type: "h", text: "Testing development" },
      {
        type: "table",
        headers: ["Step", "Question it answers", "Example"],
        rows: [
          ["Point", "What is the idea?", "Online courses widen access to education."],
          ["Explain", "Why or how is that true?", "Learners no longer need to live near a campus or study at fixed hours."],
          ["Example", "What does it look like in practice?", "A nurse working night shifts can complete a degree module at weekends."],
          ["Link", "So what, for the question?", "As a result, people previously excluded from higher education can gain qualifications."],
        ],
      },
      {
        type: "p",
        text: "A paragraph that stops at 'Point' and immediately starts another point is a list. Two fully developed ideas in an essay are stronger than five undeveloped ones. When you improve a paragraph, cut ideas first, then extend what remains.",
      },
      {
        type: "tip",
        text: "If a body paragraph contains 'Firstly', 'Secondly', 'Thirdly' and is under 90 words, it is almost certainly a list. Keep the strongest idea and develop it through all four steps.",
      },
    ],
    workedExamples: [
      {
        title: "Repairing an overview",
        body: "Data: average daily minutes spent by teenagers on television (150 in 2005, 70 in 2020), social media (20, 140) and reading for pleasure (35, 25).\nWeak: 'Overall, we can see the numbers for 2005 and 2020 are very different for the three activities.'\nRepaired: 'Overall, time spent on social media rose dramatically to overtake television, which fell by more than half, whereas reading for pleasure declined slightly and remained the least popular activity in 2020.'",
        explanation:
          "The weak version passes none of the tests: it could describe any table. The repaired version covers all three activities, states the main reversal and identifies the lowest item, with no minute values. 'By more than half' is a summary of scale, not a detailed figure, and is appropriate in an overview.",
      },
      {
        title: "Making a position consistent",
        body: "Introduction: 'I completely agree that libraries deserve public funding.'\nBody 2 topic sentence: 'However, libraries are clearly a waste of money in the internet age.'\nConclusion: 'In conclusion, both sides have good arguments.'\nRepair: Body 2: 'Admittedly, some argue that the internet has made libraries redundant; however, this overlooks those without reliable access at home.' Conclusion: 'In conclusion, despite the growth of online information, I remain convinced that libraries merit public funding.'",
        explanation:
          "In the original, the writer agrees, then contradicts themselves, then gives no opinion. The repair presents the opposing view as someone else's ('some argue') and answers it, and the conclusion repeats the position of the introduction. The opposing view is still discussed, but the writer's voice never changes sides.",
      },
      {
        title: "From list to developed paragraph",
        body: "List: 'Online learning has many advantages. It is cheap. It is flexible. There are many courses.'\nDeveloped: 'The principal advantage of online learning is flexibility. Because lessons can be followed at any hour and from any location, people with jobs or caring responsibilities are able to study without giving up their income. A hospital nurse on night shifts, for instance, can complete a degree module at weekends. In this way, online courses open higher education to groups that campus timetables have traditionally excluded.'",
        explanation:
          "Three ideas have been reduced to one, and that one is carried through point, explanation, example and link. The paragraph is longer and more convincing with fewer ideas, which is exactly what 'extends and supports main ideas' means in the band descriptors.",
      },
    ],
    guided: [
      {
        id: "w8d3-g1",
        title: "Diagnose before you rewrite",
        instructions: "Questions 1-2 refer to the table. Questions 3-5 refer to Task 2 writing. Choose the best answer.",
        passage: `Average time spent per day on three leisure activities by teenagers in one country (minutes)

Activity               | 2005 | 2020
Watching television    | 150  |  70
Using social media     |  20  | 140
Reading for pleasure   |  35  |  25`,
        questions: [
          {
            id: "w8d3-g1-q1",
            type: "multiple-choice",
            prompt: "Which is the best overview of the table?",
            options: [
              "Overall, social media overtook television as the main activity, while reading for pleasure fell slightly and was the least popular pursuit by 2020.",
              "Overall, television was 150 minutes in 2005 and 70 minutes in 2020, and social media was 20 and 140.",
              "Overall, the three activities changed in different ways during this period.",
              "Overall, teenagers have become addicted to social media, which is harmful to their education.",
            ],
            answer: [
              "Overall, social media overtook television as the main activity, while reading for pleasure fell slightly and was the least popular pursuit by 2020.",
            ],
            explanation:
              "It covers all three activities and names the key reversal without figures. The second option lists data, the third is empty and the fourth gives an opinion the table cannot support.",
            tag: "writing.task1-overview",
          },
          {
            id: "w8d3-g1-q2",
            type: "multiple-choice",
            prompt: "What is the main fault of this overview? 'Overall, television was 150 minutes in 2005 and 70 minutes in 2020.'",
            options: [
              "It reports detailed figures for one activity instead of summarising the main features",
              "It uses the wrong tense",
              "It is too long for an overview",
              "It should begin with 'In conclusion'",
            ],
            answer: ["It reports detailed figures for one activity instead of summarising the main features"],
            explanation: "The tense and length are fine. The problem is content: one row of data is not a summary of the whole table, and exact figures belong in the body.",
            tag: "writing.task1-overview",
          },
          {
            id: "w8d3-g1-q3",
            type: "multiple-choice",
            prompt:
              "Task: 'Some people think governments should fund public libraries; others say this is a waste because information is available online. Discuss both views and give your own opinion.' Which introduction ends with a clear position?",
            options: [
              "While online resources are undeniably convenient, I believe libraries still deserve public funding because they serve people the internet does not reach.",
              "This essay will discuss both views and then give my opinion.",
              "There are arguments on both sides of this issue, which is very controversial.",
              "Libraries have existed for thousands of years in many countries.",
            ],
            answer: [
              "While online resources are undeniably convenient, I believe libraries still deserve public funding because they serve people the internet does not reach.",
            ],
            explanation: "It acknowledges the other view and states the writer's opinion with a reason. The other options announce the essay or give background without any position.",
            tag: "writing.task-response",
          },
          {
            id: "w8d3-g1-q4",
            type: "multiple-choice",
            prompt: "Topic sentence: 'Libraries provide access for people who cannot afford devices or broadband.' Which sentence develops this idea best?",
            options: [
              "In many towns, for example, job seekers rely on library computers to complete applications that can now only be submitted online.",
              "Libraries are also quiet places and have many books.",
              "Furthermore, libraries are very old institutions.",
              "Another advantage is that librarians are friendly.",
            ],
            answer: [
              "In many towns, for example, job seekers rely on library computers to complete applications that can now only be submitted online.",
            ],
            explanation: "It gives a concrete example of the same idea (access for those without their own equipment). The other options introduce new, unrelated points and turn the paragraph into a list.",
            tag: "writing.task2-structure",
          },
          {
            id: "w8d3-g1-q5",
            type: "multiple-choice",
            prompt:
              "What is the main weakness of this paragraph? 'Firstly, libraries are free. Secondly, they are quiet. Thirdly, they have events. Finally, they have computers. Therefore libraries are useful.'",
            options: [
              "It lists several ideas without explaining or supporting any of them",
              "It contains too many complex sentences",
              "It has no linking words",
              "It is too formal",
            ],
            answer: ["It lists several ideas without explaining or supporting any of them"],
            explanation: "The paragraph has plenty of linkers, but each idea stops at the 'point' stage. Without explanation and example, main ideas are not extended, which limits Task Response.",
            tag: "writing.task-response",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d3-i1",
        title: "Improve this paragraph",
        instructions:
          "Questions 1-3 are rewriting tasks: allow about 8 minutes each and compare with the model only after you finish. Questions 4-6 are quick checks. Question 1 uses the table below.",
        passage: `Average time spent per day on three leisure activities by teenagers in one country (minutes)

Activity               | 2005 | 2020
Watching television    | 150  |  70
Using social media     |  20  | 140
Reading for pleasure   |  35  |  25`,
        questions: [
          {
            id: "w8d3-i1-q1",
            type: "open-writing",
            prompt:
              "Rewrite this weak overview so that it summarises the whole table without detailed figures: 'Overall, television was 150 minutes in 2005 and 70 minutes in 2020. Social media was 20 minutes and 140 minutes.'",
            guidance: [
              "Task Achievement: all three activities are covered; the main reversal and the least popular activity are identified; no minute values.",
              "Coherence and Cohesion: one or two sentences, opened with 'Overall' and joined with 'while' or 'whereas'.",
              "Lexical Resource: summarising language such as 'overtook', 'more than halved', 'remained'.",
              "Grammatical Range and Accuracy: past simple throughout; check agreement after 'time spent on...'.",
            ],
            modelAnswer:
              "Overall, teenagers' leisure habits reversed over the period: social media replaced television as the dominant activity, growing roughly sevenfold, while television viewing more than halved. Reading for pleasure declined slightly and was the least popular of the three activities by 2020.",
            minWords: 30,
            tag: "writing.task1-overview",
          },
          {
            id: "w8d3-i1-q2",
            type: "open-writing",
            prompt:
              "Improve this body paragraph by keeping ONE idea and developing it through point, explanation, example and link: 'Online learning has many advantages. It is cheap. It is flexible. Students can learn anywhere. Also there are many courses. Teachers can also record lessons. So online learning is good.'",
            guidance: [
              "Task Response: one main idea, explained and supported with a specific example, and linked back to the benefit claimed.",
              "Coherence and Cohesion: a clear topic sentence; ideas connected with reference words and one or two accurate linkers, not 'Firstly, Secondly'.",
              "Lexical Resource: precise collocations ('widen access', 'fixed timetable', 'caring responsibilities') in place of 'good' and 'many advantages'.",
              "Grammatical Range and Accuracy: at least one complex sentence with 'because', 'who' or 'which'; articles and plurals checked.",
            ],
            modelAnswer:
              "The principal advantage of online learning is its flexibility. Because lessons can be followed at any hour and from any location, people with full-time jobs or caring responsibilities are able to study without giving up their income or moving house. A hospital nurse who works night shifts, for instance, can complete a degree module at weekends, which would be impossible under a fixed campus timetable. In this way, online courses open higher education to groups that traditional universities have long excluded.",
            minWords: 80,
            tag: "writing.task-response",
          },
          {
            id: "w8d3-i1-q3",
            type: "open-writing",
            prompt:
              "Write an introduction of two or three sentences with an unmistakable position for this task: 'Some people think governments should fund public libraries; others say this is a waste because information is available online. Discuss both views and give your own opinion.'",
            guidance: [
              "Task Response: both views are mentioned and your own opinion is stated explicitly.",
              "Coherence and Cohesion: the final sentence of the introduction prepares the reader for the body paragraphs.",
              "Lexical Resource: paraphrase the task wording rather than copying it.",
              "Grammatical Range and Accuracy: a concession structure ('While...', 'Although...') leading to your view.",
            ],
            modelAnswer:
              "Whether public money should continue to support libraries has become a matter of debate now that so much information can be found on the internet. While I accept that online sources are faster and more convenient for many users, I believe libraries remain a worthwhile investment because they provide access, guidance and study space for people who would otherwise go without.",
            minWords: 40,
            tag: "writing.task2-structure",
          },
          {
            id: "w8d3-i1-q4",
            type: "multiple-choice",
            prompt: "Choose the most accurate statement about the table for use in a body paragraph.",
            options: [
              "Daily social media use rose sevenfold, from 20 to 140 minutes.",
              "Daily social media use rose by 120 per cent.",
              "Television viewing fell to a third of its 2005 level.",
              "Reading for pleasure doubled between 2005 and 2020.",
            ],
            answer: ["Daily social media use rose sevenfold, from 20 to 140 minutes."],
            explanation:
              "140 is seven times 20. The rise is 120 minutes, not 120 per cent (it is 600 per cent); 70 is just under half of 150, not a third; and reading fell from 35 to 25.",
            tag: "writing.task-response",
          },
          {
            id: "w8d3-i1-q5",
            type: "multiple-choice",
            prompt: "Which conclusion is consistent with the introduction 'I believe libraries remain a worthwhile investment'?",
            options: [
              "In conclusion, although the internet has reduced the need for printed reference books, libraries continue to justify public funding.",
              "In conclusion, there are good arguments on both sides and it depends on the person.",
              "In conclusion, libraries are no longer necessary in the digital age.",
              "In conclusion, the internet was invented in the twentieth century.",
            ],
            answer: [
              "In conclusion, although the internet has reduced the need for printed reference books, libraries continue to justify public funding.",
            ],
            explanation: "It restates the same position while acknowledging the other view. The second option abandons the position, the third reverses it and the fourth is irrelevant.",
            tag: "writing.task-response",
          },
          {
            id: "w8d3-i1-q6",
            type: "multiple-choice",
            prompt: "Choose the best cohesive device: 'Libraries offer free internet access. ______ is particularly valuable for job seekers without a connection at home.'",
            options: ["This service", "Moreover", "They", "On the other hand"],
            answer: ["This service"],
            explanation:
              "'This' + a summary noun refers back to the whole previous idea and carries it forward, a cohesive device typical of strong writing. 'They' would refer to libraries, and the linkers leave the second sentence without a subject.",
            tag: "writing.cohesion",
          },
        ],
      },
    ],
    errorReview: [
      "Writing an overview that would fit any chart, or one that only repeats figures.",
      "Leaving the overview until the end and then running out of time to write it.",
      "Announcing the essay ('This essay will discuss...') instead of stating a position.",
      "Changing position between the introduction, the body and the conclusion.",
      "Listing three or more undeveloped points in one body paragraph.",
      "Confusing a change in units (minutes) with a percentage change.",
    ],
    completionCriteria: [
      "All three rewriting tasks completed and compared with the model answers.",
      "At least 7 of the 8 objective questions answered correctly.",
      "One of your own essays from Week 7 has been re-read using the 'introduction, topic sentences, conclusion' position test, and the result noted.",
    ],
    tags: ["writing.task1-overview", "writing.task-response", "writing.task2-structure", "writing.cohesion"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w8d4",
    week: 8,
    day: 4,
    title: "Speaking Review: Fluency Under Pressure, Blanks and Part 2 Timing",
    skill: "speaking",
    minutes: 100,
    objective:
      "Keep speaking coherently when under pressure by applying a four-step recovery routine for blanks and a timed structure that fills the full two minutes of Part 2.",
    concept: [
      {
        type: "p",
        text: "Fluency in the IELTS sense does not mean speed. It means speaking at length without noticeable effort, with only occasional hesitation, and with ideas that connect. Under exam pressure the usual failure is not slow speech but a sudden stop: a word disappears, or an idea runs out, and silence follows. The examiner cannot give credit for silence, so the skill to rehearse this week is continuing.",
      },
      { type: "h", text: "Recovering from a blank" },
      {
        type: "list",
        items: [
          "Step 1, buy two seconds with language, not silence: 'That's something I haven't really thought about before...', 'Let me think about how to put this...'.",
          "Step 2, go round the missing word: describe it. 'It's a kind of tool you use for...', 'I can't recall the exact term, but it's the person who...'.",
          "Step 3, move to something concrete: 'For example, last year...' An example is always easier to produce than an abstract idea.",
          "Step 4, close and hand back: 'So, in short, yes, I think it matters.' A clear ending is better than trailing off.",
        ],
      },
      {
        type: "tip",
        text: "Use thinking phrases sparingly and vary them. One at the start of a difficult Part 3 answer sounds natural; one before every answer sounds memorised.",
      },
      { type: "h", text: "If you do not understand the question" },
      {
        type: "p",
        text: "Asking is allowed and does not lower your score by itself. In Part 1 you can ask for the question to be repeated; in Part 3 you can also check the meaning: 'Do you mean in my country, or generally?' Answering a question you have not understood is far more costly than asking.",
      },
      { type: "h", text: "Filling two minutes in Part 2" },
      {
        type: "table",
        headers: ["Time", "Content", "Useful opening"],
        rows: [
          ["0:00-0:15", "Introduce the topic and set the scene", "I'd like to talk about..."],
          ["0:15-1:15", "The bullet points, about 20 seconds each", "As for when..., / What happened was..."],
          ["1:15-1:45", "The 'explain why' bullet, in depth", "The main reason it matters to me is..."],
          ["1:45-2:00", "Extension: a comparison, a result or a future plan", "Looking back..., / If I had the chance again..."],
        ],
      },
      {
        type: "p",
        text: "Use the one-minute preparation to write four or five keywords, one for each bullet and one for the extension. Do not write sentences: there is no time, and reading aloud flattens your intonation. The examiner will stop you at two minutes. Being stopped is normal and is not a sign that something has gone wrong.",
      },
      { type: "h", text: "Self-correction" },
      {
        type: "p",
        text: "Correct a clear slip once, quickly, and continue: 'he go, sorry, he went'. Do not restart the sentence. Repeated restarts break fluency and draw attention to errors that the examiner might otherwise have treated as minor.",
      },
    ],
    workedExamples: [
      {
        title: "Recovering from a missing word",
        body: "Question: 'What do you do to stay healthy?'\nAnswer: 'I go swimming twice a week, and I also try to... what's the word... I try to do those slow exercises where you stretch your muscles, to stay flexible. I started because I sit at a desk all day and my back was getting stiff.'",
        explanation:
          "The speaker cannot find 'stretching' as a noun, signals the search briefly and then describes the activity. The description itself ('slow exercises where you stretch your muscles') shows vocabulary and a relative clause, so the blank costs almost nothing. Silence at that point would have cost fluency and shown nothing.",
      },
      {
        title: "A Part 3 answer that starts with nothing to say",
        body: "Question: 'How might public libraries change in the future?'\nAnswer: 'Hmm, that's not something I've considered before. I suppose they'll become less about books and more about space. For instance, the library near my flat has already replaced some shelves with study rooms and a small recording studio. So I'd imagine that in twenty years they'll be more like community workspaces, although I hope they keep some books.'",
        explanation:
          "All four steps appear: a thinking phrase, a first general idea, a concrete example from experience and a closing statement with a qualification. The answer lasts about 25 seconds and uses future forms and speculation ('I suppose', 'I'd imagine'), which is exactly what the question invites.",
      },
      {
        title: "Keywords for a two-minute talk",
        body: "Cue card: Describe a time you helped someone. Say who you helped, what the situation was, what you did, and explain how you felt afterwards.\nNotes (written in one minute): neighbour, Mrs K, 70s / broken wrist, shopping + forms / twice a week, 2 months, online order / proud, closer, still visit -> future: volunteering?",
        explanation:
          "Five groups of keywords, one for each bullet plus an extension. Each group is a prompt for about 20-30 seconds of speech. The final note ('future: volunteering?') guarantees material for the last 15 seconds, when most candidates run dry.",
      },
    ],
    guided: [
      {
        id: "w8d4-g1",
        title: "Choosing the best response under pressure",
        instructions: "Choose the response that best protects your fluency and coherence.",
        questions: [
          {
            id: "w8d4-g1-q1",
            type: "multiple-choice",
            prompt: "Mid-sentence, you cannot remember the word 'landlord'. What is the best thing to say?",
            options: [
              "'...the person who owns the flat and collects the rent...'",
              "Nothing: wait silently until the word comes back",
              "'Sorry, I don't know this word. Can we skip the question?'",
              "Say the word in your first language",
            ],
            answer: ["'...the person who owns the flat and collects the rent...'"],
            explanation: "Paraphrasing keeps you speaking and demonstrates the ability to get round a vocabulary gap, which the Lexical Resource descriptors explicitly credit.",
            tag: "speaking.fluency",
          },
          {
            id: "w8d4-g1-q2",
            type: "multiple-choice",
            prompt: "In Part 3 you do not understand the word 'incentives' in the examiner's question. What should you do?",
            options: [
              "Ask: 'Sorry, could you explain what you mean by incentives?'",
              "Guess the meaning and answer for as long as possible",
              "Say 'I don't know' and wait for the next question",
              "Talk about a different topic that you have prepared",
            ],
            answer: ["Ask: 'Sorry, could you explain what you mean by incentives?'"],
            explanation: "A request for clarification is natural communication and is permitted in Part 3. An answer to a misunderstood question is likely to be off-topic and incoherent.",
            tag: "speaking.part3",
          },
          {
            id: "w8d4-g1-q3",
            type: "multiple-choice",
            prompt: "How should you use the one minute of preparation in Part 2?",
            options: [
              "Write a keyword or two for each bullet point and one idea for extending the talk",
              "Write the first three sentences in full",
              "Memorise the wording of the cue card",
              "Sit and think without writing anything",
            ],
            answer: ["Write a keyword or two for each bullet point and one idea for extending the talk"],
            explanation: "Keywords act as prompts that you can glance at while speaking. Full sentences cannot be finished in a minute and lead to reading aloud.",
            tag: "speaking.part2",
          },
          {
            id: "w8d4-g1-q4",
            type: "multiple-choice",
            prompt: "You say 'She don't like it' and notice the error immediately. What is the best response?",
            options: [
              "Correct it once, briefly ('she doesn't like it'), and continue",
              "Stop, apologise and start the whole answer again",
              "Repeat the sentence three times to make sure it is right",
              "Stop speaking so that you do not make another mistake",
            ],
            answer: ["Correct it once, briefly ('she doesn't like it'), and continue"],
            explanation: "A quick self-correction shows awareness of accuracy at little cost to fluency. Restarting or over-correcting breaks the flow and magnifies a small slip.",
            tag: "speaking.fluency",
          },
          {
            id: "w8d4-g1-q5",
            type: "multiple-choice",
            prompt: "The examiner interrupts your Part 2 talk and says 'Thank you'. What does this most probably mean?",
            options: [
              "Your two minutes are up, which is normal",
              "Your answer was off-topic",
              "You have failed Part 2",
              "You were speaking too quickly",
            ],
            answer: ["Your two minutes are up, which is normal"],
            explanation: "Examiners keep strictly to time and stop every candidate who is still speaking at two minutes. Being stopped usually means you filled the time well.",
            tag: "speaking.part2",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d4-i1",
        title: "Pressure drills",
        instructions: "Record all three speaking tasks. Do not stop the recording for any reason. Then answer questions 4-6.",
        questions: [
          {
            id: "w8d4-i1-q1",
            type: "open-speaking",
            prompt:
              "NO-STOP DRILL. Speak for 60 seconds on each topic, moving to the next without a break and without preparation: (1) a building you know well; (2) the advantages of getting up early; (3) how people in your country celebrate success. The only rule: no silence longer than two seconds. If you blank, use the four-step recovery routine.",
            guidance: [
              "Fluency and Coherence: count the silences longer than two seconds on replay; the target is two or fewer across the three minutes.",
              "Lexical Resource: note each time you paraphrased round a missing word; that is a success, not a failure.",
              "Grammatical Range and Accuracy: accuracy matters less in this drill, but note any error you made more than once.",
              "Pronunciation: keep a steady rhythm; do not speed up to hide hesitation.",
            ],
            seconds: 180,
            tag: "speaking.fluency",
          },
          {
            id: "w8d4-i1-q2",
            type: "open-speaking",
            prompt:
              "PART 2 WITH A VISIBLE TIMER. Prepare for one minute using keywords only, then speak for two full minutes. Describe a time when you had to wait for something important. You should say: what you were waiting for; how long you waited; what you did while waiting; and explain how you felt when the waiting was over.",
            guidance: [
              "Fluency and Coherence: reach at least 1 minute 45 seconds; follow the timing table (scene, bullets, 'explain' in depth, extension).",
              "Lexical Resource: vocabulary for feelings and time ('on edge', 'dragged on', 'a huge relief', 'in the meantime').",
              "Grammatical Range and Accuracy: past simple, past continuous and past perfect for the story ('I had applied three months earlier'); one conditional in the extension.",
              "Pronunciation: use stress and pauses to mark the turning point of the story.",
            ],
            modelAnswer:
              "I'd like to talk about the time I waited for my university admission result, which was probably the longest month of my life. I had applied in the spring, and the website said decisions would be released in the first week of July, but it didn't say which day. So in practice I waited about four weeks from my last exam, and the final few days dragged on endlessly. As for what I did, at first I checked my email every ten minutes, which was pointless and made me more anxious. After a few days my mother suggested I find something to keep my hands busy, so I started repainting my bedroom. It sounds strange, but it worked: in the meantime I was too tired in the evenings to worry. I also avoided talking to classmates, because comparing predictions only made everyone more nervous. When the email finally arrived, I was actually halfway up a ladder. I remember reading the first line three times before I believed it. More than excitement, what I felt was a huge sense of relief, as if I'd been holding my breath for a month. Looking back, I think the waiting taught me something useful: if I can't control the outcome, I'm better off doing something practical. If I had to go through it again, I'd pick up the paintbrush on day one.",
            seconds: 120,
            tag: "speaking.part2",
          },
          {
            id: "w8d4-i1-q3",
            type: "open-speaking",
            prompt:
              "PART 3 RECOVERY PRACTICE. Answer each question for about 35 seconds. Begin at least two of the answers with a thinking phrase and include a concrete example in every answer. Why do some people find waiting so stressful? Has technology made people less patient? Is patience more important in some jobs than in others? Should children be taught to wait for rewards? How might attitudes to waiting change in the future?",
            guidance: [
              "Fluency and Coherence: opinion, reason, example, closing sentence; no answer shorter than four sentences.",
              "Lexical Resource: general and abstract vocabulary ('instant gratification', 'self-discipline', 'attention span').",
              "Grammatical Range and Accuracy: comparatives ('far less patient than'), speculation ('may well', 'is likely to') and at least one conditional.",
              "Pronunciation: let your intonation fall at the end of each answer so that the examiner hears a clear finish.",
            ],
            seconds: 180,
            tag: "speaking.part3",
          },
          {
            id: "w8d4-i1-q4",
            type: "multiple-choice",
            prompt: "Which definition of fluency matches what is assessed in IELTS Speaking?",
            options: [
              "Speaking at length with little hesitation and with ideas that connect logically",
              "Speaking as fast as possible",
              "Speaking without making any grammatical errors",
              "Using as many uncommon words as possible",
            ],
            answer: ["Speaking at length with little hesitation and with ideas that connect logically"],
            explanation: "The criterion is Fluency and Coherence: continuity and connection. Speed is not rewarded in itself, and accuracy and vocabulary are assessed under other criteria.",
            tag: "speaking.fluency",
          },
          {
            id: "w8d4-i1-q5",
            type: "multiple-choice",
            prompt: "Which is the most effective way to extend a Part 2 talk when 20 seconds remain?",
            options: [
              "Add a reflection: how you see the event now or what you would do differently",
              "Repeat your introduction word for word",
              "Say 'That's all' and wait",
              "Begin describing a completely different event",
            ],
            answer: ["Add a reflection: how you see the event now or what you would do differently"],
            explanation: "A reflection stays on topic, adds new language (present tenses, conditionals) and gives the talk a natural ending. Repetition and silence add nothing, and a new event breaks coherence.",
            tag: "speaking.part2",
          },
          {
            id: "w8d4-i1-q6",
            type: "multiple-choice",
            prompt: "Why should thinking phrases such as 'That's an interesting question' be used sparingly?",
            options: [
              "Overuse sounds memorised and delays the actual answer",
              "They are grammatically incorrect",
              "Examiners deduct a mark each time one is used",
              "They are permitted only in Part 1",
            ],
            answer: ["Overuse sounds memorised and delays the actual answer"],
            explanation: "Used occasionally, such phrases are natural. Used before every answer, they become a rehearsed formula and take time away from content. There is no fixed deduction per phrase.",
            tag: "speaking.fluency",
          },
        ],
      },
    ],
    errorReview: [
      "Falling silent while searching for one exact word instead of describing it.",
      "Starting every answer with the same memorised thinking phrase.",
      "Writing full sentences during Part 2 preparation and then reading them aloud.",
      "Finishing Part 2 at around one minute with nothing prepared for an extension.",
      "Restarting whole sentences after small slips.",
      "Answering a question that was not understood instead of asking for clarification.",
    ],
    completionCriteria: [
      "The no-stop drill recording contains no more than two silences longer than two seconds.",
      "The Part 2 recording lasts at least 1 minute 45 seconds.",
      "At least two successful paraphrases round a missing word have been identified in the recordings.",
      "At least 7 of the 8 objective questions answered correctly.",
    ],
    tags: ["speaking.fluency", "speaking.part2", "speaking.part3"],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w8d5",
    week: 8,
    day: 5,
    title: "Listening and Reading Final Checks: Transfer, Spelling and Word Limits",
    skill: "listening",
    minutes: 110,
    objective:
      "Eliminate avoidable lost marks in Listening and Reading by applying a final-check routine for answer transfer, spelling, grammatical form and word limits.",
    concept: [
      {
        type: "p",
        text: "At your level, several marks in every test are lost on questions you actually understood. A correct answer that is misspelt, a word too long, in the wrong box or in the wrong form scores zero. When the target is 8.5, which typically allows only two to four errors in 40 depending on the test version, these marks decide the result. They are also the cheapest marks to recover, because they need a routine rather than new knowledge.",
      },
      { type: "h", text: "Word limits" },
      {
        type: "table",
        headers: ["Instruction", "Accepted", "Not accepted"],
        rows: [
          ["ONE WORD ONLY", "bridge", "wooden bridge; the bridge"],
          ["NO MORE THAN TWO WORDS", "wooden bridge; bridge", "a wooden bridge"],
          ["ONE WORD AND/OR A NUMBER", "16 March; March; 16", "the 16th of March"],
          ["NO MORE THAN TWO WORDS AND/OR A NUMBER", "25 metal boxes; metal boxes", "25 large metal boxes"],
        ],
      },
      {
        type: "list",
        items: [
          "A number written in digits counts as a number, not a word. Writing numbers as digits is quicker and avoids spelling errors.",
          "A hyphenated word such as 'part-time' counts as one word.",
          "Do not repeat words already printed before or after the gap.",
          "In Reading, completion answers must be words taken from the passage, unchanged.",
        ],
      },
      { type: "h", text: "Spelling and form" },
      {
        type: "p",
        text: "Spelling must be correct in both papers; British and American spellings are both accepted. In Reading you are copying, so compare letter by letter. In Listening, check plurals and endings against the grammar of the sentence: 'two ______' cannot be completed with a singular noun. When a name is spelt out, write the letters as you hear them. Writing answers in capital letters is permitted and avoids doubts about handwriting.",
      },
      { type: "h", text: "Transfer" },
      {
        type: "list",
        items: [
          "Paper-based Listening: you have 10 minutes after the recording to transfer answers. Use them to check spelling, plurals and word limits as well.",
          "Computer-delivered Listening: you type as you listen and then have a short time to check, so accuracy while typing matters more.",
          "Reading: there is no extra transfer time. Write answers on the answer sheet as you go, passage by passage.",
          "After a skipped question, check the number of the box before you write: one slip misplaces every answer after it.",
        ],
      },
      { type: "h", text: "Last-minute traps" },
      {
        type: "list",
        items: [
          "Writing TRUE or FALSE when the instruction asks for YES or NO, or the reverse.",
          "Writing the answer text when the task asks for a letter (A-G), or a letter when it asks for words.",
          "'Choose TWO letters': each letter goes in its own box.",
          "Leaving a blank: there is no penalty for a wrong answer, so every box should contain something.",
        ],
      },
      {
        type: "tip",
        text: "Final 60 seconds routine: (1) no empty boxes; (2) word limits; (3) plurals and endings; (4) spelling of your personal problem words.",
      },
    ],
    workedExamples: [
      {
        title: "Four ways to lose a mark you knew",
        body: "Recording: 'You'll need to bring two recent photographs.'\nNotes: 'Bring: two recent ______' (ONE WORD ONLY)\nCandidate A: photograph\nCandidate B: recent photographs\nCandidate C: photografs\nCandidate D: photographs",
        explanation:
          "Only D scores. A is singular after 'two'; B repeats a printed word and exceeds the limit; C is misspelt. All four candidates heard and understood the answer. The difference is the five-second check of form, limit and spelling.",
      },
      {
        title: "Copying from a reading passage",
        body: "Passage: '...such species are scarcer near busy roads than habitat quality alone would predict.'\nSentence: 'Low-pitched singers are less common close to ______.' (NO MORE THAN TWO WORDS)\nAnswer options considered: 'busy roads' / 'the busy roads' / 'busy road'",
        explanation:
          "'Busy roads' is taken from the passage unchanged and fits both the limit and the grammar. 'The busy roads' has three words. 'Busy road' changes the form of the word in the passage and does not fit the general meaning of the sentence. Always copy the form that is on the page.",
      },
      {
        title: "A transfer slip and how to catch it",
        body: "A candidate skips Reading question 17, intending to return. The answer to question 18 is then written in box 17, and every later answer is one box out. The slip is noticed at question 27, when one box is left over at the end of the passage.",
        explanation:
          "Correcting ten answers under time pressure costs minutes and invites new errors. The prevention is simple: write a guess in the box of any skipped question immediately, and glance at the box number every time you write. A placeholder guess keeps the sequence intact and may even be right.",
      },
    ],
    guided: [
      {
        id: "w8d5-g1",
        title: "Listening accuracy check: workshop booking",
        instructions:
          "Play the recording ONCE. Questions 1-5: complete the booking form with ONE WORD AND/OR A NUMBER. Then check spelling, form and word limit before marking. Question 6 is about the word limit.",
        passageIsAudioScript: true,
        passage: `Receptionist: Good afternoon, Harlow Language Centre. How can I help?
Caller: Hello. I'd like to register for the academic writing workshop next month, please.
Receptionist: Certainly. Can I take your surname?
Caller: It's Whitcombe. That's W, H, I, T, C, O, M, B, E.
Receptionist: Thank you. Now, the workshop runs on two dates, the ninth and the sixteenth of March. Which would you prefer?
Caller: I was hoping for the ninth, but actually I have an exam that day. So the sixteenth, please.
Receptionist: The sixteenth. It starts at half past nine and finishes at a quarter past one.
Caller: Is it in the main building?
Receptionist: No. It used to be, but we've moved it to the Annexe, which is behind the car park. You'll want Room 14 on the first floor.
Caller: Room 14. And how much is it?
Receptionist: The full fee is forty-five pounds, but for registered students it's thirty-eight.
Caller: I'm a registered student.
Receptionist: Then that's thirty-eight pounds, and you can pay by card on the day. Is there anything we should know about, such as access requirements?
Caller: No, nothing like that. Oh, do I need to bring anything?
Receptionist: Yes, please bring a laptop, because the exercises are done online. We provide the handouts. And you'll need your library card to get into the building.
Caller: Laptop and library card. Fine.
Receptionist: One last thing. We'll send you a confirmation by text message the day before, so please keep your phone switched on.
Caller: I will. Thank you very much.
Receptionist: You're welcome. Goodbye.`,
        questions: [
          {
            id: "w8d5-g1-q1",
            type: "form-completion",
            prompt: "Surname: ______",
            answer: ["Whitcombe"],
            maxWords: 1,
            allowNumber: true,
            explanation: "The name is spelt out letter by letter: W-H-I-T-C-O-M-B-E. When a name is spelt, write the letters as you hear them; do not guess from the sound.",
            tag: "listening.spelling",
          },
          {
            id: "w8d5-g1-q2",
            type: "form-completion",
            prompt: "Workshop date: ______",
            answer: ["16 March", "16th March", "March 16", "March 16th"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "The caller first prefers the ninth but changes: 'actually I have an exam that day. So the sixteenth, please.' The month is March. 'The 16th of March' would exceed ONE WORD AND/OR A NUMBER.",
            tag: "listening.word-limit",
          },
          {
            id: "w8d5-g1-q3",
            type: "form-completion",
            prompt: "Location: the ______, Room 14",
            answer: ["Annexe", "Annex"],
            maxWords: 1,
            allowNumber: true,
            explanation: "The main building is a distractor: 'It used to be, but we've moved it to the Annexe.' Both the British spelling 'annexe' and the American 'annex' are accepted.",
            tag: "listening.spelling",
          },
          {
            id: "w8d5-g1-q4",
            type: "form-completion",
            prompt: "Fee to pay (in pounds): ______",
            answer: ["38", "thirty-eight"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Forty-five pounds is the full fee, but the caller is a registered student, so the fee is thirty-eight. Two numbers are given and only the second applies to this caller.",
            tag: "listening.section1",
          },
          {
            id: "w8d5-g1-q5",
            type: "form-completion",
            prompt: "Must bring: a ______ and a library card",
            answer: ["laptop"],
            maxWords: 1,
            allowNumber: true,
            explanation: "'Please bring a laptop, because the exercises are done online.' Handouts are provided by the centre, so they are not something to bring.",
            tag: "listening.section1",
          },
          {
            id: "w8d5-g1-q6",
            type: "multiple-choice",
            prompt: "For question 3 a candidate wrote 'the Annexe'. Why would this be marked wrong?",
            options: [
              "It repeats the printed word 'the' and exceeds the one-word limit",
              "The word is misspelt",
              "The answer should be 'main building'",
              "Capital letters are not allowed",
            ],
            answer: ["It repeats the printed word 'the' and exceeds the one-word limit"],
            explanation: "'The' is already printed before the gap, and the instruction allows one word. The information is right, but the answer breaks the limit.",
            tag: "listening.word-limit",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d5-i1",
        title: "Reading accuracy check: Singing over the traffic",
        instructions:
          "Allow 9 minutes. Questions 1-3: TRUE, FALSE or NOT GIVEN. Questions 4-6: answer with words taken from the passage, observing the word limit stated in each question. Before marking, compare each copied word with the passage letter by letter.",
        passage: `A. Cities are loud, and most of the noise they generate is concentrated at low frequencies: the rumble of engines, ventilation systems and distant construction. For birds, which rely on song to defend territories and attract mates, this presents a practical difficulty. A song that cannot be heard above the background is wasted effort.

B. Studies in several countries have found that urban populations of some common species sing at a higher minimum pitch than their rural counterparts. The usual interpretation is that higher notes escape the low-frequency band in which traffic noise is strongest. Whether the birds are adapting deliberately is less clear. An alternative explanation is that birds simply sing louder in noisy places, and that pitch rises as an unavoidable by-product of volume, much as a human voice rises when a person shouts.

C. Timing offers another escape route. In a number of cities, birds have been recorded singing well before dawn, and in some cases at night, when traffic is light. Artificial lighting complicates the picture, since light as well as noise may trigger early singing, and separating the two influences has proved difficult.

D. Not all species are equally flexible. Those whose songs are naturally low-pitched and which learn their songs only during a brief period early in life appear to have the least room for adjustment, and surveys suggest that such species are scarcer near busy roads than habitat quality alone would predict. Noise, in other words, may be filtering the urban bird community, favouring adaptable singers and excluding others.

E. The consequences of singing differently remain uncertain. Laboratory experiments indicate that females of some species prefer lower-pitched songs, which are associated with larger males. If so, a male that raises his pitch to be heard may be audible but less attractive, a trade-off whose effect on breeding success has yet to be measured in the field.`,
        questions: [
          {
            id: "w8d5-i1-q1",
            type: "true-false-not-given",
            prompt: "The majority of noise produced in cities is low in frequency.",
            options: TFNG,
            answer: ["TRUE"],
            explanation: "Paragraph A: 'most of the noise they generate is concentrated at low frequencies'. 'The majority of' paraphrases 'most of'.",
            tag: "reading.tfng",
          },
          {
            id: "w8d5-i1-q2",
            type: "true-false-not-given",
            prompt: "Researchers agree that city birds raise the pitch of their songs on purpose.",
            options: TFNG,
            answer: ["FALSE"],
            explanation:
              "Paragraph B says 'Whether the birds are adapting deliberately is less clear' and offers an alternative explanation. The text therefore contradicts the claim that there is agreement.",
            tag: "reading.tfng",
          },
          {
            id: "w8d5-i1-q3",
            type: "true-false-not-given",
            prompt: "Birds that sing before dawn raise more young than birds that sing later.",
            options: TFNG,
            answer: ["NOT GIVEN"],
            explanation: "Paragraph C reports early singing but says nothing about how many young such birds raise. Paragraph E adds that effects on breeding success have 'yet to be measured'.",
            tag: "reading.tfng",
          },
          {
            id: "w8d5-i1-q4",
            type: "summary-completion",
            prompt: "ONE WORD ONLY: It is hard to distinguish the influence of noise from that of artificial ______ on early singing.",
            answer: ["lighting", "light"],
            maxWords: 1,
            explanation:
              "Paragraph C: 'Artificial lighting complicates the picture, since light as well as noise may trigger early singing'. Either word from the passage completes the sentence correctly.",
            tag: "reading.summary-completion",
          },
          {
            id: "w8d5-i1-q5",
            type: "sentence-completion",
            prompt: "NO MORE THAN TWO WORDS: Species with naturally low-pitched songs are less common close to ______ than expected.",
            answer: ["busy roads", "roads"],
            maxWords: 2,
            explanation: "Paragraph D: 'such species are scarcer near busy roads'. 'Less common close to' paraphrases 'scarcer near'. Adding 'the' would exceed the limit.",
            tag: "reading.sentence-completion",
          },
          {
            id: "w8d5-i1-q6",
            type: "short-answer",
            prompt: "ONE WORD ONLY: According to laboratory experiments, which birds favour songs of lower pitch?",
            answer: ["females"],
            maxWords: 1,
            explanation: "Paragraph E: 'females of some species prefer lower-pitched songs'. The plural form must be copied as it appears.",
            tag: "reading.short-answer",
          },
        ],
      },
      {
        id: "w8d5-i2",
        title: "Final-check decisions",
        instructions: "Choose the best answer. These are the checks to run in the last minute of each paper.",
        questions: [
          {
            id: "w8d5-i2-q1",
            type: "multiple-choice",
            prompt: "The instruction is NO MORE THAN TWO WORDS AND/OR A NUMBER. Which answer would be marked wrong?",
            options: ["a large wooden box", "25 metal boxes", "wooden box", "25"],
            answer: ["a large wooden box"],
            explanation: "It contains four words. '25 metal boxes' is a number plus two words, which is within the limit; the other two are shorter still.",
            tag: "listening.word-limit",
          },
          {
            id: "w8d5-i2-q2",
            type: "multiple-choice",
            prompt: "Which word is spelt correctly?",
            options: ["accommodation", "accomodation", "acommodation", "accommadation"],
            answer: ["accommodation"],
            explanation: "'Accommodation' has double c and double m. It is one of the most frequently misspelt words in Listening Part 1.",
            tag: "listening.spelling",
          },
          {
            id: "w8d5-i2-q3",
            type: "multiple-choice",
            prompt: "The recording says: 'Students attend two lectures a week.' The note reads: 'two ______ per week'. Which answer is correct?",
            options: ["lectures", "lecture", "two lectures", "lecturers"],
            answer: ["lectures"],
            explanation: "'Two' requires a plural noun and is already printed, so it must not be repeated. 'Lecturers' are people, a different word.",
            tag: "listening.spelling",
          },
          {
            id: "w8d5-i2-q4",
            type: "multiple-choice",
            prompt: "A Reading task says: 'Write YES, NO or NOT GIVEN.' You are sure that the statement agrees with the writer's view. What should you write?",
            options: ["YES", "TRUE", "Y/T", "CORRECT"],
            answer: ["YES"],
            explanation: "Follow the wording of the instruction exactly. Writing TRUE where YES is required risks losing a mark for an answer you understood.",
            tag: "reading.ynng",
          },
          {
            id: "w8d5-i2-q5",
            type: "multiple-choice",
            prompt: "When should Reading answers be written on the answer sheet?",
            options: [
              "As you complete each question or passage, because there is no extra transfer time",
              "In the 10 minutes of transfer time after the 60 minutes",
              "At any time before the Writing paper is collected",
              "Only once all three passages are finished",
            ],
            answer: ["As you complete each question or passage, because there is no extra transfer time"],
            explanation: "Unlike paper-based Listening, Reading gives no transfer time. Answers not on the answer sheet at 60 minutes are not marked.",
            tag: "reading.time-management",
          },
          {
            id: "w8d5-i2-q6",
            type: "multiple-choice",
            prompt: "You skip Reading question 17 and intend to come back to it. What is the safest practice?",
            options: [
              "Write a guess in box 17 immediately and mark the question for review",
              "Leave box 17 empty and continue in the next box",
              "Write the answer to question 18 in box 17 to save space",
              "Stop using the answer sheet until the end",
            ],
            answer: ["Write a guess in box 17 immediately and mark the question for review"],
            explanation: "A placeholder guess keeps every later answer in the right box and guarantees there is no blank if you never return.",
            tag: "reading.time-management",
          },
        ],
      },
    ],
    errorReview: [
      "Exceeding the word limit by adding an article or repeating a word printed beside the gap.",
      "Writing a singular noun where the sentence requires a plural.",
      "Changing the form of a word copied from the reading passage.",
      "Writing TRUE/FALSE for a YES/NO task, or words where a letter is required.",
      "Planning to transfer Reading answers at the end and running out of time.",
      "Misplacing a run of answers after skipping one question.",
    ],
    completionCriteria: [
      "The listening script was played once and all six answers checked for spelling, form and word limit before marking.",
      "At least 16 of the 18 questions across the three sets answered correctly.",
      "A personal 'final 60 seconds' checklist of four items has been written and memorised.",
    ],
    tags: [
      "listening.spelling",
      "listening.word-limit",
      "reading.tfng",
      "reading.summary-completion",
      "reading.time-management",
    ],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w8d6",
    week: 8,
    day: 6,
    title: "Exam-Day Strategy: Logistics, Timing, Energy and Recovery",
    skill: "strategy",
    minutes: 90,
    objective:
      "Prepare a written exam-day plan covering logistics, a timing plan for each paper, energy and nerves, and a recovery routine for a section that goes badly.",
    concept: [
      {
        type: "p",
        text: "By now your level is what it is; exam day decides how much of it reaches the answer sheet. Candidates rarely underperform because of missing knowledge on the day. They underperform because they arrive flustered, abandon their timing plan under pressure or let one bad section spread into the next. All three are preventable with decisions made in advance.",
      },
      { type: "h", text: "Logistics: decide everything beforehand" },
      {
        type: "list",
        items: [
          "Identity document: bring the same valid ID that you used when you booked. Without it you will not be admitted.",
          "Read the confirmation message from your test centre carefully: venue, reporting time, what you may bring into the room and how the Speaking test is scheduled, which may be at a different time or on a different day.",
          "Plan the journey to arrive well before the reporting time, with a margin for delays. Check-in and security procedures take time.",
          "Expect personal belongings, including phones and watches, to be stored outside the test room. The room will have a clock.",
          "The evening before: light revision of your 'top five rules' card only. No new material and no full mock.",
        ],
      },
      { type: "h", text: "Timing plans" },
      {
        type: "table",
        headers: ["Paper", "Plan", "Checkpoint"],
        rows: [
          ["Listening (about 30 minutes, 40 questions)", "Read ahead in every pause; on paper, use the 10 transfer minutes to check form and spelling", "Never still on the previous question when a new section starts"],
          ["Reading (60 minutes, 40 questions)", "About 17 / 20 / 23 minutes; answers straight onto the sheet", "Start Passage 3 by minute 37 at the latest"],
          ["Writing (60 minutes)", "Task 1: 3-14-3; Task 2: 5-30-5", "Begin Task 2 by minute 20"],
          ["Speaking (11-14 minutes)", "Extended answers; keywords only in Part 2 preparation", "Keep talking until the examiner stops you in Part 2"],
        ],
      },
      { type: "h", text: "Energy and nerves" },
      {
        type: "p",
        text: "The three written papers run for about two hours and forty minutes without a break. Sleep normally for the two nights before, eat a familiar meal beforehand and drink water in moderation. Some nervousness is useful: it sharpens attention. If it becomes uncomfortable, breathe out slowly for longer than you breathe in, three or four times, and bring your attention to the next concrete action: 'read question 1'.",
      },
      { type: "h", text: "When a section goes badly" },
      {
        type: "list",
        items: [
          "Do not calculate. You cannot know your score during the test, and impressions of difficulty are unreliable: a section that felt hard was often hard for everyone.",
          "Close it. The marks are fixed; attention spent on them is taken from the next section.",
          "Reset physically: pen down, one slow breath, shoulders loose.",
          "Return to the plan: the next checkpoint and the next question.",
        ],
      },
      {
        type: "tip",
        text: "Write your plan on one page today and read it on the morning of the test. Decisions made calmly in advance are far more reliable than decisions made under pressure.",
      },
      {
        type: "p",
        text: "No plan can guarantee a particular band. What it can do is make sure that the result reflects your real ability rather than avoidable accidents.",
      },
    ],
    workedExamples: [
      {
        title: "A one-page exam-day plan",
        body: "Night before: pack ID and confirmation; read rules card; alarm set; in bed at the usual time.\nMorning: normal breakfast; leave at 7:15 for 8:30 reporting; arrive by 8:00.\nListening: read ahead; if lost, find the next question.\nReading: Passage 3 by minute 37; 90-second rule; no blanks.\nWriting: Task 2 by minute 20; overview first; five checking passes.\nSpeaking: full answers; paraphrase if stuck; smile and greet.\nIf a section goes badly: pen down, breathe, next question.",
        explanation:
          "Everything is expressed as an action with a time or a trigger, and the whole plan fits on one page. Nothing has to be decided on the day. The recovery line is included in advance because the moment you need it is the moment you are least able to invent it.",
      },
      {
        title: "A Reading checkpoint in action",
        body: "Clock shows minute 37. The candidate is on question 24 of Passage 2, with three questions left in that passage.\nAction: writes a best guess for 24, 25 and 26 in 30 seconds, marks them and turns to Passage 3.\nResult: completes Passage 3 with four minutes to spare, returns and corrects question 25.",
        explanation:
          "The checkpoint removes the decision. Without it, the candidate would probably have spent four or five more minutes on Passage 2 and paid for it on the longest passage. Marking the guessed questions made the return efficient: only three items needed attention.",
      },
      {
        title: "Recovering between Listening and Reading",
        body: "A candidate believes that Listening Part 4 went badly: perhaps four answers missed. During the first Reading passage the same thought keeps returning: 'That is my 8.5 gone.'\nRecovery: pen down for five seconds; one long breath out; says silently 'Listening is closed'; reads the title of Passage 1 and labels paragraph A.",
        explanation:
          "The estimate of four lost answers may be wrong, and it cannot be changed in any case. The recovery routine replaces an unanswerable thought with a specific physical action and the first step of the reading routine. Attention follows action more easily than it follows an instruction to 'stop worrying'.",
      },
    ],
    guided: [
      {
        id: "w8d6-g1",
        title: "Exam-day decisions",
        instructions: "Choose the best answer for each situation.",
        questions: [
          {
            id: "w8d6-g1-q1",
            type: "multiple-choice",
            prompt: "Which identity document must you bring to the test?",
            options: [
              "The same valid ID that you used when booking the test",
              "Any card with your photograph on it",
              "A photocopy of your passport",
              "No ID is needed if you have the confirmation email",
            ],
            answer: ["The same valid ID that you used when booking the test"],
            explanation: "Your identity is checked against the document recorded at registration. A different document or a copy can lead to your being refused entry.",
            tag: "strategy.exam-day",
          },
          {
            id: "w8d6-g1-q2",
            type: "multiple-choice",
            prompt: "What is the most sensible preparation on the evening before the test?",
            options: [
              "Read your rules card, pack what you need and go to bed at your usual time",
              "Sit a full mock test to check your level one last time",
              "Learn a new list of 100 advanced words",
              "Stay up late revising every grammar topic",
            ],
            answer: ["Read your rules card, pack what you need and go to bed at your usual time"],
            explanation: "Nothing learned the night before will raise your level, but fatigue and a disappointing last-minute mock can easily lower your performance.",
            tag: "strategy.exam-day",
          },
          {
            id: "w8d6-g1-q3",
            type: "multiple-choice",
            prompt: "According to the timing plan, by when should you begin Reading Passage 3?",
            options: ["By about minute 37", "By about minute 50", "When Passage 2 is perfect", "By about minute 20"],
            answer: ["By about minute 37"],
            explanation: "A 17 + 20 minute plan for the first two passages leaves 23 minutes for the third, which is usually the most demanding.",
            tag: "reading.time-management",
          },
          {
            id: "w8d6-g1-q4",
            type: "multiple-choice",
            prompt: "Listening felt much harder than usual. What should you do when Reading begins?",
            options: [
              "Treat Listening as closed, reset and start the Reading routine",
              "Estimate your Listening score to see whether the test is still worth finishing",
              "Rush through Reading to make up for lost marks",
              "Ask the invigilator whether the recording can be replayed",
            ],
            answer: ["Treat Listening as closed, reset and start the Reading routine"],
            explanation: "Your impression may be wrong, and the marks cannot be changed. Each paper is scored separately, so the best response is to protect the papers that remain.",
            tag: "strategy.exam-day",
          },
          {
            id: "w8d6-g1-q5",
            type: "multiple-choice",
            prompt: "Which technique is most likely to help if you feel very nervous just before a paper starts?",
            options: [
              "Breathe out slowly for longer than you breathe in, then focus on the first concrete action",
              "Tell yourself repeatedly not to be nervous",
              "Recalculate the score you need in each section",
              "Compare your preparation with that of other candidates in the room",
            ],
            answer: ["Breathe out slowly for longer than you breathe in, then focus on the first concrete action"],
            explanation: "Slow, extended breathing out calms the body, and a specific next action gives attention somewhere to go. The other options feed the anxiety.",
            tag: "strategy.exam-day",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d6-i1",
        title: "Format, timing and recovery check",
        instructions: "Answer questions 1-7 without looking back at the lesson, then write your own plan in question 8.",
        questions: [
          {
            id: "w8d6-i1-q1",
            type: "multiple-choice",
            prompt: "Which description of the Listening test is accurate?",
            options: [
              "4 parts, 40 questions, about 30 minutes, each recording played once",
              "3 parts, 30 questions, about 40 minutes, each recording played twice",
              "4 parts, 40 questions, 60 minutes, recordings played on request",
              "2 parts, 40 questions, about 30 minutes, each recording played once",
            ],
            answer: ["4 parts, 40 questions, about 30 minutes, each recording played once"],
            explanation: "There are four parts of ten questions, and nothing is repeated. On paper, 10 minutes follow for transferring answers.",
            tag: "listening.format",
          },
          {
            id: "w8d6-i1-q2",
            type: "multiple-choice",
            prompt: "Which description of Academic Reading is accurate?",
            options: [
              "3 passages, 40 questions, 60 minutes, no extra transfer time",
              "3 passages, 40 questions, 60 minutes plus 10 minutes of transfer time",
              "4 passages, 40 questions, 60 minutes",
              "3 passages, 30 questions, 45 minutes",
            ],
            answer: ["3 passages, 40 questions, 60 minutes, no extra transfer time"],
            explanation: "All answers must be on the answer sheet within the 60 minutes.",
            tag: "reading.time-management",
          },
          {
            id: "w8d6-i1-q3",
            type: "multiple-choice",
            prompt: "In Writing, by which minute should you have started Task 2?",
            options: ["Minute 20", "Minute 30", "Minute 35", "Minute 10"],
            answer: ["Minute 20"],
            explanation: "Task 2 carries twice the weight and needs about 40 of the 60 minutes for planning, writing and checking.",
            tag: "writing.time-management",
          },
          {
            id: "w8d6-i1-q4",
            type: "multiple-choice",
            prompt: "During Writing you realise at minute 27 that you are still on Task 1. What should you do?",
            options: [
              "Finish the current sentence, start Task 2 immediately and shorten the plan to three minutes",
              "Finish Task 1 completely, however long it takes",
              "Skip the Task 2 plan and write whatever comes to mind",
              "Write only an introduction and a conclusion for Task 2",
            ],
            answer: ["Finish the current sentence, start Task 2 immediately and shorten the plan to three minutes"],
            explanation:
              "The time is already lost, so the aim is to protect the higher-value task. A short plan is still worth having: an unplanned essay tends to lose coherence and a clear position.",
            tag: "writing.time-management",
          },
          {
            id: "w8d6-i1-q5",
            type: "multiple-choice",
            prompt: "Which statement about judging your performance during the test is most accurate?",
            options: [
              "Impressions of how a section went are unreliable and should not change your plan",
              "If a section felt hard, you have certainly lost at least a band",
              "You should adjust your target score after each section",
              "Feeling confident guarantees a high score",
            ],
            answer: ["Impressions of how a section went are unreliable and should not change your plan"],
            explanation: "Difficulty varies between test versions, and candidates regularly misjudge their own performance in both directions. The plan is the only thing you control.",
            tag: "strategy.exam-day",
          },
          {
            id: "w8d6-i1-q6",
            type: "multiple-choice",
            prompt: "Which is the correct order of the recovery routine after a bad section?",
            options: [
              "Close it, reset physically, return to the next checkpoint and question",
              "Estimate the marks lost, then decide how much faster to work",
              "Go back and change earlier answers, then continue",
              "Tell the invigilator, then leave the room for a few minutes",
            ],
            answer: ["Close it, reset physically, return to the next checkpoint and question"],
            explanation: "The routine moves attention from what cannot be changed to the next action. Estimating losses and revisiting old answers both consume time and attention.",
            tag: "strategy.exam-day",
          },
          {
            id: "w8d6-i1-q7",
            type: "multiple-choice",
            prompt: "Where should you look for the exact rules about what to bring and when your Speaking test takes place?",
            options: [
              "The confirmation and instructions sent by your own test centre",
              "A general online forum",
              "A friend who took the test in another country two years ago",
              "There are no rules; arrangements are the same everywhere",
            ],
            answer: ["The confirmation and instructions sent by your own test centre"],
            explanation: "Arrangements such as reporting time, permitted items and Speaking schedules vary between centres and test formats, so only your centre's instructions are reliable.",
            tag: "strategy.exam-day",
          },
          {
            id: "w8d6-i1-q8",
            type: "open-writing",
            prompt:
              "Write your own one-page exam-day plan (about 150 words) with these headings: Night before; Morning and journey; Listening; Reading; Writing; Speaking; If a section goes badly. Express each item as an action with a time or a trigger.",
            guidance: [
              "Task Response: all seven headings are covered and each item is a concrete action, not a hope ('start Passage 3 by minute 37', not 'manage time well').",
              "Coherence and Cohesion: items appear in the order in which you will need them on the day.",
              "Lexical Resource: use the exact names of your routines (3-14-3, 5-30-5, 90-second rule) so that the plan matches your practice.",
              "Grammatical Range and Accuracy: imperative or 'When..., I...' sentences; keep them short enough to read at a glance.",
            ],
            modelAnswer:
              "Night before: pack my ID and confirmation; read my rules card once; set two alarms; be in bed by my usual time.\nMorning and journey: eat my normal breakfast; leave 75 minutes before the reporting time; arrive at least 30 minutes early.\nListening: read ahead in every pause; when I hear 'actually' or 'but', wait for the corrected answer; if I get lost, find the next question.\nReading: label paragraphs in two minutes; apply the 90-second rule; start Passage 3 by minute 37; leave no blanks.\nWriting: Task 1 with 3-14-3, overview straight after the introduction; start Task 2 by minute 20; 5-30-5; check verbs, then articles.\nSpeaking: give full answers; paraphrase if a word is missing; use keywords only in Part 2 and keep talking until I am stopped.\nIf a section goes badly: pen down, one slow breath, say 'closed', then read the next question.",
            minWords: 120,
            tag: "strategy.exam-day",
          },
        ],
      },
    ],
    errorReview: [
      "Bringing a different identity document from the one used for booking.",
      "Arriving with no margin for transport delays or check-in procedures.",
      "Studying new material or sitting a full mock the night before.",
      "Abandoning the timing plan after the first difficult question.",
      "Estimating scores during the test and carrying the worry into the next paper.",
      "Having no rehearsed recovery routine for a section that goes badly.",
    ],
    completionCriteria: [
      "A one-page exam-day plan has been written with all seven headings.",
      "The test centre's confirmation has been re-read and the ID, venue, reporting time and Speaking schedule confirmed.",
      "At least 11 of the 12 objective questions answered correctly.",
    ],
    tags: ["strategy.exam-day", "strategy.pacing", "reading.time-management", "writing.time-management"],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w8d7",
    week: 8,
    day: 7,
    title: "Final Mock and Readiness Review",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Sit a final full mock under exam conditions and interpret the readiness dashboard honestly in order to decide on a specific next step.",
    concept: [
      {
        type: "p",
        text: "Today's mock is the last full measurement of the programme. Sit it exactly as you sat last week's: Listening, Reading and Writing in one sitting, a recorded Speaking simulation, and no marking until everything is finished. Then use the readiness dashboard to answer one question honestly: what does the evidence say, and what should I do next?",
      },
      { type: "h", text: "Reading the dashboard" },
      {
        type: "list",
        items: [
          "Use the average of your last three mocks for each skill, not your best single result. A best score shows what is possible; an average shows what is likely.",
          "Look at the range. Three results within half a band of each other are stable. A spread of a band or more means performance still depends on the day or the test version.",
          "Look at the weakest skill first. The overall band is the mean of the four skills, rounded to the nearest half band, so one low skill pulls the whole result down.",
          "Check the error log: are your top three error tags shrinking, or are the same ones still appearing?",
        ],
      },
      {
        type: "example",
        text: "Listening 8.5, Reading 8.0, Writing 7.0, Speaking 7.5 gives a mean of 7.75, which is reported as 8.0. Listening 8.0, Reading 8.0, Writing 7.0, Speaking 7.0 gives 7.5. Half a band in one skill can change the overall result.",
      },
      { type: "h", text: "How far to trust the numbers" },
      {
        type: "table",
        headers: ["Skill", "Source of the estimate", "Reliability"],
        rows: [
          ["Listening and Reading", "Raw score out of 40 on original practice material", "Reasonable, but score-to-band conversion varies between test versions"],
          ["Writing", "Self-assessment against checklists and model answers", "Limited: most people over-rate task response and under-notice their own grammar errors"],
          ["Speaking", "Self-rating from recordings", "Limited: useful for trends, not for an absolute band"],
        ],
      },
      {
        type: "p",
        text: "The dashboard is an estimate built from practice material and self-assessment. It cannot predict or promise an official result. For Writing and Speaking in particular, feedback from a qualified teacher or examiner-trained marker is the only way to check your self-ratings.",
      },
      { type: "h", text: "Deciding what to do next" },
      {
        type: "list",
        items: [
          "Recent averages at or above target in every skill, with a stable range: sitting the test as planned is a reasonable decision. Keep to light maintenance until test day.",
          "One skill consistently about half a band below target: plan a focused block of two to three weeks on that skill's top error tags, with one mock at the end, before or alongside your booking decision.",
          "Two or more skills below target, or a wide range: more preparation time is likely to serve you better than an early attempt, if your deadlines allow it.",
          "In every case: keep the mistake notebook going. It remains useful right up to the test.",
        ],
      },
      {
        type: "tip",
        text: "Make the decision from the averages on the page, not from how today felt. A good or bad final mock is one data point among several.",
      },
    ],
    workedExamples: [
      {
        title: "Average versus best score",
        body: "Reading raw scores in the last three mocks: 34, 38, 35.\nBest: 38. Average: 35.7. Range: 4 marks.",
        explanation:
          "Planning on the basis of 38 would be optimistic: two of the three results are well below it, and the spread of four marks shows that the result still depends on the passage set. The honest reading is 'usually about 35-36, capable of 38'. The next step is to find what differed in the 38 mock, often pacing on Passage 3, and make it routine.",
      },
      {
        title: "A profile with one weak skill",
        body: "Three-mock averages: Listening 8.5, Reading 8.0, Writing 6.5 (self-rated), Speaking 7.5 (self-rated). Targets: 8.5, 8.5, 7.5, 7.5.\nTop error tags: writing.task-response (under-developed ideas), grammar.articles, reading.time-management.",
        explanation:
          "Listening and Speaking are on target, Reading is half a band short with a pacing cause, and Writing is a full band short on a self-rating that may itself be generous. The sensible decision is a focused writing block with external feedback, plus Passage 3 pacing drills, rather than more general practice across all four skills. Whether to keep an existing test date depends on the learner's deadlines; the data cannot promise that the gap will close by a given day.",
      },
      {
        title: "Honest interpretation of a good final mock",
        body: "Final mock: Listening 39/40, Reading 38/40. Previous two mocks: Listening 36 and 37, Reading 34 and 35.\nTempting conclusion: 'I am now at 8.5 or above in both.'\nHonest conclusion: 'My recent average is about 37 in Listening and about 36 in Reading, and the trend is upward.'",
        explanation:
          "One strong result is encouraging and may reflect real improvement, but it may also reflect a favourable set of topics. The average and the trend are both positive, which supports confidence without overstating it. Readiness is a judgement about probability, never a certainty.",
      },
    ],
    guided: [
      {
        id: "w8d7-g1",
        title: "Interpreting readiness data",
        instructions: "Choose the most honest and useful interpretation in each case.",
        questions: [
          {
            id: "w8d7-g1-q1",
            type: "multiple-choice",
            prompt: "Which figure gives the most realistic picture of your current level in a skill?",
            options: [
              "The average of your last three mocks, together with the range",
              "Your single best mock result",
              "Your result in the very first week",
              "The score you feel you deserve",
            ],
            answer: ["The average of your last three mocks, together with the range"],
            explanation: "An average smooths out lucky and unlucky days, and the range shows how stable your performance is. A best score shows only the top of that range.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-g1-q2",
            type: "multiple-choice",
            prompt: "A candidate has Listening 8.5, Reading 8.0, Writing 7.0 and Speaking 7.5. What is the overall band?",
            options: ["8.0", "7.5", "7.0", "8.5"],
            answer: ["8.0"],
            explanation: "The mean is (8.5 + 8.0 + 7.0 + 7.5) / 4 = 7.75. Overall scores are rounded to the nearest half band, and an average ending in .75 is rounded up to the next whole band.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-g1-q3",
            type: "multiple-choice",
            prompt: "Why should self-rated Writing and Speaking estimates be treated with particular caution?",
            options: [
              "People tend to miss their own errors, so self-ratings are often higher than an examiner's",
              "Writing and Speaking do not count towards the overall band",
              "Self-ratings are always exactly one band too low",
              "Examiners do not use assessment criteria for these skills",
            ],
            answer: ["People tend to miss their own errors, so self-ratings are often higher than an examiner's"],
            explanation: "Both skills are marked by trained examiners against published criteria. A learner reading their own work sees the intended meaning and overlooks errors, so external feedback is valuable.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-g1-q4",
            type: "multiple-choice",
            prompt: "Your three-mock averages meet the target in three skills, but Writing is consistently about half a band below. What is the most sensible next step?",
            options: [
              "A focused two-to-three-week block on your main Writing error tags, ideally with external feedback, then another mock",
              "Equal extra practice in all four skills",
              "No further preparation, because three out of four is enough",
              "A full mock every day until the test",
            ],
            answer: [
              "A focused two-to-three-week block on your main Writing error tags, ideally with external feedback, then another mock",
            ],
            explanation: "Effort should go where the gap is. Spreading practice evenly leaves the weak skill under-trained, and daily mocks measure without teaching.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-g1-q5",
            type: "multiple-choice",
            prompt: "What can the readiness dashboard tell you?",
            options: [
              "An evidence-based estimate of your current level and trend, without any guarantee of a test result",
              "The exact band you will receive on test day",
              "That you will pass if every indicator is green",
              "Which questions will appear in your test",
            ],
            answer: ["An evidence-based estimate of your current level and trend, without any guarantee of a test result"],
            explanation: "The dashboard is built from practice material and self-assessment. It supports a decision, but no practice data can promise an official score.",
            tag: "strategy.readiness",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w8d7-i1",
        title: "Readiness check",
        instructions: "Complete these after marking the final mock and updating your dashboard.",
        questions: [
          {
            id: "w8d7-i1-q1",
            type: "multiple-choice",
            prompt: "A candidate's last three Listening raw scores are 35, 39 and 36. Which statement is the most honest summary?",
            options: [
              "Usually around 36-37, with 39 possible on a good day",
              "Now reliably at 39",
              "Getting worse, because the last score is lower than the second",
              "Impossible to say anything from three scores",
            ],
            answer: ["Usually around 36-37, with 39 possible on a good day"],
            explanation: "The mean is about 36.7 and the range is four marks. The 39 shows potential, but two of the three results are clearly lower.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-i1-q2",
            type: "multiple-choice",
            prompt: "A candidate has Listening 8.0, Reading 8.0, Writing 7.0 and Speaking 7.0. What is the overall band?",
            options: ["7.5", "8.0", "7.0", "7.25"],
            answer: ["7.5"],
            explanation: "The mean is 30 / 4 = 7.5, which is already a half band and is reported as 7.5.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-i1-q3",
            type: "multiple-choice",
            prompt: "Your results across three mocks vary by a full band in Reading. What does this suggest?",
            options: [
              "Performance is not yet stable and still depends on the passages or on pacing",
              "You have mastered Reading",
              "The practice tests must be faulty",
              "You should stop practising Reading",
            ],
            answer: ["Performance is not yet stable and still depends on the passages or on pacing"],
            explanation: "A wide range means that the lower results are as likely on test day as the higher ones. Compare the best and worst mocks to find what differed.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-i1-q4",
            type: "multiple-choice",
            prompt: "Which evidence best shows that a repeated error has really been fixed?",
            options: [
              "Its tag has not appeared in the error log for the last two mocks",
              "You have read the rule many times",
              "You understand the explanation",
              "You feel more confident about it",
            ],
            answer: ["Its tag has not appeared in the error log for the last two mocks"],
            explanation: "Only performance under test conditions shows a change in behaviour. Understanding and confidence are necessary but are not evidence in themselves.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w8d7-i1-q5",
            type: "multiple-choice",
            prompt: "Two skills are well below target and your scores vary widely. If your deadlines allow, what does the evidence suggest?",
            options: [
              "More preparation time is likely to serve you better than sitting the test immediately",
              "Sit the test at once, because practice no longer helps",
              "Ignore the data and trust your feelings on the day",
              "Change to a different test format every week",
            ],
            answer: ["More preparation time is likely to serve you better than sitting the test immediately"],
            explanation: "Large, unstable gaps rarely close in a few days. The decision is yours and depends on deadlines, but the data supports further targeted work.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-i1-q6",
            type: "multiple-choice",
            prompt: "Your test is in one week and your averages are on target. What kind of work is appropriate now?",
            options: [
              "Light maintenance: short timed sets, the rules card and one or two recorded speaking answers a day",
              "Several full mocks every day",
              "No English at all until the test",
              "Starting a new grammar book from the beginning",
            ],
            answer: ["Light maintenance: short timed sets, the rules card and one or two recorded speaking answers a day"],
            explanation: "The aim in the final week is to keep routines sharp without causing fatigue. Heavy loads tire you, and stopping completely lets the timing habits fade.",
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-i1-q7",
            type: "open-writing",
            prompt:
              "Write a readiness review of about 150 words: your three-mock average and range for Listening and Reading; your honest estimates for Writing and Speaking and how far you trust them; your three most frequent error tags and whether they are shrinking; and your decision about what to do next, with reasons.",
            guidance: [
              "Task Response: all four elements are present, and the decision follows from the evidence you have stated.",
              "Coherence and Cohesion: move from data to interpretation to decision; one short paragraph for each.",
              "Lexical Resource: cautious, precise language ('on average', 'tends to', 'is likely to', 'the evidence suggests'), not certainties.",
              "Grammatical Range and Accuracy: present perfect for trends ('has fallen'), conditionals for the plan ('If my Writing estimate is confirmed by a teacher, I will...').",
            ],
            modelAnswer:
              "Over my last three mocks I have averaged 37 in Listening (range 36-39) and 35 in Reading (range 34-38). Listening is stable; Reading still varies, mainly because Passage 3 suffers when I overrun on Passage 2.\n\nI estimate my Writing at about 7.0 and my Speaking at about 7.5, but these are self-ratings and I trust them less than my raw scores. My essays are complete and clearly organised, although I still find three or four article errors in each one.\n\nMy most frequent error tags have been grammar.articles, reading.time-management and listening.spelling. Spelling errors have almost disappeared; the other two are falling but have not gone.\n\nMy decision is to spend two more weeks on Writing accuracy and Passage 3 pacing, send two essays to a teacher for marking, and sit one more mock. If those results match my targets, I will keep my planned test date.",
            minWords: 120,
            tag: "strategy.readiness",
          },
          {
            id: "w8d7-i1-q8",
            type: "open-speaking",
            prompt:
              "Record a two-minute talk without notes: describe how your English and your approach to the test have changed over the eight weeks, what you now do differently in each paper, and what you will focus on next.",
            guidance: [
              "Fluency and Coherence: three clear stages (changes, routines for each paper, next focus) with no long pauses; use the recovery routine if you blank.",
              "Lexical Resource: precise vocabulary for progress and habits ('I used to...', 'I've got into the habit of...', 'a recurring mistake').",
              "Grammatical Range and Accuracy: 'used to' and past simple for before, present perfect for change, future forms for the plan.",
              "Pronunciation: clear stress on contrast ('before' and 'now') and steady pacing to the full two minutes.",
            ],
            seconds: 120,
            tag: "speaking.fluency",
          },
        ],
      },
    ],
    errorReview: [
      "Judging readiness from the single best mock instead of the recent average and range.",
      "Treating self-rated Writing and Speaking estimates as if they were examiner scores.",
      "Looking only at the overall estimate and ignoring the weakest skill.",
      "Letting the mood of the final mock, good or bad, override the trend across several mocks.",
      "Reading the dashboard as a promise of a particular band.",
      "Finishing the programme without a specific, dated next step.",
    ],
    completionCriteria: [
      "The final mock was completed in one sitting under exam conditions and marked afterwards.",
      "Three-mock averages and ranges have been recorded for Listening and Reading, with honest estimates for Writing and Speaking.",
      "The written readiness review states a specific next step and the evidence for it.",
      "The mistake notebook has been updated with today's errors and the 'top five rules' card revised.",
    ],
    tags: ["strategy.readiness", "strategy.error-analysis", "strategy.pacing", "speaking.fluency"],
  },
];
