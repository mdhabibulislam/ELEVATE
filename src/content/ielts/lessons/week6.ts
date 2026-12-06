import type { Lesson } from "../../types";

export const week6: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w6d1",
    week: 6,
    day: 1,
    title: "Lexical precision: collocation, connotation and honest vocabulary",
    skill: "writing",
    minutes: 110,
    objective:
      "Choose words for their exact meaning, natural partners and tone, replacing inflated or misused 'advanced' vocabulary with less common items that you can use accurately.",
    concept: [
      {
        type: "p",
        text: "In the public band descriptors for Writing, what separates the upper bands for Lexical Resource is not how rare your words are but how precisely and naturally you use them. Band 7 describes less common vocabulary used with some awareness of style and collocation, with occasional errors of word choice tolerated. Band 8 describes a wide range used flexibly to convey precise meanings, with only occasional inaccuracies. A candidate moving from 6.5 towards 7.5 therefore gains more from repairing collocations than from memorising lists of impressive words.",
      },
      { type: "h", text: "Collocation: words that keep company" },
      {
        type: "table",
        headers: ["Unnatural", "Natural", "Note"],
        rows: [
          ["do a crime / make a crime", "commit a crime", "Verb + noun pairs must be learnt as units"],
          ["strong rain, big traffic", "heavy rain, heavy traffic", "Intensifying adjectives are not interchangeable"],
          ["rise awareness", "raise awareness", "'Rise' takes no object; 'raise' needs one"],
          ["solve a need, solve a dispute", "meet a need, resolve a dispute, tackle a problem", "Each noun selects its own verb"],
          ["very unlikely (acceptable)", "highly unlikely", "Adverb + adjective collocations add precision"],
          ["get knowledge", "acquire / gain knowledge", "Replace all-purpose 'get' in formal writing"],
        ],
      },
      { type: "h", text: "Connotation: the attitude inside the word" },
      {
        type: "p",
        text: "Words with the same dictionary meaning can carry opposite judgements. A person who does not change their mind is 'determined' if you approve and 'stubborn' if you do not. A well-known person is 'famous' for achievements but 'notorious' for scandals. Something that saves money is 'economical' (praise) or 'cheap' (often criticism). In an essay, the wrong connotation can reverse your argument.",
      },
      { type: "h", text: "Inflated and misused vocabulary" },
      {
        type: "list",
        items: [
          "Memorised ornaments: 'a plethora of', 'myriad', 'in this modern era', 'a double-edged sword', 'every coin has two sides'. Examiners meet these constantly; they add no meaning.",
          "Formal synonyms used where the plain word is normal: 'utilise' for 'use', 'commence' for 'start', 'individuals' for every 'people'.",
          "Words whose meaning is only half known: 'exacerbate' (make something bad worse, never 'make worse' a good thing), 'alleviate' (reduce suffering or a problem), 'detrimental to' (not 'for').",
          "Confused pairs: affect/effect, economic/economical, dependent/dependable, rise/raise, principal/principle.",
        ],
      },
      { type: "h", text: "Three tests before you write a word" },
      {
        type: "list",
        items: [
          "Meaning: could you define it and give its opposite?",
          "Partners: do you know at least two words it normally appears with?",
          "Register: would it look at home in a serious newspaper article on this topic?",
        ],
      },
      {
        type: "tip",
        text: "'Less common' does not mean rare. Items such as 'curb', 'stem from', 'outweigh', 'incentive', 'disproportionately' and 'be poorly equipped to' are less common, precise and safe. Build your range from phrases like these, recorded with their collocations.",
      },
      {
        type: "example",
        text: "Inflated: 'A plethora of individuals utilise automobiles, which is detrimental for the environment.' Precise: 'Heavy reliance on private cars is damaging air quality in most large cities.' The second sentence is shorter, more specific and contains two strong collocations.",
      },
    ],
    workedExamples: [
      {
        title: "Repairing collocations in a sentence",
        body: "Original: 'The government should make strict rules to solve the big problem of air pollution, because it gives bad effects to the health of citizens.'",
        explanation:
          "Revision: 'The government should impose strict regulations to tackle the serious problem of air pollution, which has damaging effects on public health.' Changes: 'impose regulations' (not 'make rules'), 'tackle a problem', 'serious' rather than 'big', 'have effects on' (not 'give effects to'), and 'public health' as a fixed phrase. No rare word has been added; every change is a collocation.",
      },
      {
        title: "Choosing by connotation",
        body: "Sentence: 'Supporters describe the minister as ______, while her opponents call her ______.'\nChoices: stubborn / determined",
        explanation:
          "'Determined' for supporters, 'stubborn' for opponents. Both mean 'unwilling to change course', but 'determined' praises and 'stubborn' criticises. Using them the other way round would make the sentence illogical. When you learn a new adjective for people or policies, note whether it approves, disapproves or stays neutral.",
      },
      {
        title: "Deflating a memorised opening",
        body: "Original: 'In this day and age, the issue of technology is a double-edged sword that has sparked a heated debate among myriad people.'",
        explanation:
          "Revision: 'Smartphones have changed how teenagers socialise, and opinion is divided on whether the change is harmful.' The original could introduce any essay on any topic, which is exactly why it earns nothing. The revision names the actual subject (smartphones, teenagers, socialising) and uses one accurate collocation ('opinion is divided').",
      },
    ],
    guided: [
      {
        id: "w6d1-g1",
        title: "Guided practice: collocation, connotation and register",
        instructions: "Choose the best option, or type the answer where no options are given.",
        questions: [
          {
            id: "w6d1-g1-q1",
            type: "multiple-choice",
            prompt: "Governments must ______ urgent action to reduce emissions.",
            options: ["make", "take", "do", "perform"],
            answer: ["take"],
            explanation: "The collocation is 'take action'. 'Make', 'do' and 'perform' do not combine with 'action' in this sense.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-g1-q2",
            type: "multiple-choice",
            prompt: "Excessive screen time ______ a real threat to children's eyesight.",
            options: ["gives", "makes", "poses", "puts"],
            answer: ["poses"],
            explanation: "A threat, risk or danger is 'posed': 'pose a threat to'. The other verbs are not used with 'threat' in this pattern.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-g1-q3",
            type: "multiple-choice",
            prompt: "The factory is ______ for polluting the river; residents have complained about it for years.",
            options: ["famous", "renowned", "celebrated", "notorious"],
            answer: ["notorious"],
            explanation:
              "All four mean 'well known', but only 'notorious' carries a negative connotation, which the context ('polluting', 'complained') requires. 'Renowned' and 'celebrated' are strongly positive.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-g1-q4",
            type: "multiple-choice",
            prompt: "Which revision of 'There are a plethora of reasons why myriad people utilise public transport' is most appropriate for an academic essay?",
            options: [
              "There are a multitude of rationales as to why innumerable individuals utilise mass transit.",
              "There's loads of reasons why lots of folks take the bus.",
              "There are several reasons why many people use public transport.",
              "There is a plethora of reason why a myriad of peoples utilises public transport.",
            ],
            answer: ["There are several reasons why many people use public transport."],
            explanation:
              "The third option is plain, accurate and formal enough. The first inflates further, the second is too informal ('loads of', 'folks'), and the fourth keeps the ornaments and adds grammatical errors.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-g1-q5",
            type: "multiple-choice",
            prompt: "Unemployment rose ______, from 4% to almost 10% within a single year.",
            options: ["sharply", "slightly", "marginally", "gently"],
            answer: ["sharply"],
            explanation: "More than doubling 'within a single year' is a large, fast change: 'rose sharply'. 'Slightly', 'marginally' and 'gently' all describe small or gradual movements and would contradict the figures.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-g1-q6",
            type: "error-correction",
            prompt: "One word in this sentence is the wrong member of a commonly confused pair: 'Tourism has a strong affect on local house prices.' Type the ONE word that should replace it.",
            answer: ["effect"],
            maxWords: 1,
            explanation: "After 'a strong' a noun is needed. 'Effect' is the noun ('have an effect on'); 'affect' is normally the verb ('Tourism affects prices').",
            tag: "writing.lexical-precision",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d1-i1",
        title: "Independent practice: precise word choice",
        instructions:
          "Questions 1-8 test collocation, connotation and accurate use of less common words. Question 9 is a writing task: spend about 12 minutes on it, then compare your paragraph with the guidance and the model.",
        questions: [
          {
            id: "w6d1-i1-q1",
            type: "multiple-choice",
            prompt: "During rush hour, ______ traffic brings the city centre to a standstill.",
            options: ["strong", "big", "heavy", "thick"],
            answer: ["heavy"],
            explanation: "'Heavy traffic' is the fixed collocation, like 'heavy rain' and 'heavy losses'.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q2",
            type: "multiple-choice",
            prompt: "Campaigns of this kind help to ______ awareness of the issue.",
            options: ["rise", "raise", "lift", "grow"],
            answer: ["raise"],
            explanation: "'Raise awareness' is the collocation. 'Rise' cannot take an object (awareness rises; campaigns raise it).",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q3",
            type: "multiple-choice",
            prompt: "It is ______ unlikely that fossil fuels will be abandoned within a decade.",
            options: ["strongly", "heavily", "deeply", "highly"],
            answer: ["highly"],
            explanation: "'Highly unlikely' is the standard adverb + adjective collocation. Compare 'strongly opposed', 'heavily dependent' and 'deeply concerned': each adverb has its own partners.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q4",
            type: "multiple-choice",
            prompt: "The country is facing its worst ______ crisis for fifty years.",
            options: ["economical", "economic", "economy", "economics"],
            answer: ["economic"],
            explanation: "'Economic' means 'relating to the economy'. 'Economical' means 'using little money or fuel' (an economical car), so it cannot describe a crisis.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q5",
            type: "multiple-choice",
            prompt: "Which word suits the register of an academic essay? 'Subsidies should be targeted at ______ households.'",
            options: ["broke", "hard-up", "low-income", "penniless"],
            answer: ["low-income"],
            explanation: "'Low-income households' is the neutral, standard term in policy writing. 'Broke' and 'hard-up' are informal, and 'penniless' is literary and exaggerated.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q6",
            type: "multiple-choice",
            prompt: "Which sentence uses 'exacerbate' accurately?",
            options: [
              "The new hospital will exacerbate the health of local residents.",
              "Teachers should exacerbate students to read more widely.",
              "Building more roads may exacerbate congestion by encouraging people to drive.",
              "The charity works hard to exacerbate living standards in rural areas.",
            ],
            answer: ["Building more roads may exacerbate congestion by encouraging people to drive."],
            explanation:
              "'Exacerbate' means to make an existing problem worse, so its object must be something bad: congestion, tension, inequality. It cannot mean 'improve' or 'encourage', and 'health' and 'living standards' are not problems.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q7",
            type: "multiple-choice",
            prompt: "Scientists have ______ extensive research into the causes of the disease.",
            options: ["made", "practised", "operated", "conducted"],
            answer: ["conducted"],
            explanation: "Research is 'conducted', 'carried out' or 'done'. 'Make research' is a very common learner error.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q8",
            type: "error-correction",
            prompt: "One word is the wrong member of a confused pair: 'Many children today are too dependable on their phones.' Type the ONE word that should replace it.",
            answer: ["dependent"],
            maxWords: 1,
            explanation: "'Dependent on' means 'relying on'. 'Dependable' means 'reliable' (a dependable colleague) and is not followed by 'on'.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d1-i1-q9",
            type: "open-writing",
            prompt:
              "Write ONE body paragraph (about 120 words) arguing that advertising aimed at young children should be restricted. Use at least four precise collocations, and do not use any word that you could not define and use in another sentence.",
            guidance: [
              "Task Response: one clear main idea, explained and supported with a specific reason or example rather than a general claim.",
              "Coherence and Cohesion: a topic sentence, a logical chain from reason to consequence, and reference words instead of repeated nouns.",
              "Lexical Resource: underline your collocations (verb + noun, adjective + noun, adverb + adjective) and check each one; delete any memorised ornament such as 'in this modern era'.",
              "Grammatical Range and Accuracy: at least two complex sentences, with articles and subject-verb agreement checked.",
              "This self-check helps you revise; it is not the same as an examiner's assessment.",
            ],
            modelAnswer:
              "The strongest case for restricting advertising aimed at young children is that they cannot yet recognise persuasive intent. Research in developmental psychology suggests that children under about eight tend to treat a commercial as information rather than as an attempt to sell, which leaves them poorly equipped to resist it. Food companies exploit this vulnerability by pairing sugary products with cartoon characters, and the resulting pressure on parents, sometimes called 'pester power', undermines their efforts to establish healthy eating habits. A ban on such advertising during children's programmes would not eliminate poor diets, but it would remove one powerful influence at very little cost. For this reason, I believe the measure is a proportionate response to a well-documented problem.",
            minWords: 110,
            tag: "writing.lexical-precision",
          },
        ],
      },
    ],
    errorReview: [
      "Using a memorised 'band 9 word' whose collocations you do not know ('a plethora of informations').",
      "Translating a collocation word for word from your first language ('strong rain', 'make a crime').",
      "Ignoring connotation, for example describing a policy you support as 'cheap' rather than 'cost-effective'.",
      "Confusing pairs such as affect/effect, economic/economical and rise/raise.",
      "Replacing every simple word with a formal synonym ('utilise', 'commence', 'individuals'), which makes the writing sound unnatural.",
      "Opening with a formula that could begin any essay instead of naming the actual topic.",
    ],
    completionCriteria: [
      "You scored at least 7 out of 8 on the objective items in the independent set.",
      "Your paragraph contains at least four collocations that you have checked in a learner's dictionary, and no memorised ornaments.",
      "You added at least eight new collocations, each with an example sentence, to your vocabulary record.",
    ],
    tags: ["writing.lexical-precision", "vocabulary.collocation", "vocabulary.connotation"],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w6d2",
    week: 6,
    day: 2,
    title: "Sentence flexibility: subordination, participle clauses, emphasis and nominalisation",
    skill: "writing",
    minutes: 120,
    objective:
      "Vary sentence structure accurately by using subordinate and participle clauses, occasional inversion and cleft sentences, and nominalisation to pack and connect ideas.",
    concept: [
      {
        type: "p",
        text: "For Grammatical Range and Accuracy, the public descriptors move from a variety of complex structures with frequent error-free sentences at band 7 to a wide range of structures with the majority of sentences error-free at band 8. Range and accuracy are judged together: a striking structure that contains an error helps less than a plainer one that is correct. The aim today is flexibility you can control.",
      },
      { type: "h", text: "Subordination: rank your ideas" },
      {
        type: "p",
        text: "A subordinate clause tells the reader which idea is the background and which is the point. Compare 'Online courses are convenient, but they offer little contact' (equal weight) with 'Although online courses are convenient, they offer little contact' (the second idea is the point). Useful subordinators: although, whereas, while (contrast); since, as, given that (reason); provided that, unless (condition); so that (purpose); once, until (time).",
      },
      { type: "h", text: "Participle clauses" },
      {
        type: "list",
        items: [
          "Present participle for an active meaning: 'Facing rising costs, many firms have cut staff.'",
          "Past participle for a passive meaning: 'Built in the 1960s, the bridge now carries twice the intended traffic.'",
          "Perfect participle for an earlier action: 'Having analysed the data, the researchers revised their hypothesis.'",
          "The rule that matters: the understood subject of the participle must be the subject of the main clause. 'Walking through the town, the cathedral came into view' says that the cathedral was walking. This is a dangling participle.",
        ],
      },
      { type: "h", text: "Inversion and cleft sentences: for emphasis only" },
      {
        type: "table",
        headers: ["Structure", "Pattern", "Example"],
        rows: [
          ["Negative inversion", "Rarely / Seldom / Never + auxiliary + subject", "Rarely do governments admit that a policy has failed."],
          ["Not only", "Not only + auxiliary + subject ..., but ... also", "Not only does cycling reduce pollution, but it also saves money."],
          ["Only + time/condition", "Only when/after ... + auxiliary + subject", "Only when wages rise will spending recover."],
          ["Inverted conditional", "Had + subject + past participle", "Had the warning come earlier, lives would have been saved."],
          ["It-cleft", "It is X that ...", "It is the lack of housing that drives young people away."],
          ["What-cleft", "What ... is X", "What concerns economists most is the speed of the change."],
        ],
      },
      {
        type: "tip",
        text: "Use these sparingly: one inversion or cleft in an essay, placed where you really want emphasis, shows control. Three in one paragraph looks like a performance and usually produces errors.",
      },
      { type: "h", text: "Nominalisation" },
      {
        type: "p",
        text: "Turning a verb or adjective into a noun lets you make a whole clause the subject of the next sentence: 'Prices rose rapidly. This angered consumers.' becomes 'The rapid rise in prices angered consumers.' It is characteristic of academic style and excellent for linking sentences. Overused, it becomes heavy: 'The implementation of the reduction of emissions' is harder to read than 'reducing emissions'.",
      },
      {
        type: "example",
        text: "Flat: 'Many people moved to cities. Cities became crowded. Rents went up.' Flexible: 'As people moved to cities in ever greater numbers, overcrowding pushed rents steadily upwards.' One subordinate clause and one nominalisation ('overcrowding') replace three simple sentences.",
      },
      {
        type: "p",
        text: "A good paragraph mixes lengths. Follow a long, subordinated sentence with a short one that states the point. Variety is the goal; complexity is only one of the means.",
      },
    ],
    workedExamples: [
      {
        title: "Fixing a dangling participle",
        body: "Original: 'Having introduced the congestion charge, traffic in the city centre fell by a fifth.'",
        explanation:
          "The understood subject of 'Having introduced' is whoever introduced the charge, but the subject of the main clause is 'traffic'. Traffic did not introduce anything. Repair either by changing the main subject ('Having introduced the congestion charge, the council saw traffic fall by a fifth') or by using a time clause ('After the congestion charge was introduced, traffic in the city centre fell by a fifth').",
      },
      {
        title: "Combining with subordination and nominalisation",
        body: "Notes: 'Fuel became more expensive. People drove less. Air quality improved. Nobody had planned this.'",
        explanation:
          "One possible version: 'As fuel became more expensive, people drove less, and the resulting improvement in air quality was a benefit that nobody had planned.' 'As' ranks the first idea as the cause; 'the resulting improvement' nominalises 'air quality improved' so that it can become a subject; the relative clause 'that nobody had planned' absorbs the last sentence. Four flat sentences become one controlled sentence with no errors.",
      },
      {
        title: "Inversion: getting the auxiliary right",
        body: "Target: emphasise 'rarely' in 'A new technology rarely spreads as fast as its inventors expect.'",
        explanation:
          "'Rarely does a new technology spread as fast as its inventors expect.' After a fronted negative adverb, use question word order: auxiliary + subject + base verb. The present simple needs 'does', and the main verb loses its -s ('spread', not 'spreads'). The common errors are 'Rarely a new technology spreads' (no inversion) and 'Rarely does a new technology spreads' (double marking).",
      },
    ],
    guided: [
      {
        id: "w6d2-g1",
        title: "Guided practice: controlling complex structures",
        instructions: "Choose the correct or most effective option, or type the answer where no options are given.",
        questions: [
          {
            id: "w6d2-g1-q1",
            type: "multiple-choice",
            prompt: "Which sentence uses the participle clause correctly?",
            options: [
              "Having analysed the data, the hypothesis was revised by the researchers.",
              "Having analysed the data, the researchers revised their hypothesis.",
              "Having analysed the data, it was decided to revise the hypothesis.",
              "Analysing the data, the hypothesis needed revising.",
            ],
            answer: ["Having analysed the data, the researchers revised their hypothesis."],
            explanation:
              "The people who analysed the data must be the subject of the main clause: 'the researchers'. In the other options the subject is 'the hypothesis' or 'it', which cannot analyse data, so the participle dangles.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-g1-q2",
            type: "multiple-choice",
            prompt: "Not only ______ pollution, but it also saves commuters money.",
            options: ["cycling reduces", "cycling does reduce", "does cycling reduce", "reduces cycling"],
            answer: ["does cycling reduce"],
            explanation: "After fronted 'Not only', the clause is inverted: auxiliary 'does' + subject 'cycling' + base verb 'reduce'.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-g1-q3",
            type: "multiple-choice",
            prompt: "Only when governments invest in training ______",
            options: ["unemployment will fall.", "will unemployment fall.", "will fall unemployment.", "unemployment falling."],
            answer: ["will unemployment fall."],
            explanation: "'Only when ...' at the start of a sentence triggers inversion in the MAIN clause: 'will unemployment fall'. The clause after 'when' keeps normal order ('governments invest').",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-g1-q4",
            type: "sentence-completion",
            prompt: "Nominalise the verb from the first sentence. 'Prices rose rapidly, and this angered consumers.' becomes 'The rapid ______ in prices angered consumers.' Type ONE word (the noun form of 'rose').",
            answer: ["rise"],
            maxWords: 1,
            explanation: "The noun form of 'rise/rose' is 'rise': 'the rapid rise in prices'. The adverb 'rapidly' becomes the adjective 'rapid', and the whole clause becomes the subject of 'angered'.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-g1-q5",
            type: "multiple-choice",
            prompt: "Which sentence correctly emphasises 'the lack of affordable housing'?",
            options: [
              "It is the lack of affordable housing drives young people out of cities.",
              "What the lack of affordable housing is drives young people out of cities.",
              "The lack of affordable housing it is that drives young people out of cities.",
              "It is the lack of affordable housing that drives young people out of cities.",
            ],
            answer: ["It is the lack of affordable housing that drives young people out of cities."],
            explanation: "The it-cleft pattern is 'It is + emphasised element + that + rest of clause'. The first option omits 'that'; the second and third are not English cleft patterns.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-g1-q6",
            type: "multiple-choice",
            prompt: "Which sentence combines these ideas most effectively? 'Online courses are convenient. They offer little direct contact with tutors.'",
            options: [
              "Online courses are convenient, they offer little direct contact with tutors.",
              "Although online courses are convenient, but they offer little direct contact with tutors.",
              "Although online courses are convenient, they offer little direct contact with tutors.",
              "Online courses are convenient and they offer little direct contact with tutors.",
            ],
            answer: ["Although online courses are convenient, they offer little direct contact with tutors."],
            explanation:
              "'Although' subordinates the concession and makes the second idea the point. The first option is a comma splice; the second doubles the contrast marker ('although ... but'); the fourth is grammatical but 'and' hides the contrast.",
            tag: "writing.sentence-variety",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d2-i1",
        title: "Independent practice: range with accuracy",
        instructions:
          "Questions 1-8: choose the correct option or type the answer. Question 9 is a writing task: allow about 15 minutes, then check your paragraph against the guidance and the model.",
        questions: [
          {
            id: "w6d2-i1-q1",
            type: "multiple-choice",
            prompt: "Which sentence contains a dangling participle?",
            options: [
              "Walking through the old town, we saw the cathedral come into view.",
              "Built in 1850, the station still serves the city.",
              "Walking through the old town, the cathedral came into view.",
              "Having missed the train, she took a taxi.",
            ],
            answer: ["Walking through the old town, the cathedral came into view."],
            explanation: "The subject of the main clause is 'the cathedral', so the sentence says the cathedral was walking. In the other sentences the main subject ('we', 'the station', 'she') is the logical subject of the participle.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q2",
            type: "multiple-choice",
            prompt: "Rarely ______ governments admit that a policy has failed.",
            options: ["does", "are", "have", "do"],
            answer: ["do"],
            explanation: "Fronted 'Rarely' requires inversion with an auxiliary. The subject 'governments' is plural and the main verb is the base form 'admit', so the auxiliary is 'do'. 'Have' would need 'admitted'.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q3",
            type: "sentence-completion",
            prompt: "'People are increasingly aware of climate change.' becomes 'There is growing ______ of climate change.' Type ONE word (the noun form of 'aware').",
            answer: ["awareness"],
            maxWords: 1,
            explanation: "'Aware' nominalises to 'awareness'; 'increasingly' becomes the adjective 'growing'. 'Growing awareness of' is also a strong collocation.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q4",
            type: "multiple-choice",
            prompt: "Students ______ in large cities often pay very high rents.",
            options: ["lived", "living", "who living", "are living"],
            answer: ["living"],
            explanation: "'Students living in large cities' is a reduced relative clause (= 'who live'). 'Who living' is ungrammatical, and 'are living' would give the sentence two main verbs.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q5",
            type: "multiple-choice",
            prompt: "Had the warning been issued earlier, ______",
            options: [
              "many lives will have been saved.",
              "many lives had been saved.",
              "many lives would be saved then.",
              "many lives would have been saved.",
            ],
            answer: ["many lives would have been saved."],
            explanation: "'Had the warning been issued' is an inverted third conditional (= 'If the warning had been issued'), which takes 'would have + past participle' in the main clause.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q6",
            type: "multiple-choice",
            prompt: "What concerns economists most ______ the speed of the change.",
            options: ["is", "are", "it is", "that is"],
            answer: ["is"],
            explanation: "In a what-cleft, the 'what' clause is a singular subject: 'What concerns economists most is ...'. 'Are' is a common agreement error caused by the plural 'economists'.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q7",
            type: "multiple-choice",
            prompt: "______ in the 1960s, the bridge now carries twice the traffic it was designed for.",
            options: ["Building", "Having built", "Built", "To build"],
            answer: ["Built"],
            explanation: "The bridge was built (passive), so the past participle is required. 'Building' and 'Having built' would mean that the bridge built something.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q8",
            type: "multiple-choice",
            prompt: "Which version is the most effective opening for a Task 2 body paragraph?",
            options: [
              "Never before have cities been so crowded, and seldom do planners act, and not only is housing scarce but also rarely are rents affordable.",
              "Cities are crowded. Planners are slow. Housing is scarce. Rents are high.",
              "Cities are more crowded than ever, yet planners have been slow to respond, and the result is a shortage of affordable housing.",
              "Being that cities are crowded, planners being slow, housing being scarce.",
            ],
            answer: ["Cities are more crowded than ever, yet planners have been slow to respond, and the result is a shortage of affordable housing."],
            explanation:
              "The third option links three ideas clearly with a contrast and a result. The first piles up four inversions, which reads as display rather than control; the second is a string of simple sentences; the fourth is not a complete sentence.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d2-i1-q9",
            type: "open-writing",
            prompt:
              "Write one paragraph (about 130 words) answering this question: Should governments spend public money on the arts? Include one concessive clause (although / while), one participle clause, one nominalised subject, and no more than one inversion or cleft sentence.",
            guidance: [
              "Task Response: a clear answer to the question in the first or second sentence, supported by at least two developed reasons.",
              "Coherence and Cohesion: each sentence should pick up something from the one before; check that 'this', 'these' and 'such' point to something specific.",
              "Lexical Resource: precise collocations (for example 'cultural spending', 'award grants'); no memorised ornaments.",
              "Grammatical Range and Accuracy: label each required structure in the margin; check that the participle clause shares its subject with the main clause and that any inversion has the right auxiliary.",
              "Use the model only to compare range and control; your own assessment is an estimate, not an examiner's mark.",
            ],
            modelAnswer:
              "Although public money is limited, there are sound reasons for governments to support the arts. Faced with falling ticket sales, many regional theatres and orchestras would simply close without subsidy, depriving smaller towns of any live performance. The disappearance of these institutions would also damage local economies, since restaurants, hotels and shops depend on the audiences they attract. What critics of arts funding often overlook is the scale of the sums involved: in most countries, cultural spending accounts for a tiny fraction of the national budget. Reducing it would therefore save very little, while the loss to communities would be considerable. Provided that grants are awarded transparently and reach beyond the capital city, such spending represents good value for taxpayers.",
            minWords: 120,
            tag: "writing.sentence-variety",
          },
        ],
      },
    ],
    errorReview: [
      "Dangling participles: the subject of the main clause is not the one performing the participle's action.",
      "Inversion without an auxiliary ('Rarely governments admit') or with double marking ('does it reduces').",
      "'Although ... but' in the same sentence.",
      "Joining two main clauses with a comma only (comma splice) when trying to write a longer sentence.",
      "Stacking several inversions or clefts in one paragraph so that the writing sounds unnatural.",
      "Heavy chains of nouns ('the implementation of the reduction of the consumption of') where a verb would be clearer.",
    ],
    completionCriteria: [
      "You scored at least 7 out of 8 on the objective items in the independent set.",
      "Your paragraph contains all four required structures, each labelled, and you found no dangling participle on re-reading.",
      "You rewrote three flat sentences from one of your own earlier essays using subordination or nominalisation.",
    ],
    tags: ["writing.sentence-variety", "grammar.participle-clauses", "grammar.inversion", "writing.nominalisation"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w6d3",
    week: 6,
    day: 3,
    title: "Strong Task Response: every part answered, a clear position, ideas extended and supported",
    skill: "writing",
    minutes: 130,
    objective:
      "Analyse a Task 2 prompt into all its required parts, state a position that stays consistent from introduction to conclusion, and extend each main idea with explanation and specific support.",
    concept: [
      {
        type: "p",
        text: "Task Response is the criterion on which fluent writers most often stall at band 6.5 or 7. Their English is good enough for more, but the essay answers part of the question, or states a position that drifts, or lists ideas without developing them. Today you learn to read the descriptors as a checklist.",
      },
      { type: "h", text: "What the public descriptors distinguish" },
      {
        type: "table",
        headers: ["Aspect", "Around band 7", "Around band 8"],
        rows: [
          ["Addressing the prompt", "The main parts of the prompt are appropriately addressed", "The prompt is appropriately and sufficiently addressed"],
          ["Position", "A clear and developed position is presented", "A clear and well-developed position is presented in response to the question(s)"],
          ["Ideas", "Main ideas are extended and supported, but may over-generalise or lack focus and precision", "Ideas are relevant, well extended and supported; only occasional omissions or lapses"],
        ],
      },
      {
        type: "p",
        text: "The table paraphrases the published wording. Notice where the difference lies: not in having more ideas, but in sufficiency (every part properly covered), in a position developed throughout, and in support that is precise rather than sweeping.",
      },
      { type: "h", text: "Step 1: split the prompt" },
      {
        type: "list",
        items: [
          "Opinion ('To what extent do you agree or disagree?'): one task, but your extent must be explicit. Partial agreement is acceptable if you say exactly where you agree and where you do not.",
          "Discussion ('Discuss both views and give your own opinion'): three tasks. View A, view B and your opinion; leaving out any one limits the score.",
          "Advantages and disadvantages ('Do the advantages outweigh the disadvantages?'): you must weigh, not merely list.",
          "Two-part questions ('Why is this happening? Is it a positive or negative development?'): each question needs its own developed answer.",
          "Underline limiting words in the topic: 'young children', 'in city centres', 'rather than'. An essay on advertising in general does not answer a question about advertising to children.",
        ],
      },
      { type: "h", text: "Step 2: a position that runs through the essay" },
      {
        type: "p",
        text: "State your answer in the introduction, let every body paragraph serve it, and restate it (not reverse it) in the conclusion. If your view is balanced, make the balance itself the position: 'Although X has real costs for some groups, I believe that, where Y exists, the benefits clearly outweigh them.'",
      },
      { type: "h", text: "Step 3: extend and support" },
      {
        type: "list",
        items: [
          "Point: one main idea per paragraph, stated in the topic sentence.",
          "Explain: how or why is this so? Supply the missing step in the reasoning.",
          "Support: a specific example, a contrast or a consequence. Typical, concrete cases are better than invented statistics.",
          "Link back: one clause that connects the idea to your position.",
        ],
      },
      {
        type: "tip",
        text: "Over-generalisation is named in the descriptors at band 7. Replace 'everyone', 'always' and 'all young people' with 'many', 'tend to' and 'in most large cities', and your claims become both more accurate and easier to support. Task 2 requires at least 250 words and about 40 minutes of the hour; spend the first five minutes on steps 1 and 2, because a plan that covers every part of the prompt is the cheapest way to protect this criterion.",
      },
      {
        type: "example",
        text: "Undeveloped: 'Cities have more jobs. This is important.' Extended: 'Cities concentrate employers, so a worker who loses one job can find another without moving house; in a village with a single factory, redundancy often means leaving.' The second version explains the mechanism and gives a concrete contrast.",
      },
    ],
    workedExamples: [
      {
        title: "Splitting a two-part prompt",
        body: "Prompt: 'In many countries, fewer young people are choosing to become teachers. Why is this the case? What could be done to make teaching a more attractive career?'",
        explanation:
          "There are two questions, so two developed answers are required: causes (for example, salaries that compare poorly with other graduate professions; heavy workload and public criticism) and measures (for example, a pay structure that rewards experience; reducing administrative duties). The limiting words are 'young people' and 'career': an essay about why teaching matters, or about improving schools in general, would miss the prompt. A sound plan gives one body paragraph to each question, and the measures should answer the causes you identified.",
      },
      {
        title: "A drifting position and its repair",
        body: "Introduction: 'I completely agree that zoos should be closed.'\nBody 1: reasons why captivity harms large animals.\nBody 2: reasons why zoos are valuable for conservation and education.\nConclusion: 'In conclusion, zoos have both good and bad sides.'",
        explanation:
          "The introduction promises total agreement, body 2 argues the opposite, and the conclusion retreats to neutrality: no clear position is maintained. Repair by choosing the position the content actually supports and stating it throughout: 'Although zoos cause real suffering to some large species, I do not agree that all should close, because well-run institutions play a role in conservation that nothing else currently fills.' Body 1 becomes a concession, body 2 the main argument, and the conclusion restates the same view.",
      },
      {
        title: "Extending one idea",
        body: "Main idea: 'Free public transport would reduce traffic congestion.'",
        explanation:
          "Explain: price is one of the main reasons commuters choose a car for short journeys, so removing fares changes the calculation. Support: a worker who pays for parking and fuel anyway has little reason to switch unless the bus is clearly cheaper and frequent. Qualify: the effect depends on capacity; a free but overcrowded service will not attract drivers. Link back: 'For this reason I support the proposal only if it is accompanied by investment in more frequent services.' The idea is now extended, supported and tied to a position, and the qualification avoids over-generalising.",
      },
    ],
    guided: [
      {
        id: "w6d3-g1",
        title: "Guided practice: reading the prompt and judging development",
        instructions:
          "Questions 1-4 refer to this Task 2 prompt: 'In many countries, people are moving away from rural areas to cities. Why is this happening? Is it a positive or a negative development?' Questions 5-6 are general. Choose the best option.",
        questions: [
          {
            id: "w6d3-g1-q1",
            type: "multiple-choice",
            prompt: "What must an essay do in order to address this prompt fully?",
            options: [
              "Describe what life is like in cities.",
              "Explain the causes of the trend and evaluate whether it is positive or negative.",
              "Describe rural life and urban life in equal detail.",
              "Give the causes, the effects and the solutions.",
            ],
            answer: ["Explain the causes of the trend and evaluate whether it is positive or negative."],
            explanation:
              "The prompt asks two questions: 'Why is this happening?' (causes) and 'Is it a positive or a negative development?' (evaluation). Solutions are not requested, and description alone answers neither question.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-g1-q2",
            type: "multiple-choice",
            prompt: "Which thesis statement presents the clearest position?",
            options: [
              "This essay will discuss this topic in detail.",
              "There are many reasons for this, and it has both positive and negative sides.",
              "Urbanisation is a hot topic in this modern era.",
              "People are drawn to cities mainly by work and services, and although the trend strains urban housing, I regard it as broadly positive.",
            ],
            answer: ["People are drawn to cities mainly by work and services, and although the trend strains urban housing, I regard it as broadly positive."],
            explanation:
              "Only the last option answers both questions: it names the causes ('work and services') and gives an evaluation ('broadly positive') with a concession. 'Both positive and negative sides' avoids taking a position.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-g1-q3",
            type: "multiple-choice",
            prompt: "Which supporting sentence over-generalises?",
            options: [
              "In many rural districts, secure year-round employment is limited largely to agriculture.",
              "Everyone who lives in a village is poor and has no opportunities.",
              "Young adults in particular tend to leave, since universities are concentrated in cities.",
              "Rural wages are often lower than urban ones, although living costs are usually lower too.",
            ],
            answer: ["Everyone who lives in a village is poor and has no opportunities."],
            explanation: "'Everyone ... is poor and has no opportunities' is an absolute claim that is plainly untrue. The other sentences are hedged ('in many', 'tend to', 'often') and can therefore be supported.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-g1-q4",
            type: "multiple-choice",
            prompt: "Main idea: 'Cities offer better-paid and more regular work.' Which continuation extends and supports it best?",
            options: [
              "This is very important for people nowadays.",
              "Cities also have cinemas, parks and many restaurants.",
              "A factory or office job typically pays a fixed monthly salary, whereas income from a small farm depends on the harvest; a family that moves can therefore plan, borrow and pay school fees.",
              "Better-paid work is work that pays better, which is why people want it.",
            ],
            answer: [
              "A factory or office job typically pays a fixed monthly salary, whereas income from a small farm depends on the harvest; a family that moves can therefore plan, borrow and pay school fees.",
            ],
            explanation:
              "The third option explains the mechanism (regular salary versus uncertain harvest) and gives concrete consequences. The first is empty, the second starts a different idea, and the fourth merely repeats the claim.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-g1-q5",
            type: "multiple-choice",
            prompt: "An essay answering 'Discuss both views and give your own opinion' describes both views evenly but never says what the writer thinks. What is the consequence?",
            options: [
              "None; staying neutral is the safest approach.",
              "Only the Lexical Resource score is affected.",
              "One required part of the task is missing, which limits Task Response however good the language is.",
              "The essay will not be marked at all.",
            ],
            answer: ["One required part of the task is missing, which limits Task Response however good the language is."],
            explanation: "'Give your own opinion' is an explicit instruction. An essay that omits it has not addressed all parts of the prompt, and that is assessed under Task Response.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-g1-q6",
            type: "multiple-choice",
            prompt: "An introduction says 'I completely agree', the body argues both sides equally, and the conclusion says 'it depends'. Which requirement has not been met?",
            options: [
              "A wide range of vocabulary.",
              "A clear position maintained throughout the response.",
              "Accurate punctuation.",
              "The minimum length of 250 words.",
            ],
            answer: ["A clear position maintained throughout the response."],
            explanation: "The stated position changes from complete agreement to neutrality. The descriptors for the higher bands require a clear position that is developed, which means it must be consistent from start to finish.",
            tag: "writing.task-response",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d3-i1",
        title: "Independent practice: Task Response decisions and a full essay",
        instructions:
          "Questions 1-7: choose the best option. Question 8: write a complete Task 2 essay in 40 minutes, including 5 minutes of planning, then assess it against the guidance.",
        questions: [
          {
            id: "w6d3-i1-q1",
            type: "multiple-choice",
            prompt: "For a 'To what extent do you agree or disagree?' question, which statement is true?",
            options: [
              "You must either agree completely or disagree completely.",
              "You should keep your opinion hidden until the conclusion.",
              "Partial agreement is acceptable if the position is stated clearly and kept consistent.",
              "You must write one paragraph for and one paragraph against, whatever your view.",
            ],
            answer: ["Partial agreement is acceptable if the position is stated clearly and kept consistent."],
            explanation: "'To what extent' invites any degree of agreement. What is assessed is whether the position is clear and developed throughout, not which position you choose.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q2",
            type: "multiple-choice",
            prompt: "Prompt: 'Some people think museums should charge for admission; others believe entry should be free. Discuss both views and give your own opinion.' A candidate explains why entry should be free and states that she agrees. What is missing?",
            options: ["The case for charging admission", "A description of famous museums", "A solution to the problem", "The candidate's opinion"],
            answer: ["The case for charging admission"],
            explanation: "'Discuss both views' requires the argument for charging as well as the argument for free entry. The opinion is present; one of the two views is not.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q3",
            type: "multiple-choice",
            prompt: "Prompt: 'Governments should spend money on public transport rather than on building new roads. To what extent do you agree or disagree?' Which paragraph topic is LEAST relevant?",
            options: [
              "How new roads tend to generate additional traffic",
              "The cost per passenger of rail compared with road",
              "The history of the motor car since 1900",
              "Rural areas where roads remain the only practical option",
            ],
            answer: ["The history of the motor car since 1900"],
            explanation: "The prompt is about a spending choice ('public transport rather than ... new roads'). The history of the car does not help to answer whether that choice is right; the other three topics bear directly on it.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q4",
            type: "multiple-choice",
            prompt: "Main idea: 'Working from home can widen inequality.' Which sentence supports it most precisely?",
            options: [
              "Inequality is one of the biggest problems in the world today.",
              "Because the option is open mainly to office-based professionals, while lower-paid staff in shops, hospitals and factories must still commute, its benefits go largely to those who are already better off.",
              "Everyone hates commuting, so everyone wants to work from home.",
              "Working from home has many advantages and disadvantages.",
            ],
            answer: [
              "Because the option is open mainly to office-based professionals, while lower-paid staff in shops, hospitals and factories must still commute, its benefits go largely to those who are already better off.",
            ],
            explanation: "This sentence explains HOW inequality widens: who can use the option, who cannot, and where the benefit goes. The others are a general statement, an over-generalisation and a vague comment.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q5",
            type: "multiple-choice",
            prompt: "What is the minimum length of a Task 2 response, and how long are candidates advised to spend on it?",
            options: [
              "At least 150 words; about 20 minutes",
              "At least 250 words; about 40 minutes",
              "At least 250 words; about 20 minutes",
              "At least 350 words; about 40 minutes",
            ],
            answer: ["At least 250 words; about 40 minutes"],
            explanation: "Task 2 requires at least 250 words and carries twice the weight of Task 1, so about 40 of the 60 minutes are recommended for it. 150 words and 20 minutes apply to Task 1.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q6",
            type: "multiple-choice",
            prompt: "Which thesis best answers 'Do the advantages of this development outweigh the disadvantages?'",
            options: [
              "This essay will discuss the advantages and disadvantages of this development.",
              "There are some advantages and also some disadvantages.",
              "Although the development brings certain risks, I believe its advantages are considerably greater.",
              "Advantages and disadvantages are both important to consider nowadays.",
            ],
            answer: ["Although the development brings certain risks, I believe its advantages are considerably greater."],
            explanation: "'Outweigh' asks for a judgement about which side is greater. Only the third option makes that judgement; the others promise a list without a verdict.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q7",
            type: "multiple-choice",
            prompt: "According to the public band descriptors (paraphrased in this lesson), which description fits band 8 rather than band 7 for Task Response?",
            options: [
              "The main parts of the prompt are addressed and ideas are supported, though some may be over-generalised.",
              "The prompt is sufficiently addressed, with a well-developed position and ideas that are relevant, well extended and supported.",
              "The response is at least 300 words long and uses advanced vocabulary.",
              "The response contains no grammatical errors of any kind.",
            ],
            answer: ["The prompt is sufficiently addressed, with a well-developed position and ideas that are relevant, well extended and supported."],
            explanation:
              "Sufficiency, a well-developed position and well-extended, relevant ideas are the features described at band 8. The first option paraphrases band 7; length beyond the minimum, vocabulary and grammar are not Task Response features.",
            tag: "writing.task-response",
          },
          {
            id: "w6d3-i1-q8",
            type: "open-writing",
            prompt:
              "Write at least 250 words on this topic: In some cities, private cars have been banned from the central area. Do the advantages of this policy outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
            guidance: [
              "Task Response: your introduction says which side is greater; advantages AND disadvantages are both developed; the conclusion gives the same verdict as the introduction; no claim uses 'everyone' or 'always' without justification.",
              "Coherence and Cohesion: one central idea per paragraph with a topic sentence; the disadvantages paragraph is linked to your verdict rather than left as a separate list.",
              "Lexical Resource: topic collocations used accurately (for example 'air quality', 'limited mobility', 'pedestrianised areas'); no memorised openings.",
              "Grammatical Range and Accuracy: a mix of simple and complex sentences; check articles, agreement and the punctuation of 'however'.",
              "Highlight each main idea, then its explanation and its support in different colours. Any idea with only one colour is undeveloped. Remember that this is a self-check, not an examiner's score.",
            ],
            modelAnswer:
              "Several cities have closed their central districts to private cars, and others are considering the same step. Although such bans create real difficulties for some groups, I believe that, where good alternatives exist, the benefits clearly outweigh the drawbacks.\n\nThe main advantage is the improvement in public health. Vehicle exhaust is a major source of the fine particles that aggravate asthma and heart disease, and concentrations are highest in exactly the narrow, busy streets where most people walk. Removing cars from these streets lowers exposure for thousands of residents and workers at once. A second benefit is that the space released can be put to better use. A street that once carried a few hundred drivers an hour can accommodate far more people on foot, on bicycles or on a tram, and shops in pedestrianised areas often find that custom increases rather than falls, because visitors stay longer.\n\nThe policy does have costs. People with limited mobility, and tradespeople who must carry heavy tools, cannot simply switch to a bus, and a ban that ignores them is unjust. Businesses that depend on customers driving in from surrounding towns may also lose trade, at least initially. However, these problems are not arguments against restriction itself; they are arguments for designing it carefully. Permits for disabled drivers and delivery windows for commercial vehicles are already standard in cities that have made such schemes work, and park-and-ride services at the edge of the zone allow visitors from further away to reach the centre.\n\nIn conclusion, banning private cars from city centres imposes some inconvenience, particularly while people adjust, but it brings cleaner air and more usable public space to far greater numbers. Provided that exemptions and public transport are in place from the start, the advantages are, in my view, considerably greater than the disadvantages.",
            minWords: 250,
            tag: "writing.task-response",
          },
        ],
      },
    ],
    errorReview: [
      "Answering only one of two questions in a two-part prompt, or developing one far more than the other.",
      "Discussing both views but never giving your own opinion when the prompt asks for it.",
      "Listing advantages and disadvantages without saying which outweighs the other.",
      "Stating one position in the introduction and a different one in the conclusion.",
      "Writing about the general topic (cars, education, technology) instead of the specific question, ignoring limiting words.",
      "Supporting ideas with sweeping claims ('everyone', 'all', 'always') or invented statistics instead of explanation and typical examples.",
    ],
    completionCriteria: [
      "You scored at least 6 out of 7 on the objective items in the independent set.",
      "Your essay is at least 250 words, was written in 40 minutes, and gives the same verdict in the introduction and the conclusion.",
      "Every body paragraph in your essay contains a main idea, an explanation and specific support, which you have highlighted.",
    ],
    tags: ["writing.task-response", "writing.task2", "writing.position"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w6d4",
    week: 6,
    day: 4,
    title: "Cohesive paragraphs: referencing, substitution, topic sentences and logical progression",
    skill: "writing",
    minutes: 110,
    objective:
      "Build paragraphs in which a clear topic sentence is developed in a logical order and held together by reference, substitution and lexical links rather than by a linking word at the start of every sentence.",
    concept: [
      {
        type: "p",
        text: "For Coherence and Cohesion, the public descriptors at band 7 speak of logical organisation with clear progression and a range of cohesive devices, while allowing some under- or over-use; at band 8 the writer sequences ideas logically and manages all aspects of cohesion well. The practical difference is that at the higher level cohesion is mostly invisible. The reader is carried forward by the ideas themselves, not pushed by 'Firstly', 'Moreover' and 'Furthermore'.",
      },
      { type: "h", text: "Coherence first: topic sentence and progression" },
      {
        type: "list",
        items: [
          "A topic sentence states the single central idea of the paragraph and is specific enough to be argued: 'Cycling to work brings health benefits that extend beyond the individual', not 'Cycling has many advantages'.",
          "Everything that follows explains, supports or qualifies that idea. A sentence that does none of these belongs elsewhere.",
          "Order sentences so that each begins with something already known and ends with something new (given, then new). The new information of one sentence becomes the starting point of the next.",
        ],
      },
      { type: "h", text: "Cohesion without linking words" },
      {
        type: "table",
        headers: ["Device", "Forms", "Example"],
        rows: [
          ["Reference", "it, they, this, these, such + noun", "Many cities charge drivers to enter the centre. Such schemes..."],
          ["Summary noun", "this trend / approach / view / measure / problem", "House prices have doubled. This trend has excluded young buyers."],
          ["Former / latter", "the former, the latter", "Lectures and seminars differ: the latter allow more discussion."],
          ["Substitution", "one(s), do so, so, not", "Few governments have taxed sugar, although several plan to do so."],
          ["Ellipsis", "omitting repeated words", "Some candidates plan their essays; others do not [plan them]."],
          ["Lexical chain", "synonyms and related words", "bottles ... these containers ... plastic waste"],
        ],
      },
      {
        type: "p",
        text: "'This' or 'these' plus a summary noun is the most useful single device for a high band. The noun you choose (trend, policy, assumption, shortage) also interprets the previous sentence for the reader, so it adds meaning as well as linkage.",
      },
      { type: "h", text: "Linking words: fewer and more exact" },
      {
        type: "list",
        items: [
          "Use a connector only when the logical relation would otherwise be unclear, and choose the one that names the relation precisely: contrast (however, whereas), result (as a result, consequently), addition (also), example (for instance).",
          "Vary the position: 'Town centres, however, have suffered' is often smoother than a sentence-initial 'However'.",
          "Avoid mechanical lists (Firstly... Secondly... Thirdly... Last but not least) inside a paragraph.",
          "Check every pronoun: if 'they' or 'it' could refer to two different nouns, repeat the noun.",
        ],
      },
      {
        type: "tip",
        text: "Test your paragraph by deleting every linking adverb. If it still reads logically, your cohesion is carried by reference and ordering, and you can restore only the one or two connectors that genuinely help.",
      },
      {
        type: "example",
        text: "Mechanical: 'Firstly, rents are high. Moreover, salaries are low. Therefore, young people stay at home.' Cohesive: 'Rents in large cities have risen far faster than starting salaries. This gap leaves many young adults with no realistic alternative to the family home.' 'This gap' refers back, interprets and moves the argument on.",
      },
    ],
    workedExamples: [
      {
        title: "Replacing linkers with reference",
        body: "Original: 'Firstly, many people work from home. Moreover, people who work from home save time. Furthermore, the time can be spent with family. In addition, working from home reduces pollution.'",
        explanation:
          "Revision: 'A growing number of employees now work from home for part of the week. Those who do so save the hours once lost to commuting, and this time can be given to family life instead. The same shift reduces pollution, since fewer cars are on the road at peak times.' Devices: 'Those who do so' (reference + substitution), 'this time' (this + noun), 'The same shift' (summary noun). All four listing adverbs have gone, and one reason marker ('since') does real work.",
      },
      {
        title: "Given-new ordering",
        body: "Sentences to order:\n(a) These particles are small enough to enter the bloodstream.\n(b) Diesel engines emit large quantities of fine particles.\n(c) Once there, they contribute to heart disease.",
        explanation:
          "Order: b, a, c. Sentence (b) introduces 'fine particles' as new information. Sentence (a) starts from them ('These particles') and adds 'the bloodstream'. Sentence (c) starts from that ('Once there') and adds the consequence. Each sentence opens with what the reader already knows, so no linking adverb is needed.",
      },
      {
        title: "Curing an ambiguous pronoun",
        body: "Original: 'Teachers often disagree with inspectors because they do not understand the realities of the classroom.'",
        explanation:
          "'They' could be the teachers or the inspectors, and the two readings have opposite meanings. Repeat the noun or restructure: 'Teachers often disagree with inspectors, who in their view do not understand the realities of the classroom.' When two plural nouns precede a pronoun, check that only one of them can be its antecedent.",
      },
    ],
    guided: [
      {
        id: "w6d4-g1",
        title: "Guided practice: linking sentences",
        instructions: "Choose the option that makes the text most cohesive and accurate.",
        questions: [
          {
            id: "w6d4-g1-q1",
            type: "multiple-choice",
            prompt: "Many cities have introduced a congestion charge. ______ measure has cut traffic in some centres by up to a fifth.",
            options: ["These", "This", "It", "Those"],
            answer: ["This"],
            explanation: "'This' + singular summary noun ('measure') refers back to 'a congestion charge'. 'These' and 'Those' are plural, and 'It measure' is not possible.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-g1-q2",
            type: "multiple-choice",
            prompt: "House prices have doubled in ten years. This ______ has shut many young buyers out of the market.",
            options: ["proposal", "debate", "trend", "solution"],
            answer: ["trend"],
            explanation: "A change over a period ('have doubled in ten years') is a 'trend'. Nothing has been proposed, debated or solved in the first sentence, so the other summary nouns misinterpret it.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-g1-q3",
            type: "multiple-choice",
            prompt: "Governments could tax sugary drinks more heavily, but few have ______.",
            options: ["done", "made it", "so done", "done so"],
            answer: ["done so"],
            explanation: "'Do so' substitutes for the whole verb phrase 'tax sugary drinks more heavily'. 'Few have done' is incomplete, and 'made it' changes the meaning.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-g1-q4",
            type: "multiple-choice",
            prompt: "Choose the best topic sentence for this paragraph: '______ Commuters who cycle arrive more alert, take fewer sick days and are less likely to develop heart disease. Their employers benefit from lower absence, and health services from reduced demand.'",
            options: [
              "Cycling is a popular sport in many countries.",
              "There are many advantages and disadvantages of cycling.",
              "Heart disease is a serious problem.",
              "Cycling to work brings health benefits that extend beyond the individual.",
            ],
            answer: ["Cycling to work brings health benefits that extend beyond the individual."],
            explanation:
              "The paragraph covers the cyclist's health and then the gains for 'employers' and 'health services', which is exactly 'benefits that extend beyond the individual'. The other options are off the point (sport), too broad (advantages and disadvantages) or too narrow (heart disease).",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-g1-q5",
            type: "multiple-choice",
            prompt: "Online shopping is undeniably convenient. ______, it has contributed to the decline of many town centres.",
            options: ["Therefore", "However", "Moreover", "For example"],
            answer: ["However"],
            explanation: "The second sentence gives a negative effect after a positive one: a contrast, signalled by 'However'. 'Therefore' would claim that convenience logically causes the decline as a conclusion, 'Moreover' adds a similar point, and 'For example' introduces an instance.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-g1-q6",
            type: "multiple-choice",
            prompt: "First sentence: 'Remote regions often lack reliable internet access.' Which sentence follows most smoothly?",
            options: [
              "Students exist in rural areas too.",
              "Therefore, moreover, online courses are difficult.",
              "This gap makes it difficult for rural students to follow online courses.",
              "Online courses are followed by students, and difficulty is created.",
            ],
            answer: ["This gap makes it difficult for rural students to follow online courses."],
            explanation: "'This gap' picks up the given information (the lack of access) and the sentence ends with the new information (the effect on students). The other options either ignore the first sentence or connect to it mechanically.",
            tag: "writing.cohesion",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d4-i1",
        title: "Independent practice: cohesion and progression",
        instructions:
          "Questions 1-8: choose the best option. Question 9 is a writing task: allow about 15 minutes, then apply the delete-the-linkers test from the lesson.",
        questions: [
          {
            id: "w6d4-i1-q1",
            type: "multiple-choice",
            prompt: "Some students prefer lectures; others prefer seminars. ______ allow far more discussion.",
            options: ["The former", "The latter", "These ones", "Both of which"],
            answer: ["The latter"],
            explanation: "'The latter' refers to the second of two things just mentioned: seminars, which are the ones that allow discussion. 'The former' would mean lectures.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q2",
            type: "multiple-choice",
            prompt: "Which version shows the best control of cohesion?",
            options: [
              "Firstly, cars pollute. Moreover, cars are noisy. Furthermore, cars are dangerous. In addition, cars are expensive.",
              "Cars pollute. Cars are noisy. Cars are dangerous.",
              "Cars pollute, however they are noisy, therefore they are dangerous.",
              "Cars pollute the air and fill streets with noise. They are also a leading cause of accidental death, which is why many cities now restrict them.",
            ],
            answer: ["Cars pollute the air and fill streets with noise. They are also a leading cause of accidental death, which is why many cities now restrict them."],
            explanation:
              "The last option uses pronoun reference ('They', 'them'), one well-chosen 'also' and a relative clause to show the result. The first over-uses listing adverbs, the second has no links at all, and the third uses connectors that do not match the logic (and creates comma splices).",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q3",
            type: "multiple-choice",
            prompt: "In which sentence is the pronoun reference unclear?",
            options: [
              "The managers, who refused to compromise, met the workers' representatives.",
              "When the managers met the workers' representatives, they refused to compromise.",
              "The workers' representatives refused to compromise when the managers met them.",
              "The managers met the workers' representatives but refused to compromise.",
            ],
            answer: ["When the managers met the workers' representatives, they refused to compromise."],
            explanation: "In the second sentence 'they' could refer to 'the managers' or to 'the workers' representatives'. In the other sentences the structure makes it clear who refused.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q4",
            type: "multiple-choice",
            prompt: "Small firms can usually adapt more quickly than large ______.",
            options: ["one", "them", "ones", "those"],
            answer: ["ones"],
            explanation: "'Ones' substitutes for the plural countable noun 'firms' after an adjective: 'large ones'. 'One' is singular; 'them' and 'those' cannot follow an adjective in this way.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q5",
            type: "multiple-choice",
            prompt: "Raising fuel duty and charging for road use both increase the cost of driving. ______ policies are rarely popular with voters, however necessary they may be.",
            options: ["So", "That", "These kind of", "Such"],
            answer: ["Such"],
            explanation: "'Such + plural noun' means 'policies of this kind' and refers back to both examples. 'That' is singular, 'These kind of' is ungrammatical, and 'So' cannot precede a noun.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q6",
            type: "multiple-choice",
            prompt:
              "Put these sentences in the most logical order. (1) As a result, many graduates begin their careers with substantial debts. (2) University tuition fees have risen steeply over the past two decades. (3) These debts, in turn, delay major decisions such as buying a home. (4) Student loans have expanded to cover the higher fees.",
            options: ["2, 1, 4, 3", "2, 4, 1, 3", "4, 2, 3, 1", "1, 2, 4, 3"],
            answer: ["2, 4, 1, 3"],
            explanation:
              "Fees rise (2); loans expand 'to cover the higher fees' (4); 'As a result' of borrowing, graduates have 'debts' (1); 'These debts' then delay decisions (3). Each sentence starts from information given in the one before.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q7",
            type: "multiple-choice",
            prompt: "Which topic sentence best introduces a paragraph with these supporting points: zoos fund breeding programmes for endangered species; some animals are returned to the wild; ticket income pays for habitat research?",
            options: [
              "Zoos are visited by millions of families every year.",
              "Modern zoos play a significant role in conservation.",
              "Some people like zoos and some people do not.",
              "Endangered species include tigers and rhinoceroses.",
            ],
            answer: ["Modern zoos play a significant role in conservation."],
            explanation: "Breeding programmes, reintroduction and habitat research are all forms of conservation work, so this sentence states the central idea that the three points support.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q8",
            type: "multiple-choice",
            prompt: "Plastic bottles take centuries to decompose. A deposit scheme would ensure that most of these ______ are returned and recycled.",
            options: ["things", "containers", "plastics bottle", "them"],
            answer: ["containers"],
            explanation: "'Containers' is a more general noun that continues the lexical chain from 'bottles' without repeating it. 'Things' is too vague for academic writing, and the other options are ungrammatical after 'these'.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d4-i1-q9",
            type: "open-writing",
            prompt:
              "Write one paragraph (about 130 words) explaining why many young adults in their twenties continue to live with their parents. Begin with a clear topic sentence. Use at least one 'this/these + summary noun', one substitution (do so, one, ones) and no more than two linking adverbs.",
            guidance: [
              "Task Response: two developed reasons, each explained rather than merely named.",
              "Coherence and Cohesion: underline every reference word and draw an arrow to what it refers to; each arrow should have exactly one possible target. Delete your linking adverbs and check that the logic still holds.",
              "Lexical Resource: a lexical chain for the topic (for example 'family home', 'rents', 'deposit', 'independence') instead of repeating 'live with their parents'.",
              "Grammatical Range and Accuracy: vary sentence openings so that not every sentence starts with the subject; check agreement after 'this' and 'these'.",
              "Compare with the model for technique, not for content; self-assessment is only approximate.",
            ],
            modelAnswer:
              "In many countries, a growing proportion of adults in their twenties still live in the family home, and the main reason for this trend is financial. Rents in large cities have risen far faster than starting salaries, so a graduate who moves out may spend more than half of his or her income on a single room. Those who stay with their parents, by contrast, can save for a deposit, and many do so for several years. A second factor is the changing nature of work. Secure, permanent posts are harder to find than they once were, and short-term contracts make such commitments as a mortgage or a long lease risky. Neither of these pressures reflects a lack of ambition; both are rational responses to an economy in which independence has become expensive.",
            minWords: 120,
            tag: "writing.cohesion",
          },
        ],
      },
    ],
    errorReview: [
      "Beginning almost every sentence with a linking adverb (Firstly, Moreover, Furthermore, In addition).",
      "Using a connector that does not match the logic, such as 'Therefore' where there is a contrast.",
      "Pronouns with two possible antecedents ('they', 'it', 'this' with no noun).",
      "'This' followed by a plural noun, or 'these' by a singular one.",
      "Topic sentences that are too broad ('There are many advantages') or that state a detail rather than the central idea.",
      "Repeating the same noun in every sentence instead of using reference, substitution or a related word.",
    ],
    completionCriteria: [
      "You scored at least 7 out of 8 on the objective items in the independent set.",
      "Your paragraph still reads logically with its linking adverbs deleted, and every reference word has one clear antecedent.",
      "You revised one paragraph from an earlier essay, replacing at least three linking adverbs with reference or summary nouns.",
    ],
    tags: ["writing.cohesion", "writing.paragraphing", "writing.referencing"],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w6d5",
    week: 6,
    day: 5,
    title: "Detailed speaking responses: developing Part 3 answers",
    skill: "speaking",
    minutes: 100,
    objective:
      "Develop Part 3 answers to 30-45 seconds by moving from a direct answer through reasons and examples to concession and speculation, using natural hedging language.",
    concept: [
      {
        type: "p",
        text: "Part 3 of the Speaking test lasts four to five minutes. The examiner asks more abstract questions linked to your Part 2 topic and treats the exchange as a discussion: you may be asked to justify, compare, evaluate or predict, and the examiner may follow up or challenge what you say. Speaking is assessed on four equally weighted criteria: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation.",
      },
      {
        type: "p",
        text: "In the public descriptors, band 7 describes a speaker who can speak at length without noticeable effort or loss of coherence, while band 8 describes one who develops topics coherently and appropriately and whose hesitation is usually about content rather than language. For a target of 7.5, the practical aim is simple: no answer in Part 3 should end after one sentence, and none should wander.",
      },
      { type: "h", text: "A frame for developed answers" },
      {
        type: "table",
        headers: ["Move", "Purpose", "Useful language"],
        rows: [
          ["Direct answer", "Commit to a view at once", "On the whole, I'd say...; I think it depends largely on...; To a large extent, yes"],
          ["Reason", "Say why", "The main reason is that...; That's largely because...; One factor is..."],
          ["Example", "Make it concrete", "Take ... for instance; In my country, for example,...; You can see this in..."],
          ["Concession", "Show you see the other side", "Having said that,...; Admittedly,...; That's not to say that..."],
          ["Speculation", "Extend to the future or a hypothetical case", "I'd imagine...; It may well be that...; If that continues, we might see..."],
        ],
      },
      {
        type: "p",
        text: "Not every answer needs all five moves. Three or four, delivered in 30 to 45 seconds, is a fully developed Part 3 response. Vary the order: sometimes begin with the concession ('It's true that..., but') so that your answers do not all sound the same.",
      },
      { type: "h", text: "Speculating and hedging" },
      {
        type: "list",
        items: [
          "Modals of possibility: might, could, may well, is likely to, is bound to.",
          "Adverbs: presumably, conceivably, in all probability, to some extent.",
          "Hypothetical conditionals: 'If governments were to ban..., people would probably...'.",
          "Generalising safely: by and large, tend to, in most cases, as a rule.",
        ],
      },
      { type: "h", text: "When you have little to say" },
      {
        type: "list",
        items: [
          "Think aloud honestly: 'That's not something I've thought about before, but I suppose...'. Content-related hesitation of this kind is natural.",
          "Reason from a parallel case you do know: 'I'm not sure about museums, but with libraries...'.",
          "Check the question if necessary: 'Sorry, do you mean in schools or in general?' In Part 3 the examiner can rephrase a question.",
          "Never recite a memorised answer. It rarely fits the question exactly, and the change in rhythm and vocabulary is easy to hear.",
        ],
      },
      {
        type: "tip",
        text: "Part 3 is about people and society in general, not only about you. Use your own experience as an example that supports a general point ('Most families I know...'), not as the whole answer.",
      },
      {
        type: "example",
        text: "Question: 'Do people read less than they used to?' Short: 'Yes, because of phones.' Developed: 'In terms of books, probably yes. A lot of the time people once spent reading now goes on scrolling through short posts. Having said that, we're arguably reading more words than ever; it's just that they come in smaller pieces. So I'd say the amount hasn't fallen, but sustained reading has.'",
      },
    ],
    workedExamples: [
      {
        title: "From a one-line answer to a developed one",
        body: "Question: 'Why do many young people want to live in big cities?'\n\nFirst attempt: 'Because there are more jobs and it's more exciting.'",
        explanation:
          "Developed version: 'I think the main attraction is opportunity. [direct answer] Most graduate jobs are concentrated in a few large cities, so if you want a career in, say, finance or the media, you more or less have to move. [reason + example] There's also the social side: at that age people want to meet others and try new things. [second reason] Admittedly, the cost of living can be a shock, and I know people who moved back after a couple of years. [concession] But I'd imagine that as long as the jobs stay in cities, young people will keep heading there. [speculation]' Five moves, about forty seconds, and each sentence grows out of the one before.",
      },
      {
        title: "Handling an unfamiliar question",
        body: "Question: 'How do you think museums will change in the future?'\n\nCandidate's first reaction: 'I don't know. I don't go to museums.'",
        explanation:
          "Better: 'To be honest, I'm not a regular museum-goer, so I'm guessing here, but I'd imagine they'll become much more interactive. Children nowadays are used to screens, so presumably museums will let visitors handle digital versions of objects rather than just look at them behind glass. It's also conceivable that more collections will go online, which would help people who live far from big cities. Whether that's as good as seeing the real thing, I'm not sure.' The candidate admits limited knowledge briefly, then speculates using 'I'd imagine', 'presumably' and 'it's conceivable', and ends with an evaluation.",
      },
    ],
    guided: [
      {
        id: "w6d5-g1",
        title: "Guided practice: recognising and producing developed answers",
        instructions:
          "Questions 1-4: choose the best option. Questions 5-6: record yourself answering, then listen back and check your answer against the guidance before reading the model.",
        questions: [
          {
            id: "w6d5-g1-q1",
            type: "multiple-choice",
            prompt: "How long does Part 3 of the Speaking test last?",
            options: ["1-2 minutes", "3-4 minutes", "4-5 minutes", "11-14 minutes"],
            answer: ["4-5 minutes"],
            explanation: "Part 3, the two-way discussion, lasts four to five minutes. 'One to two minutes' is the Part 2 long turn, and 11-14 minutes is the length of the whole Speaking test.",
            tag: "speaking.part3",
          },
          {
            id: "w6d5-g1-q2",
            type: "multiple-choice",
            prompt: "Question: 'Should schools teach children how to manage money?' Which answer is best developed?",
            options: [
              "Yes, I think so. It's very important.",
              "Definitely. Most people leave school able to solve equations but not to read a loan agreement, and that causes real problems later. Having said that, I wouldn't make it a separate subject; it could be built into maths lessons.",
              "My brother is very bad with money. He spends everything. Last year he bought a new phone.",
              "Money is a hot topic in this modern era, and it is a double-edged sword.",
            ],
            answer: [
              "Definitely. Most people leave school able to solve equations but not to read a loan agreement, and that causes real problems later. Having said that, I wouldn't make it a separate subject; it could be built into maths lessons.",
            ],
            explanation:
              "The second option gives a direct answer, a reason with a concrete contrast, and a concession with an alternative ('Having said that'). The first stops after an opinion, the third is a personal story that never answers the question, and the fourth is a memorised formula.",
            tag: "speaking.part3",
          },
          {
            id: "w6d5-g1-q3",
            type: "multiple-choice",
            prompt: "Which sentence shows speculation about the future?",
            options: [
              "In my country, most people drive to work.",
              "The main reason is that fuel is cheap.",
              "Having said that, the buses are quite reliable.",
              "I'd imagine that within a decade or so most new cars will be electric.",
            ],
            answer: ["I'd imagine that within a decade or so most new cars will be electric."],
            explanation: "'I'd imagine' plus a future time reference ('within a decade or so') marks a prediction. The other sentences state a present fact, a reason and a concession.",
            tag: "speaking.part3",
          },
          {
            id: "w6d5-g1-q4",
            type: "multiple-choice",
            prompt: "Which phrase introduces a concession?",
            options: ["Take my own city, for instance.", "Admittedly, it isn't cheap.", "That's largely because of the climate.", "On the whole, I'd say yes."],
            answer: ["Admittedly, it isn't cheap."],
            explanation: "'Admittedly' accepts a point against your own view before you continue. The other phrases introduce an example, a reason and a direct answer.",
            tag: "speaking.part3",
          },
          {
            id: "w6d5-g1-q5",
            type: "open-speaking",
            prompt: "Why do some people prefer to shop in small local shops rather than in large supermarkets?",
            guidance: [
              "Fluency and Coherence: speak for 35-45 seconds without long silent pauses; include at least three moves (answer, reason, example or concession).",
              "Lexical Resource: use topic vocabulary precisely (for example 'personal contact', 'support the neighbourhood') rather than 'good' and 'nice'.",
              "Grammatical Range and Accuracy: include at least one complex sentence (because, which, although) and keep verb forms consistent.",
              "Pronunciation: stress the key content words and let your voice fall at the end of each completed idea.",
              "Listen to your recording once for content and once for language. This is self-review, not an examiner's rating.",
            ],
            modelAnswer:
              "I think there are a couple of reasons. The main one is probably the personal contact: in a small shop the owner often knows you, remembers what you usually buy and might even put something aside for you, and that's something a supermarket simply can't offer. Another factor is that people like to feel they're supporting their own neighbourhood. Having said that, I don't think it's the majority who shop this way, because supermarkets are almost always cheaper and you can get everything in one trip. So I'd say local shops tend to appeal to people who have a bit more time and money, and who value the relationship as much as the product.",
            seconds: 45,
            tag: "speaking.part3",
          },
          {
            id: "w6d5-g1-q6",
            type: "open-speaking",
            prompt: "Do you think cities will be better places to live in the future?",
            guidance: [
              "Fluency and Coherence: give a clear overall view, then develop it; signal the turn to the other side ('On the other hand', 'a lot depends on').",
              "Lexical Resource: use at least three different speculation expressions (could well, I'd imagine, might end up).",
              "Grammatical Range and Accuracy: include a conditional sentence about the future ('If prices carry on rising, ...').",
              "Pronunciation: use contrastive stress when you compare two possibilities ('better in ENVIRONMENTAL terms, but for ordinary FAMILIES...').",
            ],
            modelAnswer:
              "It's hard to say for certain, but on balance I'm fairly optimistic. If the current trend towards restricting cars continues, city centres could well become quieter and cleaner than they are today, with far more space given over to walking and cycling. I'd also imagine that technology will make public services more efficient. On the other hand, a lot depends on housing. If prices carry on rising at the present rate, cities might end up being pleasant places that only the wealthy can afford, which would hardly count as an improvement. So my guess is that they'll be better in environmental terms, but whether they'll be better for ordinary families is much less certain.",
            seconds: 45,
            tag: "speaking.part3",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d5-i1",
        title: "Independent practice: a full Part 3 discussion",
        instructions:
          "Questions 1-2: choose the best option. Questions 3-6: treat these as one continuous Part 3. Record all four answers in a single take without stopping, giving yourself no more than three seconds of thinking time before each. Then listen back with the guidance.",
        questions: [
          {
            id: "w6d5-i1-q1",
            type: "multiple-choice",
            prompt: "In Part 3 you are asked about a topic you know little about. What is the best strategy?",
            options: [
              "Say 'I don't know' and wait for the next question.",
              "Recite a memorised answer on a similar topic.",
              "Acknowledge it briefly, then reason aloud from a related experience or a general principle.",
              "Change the subject to something you prepared.",
            ],
            answer: ["Acknowledge it briefly, then reason aloud from a related experience or a general principle."],
            explanation:
              "The test assesses your ability to discuss, not your knowledge. Thinking aloud ('I suppose...', 'presumably...') produces assessable language; silence, memorised speech and changing the subject do not answer the question.",
            tag: "speaking.part3",
          },
          {
            id: "w6d5-i1-q2",
            type: "multiple-choice",
            prompt: "You did not understand a Part 3 question. Which response is most appropriate?",
            options: [
              "Answer a different question and hope it is close enough.",
              "Stay silent until the examiner repeats it.",
              "Say 'What?'",
              "Say 'Sorry, could you put that another way?'",
            ],
            answer: ["Say 'Sorry, could you put that another way?'"],
            explanation: "Asking for clarification politely is natural communication, and in Part 3 the examiner is able to rephrase. Guessing risks an irrelevant answer; 'What?' is abrupt.",
            tag: "speaking.part3",
          },
          {
            id: "w6d5-i1-q3",
            type: "open-speaking",
            prompt: "Some people say that children today have too little free time. To what extent do you agree?",
            guidance: [
              "Fluency and Coherence: state the extent of your agreement in the first sentence, and limit it if necessary ('at least as far as ... are concerned').",
              "Lexical Resource: use precise phrases such as 'extra tuition', 'organised activities', 'unstructured play'.",
              "Grammatical Range and Accuracy: include one concession with 'Admittedly' or 'although' and one speculative modal.",
              "Pronunciation: keep a steady pace; do not speed up when you are confident and slow down sharply when you are searching for a word.",
            ],
            modelAnswer:
              "To a large extent, I do agree, at least as far as children in big cities are concerned. Many of them go straight from school to extra tuition or organised activities, so there's very little time left that they control themselves. I think that matters, because unstructured play is where children learn to entertain themselves and sort out disagreements without an adult stepping in. Admittedly, parents usually arrange these activities with good intentions, and some children genuinely enjoy them. But if every hour is planned, I suspect children may grow up less independent and less creative than they might otherwise have been.",
            seconds: 45,
            tag: "speaking.part3",
          },
          {
            id: "w6d5-i1-q4",
            type: "open-speaking",
            prompt: "How might the way people work change over the next twenty years?",
            guidance: [
              "Fluency and Coherence: organise the answer around two changes and finish with a consequence.",
              "Lexical Resource: use speculation language throughout (I'd expect, presumably, may well, could become, might see).",
              "Grammatical Range and Accuracy: use future forms accurately ('will presumably be done', 'are likely to involve').",
              "Pronunciation: pronounce weak forms naturally in phrases such as 'are likely to' and 'could become'.",
            ],
            modelAnswer:
              "I'd expect the biggest change to come from automation. Routine tasks, like processing forms or basic bookkeeping, will presumably be done by software, so the jobs that remain are likely to involve more judgement and more contact with people. I also think the idea of a fixed workplace may well fade. Plenty of people already split their week between home and the office, and that could become the norm for most desk-based jobs. Of course, none of this applies equally to everyone; a nurse or a plumber can't work remotely. So we might see a widening gap between people whose work is flexible and people whose work isn't.",
            seconds: 45,
            tag: "speaking.part3",
          },
          {
            id: "w6d5-i1-q5",
            type: "open-speaking",
            prompt: "Is it more important for a country to preserve its old buildings or to construct new ones?",
            guidance: [
              "Fluency and Coherence: you may reject the either/or, but still say which way you lean and why.",
              "Lexical Resource: use evaluative vocabulary accurately ('historical value', 'character', 'demolished', 'converting').",
              "Grammatical Range and Accuracy: include a contrast with 'whereas' and a hypothetical ('if I had to choose, I'd...').",
              "Pronunciation: use intonation to mark the turn at 'That said'.",
            ],
            modelAnswer:
              "I don't think it has to be one or the other, but if I had to choose, I'd lean towards preservation, at least for buildings of real historical value. Once an old building has been demolished it can't be brought back, whereas a new one can always be built somewhere else. Old districts also give a city its character; that's what visitors come to see, after all. That said, I wouldn't want a city to become a museum. People need modern housing and offices, and not every old building deserves protection. So the sensible approach, I think, is to protect the best and adapt the rest, converting old warehouses into flats, for example.",
            seconds: 45,
            tag: "speaking.part3",
          },
          {
            id: "w6d5-i1-q6",
            type: "open-speaking",
            prompt: "Why do you think some people distrust scientific experts?",
            guidance: [
              "Fluency and Coherence: give two or three distinct reasons, each introduced clearly ('one reason', 'another reason might be').",
              "Lexical Resource: paraphrase rather than repeat 'distrust' (for example 'lose confidence in', 'be sceptical of').",
              "Grammatical Range and Accuracy: attempt one longer sentence with a concessive clause ('even though...') and check that you finish it grammatically.",
              "Pronunciation: check word stress in 'scientific', 'evidence', 'uncertainty' and 'specialist'.",
            ],
            modelAnswer:
              "That's an interesting question. I suppose one reason is that scientific advice sometimes changes, for instance on what we should eat, and to a non-specialist that can look as though the experts don't know what they're talking about, even though revising your view in the light of new evidence is exactly how science is meant to work. Another reason might be that experts often communicate in rather technical language, which can come across as distant or even arrogant. And social media probably makes things worse, because a confident amateur can reach as many people as a careful researcher. If scientists explained their uncertainty more openly, I think trust might actually increase rather than fall.",
            seconds: 50,
            tag: "speaking.part3",
          },
        ],
      },
    ],
    errorReview: [
      "Stopping after a one-sentence opinion and waiting for the examiner to ask 'Why?'.",
      "Answering only about yourself when the question asks about people or society in general.",
      "Stating predictions as certainties ('Everyone will work at home') instead of hedging with 'might', 'may well' or 'presumably'.",
      "Using a memorised answer or phrase list that does not fit the question.",
      "Giving a list of unconnected points without developing any of them.",
      "Long silent pauses while planning, where a brief thinking phrase would keep the answer moving.",
    ],
    completionCriteria: [
      "You recorded all six speaking answers, each lasting at least 30 seconds.",
      "On listening back, each answer contains at least three of the five moves and at least one hedging or speculation expression.",
      "You re-recorded your weakest answer and can name two specific improvements in the second version.",
    ],
    tags: ["speaking.part3", "speaking.fluency", "speaking.speculation"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w6d6",
    week: 6,
    day: 6,
    title: "Recurring grammar correction: an error-hunt workshop",
    skill: "grammar",
    minutes: 100,
    objective:
      "Find and correct the five most frequent high-level slips (articles, subject-verb agreement, tense consistency, prepositions and the punctuation of complex sentences) in your own writing using a targeted proofreading routine.",
    concept: [
      {
        type: "p",
        text: "At your level, grammar marks are rarely lost through ignorance. They are lost through a small number of slips that recur in every essay, each of which you could correct instantly if someone pointed to it. Because the higher bands for Grammatical Range and Accuracy depend on the proportion of error-free sentences, removing these slips is one of the most reliable ways to move from 6.5 towards 7.5. Today's method is to hunt one error type at a time.",
      },
      { type: "h", text: "The five recurring slips" },
      {
        type: "table",
        headers: ["Area", "Typical slip", "Rule to apply"],
        rows: [
          ["Articles", "'The education is important'; 'protect environment'; 'in late 1990s'", "No article for uncountable or plural nouns used in general; 'the' when the noun is unique or specified (the environment, the 1990s, the education of girls)"],
          ["Agreement", "'The number of cars have risen'; 'One of the reasons are...'", "Find the head noun and ignore what lies between it and the verb: the NUMBER ... has; ONE of the reasons ... is"],
          ["Tense consistency", "'In 2010 sales rose and then fall'; 'Since 2015 deaths fell'", "Finished past time takes the past simple throughout; 'since + point in time' takes the present perfect; 'by + past time' takes the past perfect"],
          ["Prepositions", "'increase of the number'; 'depend of'; 'alternative for cars'", "Learn noun and verb patterns as units: an increase IN (amount: an increase OF 5%), depend ON, an alternative TO, effect ON, reason FOR"],
          ["Punctuation", "'Cities grow, however services lag'; 'Although it was costly. It worked.'", "Two main clauses need a full stop, a semicolon or a conjunction; a subordinate clause cannot stand alone"],
        ],
      },
      { type: "h", text: "Punctuating complex sentences" },
      {
        type: "list",
        items: [
          "Subordinate clause first: comma before the main clause. 'Although the policy was unpopular, it reduced congestion.'",
          "'However', 'therefore', 'nevertheless' are adverbs, not conjunctions. Between two main clauses use a semicolon or a full stop before them and a comma after: 'Cities are growing; however, services have not kept pace.'",
          "Non-defining relative clauses (extra information) take commas on both sides: 'My home town, which lies on the coast, attracts many tourists.'",
          "Defining relative clauses (identifying which one) take no commas: 'Students who work part-time often sleep less.'",
          "Never join 'although' and 'but' in the same sentence.",
        ],
      },
      { type: "h", text: "The proofreading routine" },
      {
        type: "list",
        items: [
          "Pass 1, verbs: put a finger on every verb, find its subject and check agreement and tense.",
          "Pass 2, nouns: for every singular countable noun, check that it has a determiner (a, the, this, its); for every general plural or uncountable noun, check that 'the' is justified.",
          "Pass 3, joins: wherever two clauses meet, check the punctuation and the connector.",
          "In the test you have time for one fast pass of two to three minutes, so train the three passes separately now until they merge into one.",
        ],
      },
      {
        type: "tip",
        text: "Keep a personal error tally. After each essay, record how many slips of each type you found. Most writers discover that two types account for the majority of their errors, and those are the two to hunt first.",
      },
      {
        type: "example",
        text: "With errors: 'The number of people who owns a car have increased, however the public transport is still essential.' Corrected: 'The number of people who own a car has increased; however, public transport is still essential.' Four slips in one sentence: two of agreement, one of punctuation, one article.",
      },
    ],
    workedExamples: [
      {
        title: "Articles with general and specified nouns",
        body: "Original: 'The governments should invest in the technology to protect environment, because the pollution of rivers is increasing in the most countries.'",
        explanation:
          "Corrected: 'Governments should invest in technology to protect the environment, because the pollution of rivers is increasing in most countries.' 'Governments' and 'technology' are general (no article). 'The environment' is treated as unique (always 'the'). 'The pollution of rivers' is correct because 'of rivers' specifies which pollution. 'Most countries' is general; 'the most' is only for superlatives.",
      },
      {
        title: "Repairing a comma splice three ways",
        body: "Original: 'Tuition fees have risen sharply, many students now work part-time.'",
        explanation:
          "Two main clauses are joined by a comma alone. Repairs: (1) full stop: 'Tuition fees have risen sharply. Many students now work part-time.' (2) semicolon plus adverb: 'Tuition fees have risen sharply; as a result, many students now work part-time.' (3) subordination: 'Because tuition fees have risen sharply, many students now work part-time.' The third shows the logical relation most clearly and adds a complex structure.",
      },
      {
        title: "Tense consistency in a Task 1 description",
        body: "Original: 'In 2000, the figure stands at 20%. It rose steadily and by 2010 it reached 45%, and since then it remained stable.'",
        explanation:
          "Corrected: 'In 2000, the figure stood at 20%. It rose steadily and by 2010 it had reached 45%, and since then it has remained stable.' 'In 2000' is finished time: past simple ('stood'). 'By 2010' looks back from a past point: past perfect ('had reached'). 'Since then' connects the past to the present: present perfect ('has remained').",
      },
    ],
    guided: [
      {
        id: "w6d6-g1",
        title: "Guided practice: one error type at a time",
        instructions: "Choose the correct option, or type the answer where no options are given. Each item targets one of the five recurring slips.",
        questions: [
          {
            id: "w6d6-g1-q1",
            type: "multiple-choice",
            prompt: "Which sentence uses articles correctly?",
            options: [
              "The education is key to reducing the poverty in developing world.",
              "Education is the key to reducing poverty in the developing world.",
              "Education is key to reducing the poverty in developing world.",
              "An education is the key to reducing poverty in a developing world.",
            ],
            answer: ["Education is the key to reducing poverty in the developing world."],
            explanation:
              "'Education' and 'poverty' are uncountable nouns used in general, so they take no article. 'The developing world' is a unique, specified entity and needs 'the'.",
            tag: "grammar.articles",
          },
          {
            id: "w6d6-g1-q2",
            type: "error-correction",
            prompt: "Type the correct form of the verb in brackets (ONE word): 'The number of students who study abroad (have) risen sharply.'",
            answer: ["has"],
            maxWords: 1,
            explanation: "The head noun of the subject is 'number', which is singular: 'The number ... has risen'. The plural 'students' belongs to the phrase after 'of' and does not control the verb.",
            tag: "grammar.sva",
          },
          {
            id: "w6d6-g1-q3",
            type: "multiple-choice",
            prompt: "In 1990, the figure stood at 20%; by 2010 it ______ to 45%.",
            options: ["has risen", "rises", "had risen", "was rising"],
            answer: ["had risen"],
            explanation: "'By 2010' views the rise as completed before a point in the past, which calls for the past perfect. The present perfect ('has risen') cannot be used with a finished past time.",
            tag: "grammar.tenses",
          },
          {
            id: "w6d6-g1-q4",
            type: "error-correction",
            prompt: "Type the missing preposition (ONE word): 'There has been a significant increase ___ the number of commuters.'",
            answer: ["in"],
            maxWords: 1,
            explanation: "'An increase in' names the thing that grows (an increase in the number). 'Of' is used only for the amount: 'an increase of 10%'.",
            tag: "grammar.prepositions",
          },
          {
            id: "w6d6-g1-q5",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "Cities are growing rapidly, however infrastructure has not kept pace.",
              "Cities are growing rapidly however, infrastructure has not kept pace.",
              "Cities are growing rapidly; however, infrastructure has not kept pace.",
              "Cities are growing rapidly, however, infrastructure has not kept pace.",
            ],
            answer: ["Cities are growing rapidly; however, infrastructure has not kept pace."],
            explanation: "'However' is an adverb and cannot join two main clauses with commas alone. Use a semicolon (or full stop) before it and a comma after it.",
            tag: "grammar.punctuation",
          },
          {
            id: "w6d6-g1-q6",
            type: "multiple-choice",
            prompt: "Each of the proposals ______ its own drawbacks.",
            options: ["have", "has", "are having", "having"],
            answer: ["has"],
            explanation: "'Each' is singular, whatever follows 'of': 'Each of the proposals has'. The possessive 'its' in the sentence confirms the singular.",
            tag: "grammar.sva",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d6-i1",
        title: "Independent practice: error hunt",
        instructions:
          "Allow 12 minutes. Choose the correct option, or type the answer where no options are given. Afterwards, record your errors by type in your personal tally.",
        questions: [
          {
            id: "w6d6-i1-q1",
            type: "multiple-choice",
            prompt: "The government has a duty to protect ______ environment.",
            options: ["a", "an", "the", "no article"],
            answer: ["the"],
            explanation: "'The environment' (the natural world) is treated as unique and always takes 'the'.",
            tag: "grammar.articles",
          },
          {
            id: "w6d6-i1-q2",
            type: "multiple-choice",
            prompt: "Most people agree that ______ life in large cities is stressful.",
            options: ["a", "an", "the", "no article"],
            answer: ["no article"],
            explanation: "'Life' is used here as an uncountable noun in a general sense ('life in large cities'), so no article is needed. Compare 'the life of a medieval monk', where one particular kind of life is specified by an of-phrase.",
            tag: "grammar.articles",
          },
          {
            id: "w6d6-i1-q3",
            type: "error-correction",
            prompt: "Type the correct present-tense form of the verb in brackets (ONE word): 'One of the main reasons for these delays (be) poor planning.'",
            answer: ["is"],
            maxWords: 1,
            explanation: "The head of the subject is 'One', which is singular: 'One of the main reasons ... is'. The plurals 'reasons' and 'delays' sit inside the phrase and do not control the verb.",
            tag: "grammar.sva",
          },
          {
            id: "w6d6-i1-q4",
            type: "multiple-choice",
            prompt: "The rise in house prices, together with stagnant wages, ______ made saving difficult.",
            options: ["have", "has", "are", "were"],
            answer: ["has"],
            explanation: "The subject is 'The rise' (singular). A phrase introduced by 'together with' or 'as well as' does not make the subject plural.",
            tag: "grammar.sva",
          },
          {
            id: "w6d6-i1-q5",
            type: "multiple-choice",
            prompt: "Since the law was introduced in 2015, road deaths ______ by a third.",
            options: ["fell", "have fallen", "fall", "had fallen"],
            answer: ["have fallen"],
            explanation: "'Since + a point in the past' describes a period continuing up to now, which requires the present perfect in the main clause.",
            tag: "grammar.tenses",
          },
          {
            id: "w6d6-i1-q6",
            type: "multiple-choice",
            prompt: "When I was a child, my grandmother told me stories every night, and I ______ them.",
            options: ["love", "have loved", "loved", "am loving"],
            answer: ["loved"],
            explanation: "The time frame is a finished period in the past ('When I was a child ... told'), so the narrative stays in the past simple: 'loved'. Switching to the present breaks tense consistency.",
            tag: "grammar.tenses",
          },
          {
            id: "w6d6-i1-q7",
            type: "error-correction",
            prompt: "Type the missing preposition (ONE word): 'The success of the scheme depends ___ public cooperation.'",
            answer: ["on", "upon"],
            maxWords: 1,
            explanation: "The verb pattern is 'depend on' (or, more formally, 'depend upon'). 'Depend of' and 'depend from' are frequent transfer errors.",
            tag: "grammar.prepositions",
          },
          {
            id: "w6d6-i1-q8",
            type: "error-correction",
            prompt: "Type the missing preposition (ONE word): 'Cycling offers a practical alternative ___ the private car.'",
            answer: ["to"],
            maxWords: 1,
            explanation: "The noun pattern is 'an alternative to something'. 'Alternative for' and 'alternative of' are not standard in this meaning.",
            tag: "grammar.prepositions",
          },
          {
            id: "w6d6-i1-q9",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "My home town which lies on the coast, attracts many tourists.",
              "My home town, which lies on the coast attracts many tourists.",
              "My home town, which lies on the coast, attracts many tourists.",
              "My home town which, lies on the coast, attracts many tourists.",
            ],
            answer: ["My home town, which lies on the coast, attracts many tourists."],
            explanation: "'Which lies on the coast' adds extra information about a town already identified ('My home town'), so it is a non-defining clause and needs a comma on both sides.",
            tag: "grammar.punctuation",
          },
          {
            id: "w6d6-i1-q10",
            type: "multiple-choice",
            prompt: "Which sentence is correct?",
            options: [
              "Although the policy was unpopular. It reduced congestion.",
              "Although the policy was unpopular, it reduced congestion.",
              "Although the policy was unpopular, but it reduced congestion.",
              "Although the policy was unpopular it, reduced congestion.",
            ],
            answer: ["Although the policy was unpopular, it reduced congestion."],
            explanation:
              "A clause beginning with 'Although' is subordinate: it cannot stand alone as a sentence (first option), it is followed by a comma when it comes first, and it must not be combined with 'but' (third option).",
            tag: "grammar.punctuation",
          },
        ],
      },
    ],
    errorReview: [
      "Adding 'the' to uncountable or plural nouns used in a general sense ('the pollution', 'the people').",
      "Omitting 'the' with unique or specified nouns ('protect environment', 'in 1990s').",
      "Making the verb agree with the nearest noun instead of the head noun ('The number of cars have').",
      "Using the past simple with 'since' or the present perfect with a finished past time.",
      "Joining two main clauses with a comma, especially before 'however' or 'therefore'.",
      "Translating prepositions from your first language instead of learning the noun or verb pattern ('depend of', 'increase of the number').",
    ],
    completionCriteria: [
      "You scored at least 8 out of 10 on the independent set within 12 minutes.",
      "You proofread one of your earlier essays using the three separate passes and recorded the number of slips of each type.",
      "You can name your two most frequent error types and the rule that corrects each.",
    ],
    tags: ["grammar.articles", "grammar.sva", "grammar.tenses", "grammar.prepositions", "grammar.punctuation"],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w6d7",
    week: 6,
    day: 7,
    title: "Week 6 mock and review: Writing and Speaking under test conditions",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Complete this week's mock under timed conditions and review your Writing and Speaking by counting specific features for each criterion instead of guessing a band.",
    concept: [
      {
        type: "p",
        text: "This week's techniques all concern the productive skills, so today's mock gives particular attention to Writing and Speaking while keeping Listening and Reading in condition. The challenge with productive skills is review: there is no answer key. The solution is to stop asking 'What band is this?' and to start counting things that can be counted.",
      },
      { type: "h", text: "Running the mock" },
      {
        type: "list",
        items: [
          "Sit Listening, Reading and Writing consecutively, then record a complete Speaking test (Parts 1-3, 11-14 minutes) with a partner or with recorded questions.",
          "Writing: 60 minutes with no extension. About 20 minutes and at least 150 words for Task 1; about 40 minutes and at least 250 words for Task 2, which carries twice the weight.",
          "Keep the final three minutes of Task 2 for the proofreading passes from Day 6.",
          "Do not review on the same evening. Read your essay and listen to your recording the next morning, when you can judge them as a stranger would.",
        ],
      },
      { type: "h", text: "Review by counting: Writing" },
      {
        type: "table",
        headers: ["Criterion", "What to count or check", "Lesson"],
        rows: [
          ["Task Response", "Parts of the prompt: tick each one where it is answered. Do the introduction and conclusion give the same position? How many main ideas have explanation AND support?", "Day 3"],
          ["Coherence and Cohesion", "Linking adverbs per paragraph; pronouns with unclear reference; does each paragraph have one central idea?", "Day 4"],
          ["Lexical Resource", "Collocations you are sure of versus those you guessed; memorised ornaments; confused pairs", "Day 1"],
          ["Grammatical Range and Accuracy", "Number of sentences with no error out of the total; tally of slips by type; variety of structures used", "Days 2 and 6"],
        ],
      },
      { type: "h", text: "Review by counting: Speaking" },
      {
        type: "list",
        items: [
          "Fluency and Coherence: for each Part 3 answer, note its length in seconds and how many moves (answer, reason, example, concession, speculation) it contains. Mark every silent pause longer than about two seconds.",
          "Lexical Resource: write down three places where you used a vague word ('good', 'thing', 'a lot') and say the precise alternative aloud.",
          "Grammatical Range and Accuracy: transcribe one 45-second answer exactly and correct it as you would an essay.",
          "Pronunciation: listen for dropped word endings (-s, -ed) and for flat intonation; shadow the model answers from Day 5.",
        ],
      },
      {
        type: "tip",
        text: "The public band descriptors are worth reading in full, but applying them reliably takes examiner training. Your counts will not give you a band; they will show whether this week's numbers are better than last week's, which is what you can act on.",
      },
      {
        type: "example",
        text: "Review note: 'Task 2: prompt had two questions; second answered in only two sentences. Position consistent. 14 sentences, 9 error-free; slips: articles 3, agreement 1, comma splice 1. Seven sentence-initial linkers. Targets: plan one full paragraph per question; article pass; cut linkers to three.'",
      },
      {
        type: "p",
        text: "Finish by writing two targets for week 7, each tied to a count: for example, 'at least 11 of 14 sentences error-free' or 'every Part 3 answer over 30 seconds with three moves'.",
      },
    ],
    workedExamples: [
      {
        title: "Reviewing a body paragraph by counting",
        body: "Paragraph: 'Firstly, the tourism create many jobs. Moreover, it is good for economy. Furthermore, tourists spends money in the hotels and restaurants, therefore local people get benefits. However, it also has disadvantages.'",
        explanation:
          "Counts: 4 sentences, 0 error-free. Slips: articles 3 ('the tourism', 'for economy', 'the hotels' used generally), agreement 2 ('tourism create', 'tourists spends'), punctuation 1 (comma before 'therefore'). Linkers: 5 in 4 sentences. Development: one idea (jobs and income) stated three times without explanation. Revision: 'Tourism creates employment well beyond hotels and restaurants: every visitor also needs transport, guides and food, so spending spreads through the local economy.' One sentence, error-free, with the mechanism explained.",
      },
      {
        title: "Reviewing a Part 3 answer from a recording",
        body: "Question: 'Should governments limit the number of tourists in popular places?'\nTranscript: 'Yes. I think yes because... too many tourist is bad. (pause, 4 seconds) In my city there is many tourist in summer. It is very crowded.'",
        explanation:
          "Counts: about 15 seconds; moves: answer + one example; one long silent pause; slips: agreement ('tourist is', 'there is many') and plural endings. Improved version to practise aloud: 'In some places, I think they should. When visitor numbers get too high, the very thing people come to see starts to suffer; paths wear away and residents are priced out. My own city is a good example: in summer the old town is so crowded that locals avoid it. Having said that, a limit has to be fair, perhaps a booking system rather than higher prices.' Four moves, about 30 seconds.",
      },
    ],
    guided: [
      {
        id: "w6d7-g1",
        title: "Guided practice: week 6 checkpoint",
        instructions: "One question for each technique taught this week. Choose the best option.",
        questions: [
          {
            id: "w6d7-g1-q1",
            type: "multiple-choice",
            prompt: "The new law will have a significant ______ on small businesses.",
            options: ["affect", "impact", "influence to", "effecting"],
            answer: ["impact"],
            explanation: "'Have a significant impact on' is the collocation. 'Affect' is a verb, 'influence' takes 'on' rather than 'to', and 'effecting' is not a noun.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d7-g1-q2",
            type: "multiple-choice",
            prompt: "Seldom ______ such rapid change in a single generation.",
            options: ["societies have experienced", "have societies experienced", "societies experienced have", "did societies experienced"],
            answer: ["have societies experienced"],
            explanation: "Fronted 'Seldom' requires inversion: auxiliary 'have' + subject 'societies' + past participle 'experienced'. 'Did ... experienced' marks the past twice.",
            tag: "writing.sentence-variety",
          },
          {
            id: "w6d7-g1-q3",
            type: "multiple-choice",
            prompt: "The report recommends higher taxes on tobacco and on alcohol. ______ would raise revenue and discourage consumption.",
            options: ["Both of it", "This measures", "Both measures", "It"],
            answer: ["Both measures"],
            explanation: "Two taxes have been mentioned, so a plural reference with a summary noun is needed: 'Both measures'. 'This measures' mixes singular and plural, and 'It' is singular.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d7-g1-q4",
            type: "multiple-choice",
            prompt: "An introduction ends: 'I believe the drawbacks of tourism for small islands are more significant than its benefits.' Which conclusion keeps the position consistent?",
            options: [
              "In conclusion, tourism has both advantages and disadvantages for small islands.",
              "In conclusion, tourism is clearly the best way for small islands to develop.",
              "In conclusion, although tourism brings income, this is outweighed by the pressure it places on water, housing and local culture.",
              "In conclusion, it is difficult to say whether tourism is good or bad.",
            ],
            answer: ["In conclusion, although tourism brings income, this is outweighed by the pressure it places on water, housing and local culture."],
            explanation: "The introduction says the drawbacks are 'more significant'. Only the third conclusion gives the same verdict ('outweighed by the pressure'); the others turn neutral or reverse the position.",
            tag: "writing.task-response",
          },
          {
            id: "w6d7-g1-q5",
            type: "multiple-choice",
            prompt: "The number of people working from home ______ since 2020.",
            options: ["have increased", "increased", "has increased", "is increasing"],
            answer: ["has increased"],
            explanation: "'The number' is singular (so 'has', not 'have'), and 'since 2020' requires the present perfect.",
            tag: "grammar.sva",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w6d7-i1",
        title: "Independent practice: accuracy check, timed essay and Part 3 recording",
        instructions:
          "Questions 1-6: allow 6 minutes. Question 7: write a full Task 2 essay in 40 minutes. Questions 8-9: record your answers in one take. Review the essay and the recordings tomorrow, using the counting method from this lesson.",
        questions: [
          {
            id: "w6d7-i1-q1",
            type: "multiple-choice",
            prompt: "She was appointed head of department in ______ late 1990s.",
            options: ["a", "an", "the", "no article"],
            answer: ["the"],
            explanation: "Decades take the definite article: 'the 1990s', 'the late 1990s'.",
            tag: "grammar.articles",
          },
          {
            id: "w6d7-i1-q2",
            type: "multiple-choice",
            prompt: "The essay focuses ______ the causes of the problem rather than its effects.",
            options: ["at", "in", "to", "on"],
            answer: ["on"],
            explanation: "The verb pattern is 'focus on'.",
            tag: "grammar.prepositions",
          },
          {
            id: "w6d7-i1-q3",
            type: "multiple-choice",
            prompt: "Which sentence is correctly punctuated?",
            options: [
              "The scheme was expensive, nevertheless it was popular.",
              "The scheme was expensive; nevertheless, it was popular.",
              "The scheme was expensive nevertheless, it was popular.",
              "The scheme, was expensive nevertheless it was popular.",
            ],
            answer: ["The scheme was expensive; nevertheless, it was popular."],
            explanation: "'Nevertheless' is an adverb, like 'however'. Between two main clauses it needs a semicolon or full stop before it and a comma after it; a comma alone creates a comma splice.",
            tag: "grammar.punctuation",
          },
          {
            id: "w6d7-i1-q4",
            type: "multiple-choice",
            prompt: "The proposal ______ fierce opposition from local residents.",
            options: ["did", "made", "met with", "caught"],
            answer: ["met with"],
            explanation: "A plan or proposal 'meets with opposition' (or 'faces' / 'encounters' it). 'Do', 'make' and 'catch' do not collocate with 'opposition'.",
            tag: "writing.lexical-precision",
          },
          {
            id: "w6d7-i1-q5",
            type: "multiple-choice",
            prompt: "Some argue that longer prison sentences deter crime. ______ view ignores the high rate of reoffending.",
            options: ["These", "Those", "This", "It"],
            answer: ["This"],
            explanation: "'This view' (this + singular summary noun) refers back to the argument in the previous sentence. 'These' and 'Those' are plural, and 'It view' is impossible.",
            tag: "writing.cohesion",
          },
          {
            id: "w6d7-i1-q6",
            type: "multiple-choice",
            prompt: "Prompt: 'Why do some people dislike tourists visiting their area? What can be done to improve relations between residents and visitors?' A candidate writes 310 fluent words on the economic advantages of tourism. What is the main weakness?",
            options: [
              "The essay is too long.",
              "The response does not answer the two questions asked, so Task Response is seriously limited.",
              "The vocabulary is too simple.",
              "The essay needs more linking words.",
            ],
            answer: ["The response does not answer the two questions asked, so Task Response is seriously limited."],
            explanation: "The prompt asks for reasons for residents' dislike and for measures to improve relations. An essay on the advantages of tourism addresses neither, however fluent it is. There is no penalty for writing 310 words.",
            tag: "writing.task-response",
          },
          {
            id: "w6d7-i1-q7",
            type: "open-writing",
            prompt:
              "Write at least 250 words on this topic: Many employers now allow staff to work from home for part of the week. What are the reasons for this change? Is it a positive or negative development for society as a whole? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
            guidance: [
              "Task Response: both questions answered in developed paragraphs; an evaluation stated in the introduction and repeated, not reversed, in the conclusion; note the limiting phrase 'for society as a whole'.",
              "Coherence and Cohesion: count sentence-initial linking adverbs (aim for no more than one or two per paragraph) and check every 'this', 'these' and 'they'.",
              "Lexical Resource: list the collocations you used; circle any you are unsure of and check them later; delete memorised ornaments.",
              "Grammatical Range and Accuracy: count error-free sentences out of the total, and tally slips under articles, agreement, tenses, prepositions and punctuation.",
              "Record your counts beside last week's. They show the direction of progress; they are not an examiner's band score.",
            ],
            modelAnswer:
              "Over the past few years, a large number of organisations have begun to let employees spend part of the working week at home. This essay explains why the practice has spread and argues that, on balance, it benefits society, although not everyone shares equally in the gains.\n\nTwo factors lie behind the change. The first is technological: fast broadband, video conferencing and shared online documents mean that most office tasks no longer require a particular desk. The second is economic. Having discovered during the pandemic that productivity did not collapse when offices closed, employers realised that they could rent less space, while staff, having tasted greater flexibility, began to treat it as a condition of accepting a job. Companies that insist on full attendance now find it harder to recruit.\n\nIn my view the development is largely positive. Fewer commuting days mean less congestion and lower emissions, and the hours saved can be returned to family life, exercise or the local community. Home working also widens opportunity, since people with disabilities or caring responsibilities, and those living far from major cities, can compete for posts that were previously out of reach.\n\nThere are, nevertheless, genuine drawbacks. Younger employees learn a great deal by observing experienced colleagues, and this informal training is difficult to reproduce on a screen. More seriously, the option is available mainly to well-paid professionals; cleaners, nurses and factory workers must still travel every day, so a new line of inequality has appeared. City-centre cafes and shops that relied on office workers have also suffered.\n\nTo conclude, hybrid working has spread because technology made it possible and experience made it attractive. Despite its uneven distribution and its costs for some businesses, I believe the gains in time, access and environmental quality make it a welcome change overall.",
            minWords: 250,
            tag: "writing.task-response",
          },
          {
            id: "w6d7-i1-q8",
            type: "open-speaking",
            prompt: "Do you think working from home makes people more productive or less productive?",
            guidance: [
              "Fluency and Coherence: at least 35 seconds; a clear answer, a reason, an example and a concession.",
              "Lexical Resource: precise work vocabulary ('interruptions', 'deadlines', 'concentrate'); avoid repeating 'productive' more than twice.",
              "Grammatical Range and Accuracy: one comparison ('far fewer ... than') and one conditional or hedge.",
              "Pronunciation: stress the contrast between the two situations you compare.",
            ],
            modelAnswer:
              "I think it depends largely on the kind of work. For tasks that need concentration, like writing a report or analysing figures, people probably get more done at home, simply because there are far fewer interruptions than in an open-plan office. On the other hand, anything that involves solving a problem together tends to go faster when everyone's in the same room. There's also the question of personality: some people are very disciplined on their own, whereas others, and I'd include myself, need a bit of pressure from colleagues to meet deadlines. So overall I'd say a mixture works best, with quiet work done at home and meetings kept for the office.",
            seconds: 45,
            tag: "speaking.part3",
          },
          {
            id: "w6d7-i1-q9",
            type: "open-speaking",
            prompt: "How might city centres change if fewer people travel to offices every day?",
            guidance: [
              "Fluency and Coherence: organise the answer as a chain of consequences and end with an overall judgement.",
              "Lexical Resource: at least three speculation expressions (I'd imagine, could well, might, presumably).",
              "Grammatical Range and Accuracy: a first or second conditional used accurately.",
              "Pronunciation: keep word endings clear in plurals and past participles ('offices', 'converted').",
            ],
            modelAnswer:
              "I'd imagine the first thing we'd notice is empty office space. If companies need fewer desks, some of those buildings could well be converted into flats, which might actually bring life back to areas that are deserted in the evenings at the moment. The businesses that depend on commuters, like sandwich shops and dry cleaners, would presumably struggle, at least at first. But in the longer term I think city centres might become more like neighbourhoods, with people living, shopping and socialising there rather than just working. Whether that happens probably depends on how quickly planning rules allow buildings to change their use.",
            seconds: 45,
            tag: "speaking.part3",
          },
        ],
      },
    ],
    errorReview: [
      "Estimating a band for your essay instead of counting features you can compare from week to week.",
      "Reviewing immediately after writing, when you still read what you meant rather than what you wrote.",
      "Running out of time on Task 2 because Task 1 took 25 minutes or more.",
      "Skipping the proofreading passes under time pressure, although they recover the cheapest marks.",
      "Recording Speaking answers but never listening back or transcribing any of them.",
      "Setting targets that cannot be measured ('speak more fluently') rather than ones tied to a count.",
    ],
    completionCriteria: [
      "You completed the full mock, including a recorded Speaking test, under timed conditions.",
      "Your Task 2 review records the four sets of counts (prompt parts, linkers and references, collocations, error-free sentences and slips by type).",
      "You transcribed and corrected one 45-second Part 3 answer.",
      "You wrote two measurable targets for week 7.",
    ],
    tags: ["mock", "writing.task-response", "writing.cohesion", "writing.lexical-precision", "writing.sentence-variety", "speaking.part3", "grammar.sva"],
  },
];
