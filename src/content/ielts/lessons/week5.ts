import type { Lesson } from "../../types";

const YNNG = ["YES", "NO", "NOT GIVEN"];

const SLEEP_RESEARCHERS = ["Helena Brandt", "Tomas Okafor", "Mei-Ling Zhou"];
const SLEEP_ENDINGS = [
  "remembered more than those who had stayed awake.",
  "were not the species with the biggest brains.",
  "were tested only on the following morning.",
  "produced more waste products during the day.",
  "had the greatest need to search for food.",
];
const PARAS_AF = ["A", "B", "C", "D", "E", "F"];
const PARAS_AE = ["A", "B", "C", "D", "E"];
const FARMING_RESEARCHERS = ["Ingrid Halvorsen", "Rafael Mendes", "Priya Nair", "David Achterberg"];
const MAP_AG = ["A", "B", "C", "D", "E", "F", "G"];
const MAP_AI = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
const ICE_BANK = ["habit", "hygiene", "cost", "weather", "transport", "storage", "advertising", "machinery", "luxury"];

export const week5: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w5d1",
    week: 5,
    day: 1,
    title: "Complex passages: argument structure, writer's stance and Yes/No/Not Given",
    skill: "reading",
    minutes: 120,
    objective:
      "Map the argument of a dense discursive passage, separate the writer's own claims from views the writer merely reports, and answer Yes/No/Not Given questions on those claims accurately.",
    concept: [
      {
        type: "p",
        text: "By week 5 you can find information quickly; what costs marks now is argument. The third passage of an Academic Reading test is usually the most demanding: it is often a discursive text in which a writer evaluates other people's ideas and advances a view of their own. To answer Yes/No/Not Given questions on such a text you must know, at every point, WHOSE opinion you are reading.",
      },
      { type: "h", text: "Map the argument, not the topic" },
      {
        type: "p",
        text: "On your first read (three minutes at most), label the job each paragraph does rather than what it is about. Dense arguments are built from a small set of moves:",
      },
      {
        type: "list",
        items: [
          "Received view: what 'many people', 'advocates' or 'the traditional account' believe. The writer is reporting, not agreeing.",
          "Concession: 'admittedly', 'it is true that', 'I have some sympathy with'. The writer grants a point before limiting it.",
          "Turn: 'however', 'yet', 'it would be a mistake to'. What follows the turn is normally the writer's own claim.",
          "Support: evidence, examples or analogies offered for that claim.",
          "Qualification and conclusion: 'none of this means', 'the lesson is narrower'. The final position is often more moderate than the middle of the text suggests.",
        ],
      },
      { type: "h", text: "Stance signals" },
      {
        type: "table",
        headers: ["Signal", "Examples", "What it tells you"],
        rows: [
          ["Endorsing adverbs", "rightly, convincingly, understandably", "The writer agrees with the idea being reported"],
          ["Distancing language", "so-called, supposedly, 'it is often assumed', 'advocates claim'", "The writer is about to question the idea"],
          ["Hedging", "may, tend to, arguably, in some cases", "The claim is limited; a statement that makes it absolute will not match"],
          ["First-person markers", "in my view, I would argue, I suspect", "A direct statement of the writer's opinion"],
          ["Evaluative adjectives", "flawed, persuasive, naive, worthwhile", "A judgement packed into a single word"],
        ],
      },
      { type: "h", text: "Yes / No / Not Given on claims" },
      {
        type: "p",
        text: "YNNG tests the views or claims of the writer; TFNG tests factual information. The logic is the same, but in YNNG the classic trap is attribution: a statement may accurately describe what the advocates in paragraph 2 believe and still be NO, because the writer rejects that belief.",
      },
      {
        type: "list",
        items: [
          "Underline the claim in the statement, including its strength (all, mainly, never, more than).",
          "Locate the matching part of the text; the statements follow the order of the passage.",
          "Ask whose view the sentence expresses. If it is a reported view, find the writer's reaction to it.",
          "YES = the writer's view agrees. NO = the writer's view contradicts it. NOT GIVEN = the writer gives no view on this exact point, even if the topic is mentioned.",
        ],
      },
      {
        type: "tip",
        text: "Test for NOT GIVEN: try to finish the sentence 'The writer says the opposite, because the text states...'. If you cannot quote anything, and you cannot quote agreement either, the answer is NOT GIVEN. Never use what you know about the world.",
      },
      {
        type: "example",
        text: "Text: 'Supporters insist that homework builds discipline. The evidence for younger children, however, is thin.' Statement: 'Homework develops discipline in young children.' This is the supporters' claim; the writer doubts it ('thin'), so the answer is NO, not YES.",
      },
      {
        type: "p",
        text: "Comparisons and causes are the commonest sources of NOT GIVEN. If the text mentions two things but never ranks them, a statement that one is 'more effective' or 'more expensive' than the other can be neither confirmed nor contradicted.",
      },
    ],
    workedExamples: [
      {
        title: "Reported view versus writer's view",
        body: "Text: 'It is widely believed that frequent testing raises standards, and politicians of every party have acted on that belief. Yet the countries that test their pupils most often are not, on the whole, the ones whose pupils perform best, and I see little reason to think that weighing a child more often makes it grow.'\n\nStatement: Regular testing is an effective way of improving educational standards.",
        explanation:
          "Answer: NO. 'It is widely believed' marks a received view, and 'Yet' is the turn. The writer's own position follows: the most-tested countries are 'not ... the ones whose pupils perform best', and the weighing analogy ('I see little reason to think') shows open disagreement. A reader who stops at the first clause would wrongly choose YES.",
      },
      {
        title: "NO or NOT GIVEN?",
        body: "Same text. Statement 1: Politicians from different parties disagree about the value of testing. Statement 2: Testing pupils frequently is more expensive than other reforms.",
        explanation:
          "Statement 1 is NO: 'politicians of every party have acted on that belief', so they share the belief; the text states the opposite of 'disagree'. Statement 2 is NOT GIVEN: cost is never mentioned and testing is never compared with 'other reforms'. You may think it is true or false, but you cannot quote a single word for either answer.",
      },
      {
        title: "Strength of claim",
        body: "Text: 'Bilingual schooling may, in some circumstances, delay early reading by a few months, although the delay has generally vanished by the age of ten.'\n\nStatement: Bilingual schooling damages children's reading ability.",
        explanation:
          "Answer: NO. The writer's claim is heavily hedged ('may', 'in some circumstances', 'a few months') and then cancelled ('has generally vanished'). The statement turns a temporary, possible delay into permanent damage, which contradicts the writer's view. Always compare the strength of the statement with the strength of the text.",
      },
    ],
    guided: [
      {
        id: "w5d1-g1",
        title: "Guided practice: The Limits of Nudging",
        instructions:
          "Read the passage. First label each paragraph with its function (received view, turn, support, qualification). Then decide whether statements 1-5 agree with the claims of the writer: YES, NO or NOT GIVEN. Question 6 is multiple choice.",
        passage: `Over the past two decades, governments have embraced the 'nudge': a small change in the way choices are presented that steers people towards better decisions without forbidding anything. Enrolling employees in pension schemes automatically, while leaving them free to opt out, is the standard example, and its success is not in doubt. Participation rates in such schemes have risen sharply wherever the default has been reversed.

It would be a mistake, however, to conclude from this single triumph that nudging is a general remedy for social problems. Advocates frequently cite laboratory studies in which rearranging a cafeteria or rewording a letter produced striking changes in behaviour. What they mention less often is that these effects tend to shrink, sometimes to nothing, when the same interventions are repeated on a national scale. The enthusiasm of the early literature, in my view, owed more to the selective publication of positive results than to the power of the technique itself.

A more serious objection concerns what nudges displace. Because they are cheap and politically painless, they are attractive to ministers who wish to appear active without confronting powerful interests. A reminder printed on an energy bill costs almost nothing; a tax on carbon costs votes. There is a real danger, then, that the nudge becomes a substitute for the harder measures that problems such as climate change actually demand, rather than a complement to them.

None of this means that behavioural insights should be abandoned. Designing forms that people can understand, and defaults that serve their interests, is simply good administration. But the claim that gentle prompts can replace regulation, taxation and public investment has not survived contact with the evidence, and those who continue to make it are, I suspect, attracted less by the science than by the low price.`,
        questions: [
          {
            id: "w5d1-g1-q1",
            type: "yes-no-not-given",
            prompt: "Automatic enrolment in pension schemes has been effective.",
            options: YNNG,
            answer: ["YES"],
            explanation:
              "The writer says of automatic enrolment that 'its success is not in doubt' and that participation rates 'have risen sharply'. This is the writer's own endorsement, so YES.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-g1-q2",
            type: "yes-no-not-given",
            prompt: "Early research on nudging gave an exaggerated impression of how well it works.",
            options: YNNG,
            answer: ["YES"],
            explanation:
              "'The enthusiasm of the early literature, in my view, owed more to the selective publication of positive results than to the power of the technique itself.' 'In my view' marks the writer's claim that the early picture was inflated.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-g1-q3",
            type: "yes-no-not-given",
            prompt: "Laboratory studies of nudging are usually paid for by governments.",
            options: YNNG,
            answer: ["NOT GIVEN"],
            explanation:
              "Laboratory studies are mentioned ('Advocates frequently cite laboratory studies'), but nothing is said about who funds them. The topic appears; the claim does not.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-g1-q4",
            type: "yes-no-not-given",
            prompt: "Nudges are costly for governments to introduce.",
            options: YNNG,
            answer: ["NO"],
            explanation:
              "The writer states the opposite: nudges are 'cheap and politically painless' and a reminder on a bill 'costs almost nothing'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-g1-q5",
            type: "yes-no-not-given",
            prompt: "Governments should stop applying behavioural insights to public administration.",
            options: YNNG,
            answer: ["NO"],
            explanation:
              "The final paragraph is a qualification: 'None of this means that behavioural insights should be abandoned'; good forms and defaults are 'simply good administration'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-g1-q6",
            type: "multiple-choice",
            prompt: "Which statement best summarises the writer's overall position?",
            options: [
              "Nudging has failed and should be replaced entirely by taxation.",
              "Nudging is valuable in a limited role but cannot stand in for stronger policies.",
              "Nudging would succeed if more laboratory research were carried out.",
              "Nudging is unpopular with ministers because it loses votes.",
            ],
            answer: ["Nudging is valuable in a limited role but cannot stand in for stronger policies."],
            explanation:
              "The writer accepts the pension example and 'good administration' but rejects 'the claim that gentle prompts can replace regulation, taxation and public investment'. The first option is too extreme, the third is never suggested, and the fourth reverses the text (it is the carbon tax that 'costs votes').",
            tag: "reading.multiple-choice",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d1-i1",
        title: "Independent practice: Should Ancient Monuments Be Rebuilt?",
        instructions:
          "Allow 18 minutes. Questions 1-8: do the statements agree with the claims of the writer? Choose YES, NO or NOT GIVEN. Question 9: choose the correct option.",
        passage: `When a celebrated monument is destroyed by fire, earthquake or war, the demand to rebuild it exactly as it was is almost immediate. Politicians promise a faithful reconstruction, donors come forward, and the public, understandably, wishes to see a familiar skyline restored. Yet the assumption that a copy can recover what has been lost deserves closer examination than it usually receives.

The conservation profession has traditionally been hostile to reconstruction. Its guiding principle, formulated in the nineteenth century and repeated in international charters ever since, is that the value of an old building lies in its original fabric: the actual stones cut and laid by its makers. On this view a rebuilt tower is at best a full-size model and at worst a forgery, because it invites visitors to admire as ancient something that is in fact new. I have some sympathy with this position, but it rests on a narrower idea of authenticity than its defenders admit.

Consider the great timber temples of Japan, some of which have been dismantled and rebuilt at regular intervals for more than a thousand years. Almost no original material survives in them, yet nobody seriously describes them as fakes. What has been preserved is not the timber but the knowledge: the carpentry techniques, the rituals and the design, handed from one generation of craftsmen to the next. Authenticity, in other words, can reside in a continuous practice as well as in a physical object. European theorists who dismiss reconstruction as deception are generalising from buildings of stone to the whole of human architecture.

This does not mean that every ruin should be rebuilt. Where a reconstruction is based on guesswork, because drawings and photographs are lacking, the result tells us more about the tastes of the rebuilders than about the past, and several heavily 'restored' castles of the nineteenth century are now regarded, rightly, as romantic inventions. Nor should rebuilding be used to erase uncomfortable history. A ruin left standing after a war can be a more honest memorial than a flawless replica which suggests that nothing happened.

The decisive question, I would argue, is not whether the materials are old but whether the community for whom the building matters has been allowed to decide. Experts are well placed to say what is technically possible and how reliable the evidence is. They are not specially qualified to judge what a damaged place means to the people who live beside it. Too often, however, such decisions have been taken by national governments eager for a symbol, or by international bodies applying a single doctrine, while residents were consulted late or not at all. A reconstruction that local people have chosen, documented openly so that new work is never passed off as old, seems to me entirely defensible. One imposed from above, however accurate, is a monument chiefly to those who commissioned it.`,
        questions: [
          {
            id: "w5d1-i1-q1",
            type: "yes-no-not-given",
            prompt: "It is unreasonable of the public to want a destroyed monument rebuilt.",
            options: YNNG,
            answer: ["NO"],
            explanation:
              "The writer says the public 'understandably' wishes to see the skyline restored. 'Understandably' is an endorsing adverb, which contradicts 'unreasonable'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q2",
            type: "yes-no-not-given",
            prompt: "The traditional conservation view depends on a limited understanding of authenticity.",
            options: YNNG,
            answer: ["YES"],
            explanation:
              "After the concession 'I have some sympathy with this position', the writer's claim is that 'it rests on a narrower idea of authenticity than its defenders admit'. 'Narrower' = 'limited'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q3",
            type: "yes-no-not-given",
            prompt: "Rebuilding a Japanese timber temple costs more than conserving a stone building.",
            options: YNNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The temples are discussed, but cost is never mentioned and no comparison of expense with stone buildings is made.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q4",
            type: "yes-no-not-given",
            prompt: "The periodically rebuilt Japanese temples should be considered genuine.",
            options: YNNG,
            answer: ["YES"],
            explanation:
              "'Nobody seriously describes them as fakes', and the writer concludes that 'Authenticity ... can reside in a continuous practice as well as in a physical object'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q5",
            type: "yes-no-not-given",
            prompt: "European theorists have based their conclusions on too narrow a range of buildings.",
            options: YNNG,
            answer: ["YES"],
            explanation:
              "They 'are generalising from buildings of stone to the whole of human architecture', that is, drawing a general rule from one type of building.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q6",
            type: "yes-no-not-given",
            prompt: "The nineteenth-century restorations of castles produced reliable copies of the originals.",
            options: YNNG,
            answer: ["NO"],
            explanation:
              "They 'are now regarded, rightly, as romantic inventions'. 'Rightly' shows that the writer shares the judgement that they were inventions, not reliable copies.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q7",
            type: "yes-no-not-given",
            prompt: "Ruins left after a war attract more visitors than rebuilt monuments.",
            options: YNNG,
            answer: ["NOT GIVEN"],
            explanation:
              "The writer says a ruin 'can be a more honest memorial' than a replica, but makes no claim about visitor numbers.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q8",
            type: "yes-no-not-given",
            prompt: "Experts are the people best qualified to decide what a damaged site means to its community.",
            options: YNNG,
            answer: ["NO"],
            explanation:
              "Experts can judge 'what is technically possible', but 'They are not specially qualified to judge what a damaged place means to the people who live beside it'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d1-i1-q9",
            type: "multiple-choice",
            prompt: "In the writer's view, what makes a reconstruction acceptable?",
            options: [
              "The use of materials as old as those in the original building.",
              "Approval by an international conservation body.",
              "A decision by the local community, with the new work honestly identified.",
              "A level of accuracy that makes the copy impossible to distinguish from the original.",
            ],
            answer: ["A decision by the local community, with the new work honestly identified."],
            explanation:
              "'A reconstruction that local people have chosen, documented openly so that new work is never passed off as old, seems to me entirely defensible.' Old materials are dismissed ('not whether the materials are old'), international bodies are criticised, and accuracy alone is insufficient ('however accurate').",
            tag: "reading.multiple-choice",
          },
        ],
      },
    ],
    errorReview: [
      "Answering YES because the statement matches a view the writer reports ('advocates claim...') but goes on to reject.",
      "Choosing NO when the text is merely silent: if you cannot quote contradicting words, the answer is NOT GIVEN.",
      "Ignoring hedges such as 'may' or 'in some cases' and accepting a statement that makes the claim absolute.",
      "Missing one-word stance markers ('rightly', 'understandably', 'so-called') that reveal the writer's judgement.",
      "Reading every sentence at the same speed instead of slowing down at turns such as 'however', 'yet' and 'none of this means'.",
      "Using outside knowledge to decide a comparison that the passage never makes.",
    ],
    completionCriteria: [
      "You labelled the function of every paragraph in both passages before answering.",
      "You scored at least 7 out of 9 on the independent set within 18 minutes.",
      "For every YES or NO answer you can point to the exact words of the writer that justify it.",
    ],
    tags: ["reading.ynng", "reading.writers-stance", "reading.multiple-choice"],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w5d2",
    week: 5,
    day: 2,
    title: "Inference, implied meaning and multiple choice",
    skill: "reading",
    minutes: 120,
    objective:
      "Draw only those inferences that the text makes necessary, and answer multiple-choice questions by predicting the answer first and then eliminating each attractive distractor for a stated reason.",
    concept: [
      {
        type: "p",
        text: "High-scoring readers lose most of their marks not on what a passage says but on what it implies. An inference in IELTS is not a guess or an opinion: it is a conclusion that the words of the text make unavoidable, even though the writer has not stated it in so many words.",
      },
      { type: "h", text: "The 'must be true' test" },
      {
        type: "p",
        text: "Ask of every candidate inference: given these sentences, MUST this be true, or is it only possible? 'The museum, once free, now charges ten pounds' lets you infer that entry has become more expensive. It does not let you infer that visitor numbers have fallen, however likely that seems.",
      },
      {
        type: "list",
        items: [
          "Implied contrast: 'once', 'no longer', 'at first', 'at least on paper' signal that the present or the reality is different.",
          "Implied attitude: word choice such as 'merely', 'so-called', 'neat', 'attractive story' reveals an evaluation without stating it.",
          "Implied cause: two facts placed side by side with 'as', 'since' or 'once' are being linked as cause and effect.",
          "Purpose of a detail: when a question asks why the writer mentions an example, the answer is the point the example supports, which is usually stated in the sentence before or after it.",
        ],
      },
      { type: "h", text: "A procedure for multiple choice" },
      {
        type: "list",
        items: [
          "Read the stem only, and underline what it actually asks (reason, result, attitude, purpose).",
          "Find the relevant lines; multiple-choice questions follow the order of the passage, except for a final question on the passage as a whole.",
          "Cover the options and answer in your own words.",
          "Now read the options and choose the one that matches your answer in meaning, not in vocabulary.",
          "Give a reason for rejecting each of the other options. If you cannot, you have not finished.",
        ],
      },
      { type: "h", text: "How distractors are built" },
      {
        type: "table",
        headers: ["Distractor type", "How it tempts you", "How to reject it"],
        rows: [
          ["Word match", "Repeats words from the passage", "Check whether the relationship between those words is the same"],
          ["True but irrelevant", "Stated in the passage, but answers a different question", "Re-read the stem: reason or result? whose view?"],
          ["Too strong", "Turns 'some' into 'all', 'may' into 'will'", "Compare the strength of the option with the text"],
          ["Reversed", "Swaps cause and effect, or the two sides of a comparison", "Identify who does what to whom"],
          ["Plausible outsider", "Sensible in real life but never mentioned", "No lines to quote means no mark"],
        ],
      },
      {
        type: "tip",
        text: "The correct option is almost always a paraphrase. An option that copies a striking phrase from the passage word for word deserves more suspicion, not less.",
      },
      {
        type: "example",
        text: "Text: 'The survey was repeated in 2019, this time with a sample large enough to be taken seriously.' Inference: the earlier sample was too small to be reliable. The writer never says so, but 'this time' and 'large enough to be taken seriously' leave no other reading.",
      },
      {
        type: "p",
        text: "When two options both seem right, one of them is normally a true statement that does not answer the stem. Return to the stem, not to the passage, to separate them.",
      },
      {
        type: "p",
        text: "Finally, budget your time. A multiple-choice question carries one mark, exactly like a one-word completion, yet it can swallow three minutes. Give each one about ninety seconds; if two options remain, choose, mark the question number and move on.",
      },
    ],
    workedExamples: [
      {
        title: "Inferring what is implied by a contrast",
        body: "Text: 'When the reservoir was completed, engineers promised that the valley would never flood again. The promise held for eleven years.'\n\nQuestion: What can be inferred about the valley?\nA. It has been flooded since the reservoir was built.\nB. The engineers were dishonest.\nC. The reservoir was badly constructed.\nD. Flooding there is now more frequent than before.",
        explanation:
          "Answer: A. 'The promise held for eleven years' can only mean that after eleven years it stopped holding: a flood occurred. B and C offer explanations the text does not give (a promise can fail without dishonesty or bad construction). D is too strong: one failure tells us nothing about frequency. Only A must be true.",
      },
      {
        title: "Eliminating a word-match distractor",
        body: "Text: 'Critics of the scheme pointed to its cost, but what finally persuaded the council to abandon it was a petition signed by a third of local residents.'\n\nQuestion: Why did the council drop the scheme?\nA. Because it was too expensive.\nB. Because of public opposition.\nC. Because critics signed a petition.\nD. Because a third of the council opposed it.",
        explanation:
          "Answer: B. 'What finally persuaded the council' identifies the reason: the residents' petition, paraphrased as 'public opposition'. A is true-but-irrelevant: cost was raised by critics, but it is not what persuaded the council. C and D recombine words from the text ('critics', 'petition', 'a third') into relationships the text does not state.",
      },
      {
        title: "Purpose of a detail",
        body: "Text: 'Forecasts of this kind have a poor record. In 1960 experts confidently predicted that by the end of the century the working week would have shrunk to twenty hours.'\n\nQuestion: The writer refers to the 1960 prediction in order to\nA. show that working hours have fallen.\nB. illustrate how unreliable such forecasts can be.\nC. criticise experts for working too little.\nD. suggest that a twenty-hour week is desirable.",
        explanation:
          "Answer: B. The example follows the general claim 'Forecasts of this kind have a poor record', so its purpose is to support that claim. 'Confidently' adds an ironic tone. A contradicts the implication, and C and D are not suggested anywhere.",
      },
    ],
    guided: [
      {
        id: "w5d2-g1",
        title: "Guided practice: The Changing Song of City Birds",
        instructions:
          "Read the passage, then answer questions 1-6. For each question, cover the options, answer in your own words, and only then choose. Write down why each rejected option is wrong.",
        passage: `Ornithologists first noticed in the early 2000s that great tits living in noisy European cities sang at a higher pitch than their relatives in nearby forests. The explanation seemed obvious: traffic produces a low rumble, and a bird that raises the frequency of its song is more likely to be heard above it. For several years this account was repeated in textbooks as a neat example of animals adapting to human environments.

Later work has complicated the picture. When researchers recorded the same individual birds at different times of day, they found that pitch rose and fell with the volume of traffic within minutes. A change that rapid cannot be genetic; the birds were adjusting their behaviour, much as a person raises their voice at a party. Moreover, some physiologists pointed out that when any animal vocalises more loudly, pitch tends to rise as a by-product. On this reading the birds are not choosing higher notes at all; they are simply shouting.

Whether this matters depends on what females prefer. In several species, low-pitched songs are associated with larger, healthier males, and playback experiments in quiet woodland show that females respond to them more readily. An urban male who is audible but sounds small may therefore gain a territory and lose a mate. Field data on actual breeding success in cities remain scarce, largely because nests in gardens and on buildings are difficult to monitor without the cooperation of hundreds of householders.

What the episode illustrates most clearly is how quickly an attractive story can harden into accepted fact. The original observation was sound. The interpretation placed upon it, however, ran well ahead of the evidence, and it took a decade of patient recording to show that the truth was at once less dramatic and more interesting.`,
        questions: [
          {
            id: "w5d2-g1-q1",
            type: "multiple-choice",
            prompt: "By saying that the early explanation 'was repeated in textbooks as a neat example', the writer implies that it",
            options: [
              "had been confirmed by several independent studies.",
              "was accepted more readily than it deserved to be.",
              "was written mainly by authors who were not specialists.",
              "applied to forest birds as well as city birds.",
            ],
            answer: ["was accepted more readily than it deserved to be."],
            explanation:
              "'Seemed obvious', 'repeated' and 'neat' prepare the next sentence, 'Later work has complicated the picture', and the final paragraph says the interpretation 'ran well ahead of the evidence'. Nothing is said about confirmation, about who wrote the textbooks, or about forest birds changing pitch.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-g1-q2",
            type: "multiple-choice",
            prompt: "The comparison with a person at a party is used to show that the change in pitch is",
            options: [
              "something that birds learn from one another.",
              "a sign that urban birds are under stress.",
              "an immediate response to conditions rather than an inherited trait.",
              "more common among sociable species.",
            ],
            answer: ["an immediate response to conditions rather than an inherited trait."],
            explanation:
              "The comparison follows 'A change that rapid cannot be genetic; the birds were adjusting their behaviour'. A person raising their voice does so at once and temporarily. Learning, stress and sociability are plausible outsiders that the text never mentions.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-g1-q3",
            type: "multiple-choice",
            prompt: "According to the physiologists mentioned in the second paragraph, the higher pitch of urban birds is",
            options: [
              "an automatic side effect of singing more loudly.",
              "a deliberate strategy for avoiding low-frequency noise.",
              "evidence that city birds are less healthy.",
              "unique to the great tit.",
            ],
            answer: ["an automatic side effect of singing more loudly."],
            explanation:
              "'When any animal vocalises more loudly, pitch tends to rise as a by-product ... the birds are not choosing higher notes at all; they are simply shouting.' 'By-product' = 'side effect'. The 'deliberate strategy' option is the earlier view that this paragraph rejects; 'any animal' rules out the last option.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w5d2-g1-q4",
            type: "multiple-choice",
            prompt: "What does the writer suggest about male birds in cities in the third paragraph?",
            options: [
              "They are physically smaller than males in woodland.",
              "They cannot be heard by females over the traffic.",
              "They are unable to defend a territory.",
              "Their songs may carry well yet be less appealing to females.",
            ],
            answer: ["Their songs may carry well yet be less appealing to females."],
            explanation:
              "'An urban male who is audible but sounds small may therefore gain a territory and lose a mate.' He 'sounds' small, which is not the same as being small (word-match trap); he is 'audible', and he may 'gain a territory', so the other three options contradict the text.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-g1-q5",
            type: "multiple-choice",
            prompt: "Why is there little information about how successfully city birds breed?",
            options: [
              "Researchers regard the question as unimportant.",
              "Observing the nests requires access to a large number of private homes.",
              "Few birds build nests in urban areas.",
              "Playback experiments cannot be carried out in noisy places.",
            ],
            answer: ["Observing the nests requires access to a large number of private homes."],
            explanation:
              "Data are scarce 'largely because nests in gardens and on buildings are difficult to monitor without the cooperation of hundreds of householders'. The paraphrase is 'access to a large number of private homes'. The other options are not stated.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w5d2-g1-q6",
            type: "multiple-choice",
            prompt: "What is the writer's overall view of the original research?",
            options: [
              "Its data were unreliable from the start.",
              "Its findings have now been shown to be completely false.",
              "Its observation was accurate but its conclusion was premature.",
              "It should have been published in more specialised journals.",
            ],
            answer: ["Its observation was accurate but its conclusion was premature."],
            explanation:
              "'The original observation was sound. The interpretation placed upon it, however, ran well ahead of the evidence.' 'Sound' rules out unreliable data; 'completely false' is too strong, since the birds do sing higher.",
            tag: "reading.inference",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d2-i1",
        title: "Independent practice: The Paradox of the Labour-Saving Home",
        instructions:
          "Allow 18 minutes. Choose the correct option for each question. Spend no more than 90 seconds on any single question before choosing and moving on.",
        passage: `Between 1920 and 1970, households in industrialised countries acquired an extraordinary range of machines: washing machines, vacuum cleaners, refrigerators, electric irons. Advertisers promised that these devices would liberate women from drudgery, and it seems self-evident that they did. A week's laundry that had once demanded a full day of boiling, scrubbing and wringing could be done while its owner attended to something else. Yet when historians examined time-use surveys from the period, they found something that manufacturers had not predicted. The number of hours that full-time housewives devoted to housework hardly changed across the half-century, and by some measures it rose slightly.

Several explanations have been proposed, and they are not mutually exclusive. The first is that standards rose to absorb the time released. When washing was arduous, clothes were worn for longer and sheets changed monthly; once it became easy, families came to expect clean garments every day. The machine reduced the effort per item but multiplied the items. A similar inflation affected cooking and cleaning, encouraged by a new advertising vocabulary of germs and hygiene that made a spotless home a measure of maternal devotion rather than a matter of convenience.

A second explanation concerns who did the work. In the nineteenth century, a middle-class household typically relied on paid servants, on laundresses who collected washing, and on delivery boys sent by local shops. As wages in factories and offices rose, domestic service declined, and as car ownership spread, shops stopped delivering. Tasks that had been purchased, or shared among several pairs of hands, were transferred to a single unpaid worker equipped with machines. For the working-class women who had formerly been servants, the change may well have been an improvement. For their former employers, the appliance was less a liberation than a replacement.

It would be wrong to read this history as proof that domestic technology achieved nothing. The physical toll of housework fell dramatically: nobody who has carried water from a pump would exchange a tap for the privilege. And when married women entered paid employment in large numbers from the 1960s onwards, their hours of housework did fall, though seldom by as much as their hours of paid work rose. It is doubtful whether that double burden could have been carried at all without the machines.

The lesson is narrower, and more useful. A device does not determine how the time it saves will be spent; that is settled by expectations, by prices and by the distribution of power within the household. Those who now predict that software will give office workers shorter days might reflect that the email which replaced the typed letter did not reduce correspondence. It made writing so cheap that everyone wrote more.`,
        questions: [
          {
            id: "w5d2-i1-q1",
            type: "multiple-choice",
            prompt: "Why does the writer say that 'it seems self-evident' that appliances freed women from drudgery?",
            options: [
              "To show agreement with the advertisers of the period.",
              "To set up a contrast with what the survey evidence revealed.",
              "To suggest that historians have exaggerated the problem.",
              "To explain why the machines sold so well.",
            ],
            answer: ["To set up a contrast with what the survey evidence revealed."],
            explanation:
              "'Seems' signals appearance, and the turn comes with 'Yet when historians examined time-use surveys ... they found something that manufacturers had not predicted'. The writer is preparing to overturn the obvious assumption, not endorsing it.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-i1-q2",
            type: "multiple-choice",
            prompt: "What did the time-use surveys show about full-time housewives between 1920 and 1970?",
            options: [
              "They spent far less time on laundry than on other tasks.",
              "Their hours of housework fell steadily as machines spread.",
              "Their hours of housework stayed roughly the same.",
              "They spent more time in paid employment than before.",
            ],
            answer: ["Their hours of housework stayed roughly the same."],
            explanation:
              "'The number of hours that full-time housewives devoted to housework hardly changed across the half-century.' 'Hardly changed' = 'stayed roughly the same'. 'Fell steadily' is the expectation the surveys disproved.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w5d2-i1-q3",
            type: "multiple-choice",
            prompt: "'The machine reduced the effort per item but multiplied the items' implies that",
            options: [
              "washing machines were less efficient than their makers claimed.",
              "families bought far more clothes than they needed.",
              "early machines could wash only a few garments at a time.",
              "easier washing led households to wash much more often.",
            ],
            answer: ["easier washing led households to wash much more often."],
            explanation:
              "The preceding sentence explains it: 'once it became easy, families came to expect clean garments every day'. The machine itself worked ('reduced the effort per item'); what grew was the quantity of washing. Buying more clothes and machine capacity are not mentioned.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-i1-q4",
            type: "multiple-choice",
            prompt: "What can be inferred about advertising in the period?",
            options: [
              "It presented a clean home as evidence of being a good mother.",
              "It gave accurate scientific information about germs.",
              "It was aimed mainly at households with servants.",
              "It persuaded women to take paid work.",
            ],
            answer: ["It presented a clean home as evidence of being a good mother."],
            explanation:
              "Advertising used 'a new ... vocabulary of germs and hygiene that made a spotless home a measure of maternal devotion'. 'A measure of maternal devotion' = 'evidence of being a good mother'. The accuracy of the information is not discussed.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-i1-q5",
            type: "multiple-choice",
            prompt: "According to the passage, shops ceased to deliver goods because",
            options: [
              "delivery boys found better-paid work in factories.",
              "more of their customers owned cars.",
              "households no longer employed servants to receive deliveries.",
              "refrigerators allowed families to shop less often.",
            ],
            answer: ["more of their customers owned cars."],
            explanation:
              "'As car ownership spread, shops stopped delivering.' Rising factory wages are linked in the text to the decline of 'domestic service', not to deliveries, so the first option recombines words from the same sentence in a relationship the text does not state.",
            tag: "reading.multiple-choice",
          },
          {
            id: "w5d2-i1-q6",
            type: "multiple-choice",
            prompt: "What does the writer imply about women who had previously worked as servants?",
            options: [
              "They were the main buyers of the new appliances.",
              "They lost their income when machines replaced them.",
              "They were probably better off after leaving domestic service.",
              "They continued to do the same work without pay.",
            ],
            answer: ["They were probably better off after leaving domestic service."],
            explanation:
              "'For the working-class women who had formerly been servants, the change may well have been an improvement.' 'May well' = 'probably'. It was their former employers for whom 'the appliance was less a liberation than a replacement'.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-i1-q7",
            type: "multiple-choice",
            prompt: "The writer mentions carrying water from a pump in order to",
            options: [
              "show that some households still lacked basic services.",
              "argue that older methods had hidden advantages.",
              "explain why housework took a full day.",
              "emphasise that technology did reduce physical hardship.",
            ],
            answer: ["emphasise that technology did reduce physical hardship."],
            explanation:
              "The example supports the sentence it follows: 'The physical toll of housework fell dramatically'. 'Nobody ... would exchange a tap for the privilege' is ironic: no one would go back.",
            tag: "reading.inference",
          },
          {
            id: "w5d2-i1-q8",
            type: "multiple-choice",
            prompt: "What point is the writer making with the example of email in the final paragraph?",
            options: [
              "Office software is less reliable than domestic machines.",
              "Predictions that technology will shorten the working day deserve scepticism.",
              "Typed letters were a more effective form of communication.",
              "Office workers now have less power than they once had.",
            ],
            answer: ["Predictions that technology will shorten the working day deserve scepticism."],
            explanation:
              "'Those who now predict that software will give office workers shorter days might reflect that the email ... did not reduce correspondence.' The parallel with the washing machine is that cheaper effort produced more work, so such predictions should be doubted.",
            tag: "reading.inference",
          },
        ],
      },
    ],
    errorReview: [
      "Choosing an option because it repeats words from the passage without checking that the relationship between the words is the same.",
      "Accepting a statement that is true according to the passage but does not answer the question in the stem.",
      "Treating a likely real-world consequence as an inference when the text does not make it necessary.",
      "Overlooking small words that carry the implication: 'seems', 'once', 'this time', 'may well', 'at least'.",
      "Selecting an option that is stronger than the text ('completely', 'always', 'unable').",
      "Spending three or four minutes on one multiple-choice question worth a single mark.",
    ],
    completionCriteria: [
      "You scored at least 6 out of 8 on the independent set within 18 minutes.",
      "For every question you can state the distractor type of at least two rejected options.",
      "You predicted an answer in your own words before reading the options on at least ten of the fourteen questions.",
    ],
    tags: ["reading.inference", "reading.multiple-choice"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w5d3",
    week: 5,
    day: 3,
    title: "Matching information, matching features and sentence endings",
    skill: "reading",
    minutes: 120,
    objective:
      "Locate specific kinds of information in lettered paragraphs, attribute paraphrased statements to the correct researcher or theory, and complete sentences with endings that match the passage in meaning and not merely in grammar.",
    concept: [
      {
        type: "p",
        text: "The three task types in this lesson share one difficulty: the options are few, the paraphrase is heavy, and nothing but careful comparison of meaning will separate them. They differ in an important practical way, however: matching information and matching features do NOT follow the order of the passage, while sentence endings do.",
      },
      { type: "h", text: "Matching information" },
      {
        type: "p",
        text: "You are asked which paragraph contains a particular piece of information. This is different from matching headings: a heading captures the main idea of a whole paragraph, whereas the information you need may be a single clause buried in the middle.",
      },
      {
        type: "list",
        items: [
          "Read the noun that names the TYPE of information: 'an example of', 'a reason for', 'a comparison between', 'a reference to', 'an objection to'. That is what you are hunting.",
          "Some paragraphs may contain no answer, and if the instructions say 'You may use any letter more than once', a paragraph can contain two.",
          "Do this task last among the questions on a passage. By then you have read most paragraphs closely and will recognise several answers from memory.",
          "Start with items that contain something scannable (a number, a place, an unusual noun) and leave abstract items until the end.",
        ],
      },
      { type: "h", text: "Matching features" },
      {
        type: "p",
        text: "Statements must be matched to people, theories, dates or places. The statements are paraphrases of what each person found or believes.",
      },
      {
        type: "list",
        items: [
          "Scan for the names first and box every occurrence, including later mentions by surname or by 'she' and 'his'.",
          "Read everything attributed to one person, then run down the list of statements looking for a match. Working from the text to the statements is faster than the reverse.",
          "Distinguish what a person CLAIMS from what critics say about that claim, and from what the person concedes.",
          "Expect some names to be used more than once and, sometimes, a name not used at all.",
        ],
      },
      { type: "h", text: "Matching sentence endings" },
      {
        type: "list",
        items: [
          "The sentence beginnings follow the order of the passage; use the first one to anchor yourself.",
          "Read the beginning, find the place in the text and predict the ending BEFORE looking at the list.",
          "There are more endings than beginnings. Several will fit grammatically; only one fits the meaning of the passage.",
          "After choosing, read the complete sentence and check it against the text one final time.",
        ],
      },
      {
        type: "table",
        headers: ["Task", "Follows passage order?", "Main trap"],
        rows: [
          ["Matching information", "No", "Choosing the paragraph that shares the topic rather than the one containing the specific detail"],
          ["Matching features", "No", "Attributing a critic's objection to the person being criticised"],
          ["Sentence endings", "Yes", "An ending that is grammatical and sounds sensible but is not what the text says"],
        ],
      },
      {
        type: "tip",
        text: "In matching features, a concession is a favourite target. 'X herself has acknowledged that...' attaches the idea to X even if it sits in a paragraph that is mainly about somebody else.",
      },
      {
        type: "example",
        text: "Item: 'a reference to a financial motive for the change'. You are not looking for the paragraph about money in general; you are looking for one clause such as 'largely because it halved their costs'. Mark it, write the letter, move on.",
      },
    ],
    workedExamples: [
      {
        title: "Matching information: type of information",
        body: "Paragraph B: 'The first lighthouses were simple fires on hilltops. Their keepers were paid by the Crown.'\nParagraph C: 'Oil lamps replaced open fires in the 1780s. Shipowners objected to the new towers, complaining that the dues charged to passing vessels had tripled.'\n\nItem: a complaint about rising charges",
        explanation:
          "Answer: C. Both paragraphs mention money, but the item asks for 'a complaint', and only C contains one: 'Shipowners objected ... complaining that the dues ... had tripled'. 'Rising charges' paraphrases 'dues ... had tripled'. Paragraph B mentions payment but no complaint.",
      },
      {
        title: "Matching features: claim versus criticism",
        body: "Text: 'Dr Alma Reyes maintains that children acquire grammar chiefly by imitation. Her colleague Jonas Weller counters that children regularly produce forms, such as \"goed\", which they have never heard an adult use.'\n\nStatement: Children say things that they cannot have copied from other people.",
        explanation:
          "Answer: Jonas Weller. The sentence about copying sits right next to Reyes's name and uses her topic (imitation), but the statement expresses the objection to her view. 'Forms ... which they have never heard an adult use' = 'things that they cannot have copied'.",
      },
      {
        title: "Sentence endings: grammar is not enough",
        body: "Text: 'Glass recycling saves energy because used glass melts at a lower temperature than raw sand.'\n\nBeginning: Recycled glass requires less energy because it\nEndings: (i) can be melted with less heat than the raw material. (ii) is collected separately from other waste. (iii) contains more sand than new glass.",
        explanation:
          "Answer: (i). All three endings are grammatical after 'because it', and (ii) is probably true in real life. Only (i) restates the text: 'melts at a lower temperature than raw sand'. Ending (iii) reuses the word 'sand' in a relationship the text does not state.",
      },
    ],
    guided: [
      {
        id: "w5d3-g1",
        title: "Guided practice: Why Do Humans Sleep?",
        instructions:
          "Read the passage and box every mention of the three researchers. Questions 1-4: match each statement with the correct researcher (a name may be used more than once). Questions 5-6: choose the correct ending for each sentence.",
        passage: `A. Sleep occupies roughly a third of human life, yet there is still no agreed account of what it is for. The physiologist Helena Brandt has long argued that its primary function is restorative. During deep sleep, she points out, the fluid surrounding brain cells circulates more freely, carrying away waste products that accumulate while we are awake. In her view, the other benefits attributed to sleep are secondary consequences of this nightly cleaning.

B. Tomas Okafor, a cognitive psychologist, places the emphasis elsewhere. His experiments show that volunteers who sleep after learning a list of word pairs recall far more of them than those kept awake for the same period, even when both groups are tested days later. Okafor concludes that sleep exists chiefly to stabilise new memories, and he regards the removal of waste as something that could, in principle, occur during quiet wakefulness.

C. A third position has been advanced by the evolutionary biologist Mei-Ling Zhou. Comparing dozens of mammal species, she found that the animals which sleep longest are not those with the largest brains but those with the safest sleeping sites and the least need to search for food. Sleep, she suggests, originated as a means of keeping animals inactive and hidden at times when activity would be dangerous or unprofitable. Functions such as memory storage were added later, taking advantage of a period of enforced idleness.

D. These theories are often presented as rivals, but they answer slightly different questions. Zhou is asking why sleep first evolved; Brandt and Okafor are asking what it does now. Brandt herself has acknowledged that an explanation of origins need not conflict with an explanation of present function, although Okafor remains unconvinced that a behaviour so costly could have begun merely as a way of passing time.`,
        questions: [
          {
            id: "w5d3-g1-q1",
            type: "matching-features",
            prompt: "The amount of time an animal sleeps is related to how secure its resting place is.",
            options: SLEEP_RESEARCHERS,
            answer: ["Mei-Ling Zhou"],
            explanation:
              "Paragraph C: Zhou found that the animals which sleep longest are 'those with the safest sleeping sites'. 'Safest sleeping sites' = 'how secure its resting place is'.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-g1-q2",
            type: "matching-features",
            prompt: "Clearing waste from the brain might not require sleep at all.",
            options: SLEEP_RESEARCHERS,
            answer: ["Tomas Okafor"],
            explanation:
              "Paragraph B: Okafor 'regards the removal of waste as something that could, in principle, occur during quiet wakefulness'. Waste removal is Brandt's topic, but this opinion about it belongs to Okafor.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-g1-q3",
            type: "matching-features",
            prompt: "The various advantages of sleep all follow from one basic process.",
            options: SLEEP_RESEARCHERS,
            answer: ["Helena Brandt"],
            explanation:
              "Paragraph A: 'In her view, the other benefits attributed to sleep are secondary consequences of this nightly cleaning.' 'Secondary consequences' = 'follow from one basic process'.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-g1-q4",
            type: "matching-features",
            prompt: "An account of how sleep began and an account of what it does today can both be correct.",
            options: SLEEP_RESEARCHERS,
            answer: ["Helena Brandt"],
            explanation:
              "Paragraph D: 'Brandt herself has acknowledged that an explanation of origins need not conflict with an explanation of present function.' The concession is hers, although the paragraph also names Zhou and Okafor; Okafor 'remains unconvinced'.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-g1-q5",
            type: "matching-sentence-endings",
            prompt: "The volunteers in Okafor's experiments who slept after studying",
            options: SLEEP_ENDINGS,
            answer: ["remembered more than those who had stayed awake."],
            explanation:
              "Paragraph B: volunteers who sleep 'recall far more of them than those kept awake'. They were tested 'days later', so the ending about 'the following morning' contradicts the text.",
            tag: "reading.sentence-endings",
          },
          {
            id: "w5d3-g1-q6",
            type: "matching-sentence-endings",
            prompt: "In Zhou's comparison, the mammals that slept for the longest time",
            options: SLEEP_ENDINGS,
            answer: ["were not the species with the biggest brains."],
            explanation:
              "Paragraph C: 'the animals which sleep longest are not those with the largest brains'. The ending about food reverses the text: the longest sleepers had 'the least need to search for food'.",
            tag: "reading.sentence-endings",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d3-i1",
        title: "Independent practice: Why Did Farming Begin?",
        instructions:
          "Allow 18 minutes. The passage has six paragraphs, A-F. Questions 1-5: which paragraph contains the following information? Questions 6-9: match each statement with the correct researcher.",
        passage: `A. For most of their history, human beings lived by hunting animals and gathering wild plants. Then, beginning about eleven thousand years ago, communities in several parts of the world independently started to cultivate crops. Because farming eventually made cities, writing and states possible, the transition has often been described as an obvious step forward. Skeletal evidence tells a less flattering story: early farmers were shorter than their foraging ancestors, had worse teeth and showed more signs of infectious disease. Why, then, did anyone make the change?

B. The oldest answer is that they had no alternative. According to the archaeologist Ingrid Halvorsen, foraging populations grew slowly until wild resources could no longer feed them, and cultivation, though laborious, yielded more calories from each hectare. Critics note, however, that the earliest farming villages appear in regions that were rich in wild food rather than poor in it, which is not what a theory of scarcity would predict.

C. Rafael Mendes looks instead to the climate. The end of the last ice age brought warmer, wetter and, above all, more stable conditions. Mendes argues that agriculture had been impossible earlier, not because people lacked the intelligence to plant seeds, but because weather that swung violently from decade to decade would have destroyed any community that depended on a harvest. Farming, on this account, began when it first became a reasonable gamble.

D. A quite different motive is proposed by Priya Nair. Excavations at several early sites have uncovered large communal buildings and the remains of enormous meals, dating from before the first domesticated grain. Nair suggests that ambitious individuals competed for followers by hosting feasts, and that the demand for surplus food and drink on these occasions encouraged the deliberate tending of wild cereals. In her view farming was driven by social ambition rather than by hunger.

E. David Achterberg doubts that any decision was involved at all. Studying the remains of ancient wheat, he found that the features distinguishing domestic from wild plants took two thousand years or more to become established. People who gathered wild grain and scattered some of it near their camps, he argues, altered the plants gradually and without intending to. By the time anyone could have recognised the result as farming, populations had grown too large to return to the old way of life.

F. No single explanation is likely to account for every region. Rice in East Asia, maize in the Americas and wheat in the Middle East were domesticated under different conditions by societies with different needs. What the theories share is a rejection of the old assumption that farming was simply discovered and gratefully adopted. Most researchers now treat it as a slow and partly accidental process, the costs of which were borne by generations who could not have foreseen where it would lead.`,
        questions: [
          {
            id: "w5d3-i1-q1",
            type: "matching-information",
            prompt: "physical evidence that the first farmers were less healthy than hunter-gatherers",
            options: PARAS_AF,
            answer: ["A"],
            explanation:
              "Paragraph A: 'Skeletal evidence ... early farmers were shorter than their foraging ancestors, had worse teeth and showed more signs of infectious disease.'",
            tag: "reading.matching-information",
          },
          {
            id: "w5d3-i1-q2",
            type: "matching-information",
            prompt: "an objection to a theory based on where the first farming settlements were located",
            options: PARAS_AF,
            answer: ["B"],
            explanation:
              "Paragraph B: 'Critics note, however, that the earliest farming villages appear in regions that were rich in wild food', which contradicts the scarcity theory. The key word in the item is 'objection'.",
            tag: "reading.matching-information",
          },
          {
            id: "w5d3-i1-q3",
            type: "matching-information",
            prompt: "the suggestion that people eventually had no means of giving up farming",
            options: PARAS_AF,
            answer: ["E"],
            explanation:
              "Paragraph E: 'populations had grown too large to return to the old way of life'. Paragraph B says foragers 'had no alternative' before farming began, which is a different point: the item is about being unable to abandon farming afterwards.",
            tag: "reading.matching-information",
          },
          {
            id: "w5d3-i1-q4",
            type: "matching-information",
            prompt: "a mention of structures that are older than the earliest cultivated crops",
            options: PARAS_AF,
            answer: ["D"],
            explanation:
              "Paragraph D: 'large communal buildings ... dating from before the first domesticated grain'. 'Structures' = 'buildings'; 'older than the earliest cultivated crops' = 'before the first domesticated grain'.",
            tag: "reading.matching-information",
          },
          {
            id: "w5d3-i1-q5",
            type: "matching-information",
            prompt: "examples of different crops that were first grown in different parts of the world",
            options: PARAS_AF,
            answer: ["F"],
            explanation:
              "Paragraph F: 'Rice in East Asia, maize in the Americas and wheat in the Middle East'. Paragraph A mentions 'several parts of the world' but names no crops.",
            tag: "reading.matching-information",
          },
          {
            id: "w5d3-i1-q6",
            type: "matching-features",
            prompt: "Farming grew out of attempts by certain people to increase their status.",
            options: FARMING_RESEARCHERS,
            answer: ["Priya Nair"],
            explanation:
              "Paragraph D: Nair suggests 'ambitious individuals competed for followers by hosting feasts'; farming 'was driven by social ambition rather than by hunger'.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-i1-q7",
            type: "matching-features",
            prompt: "Unpredictable conditions had previously made it too risky to rely on crops.",
            options: FARMING_RESEARCHERS,
            answer: ["Rafael Mendes"],
            explanation:
              "Paragraph C: 'weather that swung violently from decade to decade would have destroyed any community that depended on a harvest'; farming began 'when it first became a reasonable gamble'.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-i1-q8",
            type: "matching-features",
            prompt: "Wild plants were changed by human behaviour that had no such purpose.",
            options: FARMING_RESEARCHERS,
            answer: ["David Achterberg"],
            explanation:
              "Paragraph E: people 'altered the plants gradually and without intending to'. 'Without intending to' = 'had no such purpose'.",
            tag: "reading.matching-features",
          },
          {
            id: "w5d3-i1-q9",
            type: "matching-features",
            prompt: "Growing crops produced more food from a given area of land than foraging did.",
            options: FARMING_RESEARCHERS,
            answer: ["Ingrid Halvorsen"],
            explanation:
              "Paragraph B: according to Halvorsen, 'cultivation, though laborious, yielded more calories from each hectare'. 'Each hectare' = 'a given area of land'.",
            tag: "reading.matching-features",
          },
        ],
      },
    ],
    errorReview: [
      "Treating matching information like matching headings and choosing the paragraph whose main topic fits, instead of finding the specific detail.",
      "Assuming matching-information or matching-features answers appear in passage order.",
      "Attributing a statement to the researcher named nearest to it, when it is actually a critic's objection or another person's concession.",
      "Choosing a sentence ending because it is grammatical and sounds true, without checking it against the text.",
      "Forgetting that a letter or a name may be used more than once, or not at all.",
      "Starting a passage with matching information and reading it several times, instead of leaving this task until the other questions have familiarised you with the text.",
    ],
    completionCriteria: [
      "You scored at least 7 out of 9 on the independent set within 18 minutes.",
      "You boxed every mention of each researcher, including pronouns, before attempting the matching-features items.",
      "For each matching-information answer you can underline the single clause that contains the information.",
    ],
    tags: ["reading.matching-information", "reading.matching-features", "reading.sentence-endings"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w5d4",
    week: 5,
    day: 4,
    title: "Advanced Listening Parts 3 and 4: academic discussion, lectures and note completion",
    skill: "listening",
    minutes: 110,
    objective:
      "Follow the negotiation of an academic discussion to identify what is finally agreed, and use a lecturer's signposting to complete notes within the word limit on a single hearing.",
    concept: [
      {
        type: "p",
        text: "In the current test the four recordings are called Parts 1-4, although many books still say Sections. Part 3 is a conversation between up to four people in an educational or training context, typically two students and a tutor planning or reviewing an assignment. Part 4 is a monologue on an academic subject, such as a lecture. Each part has ten questions and is heard once only. Part 4 normally has no pause in the middle, so you must read all ten questions in the preparation time before it begins.",
      },
      { type: "h", text: "Part 3: follow the negotiation" },
      {
        type: "list",
        items: [
          "Speakers propose, object and change their minds. The answer is what is finally decided, not what is first suggested.",
          "Track who says what. Write initials beside the options if a question asks what one particular speaker thinks.",
          "Learn the sound of reluctant agreement ('Fair enough', 'I suppose so', 'That's a fair point') and of polite disagreement ('Really?', 'I'm not sure about that', 'Well, ...').",
          "Numbers and dates are frequently corrected: 'by the fourteenth, not the twenty-first'. Both are spoken; only one is the answer.",
          "Multiple-choice options paraphrase the recording. The option that repeats a speaker's exact words is often the rejected idea.",
        ],
      },
      { type: "h", text: "Part 4: use signposts as a map" },
      {
        type: "table",
        headers: ["Function", "Typical language", "What you should do"],
        rows: [
          ["Outline", "'I'll mention three reasons', 'Today I want to look at'", "Find the matching headings in the notes and count the points off"],
          ["Moving on", "'First', 'Moving on to', 'Finally', 'So why does this matter?'", "Shift your eyes to the next heading, even if you missed a gap"],
          ["Contrast or correction", "'You might assume..., but', 'Despite the name'", "The answer follows 'but'; the assumption is the distractor"],
          ["Emphasis", "'above all', 'the most important factor', 'specifically'", "Expect a tested detail immediately afterwards"],
          ["Rephrasing", "'in other words', 'what we call', 'that is'", "A technical term is being explained; the simpler word may be the answer"],
        ],
      },
      { type: "h", text: "Note completion" },
      {
        type: "list",
        items: [
          "In the preparation time, read the headings, underline the words on either side of each gap and predict the word class and the kind of thing required (a material, a cause, a body part).",
          "The notes paraphrase the lecture, but the missing word is heard exactly as you must write it. Listen for the idea around the gap, then catch the word.",
          "Obey the word limit. If the instruction says ONE WORD ONLY, a two-word answer is marked wrong even if it contains the right word.",
          "If you miss an answer, let it go immediately. The next signpost will tell you where the speaker is; chasing a lost answer usually costs two more.",
        ],
      },
      {
        type: "tip",
        text: "Spelling counts in Listening. On paper you have ten minutes at the end to transfer answers to the answer sheet; in the computer-delivered test you type as you listen and have about two minutes to check. Use that time for plurals, spelling and word limits.",
      },
      {
        type: "example",
        text: "Notes: 'Main cause of decline: ______'. Lecture: 'You might expect the main cause to be hunting, but in fact it is disease.' The word after 'main cause' is the trap; the answer, 'disease', arrives after 'but in fact'.",
      },
    ],
    workedExamples: [
      {
        title: "Part 3: the first suggestion is not the decision",
        body: "Question: How will the students present their results?\nA. as a poster  B. as a slide presentation  C. as a written report\n\nRecording:\nLena: I assumed we'd just do slides, like everyone else.\nOmar: We could, but the marking scheme gives extra credit for originality. What about a poster?\nLena: Hmm. It's more work... but fair enough, a poster would stand out.",
        explanation:
          "Answer: A. Slides are mentioned first and in Lena's own words, but Omar objects ('We could, but') and Lena gives way with reluctant agreement: 'fair enough, a poster would stand out'. A written report is never mentioned. Always wait for the response to a suggestion before writing.",
      },
      {
        title: "Part 4: assumption, then correction",
        body: "Notes: 'Bamboo is useful in construction mainly because of its ______.'\n\nRecording: 'People tend to think bamboo is popular with builders because it's cheap. That helps, of course, but the real attraction is its strength. Weight for weight, it can outperform some kinds of steel.'",
        explanation:
          "Answer: strength. 'People tend to think' introduces the assumption (cheap), and 'but the real attraction is' is the correction signal that matches 'mainly because of' in the notes. 'Its' before the gap tells you a noun is required, so 'cheap' would not even fit grammatically.",
      },
    ],
    guided: [
      {
        id: "w5d4-g1",
        title: "Guided practice: Part 3 discussion, library field study",
        instructions:
          "You will hear a tutor talking to two students, Maya and Daniel, about a research proposal. Read the questions first (30 seconds), then play the recording once. Questions 1-2: choose the correct option. Questions 3-6: write ONE WORD AND/OR A NUMBER.",
        passageIsAudioScript: true,
        passage: `Tutor: So, Maya, Daniel, how is the proposal for your field study coming along?
Maya: Quite well, I think. We've decided to look at how students use the campus library, and whether the new group study rooms have changed that.
Tutor: Good. And how will you collect your data?
Daniel: Originally we planned to hand out a questionnaire at the entrance, but we realised people in a hurry would just ignore it. So we're going to do observation instead, sitting in different areas and recording what people are doing.
Maya: Well, observation as the main method. I still think we need a few interviews, otherwise we'll know what students do but not why.
Tutor: I agree with Maya there. How many were you thinking of?
Maya: I suggested twenty, but Daniel thought that was unrealistic.
Daniel: We only have three weeks. I'd say eight is manageable, as long as each one is short.
Tutor: Eight sounds sensible. Now, when will you observe? If you only go in the afternoons you'll get a distorted picture.
Daniel: That's a fair point. We'd chosen afternoons because neither of us has lectures then, but I suppose mornings and evenings matter too.
Maya: I can do evenings. The library's open until ten.
Tutor: Fine. One thing that concerns me is ethics. You can't record people's behaviour without telling anyone.
Maya: We thought about that. We won't note any names, and the librarian has agreed to put up a notice on each floor explaining the study.
Tutor: That should satisfy the committee. Finally, what about presenting your findings?
Daniel: I'd like to use a floor plan, coloured to show how busy each area is.
Maya: And a short table for the interview results.
Tutor: Excellent. Send me a draft by the fourteenth, not the twenty-first as it says in the handbook. I'm away the following week.`,
        questions: [
          {
            id: "w5d4-g1-q1",
            type: "multiple-choice",
            prompt: "Why did the students decide against using a questionnaire?",
            options: [
              "It would take too long to design.",
              "Students entering the library would probably not complete it.",
              "The tutor advised them not to use one.",
            ],
            answer: ["Students entering the library would probably not complete it."],
            explanation:
              "Daniel: 'we realised people in a hurry would just ignore it'. 'Ignore it' is paraphrased as 'not complete it'. The decision was the students' own, made before the tutorial.",
            tag: "listening.section3",
          },
          {
            id: "w5d4-g1-q2",
            type: "multiple-choice",
            prompt: "Maya wants to include interviews because",
            options: [
              "observation alone will not explain students' reasons.",
              "interviews are quicker than observation.",
              "the ethics committee requires them.",
            ],
            answer: ["observation alone will not explain students' reasons."],
            explanation:
              "Maya: 'otherwise we'll know what students do but not why'. 'Not why' = 'will not explain students' reasons'. The committee is mentioned later in connection with the notice, not the interviews.",
            tag: "listening.section3",
          },
          {
            id: "w5d4-g1-q3",
            type: "note-completion",
            prompt: "Number of interviews agreed: ______",
            answer: ["8", "eight"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "Maya 'suggested twenty', but Daniel says 'eight is manageable' and the tutor confirms: 'Eight sounds sensible'. Twenty is the rejected first suggestion.",
            tag: "listening.section3",
          },
          {
            id: "w5d4-g1-q4",
            type: "note-completion",
            prompt: "Maya has offered to observe during the ______.",
            answer: ["evenings", "evening"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "Maya: 'I can do evenings. The library's open until ten.' Afternoons were the original plan and mornings are mentioned by Daniel, but only evenings are attached to Maya.",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-g1-q5",
            type: "note-completion",
            prompt: "The librarian will display a ______ on every floor to explain the study.",
            answer: ["notice"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "Maya: 'the librarian has agreed to put up a notice on each floor explaining the study'. 'Put up' = 'display'; 'each floor' = 'every floor'.",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-g1-q6",
            type: "note-completion",
            prompt: "Date for sending the draft: the ______ of the month",
            answer: ["14th", "fourteenth", "14"],
            maxWords: 1,
            allowNumber: true,
            explanation:
              "Tutor: 'Send me a draft by the fourteenth, not the twenty-first as it says in the handbook.' The handbook date is a spoken distractor that is explicitly cancelled.",
            tag: "listening.section3",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d4-i1",
        title: "Independent practice: Part 4 lecture, seagrass meadows",
        instructions:
          "You will hear part of a lecture on marine ecology. Take 45 seconds to read the notes, then play the recording once without pausing. Complete the notes. Write ONE WORD ONLY for each answer.",
        passageIsAudioScript: true,
        passage: `Good morning. Today I want to turn from coral reefs to a habitat that receives far less attention: seagrass meadows.

First, what is seagrass? Despite the name, and despite its appearance, it is not a seaweed. Seagrasses are flowering plants, with roots, leaves and seeds, that returned to the sea from the land many millions of years ago. They grow in shallow, sheltered water, because, like any plant, they depend on light.

So why do they matter? I'll mention three reasons. The first is biodiversity. A meadow acts as a nursery, giving young fish somewhere to hide from predators, and many commercially important species spend their early months there. The second reason is coastal protection. The leaves slow down waves, and the roots hold sediment in place, which reduces erosion along the shore. The third, and the one attracting most research at the moment, is carbon. Seagrass traps organic material and buries it in the mud beneath, where, because there is very little oxygen, it can stay locked away for centuries.

Moving on to threats. Worldwide, a large proportion of seagrass has disappeared over the last hundred years. You might assume that the main cause is rising temperature, but in most regions the greater problem is pollution, specifically fertiliser washing off farmland. This feeds algae, the algae cloud the water, and the seagrass is starved of light. Physical damage matters too. The chains of anchored boats drag across the seabed and leave circular scars that can take years to heal.

Finally, restoration. Early projects transplanted adult plants by hand, which was slow and expensive. A more recent approach uses seeds. Divers collect them in summer, and they are then packed into small bags made of a natural fabric and laid on the seabed, where the bag rots away as the seedlings take root. Success rates vary considerably, and the most important factor turns out to be choosing the right site. If water quality has not improved, replanting simply fails again. Next week we'll look at a case study from the south coast.`,
        questions: [
          {
            id: "w5d4-i1-q1",
            type: "note-completion",
            prompt: "What seagrass is: not a seaweed but a group of ______ plants",
            answer: ["flowering"],
            maxWords: 1,
            explanation:
              "'Despite the name ... it is not a seaweed. Seagrasses are flowering plants, with roots, leaves and seeds.' 'Despite' signals the correction of a common assumption.",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-i1-q2",
            type: "note-completion",
            prompt: "Found only in shallow water because of its need for ______",
            answer: ["light"],
            maxWords: 1,
            explanation: "'They grow in shallow, sheltered water, because, like any plant, they depend on light.' 'Depend on' = 'need for'.",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-i1-q3",
            type: "note-completion",
            prompt: "Importance 1 (biodiversity): serves as a ______ where young fish can hide",
            answer: ["nursery"],
            maxWords: 1,
            explanation: "'A meadow acts as a nursery, giving young fish somewhere to hide from predators.' 'Acts as' = 'serves as'.",
            tag: "listening.section4",
          },
          {
            id: "w5d4-i1-q4",
            type: "note-completion",
            prompt: "Importance 2 (coastal protection): roots keep ______ from moving",
            answer: ["sediment"],
            maxWords: 1,
            explanation:
              "'The roots hold sediment in place, which reduces erosion along the shore.' The leaves 'slow down waves', but the gap is about what the roots do.",
            tag: "listening.section4",
          },
          {
            id: "w5d4-i1-q5",
            type: "note-completion",
            prompt: "Importance 3 (carbon): buried material is preserved because the mud has little ______",
            answer: ["oxygen"],
            maxWords: 1,
            explanation: "'...buries it in the mud beneath, where, because there is very little oxygen, it can stay locked away for centuries.'",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-i1-q6",
            type: "note-completion",
            prompt: "Main threat in most regions: ______ washed from farmland",
            answer: ["fertiliser", "fertilizer"],
            maxWords: 1,
            explanation:
              "'You might assume that the main cause is rising temperature, but in most regions the greater problem is pollution, specifically fertiliser washing off farmland.' Temperature is the assumption; 'specifically' introduces the answer. Both British and American spellings are accepted.",
            tag: "listening.section4",
          },
          {
            id: "w5d4-i1-q7",
            type: "note-completion",
            prompt: "Physical damage: scars on the seabed made by the ______ of anchored boats",
            answer: ["chains"],
            maxWords: 1,
            explanation: "'The chains of anchored boats drag across the seabed and leave circular scars.' The plural -s is required.",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-i1-q8",
            type: "note-completion",
            prompt: "Restoration: seeds are placed in small fabric ______ on the seabed",
            answer: ["bags"],
            maxWords: 1,
            explanation: "'...they are then packed into small bags made of a natural fabric and laid on the seabed.'",
            tag: "listening.note-completion",
          },
          {
            id: "w5d4-i1-q9",
            type: "note-completion",
            prompt: "Key to success: selecting a suitable ______",
            answer: ["site"],
            maxWords: 1,
            explanation: "'The most important factor turns out to be choosing the right site.' 'The most important factor' is an emphasis signpost; 'choosing the right' = 'selecting a suitable'.",
            tag: "listening.section4",
          },
        ],
      },
    ],
    errorReview: [
      "Writing the first number, date or method mentioned instead of waiting for the speakers' final decision.",
      "Writing the assumption that follows 'you might think' rather than the correction that follows 'but'.",
      "Exceeding the word limit, for example 'natural bags' where ONE WORD ONLY is required.",
      "Dropping a plural -s ('chain' for 'chains') or misspelling a common academic word such as 'sediment'.",
      "Continuing to think about a missed gap and losing the next two answers.",
      "Not reading all ten Part 4 questions in advance because you expected a pause in the middle.",
    ],
    completionCriteria: [
      "You played each recording once only and scored at least 5 out of 6 (guided) and 7 out of 9 (independent).",
      "Every answer you wrote respected the word limit and was correctly spelt.",
      "In review, you underlined in the script each signpost that preceded an answer.",
    ],
    tags: ["listening.section3", "listening.section4", "listening.note-completion", "listening.signposting"],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w5d5",
    week: 5,
    day: 5,
    title: "Listening maps, plans and diagram labelling",
    skill: "listening",
    minutes: 100,
    objective:
      "Orient yourself on a map, plan or diagram before the recording begins and follow direction and position language accurately enough to label every feature on a single hearing.",
    concept: [
      {
        type: "p",
        text: "Map and plan labelling appears most often in Part 2, where a guide or manager describes a site. Candidates who are strong elsewhere often drop marks here because the task is visual and fast: once you lose your place on the plan, every remaining answer becomes a guess. The cure is thorough orientation in the preparation time.",
      },
      { type: "h", text: "Before the recording" },
      {
        type: "list",
        items: [
          "Find the starting point. It is usually the entrance, a reception desk or a 'You are here' arrow, and the speaker normally begins there.",
          "Check for a compass. If there is one, expect 'north-west corner' and 'on the eastern side'. If there is none, expect 'on your left', 'straight ahead' and 'at the far end'.",
          "Read the features that are already labelled (a fountain, a lake, a corridor). The speaker uses these as anchors: 'just past the fountain'.",
          "Look at the list of places you must locate, and say each one silently so that you recognise it when it is spoken.",
          "Remember that the questions follow the order of the talk, not the order of the letters on the plan.",
        ],
      },
      { type: "h", text: "Direction and position language" },
      {
        type: "table",
        headers: ["Meaning", "Expressions you will hear"],
        rows: [
          ["Movement", "go straight ahead, carry on past, walk down the corridor, turn left at, follow the shore round, head north"],
          ["Next to", "beside, adjacent to, right next to, immediately on your left, alongside"],
          ["Facing", "opposite, directly across from, on the other side of"],
          ["Ends and corners", "at the far end, at the very end of, in the top left-hand corner, in the north-east corner"],
          ["Between and beyond", "between X and Y, just before, just past, beyond, behind, in front of"],
          ["Sequence of doors", "the first door on your left, the second room on the right, halfway along"],
        ],
      },
      {
        type: "p",
        text: "Left and right depend on which way the speaker is facing. When a guide says 'as you come through the gate, on your left', turn the plan in your mind so that you are walking in through the entrance. If the entrance is at the bottom of the page and you are heading up the page, your left is the left of the page; if you enter from the top, it is reversed.",
      },
      { type: "h", text: "Typical distractors" },
      {
        type: "list",
        items: [
          "Former locations: 'the cafe used to be here, but it was moved last year'.",
          "Plans that were rejected: 'we did consider putting the changing rooms next to the pool'.",
          "Self-correction: 'Sorry, I should be more exact...'. The corrected version is the answer.",
          "Features that are mentioned but are not on your list, such as toilets or lockers.",
        ],
      },
      { type: "h", text: "Diagram labelling" },
      {
        type: "p",
        text: "For a diagram of a device or process, the speaker usually moves through it in a logical order: top to bottom, outside to inside, or in the order in which something flows. The technical name of a part is often printed for you; the word you must write is normally an everyday one that the speaker says clearly. Predict the word class from the label, and keep your pen moving down the diagram as each new part is named.",
      },
      {
        type: "tip",
        text: "Keep the tip of your pencil (or your cursor) on the plan and move it as the speaker moves. If you get lost, jump to the next place name you hear and restart from the nearest anchor feature.",
      },
    ],
    workedExamples: [
      {
        title: "Orientation from the entrance",
        body: "Plan: the entrance is at the bottom of the page. A path runs up the page to a pond. Position A is to the left of the path, halfway up; position B is to the right of the path, halfway up; position C is beyond the pond at the top.\n\nRecording: 'Come in through the entrance and walk towards the pond. About halfway there you'll see the herb garden on your right. The greenhouse isn't on this side any more; it's now beyond the pond.'",
        explanation:
          "Herb garden = B: you are walking up the page, so 'on your right' is the right of the page, and 'about halfway' fixes the distance. Greenhouse = C: 'isn't on this side any more' cancels a former location and 'beyond the pond' gives the present one. Position A is not used; do not feel obliged to use every letter.",
      },
      {
        title: "Diagram labelling: an everyday word after a technical label",
        body: "Diagram label: 'Outer casing: made of ______ to prevent rust'.\n\nRecording: 'The outer casing on the early models was steel, which rusted badly. The current version uses aluminium, so rust is no longer an issue.'",
        explanation:
          "Answer: aluminium. 'Steel' is mentioned first, but it belongs to 'the early models' and 'rusted badly', which contradicts 'to prevent rust'. 'The current version uses aluminium' matches the label. (The American spelling 'aluminum' would also be accepted in the test.)",
      },
    ],
    guided: [
      {
        id: "w5d5-g1",
        title: "Guided practice: plan of Riverside Community Park",
        instructions:
          "You will hear a guide describing a park. No image is available, so sketch the plan from this description before you listen. North is at the top. The main entrance is in the middle of the south (bottom) edge. A central path runs straight north from the entrance to a fountain in the centre of the park, and continues north to a lake that lies along the middle of the northern edge. Labelled positions: A = just inside the entrance, on the west (left) side of the path. B = just inside the entrance, on the east (right) side of the path. C = west of the fountain, halfway to the western edge. D = east of the fountain, near the eastern edge. E = the north-west corner. F = on the southern shore of the lake, directly north of the fountain. G = the north-east corner. Choose the correct letter, A-G, for each place. Play the recording once.",
        passageIsAudioScript: true,
        passage: `Welcome to Riverside Community Park. Before you set off, let me explain where everything is. You're standing at the main entrance, on the south side, and if you look at your plan you'll see the central path running straight ahead of you to the fountain.

Let's start with the things nearest to us. As you come through the gate, the building immediately on your left is the information centre, where you can pick up leaflets. People often expect the café to be here too, but it was moved last year. On your right as you enter, opposite the information centre, is the bicycle hire.

Now walk up to the fountain. If you turn left there, heading west, you'll come to the children's playground about halfway to the edge of the park. Turn right at the fountain instead, and you'll reach the rose garden on the eastern side.

Carry on past the fountain, going north, and the path brings you to the lake. The café is now right on the southern shore of the lake, so you can sit and watch the ducks. From the café, follow the shore round to the left and in the top left-hand corner of the plan you'll find the boathouse. That's the north-west corner. In the opposite corner, the north-east, there used to be tennis courts, but that area has been turned into a wildflower meadow, and it's at its best this month.

Toilets, by the way, are inside the information centre and the café. The park closes at eight.`,
        questions: [
          {
            id: "w5d5-g1-q1",
            type: "map-labelling",
            prompt: "Information centre",
            options: MAP_AG,
            answer: ["A"],
            explanation:
              "'As you come through the gate, the building immediately on your left is the information centre.' Entering from the south and facing north, your left is the west side: position A.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-g1-q2",
            type: "map-labelling",
            prompt: "Bicycle hire",
            options: MAP_AG,
            answer: ["B"],
            explanation: "'On your right as you enter, opposite the information centre, is the bicycle hire.' Opposite A, on the east side of the path, is B.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-g1-q3",
            type: "map-labelling",
            prompt: "Children's playground",
            options: MAP_AG,
            answer: ["C"],
            explanation: "'If you turn left there, heading west, you'll come to the children's playground about halfway to the edge of the park.' West of the fountain, halfway to the edge, is C.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-g1-q4",
            type: "map-labelling",
            prompt: "Rose garden",
            options: MAP_AG,
            answer: ["D"],
            explanation: "'Turn right at the fountain instead, and you'll reach the rose garden on the eastern side.' East of the fountain is D.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-g1-q5",
            type: "map-labelling",
            prompt: "Café",
            options: MAP_AG,
            answer: ["F"],
            explanation:
              "'The café is now right on the southern shore of the lake.' The earlier remark that people 'expect the café to be here' at the entrance, 'but it was moved last year', is a former-location distractor for A.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-g1-q6",
            type: "map-labelling",
            prompt: "Boathouse",
            options: MAP_AG,
            answer: ["E"],
            explanation:
              "'Follow the shore round to the left and in the top left-hand corner of the plan you'll find the boathouse. That's the north-west corner.' The north-east corner (G) is the wildflower meadow.",
            tag: "listening.maps",
          },
        ],
      },
      {
        id: "w5d5-g2",
        title: "Guided practice: diagram of a wormery (composting unit)",
        instructions:
          "You will hear a gardener explaining a diagram of a wormery. Picture the diagram as a vertical stack with five labels from top to bottom: lid; feeding tray; working tray; lowest tray (finished compost); a container underneath with a tap. Complete the labels. Write ONE WORD AND/OR A NUMBER for each answer. Play the recording once.",
        passageIsAudioScript: true,
        passage: `Now let me show you how the wormery works, using the diagram on your handout. The unit is basically a stack of trays standing on short legs. At the very top there's a lid, and it's important that this fits tightly, not to keep the worms in, as people assume, but to keep flies out.

Directly under the lid is the feeding tray. This is where you put your kitchen scraps: vegetable peelings, tea leaves, that sort of thing. Cover each new layer of scraps with damp newspaper, which stops the surface drying out.

Below the feeding tray is the working tray, and this is where most of the worms live. The base of every tray is full of small holes, so when the worms have finished the food in one tray, they climb up through the holes to the next one. That's why you never have to move them yourself.

The lowest tray contains the finished compost, dark and crumbly, ready for the garden. Underneath everything is a container we call the sump, which collects any liquid that drains down. You'll see a small tap on the front of the sump. Open it every week or so, dilute the liquid with water, about ten parts water to one part liquid, and use it to feed your plants.`,
        questions: [
          {
            id: "w5d5-g2-q1",
            type: "diagram-labelling",
            prompt: "Lid: must fit tightly in order to keep ______ out",
            answer: ["flies"],
            maxWords: 1,
            allowNumber: true,
            explanation: "'...not to keep the worms in, as people assume, but to keep flies out.' 'Worms' is the assumption; the answer follows 'but'.",
            tag: "listening.diagram-labelling",
          },
          {
            id: "w5d5-g2-q2",
            type: "diagram-labelling",
            prompt: "Feeding tray: each layer of scraps is covered with damp ______",
            answer: ["newspaper"],
            maxWords: 1,
            allowNumber: true,
            explanation: "'Cover each new layer of scraps with damp newspaper, which stops the surface drying out.'",
            tag: "listening.diagram-labelling",
          },
          {
            id: "w5d5-g2-q3",
            type: "diagram-labelling",
            prompt: "Tray base: worms travel upwards through small ______",
            answer: ["holes"],
            maxWords: 1,
            allowNumber: true,
            explanation: "'The base of every tray is full of small holes ... they climb up through the holes to the next one.'",
            tag: "listening.diagram-labelling",
          },
          {
            id: "w5d5-g2-q4",
            type: "diagram-labelling",
            prompt: "Container under the trays, known as the ______: collects liquid",
            answer: ["sump"],
            maxWords: 1,
            allowNumber: true,
            explanation: "'Underneath everything is a container we call the sump, which collects any liquid that drains down.' 'We call' signals that a term is being named.",
            tag: "listening.diagram-labelling",
          },
          {
            id: "w5d5-g2-q5",
            type: "diagram-labelling",
            prompt: "Tap: liquid is diluted using ______ parts water to one part liquid",
            answer: ["10", "ten"],
            maxWords: 1,
            allowNumber: true,
            explanation: "'...dilute the liquid with water, about ten parts water to one part liquid.'",
            tag: "listening.diagram-labelling",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d5-i1",
        title: "Independent practice: ground-floor plan of a sports centre",
        instructions:
          "You will hear a manager describing the ground floor of the Halden Sports Centre. Sketch the plan from this description first. The building is a rectangle with north at the top. The main entrance is in the middle of the south wall and opens into a lobby with a reception desk facing the entrance. A corridor runs north from the lobby to the back (north) wall. Labelled positions: A = the room west (left) of the lobby, in the front left-hand corner. B = the room east (right) of the lobby, in the front right-hand corner. C = the room on the west side of the corridor, halfway along. D = the room on the east side of the corridor, halfway along. E = the large space in the back left-hand (north-west) corner. F = the large space in the back right-hand (north-east) corner. G = the area at the very end of the corridor, against the north wall. H = a small room inside the lobby, immediately to the right of the reception desk. I = an area outside the building, beside the east wall. Choose the correct letter, A-I, for each place. Play the recording once only.",
        passageIsAudioScript: true,
        passage: `Hello everyone, and welcome to the Halden Sports Centre. I'll run through the layout of the ground floor so you can find your way around.

You've just come in through the main entrance on the south side, and we're standing in the lobby. The reception desk is straight in front of you. The small room just to the right of the desk is the first-aid room; please note it isn't a general office, so membership questions go to the desk itself.

From the lobby, a single corridor runs all the way to the back of the building. But before you go down it, look to your left. The door in the left-hand wall of the lobby leads into the café, which occupies the front corner of the building and has windows onto the car park. On the other side of the lobby, to your right, is the equipment shop.

Now, walking down the corridor. The first door on your left, about halfway along, is the fitness studio, where the yoga and dance classes are held. Directly across the corridor from it, on your right, are the changing rooms. We did consider putting those next to the pool, but there wasn't enough space.

Keep going, and at the far end the corridor finishes at a set of glass doors. Through those is the swimming pool, which takes up the whole back left-hand corner. Sorry, I should be more exact: the glass doors straight ahead lead to the climbing wall, which is built against the back wall. The pool is the large space on the left at the far end, and opposite it, in the back right-hand corner, is the main sports hall, used for badminton and basketball.

The lockers have been moved upstairs, so you won't find them on this plan.`,
        questions: [
          {
            id: "w5d5-i1-q1",
            type: "map-labelling",
            prompt: "First-aid room",
            options: MAP_AI,
            answer: ["H"],
            explanation: "'The small room just to the right of the desk is the first-aid room.' The only small room beside the reception desk is H.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q2",
            type: "map-labelling",
            prompt: "Café",
            options: MAP_AI,
            answer: ["A"],
            explanation:
              "'Look to your left. The door in the left-hand wall of the lobby leads into the café, which occupies the front corner of the building.' Facing north from the entrance, left is west: the front left-hand corner, A.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q3",
            type: "map-labelling",
            prompt: "Equipment shop",
            options: MAP_AI,
            answer: ["B"],
            explanation: "'On the other side of the lobby, to your right, is the equipment shop.' East of the lobby is B.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q4",
            type: "map-labelling",
            prompt: "Fitness studio",
            options: MAP_AI,
            answer: ["C"],
            explanation: "'The first door on your left, about halfway along, is the fitness studio.' West side of the corridor, halfway along, is C.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q5",
            type: "map-labelling",
            prompt: "Changing rooms",
            options: MAP_AI,
            answer: ["D"],
            explanation:
              "'Directly across the corridor from it, on your right, are the changing rooms.' Opposite C is D. 'We did consider putting those next to the pool' is a rejected plan, not the location.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q6",
            type: "map-labelling",
            prompt: "Climbing wall",
            options: MAP_AI,
            answer: ["G"],
            explanation:
              "After correcting himself ('Sorry, I should be more exact'), the speaker says 'the glass doors straight ahead lead to the climbing wall, which is built against the back wall'. The end of the corridor against the north wall is G.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q7",
            type: "map-labelling",
            prompt: "Swimming pool",
            options: MAP_AI,
            answer: ["E"],
            explanation: "'The pool is the large space on the left at the far end', the 'back left-hand corner': E. It is not through the glass doors, as the speaker first said.",
            tag: "listening.maps",
          },
          {
            id: "w5d5-i1-q8",
            type: "map-labelling",
            prompt: "Main sports hall",
            options: MAP_AI,
            answer: ["F"],
            explanation: "'...opposite it, in the back right-hand corner, is the main sports hall.' The north-east corner is F. Position I is not used.",
            tag: "listening.maps",
          },
        ],
      },
    ],
    errorReview: [
      "Not fixing the starting point and the direction of travel before the recording begins.",
      "Confusing left and right because you pictured yourself facing down the page instead of walking in through the entrance.",
      "Labelling a place where something 'used to be' or where the speaker 'considered putting' it.",
      "Writing the first version of a location and not updating it when the speaker self-corrects.",
      "Expecting the answers to follow the alphabetical order of the letters on the plan.",
      "In diagram labelling, writing the technical label you can already see instead of the missing everyday word.",
    ],
    completionCriteria: [
      "You sketched each plan from the written description before listening.",
      "You scored at least 5 out of 6 on the park plan, 4 out of 5 on the diagram and 7 out of 8 on the sports centre plan, each on a single hearing.",
      "In review, you can identify the distractor (former location, rejected plan or self-correction) in each recording.",
    ],
    tags: ["listening.maps", "listening.diagram-labelling", "listening.direction-language"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w5d6",
    week: 5,
    day: 6,
    title: "Time management in Reading and summary completion",
    skill: "strategy",
    minutes: 110,
    objective:
      "Apply a fixed time budget, a skip rule and a checking routine to the Reading test, and complete summaries both from the passage and from a word bank without breaking the word limit.",
    concept: [
      {
        type: "p",
        text: "The Academic Reading test gives you 60 minutes for three passages and 40 questions, and, unlike paper-based Listening, there is no extra time to transfer answers. A candidate aiming at 8.5 can afford only a handful of errors, so the real enemy is not difficulty but an unfinished third passage.",
      },
      { type: "h", text: "The 20-minute budget" },
      {
        type: "table",
        headers: ["Stage", "Time", "What you do"],
        rows: [
          ["Survey", "2-3 minutes", "Title, first lines of paragraphs, question types; decide the order of the question groups"],
          ["Answer", "about 15 minutes", "Work through the groups, writing answers directly on the answer sheet or screen"],
          ["Check", "about 2 minutes", "Word limits, spelling copied from the text, blanks, anything you marked"],
        ],
      },
      {
        type: "p",
        text: "Twenty minutes per passage is the official suggestion. Because the passages tend to become harder, many strong candidates aim for roughly 17, 20 and 23 minutes. Whichever split you choose, write the three finishing times on your question paper at the start and obey them.",
      },
      { type: "h", text: "When to skip" },
      {
        type: "list",
        items: [
          "The 90-second rule: if you have searched for 90 seconds without locating the answer, choose the most likely option, mark the question number and move on.",
          "Every question is worth one mark and there is no penalty for a wrong answer, so a blank is always the worst choice.",
          "Leave the slowest task of a passage (usually matching information or matching headings) until you have done the other groups, which teach you the text.",
          "Return to marked questions only in the checking time of that passage, or at the very end if minutes remain.",
        ],
      },
      { type: "h", text: "The checking routine" },
      {
        type: "list",
        items: [
          "No blanks anywhere.",
          "Completion answers: within the word limit, copied exactly from the passage, singular or plural as in the text.",
          "The completed sentence or summary is grammatical when read through.",
          "TRUE/FALSE not confused with YES/NO; letters not written where words are required.",
        ],
      },
      { type: "h", text: "Summary completion" },
      {
        type: "p",
        text: "A summary restates part of the passage (sometimes all of it) in different words. There are two versions, and they demand different habits.",
      },
      {
        type: "table",
        headers: ["", "Words from the passage", "Words from a bank"],
        rows: [
          ["Answer form", "Copied exactly, within the word limit", "Chosen from a list; usually paraphrases, not words in the text"],
          ["Main skill", "Locating the sentence and lifting the right word", "Understanding the idea and finding its synonym"],
          ["Main trap", "Changing the form of the word or adding an extra word", "A bank word that appears in the passage but does not fit this gap"],
        ],
      },
      {
        type: "list",
        items: [
          "Read the whole summary first; its title or first line tells you which part of the passage it covers.",
          "For each gap, predict the word class and meaning from the surrounding grammar ('a ______' needs a singular noun; 'by ______' may need an -ing form).",
          "Gaps generally follow the order of the passage, so each answer narrows the search for the next.",
          "With a word bank, cross out words of the wrong word class for the gap before choosing.",
          "Word limits: a hyphenated word such as 'high-pitched' counts as one word, and a number written in figures counts as a number, not a word.",
        ],
      },
    ],
    workedExamples: [
      {
        title: "Summary completion with words from the passage",
        body: "Passage: 'The beetle survives the desert by collecting fog. At dawn it climbs to the crest of a dune and tilts its body into the wind, so that droplets condense on its back and run down towards its mouth.'\n\nSummary (ONE WORD ONLY): 'The beetle obtains water from (1) ______. It stands at the top of a (2) ______ and lets moisture form on its (3) ______.'",
        explanation:
          "(1) fog: 'collecting fog' = 'obtains water from'. (2) dune: 'a ______' requires a singular noun; 'the crest of a dune' = 'the top of a'. (3) back: 'droplets condense on its back' = 'moisture form on its'. Note that 'crest' cannot be answer 2: the summary already says 'the top', so the gap needs the thing that has a top.",
      },
      {
        title: "Summary completion with a word bank",
        body: "Passage: 'Sales of the device collapsed within a year, not because it was unreliable but because few customers could work out how to use it.'\n\nSummary: 'The product failed commercially owing to its ______.'\nBank: price, complexity, unreliability, appearance",
        explanation:
          "Answer: complexity. The word does not appear in the passage; it paraphrases 'few customers could work out how to use it'. 'Unreliability' is the attractive distractor because 'unreliable' is in the text, but the passage explicitly excludes it ('not because it was unreliable'). Price and appearance are never mentioned.",
      },
      {
        title: "Applying the skip rule",
        body: "Situation: you are 18 minutes into Passage 2. You have answered eleven of thirteen questions. The remaining two are matching-information items that you have already searched for once.",
        explanation:
          "Enter your best guess for both immediately, circle the question numbers and use the remaining two minutes for the checking routine on the eleven answers you can still protect. Two more minutes of searching might gain one mark; arriving late at Passage 3, where questions are harder and each needs more time, can cost several.",
      },
    ],
    guided: [
      {
        id: "w5d6-g1",
        title: "Guided practice: timing decisions",
        instructions: "Choose the best answer for each exam situation.",
        questions: [
          {
            id: "w5d6-g1-q1",
            type: "multiple-choice",
            prompt: "How long is the Academic Reading test, and is there extra time to transfer answers?",
            options: [
              "60 minutes, plus 10 minutes of transfer time",
              "60 minutes, with no extra transfer time",
              "75 minutes, with no extra transfer time",
              "40 minutes, plus 20 minutes of transfer time",
            ],
            answer: ["60 minutes, with no extra transfer time"],
            explanation:
              "Reading lasts 60 minutes for 40 questions, and answers must be recorded within that hour. The ten-minute transfer period belongs to paper-based Listening only.",
            tag: "reading.time-management",
          },
          {
            id: "w5d6-g1-q2",
            type: "multiple-choice",
            prompt: "You have used your 20 minutes on Passage 1 and two questions remain unanswered. What should you do?",
            options: [
              "Stay with Passage 1 until both are answered.",
              "Leave the two questions blank and return if there is time.",
              "Enter your best guesses, mark the two numbers and start Passage 2.",
              "Re-read the whole of Passage 1 quickly before moving on.",
            ],
            answer: ["Enter your best guesses, mark the two numbers and start Passage 2."],
            explanation:
              "There is no penalty for a wrong answer, so a guess is always better than a blank, and marking the numbers lets you return if minutes remain. Staying on costs time that the harder third passage needs.",
            tag: "reading.time-management",
          },
          {
            id: "w5d6-g1-q3",
            type: "multiple-choice",
            prompt: "A passage has three question groups: sentence completion, True/False/Not Given and matching information. Which order is usually most efficient?",
            options: [
              "Matching information first, because it is the hardest.",
              "Matching information last, after the other groups have familiarised you with the text.",
              "Whatever order the groups are printed in, without exception.",
              "True/False/Not Given last, because it follows passage order.",
            ],
            answer: ["Matching information last, after the other groups have familiarised you with the text."],
            explanation:
              "Matching information does not follow passage order and requires knowledge of every paragraph. Completion and TFNG items do follow the passage, so doing them first means you have read most of the text closely before you start matching.",
            tag: "reading.time-management",
          },
          {
            id: "w5d6-g1-q4",
            type: "multiple-choice",
            prompt: "You have two minutes left at the end of the test. Which check is likely to protect the most marks?",
            options: [
              "Re-reading the introduction of Passage 3.",
              "Changing any True/False/Not Given answers you feel unsure about.",
              "Counting the words in each paragraph.",
              "Confirming that no question is blank and that completion answers obey the word limit and are spelt as in the passage.",
            ],
            answer: ["Confirming that no question is blank and that completion answers obey the word limit and are spelt as in the passage."],
            explanation:
              "Blanks, broken word limits and copying errors are mechanical losses that can be found and fixed in seconds. Changing answers on a feeling, without re-reading the evidence, is as likely to lose marks as to gain them.",
            tag: "reading.time-management",
          },
        ],
      },
      {
        id: "w5d6-g2",
        title: "Guided practice: summary completion using words from the passage",
        instructions:
          "Read the passage, then complete the summary in questions 1-5. Choose ONE WORD ONLY from the passage for each answer. Allow 8 minutes.",
        passage: `In late spring a honeybee colony may divide. The old queen leaves the hive with roughly half of the workers, and the swarm settles temporarily on a nearby branch, where it hangs in a dense cluster. It cannot remain there: exposed to rain and cold, the bees have only the honey they carried with them, and a permanent cavity must be found within a few days.

The search is conducted by a few hundred of the oldest workers, known as scouts. Each flies out alone, inspecting hollow trees and similar spaces within several kilometres. A scout that finds a promising site measures it by walking around the interior, and seems to prefer a cavity with a volume of about forty litres and a small entrance facing away from the prevailing wind. She then returns to the cluster and advertises her discovery with a dance performed on the surface of the swarm. The angle of the dance indicates direction, its duration indicates distance, and, crucially, the number of times she repeats it reflects her estimate of the site's quality.

Other scouts follow the dance, visit the site and, if they agree, dance for it themselves. Since good sites are advertised more vigorously, they attract recruits faster, while support for poor sites fades as their advocates stop dancing. No individual compares the alternatives; the comparison emerges from the competition between groups. The matter is settled not when every scout agrees but when the number of bees present at one site reaches a threshold of around twenty or thirty. Sensing this crowd, the scouts return and produce a high-pitched piping sound that prompts the swarm to warm its flight muscles. Within an hour, the entire cluster takes off and is guided to its new home.`,
        questions: [
          {
            id: "w5d6-g2-q1",
            type: "summary-completion",
            prompt: "After leaving the hive, the swarm gathers for a short time on a ______ close by.",
            answer: ["branch"],
            maxWords: 1,
            explanation: "'The swarm settles temporarily on a nearby branch.' 'Temporarily' = 'for a short time'; 'nearby' = 'close by'. The article 'a' requires a singular noun.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-g2-q2",
            type: "summary-completion",
            prompt: "Older workers called ______ search the surrounding area for a suitable cavity.",
            answer: ["scouts"],
            maxWords: 1,
            explanation: "'The search is conducted by a few hundred of the oldest workers, known as scouts.' 'Known as' = 'called'; the plural verb 'search' requires the plural form.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-g2-q3",
            type: "summary-completion",
            prompt: "A bee assesses the size of a possible home by ______ round the inside of it.",
            answer: ["walking"],
            maxWords: 1,
            explanation: "'A scout ... measures it by walking around the interior.' 'By ______' needs an -ing form; 'interior' = 'the inside'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-g2-q4",
            type: "summary-completion",
            prompt: "The number of repetitions of her dance shows what she thinks of the site's ______.",
            answer: ["quality"],
            maxWords: 1,
            explanation: "'The number of times she repeats it reflects her estimate of the site's quality.' Direction and distance are shown by the angle and duration, not by repetition.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-g2-q5",
            type: "summary-completion",
            prompt: "Once enough bees have gathered at one site, the scouts make a ______ sound, and the swarm prepares to fly.",
            answer: ["piping", "high-pitched"],
            maxWords: 1,
            explanation:
              "'The scouts return and produce a high-pitched piping sound that prompts the swarm to warm its flight muscles.' Either single word from the text completes the summary accurately; a hyphenated word counts as one word.",
            tag: "reading.summary-completion",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d6-i1",
        title: "Independent practice: The Frozen Water Trade",
        instructions:
          "Set a timer for 17 minutes and stop when it rings, guessing any unanswered question. Questions 1-5 summarise paragraphs A and B: choose ONE WORD ONLY from the passage for each answer. Questions 6-10 summarise paragraphs C-E: choose the correct word from the bank (there are more words than gaps).",
        passage: `A. Before mechanical refrigeration, ice was a seasonal luxury. Wealthy households in cold countries stored winter ice in underground chambers, but in warm climates it was almost unknown. That changed in the early nineteenth century, when merchants in the north-eastern United States began cutting ice from frozen lakes and shipping it to ports in the Caribbean, and later as far as India. The idea was at first regarded as absurd. Shipowners feared that a melting cargo would flood their vessels, and the first consignments lost money because nobody at the destination had anywhere to keep the ice once it arrived.

B. Two developments turned a ridiculed scheme into a major industry. The first was insulation. Experiments with various packing materials showed that sawdust, a waste product that timber mills were glad to give away, slowed melting remarkably well, and a cargo so protected could cross the tropics and lose only a third of its weight. The second was a horse-drawn cutter that scored the frozen surface into a grid, allowing uniform blocks to be split off with far less labour. Regular blocks could be stacked tightly, which reduced melting further and made it possible to store ice in vast timber warehouses until late summer.

C. Demand had to be created as well as supplied. Merchants gave ice away free to tavern keepers and taught them to serve chilled drinks, calculating that customers who had once tasted them would not go back. The strategy worked. By the middle of the century ice was no longer a luxury in American cities but a household necessity, delivered to the door and kept in an insulated cabinet known as an icebox. Its consequences reached well beyond cold drinks: fresh meat, fish and dairy produce could now travel long distances by rail, and the diet of city dwellers widened accordingly.

D. The decline of the trade had more than one cause. Machines capable of manufacturing ice had existed since the 1850s, but for decades their product cost more than the natural article and was distrusted by customers. What undermined natural ice was not price but purity. As towns grew, the lakes and rivers from which ice was cut became contaminated with sewage, and doctors began to link outbreaks of disease to the ice supply. Factory ice, made from filtered water, could be advertised as safe. A run of mild winters, which produced poor harvests and sudden shortages, pushed more customers towards the manufacturers.

E. By the 1920s the harvesting of lake ice survived only in remote districts, and the arrival of the electric domestic refrigerator soon ended even that. Little remains of the industry today beyond a few abandoned warehouses. Yet the expectations it created, that food should be fresh and drinks cold in every season, long outlasted the trade that first satisfied them.`,
        questions: [
          {
            id: "w5d6-i1-q1",
            type: "summary-completion",
            prompt: "At first, the owners of ships were afraid that ice carried as cargo would melt and ______ their vessels.",
            answer: ["flood"],
            maxWords: 1,
            explanation: "Paragraph A: 'Shipowners feared that a melting cargo would flood their vessels.' After 'would melt and' a base verb is needed.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q2",
            type: "summary-completion",
            prompt: "The trade became practical when it was found that packing the ice in ______ greatly slowed melting.",
            answer: ["sawdust"],
            maxWords: 1,
            explanation: "Paragraph B: 'sawdust, a waste product that timber mills were glad to give away, slowed melting remarkably well'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q3",
            type: "summary-completion",
            prompt: "A cutter pulled by horses marked the surface of the ice in the pattern of a ______.",
            answer: ["grid"],
            maxWords: 1,
            explanation: "Paragraph B: 'a horse-drawn cutter that scored the frozen surface into a grid'. 'Horse-drawn' = 'pulled by horses'; 'scored' = 'marked'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q4",
            type: "summary-completion",
            prompt: "This meant that ______ of the same size could be removed with much less work and packed closely together.",
            answer: ["blocks"],
            maxWords: 1,
            explanation: "Paragraph B: 'allowing uniform blocks to be split off with far less labour. Regular blocks could be stacked tightly'. 'Uniform' is already expressed by 'of the same size', so the gap needs the noun.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q5",
            type: "summary-completion",
            prompt: "Ice could then be kept for months in enormous ______ built of timber.",
            answer: ["warehouses"],
            maxWords: 1,
            explanation: "Paragraph B: 'made it possible to store ice in vast timber warehouses until late summer'. 'Vast' = 'enormous'. 'Chambers' (paragraph A) were underground stores in private households, not timber buildings.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q6",
            type: "summary-completion",
            prompt: "Merchants built a market by giving ice away so that drinkers would form a ______ they would not give up.",
            options: ICE_BANK,
            answer: ["habit"],
            explanation:
              "Paragraph C: free ice was given to tavern keepers on the calculation 'that customers who had once tasted them would not go back'. The idea of a taste that people keep is a 'habit'. 'Luxury' is in the passage but describes what ice had ceased to be.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q7",
            type: "summary-completion",
            prompt: "Ice also improved the ______ of perishable food to cities, giving residents a more varied diet.",
            options: ICE_BANK,
            answer: ["transport"],
            explanation:
              "Paragraph C: 'fresh meat, fish and dairy produce could now travel long distances by rail, and the diet of city dwellers widened'. 'Travel ... by rail' = 'transport'. 'Storage' is tempting, but 'to cities' requires movement.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q8",
            type: "summary-completion",
            prompt: "For a long time manufactured ice failed to compete, partly because of its ______.",
            options: ICE_BANK,
            answer: ["cost"],
            explanation: "Paragraph D: 'for decades their product cost more than the natural article and was distrusted by customers'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q9",
            type: "summary-completion",
            prompt: "Natural ice eventually lost its customers mainly because of fears about ______.",
            options: ICE_BANK,
            answer: ["hygiene"],
            explanation:
              "Paragraph D: 'What undermined natural ice was not price but purity ... contaminated with sewage ... doctors began to link outbreaks of disease to the ice supply.' Purity and contamination are paraphrased by 'hygiene'; 'not price' rules out 'cost'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d6-i1-q10",
            type: "summary-completion",
            prompt: "The natural ice business was further damaged by unfavourable ______, which made supplies unreliable.",
            options: ICE_BANK,
            answer: ["weather"],
            explanation: "Paragraph D: 'A run of mild winters, which produced poor harvests and sudden shortages, pushed more customers towards the manufacturers.' 'Mild winters' = 'unfavourable weather' for an ice harvest.",
            tag: "reading.summary-completion",
          },
        ],
      },
    ],
    errorReview: [
      "Leaving questions blank instead of guessing, although wrong answers carry no penalty.",
      "Overrunning on Passage 1 because it feels easy to perfect, and reaching Passage 3 with twelve minutes left.",
      "Changing the form of a word taken from the passage ('walk' for 'walking', 'block' for 'blocks') so that the summary is no longer grammatical.",
      "Writing two words where ONE WORD ONLY is required.",
      "Choosing a word-bank item because it appears in the passage, without checking that it fits the meaning of the gap.",
      "Skipping the two-minute check, where word-limit and spelling errors are cheapest to catch.",
    ],
    completionCriteria: [
      "You completed the independent set inside 17 minutes with no blanks and at least 8 out of 10 correct.",
      "You wrote your three target finishing times before starting and can state them from memory.",
      "Every typed answer matched the passage exactly in spelling and number.",
    ],
    tags: ["reading.time-management", "reading.summary-completion"],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w5d7",
    week: 5,
    day: 7,
    title: "Week 5 mock and review: endurance and error analysis by question type",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Sit this week's mock under strict timed conditions, then classify every error by question type and by cause so that next week's practice targets your two weakest areas.",
    concept: [
      {
        type: "p",
        text: "Today has two halves of equal importance: performing and analysing. A mock that is marked and then forgotten improves nothing. A mock whose errors are sorted, explained and turned into two or three precise practice targets is the most valuable session of the week.",
      },
      { type: "h", text: "Endurance: sit it like the real thing" },
      {
        type: "list",
        items: [
          "Do Listening, Reading and Writing back to back, as on test day: about 2 hours 40 minutes with no break between papers.",
          "Phone out of reach, a visible clock, recordings played once only, no dictionary.",
          "Expect concentration to dip in Listening Part 4 and Reading Passage 3. Before each, take one slow breath, re-read the instructions and restart your routine deliberately.",
          "If you lose a question, drop it at once. Recovering quickly is a skill you are practising today.",
          "The exercises in this lesson are a shortened warm-up and a rehearsal of the review method; they do not replace the full mock.",
        ],
      },
      { type: "h", text: "Error analysis by question type" },
      {
        type: "p",
        text: "After marking, do not simply count the total. Enter every wrong or guessed answer in your error log under its question type, then assign one cause from the table. Guessed-but-correct answers go in the log as well: they are errors that happened to be lucky.",
      },
      {
        type: "table",
        headers: ["Cause", "How to recognise it", "Typical fix"],
        rows: [
          ["Comprehension", "Even with unlimited time and the text open, you do not see why the key is right", "Vocabulary and paraphrase work on that passage; re-read the explanation and restate it aloud"],
          ["Technique", "You understood the text but mishandled the task, e.g. NO for NOT GIVEN, a critic's view given to the wrong person", "Re-do the lesson for that question type and drill ten items"],
          ["Timing", "The answer was within your ability but you ran out of time or rushed", "Enforce the passage budget and the 90-second rule in every practice set"],
          ["Mechanical", "Spelling, plural, word limit, transfer error, letter instead of word", "Add the item to the checking routine; keep a personal spelling list"],
        ],
      },
      { type: "h", text: "From log to plan" },
      {
        type: "list",
        items: [
          "Count errors per question type and per cause. Two cells in that grid will usually hold most of your lost marks.",
          "Write one specific target for each: 'matching features: box every name before reading statements', not 'be more careful'.",
          "Re-attempt each wrong question without looking at the key, within 24 hours, and again at the end of next week.",
          "Compare with last week's log. A question type that has disappeared from the log has been learnt; one that persists needs a different method, not more of the same.",
        ],
      },
      {
        type: "tip",
        text: "Raw scores from practice material are a guide to progress, not a prediction. Conversion to bands varies from one test version to another, and Writing and Speaking can only be estimated against the public descriptors, so treat your self-assessment as approximate.",
      },
      {
        type: "example",
        text: "Useful log entry: 'Reading Q31, YNNG, cause: technique. Chose NO; the text never compares the two methods, so NOT GIVEN. Rule: no quotable contradiction means NOT GIVEN.' Useless entry: 'Q31 wrong, careless.'",
      },
    ],
    workedExamples: [
      {
        title: "Classifying an error by cause",
        body: "A learner's mock shows: Listening Q34 (note completion). Answer written: 'sediments'. Key: 'sediment'. The learner says: 'I heard the word clearly and knew what it meant.'",
        explanation:
          "Cause: mechanical. Comprehension and technique were both fine; the mark was lost on an added -s. The fix is not more listening practice but a line in the checking routine ('singular or plural exactly as heard?') and an entry on the personal spelling list.",
      },
      {
        title: "Turning a pattern into a target",
        body: "Error log after the mock: Reading 34/40. Wrong: Q9 (TFNG), Q22, Q24 (matching information), Q37, Q39, Q40 (multiple choice, Passage 3). Q39 and Q40 were answered in the last ninety seconds.",
        explanation:
          "Two patterns emerge. First, three of six errors are multiple choice in Passage 3, two of them rushed: a timing cause, suggesting too long was spent earlier (check the finishing times for Passages 1 and 2). Second, matching information cost two marks: a technique cause. Targets for next week: 'finish Passage 2 by minute 37' and 'matching information: do last, hunt the type of information'. The single TFNG slip is not yet a pattern.",
      },
    ],
    guided: [
      {
        id: "w5d7-g1",
        title: "Guided practice: diagnosing errors",
        instructions: "Each question describes a mistake from a mock test. Choose the best diagnosis or response.",
        questions: [
          {
            id: "w5d7-g1-q1",
            type: "multiple-choice",
            prompt: "In Listening, a learner heard and understood the word but wrote 'enviroment' on the answer sheet. What kind of error is this?",
            options: ["Comprehension", "Technique", "Timing", "Mechanical"],
            answer: ["Mechanical"],
            explanation:
              "The word was 'heard and understood'; only the spelling failed. Spelling, plural and word-limit slips are mechanical errors, fixed through a spelling list and the checking routine rather than more listening.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w5d7-g1-q2",
            type: "multiple-choice",
            prompt: "A learner chose NO for three Yes/No/Not Given items where, on review, the passage says nothing about the claim. What is the most useful response?",
            options: [
              "Read more academic articles to build vocabulary.",
              "Re-drill the NO versus NOT GIVEN test: quote contradicting words or choose NOT GIVEN.",
              "Spend longer on the first passage.",
              "Avoid answering NOT GIVEN in future because it is rarely correct.",
            ],
            answer: ["Re-drill the NO versus NOT GIVEN test: quote contradicting words or choose NOT GIVEN."],
            explanation:
              "Three errors of the same kind on one question type indicate a technique cause. The passage 'says nothing', so the learner understood it but applied the wrong rule. NOT GIVEN is a normal, frequent answer.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w5d7-g1-q3",
            type: "multiple-choice",
            prompt: "A learner left the last four questions of Passage 3 blank because time ran out. What should the error log record?",
            options: [
              "A comprehension problem with Passage 3.",
              "A mechanical error in transferring answers.",
              "A timing error: enforce the passage budget and never leave a blank.",
              "Nothing, because unanswered questions are not errors.",
            ],
            answer: ["A timing error: enforce the passage budget and never leave a blank."],
            explanation:
              "The questions were never attempted, so nothing is known about comprehension. 'Time ran out' is a timing cause, and since there is no penalty for wrong answers, four blanks threw away four chances of a mark.",
            tag: "reading.time-management",
          },
          {
            id: "w5d7-g1-q4",
            type: "multiple-choice",
            prompt: "Which error-log entry will be most useful next week?",
            options: [
              "Q27 wrong. Must concentrate harder.",
              "Q27: unlucky, the question was badly written.",
              "Q27, matching features: gave the critic's objection to the wrong researcher. Next time box each name and separate claim from criticism.",
              "Q27: reading score 33, need 37.",
            ],
            answer: ["Q27, matching features: gave the critic's objection to the wrong researcher. Next time box each name and separate claim from criticism."],
            explanation:
              "A useful entry names the question type, the exact mistake and a concrete action. 'Concentrate harder' and a bare score give you nothing to practise.",
            tag: "strategy.error-analysis",
          },
          {
            id: "w5d7-g1-q5",
            type: "multiple-choice",
            prompt: "A learner guessed between two options on five multiple-choice questions and happened to get four right. How should these be treated in review?",
            options: [
              "Ignore them, since most were correct.",
              "Log all five as errors to analyse, because the method did not produce the answer.",
              "Log only the one that was wrong.",
              "Deduct four marks from the score.",
            ],
            answer: ["Log all five as errors to analyse, because the method did not produce the answer."],
            explanation:
              "A lucky guess reveals the same gap as an unlucky one. Reviewing all five shows which distractor types the learner cannot yet eliminate; the score itself stays as marked.",
            tag: "strategy.error-analysis",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w5d7-i1",
        title: "Timed reading: The Hidden Cost of Light",
        instructions:
          "Allow exactly 17 minutes. The passage has five paragraphs, A-E. Questions 1-3: which paragraph contains the information? Questions 4-7: do the statements agree with the claims of the writer (YES, NO or NOT GIVEN)? Questions 8-10: complete each sentence with ONE WORD ONLY from the passage.",
        passage: `A. For almost all of evolutionary history, the night was dark. The only illumination came from the moon and stars, and living things adapted to a dependable cycle of light and darkness. Within the last century and a half that cycle has been broken across much of the planet. Satellite images show continents outlined in light, and in the most heavily populated regions the majority of people can no longer see the Milky Way from where they live.

B. The loss to astronomers was the first to be noticed, but it is far from the most serious. Many animals navigate by natural light. Newly hatched sea turtles find the ocean by heading for the brightest horizon, which was once always the sea; on developed coasts they crawl inland towards hotels and roads instead. Migrating birds, which often travel at night, are drawn off course by illuminated towers and circle them until they are exhausted. Insects suffer in vast numbers, and because so many of them pollinate plants or feed other animals, the consequences spread through entire food webs.

C. Human beings are not exempt. Exposure to light in the evening delays the release of melatonin, the hormone that prepares the body for sleep, and light with a strong blue component is particularly effective at doing so. This matters because the white light-emitting diodes now replacing older orange street lamps are rich in exactly those wavelengths. Cities adopted them to cut electricity consumption, a worthwhile aim; but cheaper light has tended to mean more light, and in several places the energy saved by efficient lamps has been cancelled out by the installation of additional ones.

D. It is often assumed that bright streets are safe streets, and that any reduction in lighting must be paid for in crime and accidents. The evidence for this is surprisingly weak. When a number of English local authorities dimmed or switched off street lights after midnight to save money, researchers who compared the figures before and after found no detectable increase in either road collisions or recorded crime. Glare from badly designed lamps can, in fact, make it harder to see, by creating deep shadows beside pools of dazzling brightness.

E. Unlike most forms of pollution, this one leaves no residue: switch off the source and the problem disappears at once. Nor does solving it require darkness. Lamps can be shielded so that they shine downwards rather than into the sky, fitted with warmer-coloured bulbs, and dimmed when nobody is about. What is lacking, in my view, is not technology but attention. We regulate noise and smoke because we recognise them as nuisances, whereas light is still thought of as purely beneficial, and until that assumption is questioned, the night will go on getting brighter.`,
        questions: [
          {
            id: "w5d7-i1-q1",
            type: "matching-information",
            prompt: "an example of an energy-saving measure that failed to reduce energy use",
            options: PARAS_AE,
            answer: ["C"],
            explanation:
              "Paragraph C: 'in several places the energy saved by efficient lamps has been cancelled out by the installation of additional ones'. Paragraph D mentions switching lights off 'to save money' but not a failure to save energy.",
            tag: "reading.matching-information",
          },
          {
            id: "w5d7-i1-q2",
            type: "matching-information",
            prompt: "a comparison with other kinds of pollution that are already controlled by rules",
            options: PARAS_AE,
            answer: ["E"],
            explanation: "Paragraph E: 'We regulate noise and smoke because we recognise them as nuisances, whereas light is still thought of as purely beneficial.'",
            tag: "reading.matching-information",
          },
          {
            id: "w5d7-i1-q3",
            type: "matching-information",
            prompt: "a description of animals mistaking artificial light for a natural guide",
            options: PARAS_AE,
            answer: ["B"],
            explanation:
              "Paragraph B: turtles head 'for the brightest horizon, which was once always the sea; on developed coasts they crawl inland towards hotels and roads instead'.",
            tag: "reading.matching-information",
          },
          {
            id: "w5d7-i1-q4",
            type: "yes-no-not-given",
            prompt: "The damage done to astronomy is the most important effect of artificial light at night.",
            options: YNNG,
            answer: ["NO"],
            explanation: "Paragraph B: 'The loss to astronomers was the first to be noticed, but it is far from the most serious.' First noticed is not most important.",
            tag: "reading.ynng",
          },
          {
            id: "w5d7-i1-q5",
            type: "yes-no-not-given",
            prompt: "Trying to reduce the electricity used by street lighting was a sensible goal.",
            options: YNNG,
            answer: ["YES"],
            explanation: "Paragraph C: 'Cities adopted them to cut electricity consumption, a worthwhile aim'. The evaluative adjective 'worthwhile' gives the writer's view.",
            tag: "reading.ynng",
          },
          {
            id: "w5d7-i1-q6",
            type: "yes-no-not-given",
            prompt: "There is strong evidence that reducing street lighting leads to more crime.",
            options: YNNG,
            answer: ["NO"],
            explanation:
              "Paragraph D: 'It is often assumed' (a reported view) '... The evidence for this is surprisingly weak', and researchers 'found no detectable increase in either road collisions or recorded crime'.",
            tag: "reading.ynng",
          },
          {
            id: "w5d7-i1-q7",
            type: "yes-no-not-given",
            prompt: "Most people living in cities would be willing to accept dimmer street lighting.",
            options: YNNG,
            answer: ["NOT GIVEN"],
            explanation: "The writer discusses the effects of dimming and what is technically possible, but says nothing about what city residents would accept.",
            tag: "reading.ynng",
          },
          {
            id: "w5d7-i1-q8",
            type: "sentence-completion",
            prompt: "Light in the evening slows the release of ______, a hormone that readies the body for sleep.",
            answer: ["melatonin"],
            maxWords: 1,
            explanation: "Paragraph C: 'delays the release of melatonin, the hormone that prepares the body for sleep'. 'Delays' = 'slows'.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d7-i1-q9",
            type: "sentence-completion",
            prompt: "To stop light escaping upwards, lamps can be ______.",
            answer: ["shielded"],
            maxWords: 1,
            explanation: "Paragraph E: 'Lamps can be shielded so that they shine downwards rather than into the sky.' 'Dimmed' and 'fitted' also follow 'can be', but they do not concern the direction of the light.",
            tag: "reading.summary-completion",
          },
          {
            id: "w5d7-i1-q10",
            type: "sentence-completion",
            prompt: "According to the writer, what the problem needs is not new technology but more ______.",
            answer: ["attention"],
            maxWords: 1,
            explanation: "Paragraph E: 'What is lacking, in my view, is not technology but attention.'",
            tag: "reading.summary-completion",
          },
        ],
      },
      {
        id: "w5d7-i2",
        title: "Timed listening: Part 3, planning a presentation",
        instructions:
          "You will hear two students, Priya and Tom, planning a presentation on vertical farming. Read the questions (30 seconds), then play the recording once. Questions 1-3: choose the correct option. Questions 4-7: write ONE WORD AND/OR A NUMBER.",
        passageIsAudioScript: true,
        passage: `Priya: Hi Tom. Have you got a minute to go through the presentation on vertical farming?
Tom: Sure. I've read the three articles you sent. I thought the one by the engineering team was the most useful, although it was hard going.
Priya: Really? I found it too technical. I'd rather build the talk around the economics paper.
Tom: OK, but we do need some explanation of how the systems work. Could we open with a diagram of one?
Priya: A diagram's fine. I was going to suggest a video, but the room we've been given doesn't have speakers.
Tom: Diagram it is, then. What comes next?
Priya: The advantages. Everyone talks about saving land, but I think the stronger argument is water. These farms recycle nearly all of it.
Tom: Agreed, and it's easier to illustrate with figures. Then the drawbacks?
Priya: Yes. The obvious one is the start-up cost.
Tom: I'd say the bigger issue is the running cost, particularly electricity for the lights. That's what has forced several companies to close.
Priya: Fair enough, you know that literature better than I do. Let's make energy the main drawback.
Tom: And we should be honest about the range of crops. At the moment it only really pays for salad leaves and herbs. Nobody's growing wheat in a warehouse.
Priya: Good point. How shall we divide it up?
Tom: I'll take the technology and the drawbacks, if you do the advantages and the conclusion.
Priya: Fine. We've got fifteen minutes in total, haven't we?
Tom: Twelve, plus three for questions. So we can't have more than about ten slides.
Priya: Right. Let's meet again on Thursday. I can't do Wednesday because of my lab session.
Tom: Thursday at two, in the library café?
Priya: Perfect.`,
        questions: [
          {
            id: "w5d7-i2-q1",
            type: "multiple-choice",
            prompt: "How will the students begin their presentation?",
            options: ["With a short video", "With a diagram of a farming system", "With a summary of the economics paper"],
            answer: ["With a diagram of a farming system"],
            explanation:
              "Tom: 'Could we open with a diagram of one?' Priya: 'A diagram's fine.' The video is rejected because 'the room ... doesn't have speakers'.",
            tag: "listening.section3",
          },
          {
            id: "w5d7-i2-q2",
            type: "multiple-choice",
            prompt: "Which advantage of vertical farming do they decide to emphasise?",
            options: ["The saving of land", "The speed of crop growth", "The reduction in water use"],
            answer: ["The reduction in water use"],
            explanation: "Priya: 'Everyone talks about saving land, but I think the stronger argument is water.' Tom: 'Agreed'. Land is the common view that is set aside.",
            tag: "listening.section3",
          },
          {
            id: "w5d7-i2-q3",
            type: "multiple-choice",
            prompt: "What do they agree is the main drawback?",
            options: ["The cost of energy", "The cost of setting up a farm", "The shortage of trained staff"],
            answer: ["The cost of energy"],
            explanation:
              "Priya first proposes 'the start-up cost'; Tom argues for 'the running cost, particularly electricity', and Priya gives way: 'Fair enough ... Let's make energy the main drawback.'",
            tag: "listening.section3",
          },
          {
            id: "w5d7-i2-q4",
            type: "sentence-completion",
            prompt: "At present, vertical farming is only profitable for salad leaves and ______.",
            answer: ["herbs"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Tom: 'At the moment it only really pays for salad leaves and herbs.' 'Pays' = 'is profitable'. Wheat is mentioned as something nobody grows this way.",
            tag: "listening.section3",
          },
          {
            id: "w5d7-i2-q5",
            type: "sentence-completion",
            prompt: "The student who will present the conclusion is ______.",
            answer: ["Priya"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Tom: 'I'll take the technology and the drawbacks, if you do the advantages and the conclusion.' He is speaking to Priya, who answers 'Fine'.",
            tag: "listening.section3",
          },
          {
            id: "w5d7-i2-q6",
            type: "sentence-completion",
            prompt: "The talk itself, not counting questions, must last ______ minutes.",
            answer: ["12", "twelve"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Priya: 'fifteen minutes in total'. Tom: 'Twelve, plus three for questions.' Fifteen is the total; ten is the number of slides.",
            tag: "listening.section3",
          },
          {
            id: "w5d7-i2-q7",
            type: "sentence-completion",
            prompt: "The students will meet again on ______.",
            answer: ["Thursday"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Priya: 'Let's meet again on Thursday. I can't do Wednesday because of my lab session.' Tom confirms: 'Thursday at two'.",
            tag: "listening.section3",
          },
        ],
      },
    ],
    errorReview: [
      "Marking the mock, noting the total and moving on without logging errors by question type and cause.",
      "Labelling every mistake 'careless', which hides technique and timing problems that can be trained.",
      "Ignoring guessed-but-correct answers during review.",
      "Sitting the papers on different days or with pauses, so that the mock never tests endurance.",
      "Treating a practice score as an exact band prediction instead of evidence of which skills to work on.",
      "Setting vague targets ('improve reading') instead of one concrete action per weak question type.",
    ],
    completionCriteria: [
      "You completed the full mock in one sitting under timed conditions.",
      "Every wrong or guessed answer is in your error log with a question type, a cause and a corrective action.",
      "You have written two specific targets for week 6 based on the two largest cells in your error grid.",
      "You scored at least 8 out of 10 on the timed reading and 6 out of 7 on the timed listening in this lesson.",
    ],
    tags: ["mock", "strategy.error-analysis", "reading.time-management", "reading.ynng", "reading.matching-information", "listening.section3"],
  },
];
