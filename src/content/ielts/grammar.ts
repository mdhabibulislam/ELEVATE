import type { GrammarTopic, ObjectiveQuestion } from "../types";

/**
 * Original grammar reference and practice for ELEVATE (IELTS Academic, band 7+ focus).
 * Typed answers are compared case-insensitively, so every prompt asks for an unambiguous form.
 */

const builder = (slug: string, tag: string) => {
  const base = (n: number) => ({ id: `g-${slug}-q${n}`, tag });
  return {
    /** multiple choice: answer is exactly one of the options */
    mc: (n: number, prompt: string, options: string[], answer: string, explanation: string): ObjectiveQuestion => ({
      ...base(n),
      type: "multiple-choice",
      prompt,
      options,
      answer: [answer],
      explanation,
    }),
    /** typed error correction */
    ec: (n: number, prompt: string, answer: string[], explanation: string): ObjectiveQuestion => ({
      ...base(n),
      type: "error-correction",
      prompt,
      answer,
      explanation,
    }),
    /** typed gap fill */
    sc: (n: number, prompt: string, answer: string[], explanation: string): ObjectiveQuestion => ({
      ...base(n),
      type: "sentence-completion",
      prompt,
      answer,
      explanation,
    }),
  };
};

const NO_ARTICLE = "(no article)";

// ───────────────────────── 1. Articles ─────────────────────────

const art = builder("articles", "grammar.articles");

const articles: GrammarTopic = {
  id: "articles",
  title: "Articles: a, an, the and no article",
  tag: "grammar.articles",
  explanation: [
    { type: "p", text: "Bengali has no direct equivalent of 'a/an' and 'the', so Bengali-speaking candidates most often lose marks by leaving articles out ('Government should take action') or by adding 'the' to general ideas ('The pollution is a problem'). Examiners notice article errors quickly because they appear in almost every sentence, and frequent errors hold Grammatical Range and Accuracy at band 6." },
    { type: "h", text: "Three questions to ask about every noun" },
    { type: "list", items: [
      "Is it a singular countable noun (problem, city, solution)? Then it can never stand alone: it needs a/an, the, or another determiner (this, my, each).",
      "Does the reader know exactly which one I mean, because it was mentioned before, is unique, or is defined by what follows (the cost of housing, the people who live there)? Then use 'the'.",
      "Am I talking about something in general with a plural or uncountable noun (cars, pollution, education)? Then use no article.",
    ] },
    { type: "table", headers: ["Situation", "Article", "Example"], rows: [
      ["Singular countable, first mention or one of many", "a / an", "The council built a new school."],
      ["Already mentioned or clear from context", "the", "The school opened in 2020."],
      ["Defined by an of-phrase or a relative clause", "the", "the number of students; the rise in prices"],
      ["Plural or uncountable, general meaning", "no article", "Children need exercise. Technology changes quickly."],
      ["Superlatives, ordinals, unique things", "the", "the most serious problem; the first step; the environment"],
      ["Adjective used for a whole group of people", "the", "the elderly, the poor, the unemployed"],
    ] },
    { type: "h", text: "A or an?" },
    { type: "p", text: "The choice depends on the first sound, not the first letter: a university, a European country, a one-way street (consonant sound); an hour, an honest answer, an MBA (vowel sound)." },
    { type: "tip", text: "In Task 1, these phrases always take 'the': the number of, the proportion of, the percentage of, the amount of, the figure for, the rate of. But after 'there was', a change is new information: 'There was a sharp rise in sales.'" },
    { type: "example", text: "General: 'Unemployment leads to crime.' Specific: 'The unemployment caused by the factory closure led to a rise in crime.' The second sentence is about one particular case of unemployment, defined by the words that follow." },
    { type: "list", items: [
      "Place names: no article for most countries and cities (Bangladesh, Dhaka), but 'the' for plural or 'kingdom/republic/states' names (the Netherlands, the United Kingdom, the USA).",
      "Institutions used for their main purpose take no article: go to school, be in hospital (British English), go to university, at work.",
      "Fixed phrases: play the piano, in the past, in the future, on the internet, by car, at night, as a result, in conclusion.",
    ] },
  ],
  examples: [
    { wrong: "Government should take action to reduce pollution.", right: "The government should take action to reduce pollution.", why: "'Government' is a singular countable noun and the reader knows which one is meant (the government of the country being discussed), so it needs 'the'." },
    { wrong: "The education is the key to the success.", right: "Education is the key to success.", why: "Uncountable nouns used with a general meaning take no article. Only 'key' is specific here." },
    { wrong: "The graph shows number of visitors to three museums.", right: "The graph shows the number of visitors to three museums.", why: "'Number' is made specific by the of-phrase that follows, so 'the' is required." },
    { wrong: "There was the dramatic increase in sales in 2015.", right: "There was a dramatic increase in sales in 2015.", why: "After 'there was/were' we introduce something new to the reader, so the indefinite article is used." },
    { wrong: "He wants to be engineer and work in an United States.", right: "He wants to be an engineer and work in the United States.", why: "Jobs take a/an. 'United' begins with a consonant sound, and country names containing 'States' take 'the'." },
    { wrong: "Rich should help poor.", right: "The rich should help the poor.", why: "'The + adjective' refers to a whole group of people." },
  ],
  questions: [
    art.mc(1, "Choose the correct option: '___ unemployment is a serious problem in many developing countries.'", ["A", "An", "The", NO_ARTICLE], NO_ARTICLE, "Unemployment is an uncountable noun used in a general sense, so no article is needed."),
    art.mc(2, "Choose the correct option: 'My sister is studying at ___ university in Sydney.'", ["a", "an", "the", NO_ARTICLE], "a", "First mention of one of several universities, so the indefinite article is used; 'university' begins with a consonant sound (/j/), so 'a', not 'an'."),
    art.sc(3, "Write the one missing word: 'The government should invest more in ___ education of girls in rural areas.'", ["the"], "'Education' is normally general (no article), but here it is made specific by 'of girls in rural areas', so 'the' is required."),
    art.mc(4, "Choose the correct option: 'The line graph shows ___ number of tourists who visited the island between 2000 and 2020.'", ["a", "an", "the", NO_ARTICLE], "the", "'The number of' gives a specific figure. ('A number of' means 'several' and would not make sense here.)"),
    art.ec(5, "One word in this sentence is wrong. Write the correct word only: 'It takes me a hour to commute to my office.'", ["an"], "'Hour' begins with a vowel sound because the h is silent, so it takes 'an'."),
    art.mc(6, "Which sentence is correct?", ["The life in the cities is stressful.", "Life in cities is stressful.", "A life in the cities are stressful.", "Life in the city are stressful."], "Life in cities is stressful.", "General statements use no article with uncountable nouns (life) and plural nouns (cities), and the singular subject 'life' takes 'is'."),
    art.sc(7, "Write the one missing word: 'There has been ___ significant increase in car ownership since 2000.'", ["a"], "'Increase' is a singular countable noun introduced for the first time after 'there has been', so it needs 'a'."),
    art.mc(8, "Choose the correct pair: '___ rich should pay higher taxes to support ___ poor.'", ["The / the", "A / a", `${NO_ARTICLE} / ${NO_ARTICLE}`, `The / ${NO_ARTICLE}`], "The / the", "'The + adjective' refers to all the people in that group: the rich, the poor."),
    art.mc(9, "Which sentence uses articles correctly?", ["She moved from the Bangladesh to United Kingdom.", "She moved from Bangladesh to the United Kingdom.", "She moved from Bangladesh to United Kingdom.", "She moved from the Bangladesh to the United Kingdom."], "She moved from Bangladesh to the United Kingdom.", "Most country names take no article, but names containing 'Kingdom', 'States' or 'Republic' take 'the'."),
    art.sc(10, "Write the one missing word: 'Investing in public transport is ___ most effective solution to traffic congestion.'", ["the"], "Superlatives (most effective, largest, best) take 'the'."),
  ],
};

// ───────────────────────── 2. Prepositions ─────────────────────────

const prep = builder("prepositions", "grammar.prepositions");

const prepositions: GrammarTopic = {
  id: "prepositions",
  title: "Prepositions: time, data and dependent prepositions",
  tag: "grammar.prepositions",
  explanation: [
    { type: "p", text: "Preposition errors are usually caused by translating directly from Bengali, where postpositions such as 'niye', 'theke' or '-e/-te' do not map neatly onto English. 'Discuss about', 'emphasise on' and 'married with' are classic transfer errors. Prepositions cannot be worked out by logic: learn them as part of the word they follow." },
    { type: "h", text: "Verbs that take NO preposition" },
    { type: "list", items: [
      "discuss the issue (not discuss about)",
      "emphasise / stress the importance (not emphasise on)",
      "tackle / address a problem (not tackle with, address to)",
      "reach a peak, enter the market, lack experience, affect people, marry someone, contact the office",
    ] },
    { type: "h", text: "Dependent prepositions worth memorising" },
    { type: "table", headers: ["Type", "Correct pattern"], rows: [
      ["Verb + preposition", "depend on, rely on, result in, lead to, contribute to, suffer from, benefit from, invest in, spend money on, prevent someone from, comply with, deal with"],
      ["Adjective + preposition", "responsible for, aware of, capable of, concerned about, different from, similar to, interested in, good at, harmful to, addicted to, satisfied with"],
      ["Noun + preposition", "a reason for, a solution to, an increase in, an effect on, a demand for, access to, a lack of, the cause of, an advantage of, damage to"],
    ] },
    { type: "h", text: "Prepositions for describing data (Task 1)" },
    { type: "list", items: [
      "rise / fall FROM 20% TO 35% (start and end points)",
      "rise / fall BY 15% (the size of the change)",
      "a rise OF 15% (noun + size); a rise IN sales (noun + the thing that changed)",
      "stand AT / remain AT / peak AT 40% (a fixed point)",
      "BETWEEN 1990 AND 2010; FROM 1990 TO 2010; OVER / DURING the period; IN 2010; SINCE 2010 (+ present perfect); FOR ten years",
    ] },
    { type: "example", text: "'Sales rose by 10% to 5,000 units' means they went up 10% and finished at 5,000. 'Sales rose to 10%' means the final figure was 10%. One small word changes the data you are reporting." },
    { type: "p", text: "Time and place: use 'in' for months, years, centuries and long periods (in March, in 2019, in the morning); 'on' for days and dates (on Friday, on 5 May); 'at' for clock times and points (at 6 pm, at night, at the weekend). For place: in a country or city, at a specific point or institution (at the station, at university), on a surface or line (on the coast, on the internet)." },
    { type: "tip", text: "After a preposition, a verb must be in the -ing form: 'interested in learning', 'instead of driving', 'prevent people from smoking'. The 'to' in 'look forward to', 'contribute to' and 'be used to' is a preposition, so it is also followed by -ing." },
  ],
  examples: [
    { wrong: "In this essay I will discuss about both views.", right: "In this essay I will discuss both views.", why: "'Discuss' is a transitive verb and takes a direct object. (The noun is different: 'a discussion about/of'.)" },
    { wrong: "The number of users increased with 20% in 2020.", right: "The number of users increased by 20% in 2020.", why: "'By' shows the size of a change." },
    { wrong: "Smoking is harmful for health and can result to cancer.", right: "Smoking is harmful to health and can result in cancer.", why: "Fixed dependent prepositions: harmful to, result in (but 'lead to')." },
    { wrong: "I am living here since five years.", right: "I have been living here for five years.", why: "'For' + a length of time; 'since' + a starting point. Both need a perfect tense, not the present continuous." },
    { wrong: "There was a significant increase of the price of rice.", right: "There was a significant increase in the price of rice.", why: "Use 'in' for the thing that changes and 'of' for the amount: 'an increase of 5 taka in the price of rice'." },
    { wrong: "Parents should prevent children to use phones at night.", right: "Parents should prevent children from using phones at night.", why: "'Prevent someone from + -ing'." },
  ],
  questions: [
    prep.mc(1, "Choose the correct preposition: 'The number of students increased ___ 20% to reach 6,000.'", ["by", "at", "in", "with"], "by", "'By' gives the size of the change; 'to' gives the final figure."),
    prep.mc(2, "Choose the correct preposition: 'Many residents are worried ___ the rising cost of housing.'", ["about", "for", "on", "to"], "about", "The adjective 'worried' takes the dependent preposition 'about'."),
    prep.ec(3, "One word in this sentence is wrong. Write the correct word only: 'A student's progress depends in the quality of teaching.'", ["on", "upon"], "'Depend' is always followed by 'on' (or the more formal 'upon')."),
    prep.sc(4, "Write the one missing word: 'Car sales peaked ___ 4 million in 2015 and then fell.'", ["at"], "A fixed point on a graph takes 'at': peak at, stand at, remain at."),
    prep.mc(5, "Which sentence is correct?", ["The committee discussed about the problem.", "The committee discussed the problem.", "The committee discussed on the problem.", "The committee discussed for the problem."], "The committee discussed the problem.", "'Discuss' takes a direct object with no preposition."),
    prep.mc(6, "Choose the correct preposition: 'There was a sharp rise ___ the price of oil.'", ["in", "of", "on", "at"], "in", "Noun of change + 'in' + the thing that changed: a rise in, a fall in, an increase in."),
    prep.ec(7, "One word in this sentence is wrong. Write the correct word only: 'Young people spend too much money for clothes.'", ["on"], "The pattern is 'spend money/time on something'."),
    prep.mc(8, "Choose the correct option: 'I have lived in Dhaka ___ 2015.'", ["since", "for", "from", "in"], "since", "'Since' + a starting point is used with the present perfect; 'for' needs a length of time (for nine years)."),
    prep.sc(9, "Write the one missing word: 'Parents are responsible ___ their children's behaviour.'", ["for"], "The adjective 'responsible' takes 'for'."),
    prep.mc(10, "Choose the correct pair: 'She graduated ___ Dhaka University ___ 2019.'", ["from / in", "in / at", "from / on", "at / on"], "from / in", "'Graduate from' an institution; 'in' + year."),
  ],
};

// ───────────────────────── 3. Subject-verb agreement ─────────────────────────

const sva = builder("subject-verb-agreement", "grammar.sva");

const subjectVerbAgreement: GrammarTopic = {
  id: "subject-verb-agreement",
  title: "Subject-verb agreement",
  tag: "grammar.sva",
  explanation: [
    { type: "p", text: "In English a present-tense verb changes with its subject: 'the figure rises', 'the figures rise'. Bengali verbs agree with person but not with number, so the third-person -s is easy to forget, especially when the subject and verb are far apart. These slips are small, but examiners count them when deciding how many of your sentences are error-free." },
    { type: "h", text: "Find the head noun" },
    { type: "p", text: "The verb agrees with the main (head) noun of the subject, not with the noun closest to it. Ignore prepositional phrases and relative clauses that come in between." },
    { type: "example", text: "'The quality of the roads in rural areas IS poor.' (head noun: quality) 'The effects of pollution on children ARE serious.' (head noun: effects)" },
    { type: "table", headers: ["Subject", "Verb", "Example"], rows: [
      ["the number of + plural noun", "singular", "The number of cars has doubled."],
      ["a number of + plural noun", "plural", "A number of studies have shown this."],
      ["one of + plural noun", "singular", "One of the main reasons is cost."],
      ["each / every / everyone / nobody / either", "singular", "Every country has its own laws."],
      ["uncountable nouns: information, advice, research, evidence, equipment, furniture, news, traffic, knowledge", "singular", "The evidence suggests otherwise."],
      ["people, police, children, data (often), the rich", "plural", "The police are investigating."],
      ["percentage / fraction / majority of + noun", "agrees with that noun", "Half of the water is wasted. Half of the students are female."],
      ["-ing phrase or infinitive as subject", "singular", "Learning languages takes time."],
    ] },
    { type: "list", items: [
      "With 'there is / there are', the verb agrees with the noun that follows: 'There are several reasons.'",
      "With 'either ... or' and 'neither ... nor', the verb agrees with the nearer subject: 'Neither the manager nor the workers were informed.'",
      "In a relative clause, the verb agrees with the noun that 'who/which/that' refers to: 'people who live', 'a person who lives'.",
      "Amounts of time, money and distance are treated as a single unit: 'Five years is a long time.'",
    ] },
    { type: "tip", text: "When you check your writing, underline every present-tense verb and 'has/have', 'is/are', 'was/were', then trace each one back to its head noun. Thirty seconds of this in the exam removes most agreement errors." },
  ],
  examples: [
    { wrong: "The number of people who own cars have increased.", right: "The number of people who own cars has increased.", why: "The head noun is 'number' (singular). 'Own' is plural because it agrees with 'people'." },
    { wrong: "One of the biggest problem in cities are traffic.", right: "One of the biggest problems in cities is traffic.", why: "'One of' is followed by a plural noun but takes a singular verb, because the subject is 'one'." },
    { wrong: "The informations given in the chart shows a clear trend.", right: "The information given in the chart shows a clear trend.", why: "'Information' is uncountable: no plural -s, singular verb." },
    { wrong: "Everyone have the right to education.", right: "Everyone has the right to education.", why: "Everyone, everybody, each and every take a singular verb." },
    { wrong: "There is many advantages to living abroad.", right: "There are many advantages to living abroad.", why: "After 'there', the verb agrees with the noun that follows (advantages)." },
    { wrong: "People who lives in villages has less access to hospitals.", right: "People who live in villages have less access to hospitals.", why: "'People' is plural, so both the verb in the relative clause and the main verb are plural." },
  ],
  questions: [
    sva.mc(1, "Choose the correct option: 'The number of cars on the roads ___ doubled since 2005.'", ["has", "have", "are", "were"], "has", "'The number of' takes a singular verb because the head noun is 'number'."),
    sva.sc(2, "Write the correct present simple form of the verb in brackets: 'Each of the students ___ (have) a laptop.'", ["has"], "'Each' is singular even when it is followed by 'of + plural noun'."),
    sva.mc(3, "Choose the correct option: 'A number of studies ___ shown that sleep affects memory.'", ["have", "has", "is", "was"], "have", "'A number of' means 'several', so the verb is plural."),
    sva.ec(4, "One word in this sentence is wrong. Write the correct word only: 'The information provided by the two charts are very clear.'", ["is"], "'Information' is uncountable and singular; 'charts' is not the head noun."),
    sva.mc(5, "Choose the correct option: 'Neither the teacher nor the students ___ aware of the change last week.'", ["were", "was", "is", "has"], "were", "With 'neither ... nor', the verb agrees with the nearer subject (students), and 'last week' requires the past."),
    sva.sc(6, "Write the correct present simple form of the verb in brackets: 'The news about the floods ___ (be) worrying.'", ["is"], "'News' looks plural but is an uncountable, singular noun."),
    sva.mc(7, "Choose the correct option: 'Everyone in my family ___ tea in the morning.'", ["drinks", "drink", "are drinking", "have drunk"], "drinks", "'Everyone' takes a singular verb, and a habit needs the present simple."),
    sva.ec(8, "One word in this sentence is wrong. Write the correct word only: 'People who lives in large cities face more pollution.'", ["live"], "The relative pronoun 'who' refers to 'people' (plural), so the verb is 'live'."),
    sva.mc(9, "Choose the correct option: 'Ten kilometres ___ a long way for a child to walk to school.'", ["is", "are", "were", "have been"], "is", "A distance is treated as a single amount and takes a singular verb."),
    sva.sc(10, "Write the correct present simple form of the verb in brackets: 'One of the main causes of obesity ___ (be) fast food.'", ["is"], "The subject is 'one', so the verb is singular even though 'causes' is plural."),
  ],
};

// ───────────────────────── 4. Verb tense ─────────────────────────

const tns = builder("verb-tense", "grammar.tenses");

const verbTense: GrammarTopic = {
  id: "verb-tense",
  title: "Verb tenses for IELTS Writing and Speaking",
  tag: "grammar.tenses",
  explanation: [
    { type: "p", text: "You do not need every English tense, but you do need to control six or seven accurately and choose them for a reason. The most damaging habits are using the present perfect with a finished time ('I have gone there last year'), using the continuous with state verbs ('I am knowing'), and drifting between past and present in the same Task 1 report." },
    { type: "table", headers: ["Tense", "Use it for", "Example"], rows: [
      ["Present simple", "facts, habits, general truths, processes, opinions in essays", "Many people believe that... / The water is then heated."],
      ["Present continuous", "changes happening now, temporary situations", "Cities are becoming more crowded."],
      ["Past simple", "finished time (in 2010, last year, between 1990 and 2000)", "Sales fell sharply in 2010."],
      ["Present perfect", "past to now (since, for, so far, recently, over the last decade); experience with no time given", "Prices have risen since 2010."],
      ["Past perfect", "an action before another past time", "By 2010, the figure had doubled."],
      ["Past continuous", "background action in a story (Speaking Part 2)", "I was walking home when it started to rain."],
      ["Future: will / be going to / be predicted to", "predictions and projections", "The population will reach 9 billion. / It is projected to rise."],
    ] },
    { type: "h", text: "Past simple or present perfect?" },
    { type: "p", text: "Ask: is the time finished? If the sentence contains a finished time (yesterday, in 2015, last year, when I was a child, ago), use the past simple. If the period continues up to now (since 2015, for ten years, in recent years, so far), use the present perfect. Bengali uses one form for both in many contexts, so check every 'have + past participle' for a finished-time word." },
    { type: "h", text: "Tenses in Task 1" },
    { type: "list", items: [
      "Past dates only: past simple throughout ('rose', 'remained'), with past perfect after 'by + year'.",
      "No dates, or a present situation: present simple ('accounts for', 'is higher than').",
      "Future dates: 'will', 'is expected to', 'is projected to', or future perfect after 'by 2050' ('will have doubled').",
      "Processes and diagrams: present simple, often passive ('the bottles are sorted').",
    ] },
    { type: "tip", text: "State verbs describe conditions, not actions, and are not normally used in continuous forms: know, believe, understand, agree, belong, own, need, prefer, want, seem, consist, depend. Say 'I agree', not 'I am agreeing'." },
    { type: "example", text: "Speaking Part 2 story: 'I was studying for my exams (background) when my cousin called (event). He had just returned from Malaysia (earlier past), so we decided to meet (next event).' Three past forms, each chosen for a reason, show range." },
    { type: "p", text: "For unreal wishes and hypothetical situations in the present, English uses a past form: 'I wish I had more time', 'It is time the government acted'." },
  ],
  examples: [
    { wrong: "I have visited Cox's Bazar last year.", right: "I visited Cox's Bazar last year.", why: "'Last year' is a finished time, so the past simple is required." },
    { wrong: "The price of oil is increasing since 2015.", right: "The price of oil has been increasing since 2015.", why: "'Since + starting point' needs a present perfect form." },
    { wrong: "I am agreeing with this opinion.", right: "I agree with this opinion.", why: "'Agree' is a state verb and is not used in the continuous." },
    { wrong: "In 1990 the figure stands at 20% and then rises to 35% in 2000.", right: "In 1990 the figure stood at 20% and then rose to 35% in 2000.", why: "The dates are in the past, so the report must use past tenses consistently." },
    { wrong: "When I reached the station, the train already left.", right: "When I reached the station, the train had already left.", why: "The train left before I arrived, so the earlier action takes the past perfect." },
    { wrong: "I am living in Dhaka for ten years.", right: "I have lived in Dhaka for ten years.", why: "A situation that started in the past and continues now takes the present perfect (simple or continuous)." },
  ],
  questions: [
    tns.mc(1, "Choose the correct option: 'The population ___ from 5 million in 1990 to 8 million in 2010.'", ["rose", "has risen", "rises", "is rising"], "rose", "Both dates are in the past and the period is finished, so the past simple is used."),
    tns.sc(2, "Write the correct form of the verb in brackets: 'Since 2000, the use of mobile phones ___ (increase) dramatically.'", ["has increased", "has been increasing"], "'Since 2000' links the past to now, so a present perfect form is needed; 'use' is singular, so 'has'."),
    tns.mc(3, "Choose the correct option: 'I ___ for this company for five years, and I still enjoy it.'", ["have worked", "am working", "work", "worked"], "have worked", "The situation began in the past and continues now ('still'), so the present perfect is used with 'for'."),
    tns.mc(4, "Which sentence is correct?", ["I have visited Cox's Bazar last year.", "I visited Cox's Bazar last year.", "I had visit Cox's Bazar last year.", "I was visit Cox's Bazar last year."], "I visited Cox's Bazar last year.", "A finished time expression (last year) requires the past simple, not the present perfect."),
    tns.sc(5, "Write the correct future form of the verb in brackets: 'According to the projection, by 2050 the population ___ (reach) 10 billion.'", ["will reach", "will have reached"], "A future projection takes 'will'; with 'by + future time' the future perfect is also correct."),
    tns.mc(6, "Choose the correct option: 'By the time the police arrived, the thieves ___.'", ["had escaped", "have escaped", "escape", "were escape"], "had escaped", "The escape happened before another past event, so the past perfect is used."),
    tns.ec(7, "One word in this sentence is wrong. Write the correct word only: 'In 2015, sales rise sharply to 5 million units.'", ["rose"], "'In 2015' is a finished past time, so the irregular past simple 'rose' is needed."),
    tns.mc(8, "Choose the correct option: 'Water ___ at 100 degrees Celsius at sea level.'", ["boils", "is boiling", "boiled", "has boiled"], "boils", "Scientific facts and general truths take the present simple."),
    tns.sc(9, "Write the correct form of the verb in brackets: 'I wish I ___ (live) closer to my office, but I cannot afford to move.'", ["lived"], "After 'wish', a past form expresses an unreal present situation."),
    tns.mc(10, "Choose the correct option: 'While I ___ for the bus, it started to rain.'", ["was waiting", "waited", "have waited", "am waiting"], "was waiting", "The past continuous describes a background action that was in progress when another event happened."),
  ],
};

// ───────────────────────── 5. Relative clauses ─────────────────────────

const rel = builder("relative-clauses", "grammar.relative-clauses");

const relativeClauses: GrammarTopic = {
  id: "relative-clauses",
  title: "Relative clauses",
  tag: "grammar.relative-clauses",
  explanation: [
    { type: "p", text: "Relative clauses let you add information to a noun inside the same sentence, which is one of the simplest ways to produce the 'complex structures' that band 7 requires. Bengali builds these ideas differently (with 'je ... she' correlative pairs), which leads to two typical errors in English: repeating the pronoun ('the man who I met him') and choosing the wrong relative word." },
    { type: "table", headers: ["Relative word", "Refers to", "Example"], rows: [
      ["who", "people (subject or object)", "Students who study abroad become more independent."],
      ["which", "things and ideas", "Policies which reduce car use are popular."],
      ["that", "people or things, defining clauses only", "The measures that were introduced failed."],
      ["whose", "possession (people or things)", "Children whose parents read to them learn faster."],
      ["where", "places", "Cities where housing is cheap attract young workers."],
      ["when", "times", "The 1990s was a decade when incomes rose quickly."],
      ["why", "after 'reason'", "This is the reason why many people emigrate."],
    ] },
    { type: "h", text: "Defining and non-defining clauses" },
    { type: "list", items: [
      "A defining clause tells us which person or thing we mean. No commas; 'that' is possible. 'People who exercise regularly live longer.' (not all people)",
      "A non-defining clause adds extra information about something already identified. Commas on both sides; 'that' is NOT possible. 'My father, who exercises regularly, is very healthy.'",
      "A comma + 'which' can refer to the whole previous clause: 'Rents have doubled, which has forced many families to move.' This is a very useful structure for explaining results in Task 2.",
    ] },
    { type: "tip", text: "Never repeat the noun as a pronoun inside the relative clause. The relative word already does that job: 'the book which I bought' (not 'which I bought it'); 'the city where I was born' (not 'where I was born there')." },
    { type: "h", text: "Reduced relative clauses" },
    { type: "p", text: "For concise academic writing, a relative clause can often be shortened to a participle: 'people who live in cities' becomes 'people living in cities' (active, -ing); 'the data which were collected in 2020' becomes 'the data collected in 2020' (passive, past participle)." },
    { type: "example", text: "Prepositions: formal writing places the preposition before 'which/whom' ('the area in which they live', 'the people with whom she works'); speech keeps it at the end ('the area they live in'). Do not use both: 'the area in which they live in' is wrong." },
    { type: "p", text: "'Where' replaces 'in which / at which'. If the clause needs a subject or object, use 'which', not 'where': 'the city which I visited' (visit needs an object) but 'the city where I studied'." },
  ],
  examples: [
    { wrong: "The man who I met him yesterday is a doctor.", right: "The man who I met yesterday is a doctor.", why: "The relative pronoun 'who' already stands for 'him'; do not repeat the object." },
    { wrong: "People which live in cities are more stressed.", right: "People who live in cities are more stressed.", why: "Use 'who' (or 'that') for people; 'which' is for things." },
    { wrong: "Dhaka, that is the capital of Bangladesh, is densely populated.", right: "Dhaka, which is the capital of Bangladesh, is densely populated.", why: "'That' cannot be used in a non-defining clause (the kind with commas)." },
    { wrong: "Students who their parents are rich can study abroad.", right: "Students whose parents are rich can study abroad.", why: "Possession is shown by 'whose', not 'who their'." },
    { wrong: "The city where I visited last year was very clean.", right: "The city which I visited last year was very clean.", why: "'Visit' needs a direct object, so the relative pronoun is 'which/that'. 'Where' is used only when it means 'in which'." },
    { wrong: "Many factories release smoke, that causes air pollution.", right: "Many factories release smoke, which causes air pollution.", why: "After a comma, use 'which' to add a comment on the noun or on the whole clause." },
  ],
  questions: [
    rel.mc(1, "Choose the correct option: 'People ___ work from home save time on commuting.'", ["who", "which", "whom", "whose"], "who", "The clause needs a subject referring to people, so 'who' is used."),
    rel.sc(2, "Write the one missing word: 'Students ___ parents are well educated tend to do better at school.'", ["whose"], "'Whose' shows possession: the students' parents."),
    rel.mc(3, "Choose the correct option: 'My hometown, ___ is in the north of the country, is famous for tea.'", ["which", "that", "where", "what"], "which", "This is a non-defining clause (with commas) about a thing and the clause needs a subject, so only 'which' is possible."),
    rel.ec(4, "One word in this sentence is wrong. Write one correct word to replace it: 'The book who I borrowed from the library was very useful.'", ["which", "that"], "'Who' is only for people. For things in a defining clause use 'which' or 'that'."),
    rel.mc(5, "Choose the correct option: 'This is the village ___ I grew up.'", ["where", "which", "that", "when"], "where", "'Where' means 'in which' and is used when the clause already has its subject and verb (I grew up)."),
    rel.mc(6, "Which sentence is correctly punctuated and means that only some children are at risk?", ["Children, who eat too much sugar, are at risk of obesity.", "Children who eat too much sugar are at risk of obesity.", "Children who eat too much sugar, are at risk of obesity.", "Children, who eat too much sugar are at risk of obesity."], "Children who eat too much sugar are at risk of obesity.", "A defining clause identifies which children are meant and takes no commas. With two commas the sentence would claim that all children eat too much sugar."),
    rel.sc(7, "Write one word that correctly completes the sentence: 'The main reason ___ people move to cities is to find work.'", ["why", "that"], "After 'reason' the relative word is 'why' (or 'that'), not 'because' or 'which'."),
    rel.mc(8, "Which sentence is correct?", ["The man which I met him yesterday is a doctor.", "The man who I met yesterday is a doctor.", "The man whom I met him yesterday is a doctor.", "The man what I met yesterday is a doctor."], "The man who I met yesterday is a doctor.", "Use 'who/whom/that' for people and do not repeat the object pronoun 'him'."),
    rel.mc(9, "Choose the correct option: 'The government introduced a new tax, ___ angered many voters.'", ["which", "that", "what", "it"], "which", "Comma + 'which' comments on the whole previous clause. 'That' cannot follow a comma here, and 'it' would create a comma splice."),
    rel.ec(10, "One word in this sentence is wrong. Write the correct word only: 'The woman who son won the prize was very proud.'", ["whose"], "The son belongs to the woman, so the possessive relative 'whose' is required."),
  ],
};

// ───────────────────────── 6. Complex sentences ─────────────────────────

const cpx = builder("complex-sentences", "grammar.complex-sentences");

const complexSentences: GrammarTopic = {
  id: "complex-sentences",
  title: "Complex sentences: subordination and linking",
  tag: "grammar.complex-sentences",
  explanation: [
    { type: "p", text: "A complex sentence joins a main clause to one or more dependent clauses. Band 7 requires 'a variety of complex structures' with 'frequent error-free sentences', so the aim is not long sentences but accurate ones of different types: concession, reason, purpose, condition, result and time." },
    { type: "table", headers: ["Meaning", "+ clause (subject + verb)", "+ noun / -ing"], rows: [
      ["Concession", "although, even though, though, while, whereas", "despite, in spite of"],
      ["Reason", "because, since, as", "because of, due to, owing to"],
      ["Purpose", "so that", "in order to / so as to + verb"],
      ["Result", "so ... that, such ... that", "resulting in, leading to"],
      ["Condition", "if, unless, provided that, as long as", "in case of, without"],
      ["Time", "when, while, once, as soon as, until, before, after", "during, before / after + -ing"],
    ] },
    { type: "h", text: "The 'although ... but' problem" },
    { type: "p", text: "In Bengali 'jodio ... tobuo / kintu' come as a pair, so learners write 'Although it is expensive, but it is popular.' English uses only one linker: either 'Although it is expensive, it is popular' or 'It is expensive, but it is popular.' The same applies to 'because ... so'." },
    { type: "list", items: [
      "'Despite' and 'in spite of' are followed by a noun or -ing form, never a clause: 'despite the cost', 'despite being expensive', 'despite the fact that it is expensive'.",
      "'However', 'therefore', 'nevertheless' and 'moreover' are adverbs, not conjunctions. They cannot join two clauses with only a comma: use a full stop or semicolon before them and a comma after.",
      "When the dependent clause comes first, put a comma after it. When it comes second, a comma is usually not needed: 'Because rents are high, people leave.' / 'People leave because rents are high.'",
    ] },
    { type: "h", text: "Structures that show range" },
    { type: "list", items: [
      "Participle clauses: 'Built in 1995, the bridge now carries 50,000 vehicles a day.' / 'Having finished school, many young people move to the capital.' The subject of both parts must be the same.",
      "Inversion after negative openers: 'Not only does exercise improve health, but it also reduces stress.' / 'Rarely do governments admit their mistakes.'",
      "Noun clauses: 'What worries parents most is the cost.' / 'Whether this policy will work remains unclear.'",
      "Cleft sentences for emphasis: 'It is the poorest families who suffer most.'",
    ] },
    { type: "tip", text: "Do not start with a participle that has no logical subject. 'Walking to school, the rain started' says the rain was walking. Correct: 'Walking to school, I was caught in the rain.'" },
    { type: "example", text: "Simple: 'Public transport is cheap. Many people still drive.' Complex: 'Although public transport is cheap, many people still drive because it is unreliable.' One sentence now shows concession and reason." },
  ],
  examples: [
    { wrong: "Although the rent is high, but many people want to live in the centre.", right: "Although the rent is high, many people want to live in the centre.", why: "Use 'although' or 'but', not both." },
    { wrong: "Despite the government invested heavily, the problem remains.", right: "Although the government invested heavily, the problem remains.", why: "'Despite' cannot be followed by a clause. Alternative: 'Despite heavy government investment, ...'." },
    { wrong: "Because of the roads are narrow, traffic moves slowly.", right: "Because the roads are narrow, traffic moves slowly.", why: "'Because' + clause; 'because of' + noun ('because of the narrow roads')." },
    { wrong: "Not only exercise improves health, but also it reduces stress.", right: "Not only does exercise improve health, but it also reduces stress.", why: "When 'not only' begins the sentence, the auxiliary comes before the subject (inversion)." },
    { wrong: "Parents work long hours so that to earn more money.", right: "Parents work long hours in order to earn more money.", why: "'So that' is followed by a clause ('so that they can earn'); 'in order to' is followed by a verb." },
    { wrong: "Walking through the old town, many historic buildings can be seen.", right: "Walking through the old town, visitors can see many historic buildings.", why: "The subject of the main clause must be the one doing the action in the participle clause." },
  ],
  questions: [
    cpx.mc(1, "Choose the correct option: '___ online courses are convenient, they lack face-to-face interaction.'", ["Although", "Despite", "However", "But"], "Although", "A concession followed by a clause needs a subordinating conjunction. 'Despite' needs a noun, and 'however' cannot join two clauses."),
    cpx.mc(2, "Choose the correct option: '___ the high cost, many families send their children to private schools.'", ["Despite", "Although", "Even though", "However"], "Despite", "'The high cost' is a noun phrase, so a preposition (despite) is needed, not a conjunction."),
    cpx.sc(3, "Write the one missing word: 'Not only ___ exercise improve physical health, but it also reduces stress.'", ["does"], "After an initial 'not only', subject and auxiliary are inverted: 'does exercise improve'."),
    cpx.mc(4, "Which sentence is correct?", ["Although the rent is high, but many people still want to live in the centre.", "Although the rent is high, many people still want to live in the centre.", "Although the rent is high, however many people still want to live in the centre.", "Although the rent is high. Many people still want to live in the centre."], "Although the rent is high, many people still want to live in the centre.", "'Although' already links the clauses, so 'but' or 'however' must not be added, and the although-clause cannot stand alone as a sentence."),
    cpx.mc(5, "Choose the correct option: 'Many people moved to the city ___ they could find better jobs.'", ["so that", "in order to", "because of", "so as to"], "so that", "Purpose + clause (they could find) requires 'so that'. 'In order to' and 'so as to' need a bare verb."),
    cpx.sc(6, "Write the one missing word: 'In spite ___ the heavy rain, the match continued.'", ["of"], "The fixed three-word preposition is 'in spite of' (but 'despite' takes no 'of')."),
    cpx.mc(7, "Choose the correct option: '___ in 1995, the bridge now carries 50,000 vehicles a day.'", ["Built", "Building", "Having build", "To build"], "Built", "The bridge was built (passive), so the past participle is used in the reduced clause."),
    cpx.ec(8, "The first word of this sentence is wrong. Write one correct word to replace it: 'Despite he was ill, he went to work.'", ["although", "though"], "'He was ill' is a clause, so a conjunction (although/though) is needed; 'despite' takes a noun or -ing form."),
    cpx.mc(9, "Choose the correct option: 'Unemployment is rising; ___, the government has cut spending on training.'", ["nevertheless", "although", "despite", "whereas"], "nevertheless", "After a semicolon and before a comma, a linking adverb is needed. The others are a conjunction or preposition and cannot be used in this position."),
    cpx.mc(10, "Choose the correct option: '___ the government invests in public transport, congestion will continue to get worse.'", ["Unless", "If", "Although", "So that"], "Unless", "'Unless' means 'if ... not': congestion will worsen if the government does not invest."),
  ],
};

// ───────────────────────── 7. Conditionals ─────────────────────────

const cond = builder("conditionals", "grammar.conditionals");

const conditionals: GrammarTopic = {
  id: "conditionals",
  title: "Conditionals",
  tag: "grammar.conditionals",
  explanation: [
    { type: "p", text: "Conditionals are essential in Task 2 for proposing solutions and predicting results ('If fares were lower, more people would use buses') and in Speaking Part 3 for speculating. The most common error among Bengali speakers is putting 'will' or 'would' in the if-clause, because Bengali marks the future in both halves of the sentence." },
    { type: "table", headers: ["Type", "If-clause", "Main clause", "Use"], rows: [
      ["Zero", "present simple", "present simple", "General truths: If demand rises, prices increase."],
      ["First", "present simple", "will / can / may + verb", "Real future possibility: If the tax is introduced, sales will fall."],
      ["Second", "past simple", "would / could / might + verb", "Unreal or unlikely present/future: If I were the minister, I would ban plastic bags."],
      ["Third", "past perfect", "would have + past participle", "Unreal past: If the city had planned better, the floods would not have happened."],
      ["Mixed", "past perfect", "would + verb", "Past condition, present result: If I had studied medicine, I would be a doctor now."],
    ] },
    { type: "h", text: "Key rules" },
    { type: "list", items: [
      "No 'will' or 'would' in the if-clause: 'If the government invests' (not 'will invest'); 'If I had known' (not 'would have known').",
      "In the second conditional, 'were' is preferred for all persons in formal writing: 'If I were', 'If it were'.",
      "When the if-clause comes first, put a comma after it. No comma is needed when it comes second.",
      "'Unless' = 'if ... not'. Do not add another negative: 'Unless we act' (not 'Unless we do not act').",
    ] },
    { type: "h", text: "Choosing between first and second conditional in essays" },
    { type: "p", text: "Use the first conditional for results you consider likely ('If cities continue to grow, housing will become more expensive'). Use the second for proposals that are hypothetical or not yet happening ('If governments taxed sugary drinks, consumption would fall'). The second conditional also sounds more tentative and academic." },
    { type: "list", items: [
      "Alternatives to 'if': provided (that), as long as, on condition that, supposing, otherwise, in case.",
      "Formal inversion without 'if': 'Had the warning been given earlier, lives would have been saved.' / 'Were taxes to rise, spending would fall.' / 'Should you need help, contact the office.'",
    ] },
    { type: "tip", text: "In Speaking, 'If I had the chance, I would...' and 'If I hadn't moved to the city, I wouldn't have met...' are natural ways to show second and third conditionals when the examiner asks about preferences or the past." },
    { type: "example", text: "Task 2 solution sentence: 'If employers allowed staff to work from home two days a week, rush-hour traffic would fall considerably, which would in turn reduce emissions.'" },
  ],
  examples: [
    { wrong: "If the government will ban cars in the centre, pollution will decrease.", right: "If the government bans cars in the centre, pollution will decrease.", why: "The if-clause of a first conditional uses the present simple, not 'will'." },
    { wrong: "If I would have more time, I would learn Japanese.", right: "If I had more time, I would learn Japanese.", why: "Second conditional: past simple in the if-clause; 'would' appears only in the main clause." },
    { wrong: "If I studied harder last year, I would have passed.", right: "If I had studied harder last year, I would have passed.", why: "An unreal past condition needs the past perfect in the if-clause." },
    { wrong: "Unless the government does not act, the situation will get worse.", right: "Unless the government acts, the situation will get worse.", why: "'Unless' already contains the negative meaning." },
    { wrong: "If people recycle more, there would be less waste.", right: "If people recycled more, there would be less waste.", why: "Do not mix first-conditional and second-conditional forms; 'would' pairs with the past simple." },
    { wrong: "If I was knowing the answer, I would tell you.", right: "If I knew the answer, I would tell you.", why: "'Know' is a state verb, so the simple form is used." },
  ],
  questions: [
    cond.mc(1, "Choose the correct option: 'If governments ___ more in public transport, congestion would fall.'", ["invested", "invest", "will invest", "would invest"], "invested", "'Would fall' in the main clause shows a second conditional, which needs the past simple in the if-clause."),
    cond.sc(2, "Write the correct form of the verb in brackets (one word): 'If I ___ (be) the mayor of this city, I would build more parks.'", ["were", "was"], "Second conditional uses the past form; 'were' is preferred in formal English for all persons, though 'was' is heard in speech."),
    cond.mc(3, "Choose the correct option: 'If you heat ice, it ___.'", ["melts", "would melt", "melted", "had melted"], "melts", "A scientific fact takes the zero conditional: present simple in both clauses."),
    cond.sc(4, "Complete the sentence with 'will' and the verb in brackets (two words): 'If we do not act now, sea levels ___ (rise) even further.'", ["will rise"], "First conditional: present simple in the if-clause, 'will + verb' in the main clause."),
    cond.mc(5, "Choose the correct option: 'If I had studied harder, I ___ the exam.'", ["would have passed", "would pass", "had passed", "will pass"], "would have passed", "Third conditional: past perfect in the if-clause and 'would have + past participle' for the unreal past result."),
    cond.ec(6, "In this sentence the words 'will ban' are wrong. Write the one-word verb form that should replace them: 'If the government will ban cars in the centre, pollution will decrease.'", ["bans"], "The if-clause of a first conditional takes the present simple; 'government' is singular, so 'bans'."),
    cond.mc(7, "Choose the correct option: '___ the government acts quickly, the situation will get worse.'", ["Unless", "If", "Provided", "As long as"], "Unless", "The result is negative, so the condition must mean 'if the government does not act': unless."),
    cond.mc(8, "Choose the correct option: 'Had the company invested earlier, it ___ bankrupt.'", ["would not have gone", "will not go", "did not go", "would not go"], "would not have gone", "'Had the company invested' is an inverted third conditional (= if the company had invested), so the result is 'would not have gone'."),
    cond.sc(9, "Complete the sentence with the correct form of the verb in brackets (two words): 'If she had left home earlier, she would ___ (catch) the train.'", ["have caught"], "Third conditional result: would + have + past participle (caught)."),
    cond.mc(10, "Choose the correct option: 'If I had accepted that job five years ago, I ___ in London now.'", ["would be living", "would have lived", "will live", "lived"], "would be living", "A mixed conditional: a past unreal condition with a present result ('now') takes 'would + verb'."),
  ],
};

// ───────────────────────── 8. Comparatives ─────────────────────────

const cmp = builder("comparatives", "grammar.comparatives");

const comparatives: GrammarTopic = {
  id: "comparatives",
  title: "Comparatives and superlatives",
  tag: "grammar.comparatives",
  explanation: [
    { type: "p", text: "Task 1 asks you to 'make comparisons where relevant', so comparative structures directly affect your Task Achievement score as well as your grammar score. Bengali forms comparisons with 'cheye' and 'shobcheye' without changing the adjective, which is why double comparatives ('more better') and missing 'than' are so common." },
    { type: "table", headers: ["Adjective type", "Comparative", "Superlative"], rows: [
      ["One syllable (high, large, big)", "higher, larger, bigger", "the highest, the largest, the biggest"],
      ["Two syllables ending in -y (easy, busy)", "easier, busier", "the easiest, the busiest"],
      ["Two or more syllables (common, expensive)", "more common, more expensive", "the most common, the most expensive"],
      ["Irregular", "better, worse, further, less, more", "the best, the worst, the furthest, the least, the most"],
      ["Adverbs in -ly (rapidly)", "more rapidly", "the most rapidly"],
    ] },
    { type: "list", items: [
      "Never combine both forms: 'more higher', 'most easiest' and 'more better' are always wrong.",
      "Comparatives take 'than' (not 'then', 'from' or 'to'): 'higher than'. Exceptions with 'to': superior to, inferior to, prefer A to B, similar to.",
      "Use 'fewer' with countable plurals (fewer cars) and 'less' with uncountable nouns (less traffic).",
      "Compare like with like, using 'that of / those of': 'The population of India is larger than that of Brazil.'",
    ] },
    { type: "h", text: "Showing the size of a difference" },
    { type: "table", headers: ["Size", "Modifier + comparative"], rows: [
      ["Large", "much, far, considerably, significantly, substantially (higher)"],
      ["Small", "slightly, marginally, a little (higher)"],
      ["Exact", "twice as high as; three times as many as; 10% higher than; half as much as"],
      ["Superlative", "by far the largest; the second highest; one of the most common + plural noun"],
    ] },
    { type: "tip", text: "'Very' cannot modify a comparative. Write 'much higher' or 'far higher', not 'very higher'." },
    { type: "h", text: "Other comparison structures" },
    { type: "list", items: [
      "as + adjective + as: 'Rail travel was almost as popular as bus travel.' / not as ... as: 'Wages are not as high as in the capital.'",
      "the + comparative, the + comparative: 'The more people earn, the more they spend.'",
      "whereas / while / in contrast / compared with: 'Men preferred football, whereas women favoured tennis.'",
      "the same as, similar to, different from: 'The figure for 2010 was the same as that for 2000.'",
    ] },
    { type: "example", text: "Task 1: 'At 45%, the proportion of graduates in Country A was by far the highest, almost three times as high as that of Country C, while the figures for B and D were broadly similar.'" },
  ],
  examples: [
    { wrong: "Living in a city is more better than living in a village.", right: "Living in a city is better than living in a village.", why: "'Better' is already comparative; do not add 'more'." },
    { wrong: "The population of China is bigger than Japan.", right: "The population of China is bigger than that of Japan.", why: "The comparison is between two populations, not between a population and a country." },
    { wrong: "There are less students in rural schools.", right: "There are fewer students in rural schools.", why: "'Students' is a countable plural noun, so 'fewer' is used." },
    { wrong: "The figure for 2020 was very higher than the figure for 2010.", right: "The figure for 2020 was much higher than the figure for 2010.", why: "Comparatives are strengthened with 'much', 'far' or 'considerably', not 'very'." },
    { wrong: "Dhaka is one of the most crowded city in the world.", right: "Dhaka is one of the most crowded cities in the world.", why: "'One of the + superlative' is followed by a plural noun." },
    { wrong: "Private cars were twice popular than buses.", right: "Private cars were twice as popular as buses.", why: "Multiples use 'twice / three times as + adjective + as'." },
  ],
  questions: [
    cmp.mc(1, "Choose the correct option: 'The cost of living in the capital is ___ than in rural areas.'", ["much higher", "more higher", "much high", "very higher"], "much higher", "'High' is a one-syllable adjective, so the comparative is 'higher'; it is strengthened by 'much', never by 'more' or 'very'."),
    cmp.ec(2, "One word in this sentence is wrong. Write the correct word only: 'Fewer people travelled by train then by bus in 2010.'", ["than"], "Comparatives are followed by 'than'; 'then' is a time word."),
    cmp.sc(3, "Write the correct form of the adjective in brackets (two words): 'Dhaka is one of the ___ (crowded) cities in the world.'", ["most crowded"], "'One of the' is followed by a superlative; 'crowded' forms it with 'most'."),
    cmp.mc(4, "Choose the correct option: 'The more people exercise, ___ they become.'", ["the healthier", "healthier", "the more healthy than", "the healthiest"], "the healthier", "The pattern is 'the + comparative ..., the + comparative ...'."),
    cmp.mc(5, "Choose the correct option: 'There were ___ cars on the road in 1990 than in 2020.'", ["fewer", "less", "lesser", "few"], "fewer", "'Cars' is a countable plural noun, so 'fewer' is the correct comparative."),
    cmp.sc(6, "Write the one missing word: 'Petrol is twice ___ expensive as it was ten years ago.'", ["as"], "Multiples use the structure 'twice as + adjective + as'."),
    cmp.mc(7, "Choose the correct option: 'The figure for Japan was ___ that for Korea.'", ["similar to", "similar with", "same to", "similar as"], "similar to", "'Similar' takes 'to'; 'same' needs 'the same as'."),
    cmp.mc(8, "Which sentence is correct?", ["The population of India is larger than Bangladesh.", "The population of India is larger than that of Bangladesh.", "The population of India is larger than those of Bangladesh.", "The population of India is more large than Bangladesh."], "The population of India is larger than that of Bangladesh.", "Compare like with like: 'that of' replaces the singular noun 'the population'."),
    cmp.sc(9, "Write the correct form of the adjective in brackets (one word): 'Air quality in the city is getting ___ (bad) every year.'", ["worse"], "'Bad' has the irregular comparative 'worse'."),
    cmp.mc(10, "Choose the correct option: 'By far ___ proportion of household spending went on food.'", ["the largest", "the larger", "largest", "the most large"], "the largest", "'By far' strengthens a superlative, which needs 'the'; 'large' takes -est, not 'most'."),
  ],
};

// ───────────────────────── 9. Punctuation ─────────────────────────

const pun = builder("punctuation", "grammar.punctuation");

const punctuation: GrammarTopic = {
  id: "punctuation",
  title: "Punctuation",
  tag: "grammar.punctuation",
  explanation: [
    { type: "p", text: "Punctuation is assessed as part of Grammatical Range and Accuracy. At band 7 the descriptor expects 'good control of grammar and punctuation'. You only need to master full stops, commas, apostrophes and (optionally) semicolons and colons; exclamation marks, dashes and brackets are best avoided in academic essays." },
    { type: "h", text: "Commas: the five uses that matter" },
    { type: "list", items: [
      "After an introductory word, phrase or dependent clause: 'However, ...', 'In recent years, ...', 'Although cars are convenient, they pollute the air.'",
      "Before a coordinating conjunction (and, but, so, or, yet) that joins two complete clauses: 'Fares rose, so passenger numbers fell.'",
      "Around extra (non-defining) information: 'Solar power, which is now cheaper than coal, is spreading fast.'",
      "Between items in a list: 'food, housing and transport'.",
      "Around linking adverbs in mid-sentence: 'Many people, however, disagree.'",
    ] },
    { type: "h", text: "Where NOT to put a comma" },
    { type: "list", items: [
      "Between a subject and its verb: 'The main cause of the problem, is traffic' is wrong.",
      "Before 'that' in reported statements: 'Many people believe, that...' is wrong.",
      "Before 'because' in most sentences: 'People leave because rents are high.'",
      "Between two complete sentences with no conjunction (a comma splice; see the run-on sentences topic).",
    ] },
    { type: "table", headers: ["Mark", "Use", "Example"], rows: [
      ["Apostrophe + s", "possession (singular; irregular plural)", "the government's policy; children's health"],
      ["s + apostrophe", "possession (regular plural)", "students' results; parents' income"],
      ["Apostrophe in contractions", "avoid in academic writing", "do not (not don't); it is (not it's)"],
      ["Semicolon", "joins two closely related complete sentences", "Wages rose; prices rose faster."],
      ["Colon", "introduces a list or explanation after a complete clause", "There are two causes: poverty and poor planning."],
    ] },
    { type: "tip", text: "its = belonging to it ('the city and its suburbs'); it's = it is. their = belonging to them; there = place or 'there is'; they're = they are. No apostrophe in ordinary plurals or decades: 'students', 'the 1990s'." },
    { type: "example", text: "'Online shopping is convenient; however, it has damaged many local shops.' The semicolon closes the first complete clause, and a comma follows the linking adverb." },
    { type: "p", text: "Capital letters are part of punctuation too: begin every sentence with one and use them for names of countries, nationalities, languages, months and days (Bangladesh, Bengali, English, March, Friday), but not for seasons or school subjects in general (summer, history)." },
  ],
  examples: [
    { wrong: "Although cars are convenient they cause pollution.", right: "Although cars are convenient, they cause pollution.", why: "A dependent clause at the beginning of a sentence is followed by a comma." },
    { wrong: "The governments policy affects childrens' education.", right: "The government's policy affects children's education.", why: "Singular possession takes 's; 'children' is an irregular plural, so it also takes 's." },
    { wrong: "The city has lost it's green spaces.", right: "The city has lost its green spaces.", why: "The possessive 'its' has no apostrophe; 'it's' means 'it is'." },
    { wrong: "Many people believe, that technology makes life easier.", right: "Many people believe that technology makes life easier.", why: "English does not put a comma before a 'that' clause after verbs of saying or thinking." },
    { wrong: "There are three main causes, pollution, overfishing and climate change.", right: "There are three main causes: pollution, overfishing and climate change.", why: "A colon introduces a list after a complete clause." },
    { wrong: "My brother who lives in Sylhet is a teacher. (I have only one brother.)", right: "My brother, who lives in Sylhet, is a teacher.", why: "The information is extra, not identifying, so the clause is enclosed by two commas." },
  ],
  questions: [
    pun.mc(1, "Which sentence is correctly punctuated?", ["Online shopping is convenient, however, it harms local shops.", "Online shopping is convenient; however, it harms local shops.", "Online shopping is convenient however, it harms local shops.", "Online shopping is convenient, however it harms local shops."], "Online shopping is convenient; however, it harms local shops.", "'However' is an adverb and cannot join two sentences with commas alone. A semicolon (or full stop) is needed before it and a comma after it."),
    pun.mc(2, "Choose the correct option: 'The ___ decision to close the factory affected all its employees.'", ["company's", "companys", "companies", "companys'"], "company's", "Possession by one company is shown with apostrophe + s."),
    pun.sc(3, "Write the correct word, 'its' or 'it's': 'The city has lost most of ___ green spaces.'", ["its"], "The possessive determiner 'its' has no apostrophe; 'it's' is short for 'it is' or 'it has'."),
    pun.mc(4, "Which sentence is correctly punctuated?", ["Although cars are convenient they pollute the air.", "Although, cars are convenient they pollute the air.", "Although cars are convenient, they pollute the air.", "Although cars are convenient; they pollute the air."], "Although cars are convenient, they pollute the air.", "A comma follows a dependent clause that begins the sentence. There is no comma after 'although', and a semicolon cannot separate a dependent clause from its main clause."),
    pun.mc(5, "Which sentence is correctly punctuated?", ["The survey covered three countries: Japan, Brazil and Kenya.", "The survey covered three countries; Japan, Brazil and Kenya.", "The survey covered: three countries Japan, Brazil and Kenya.", "The survey covered three countries, Japan Brazil and Kenya."], "The survey covered three countries: Japan, Brazil and Kenya.", "A colon introduces a list after a complete clause, and commas separate the items."),
    pun.mc(6, "The speaker has only one brother. Which sentence is correctly punctuated?", ["My brother who lives in Sylhet, is a teacher.", "My brother, who lives in Sylhet is a teacher.", "My brother, who lives in Sylhet, is a teacher.", "My brother who, lives in Sylhet, is a teacher."], "My brother, who lives in Sylhet, is a teacher.", "A non-defining relative clause gives extra information and needs a comma on both sides."),
    pun.sc(7, "Write the correct word, 'their', 'there' or 'they're': 'Many parents worry about ___ children's safety online.'", ["their"], "'Their' is the possessive form; 'there' refers to place or existence, and 'they're' means 'they are'."),
    pun.mc(8, "Choose the correct option: 'Advertising has a strong influence on ___ eating habits.'", ["children's", "childrens'", "childrens", "childrens's"], "children's", "'Children' is already plural, so possession is formed with apostrophe + s."),
    pun.mc(9, "Which sentence uses the semicolon correctly?", ["Wages rose slowly; prices rose much faster.", "Wages rose slowly; but prices rose much faster.", "Although wages rose slowly; prices rose much faster.", "Wages rose; slowly and prices rose much faster."], "Wages rose slowly; prices rose much faster.", "A semicolon joins two complete, closely related sentences without a conjunction."),
    pun.ec(10, "One word in this sentence is wrongly punctuated. Write the correct form of that word only: 'Many student's work part-time to pay their tuition fees.'", ["students"], "An ordinary plural noun takes no apostrophe; 'student's' would mean 'belonging to one student'."),
  ],
};

// ───────────────────────── 10. Sentence fragments ─────────────────────────

const frag = builder("sentence-fragments", "grammar.fragments-run-ons");

const sentenceFragments: GrammarTopic = {
  id: "sentence-fragments",
  title: "Sentence fragments",
  tag: "grammar.fragments-run-ons",
  explanation: [
    { type: "p", text: "A fragment is a group of words punctuated as a sentence that cannot stand alone. Every written English sentence needs a subject and a finite verb (a verb that shows tense) in a main clause. Bengali regularly omits the verb 'to be' in the present ('She a doctor') and allows the subject to be dropped, so fragments are a natural transfer error." },
    { type: "h", text: "The three-part test" },
    { type: "list", items: [
      "Is there a subject? ('Is very important to save water' has none: add 'It'.)",
      "Is there a finite verb? ('Many people moving to cities' has only an -ing form: write 'are moving' or 'move'.)",
      "Can the clause stand alone? ('Because fares are high.' begins with a subordinator and needs a main clause.)",
    ] },
    { type: "table", headers: ["Fragment type", "Fragment", "Complete sentence"], rows: [
      ["Dependent clause alone", "Because public transport is unreliable.", "Many people drive because public transport is unreliable."],
      ["-ing phrase alone", "Leading to higher unemployment.", "This leads to higher unemployment. / ..., leading to higher unemployment."],
      ["Example alone", "For example, cars and motorbikes.", "For example, cars and motorbikes produce harmful gases."],
      ["Relative clause alone", "Which means that prices rise.", "Demand increases, which means that prices rise."],
      ["Missing 'be'", "The main reason poverty.", "The main reason is poverty."],
      ["Missing subject", "Is clear that action is needed.", "It is clear that action is needed."],
    ] },
    { type: "h", text: "Dummy subjects: it and there" },
    { type: "p", text: "English uses 'it' and 'there' as empty subjects where Bengali needs none: 'It is difficult to find a job', 'There are several reasons for this'. Leaving them out produces a fragment." },
    { type: "tip", text: "'Such as', 'for example', 'especially', 'whereas', 'which' and 'because' are the words that most often begin fragments in IELTS essays. If a sentence starts with one of them, check that a full main clause follows or attach it to the previous sentence." },
    { type: "example", text: "Fragment pair: 'Governments should invest in clean energy. Such as solar and wind power.' Repaired: 'Governments should invest in clean energy, such as solar and wind power.'" },
    { type: "p", text: "Fragments are acceptable in natural speech ('Where do you live?' 'In Dhaka.'), so they are not a problem in the Speaking test. In Writing, however, each one is counted as a grammatical error." },
  ],
  examples: [
    { wrong: "Because many people cannot afford private healthcare.", right: "Many people rely on public hospitals because they cannot afford private healthcare.", why: "A because-clause is dependent and must be attached to a main clause." },
    { wrong: "Many young people moving to cities in search of work.", right: "Many young people are moving to cities in search of work.", why: "An -ing form alone is not a finite verb; add the auxiliary 'are' or use 'move'." },
    { wrong: "Is very difficult to learn a language without practice.", right: "It is very difficult to learn a language without practice.", why: "Every English clause needs a subject; here the dummy subject 'it' is required." },
    { wrong: "The main cause of obesity fast food.", right: "The main cause of obesity is fast food.", why: "English cannot omit the linking verb 'be'." },
    { wrong: "There are many problems in big cities. For example, traffic congestion and air pollution.", right: "There are many problems in big cities, for example traffic congestion and air pollution.", why: "A list of examples has no verb, so it must be joined to the previous sentence." },
    { wrong: "Although the government has built new roads.", right: "Although the government has built new roads, congestion has not improved.", why: "An although-clause needs a main clause to complete the contrast." },
  ],
  questions: [
    frag.mc(1, "Which of these is a complete sentence?", ["Because the cost of living is rising.", "The cost of living is rising.", "The rising cost of living in major cities.", "Rising every year in major cities."], "The cost of living is rising.", "It has a subject (the cost of living) and a finite verb (is rising) and does not begin with a subordinator."),
    frag.mc(2, "Which of these is a sentence fragment?", ["Prices rose sharply.", "It is clear that action is needed.", "Which has led to a rise in crime.", "There are two main reasons for this."], "Which has led to a rise in crime.", "A relative clause beginning with 'which' cannot stand alone as a statement; it must follow the clause it comments on."),
    frag.mc(3, "Choose the best correction: 'Because public transport is unreliable. Many people drive to work.'", ["Because public transport is unreliable, many people drive to work.", "Because public transport is unreliable; many people drive to work.", "Because public transport is unreliable, so many people drive to work.", "Because of public transport is unreliable, many people drive to work."], "Because public transport is unreliable, many people drive to work.", "The dependent because-clause is joined to the main clause with a comma. A semicolon cannot follow a dependent clause, 'because ... so' doubles the linker, and 'because of' needs a noun."),
    frag.sc(4, "Write the one missing word: 'There ___ several reasons for this trend.'", ["are"], "The sentence has no finite verb. After 'there', the verb agrees with the plural noun 'reasons'."),
    frag.mc(5, "Which of these is a sentence fragment?", ["For example, the rise of online shopping.", "For example, online shopping has grown rapidly.", "Online shopping, for example, has grown rapidly.", "One example is the rise of online shopping."], "For example, the rise of online shopping.", "After 'for example' there is only a noun phrase and no finite verb."),
    frag.mc(6, "Choose the best correction of the fragment 'Many people moving to cities for work.'", ["Many people are moving to cities for work.", "Many people who moving to cities for work.", "Many people to move to cities for work.", "Many people, moving to cities for work."], "Many people are moving to cities for work.", "Adding the auxiliary 'are' creates a finite verb (present continuous)."),
    frag.ec(7, "One word in this fragment is wrong. Write the one correct word that makes it a complete sentence: 'The government being responsible for public health.'", ["is"], "'Being' is a non-finite form. A statement needs a finite verb: 'The government is responsible for public health.'"),
    frag.mc(8, "Choose the best way to join these: 'Demand for housing has increased. Which means that rents have risen.'", ["Demand for housing has increased, which means that rents have risen.", "Demand for housing has increased; which means that rents have risen.", "Demand for housing has increased which, means that rents have risen.", "Demand for housing has increased. That which means rents have risen."], "Demand for housing has increased, which means that rents have risen.", "A comment clause with 'which' is attached to the previous clause with a comma."),
    frag.sc(9, "Write the one missing word: '___ is important to protect wildlife for future generations.'", ["it"], "English needs the dummy subject 'it' before 'is + adjective + to-infinitive'."),
    frag.mc(10, "Which of these is a complete sentence?", ["Such as solar and wind power.", "Especially in developing countries.", "Whereas older people prefer newspapers.", "Older people prefer newspapers."], "Older people prefer newspapers.", "It is the only option with a subject and finite verb that is not introduced by a word requiring another clause."),
  ],
};

// ───────────────────────── 11. Run-on sentences ─────────────────────────

const run = builder("run-on-sentences", "grammar.fragments-run-ons");

const runOnSentences: GrammarTopic = {
  id: "run-on-sentences",
  title: "Run-on sentences and comma splices",
  tag: "grammar.fragments-run-ons",
  explanation: [
    { type: "p", text: "A run-on is the opposite of a fragment: two or more complete sentences pushed together without correct punctuation or a linking word. A 'fused sentence' has nothing between them; a 'comma splice' has only a comma. In Bengali writing a comma can link full clauses more freely, so comma splices are extremely common in essays by Bengali speakers." },
    { type: "example", text: "Fused: 'Tourism creates jobs it also raises prices.' Comma splice: 'Tourism creates jobs, it also raises prices.' Both are errors." },
    { type: "h", text: "Four ways to repair a run-on" },
    { type: "table", headers: ["Method", "Example"], rows: [
      ["Full stop", "Tourism creates jobs. It also raises prices."],
      ["Semicolon (closely related ideas)", "Tourism creates jobs; it also raises prices."],
      ["Comma + coordinating conjunction (for, and, nor, but, or, yet, so)", "Tourism creates jobs, but it also raises prices."],
      ["Subordinating conjunction", "Although tourism creates jobs, it also raises prices."],
    ] },
    { type: "h", text: "Linking adverbs are not conjunctions" },
    { type: "p", text: "'However', 'therefore', 'moreover', 'furthermore', 'consequently', 'as a result', 'for example' and 'then' cannot join two sentences with a comma. Write 'Fares are high. Therefore, many people drive.' or 'Fares are high; therefore, many people drive.' but never 'Fares are high, therefore many people drive.'" },
    { type: "list", items: [
      "Test: can the words on each side of the comma stand alone as a sentence? If both can, and there is no conjunction, you have a comma splice.",
      "Pronoun subjects (it, they, this, he, she) after a comma are a warning sign: 'The policy failed, it was too expensive.'",
      "A long sentence is not automatically a run-on, and a short one can be: 'Prices rose, wages fell' is a comma splice in formal writing.",
    ] },
    { type: "tip", text: "In the exam, when you are unsure, choose the full stop. Two short, correct sentences score better than one long, incorrectly joined one. Then add range by joining some pairs with 'although', 'because', 'which' or 'while'." },
    { type: "p", text: "Avoid the opposite problem too: endless chains of 'and ... and ... so ... because'. If a sentence has more than three clauses, split it. Clear sentence boundaries also help Coherence and Cohesion." },
  ],
  examples: [
    { wrong: "Many people live in cities, they face problems such as pollution.", right: "Many people live in cities, where they face problems such as pollution.", why: "A comma alone cannot join two sentences. A relative word, a conjunction or a full stop is needed." },
    { wrong: "Education is expensive, however it is a good investment.", right: "Education is expensive; however, it is a good investment.", why: "'However' is an adverb, so the first sentence must end with a semicolon or full stop." },
    { wrong: "The internet is useful it gives access to information.", right: "The internet is useful because it gives access to information.", why: "Two complete clauses with nothing between them form a fused sentence; here a subordinator shows the reason." },
    { wrong: "Fuel prices increased, therefore people used public transport more.", right: "Fuel prices increased. Therefore, people used public transport more.", why: "'Therefore' cannot follow a comma to link sentences. (Or: '..., so people used public transport more.')" },
    { wrong: "Some people prefer to work from home, others prefer the office.", right: "Some people prefer to work from home, whereas others prefer the office.", why: "The contrast between two full clauses needs a conjunction such as 'whereas', 'while' or 'but'." },
    { wrong: "The government built a new road, this reduced travel time.", right: "The government built a new road, which reduced travel time.", why: "'This' starts a new sentence; 'which' turns the second clause into a relative clause that can follow a comma." },
  ],
  questions: [
    run.mc(1, "Which sentence contains a comma splice?", ["Rents are rising, so many families are leaving the city.", "Rents are rising, many families are leaving the city.", "Because rents are rising, many families are leaving the city.", "Rents are rising; many families are leaving the city."], "Rents are rising, many families are leaving the city.", "Two complete sentences are joined by a comma alone, with no conjunction."),
    run.mc(2, "Choose the best correction: 'Smoking is harmful it causes lung disease.'", ["Smoking is harmful, it causes lung disease.", "Smoking is harmful because it causes lung disease.", "Smoking is harmful, however it causes lung disease.", "Smoking is harmful which it causes lung disease."], "Smoking is harmful because it causes lung disease.", "The fused sentence is repaired with a subordinating conjunction that shows the reason. A comma alone, or a comma with 'however', still leaves a run-on."),
    run.sc(3, "Write the one missing word, a coordinating conjunction that shows contrast: 'Cars are convenient, ___ they cause a great deal of pollution.'", ["but", "yet"], "A comma plus a coordinating conjunction can join two complete clauses; 'but' or 'yet' expresses contrast."),
    run.mc(4, "Which sentence is correctly punctuated?", ["The policy was popular, however, it was too expensive.", "The policy was popular however it was too expensive.", "The policy was popular. However, it was too expensive.", "The policy was popular, however it was too expensive."], "The policy was popular. However, it was too expensive.", "A linking adverb such as 'however' begins a new sentence (or follows a semicolon) and is followed by a comma."),
    run.mc(5, "Which word can correctly fill the gap? 'Fares are high, ___ many people prefer to drive.'", ["so", "therefore", "consequently", "thus"], "so", "Only a coordinating conjunction can join two clauses after a comma. 'Therefore', 'consequently' and 'thus' are adverbs and would create a comma splice."),
    run.ec(6, "The punctuation mark after 'jobs' is wrong. Without changing any words or capital letters, write the one punctuation mark that should replace it: 'Tourism creates jobs, it also raises prices.'", [";"], "Two closely related complete sentences can be joined by a semicolon. A full stop would also work but would require a capital letter."),
    run.mc(7, "Which of these is a fused (run-on) sentence?", ["Children learn quickly. They copy what they see.", "Children learn quickly they copy what they see.", "Children learn quickly because they copy what they see.", "Children, who copy what they see, learn quickly."], "Children learn quickly they copy what they see.", "Two independent clauses are written together with no punctuation and no linking word."),
    run.mc(8, "Choose the best correction: 'The government built a new road, this reduced travel time.'", ["The government built a new road, which reduced travel time.", "The government built a new road, that reduced travel time.", "The government built a new road this reduced travel time.", "The government built a new road, then this reduced travel time."], "The government built a new road, which reduced travel time.", "Replacing 'this' with 'which' makes the second clause a relative clause, which can follow a comma. 'That' cannot be used after a comma in this way."),
    run.mc(9, "Which sentence is NOT a run-on?", ["Online learning is flexible, students can study at any time.", "Online learning is flexible, for example students can study at any time.", "Online learning is flexible; for example, students can study at any time.", "Online learning is flexible students can study at any time."], "Online learning is flexible; for example, students can study at any time.", "'For example' is not a conjunction, so the first clause must end with a semicolon or a full stop."),
    run.mc(10, "Choose the best option to fill the gap: 'Some people prefer living in cities, ___ others prefer the countryside.'", ["whereas", "however", "in contrast", "on the other hand"], "whereas", "'Whereas' is a subordinating conjunction and can join two clauses after a comma. The other options are adverbials and would need a full stop or semicolon before them."),
  ],
};

// ───────────────────────── 12. Academic sentence construction ─────────────────────────

const acad = builder("academic-sentence-construction", "grammar.academic-style");

const academicSentenceConstruction: GrammarTopic = {
  id: "academic-sentence-construction",
  title: "Academic sentence construction",
  tag: "grammar.academic-style",
  explanation: [
    { type: "p", text: "Academic style in IELTS does not mean long words. It means sentences that are precise, impersonal where appropriate, cautious about claims, and tightly connected. These features raise both your Lexical Resource and your Grammatical Range scores in Writing Task 1 and Task 2." },
    { type: "h", text: "1. Nominalisation: turn verbs and adjectives into nouns" },
    { type: "p", text: "Noun phrases pack information densely and let you link ideas. Spoken style: 'People are using cars more, so the air is getting dirtier.' Academic style: 'The increase in car use has led to a deterioration in air quality.' Do not overdo it: one or two nominalised sentences per paragraph is enough." },
    { type: "table", headers: ["Verb / adjective", "Noun", "Typical pattern"], rows: [
      ["increase, rise, decline", "an increase, a rise, a decline", "a sharp rise in + noun"],
      ["reduce", "reduction", "a reduction in / the reduction of"],
      ["develop", "development", "the development of"],
      ["consume", "consumption", "the consumption of"],
      ["able, likely, important", "ability, likelihood, importance", "the importance of + -ing"],
      ["fail, grow, lose", "failure, growth, loss", "the failure to + verb; growth in; the loss of"],
    ] },
    { type: "h", text: "2. Hedging: be cautious" },
    { type: "list", items: [
      "Modal verbs: may, might, can, could ('This may lead to...').",
      "Verbs: tend to, appear to, seem to, suggest ('Children tend to copy adults').",
      "Adverbs and quantifiers: generally, often, in many cases, to some extent, most, many, some.",
      "Avoid absolute claims: 'always', 'never', 'everyone', 'all', 'definitely', 'it is a fact that'.",
    ] },
    { type: "h", text: "3. Passive and impersonal structures" },
    { type: "p", text: "Use the passive when the action matters more than the person doing it: 'The data were collected in 2019', 'More schools should be built'. Useful impersonal frames: 'It is often argued that...', 'It is widely believed that...', 'There is evidence that...'. Your own opinion can still be stated directly with 'I believe' or 'In my view'." },
    { type: "list", items: [
      "Parallel structure: items joined by 'and', 'or', 'both ... and', 'not only ... but also' must have the same grammatical form: 'to build roads, (to) train teachers and (to) reduce fees'.",
      "Formal vocabulary and full forms: 'children' not 'kids', 'many' not 'a lot of', 'do not' not 'don't', no 'etc.' or 'and so on', no rhetorical exclamation marks.",
      "Clear reference: begin sentences with 'This + summary noun' to connect ideas: 'This trend...', 'This approach...', 'These measures...'.",
    ] },
    { type: "tip", text: "A reliable Task 2 body sentence follows the pattern claim + reason + result: 'Subsidising public transport would reduce congestion because more commuters would leave their cars at home, which in turn would lower emissions.'" },
  ],
  examples: [
    { wrong: "Kids these days are on their phones all the time.", right: "Many children today spend a considerable amount of time on their phones.", why: "'Kids', 'these days' and 'all the time' are conversational and exaggerated; the revision is formal and hedged." },
    { wrong: "Everyone knows that fast food always causes obesity.", right: "Fast food is widely regarded as a major contributor to obesity.", why: "Absolute claims ('everyone', 'always') cannot be supported; an impersonal passive and a hedged noun phrase sound more academic." },
    { wrong: "The government should build schools, training teachers and to reduce fees.", right: "The government should build schools, train teachers and reduce fees.", why: "Items in a list must be parallel: three bare infinitives after 'should'." },
    { wrong: "People are using more plastic, so there's more rubbish in the sea.", right: "The growth in plastic consumption has increased the amount of waste in the oceans.", why: "Nominalisation ('the growth in plastic consumption') creates a concise subject, and the contraction is removed." },
    { wrong: "There are a lot of reasons for this, like poverty, unemployment, etc.", right: "There are several reasons for this, such as poverty and unemployment.", why: "'A lot of', 'like' (for examples) and 'etc.' are informal; use 'several/many', 'such as', and a complete list." },
    { wrong: "They did a survey and they found that most people didn't recycle.", right: "A survey was conducted, and it was found that most respondents did not recycle.", why: "The passive removes the vague 'they', and the full form 'did not' replaces the contraction." },
  ],
  questions: [
    acad.mc(1, "Which word is most appropriate in an academic essay? 'Many ___ spend more than three hours a day online.'", ["kids", "children", "youngsters", "little ones"], "children", "'Children' is neutral and formal; the other options are conversational."),
    acad.mc(2, "Which sentence is the best academic version of 'People are buying more cars, so the roads are more crowded'?", ["The increase in car ownership has led to greater congestion.", "People buy more and more cars, so roads get really crowded.", "More cars are bought by people, so crowded roads.", "Car buying is going up a lot and the roads are packed."], "The increase in car ownership has led to greater congestion.", "It uses nominalisation (the increase in car ownership, congestion) and a precise cause-effect verb, with no informal words."),
    acad.mc(3, "Choose the most appropriately cautious option: 'Watching violent films ___ contribute to aggressive behaviour in some children.'", ["may", "always does", "will definitely", "must surely"], "may", "Academic writing hedges claims that cannot be proved; 'may' shows possibility without overstating."),
    acad.sc(4, "Write the past simple passive form of the verb in brackets (two words): 'The data ___ (collect) from 500 households in 2019.'", ["were collected", "was collected"], "The passive focuses on the action rather than the researcher. 'Data' is traditionally plural ('were') but is also widely used as a singular mass noun ('was')."),
    acad.mc(5, "Which sentence is most appropriate for an academic essay?", ["It's obvious that governments can't solve this alone.", "Governments cannot solve this problem alone.", "Governments can't fix this thing by themselves!", "No way can governments sort this out on their own."], "Governments cannot solve this problem alone.", "Academic writing avoids contractions, vague nouns ('thing'), exclamation marks and colloquial phrases."),
    acad.mc(6, "Choose the correct linking phrase: 'Tourism brings income to local communities. ___, it can damage the natural environment.'", ["On the other hand", "On other hand", "In the other hand", "At the other hand"], "On the other hand", "The fixed phrase is 'on the other hand', with 'on' and 'the'."),
    acad.ec(7, "One word in this sentence breaks the parallel structure. Write the correct form of that word only: 'This essay will discuss both views and gives my own opinion.'", ["give"], "Both verbs depend on 'will', so they must both be bare infinitives: 'will discuss ... and give'."),
    acad.mc(8, "Choose the option that keeps the structure parallel: 'The government should build more schools, train more teachers and ___.'", ["reduce class sizes", "reducing class sizes", "to reduce class sizes", "class sizes should be reduced"], "reduce class sizes", "All three items follow 'should' and must be bare infinitives: build, train, reduce."),
    acad.sc(9, "Write the noun form of the verb in brackets (one word): 'The ___ (reduce) of carbon emissions should be a priority for every government.'", ["reduction"], "Nominalisation: the verb 'reduce' becomes the noun 'reduction', followed by 'of'."),
    acad.mc(10, "Which sentence is most appropriate for a Task 2 essay?", ["There are a lot of bad things about social media, like bullying, etc.", "Social media has several drawbacks, such as online bullying and the spread of misinformation.", "Social media is totally bad because everyone gets bullied.", "Lots of people reckon social media is a nightmare."], "Social media has several drawbacks, such as online bullying and the spread of misinformation.", "It uses precise nouns, 'several' and 'such as' instead of 'a lot of', 'things', 'like' and 'etc.', and avoids exaggeration."),
  ],
};

export const grammarTopics: GrammarTopic[] = [
  articles,
  prepositions,
  subjectVerbAgreement,
  verbTense,
  relativeClauses,
  complexSentences,
  conditionals,
  comparatives,
  punctuation,
  sentenceFragments,
  runOnSentences,
  academicSentenceConstruction,
];
