import type { Lesson } from "../../types";

// Week 4 — Speak with Confidence.
// All questions, cue cards and model answers below are original and written for this app.
// Model answers are transcripts of natural speech, so they contain contractions and spoken discourse markers.

const SPEAKING_CHECK: string[] = [
  "Fluency and Coherence: did you keep going without long silences, and could a listener follow the order of your ideas?",
  "Lexical Resource: did you use precise words and natural collocations, and paraphrase when a word would not come?",
  "Grammatical Range and Accuracy: did you use the tense the question required and include some complex sentences (because, although, if, which)?",
  "Pronunciation: listen to your recording; were word endings clear, were key words stressed, and did you pause between ideas and not in the middle of phrases?",
];

const SPEAKING_CRITERIA: string[] = [
  "Fluency and Coherence",
  "Lexical Resource",
  "Grammatical Range and Accuracy",
  "Pronunciation",
];

export const week4: Lesson[] = [
  // ───────────────────────── Day 1 ─────────────────────────
  {
    id: "w4d1",
    week: 4,
    day: 1,
    title: "Speaking Part 1: Natural Answers of the Right Length",
    skill: "speaking",
    minutes: 100,
    objective:
      "Answer Part 1 questions on familiar topics directly and naturally in two to four sentences, using the tense each question requires.",
    concept: [
      {
        type: "p",
        text: "The Speaking test is a face-to-face interview lasting 11 to 14 minutes. Part 1 takes 4 to 5 minutes: after checking your identity, the examiner asks short questions on two or three familiar topics such as your home, work or studies, free time, food or the weather. The questions are easy on purpose. What is being sampled is how comfortably you handle everyday English.",
      },
      { type: "h", text: "How long should an answer be?" },
      {
        type: "p",
        text: "Aim for two to four sentences, roughly ten to twenty seconds. A one-word or one-sentence answer gives the examiner nothing to assess; a one-minute speech sounds rehearsed and will be interrupted, because the examiner has a set of questions to get through. Being interrupted is not a penalty, but it tells you that your answers are too long for this part.",
      },
      { type: "h", text: "Answer, then add" },
      {
        type: "list",
        items: [
          "Answer the question directly in your first few words.",
          "Add a reason: because, since, mainly because.",
          "Add a detail or example: for instance, especially, usually.",
          "Or add a contrast: although, whereas when I was younger, but these days.",
        ],
      },
      {
        type: "table",
        headers: ["Question", "Too short", "Natural length"],
        rows: [
          [
            "Do you like cooking?",
            "Yes, I do.",
            "I do, actually, though I'm no expert. I mostly cook simple things in the evening because it helps me switch off after work.",
          ],
          [
            "How do you usually get to work?",
            "By bus.",
            "By bus, most days. It takes about forty minutes, but if the traffic's really bad I sometimes get off early and walk the last bit.",
          ],
        ],
      },
      { type: "h", text: "Listen for the tense" },
      {
        type: "p",
        text: "Part 1 questions move between time frames, and the question tells you which one to use. 'Do you ...?' asks about habits (present simple). 'Did you ... as a child?' asks about the past (past simple, used to). 'Have you ever ...?' asks about experience (present perfect). 'Would you like to ...?' asks about wishes (would, I'd love to). Matching the tense is an easy way to show grammatical control.",
      },
      {
        type: "tip",
        text: "It is fine not to like something or not to have an opinion. 'Not really, to be honest' followed by a reason is a perfectly good answer. You are assessed on your English, not on how interesting your life is.",
      },
      { type: "h", text: "Sounding natural" },
      {
        type: "list",
        items: [
          "Use contractions: I'm, I've, it's, don't.",
          "Use ordinary spoken openers sparingly: Well, Actually, To be honest, It depends.",
          "Do not repeat the whole question back ('Yes, I like cooking because cooking is ...').",
          "Do not recite prepared paragraphs. Examiners are trained to recognise memorised language, and it cannot show your real level.",
          "If you did not hear the question, simply ask: 'Sorry, could you say that again?'",
        ],
      },
    ],
    workedExamples: [
      {
        title: "A habit question: answer, reason, detail",
        body: `Question: Do you like cooking?

Model answer: I do, actually, though I wouldn't call myself an expert. I mostly cook simple things in the evening, rice, lentils, maybe some fish, because it helps me switch off after work. At weekends I sometimes try something more ambitious, and that's usually when things go wrong.`,
        explanation:
          "The first two words answer the question. The speaker then adds a qualification (though ...), a reason (because it helps me switch off) and a small contrast (At weekends ...). Three sentences, about fifteen seconds, with natural collocations such as 'switch off after work' and 'try something more ambitious'.",
      },
      {
        title: "A question about the past: switching tense",
        body: `Question: What did you enjoy doing as a child?

Model answer: I used to love flying kites, especially in winter when the wind was right. My cousins and I would spend whole afternoons on the roof trying to cut each other's strings. I haven't done it for years, though; I doubt I'd even remember how.`,
        explanation:
          "The question uses 'did', so the answer uses past forms: 'used to love' and 'would spend' for repeated past actions. The final sentence moves to the present perfect (I haven't done it for years) to connect the past with now. This range comes from simply listening to the question.",
      },
      {
        title: "A question you have little to say about",
        body: `Question: Do you like wearing watches?

Model answer: Not really, to be honest. I wore one at school because we weren't allowed phones, but these days I just check the time on my mobile. I can see why people like them as jewellery, though; a nice watch does look smart.`,
        explanation:
          "An honest negative answer is extended with a past habit, a present habit and a concession about other people. The speaker never pretends to an enthusiasm they do not have, and still produces three accurate, varied sentences.",
      },
    ],
    guided: [
      {
        id: "w4d1-g1",
        title: "Part 1: guided practice",
        instructions:
          "Answer the four questions, then record yourself on the two speaking tasks. Listen to each recording once before you look at the model.",
        questions: [
          {
            id: "w4d1-g1-q1",
            type: "multiple-choice",
            prompt: "Examiner: 'Do you work or are you a student?' Which answer is the most appropriate for Part 1?",
            options: [
              "I work.",
              "I work. I'm an accountant at a small firm in the city centre, and I've been there for about three years now.",
              "Thank you for this question. Work is a very important part of human life and society, and there are many kinds of jobs in the modern world, which I will now describe in turn.",
              "Student.",
            ],
            answer: [
              "I work. I'm an accountant at a small firm in the city centre, and I've been there for about three years now.",
            ],
            explanation:
              "It answers directly and adds two relevant details. The one-word answers give the examiner nothing to assess, and the long version is a speech that does not answer the question.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-g1-q2",
            type: "multiple-choice",
            prompt:
              "Which extension technique is used here? 'I really enjoy swimming now, whereas when I was a child I was terrified of water.'",
            options: ["Contrast with the past", "Giving a reason", "Giving an example", "Asking the examiner a question"],
            answer: ["Contrast with the past"],
            explanation: "'Whereas when I was a child' sets a past situation against the present one.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-g1-q3",
            type: "multiple-choice",
            prompt: "Examiner: 'What did you enjoy doing as a child?' Which opening matches the question?",
            options: [
              "I used to love flying kites with my cousins.",
              "I love flying kites with my cousins.",
              "I will love flying kites with my cousins.",
              "I have been loving flying kites with my cousins.",
            ],
            answer: ["I used to love flying kites with my cousins."],
            explanation: "The question is about the past ('did ... as a child'), so 'used to' or the past simple is needed.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-g1-q4",
            type: "multiple-choice",
            prompt: "You do not catch a Part 1 question. What is the best thing to do?",
            options: [
              "Say: 'Sorry, could you say that again, please?'",
              "Stay silent and wait for the next question.",
              "Guess the topic and give a long answer about it.",
              "Say: 'I don't know.'",
            ],
            answer: ["Say: 'Sorry, could you say that again, please?'"],
            explanation:
              "Asking for repetition is normal communication and is not penalised. Silence or an answer to a different question helps nobody.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-g1-q5",
            type: "open-speaking",
            prompt: `Record your answers to these Part 1 questions about your home town. Aim for two to four sentences each.

1. Where is your home town?
2. What do you like most about it?
3. Has it changed much since you were a child?`,
            seconds: 75,
            guidance: [
              "Each answer should start with a direct reply, then add a reason, detail or contrast.",
              "Question 3 needs the present perfect ('it has changed', 'they have built').",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. It's a medium-sized town in the north of the country, about four hours from the capital by train. It's best known for its river and its mango orchards.

2. Probably the pace of life. Nobody's in a hurry there, so when I go back I can actually sit by the river with a cup of tea and do nothing, which is impossible where I live now.

3. Oh, enormously. When I was a child there was one main road and hardly any traffic, but they've built a bypass and a couple of shopping centres since then. It's more convenient, I suppose, although it's lost a bit of its character.`,
            tag: "speaking.part1",
          },
          {
            id: "w4d1-g1-q6",
            type: "open-speaking",
            prompt: `Record your answers to these Part 1 questions about your daily routine.

1. What time do you usually get up?
2. Do you prefer mornings or evenings?
3. Would you like to change anything about your daily routine?`,
            seconds: 75,
            guidance: [
              "Question 1 is a habit (present simple with 'usually', 'on weekdays'). Question 3 needs 'I'd like to' or 'I wish I could'.",
              "Avoid starting every answer with the same word; vary your openers.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. Around six on weekdays, because I like to have a quiet hour before I leave for work. At weekends it's a different story; I can easily sleep until nine.

2. Mornings, definitely. My head's much clearer, so I try to do anything that needs concentration before lunch. By the evening I'm only good for watching something or chatting with friends.

3. Yes, I'd love to fit in some exercise. At the moment I go straight from my desk to the sofa, more or less, so I'd like to start walking for half an hour after work if I can get into the habit.`,
            tag: "speaking.part1",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d1-i1",
        title: "Part 1: independent practice",
        instructions:
          "Answer the four questions, then record all three topic sets as if they were a complete Part 1 (about four to five minutes in total).",
        questions: [
          {
            id: "w4d1-i1-q1",
            type: "short-answer",
            prompt: "Part 1 of the Speaking test lasts four to how many minutes? Write a number.",
            answer: ["5", "five"],
            maxWords: 1,
            allowNumber: true,
            explanation: "Part 1 lasts 4 to 5 minutes; the whole test lasts 11 to 14 minutes.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-i1-q2",
            type: "multiple-choice",
            prompt: "Examiner: 'Tell me about your home town.' Which answer sounds memorised and unnatural?",
            options: [
              "My home town is a bustling metropolis replete with a plethora of amenities, and it is renowned far and wide for its myriad attractions.",
              "It's a small town on the coast. It's quiet most of the year, but it gets really busy in summer when the tourists arrive.",
              "It's quite an industrial place, to be honest, but there's a nice old market in the centre that I've always liked.",
              "I'm from a village, actually, not a town. There are only about two thousand people, so everybody knows everybody.",
            ],
            answer: [
              "My home town is a bustling metropolis replete with a plethora of amenities, and it is renowned far and wide for its myriad attractions.",
            ],
            explanation:
              "It strings together showy written phrases and tells the listener nothing specific. The other answers are simple, personal and concrete, which is what natural speech sounds like.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-i1-q3",
            type: "error-correction",
            prompt: "Which version corrects the error? 'I am living here since five years.'",
            options: [
              "I have lived here for five years.",
              "I am living here for five years ago.",
              "I live here since five years.",
              "I have lived here since five years.",
            ],
            answer: ["I have lived here for five years."],
            explanation:
              "A situation that started in the past and continues now needs the present perfect, with 'for' + a period of time ('since' is used with a starting point, such as 'since 2020').",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-i1-q4",
            type: "multiple-choice",
            prompt: "Examiner: 'Would you like to learn another language in the future?' Which opening matches the question?",
            options: [
              "I'd love to learn Japanese one day, mainly because I'm fascinated by the writing system.",
              "I learned Japanese one day because of the writing system.",
              "I am learn Japanese because the writing system.",
              "Yes, I like.",
            ],
            answer: ["I'd love to learn Japanese one day, mainly because I'm fascinated by the writing system."],
            explanation:
              "'Would you like to ...?' asks about a wish, so 'I'd love to' or 'I'd like to' is the natural reply, followed by a reason.",
            tag: "speaking.part1",
          },
          {
            id: "w4d1-i1-q5",
            type: "open-speaking",
            prompt: `Topic: food and cooking.

1. What is your favourite meal of the day?
2. Who does most of the cooking in your home?
3. Did you learn to cook when you were young?
4. Is there a dish you would like to learn to make?`,
            seconds: 100,
            guidance: [
              "Listen for the tense of each question: present habit, present habit, past, wish.",
              "Use at least two food collocations (home-cooked meal, grab a snack, from scratch).",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. Breakfast, without a doubt. It's the only meal I never rush; I like to sit down with eggs and paratha and a proper cup of tea before the day starts.

2. My mother does on weekdays, but my brother and I take over at the weekend to give her a break. We're not as good as she is, but nobody complains too loudly.

3. Not really. I was always told to go and study, so I only started when I moved away for university and got tired of eating out.

4. Yes, biryani. My grandmother makes it from scratch and it takes her most of a day. I'd like to learn it from her properly while I still can.`,
            tag: "speaking.part1",
          },
          {
            id: "w4d1-i1-q6",
            type: "open-speaking",
            prompt: `Topic: reading.

1. Do you read much in your free time?
2. What kind of things do you prefer to read?
3. Have you ever read a book more than once?
4. Do you think you will read more or less in the future?`,
            seconds: 100,
            guidance: [
              "Question 3 needs the present perfect; question 4 needs a future form or 'I'll probably'.",
              "If the honest answer is 'no', say so and explain why.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. Less than I'd like to, honestly. I read a lot for work, so by the evening my eyes are tired, but I do try to get through a chapter or two before bed.

2. Mostly non-fiction: history, and the occasional biography. I like feeling that I've learned something, although I'll pick up a detective novel when I'm on holiday.

3. Yes, a few. There's one collection of short stories I've read at least three times, and I notice something different each time, probably because I've changed in between.

4. More, I hope. I've started listening to audiobooks on my commute, which doesn't quite feel like reading, but it means I'll probably get through far more books than before.`,
            tag: "speaking.part1",
          },
          {
            id: "w4d1-i1-q7",
            type: "open-speaking",
            prompt: `Topic: weather and seasons.

1. What is the weather like where you live at this time of year?
2. Which season do you like best?
3. Does the weather ever affect your mood?`,
            seconds: 75,
            guidance: [
              "Use weather collocations: heavy rain, a cool breeze, humid, pouring down.",
              "Give a concrete example for question 3 and do not stop at a general statement.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. It's the cool, dry part of the year at the moment, so the mornings are misty and you need a jumper, but by midday it's pleasantly warm. It's by far the most comfortable time.

2. Winter, for exactly that reason. The summer here is so hot and humid that you don't want to move, whereas in winter people are out in the parks and there are food stalls everywhere.

3. It does, yes. If it's been pouring down for a week during the monsoon and I can't get out, I get quite restless and irritable. One sunny morning and I'm a different person.`,
            tag: "speaking.part1",
          },
        ],
      },
    ],
    errorReview: [
      "Giving one-word or one-sentence answers that leave the examiner nothing to assess.",
      "Giving very long, speech-like answers in Part 1 and being cut off on most questions.",
      "Answering in the present tense when the question asked about the past or about a wish.",
      "Repeating the whole question back before answering ('Yes, I like cooking because cooking is ...').",
      "Reciting memorised paragraphs full of showy vocabulary instead of answering personally.",
      "Using 'since' with a period of time ('since five years') or the present continuous for a continuing situation ('I am living here since ...').",
    ],
    completionCriteria: [
      "Answered all four objective questions in each set correctly, or reviewed the explanation for any you missed.",
      "Recorded all five speaking tasks, with most answers between ten and twenty seconds long.",
      "Listened to each recording and noted one thing to improve under each of the four criteria.",
    ],
    tags: ["speaking.part1", "speaking.fluency"],
  },

  // ───────────────────────── Day 2 ─────────────────────────
  {
    id: "w4d2",
    week: 4,
    day: 2,
    title: "Speaking Part 2: The One-Minute Plan and the Two-Minute Talk",
    skill: "speaking",
    minutes: 110,
    objective:
      "Use the one-minute preparation time to make keyword notes and deliver a clearly structured long turn that lasts the full two minutes.",
    concept: [
      {
        type: "p",
        text: "In Part 2 the examiner gives you a task card with a topic and three or four points to cover. You have one minute to prepare and may make notes; then you speak for one to two minutes without interruption. The examiner stops you when the time is up and may ask one or two brief rounding-off questions. This is the only part of the test in which you must organise a long stretch of speech by yourself.",
      },
      { type: "h", text: "Using the minute" },
      {
        type: "list",
        items: [
          "First 10 seconds: choose your subject and stick to it. The first idea that you can talk about easily is the right one.",
          "Next 40 seconds: write three to five keywords for each point on the card. Write words, never sentences.",
          "Add two or three good vocabulary items or a small story detail you want to include.",
          "Last 10 seconds: decide on your first sentence.",
        ],
      },
      {
        type: "example",
        text: "Card: Describe a time you helped someone learn something new. Notes: WHO grandma, cousin abroad / WHAT video calls, only used phone calls / HOW too fast at first, card with 4 steps, practise next room, 3-4 afternoons / FELT impatient, then proud; slow down; calls every Sunday now",
      },
      { type: "h", text: "A structure for two minutes" },
      {
        type: "table",
        headers: ["Stage", "What to do", "Approximate time"],
        rows: [
          ["Opening", "One sentence that names your subject", "5 to 10 seconds"],
          ["First points", "Cover the factual points briefly (who, what, where, when)", "30 to 40 seconds"],
          ["Story or description", "Give the details: what happened, what it looked like, what was said", "40 to 50 seconds"],
          ["Explain", "Answer the final 'and explain why/how' point fully", "30 to 40 seconds"],
        ],
      },
      {
        type: "p",
        text: "The last point on the card, usually 'and explain why ...' or 'how you felt', is where your most interesting language appears: reasons, feelings, comparisons, reflections. Many candidates rush it in one sentence. Give it at least a quarter of your time.",
      },
      { type: "h", text: "If you run out of things to say" },
      {
        type: "list",
        items: [
          "Move in time: what it was like before, what happened afterwards, what you expect in future.",
          "Add a contrast: how it differs from something similar, or from what you expected.",
          "Add feelings and reactions, yours or other people's.",
          "Add a hypothetical: 'If I had the chance, I'd ...'",
        ],
      },
      {
        type: "tip",
        text: "Keep talking until the examiner stops you. Being stopped at two minutes is normal and is not a sign that anything has gone wrong. Stopping at fifty seconds, on the other hand, wastes more than half of your opportunity.",
      },
      {
        type: "p",
        text: "You may glance at your notes while speaking, but do not read from them. The card asks for a real or realistic experience; if nothing matches exactly, adapt something close. Nobody checks whether the story is true, only how well you tell it.",
      },
    ],
    workedExamples: [
      {
        title: "From notes to a full long turn",
        body: `Card: Describe a time you helped someone learn something new.
You should say: who you helped; what they wanted to learn; how you helped them; and explain how you felt about the experience.

Model answer: I'd like to talk about the time I taught my grandmother to make video calls. This was about two years ago, just after my cousin moved abroad for work. She was really missing him, and although she'd had a smartphone for a while, she only ever used it for ordinary calls. So one weekend she asked me whether there was a way she could actually see him when they talked.

At first I made the mistake of explaining everything at once, the apps, the icons, the settings, and I could see she was getting lost. So I changed my approach. I wrote the steps on a card in large letters, just four of them, and I got her to do each step herself while I more or less sat on my hands so I wouldn't be tempted to take over. We practised by calling my phone from the next room, which she found hilarious. It probably took three or four afternoons before she could do it without the card.

As for how I felt, honestly, I was a bit impatient at the beginning, but that changed completely the first time she called my cousin on her own. She was so proud of herself, and he was amazed. It made me realise that teaching someone isn't really about how much you know; it's about slowing down and seeing the problem from their side. These days she calls him every Sunday, and she's even started sending voice messages, so I may have created a monster.`,
        explanation:
          "The talk follows the card in order. The first paragraph covers 'who' and 'what' quickly; the second tells the story of 'how' with specific details (the card, the next room, three or four afternoons); the third gives the final point real space, with a change of feeling, a reflection and a move to the present. At a natural pace this lasts about two minutes. Note the range of tenses: past simple, past perfect (she'd had), past continuous (was getting lost) and present simple for now.",
      },
      {
        title: "Making notes in one minute",
        body: `Card: Describe a place near water that you enjoyed visiting.
You should say: where it is; when you went there; what you did there; and explain why you enjoyed it.

Notes (about 25 words):
WHERE river park, edge of home town, old ferry point
WHEN last winter, cousins visiting
DID hired boat, tea stall, sunset photos, fed ducks
WHY quiet vs city noise; childhood; no phone signal!; go back spring

First sentence: "I'm going to describe a park on the riverbank just outside my home town."`,
        explanation:
          "The notes are keywords only, grouped under the four points, so a glance is enough to recover the thread. The 'WHY' line has the most items because that section needs the most time. One vivid detail (no phone signal) is noted because details like this are easy to forget under pressure and make a talk memorable.",
      },
      {
        title: "Extending an answer that ends too early",
        body: `Short version (about 40 seconds): "I'm going to describe a park on the riverbank. I went there last winter with my cousins. We hired a boat and drank tea. I enjoyed it because it was quiet."

Extension moves:
Before: "I used to go there as a child, but I hadn't been back for about ten years."
Detail: "There's a tea stall run by the same old man, and he actually remembered my father."
Contrast: "It's the complete opposite of where I live now, where you can hear traffic at midnight."
Future: "If I get the chance, I'd like to go back in spring, when the trees along the bank are in flower."`,
        explanation:
          "Each move adds ten to fifteen seconds and brings in a different structure: used to and past perfect, a relative clause, a comparison, and a conditional with 'would like'. Extending a talk is therefore also the easiest way to show grammatical range.",
      },
    ],
    guided: [
      {
        id: "w4d2-g1",
        title: "Part 2: guided practice",
        instructions:
          "Answer the four questions. For each speaking task, time one minute of preparation with pen and paper, then record yourself for two minutes without stopping.",
        questions: [
          {
            id: "w4d2-g1-q1",
            type: "multiple-choice",
            prompt: "Which set of preparation notes is the most useful for Part 2?",
            options: [
              "WHO grandma / WHAT video calls / HOW card, 4 steps, next room / FELT impatient then proud",
              "I would like to talk about the time when I helped my grandmother to learn how to make video calls on her",
              "grandmother",
              "No notes; it is better to spend the minute relaxing.",
            ],
            answer: ["WHO grandma / WHAT video calls / HOW card, 4 steps, next room / FELT impatient then proud"],
            explanation:
              "Keywords under each point on the card give you a map for the whole talk. A written sentence uses up the minute and covers only the opening, and a single word gives no structure.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-g1-q2",
            type: "multiple-choice",
            prompt: "Which point on a typical task card deserves the most speaking time?",
            options: [
              "The final point, which usually asks you to explain why or how you felt",
              "The first point, such as where or who",
              "All points must receive exactly the same time",
              "None; you should talk about something different from the card",
            ],
            answer: ["The final point, which usually asks you to explain why or how you felt"],
            explanation:
              "The explanation point invites reasons, feelings and reflection, which is where more complex language naturally appears.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-g1-q3",
            type: "multiple-choice",
            prompt: "You have covered every point on the card after 50 seconds. What should you do?",
            options: [
              "Keep going: add detail, feelings, a comparison with now or a future plan.",
              "Stop and tell the examiner you have finished.",
              "Repeat the same talk again from the beginning.",
              "Ask the examiner what else to say.",
            ],
            answer: ["Keep going: add detail, feelings, a comparison with now or a future plan."],
            explanation:
              "You are expected to speak for up to two minutes. Moving in time, contrasting and adding reactions are reliable ways to extend without repeating yourself.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-g1-q4",
            type: "multiple-choice",
            prompt: "Which is the best opening sentence for the card 'Describe a time you helped someone learn something new'?",
            options: [
              "I'd like to talk about the time I taught my grandmother to make video calls.",
              "Describe a time you helped someone learn something new. You should say who you helped.",
              "Helping people is a very important thing in the life of every human being in society.",
              "Um, I don't really have a time like that.",
            ],
            answer: ["I'd like to talk about the time I taught my grandmother to make video calls."],
            explanation:
              "It names the subject immediately in the speaker's own words. Reading the card aloud or opening with a general statement wastes time and shows no language of your own.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-g1-q5",
            type: "open-speaking",
            prompt: `Prepare for one minute, then speak for two minutes.

Describe a place near water that you enjoyed visiting.
You should say:
- where it is
- when you went there
- what you did there
and explain why you enjoyed it.`,
            seconds: 120,
            guidance: [
              "Check your recording against the card: did you cover all four points, and did the final point get at least 30 seconds?",
              "Did you speak for at least 1 minute 45 seconds without a long silence?",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `I'm going to describe a park on the riverbank just outside my home town. It's at the spot where the old ferry used to cross, so there's still a little wooden jetty, and the park stretches along the water for maybe half a kilometre.

I used to go there as a child, but I hadn't been back for about ten years until last winter, when my cousins were visiting and we were looking for somewhere to spend an afternoon. We hired one of the small rowing boats, which was a mistake because none of us can row, so we mostly went round in circles while people on the bank laughed at us. After that we sat at the tea stall by the jetty. It's run by the same old man as when I was little, and he actually remembered my father, which I found quite moving. We stayed until sunset and took far too many photos.

Why did I enjoy it so much? Partly because it's so quiet. Where I live now you can hear traffic at midnight, whereas there the loudest sound is the birds. There's also almost no phone signal, so for once all of us were actually talking to each other and nobody was staring at a screen. And I think going back somewhere you knew as a child always has a special feeling; everything seemed smaller than I remembered, but in a nice way. If I get the chance, I'd love to go back in spring, when the trees along the bank are in flower.`,
            tag: "speaking.part2",
          },
          {
            id: "w4d2-g1-q6",
            type: "open-speaking",
            prompt: `Prepare for one minute, then speak for two minutes.

Describe a skill you would like to learn.
You should say:
- what the skill is
- why you have not learned it yet
- how you would learn it
and explain why you want to learn this skill.`,
            seconds: 120,
            guidance: [
              "This card is about the future and the hypothetical: listen for 'I'd like to', 'I would', 'if I had'.",
              "Did you extend the final point with more than one reason?",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `The skill I'd really like to learn is swimming, which is a slightly embarrassing thing to admit at my age.

The reason I never learned is simple: there was no pool anywhere near where I grew up, and my parents were nervous about us going into the river, quite sensibly. Then at university I always told myself I was too busy, and after that it just became one of those things I avoided. If friends suggested a beach trip, I'd be the one sitting on the sand looking after the bags.

If I did learn, I'd definitely take proper lessons and not try to teach myself from videos. There's a sports centre about twenty minutes from my flat that runs evening classes for adult beginners, and I think being in a group of people who are equally nervous would help. I'd probably need a few months of going twice a week before I felt confident.

As for why I want to learn, the first reason is safety. I live in a country with a lot of rivers and regular flooding, so honestly it's a basic life skill that I ought to have. But it's also about exercise. I sit at a desk all day, and everyone tells me swimming is easy on the joints, which matters more as you get older. And finally, I suppose I'm tired of being afraid of something. I think if I could swim one length of a pool without stopping, I'd feel I could learn more or less anything.`,
            tag: "speaking.part2",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d2-i1",
        title: "Part 2: independent practice",
        instructions:
          "Answer the four questions, then complete both long turns under test conditions: one minute of preparation, two minutes of recorded speech.",
        questions: [
          {
            id: "w4d2-i1-q1",
            type: "short-answer",
            prompt: "How long do you have to prepare before speaking in Part 2?",
            answer: ["one minute", "1 minute", "a minute", "60 seconds", "sixty seconds", "1 min"],
            maxWords: 2,
            allowNumber: true,
            explanation: "You have one minute to prepare and make notes, then you speak for one to two minutes.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-i1-q2",
            type: "multiple-choice",
            prompt:
              "Card: 'Describe an object you have owned for a long time.' Which combination of tenses would be most natural across the whole talk?",
            options: [
              "Past simple for how you got it, present perfect for how long you have had it, present simple for why it matters",
              "Present simple only",
              "Future forms only",
              "Past simple only, because everything on the card is finished",
            ],
            answer: [
              "Past simple for how you got it, present perfect for how long you have had it, present simple for why it matters",
            ],
            explanation:
              "The card links past and present: getting the object is finished (past simple), owning it continues (present perfect), and its importance is true now (present simple).",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-i1-q3",
            type: "multiple-choice",
            prompt: "The examiner stops you in the middle of a sentence after two minutes. What does this mean?",
            options: [
              "Nothing negative; the time for Part 2 is simply over.",
              "You have made a serious mistake.",
              "Your talk was off the topic.",
              "You must start the talk again.",
            ],
            answer: ["Nothing negative; the time for Part 2 is simply over."],
            explanation: "The examiner keeps to the timing of the test. Being stopped at two minutes shows that you filled the time.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-i1-q4",
            type: "multiple-choice",
            prompt: "The card asks about an experience you have never had. What is the best approach?",
            options: [
              "Adapt a similar real experience, or describe a realistic one, and talk about it confidently.",
              "Tell the examiner you cannot answer and ask for a different card.",
              "Speak about a completely unrelated topic you have prepared.",
              "Say nothing for the two minutes.",
            ],
            answer: ["Adapt a similar real experience, or describe a realistic one, and talk about it confidently."],
            explanation:
              "The test assesses your spoken English, not the facts of your life. An unrelated prepared talk, however, does not address the task.",
            tag: "speaking.part2",
          },
          {
            id: "w4d2-i1-q5",
            type: "open-speaking",
            prompt: `Prepare for one minute, then speak for two minutes.

Describe an object you have owned for a long time.
You should say:
- what it is
- how you got it
- how you use it
and explain why you have kept it for so long.`,
            seconds: 120,
            guidance: [
              "Listen for the present perfect: 'I've had it for ...', 'I've never ...'.",
              "Describe the object so that a listener could picture it: size, material, condition.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `I'd like to tell you about a fountain pen that I've had for nearly fifteen years.

It's nothing special to look at: dark green, quite heavy, with a gold-coloured nib that's gone a bit dull, and there's a small crack in the cap where I dropped it once. My uncle gave it to me when I passed my school-leaving exams. He's a retired teacher, and he said that anyone going to university ought to own one decent pen. At the time I thought it was a rather old-fashioned present, to be honest; I'd been hoping for a phone.

I don't use it every day, because like everyone else I type nearly everything. But I keep it on my desk, and I use it for anything that feels important: signing documents, writing cards, and making notes when I really need to think something through. I find I write more slowly with it, and somehow that makes me think more carefully.

Why have I kept it so long? Well, partly it's just a well-made thing. I've replaced laptops and phones several times since then, but the pen works exactly as it did on the first day, and I like that. Mostly, though, it's the connection with my uncle. He was the first person in our family to go to university, and he always encouraged me to study. Whenever I pick it up, I'm reminded of that. If I lost it, I could easily buy another pen, but it wouldn't be the same one.`,
            tag: "speaking.part2",
          },
          {
            id: "w4d2-i1-q6",
            type: "open-speaking",
            prompt: `Prepare for one minute, then speak for two minutes.

Describe a journey that took longer than you expected.
You should say:
- where you were going
- who you were with
- what caused the delay
and explain how you felt about the experience.`,
            seconds: 120,
            guidance: [
              "This is a past narrative: use past simple for events, past continuous for background and past perfect for earlier events.",
              "Did you describe a change of feeling (for example from frustration to amusement)?",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `I'm going to talk about a bus journey I took a couple of years ago, which should have lasted six hours and ended up taking fourteen.

I was travelling from the capital to my home town for a festival, with two friends from university who'd never been to that part of the country. We'd booked the early morning bus so that we'd arrive in time for lunch with my family, and my mother had been cooking since the day before.

Everything was fine for the first two hours. Then we reached the river crossing and discovered that the ferry had broken down, and there was a queue of vehicles stretching back further than we could see. Nobody could tell us how long it would take. In the end we sat there for nearly seven hours. It was hot, the air conditioning was switched off to save fuel, and my phone battery died, so I couldn't even let my family know.

How did I feel? At first I was furious, mainly because I felt responsible for my friends. But after an hour or so the mood on the bus changed. People started sharing food, somebody produced a pack of cards, and a group at the back began singing. My friends got talking to an old farmer who told them stories about the area, and they still mention him. By the time we arrived, around midnight, we were exhausted but oddly cheerful, and my mother had kept everything warm. Looking back, I think it taught me that a delay is only a disaster if you decide it is.`,
            tag: "speaking.part2",
          },
        ],
      },
    ],
    errorReview: [
      "Writing full sentences during the preparation minute and running out of time after one point.",
      "Stopping after 40 to 60 seconds because every point was answered in a single sentence.",
      "Rushing the final 'explain' point, which is the richest opportunity for reasons and feelings.",
      "Reading the task card aloud or opening with a general statement instead of naming your subject.",
      "Staying in one tense for the whole talk when the card connects past, present and future.",
      "Delivering a memorised talk on a different topic that does not address the card.",
    ],
    completionCriteria: [
      "Recorded all four long turns, each lasting at least 1 minute 45 seconds.",
      "Made keyword-only notes (no sentences) in exactly one minute for each card.",
      "Confirmed from each recording that the final point on the card received at least 30 seconds.",
    ],
    tags: ["speaking.part2", "speaking.fluency"],
  },

  // ───────────────────────── Day 3 ─────────────────────────
  {
    id: "w4d3",
    week: 4,
    day: 3,
    title: "Speaking Part 3: Discussing Abstract Ideas",
    skill: "speaking",
    minutes: 110,
    objective:
      "Give extended Part 3 answers that state and justify an opinion, speculate about causes and the future, and compare groups or time periods.",
    concept: [
      {
        type: "p",
        text: "Part 3 is a two-way discussion lasting 4 to 5 minutes, linked to the topic of your Part 2 talk. The questions move away from your own life towards society in general: why people behave as they do, how things have changed, what might happen next. This is where the examiner can see the top of your range, so answers should be longer than in Part 1, typically four to six sentences.",
      },
      { type: "h", text: "From personal to general" },
      {
        type: "p",
        text: "If your Part 2 talk was about helping your grandmother with a phone, Part 3 might ask why older people in general find technology difficult. Answer about people in general, and use a personal example only as support. Generalise carefully: 'people tend to', 'on the whole', 'in many families', 'it depends on'. Sweeping statements such as 'all old people hate technology' are inaccurate and leave you nothing to develop.",
      },
      { type: "h", text: "A shape for a Part 3 answer" },
      {
        type: "list",
        items: [
          "Position: answer the question in one sentence.",
          "Reason: say why, in one or two sentences.",
          "Example: a typical case from society, or from your own observation.",
          "Extra step: a concession ('Having said that, ...'), a consequence ('which means ...') or a comparison.",
        ],
      },
      { type: "h", text: "Language for the main functions" },
      {
        type: "table",
        headers: ["Function", "Useful language"],
        rows: [
          ["Giving an opinion", "I'd say ...; As far as I can see ...; I'm fairly convinced that ..."],
          ["Justifying", "The main reason is that ...; That's largely because ...; which means that ..."],
          ["Speculating", "It may well ...; I'd imagine ...; It's quite likely that ...; I doubt whether ..."],
          ["Comparing", "whereas; compared with a generation ago; far more ... than; nowhere near as ... as"],
          ["Conceding", "Having said that, ...; Admittedly, ...; although I can see why some people ..."],
          ["Generalising", "People tend to ...; On the whole ...; In most cases ...; It depends on ..."],
        ],
      },
      {
        type: "tip",
        text: "You do not need a brilliant idea. A clear, ordinary opinion that is properly explained shows more than an original thought you cannot put into words.",
      },
      { type: "h", text: "When the question is hard" },
      {
        type: "list",
        items: [
          "Check the meaning: 'Do you mean in schools, or in general?' The examiner may rephrase a Part 3 question.",
          "Buy a moment honestly: 'I've never really thought about that, but I suppose ...'. Use this once or twice, not before every answer.",
          "Think aloud from both sides: 'In some ways yes, because ..., but on the other hand ...'.",
          "If you cannot predict, say so and reason anyway: 'It's hard to say, but if current trends continue, ...'.",
        ],
      },
      {
        type: "p",
        text: "The examiner may challenge your view or ask a follow-up. This is not disagreement with you; it is an invitation to say more. Defend, qualify or adjust your opinion, and keep explaining.",
      },
    ],
    workedExamples: [
      {
        title: "Explaining a cause",
        body: `Question: Why do some adults find it harder than children to learn new skills?

Model answer: I'd say it's less about ability and more about attitude. Children aren't embarrassed about making mistakes; they just try again. Adults, on the other hand, are used to being competent, so being a beginner feels uncomfortable, and a lot of them give up at that stage. Time is a factor as well. A child can practise the piano for an hour every day, whereas someone with a job and a family is lucky to find twenty minutes. Having said that, adults who really need a skill, for work, say, often learn remarkably fast, because they're so motivated.`,
        explanation:
          "Position (attitude, not ability), reason (fear of mistakes), a second reason with a comparison (whereas), and a concession (Having said that). The answer is about adults and children in general, with typical examples. It lasts roughly 35 seconds.",
      },
      {
        title: "Speculating about the future",
        body: `Question: How might the way people learn change over the next twenty years?

Model answer: It's hard to say for certain, but I'd imagine a lot more of it will happen outside classrooms. People are already picking up skills from online videos, and that may well become the normal way to learn practical things like cooking or repairs. I doubt whether schools will disappear, though. Children need somewhere to go, and they need to learn how to get on with other people, which you can't really do through a screen. So I think it's quite likely we'll end up with a mixture: technology for information, and teachers for guidance and motivation.`,
        explanation:
          "The speaker cannot know the future, so every claim is hedged: I'd imagine, may well, I doubt whether, it's quite likely. This is exactly the language the question is designed to elicit. The answer still has a clear shape: prediction, evidence from the present, a limit on the prediction, and a conclusion.",
      },
      {
        title: "Comparing two options",
        body: `Question: Is it better to learn from a teacher or to teach yourself?

Model answer: It depends on what you're learning, really. For something with a right and a wrong technique, like swimming or driving, a teacher is far more effective, because they can spot your mistakes before they become habits. If you teach yourself, you might never notice what you're doing wrong. For knowledge-based subjects, though, such as history, I think self-study can work just as well, provided you're disciplined. So I wouldn't say one is better overall; a teacher matters most at the beginning, and after that people can do more by themselves.`,
        explanation:
          "'It depends' is only a good opening if you then say what it depends on, as this speaker does. Two cases are compared with 'far more effective', 'just as well' and 'provided', and the final sentence gives a clear overall position, so the answer does not sit on the fence.",
      },
    ],
    guided: [
      {
        id: "w4d3-g1",
        title: "Part 3: guided practice",
        instructions:
          "Answer the four questions, then record the two discussion tasks. Aim for 30 to 45 seconds per question.",
        questions: [
          {
            id: "w4d3-g1-q1",
            type: "sentence-completion",
            prompt: "Choose the best phrase for a prediction: 'In twenty years' time, most routine training ______ delivered online.'",
            options: ["may well be", "is", "was", "has been"],
            answer: ["may well be"],
            explanation:
              "'May well be' expresses a strong possibility about the future. The other forms state present or past facts and cannot refer to twenty years from now.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-g1-q2",
            type: "multiple-choice",
            prompt: "Examiner: 'Do you think children today read less than in the past?' Which answer is best developed?",
            options: [
              "I'd say they read fewer books, mainly because phones compete for their attention. Having said that, they probably read more text overall, in messages and online, so it's the type of reading that has changed.",
              "Yes, I think so.",
              "I read a lot when I was a child. My favourite book was about a detective. I read it three times.",
              "Reading is very important. Reading is good for children. Children should read.",
            ],
            answer: [
              "I'd say they read fewer books, mainly because phones compete for their attention. Having said that, they probably read more text overall, in messages and online, so it's the type of reading that has changed.",
            ],
            explanation:
              "It gives a position, a reason and a concession about children in general. The other options are too short, purely personal, or a list of unexplained statements.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-g1-q3",
            type: "multiple-choice",
            prompt: "You are not sure what a Part 3 question means. What is the best response?",
            options: [
              "Sorry, do you mean in schools specifically, or in society in general?",
              "I don't know.",
              "Answer a different question that you have prepared.",
              "Wait silently until the examiner moves on.",
            ],
            answer: ["Sorry, do you mean in schools specifically, or in society in general?"],
            explanation:
              "Checking meaning is a natural communication strategy, and in Part 3 the examiner may rephrase the question for you.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-g1-q4",
            type: "sentence-completion",
            prompt:
              "Choose the correct word: 'Teenagers tend to learn from videos, ______ their grandparents relied almost entirely on books.'",
            options: ["whereas", "despite", "because", "unless"],
            answer: ["whereas"],
            explanation:
              "'Whereas' contrasts two groups within one sentence. 'Despite' needs a noun, and 'because' and 'unless' express cause and condition, not contrast.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-g1-q5",
            type: "open-speaking",
            prompt: `Record answers to these Part 3 questions (30 to 45 seconds each).

1. Why do you think some people are better than others at teaching?
2. Do you think older people and younger people learn in different ways?`,
            seconds: 90,
            guidance: [
              "Each answer needs a position, a reason and one extra step (an example, a concession or a consequence).",
              "Talk about people in general; keep personal stories to one sentence of support.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. I think the main thing is patience, more than knowledge. Plenty of people know their subject inside out but can't remember what it was like not to understand it, so they go too fast and get frustrated. A good teacher can see the problem from the learner's side and break it into small steps. Communication matters too, obviously. I had a maths teacher who wasn't a brilliant mathematician, I suspect, but she could explain one idea four different ways until it clicked, and that's a rare skill.

2. On the whole, yes, I'd say so. Younger people tend to learn by trying things out; give a teenager a new app and they'll just press buttons until it works. Older people are generally more cautious. They like to understand how something works before they touch it, perhaps because they're more worried about breaking it. Mind you, that isn't always a disadvantage. Older learners are often more systematic, so once they've learned something, they tend to remember it properly.`,
            tag: "speaking.part3",
          },
          {
            id: "w4d3-g1-q6",
            type: "open-speaking",
            prompt: `Record answers to these Part 3 questions (30 to 45 seconds each).

1. How might technology change the role of teachers in the future?
2. Some people say practical skills are more useful than academic knowledge. What is your view?`,
            seconds: 90,
            guidance: [
              "Question 1 asks you to speculate: use 'may well', 'I'd imagine', 'it's likely that', 'I doubt whether'.",
              "Question 2 asks for your view: give it clearly, justify it and acknowledge the other side.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. I'd imagine teachers will spend far less time delivering information, because students can get that from a screen whenever they want. Their role may well become more like that of a coach: checking that each student has understood, and stepping in when someone's stuck. I doubt whether technology will replace them, though. Motivation is a huge part of learning, and it's quite hard to feel motivated by a piece of software. So if anything, the human side of the job is likely to become more important, not less.

2. I don't think it's a question of one or the other, to be honest. Practical skills are obviously useful straight away; if you can cook, manage money and fix basic things, your daily life is easier. But academic knowledge trains you to think, and that's what lets you learn new skills later, when the old ones go out of date. Admittedly, schools in my country lean too far towards the academic side, so I'd like to see more balance. But I wouldn't say either is more useful in the long run.`,
            tag: "speaking.part3",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d3-i1",
        title: "Part 3: independent practice",
        instructions:
          "Answer the four questions, then record the three discussion tasks without preparing notes. Part 3 gives you no preparation time.",
        questions: [
          {
            id: "w4d3-i1-q1",
            type: "multiple-choice",
            prompt: "Which sentence generalises in an appropriately careful way?",
            options: [
              "On the whole, older people tend to be more cautious with new technology.",
              "All old people hate technology.",
              "Every young person is addicted to their phone.",
              "Nobody reads books any more.",
            ],
            answer: ["On the whole, older people tend to be more cautious with new technology."],
            explanation:
              "'On the whole' and 'tend to' allow for exceptions. Absolute statements with 'all', 'every' and 'nobody' are inaccurate and easy to challenge.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-i1-q2",
            type: "sentence-completion",
            prompt: "Choose the natural collocation: 'It's ______ unlikely that libraries will disappear completely.'",
            options: ["highly", "strongly", "deeply", "heavily"],
            answer: ["highly"],
            explanation: "'Highly unlikely' and 'highly likely' are fixed collocations for degrees of probability.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-i1-q3",
            type: "multiple-choice",
            prompt: "How long does Part 3 of the Speaking test last?",
            options: ["4 to 5 minutes", "1 to 2 minutes", "8 to 10 minutes", "11 to 14 minutes"],
            answer: ["4 to 5 minutes"],
            explanation:
              "Part 3 lasts 4 to 5 minutes. One to two minutes is the Part 2 talk, and 11 to 14 minutes is the whole test.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-i1-q4",
            type: "multiple-choice",
            prompt: "Which phrase introduces a concession (a point on the other side) in speech?",
            options: ["Having said that, ...", "That's largely because ...", "For instance, ...", "As a result, ..."],
            answer: ["Having said that, ..."],
            explanation:
              "'Having said that' signals that you are about to qualify what you have just said. The others introduce a reason, an example and a result.",
            tag: "speaking.part3",
          },
          {
            id: "w4d3-i1-q5",
            type: "open-speaking",
            prompt: `Topic: possessions and consumer habits.

1. Why do some people keep things for many years while others replace them quickly?
2. Do you think people today own too many things?`,
            seconds: 90,
            guidance: [
              "Question 1 compares two groups: use 'whereas', 'while' or 'on the other hand'.",
              "Each answer should last at least 30 seconds and include one concession or consequence.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. I think it comes down to what objects mean to a person. Some people are sentimental; a watch or a pen reminds them of whoever gave it to them, so replacing it would feel like losing a memory. Others see possessions as purely practical, and if a newer model works better, they'll upgrade without a second thought. Upbringing plays a part as well. People who grew up without much money tend to look after things and repair them, whereas those who've always been comfortable are probably quicker to throw things away.

2. In wealthier societies, yes, I'd say so. It's become so cheap and easy to buy things online that people order stuff they don't need, use it twice and forget about it. You only have to look at how much storage space people rent these days. Having said that, I wouldn't want to generalise, because plenty of families still can't afford the basics. So it's really a problem of a particular group, but for that group I do think it's got out of hand.`,
            tag: "speaking.part3",
          },
          {
            id: "w4d3-i1-q6",
            type: "open-speaking",
            prompt: `Topic: travel and transport.

1. How has the way people travel changed compared with fifty years ago?
2. What do you think long-distance travel will be like in the future?`,
            seconds: 90,
            guidance: [
              "Question 1: compare past and present ('used to', 'compared with', 'far more ... than').",
              "Question 2: speculate with hedging language and do not state the future as fact.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. Enormously, I'd say. Fifty years ago, most people in my country hardly travelled at all beyond their own district, and a long journey meant a slow train or a river boat. Flying was only for the very rich. Compared with that, travel today is far cheaper and far more common; even students take domestic flights now. The other big change is information. My parents used to set off without knowing whether there'd be a room at the other end, whereas now everything's booked on a phone before you leave the house.

2. It's difficult to predict, but I'd imagine it'll be faster and, hopefully, cleaner. High-speed rail may well replace a lot of short flights, because it's more convenient once you count the time spent at airports. I doubt whether flying will become much cheaper, though; if governments get serious about emissions, it's quite likely to cost more. And who knows, with video calls improving all the time, people might simply travel less for work and save their journeys for holidays.`,
            tag: "speaking.part3",
          },
          {
            id: "w4d3-i1-q7",
            type: "open-speaking",
            prompt: `Topic: nature and cities.

1. Why do many people who live in cities want to spend time near water or in the countryside?
2. Should governments limit the number of visitors to popular natural places?`,
            seconds: 90,
            guidance: [
              "Question 2 asks for an opinion on a policy: state it, justify it and deal with one objection.",
              "Notice whether you start every answer with the same phrase; vary your openings.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. Mostly because it's the opposite of their everyday life, I think. In a city you're surrounded by noise, screens and other people all day, and that's tiring in a way you don't always notice. Being beside a river or in the hills gives your mind a rest; there's nothing demanding your attention. There may be something deeper as well. Humans lived close to nature for most of our history, so perhaps we're simply more comfortable there, even if we couldn't explain why.

2. In some cases, yes, I think they should. If a beach or a forest gets more visitors than it can cope with, the paths wear away, there's litter everywhere and the wildlife disappears, and then nobody benefits. A daily limit or a booking system seems a reasonable price to pay. Admittedly, it's unfair if it means only people who can afford a permit get in, so I'd want any system to keep some free places for local residents. But doing nothing would be worse.`,
            tag: "speaking.part3",
          },
        ],
      },
    ],
    errorReview: [
      "Answering Part 3 questions with a personal story instead of talking about people or society in general.",
      "Giving a one-sentence opinion with no reason, example or further step.",
      "Making sweeping statements with 'all', 'every', 'always' or 'nobody'.",
      "Stating predictions as facts ('In the future everybody will ...') with no hedging language.",
      "Saying 'It depends' and then never explaining what it depends on or giving a final view.",
      "Beginning every answer with the same filler, such as 'That's a very interesting question'.",
    ],
    completionCriteria: [
      "Recorded all five discussion tasks, with each individual answer lasting at least 30 seconds.",
      "Used at least three different speculating expressions and three different comparing expressions across your recordings.",
      "Identified from your recordings one answer that stayed too personal and re-recorded it about people in general.",
    ],
    tags: ["speaking.part3", "speaking.fluency", "speaking.lexis"],
  },

  // ───────────────────────── Day 4 ─────────────────────────
  {
    id: "w4d4",
    week: 4,
    day: 4,
    title: "Fluency and Coherence: Keeping Going and Staying Clear",
    skill: "speaking",
    minutes: 100,
    objective:
      "Speak at length with natural spoken discourse markers, correct yourself briefly without losing the thread, and replace memorised answers with flexible ideas.",
    concept: [
      {
        type: "p",
        text: "Fluency and Coherence is one of the four Speaking criteria, each of which carries equal weight. It concerns how readily you keep talking, how much you hesitate and why, and how logically your ideas are connected. Fluency does not mean speed. A steady pace with pauses in sensible places is more fluent than fast speech that keeps breaking down.",
      },
      { type: "h", text: "Two kinds of hesitation" },
      {
        type: "p",
        text: "Everyone pauses to think about what to say; native speakers do it constantly. That is content-related hesitation, and it does little harm. What limits a score is language-related hesitation: stopping in the middle of a phrase to search for a word or a verb form. The public descriptors for the higher bands refer to speaking at length without noticeable effort, with hesitation that is mostly about ideas and not about language.",
      },
      { type: "h", text: "Spoken discourse markers" },
      {
        type: "p",
        text: "Written linkers such as 'moreover', 'furthermore' and 'in conclusion' sound stiff in conversation. Speech has its own markers, and using a small range of them naturally is part of coherence.",
      },
      {
        type: "table",
        headers: ["Purpose", "Spoken markers"],
        rows: [
          ["Starting or gaining a moment", "Well, ...; Actually, ...; To be honest, ...; Let me think ..."],
          ["Adding", "And another thing is ...; On top of that, ...; Plus, ..."],
          ["Clarifying or rephrasing", "I mean, ...; What I'm trying to say is ...; In other words, ..."],
          ["Contrasting", "Mind you, ...; Then again, ...; Having said that, ..."],
          ["Returning to the point", "Anyway, ...; As I was saying, ...; So yes, ..."],
          ["Giving an example", "For instance, ...; Take ..., for example; say, ..."],
        ],
      },
      {
        type: "tip",
        text: "Markers should carry meaning. 'Actually' signals a small surprise or correction; 'anyway' returns to the main point. If you scatter them at random or use the same one in every sentence, they become noise.",
      },
      { type: "h", text: "Self-correction" },
      {
        type: "list",
        items: [
          "If you notice a slip immediately, fix it in two or three words and move on: 'She go, sorry, she goes there every week.'",
          "Use 'I mean' or 'or rather' to adjust a word: 'It was boring, or rather, it was repetitive.'",
          "Do not go back to correct something from two sentences ago; the thread matters more.",
          "Do not apologise at length or comment on your English. One 'sorry' is plenty.",
        ],
      },
      { type: "h", text: "Why memorised answers fail" },
      {
        type: "p",
        text: "A memorised answer is easy to recognise: the speed and vocabulary suddenly change, the intonation flattens, and the content does not quite fit the question. Examiners are trained to notice this and will move to questions you cannot have prepared. Prepare ideas, stories and vocabulary for common topics, but build the sentences fresh each time. A good test is whether you could give the same answer in different words tomorrow.",
      },
      {
        type: "list",
        items: [
          "The 4-3-2 drill: speak on a topic for four minutes, then say the same content in three, then in two. Fluency improves because the ideas are settled and only the delivery changes.",
          "Paraphrase instead of stopping when a word is missing (practised fully tomorrow).",
          "Finish your sentences. An imperfect completed sentence is better than a perfect half.",
        ],
      },
    ],
    workedExamples: [
      {
        title: "Memorised versus natural",
        body: `Question: Do you enjoy shopping?

Memorised: "Shopping is an indispensable part of modern life. It not only fulfils our material needs but also provides a golden opportunity to relieve stress. In this day and age, online shopping has gained immense popularity among people from all walks of life."

Natural: "Not especially, to be honest. I don't mind buying food, because I like choosing vegetables at the market, but clothes shopping wears me out. I mean, I'll walk round for two hours and come home with nothing. So these days I mostly order online and send back whatever doesn't fit."`,
        explanation:
          "The memorised version never answers the question (does the speaker enjoy it?), uses stock written phrases and could have been prepared for any shopping question. The natural version answers at once, gives a personal contrast, uses a spoken marker to clarify (I mean) and ends with a present habit. It contains simpler words, but it demonstrates real, flexible language.",
      },
      {
        title: "Self-correcting without losing the thread",
        body: `"Last year I go, sorry, I went to my cousin's wedding in Sylhet. There was, there were about five hundred guests, so it was quite, um, I mean, it wasn't crowded exactly, but it was hard to find anyone you knew. Anyway, the food was the best part."`,
        explanation:
          "Two grammar slips are repaired in a couple of words each (go to went; there was to there were). When the speaker cannot find the right adjective, 'I mean' introduces a rephrasing and the sentence is completed. 'Anyway' then returns to the story. The listener never loses the thread, which is what matters for coherence.",
      },
      {
        title: "Discourse markers doing real work",
        body: `Question: Is your city a good place for young people to live?

Model answer: "Well, it depends what you're looking for. For work, definitely; most of the big companies are here, so that's where the jobs are. On top of that, there's plenty to do in the evenings: restaurants, concerts, that kind of thing. Mind you, it's become incredibly expensive. A friend of mine pays more than half her salary in rent. So yes, it's a good place if you're earning well, but otherwise it can be a struggle."`,
        explanation:
          "'Well' opens and signals a qualified answer; 'On top of that' adds a second advantage; 'Mind you' introduces a contrasting afterthought; 'So yes' draws the answer to a close. Each marker tells the listener what kind of information is coming, which is exactly what coherence means in speech.",
      },
    ],
    guided: [
      {
        id: "w4d4-g1",
        title: "Fluency and coherence: guided practice",
        instructions: "Answer the four questions, then record the two speaking tasks.",
        questions: [
          {
            id: "w4d4-g1-q1",
            type: "sentence-completion",
            prompt: "Choose the most natural spoken opener: '______, I've never really thought about that before, but I suppose it's mainly a question of money.'",
            options: ["To be honest", "Furthermore", "In conclusion", "Notwithstanding"],
            answer: ["To be honest"],
            explanation:
              "'To be honest' is a conversational marker that fits an admission. The others are formal written linkers and would sound unnatural at the start of a spoken answer.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-g1-q2",
            type: "multiple-choice",
            prompt: "Which is the best example of self-correction?",
            options: [
              "She go, sorry, she goes there every week.",
              "She go there every week. Oh no, I made a mistake. I am so sorry, my grammar is very bad. I should say goes.",
              "She go there every week. (The speaker notices but says nothing and stops talking.)",
              "She go, she going, she gone, she go there every week.",
            ],
            answer: ["She go, sorry, she goes there every week."],
            explanation:
              "A quick repair and straight on. Long apologies break the flow, and repeated failed attempts draw attention to the problem.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-g1-q3",
            type: "multiple-choice",
            prompt: "Which kind of hesitation does the least damage to fluency?",
            options: [
              "A brief pause between sentences to think of the next idea, followed by a complete phrase",
              "Stopping in the middle of every phrase to search for a word",
              "Long silences while translating from your first language",
              "Repeating the same word four or five times while thinking of the grammar",
            ],
            answer: ["A brief pause between sentences to think of the next idea, followed by a complete phrase"],
            explanation:
              "Pausing at a natural boundary to think about content is normal in any language. Breaks inside phrases caused by searching for language are what make speech sound effortful.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-g1-q4",
            type: "multiple-choice",
            prompt: "Which is a typical sign that an answer has been memorised?",
            options: [
              "The answer is delivered much faster and more formally than the rest of the candidate's speech and does not quite fit the question.",
              "The candidate pauses briefly before giving a reason.",
              "The candidate corrects a verb tense and continues.",
              "The candidate gives a personal example.",
            ],
            answer: [
              "The answer is delivered much faster and more formally than the rest of the candidate's speech and does not quite fit the question.",
            ],
            explanation:
              "A sudden change of speed and style, combined with a loose fit to the question, is what gives memorised language away. The other behaviours are features of genuine speech.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-g1-q5",
            type: "open-speaking",
            prompt: `Record a one-minute answer to this question. Use at least four different spoken discourse markers, each for a clear purpose.

"Is your city or town a good place for young people to live?"`,
            seconds: 60,
            guidance: [
              "Fluency and Coherence: afterwards, list the markers you used and say what each one signalled (adding, contrasting, returning to the point).",
              "Fluency and Coherence: count the pauses longer than two seconds; were they between ideas or in the middle of phrases?",
              "Lexical Resource: did you avoid written linkers such as 'moreover' and 'furthermore'?",
              "Grammatical Range and Accuracy: did you complete every sentence you started?",
              "Pronunciation: did your voice fall at the end of finished ideas so that the listener could hear the structure?",
            ],
            modelAnswer: `Well, it depends what you're looking for. For work, definitely; most of the big companies are here, so that's where the jobs are. On top of that, there's plenty to do in the evenings: restaurants, concerts, that kind of thing, which you just don't get in smaller towns. Mind you, it's become incredibly expensive. A friend of mine pays more than half her salary in rent, and she shares the flat with two other people. And the traffic, I mean, it can take an hour to go five kilometres. So yes, it's a good place if you're earning well and you don't mind the crowds, but otherwise it can be a bit of a struggle.`,
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-g1-q6",
            type: "open-speaking",
            prompt: `Record yourself answering this question twice. The second time, give the same ideas in different words. If you notice a slip, correct it in two or three words and carry on.

"Do you enjoy shopping?"`,
            seconds: 80,
            guidance: [
              "Fluency and Coherence: could you express the same ideas in new words the second time? If not, you were reciting, not speaking.",
              "Fluency and Coherence: were your self-corrections short, with no long apology?",
              "Lexical Resource: note two words or phrases that you changed between versions.",
              "Grammatical Range and Accuracy: which slips did you catch, and which did you only notice on the recording?",
              "Pronunciation: was the second version smoother? It usually is.",
            ],
            modelAnswer: `First version: Not especially, to be honest. I don't mind buying food, because I like choosing vegetables at the market, but clothes shopping wears me out. I mean, I'll walk round for two hours and come home with nothing. So these days I mostly order online and send back whatever doesn't fit.

Second version: Not really, no. Food shopping's fine; I actually quite enjoy picking out fresh things at the market. It's clothes I can't stand. I can spend a whole afternoon in the shops and still not find anything I like, so nowadays I tend to buy things on the internet and return them if they're the wrong size.`,
            tag: "speaking.fluency",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d4-i1",
        title: "Fluency drills",
        instructions:
          "Answer the four questions, then complete the three recorded drills. Keep all of today's recordings; you will compare them with next week's.",
        questions: [
          {
            id: "w4d4-i1-q1",
            type: "sentence-completion",
            prompt:
              "Choose the marker that returns to the main point: 'Sorry, I got distracted. ______, as I was saying, the market is the best place to buy fish.'",
            options: ["Anyway", "Moreover", "For instance", "Whereas"],
            answer: ["Anyway"],
            explanation: "'Anyway' signals a return to the main topic after a digression.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-i1-q2",
            type: "sentence-completion",
            prompt: "Choose the marker for a contrasting afterthought: 'It's a lovely city. ______, it's getting very expensive.'",
            options: ["Mind you", "Therefore", "For instance", "In addition"],
            answer: ["Mind you"],
            explanation:
              "'Mind you' introduces a point that qualifies or contrasts with what was just said. The other options signal result, example and addition.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-i1-q3",
            type: "multiple-choice",
            prompt: "You forget a word in the middle of a sentence. What is the best strategy?",
            options: [
              "Describe the thing in other words and finish the sentence.",
              "Stop speaking until you remember the word.",
              "Say the word in your first language and hope the examiner understands.",
              "Abandon the sentence and start a completely new topic.",
            ],
            answer: ["Describe the thing in other words and finish the sentence."],
            explanation:
              "Paraphrasing keeps the message moving and is itself a sign of lexical flexibility. Silence and abandoned sentences damage fluency.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-i1-q4",
            type: "multiple-choice",
            prompt: "Which statement about fluency is correct?",
            options: [
              "Fluency means a steady flow with pauses at natural boundaries, not maximum speed.",
              "The faster you speak, the more fluent you are judged to be.",
              "Fluent speakers never pause.",
              "Fluency is assessed only in Part 2.",
            ],
            answer: ["Fluency means a steady flow with pauses at natural boundaries, not maximum speed."],
            explanation:
              "Speaking too fast usually causes more breakdowns and makes pronunciation harder to follow. Fluency is assessed throughout the test.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-i1-q5",
            type: "open-speaking",
            prompt: `The 4-3-2 drill. Choose ONE topic and speak about it three times: first for about two minutes, then for ninety seconds, then for one minute, covering the same content each time. Record the final one-minute version.

Topics: a person in your family you admire / a typical weekend / a film or series you watched recently.`,
            seconds: 60,
            guidance: [
              "Fluency and Coherence: compare the first and last versions. The last should have fewer mid-phrase pauses and a clearer order.",
              "Lexical Resource: did you find more precise words by the third attempt?",
              "Grammatical Range and Accuracy: did errors from the first attempt disappear?",
              "Pronunciation: was your rhythm more even in the final version?",
            ],
            modelAnswer: `The person I admire most in my family is my aunt. She was the first woman in our family to run her own business; she started with one sewing machine in a spare room, and now she employs about thirty people. What I admire isn't really the success, though. It's the way she handles problems. I mean, she's had floods, she's had customers who didn't pay, and I've never once seen her panic. She just says, right, what can we do today? On top of that, she's incredibly generous with her time. When I was choosing my degree, she sat with me for a whole evening going through the options. So yes, if I could be half as calm as she is, I'd be happy.`,
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-i1-q6",
            type: "open-speaking",
            prompt: `Record a Part 1 style set without any preparation. Concentrate on finishing every sentence.

1. Do you prefer to spend your free time alone or with other people?
2. Did you have more free time when you were younger?
3. Is there a hobby you would like to take up?`,
            seconds: 75,
            guidance: [
              "Fluency and Coherence: mark every unfinished sentence on your recording. Aim for none.",
              "Fluency and Coherence: did you use at least two spoken markers (well, actually, mind you, I mean)?",
              ...SPEAKING_CHECK.slice(1),
            ],
            modelAnswer: `1. A bit of both, really. After a busy week I need a few hours by myself, just reading or pottering about, but if I spend the whole weekend alone I start to feel restless. So ideally, a quiet Saturday and a sociable Sunday.

2. Oh, far more. At school I'd finish at two and have the whole afternoon to play cricket in the street. Mind you, I didn't appreciate it at the time; I was always complaining that I was bored.

3. Actually, yes. I'd love to take up photography properly. I take a lot of pictures on my phone, but I've never learned how a real camera works, and I think I'd enjoy the technical side of it.`,
            tag: "speaking.fluency",
          },
          {
            id: "w4d4-i1-q7",
            type: "open-speaking",
            prompt: `Record a Part 3 style answer of about 45 seconds. If you lose a word, paraphrase and keep going.

"Why do you think some people feel nervous when they have to speak in public?"`,
            seconds: 45,
            guidance: [
              "Fluency and Coherence: is there a clear line from position to reason to example to closing remark?",
              "Fluency and Coherence: were your pauses at the ends of ideas?",
              ...SPEAKING_CHECK.slice(1),
            ],
            modelAnswer: `I think it's mostly the fear of being judged. When you're talking to one person, you can see how they're reacting and adjust, but in front of a crowd you get nothing back, just a lot of faces, and your mind fills the silence with the worst possible explanation. Lack of practice is part of it as well. Most of us only speak in public a few times a year, so it never becomes routine. Mind you, a bit of nervousness isn't a bad thing; people who feel nothing at all often give rather flat talks. So I'd say the aim is to manage it, not to get rid of it completely.`,
            tag: "speaking.fluency",
          },
        ],
      },
    ],
    errorReview: [
      "Using formal written linkers (moreover, furthermore, in conclusion) in conversational answers.",
      "Repeating one filler or marker ('actually', 'you know', 'like') in almost every sentence.",
      "Stopping mid-sentence to search for a perfect word instead of paraphrasing and finishing the sentence.",
      "Apologising at length for mistakes or commenting on your own English during the test.",
      "Speaking faster in the belief that speed equals fluency, and losing clarity as a result.",
      "Reciting prepared answers that do not fit the question that was asked.",
    ],
    completionCriteria: [
      "Recorded all five speaking tasks, including the full 4-3-2 drill.",
      "Counted mid-phrase pauses in two recordings and found fewer in the later one.",
      "Used at least five different spoken discourse markers appropriately across today's recordings.",
    ],
    tags: ["speaking.fluency", "speaking.part1", "speaking.part3"],
  },

  // ───────────────────────── Day 5 ─────────────────────────
  {
    id: "w4d5",
    week: 4,
    day: 5,
    title: "Lexical Resource for Speaking: Collocation, Idiomatic Language and Paraphrase",
    skill: "speaking",
    minutes: 100,
    objective:
      "Use natural collocations and everyday idiomatic language accurately in speech, and paraphrase smoothly when a word is missing.",
    concept: [
      {
        type: "p",
        text: "Lexical Resource in Speaking is not about rare words. The public descriptors for the higher bands refer to flexible use of vocabulary on any topic, some less common and idiomatic items, awareness of collocation, and effective paraphrase. In practice this means choosing the word a fluent speaker would naturally choose, and never being stopped by a gap.",
      },
      { type: "h", text: "Collocation: words that go together" },
      {
        type: "p",
        text: "A collocation error is understood but sounds foreign: 'strong rain', 'do a mistake', 'big traffic'. Learning words in pairs and small groups is the fastest way to sound natural, and it also improves fluency, because a ready-made chunk needs no assembling.",
      },
      {
        type: "table",
        headers: ["Pattern", "Natural collocations"],
        rows: [
          ["verb + noun", "make a decision, do research, take a photo, spend time, miss a deadline, run a business"],
          ["adjective + noun", "heavy traffic, heavy rain, a close friend, a tight budget, a steep learning curve"],
          ["adverb + adjective", "highly unlikely, deeply disappointed, perfectly normal, bitterly cold"],
          ["verb + adverb", "work closely with, vary widely, improve steadily"],
          ["time and effort", "it takes ages, save time, kill time, make an effort"],
        ],
      },
      { type: "h", text: "Idiomatic language, used naturally" },
      {
        type: "p",
        text: "Idiomatic language in the sense that matters here is mostly ordinary: phrasal verbs and everyday expressions such as 'get on with', 'cut down on', 'put up with', 'it's not my cup of tea', 'out of the blue', 'a bit of a nightmare'. Colourful proverbs and textbook idioms such as 'raining cats and dogs' are rarely used by real speakers and sound forced when inserted for effect.",
      },
      {
        type: "list",
        items: [
          "Use an expression only if you are sure of its meaning, its grammar and its tone.",
          "One or two that fit perfectly are worth more than six that are squeezed in.",
          "Get the form exactly right: 'cut down on sugar', not 'cut down sugar'; 'get on well with', not 'get well on with'.",
          "Match the tone: 'I was over the moon' suits good personal news, not a discussion of government policy.",
        ],
      },
      { type: "h", text: "Paraphrase: when the word will not come" },
      {
        type: "table",
        headers: ["Strategy", "Example (missing word in brackets)"],
        rows: [
          ["General word + relative clause", "It's a tool that you use to open wine bottles. (corkscrew)"],
          ["Person + what they do", "The person who comes to fix the pipes when there's a leak. (plumber)"],
          ["Opposite", "It's not deep at all; you can stand up in it. (shallow)"],
          ["Similar thing", "It's a bit like a spoon, but much bigger, for serving soup. (ladle)"],
          ["Example", "Things like chairs, tables and wardrobes. (furniture)"],
        ],
      },
      {
        type: "tip",
        text: "Introduce a paraphrase lightly and keep going: 'I can't think of the word, but it's the thing that ...' or 'what do you call it, the ...'. A smooth paraphrase is evidence of lexical flexibility, not a failure.",
      },
      {
        type: "p",
        text: "Build vocabulary by topic, not by list. For each common topic (work, food, travel, technology, environment, health) collect eight to ten collocations and two or three phrasal verbs, and practise them in spoken answers until they come out without effort.",
      },
    ],
    workedExamples: [
      {
        title: "Upgrading with collocation, not long words",
        body: `Question: Is traffic a problem where you live?

Basic: "Yes, there is very big traffic. Many cars are on the road and people lose much time. The government must do something."

Upgraded: "It's a nightmare, to be honest. The traffic's heavy all day, not just at rush hour, so people waste hours stuck in jams. They've tried to ease congestion by building flyovers, but if anything it's made things worse."`,
        explanation:
          "No rare vocabulary was added. The improvement comes from collocations (heavy traffic, rush hour, waste hours, stuck in jams, ease congestion) and two everyday idiomatic phrases (it's a nightmare, if anything). 'Big traffic' and 'lose time' are replaced by what speakers actually say.",
      },
      {
        title: "Paraphrasing under pressure",
        body: `Question: What do you usually have in your kitchen?

Model answer: "The usual things, really: a gas cooker, a fridge, and one of those, I can't think of the word, the machine that crushes spices and makes things into a paste. A blender, that's it. My mother also has a big flat stone that she grinds spices on by hand; I don't think there's an English word for that. And lots of those metal containers with tight lids for keeping rice and lentils."`,
        explanation:
          "Three paraphrase moves appear. For 'blender' the speaker describes the function, keeps talking and then finds the word. For the grinding stone, which has no common English name, a description is the best possible answer. For 'canisters' the speaker describes material and purpose and never needs the word at all. Fluency is not interrupted at any point.",
      },
      {
        title: "Idiomatic language that fits versus language that is forced",
        body: `Question: Do you get on well with your neighbours?

Forced: "Yes, we are like two peas in a pod. Every cloud has a silver lining, and a friend in need is a friend indeed, so it is a piece of cake to live there."

Natural: "On the whole, yes. We're not especially close, but we look out for each other; if I'm away, they keep an eye on my flat. The only thing I have to put up with is their television, which is on rather loud until midnight."`,
        explanation:
          "The forced version strings together proverbs that do not answer the question. The natural version uses five everyday idiomatic items exactly where they belong: on the whole, look out for each other, keep an eye on, put up with, and the understated 'rather loud'. This is what 'idiomatic language used naturally' means.",
      },
    ],
    guided: [
      {
        id: "w4d5-g1",
        title: "Collocation and paraphrase: guided practice",
        instructions: "Answer the four questions, then record the two speaking tasks.",
        questions: [
          {
            id: "w4d5-g1-q1",
            type: "sentence-completion",
            prompt: "Choose the natural collocation: 'There's always ______ traffic on that road in the mornings.'",
            options: ["heavy", "strong", "big", "thick"],
            answer: ["heavy"],
            explanation: "Traffic and rain are 'heavy' in English. 'Strong' collocates with wind, coffee and opinions.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-g1-q2",
            type: "sentence-completion",
            prompt: "Choose the correct verb: 'I need to ______ a decision about my course by Friday.'",
            options: ["make", "do", "take off", "give"],
            answer: ["make"],
            explanation: "The collocation is 'make a decision'. Compare 'do research', 'do homework', 'make a mistake', 'make an effort'.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-g1-q3",
            type: "multiple-choice",
            prompt: "You cannot remember the word 'plumber'. Which paraphrase is best?",
            options: [
              "the person who comes to fix the pipes when there's a leak",
              "the water man thing",
              "(a long silence, then) I don't know the word.",
              "the electrician",
            ],
            answer: ["the person who comes to fix the pipes when there's a leak"],
            explanation:
              "'The person who' + what they do is clear and grammatical. A wrong word (electrician) changes the meaning, and silence stops communication.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-g1-q4",
            type: "multiple-choice",
            prompt: "Examiner: 'Do you eat healthily?' Which answer uses idiomatic language most naturally?",
            options: [
              "I try to. I've cut down on sugar quite a lot this year, though I still can't resist something sweet after dinner.",
              "Yes, because an apple a day keeps the doctor away and health is wealth.",
              "My diet is a piece of cake and it is raining cats and dogs with vegetables.",
              "I am consuming nutritious comestibles in accordance with dietary recommendations.",
            ],
            answer: [
              "I try to. I've cut down on sugar quite a lot this year, though I still can't resist something sweet after dinner.",
            ],
            explanation:
              "'Cut down on' and 'can't resist' are everyday idiomatic items used accurately. Proverbs, misapplied idioms and inflated formal vocabulary all sound unnatural.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-g1-q5",
            type: "open-speaking",
            prompt: `Record answers to these Part 1 questions. Use at least four of these collocations: heavy traffic, rush hour, stuck in a jam, public transport, get around, on foot, save time, a short walk.

1. How do you usually get around your town or city?
2. Is traffic a problem where you live?
3. Would you rather drive or use public transport?`,
            seconds: 80,
            guidance: [
              "Lexical Resource: tick the target collocations you used and check each one for form (for example 'on foot', not 'by foot').",
              "Lexical Resource: did you avoid 'big traffic', 'strong traffic' and 'lose time'?",
              "Fluency and Coherence: did the collocations come out as chunks, without pauses inside them?",
              "Grammatical Range and Accuracy: question 3 needs 'I'd rather' + infinitive without 'to'.",
              "Pronunciation: were the stressed words in each collocation clear (HEAvy TRAffic, RUSH hour)?",
            ],
            modelAnswer: `1. Mostly on foot, actually. I live a short walk from my office, so I only need transport at weekends, and then I usually take a rickshaw or share a car with friends.

2. It's a nightmare, to be honest. The traffic's heavy all day, not just at rush hour, so it's quite normal to be stuck in a jam for an hour to go a few kilometres. People leave home ridiculously early just to be safe.

3. I'd rather use public transport if it were reliable. You can read or answer messages, so you actually save time. But the buses here are so crowded that most people who can afford a car end up driving, which of course makes everything worse.`,
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-g1-q6",
            type: "open-speaking",
            prompt: `Paraphrase drill. Without using the word itself, explain each of these five things in one or two sentences so that a listener could guess it. Record all five.

umbrella / pharmacist / receipt / to borrow / exhausted`,
            seconds: 75,
            guidance: [
              "Lexical Resource: did each explanation begin with a general word (a thing, a person, a piece of paper, a verb for when ...)?",
              "Lexical Resource: play the recording to someone, or listen tomorrow: can each word be guessed?",
              "Fluency and Coherence: did you start each explanation within two seconds?",
              "Grammatical Range and Accuracy: check your relative clauses (a thing that ..., a person who ..., the paper you get when ...).",
              "Pronunciation: were the key nouns in each explanation stressed?",
            ],
            modelAnswer: `Umbrella: It's a thing that you hold over your head to keep the rain off. It folds up, so you can carry it in your bag.

Pharmacist: It's the person who works in a chemist's shop and prepares your medicine when you bring a note from the doctor.

Receipt: It's the small piece of paper you get when you pay for something, which shows what you bought and how much it cost.

To borrow: It's when you take something from someone for a short time and give it back later, like a book from a library.

Exhausted: It's how you feel when you're extremely tired, so tired that you can hardly stand up.`,
            tag: "speaking.lexis",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d5-i1",
        title: "Lexical resource: independent practice",
        instructions: "Answer the five questions, then record the two speaking tasks.",
        questions: [
          {
            id: "w4d5-i1-q1",
            type: "sentence-completion",
            prompt: "Choose the correct verb: 'I ______ far too much time on my phone in the evenings.'",
            options: ["spend", "pass", "take", "use up of"],
            answer: ["spend"],
            explanation: "The collocation is 'spend time on something' or 'spend time doing something'.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-i1-q2",
            type: "sentence-completion",
            prompt: "Choose the correct verb: 'Could you ______ a photo of us in front of the bridge?'",
            options: ["take", "make", "do", "catch"],
            answer: ["take"],
            explanation: "In English you 'take a photo' or 'take a picture'.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-i1-q3",
            type: "sentence-completion",
            prompt: "Choose the correct particle: 'I get ______ really well with most of my colleagues.'",
            options: ["on", "up", "in", "off"],
            answer: ["on"],
            explanation: "'Get on (well) with someone' means to have a friendly relationship with them.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-i1-q4",
            type: "sentence-completion",
            prompt: "Choose the correct verb: 'It ______ me ages to get to work when it rains.'",
            options: ["takes", "spends", "makes", "needs"],
            answer: ["takes"],
            explanation: "The pattern is 'it takes (someone) + time + to do something'. A person 'spends' time; 'it takes' time.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-i1-q5",
            type: "multiple-choice",
            prompt: "You cannot remember the word 'ladle'. Which is the best way to continue?",
            options: [
              "It's a bit like a spoon, but much bigger and deeper, for serving soup.",
              "It's a spoon.",
              "It's a kitchen.",
              "Never mind, let's talk about something else.",
            ],
            answer: ["It's a bit like a spoon, but much bigger and deeper, for serving soup."],
            explanation:
              "Comparing it with a similar object and adding the difference and the function identifies it precisely. 'A spoon' alone is inaccurate, and changing the subject abandons the message.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-i1-q6",
            type: "open-speaking",
            prompt: `Prepare for one minute, then speak for two minutes. Include at least five natural collocations or phrasal verbs about work or study.

Describe a job or task that you found difficult at first.
You should say:
- what the job or task was
- why it was difficult
- what you did to cope with it
and explain what you learned from the experience.`,
            seconds: 120,
            guidance: [
              "Lexical Resource: after recording, write down the collocations and phrasal verbs you used. Were there at least five, and was each one accurate?",
              "Lexical Resource: did you paraphrase smoothly at any point where a word was missing?",
              "Fluency and Coherence: did the talk follow the card and last close to two minutes?",
              "Grammatical Range and Accuracy: past tenses for the story, present for what you learned.",
              "Pronunciation: did you group collocations as single chunks without breaking them?",
            ],
            modelAnswer: `I'd like to talk about my first few months in my current job, when I was asked to take over the monthly reports for our whole department.

It doesn't sound like much, but I was completely out of my depth. The person who'd done it before had left at short notice, so there was no proper handover, just a folder of spreadsheets with formulas I couldn't follow. On top of that, the reports had a tight deadline, the third of every month, and several managers relied on them to make decisions. So there was a steep learning curve and no room for error.

To cope, I did three things. First, I swallowed my pride and asked a colleague in another team to walk me through the basics, which saved me days. Second, I stayed late for a couple of weeks and rebuilt the spreadsheets from scratch, so that I actually understood every figure. And third, I started keeping notes on everything I worked out, a kind of instruction manual, so that I wouldn't have to solve the same problem twice.

What did I learn? Mainly that asking for help early isn't a sign of weakness. I'd wasted nearly a week trying to figure things out by myself because I didn't want to look incompetent. I also learned that I quite enjoy sorting out a mess, which I hadn't expected. These days the reports take me a morning, and when a new colleague joined last year, I handed her my notes on day one so she wouldn't have to go through what I did.`,
            tag: "speaking.lexis",
          },
          {
            id: "w4d5-i1-q7",
            type: "open-speaking",
            prompt: `Record answers to these Part 3 questions. Aim for precise, natural vocabulary, not unusual words.

1. Why do some people change jobs frequently nowadays?
2. Is it more important to earn a high salary or to enjoy your work?`,
            seconds: 90,
            guidance: [
              "Lexical Resource: listen for work collocations (job security, career prospects, a steady income, make ends meet, job satisfaction).",
              "Lexical Resource: did you use any expression you were not completely sure of? If so, check it in a dictionary now.",
              "Fluency and Coherence: position, reason, example and one further step in each answer.",
              "Grammatical Range and Accuracy: comparatives and conditionals are natural here.",
              "Pronunciation: stress the contrast words when you compare two options.",
            ],
            modelAnswer: `1. I think expectations have changed. A generation ago, people valued job security above everything; you joined a company and stayed until you retired. Younger workers today are more focused on career prospects, so if they feel they've stopped learning, they move on. Employers have changed as well. Short-term contracts are far more common now, which means loyalty doesn't really pay off in the way it used to. And frankly, switching companies is often the quickest way to get a pay rise.

2. Ideally both, obviously, but if I had to choose, I'd say enjoying your work, as long as you earn enough to make ends meet. You spend about a third of your life at work, so if you dread every Monday, no salary really makes up for that. Having said that, I'm aware that's easy to say if you've got a steady income. For someone supporting a family on very little, money has to come first, and job satisfaction is a luxury.`,
            tag: "speaking.lexis",
          },
        ],
      },
    ],
    errorReview: [
      "Translating collocations directly from your first language ('strong rain', 'do a mistake', 'big traffic', 'lose time').",
      "Inserting proverbs and textbook idioms that do not fit the question or the tone.",
      "Getting the form of a phrasal verb slightly wrong ('cut down sugar', 'get on good with').",
      "Stopping completely when a word is missing instead of describing it.",
      "Replacing simple accurate words with long formal ones that sound unnatural in conversation.",
      "Repeating the same adjective (good, nice, very) when a more precise one is available.",
    ],
    completionCriteria: [
      "Scored at least 8 out of 9 on the automatically marked questions.",
      "Recorded all four speaking tasks and listed the collocations and phrasal verbs you used in each.",
      "Completed the paraphrase drill with every explanation started within about two seconds.",
    ],
    tags: ["speaking.lexis", "speaking.part1", "speaking.part2", "speaking.part3"],
  },

  // ───────────────────────── Day 6 ─────────────────────────
  {
    id: "w4d6",
    week: 4,
    day: 6,
    title: "Pronunciation Features and a Recording Routine",
    skill: "speaking",
    minutes: 100,
    objective:
      "Control word stress, sentence stress, chunking and intonation so that you are easy to understand, and follow a recording and self-evaluation routine to monitor your progress.",
    concept: [
      {
        type: "p",
        text: "Pronunciation is one quarter of the Speaking assessment, and it is about being easy to understand, not about sounding British or American. Any accent is acceptable. What the public descriptors look for is control of pronunciation features: individual sounds, word stress, sentence stress, rhythm, chunking and intonation. For most learners at your level, the largest gains come from stress and chunking, not from individual sounds.",
      },
      { type: "h", text: "Word stress" },
      {
        type: "p",
        text: "Every English word of two or more syllables has one syllable that is longer, louder and clearer than the others. Putting the stress in the wrong place can make a familiar word unrecognisable. Stress often moves within a word family, and some two-syllable words change stress between noun and verb.",
      },
      {
        type: "table",
        headers: ["Pattern", "Examples (stressed syllable in capitals)"],
        rows: [
          ["Word families", "PHOtograph, phoTOGraphy, photoGRAPHic; eCONomy, ecoNOMic"],
          ["Noun versus verb", "a REcord / to reCORD; an INcrease / to inCREASE; a PREsent / to preSENT"],
          ["Endings -tion, -sion, -ic", "Stress the syllable before: eduCAtion, deCIsion, scienTIFic"],
          ["Commonly misplaced", "deVElop, COMfortable, VEgetable, inTEresting, deTERmine"],
        ],
      },
      { type: "h", text: "Sentence stress" },
      {
        type: "p",
        text: "In a sentence, content words (nouns, main verbs, adjectives, adverbs, negatives) are stressed, and grammar words (articles, prepositions, auxiliaries, pronouns) are usually weak and quick. This gives English its rhythm. You can also move the main stress to show contrast or correction: 'No, I went by TRAIN', 'I said THIRteen, not THIRty'.",
      },
      {
        type: "p",
        text: "Chunking: fluent speakers divide speech into chunks of meaning (thought groups) with a tiny pause between them. Pause between chunks, never inside one. Good chunking helps the listener far more than speed does, and it gives you time to think.",
      },
      {
        type: "example",
        text: "When I was a CHILD / we lived near the COAST / so I spent most WEEKends / on the BEACH.",
      },
      { type: "h", text: "Intonation" },
      {
        type: "list",
        items: [
          "Falling tone: finished statements and most wh-questions ('Where do you LIVE?').",
          "Rising tone: many yes/no questions and checking ('Really?', 'Do you mean in SCHOOLS?').",
          "Lists: rise on each item and fall on the last ('rice, LENtils, and FISH').",
          "Fall-rise: reservations and 'but' to come ('It's QUITE good ...').",
          "Flat intonation sounds bored or memorised; let your voice move on the words that matter.",
        ],
      },
      { type: "h", text: "A recording and self-evaluation routine" },
      {
        type: "list",
        items: [
          "Record a two-minute answer on your phone. Do not stop or restart.",
          "First listen: fluency. Mark long pauses and unfinished sentences.",
          "Second listen: transcribe 30 seconds exactly as spoken, then underline vocabulary and grammar slips.",
          "Third listen: pronunciation. Mark misplaced word stress, missing word endings (-s, -ed) and any place where a pause broke a chunk.",
          "Choose two points only, practise those sentences aloud, and record the answer again.",
          "Keep a dated log. Self-evaluation shows your patterns and progress; it cannot tell you an examiner's band.",
          "Daily extra: shadowing. Play a short clip of clear speech and speak along a fraction of a second behind it, copying the stress, pauses and melody, for two or three minutes.",
        ],
      },
    ],
    workedExamples: [
      {
        title: "Marking stress and chunks in an answer",
        body: `Question: What do you do at weekends?

Plain: I usually get up late on Saturdays and have a long breakfast with my family. After that I go to the market because I like to buy fresh vegetables for the week.

Marked: I USually get up LATE on SATurdays / and have a LONG BREAKfast / with my FAMily. // After THAT / I GO to the MARket / because I LIKE to buy FRESH VEGetables / for the WEEK.`,
        explanation:
          "Capitals show stressed syllables, a single slash shows a short pause between chunks and a double slash shows a longer pause between sentences. The grammar words (I, on, and, a, with, my, to, the, for) are weak. Notice the word stress in USually, SATurdays, BREAKfast, FAMily, MARket and VEGetables: each has the stress on the first syllable.",
      },
      {
        title: "Contrastive stress changes the meaning",
        body: `Sentence: I didn't say he borrowed my car.

I didn't SAY he borrowed my car. (I only suggested it.)
I didn't say HE borrowed my car. (Someone else did.)
I didn't say he BORrowed my car. (He took it without asking.)
I didn't say he borrowed MY car. (It was someone else's car.)`,
        explanation:
          "The words are identical; only the position of the main stress changes, and with it the message. In the test this matters most when you compare or correct: stress the word that carries the new or contrasting information, for example 'I used to live in a VILlage, but now I live in the CAPital.'",
      },
      {
        title: "A sample self-evaluation log entry",
        body: `Date: Week 4, Day 6. Task: Part 2, 'a journey that took longer than expected'. Length: 1 min 52 s.

Listen 1 (fluency): three pauses over two seconds, two of them mid-phrase ('the ferry had ... broken down').
Listen 2 (transcript, 30 s): 'we was waiting' (agreement); 'very very hot' (could say 'boiling').
Listen 3 (pronunciation): stress on 'deVElop' wrong (said DEvelop); dropped -ed on 'discovered' and 'arrived'; good falling tone at ends of sentences.

Two points to practise: past tense endings; pause at chunk boundaries, not before the verb.
Re-recorded: yes. Mid-phrase pauses reduced from two to none; one -ed ending still missing.`,
        explanation:
          "The log records observations, not a score. It separates the three listens so that each has one focus, limits the follow-up to two points, and notes what changed in the second recording. Over several weeks, entries like this show which problems are disappearing and which keep returning.",
      },
    ],
    guided: [
      {
        id: "w4d6-g1",
        title: "Stress, chunking and intonation: guided practice",
        instructions:
          "Answer the four questions, saying each option aloud before you choose. Then record the two speaking tasks.",
        questions: [
          {
            id: "w4d6-g1-q1",
            type: "multiple-choice",
            prompt: "Which syllable is stressed in 'photography'?",
            options: ["PHO-to-gra-phy", "pho-TOG-ra-phy", "pho-to-GRA-phy", "pho-to-gra-PHY"],
            answer: ["pho-TOG-ra-phy"],
            explanation: "The stress moves within the word family: PHOtograph, phoTOGraphy, photoGRAPHic.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-g1-q2",
            type: "multiple-choice",
            prompt: "In the sentence 'They are going to record the interview', how is 'record' stressed?",
            options: ["re-CORD", "RE-cord"],
            answer: ["re-CORD"],
            explanation:
              "Here 'record' is a verb, so the stress is on the second syllable. The noun (a world record) is stressed on the first.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-g1-q3",
            type: "multiple-choice",
            prompt: "A: 'Did you go by bus?' B: 'No, I went by train.' Which word in B's reply carries the main stress?",
            options: ["I", "went", "by", "train"],
            answer: ["train"],
            explanation:
              "'Train' is the new, contrasting information (train, not bus), so it carries the main stress.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-g1-q4",
            type: "multiple-choice",
            prompt: "Which version divides the sentence into the most natural chunks?",
            options: [
              "When I was a child / we lived near the coast / so I spent most weekends / on the beach.",
              "When I / was a child we / lived near the / coast so I spent / most weekends on the beach.",
              "When / I / was / a / child / we / lived / near / the / coast.",
              "When I was a child we lived near the coast so I spent most weekends on the beach. (no pauses at all)",
            ],
            answer: ["When I was a child / we lived near the coast / so I spent most weekends / on the beach."],
            explanation:
              "Pauses belong between units of meaning (clauses and phrases). Pausing inside a phrase, after every word, or not at all makes speech hard to follow.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-g1-q5",
            type: "open-speaking",
            prompt: `Read this passage aloud and record it. First mark it on paper: underline the stressed syllable of each content word and put a slash where you will pause.

"I usually get up late on Saturdays and have a long breakfast with my family. After that I go to the market, because I like to buy fresh vegetables for the week. In the afternoon I either visit my grandparents or meet a friend for coffee, and in the evening we often watch a film together."`,
            seconds: 45,
            guidance: [
              "Pronunciation: compare your pauses with the model. Did every pause fall between chunks?",
              "Pronunciation: check the word stress in USually, SATurdays, BREAKfast, VEGetables, afterNOON, GRANDparents, COFfee, EVEning, toGEther.",
              "Pronunciation: were the grammar words (and, a, with, to, the, for, or) short and weak?",
              "Fluency and Coherence: did you keep a steady pace without rushing?",
              "Grammatical Range and Accuracy: did you pronounce the final -s in Saturdays, vegetables and grandparents?",
              "Lexical Resource: say 'either ... or' as one linked pattern, with a slight rise on the first option.",
            ],
            modelAnswer: `I USually get up LATE on SATurdays / and have a LONG BREAKfast / with my FAMily. // After THAT / I GO to the MARket, / because I LIKE to buy FRESH VEGetables / for the WEEK. // In the afterNOON / I either VISit my GRANDparents / or MEET a FRIEND for COFfee, / and in the EVEning / we OFten watch a FILM toGEther.`,
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-g1-q6",
            type: "open-speaking",
            prompt: `Contrast drill. Record these four sentences, putting the main stress on the contrasting words. Then record your own one-minute answer to: "How is your life now different from your life five years ago?" Stress the contrasts.

1. I used to live in a village, but now I live in the capital.
2. I don't mind cooking; it's the washing up I hate.
3. The flat is small, but the location is perfect.
4. I wanted to study art, but my parents preferred medicine.`,
            seconds: 90,
            guidance: [
              "Pronunciation: in each sentence, can you clearly hear the two contrasting words (VILlage / CAPital; COOKing / WASHing up)?",
              "Pronunciation: in your own answer, did your voice rise slightly before 'but' and fall at the end of the contrast?",
              "Fluency and Coherence: was the one-minute answer organised as then versus now?",
              "Lexical Resource: 'used to', 'these days', 'whereas' and 'compared with' are natural here.",
              "Grammatical Range and Accuracy: 'used to' + infinitive for past states and habits; present simple for now.",
            ],
            modelAnswer: `1. I used to live in a VILlage, / but now I live in the CAPital.
2. I don't mind COOKing; / it's the WASHing up I hate.
3. The FLAT is SMALL, / but the loCAtion is PERfect.
4. I wanted to study ART, / but my PARents preferred MEDicine.

Own answer: Five years ago I was a STUdent, / so I had plenty of TIME / but hardly any MONey. // These days it's the OPposite: / I earn a decent SALary, / but I never seem to have a free EVEning. // I used to live with my PARents, / whereas now I share a FLAT / with two COLleagues. // And I think I've become more ORganised. / Back THEN / I left everything to the LAST minute; / NOW / I plan my week on SUNday night.`,
            tag: "speaking.pronunciation",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d6-i1",
        title: "Pronunciation check and the recording routine",
        instructions:
          "Answer the six questions, then complete the two recording tasks using the three-listen routine from the lesson.",
        questions: [
          {
            id: "w4d6-i1-q1",
            type: "multiple-choice",
            prompt: "Which syllable is stressed in 'economic'?",
            options: ["E-co-nom-ic", "e-CO-nom-ic", "e-co-NOM-ic", "e-co-nom-IC"],
            answer: ["e-co-NOM-ic"],
            explanation: "Words ending in -ic are stressed on the syllable before the ending: ecoNOMic, scienTIFic, reaLIStic.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q2",
            type: "multiple-choice",
            prompt: "Which syllable is stressed in 'develop'?",
            options: ["DE-vel-op", "de-VEL-op", "de-vel-OP"],
            answer: ["de-VEL-op"],
            explanation: "The stress is on the second syllable: deVElop, deVElopment, deVEloping.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q3",
            type: "multiple-choice",
            prompt: "What is the usual intonation at the end of a wh-question such as 'Where do you live?'",
            options: ["Falling", "Rising", "Completely flat"],
            answer: ["Falling"],
            explanation:
              "Wh-questions and finished statements usually end with a falling tone. A rising tone is common in yes/no questions and when checking.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q4",
            type: "multiple-choice",
            prompt: "Which words are usually unstressed (weak) in a sentence?",
            options: [
              "Articles, prepositions and auxiliary verbs",
              "Nouns and main verbs",
              "Adjectives and adverbs",
              "Negatives such as 'not' and 'never'",
            ],
            answer: ["Articles, prepositions and auxiliary verbs"],
            explanation:
              "Grammar words are normally weak and quick, while content words (nouns, main verbs, adjectives, adverbs, negatives) carry the stress.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q5",
            type: "multiple-choice",
            prompt: "Which statement about accent in the Speaking test is correct?",
            options: [
              "Any accent is acceptable provided that you are easy to understand.",
              "You must use a British accent.",
              "You must use an American accent.",
              "A first-language accent automatically limits your Pronunciation result.",
            ],
            answer: ["Any accent is acceptable provided that you are easy to understand."],
            explanation:
              "Pronunciation is assessed on intelligibility and control of features such as stress, rhythm and intonation, not on which accent you have.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q6",
            type: "multiple-choice",
            prompt: "In the three-listen routine, what is the focus of the THIRD listen?",
            options: [
              "Pronunciation: word stress, word endings and where the pauses fall",
              "Fluency: long pauses and unfinished sentences",
              "Transcribing 30 seconds to find vocabulary and grammar slips",
              "Estimating your band score",
            ],
            answer: ["Pronunciation: word stress, word endings and where the pauses fall"],
            explanation:
              "Listen one is for fluency, listen two is for vocabulary and grammar through a short transcript, and listen three is for pronunciation. The routine does not produce a band score.",
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q7",
            type: "open-speaking",
            prompt: `Prepare for one minute, speak for two minutes and record. Then carry out the full three-listen routine and write a log entry.

Describe a sound or a piece of music that you find relaxing.
You should say:
- what it is
- when you usually hear or listen to it
- how you first came across it
and explain why you find it relaxing.`,
            seconds: 120,
            guidance: [
              "Pronunciation: on the third listen, note any misplaced word stress, missing -s or -ed endings, and pauses inside chunks.",
              "Fluency and Coherence: on the first listen, count pauses longer than two seconds.",
              "Lexical Resource and Grammatical Range and Accuracy: on the second listen, transcribe 30 seconds and underline slips.",
              "Choose two points only, practise them aloud and record the talk again. Note what changed.",
            ],
            modelAnswer: `I'd like to talk about the sound of RAIN / on a TIN ROOF, / which is probably the most relaxing sound I KNOW.

I mostly hear it during the monSOON, / from about JUNE to SepTEMber. // The house I grew UP in / had a tin roof over the veRANdah, / and when it rains HEAvily / the noise is quite LOUD, / a sort of steady DRUMming / that covers every other sound.

I can't really say when I FIRST came across it, / because it's been there all my LIFE. // But I remember noticing it PROPerly / when I was about TEN. // There'd been a POWer cut, / so there was no TELevision / and no FAN, / and the whole family just SAT on the verandah / listening to the rain / and drinking TEA. // Nobody said very MUCH. // I remember thinking / it was the most PEACEful evening / we'd ever HAD.

As for WHY it relaxes me, / I think it's partly the RHYthm. // It's REGular / but never exACTly the same, / so your mind can follow it / without having to THINK. // It also shuts out everything ELSE: / the TRAFfic, / the NEIGHbours, / my PHONE. // And of course there's the MEMory / of that evening with my FAMily. // These days I live in a concrete FLAT, / so when I can't SLEEP, / I actually play a reCORDing of rain on my phone. // It's not QUITE the same, / but it WORKS.`,
            tag: "speaking.pronunciation",
          },
          {
            id: "w4d6-i1-q8",
            type: "open-speaking",
            prompt: `Record answers to these Part 3 questions, paying attention to chunking and to stressing the words that carry your opinion. Then do the third listen only (pronunciation).

1. Why do many people find it difficult to relax nowadays?
2. Do you think cities are becoming noisier?`,
            seconds: 90,
            guidance: [
              "Pronunciation: did you stress the opinion and contrast words (MAINly, FAR noisier, on the OTHer hand)?",
              "Pronunciation: did your voice fall at the end of each completed point, so the listener could hear where one idea ended?",
              "Fluency and Coherence: position, reason, example, further step.",
              "Lexical Resource: noise and stress collocations (constant noise, switch off, background noise, peace and quiet).",
              "Grammatical Range and Accuracy: present perfect and comparatives for change over time (have become, far noisier than).",
            ],
            modelAnswer: `1. I think it's MAINly because we're never really OFF duty. // A generation ago, / when you left the OFfice, / work STAYED there. // NOW / the emails follow you HOME / on your PHONE, / so there's always something you COULD be dealing with. // On top of THAT, / even our free time is full of SCREENS, / which keeps the mind BUSy / when it ought to be RESTing. // So people sit DOWN to relax / and find they've forgotten HOW.

2. On the WHOLE, / yes, / FAR noisier. // There's more TRAFfic, / more conSTRUCtion, / and in my city / people use their HORNS / as if they were a form of converSAtion. // What's CHANGED, / I think, / is that the noise never STOPS; / there used to be quiet hours at NIGHT, / and now there AREN'T. // On the OTHer hand, / electric vehicles might HELP eventually, / so perhaps it won't get worse forEVer.`,
            tag: "speaking.pronunciation",
          },
        ],
      },
    ],
    errorReview: [
      "Placing word stress on the wrong syllable in common words (DEvelop, comFORtable, vegeTAble, ecoNOmy for eCONomy).",
      "Giving every word equal stress, which removes the rhythm of English and tires the listener.",
      "Pausing in the middle of a phrase while searching for a word, instead of at chunk boundaries.",
      "Dropping final consonants and endings such as -s and -ed, which also sounds like a grammar error.",
      "Speaking with flat intonation, especially when reciting prepared material.",
      "Trying to imitate a particular accent instead of working on clarity, stress and chunking.",
    ],
    completionCriteria: [
      "Scored at least 9 out of 10 on the automatically marked questions.",
      "Recorded all four speaking tasks and marked stress and pauses on paper for the read-aloud passage.",
      "Completed the three-listen routine once in full, wrote a dated log entry and re-recorded the talk.",
    ],
    tags: ["speaking.pronunciation", "speaking.fluency", "speaking.part2"],
  },

  // ───────────────────────── Day 7 ─────────────────────────
  {
    id: "w4d7",
    week: 4,
    day: 7,
    title: "Weekly Mock and Review: A Full Speaking Test and Self-Evaluation",
    skill: "mock",
    minutes: 150,
    isMockDay: true,
    objective:
      "Complete this week's mock, including a full recorded Speaking test, and evaluate the recording against the four public Speaking criteria to choose two priorities for next week.",
    concept: [
      {
        type: "p",
        text: "Today you sit the weekly mock and then review it. The Speaking section follows the real format: 11 to 14 minutes in total, made up of Part 1 (4 to 5 minutes of questions on familiar topics), Part 2 (one minute to prepare, then a talk of one to two minutes, with a brief follow-up) and Part 3 (4 to 5 minutes of discussion). Record the whole thing in one take.",
      },
      { type: "h", text: "Running the speaking mock alone" },
      {
        type: "list",
        items: [
          "Sit at a table with a pen, one sheet of paper, a timer and your phone set to record.",
          "Read each Part 1 question aloud, then answer it. Do not look ahead.",
          "For Part 2, time exactly one minute for notes, then speak until the two-minute timer sounds.",
          "For Part 3, read each question aloud and answer at once. There is no preparation time.",
          "Do not stop, restart or re-record any answer. A mock is only useful if it shows what really happens.",
          "If a study partner is available, ask them to read the questions and keep time.",
        ],
      },
      { type: "h", text: "What self-evaluation can and cannot do" },
      {
        type: "p",
        text: "Speaking is assessed by a trained examiner on four equally weighted criteria: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation. Listening to your own recording does not reproduce an examiner's band, and you should not try to award yourself one. What it does reliably is reveal habits: the filler you overuse, the tense you avoid, the endings you drop. Those are things you can change.",
      },
      {
        type: "table",
        headers: ["Criterion", "What to listen for in your recording"],
        rows: [
          [
            "Fluency and Coherence",
            "Length of answers in each part; pauses over two seconds and whether they fall mid-phrase; unfinished sentences; range of spoken markers; whether the Part 2 talk followed the card and reached two minutes.",
          ],
          [
            "Lexical Resource",
            "Repeated basic words (good, nice, very); collocation slips; idiomatic language that fitted or was forced; moments where you paraphrased successfully or stopped.",
          ],
          [
            "Grammatical Range and Accuracy",
            "Whether tenses matched the questions; presence of complex sentences (because, although, if, relative clauses); proportion of error-free sentences; recurring errors such as agreement, articles or past forms.",
          ],
          [
            "Pronunciation",
            "Misplaced word stress; dropped -s and -ed endings; flat or lively intonation; pauses at chunk boundaries; any word a listener might not catch.",
          ],
        ],
      },
      { type: "h", text: "The review routine" },
      {
        type: "list",
        items: [
          "Wait at least an hour before listening.",
          "Listen three times, as practised on Day 6: fluency; then vocabulary and grammar with a 30-second transcript from each part; then pronunciation.",
          "Write one strength and one weakness for each criterion. Be specific: 'dropped -ed on six past verbs', not 'grammar bad'.",
          "Choose two priorities only for next week and decide on a daily drill for each.",
          "Re-record your weakest single answer and compare it with the original.",
        ],
      },
      {
        type: "tip",
        text: "Compare today's recording with one from Day 1. Progress in speaking is gradual and hard to feel from the inside; hearing two recordings a week apart is the most honest evidence you have.",
      },
      {
        type: "p",
        text: "This week you have practised natural Part 1 answers, a planned two-minute talk, abstract discussion, fluency strategies, collocation and paraphrase, and pronunciation features. In your review, note which of these felt automatic in the mock and which disappeared under pressure. The ones that disappeared are next week's warm-ups.",
      },
    ],
    workedExamples: [
      {
        title: "Analysing a short transcript against the four criteria",
        body: `Question: Do you enjoy travelling?

Transcript: "Yes. I like travel very much. Last year I go to the coast with my family and it was, eh, eh, very good. The sea was very good and the food was very good. Furthermore, I am liking the beach since I am child."

Findings
Fluency and Coherence: answers the question and extends it; one filled hesitation mid-phrase; 'Furthermore' is a written linker.
Lexical Resource: 'very good' three times; no collocations.
Grammatical Range and Accuracy: 'I like travel' (needs -ing); 'I go' (past needed); 'I am liking ... since I am child' (present perfect and article needed).
Pronunciation: cannot be judged from a transcript; check the recording for the -ed and -s endings.

Improved: "I love it, yes. Last year I went to the coast with my family, and it was wonderful. The sea was beautifully clear and the seafood was incredibly fresh. Actually, I've liked the beach ever since I was a child."`,
        explanation:
          "Each criterion gets a specific finding. The improved version changes very little content: the same three ideas are kept, with correct past and present perfect forms, two adverb and adjective collocations instead of 'very good', and a spoken marker (Actually) in place of 'Furthermore'.",
      },
      {
        title: "Turning findings into two priorities",
        body: `Findings from a full mock
Fluency and Coherence: Part 1 answers a good length; Part 2 stopped at 1 min 20 s; 'you know' used 14 times.
Lexical Resource: good work collocations; stopped completely when 'ferry' would not come.
Grammatical Range and Accuracy: past tense slips in Part 2 (go, see, come for went, saw, came); good conditionals in Part 3.
Pronunciation: clear overall; -ed endings dropped; stress on 'comfortable' misplaced.

Priorities chosen
1. Past narrative accuracy, including -ed endings: retell one short past story aloud every day and check it on a recording.
2. Part 2 length: practise the four extension moves (before, detail, contrast, future) on one card a day until every talk reaches 1 min 50 s.`,
        explanation:
          "There are eight findings but only two priorities. They were chosen because each one affects more than one criterion: past forms and endings touch both grammar and pronunciation, and Part 2 length touches fluency and gives more room to show vocabulary. Smaller points such as 'you know' are noted for later.",
      },
    ],
    guided: [
      {
        id: "w4d7-g1",
        title: "Error-analysis exercise",
        instructions:
          "Read the transcript of a candidate's Part 1 answer and answer the questions. Then record your own improved answer to the same question.",
        passage: `Examiner: Do you enjoy travelling?

Candidate: Yes. I like travel very much. Last year I go to the coast with my family and it was, eh, eh, very good. The sea was very good and the food was very good. Furthermore, I am liking the beach since I am child.`,
        questions: [
          {
            id: "w4d7-g1-q1",
            type: "error-correction",
            prompt: "Which version corrects 'Last year I go to the coast with my family'?",
            options: [
              "Last year I went to the coast with my family.",
              "Last year I have gone to the coast with my family.",
              "Last year I am going to the coast with my family.",
              "Last year I was go to the coast with my family.",
            ],
            answer: ["Last year I went to the coast with my family."],
            explanation:
              "'Last year' is a finished time, so the past simple is required. The present perfect cannot be used with a finished time expression.",
            tag: "speaking.part1",
          },
          {
            id: "w4d7-g1-q2",
            type: "error-correction",
            prompt: "Which version corrects 'I am liking the beach since I am child'?",
            options: [
              "I have liked the beach since I was a child.",
              "I am liking the beach since I was a child.",
              "I like the beach since I am a child.",
              "I liked the beach since I have been child.",
            ],
            answer: ["I have liked the beach since I was a child."],
            explanation:
              "A state that began in the past and continues now takes the present perfect; 'like' is not normally used in the continuous; and 'child' needs the article 'a'.",
            tag: "speaking.part1",
          },
          {
            id: "w4d7-g1-q3",
            type: "multiple-choice",
            prompt: "The candidate says 'very good' three times. Which replacement shows better lexical resource while staying natural?",
            options: [
              "The sea was beautifully clear and the seafood was incredibly fresh.",
              "The sea was very very good and the food was very very good.",
              "The sea was a magnificent aquatic panorama and the food was a gastronomic extravaganza.",
              "The sea was good and the food was good.",
            ],
            answer: ["The sea was beautifully clear and the seafood was incredibly fresh."],
            explanation:
              "Precise adjectives with natural adverb collocations are more effective than repetition, and more natural than inflated vocabulary.",
            tag: "speaking.lexis",
          },
          {
            id: "w4d7-g1-q4",
            type: "multiple-choice",
            prompt: "What is the problem with 'Furthermore' in this answer?",
            options: [
              "It is a formal written linker; a spoken marker such as 'Actually' would sound more natural.",
              "It is spelled incorrectly.",
              "It should come at the end of the sentence.",
              "There is no problem; it is the best possible choice.",
            ],
            answer: ["It is a formal written linker; a spoken marker such as 'Actually' would sound more natural."],
            explanation:
              "Conversational answers use spoken markers. Formal linkers in a Part 1 answer can make speech sound rehearsed.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d7-g1-q5",
            type: "error-correction",
            prompt: "Which version corrects 'I like travel very much'?",
            options: [
              "I like travelling very much.",
              "I like very much travel.",
              "I am like travelling very much.",
              "I like to travelling very much.",
            ],
            answer: ["I like travelling very much."],
            explanation:
              "After 'like' use the -ing form (or 'to' + infinitive) for an activity, and keep 'very much' after the object.",
            tag: "speaking.part1",
          },
          {
            id: "w4d7-g1-q6",
            type: "open-speaking",
            prompt: `Record your own answers to these questions, avoiding the problems you identified in the transcript.

1. Do you enjoy travelling?
2. Where did you last go on a trip?
3. Is there a place you have always wanted to visit?`,
            seconds: 75,
            guidance: [
              "Question 2 needs the past simple; question 3 needs the present perfect ('I've always wanted to').",
              "Replace 'very good' and 'very nice' with a precise adjective each time.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. I love it, yes, though I don't get to do it as often as I'd like. For me the best part isn't the famous sights; it's wandering round an ordinary neighbourhood and seeing how people live.

2. I went to the coast with my family last winter. We stayed for four days in a small guesthouse right on the beach, and we did very little apart from eating seafood and watching the sunset, which was exactly what we all needed.

3. Yes, the mountains in the far north. I've always wanted to see snow, actually, because I've never experienced it. A friend of mine went trekking there a couple of years ago, and ever since I saw her photos I've been trying to persuade someone to come with me.`,
            tag: "speaking.part1",
          },
        ],
      },
    ],
    independent: [
      {
        id: "w4d7-i1",
        title: "Full speaking mock",
        instructions:
          "Answer the three questions as a warm-up. Then record Parts 1, 2 and 3 in one take without stopping, following the timings. Review the recording with the three-listen routine afterwards.",
        questions: [
          {
            id: "w4d7-i1-q1",
            type: "multiple-choice",
            prompt: "How long does the whole Speaking test last?",
            options: ["11 to 14 minutes", "4 to 5 minutes", "20 to 25 minutes", "About 30 minutes"],
            answer: ["11 to 14 minutes"],
            explanation:
              "The test lasts 11 to 14 minutes: Part 1 takes 4 to 5 minutes, Part 2 has one minute of preparation and a talk of one to two minutes, and Part 3 takes 4 to 5 minutes.",
            tag: "speaking.part1",
          },
          {
            id: "w4d7-i1-q2",
            type: "multiple-choice",
            prompt:
              "Which criterion does this description belong to? 'Uses a mix of simple and complex structures, with frequent error-free sentences.'",
            options: SPEAKING_CRITERIA,
            answer: ["Grammatical Range and Accuracy"],
            explanation: "Variety of structures and the proportion of error-free sentences are matters of grammatical range and accuracy.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d7-i1-q3",
            type: "multiple-choice",
            prompt: "After reviewing your mock recording, what is the most useful next step?",
            options: [
              "Choose one or two recurring problems and set a specific daily drill for each.",
              "Try to fix every error you noticed at the same time.",
              "Give yourself a band score and move on.",
              "Memorise the model answers word for word.",
            ],
            answer: ["Choose one or two recurring problems and set a specific daily drill for each."],
            explanation:
              "Focused practice on a small number of recurring problems changes habits. A self-awarded score is not an examiner's band, and memorised answers do not transfer to new questions.",
            tag: "speaking.fluency",
          },
          {
            id: "w4d7-i1-q4",
            type: "open-speaking",
            prompt: `SPEAKING MOCK, PART 1 (4 to 5 minutes). Read each question aloud, then answer it.

Work or study
1. Do you work or are you a student?
2. What do you find most interesting about your work or studies?
3. Would you like to change your job or subject in the future?

Mornings
4. What do you usually do in the morning?
5. Was your morning routine different when you were a child?
6. Do you think breakfast is an important meal?

Music
7. How often do you listen to music?
8. Have your tastes in music changed over the years?
9. Did you learn to play an instrument at school?`,
            seconds: 270,
            guidance: [
              "Aim for two to four sentences per answer; nine answers should take about four and a half minutes.",
              "Check tense matching: questions 5 and 9 are past, question 8 is present perfect, question 3 is hypothetical.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. I work. I'm an accountant at a small firm in the city centre, and I've been there for about three years.

2. Probably the detective side of it. When the figures don't add up, you have to trace the problem back through dozens of records, and I get real satisfaction from finding the one wrong number.

3. Not the field, no, but I'd like to move into a role with more contact with clients. At the moment I spend most of the day with spreadsheets, and I think I'd enjoy explaining things to people.

4. I get up around six, make tea and read the news for half an hour. Then it's a quick breakfast and a forty-minute bus ride, which is when I answer messages.

5. Completely. My mother used to drag me out of bed at the last possible moment, and I'd eat breakfast in the rickshaw on the way to school. I never imagined I'd become a morning person.

6. For me it is. If I skip it, I'm irritable by ten o'clock and I can't concentrate. I know some people manage perfectly well on just coffee, though, so I suppose it depends on the person.

7. Every day, more or less. I have it on in the background while I'm working, usually something instrumental so the words don't distract me.

8. Yes, quite a lot. As a teenager I only listened to loud rock, which drove my parents mad. These days I've come round to the old film songs they used to play, which they find very funny.

9. I tried. We had harmonium lessons for a year, but I never practised, so I can play exactly one tune, badly. It's one of my small regrets, actually.`,
            tag: "speaking.part1",
          },
          {
            id: "w4d7-i1-q5",
            type: "open-speaking",
            prompt: `SPEAKING MOCK, PART 2. Prepare for exactly one minute, making notes if you wish. Then speak for one to two minutes.

Describe a time when you learned something useful from a mistake.
You should say:
- what the mistake was
- when and where it happened
- what happened as a result
and explain what you learned from it.`,
            seconds: 120,
            guidance: [
              "Did you speak until the two-minute mark, and did the final point receive at least 30 seconds?",
              "Is the story told in past tenses, with the lesson expressed in the present?",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `I'd like to talk about a mistake I made in my first year at work, which still makes me cringe a little.

I'd been asked to send a financial summary to one of our biggest clients. It was a Friday afternoon, I was in a hurry to catch a train home for a family wedding, and I attached the wrong file. It wasn't just the wrong version: it was a document containing figures for a completely different client. I pressed send, shut my laptop and ran for the station.

I only realised on Sunday night, when I was going through my emails on the train back. I remember my stomach dropping. I hardly slept, and on Monday I went straight to my manager's office before I'd even taken my coat off and told her exactly what had happened. To my surprise, she didn't shout. She phoned both clients herself, apologised and explained, and they were remarkably understanding. But she did make me sit down afterwards and write a checklist for sending anything outside the company, and she made the whole team adopt it.

What did I learn? Two things, really. The obvious one is never to send anything important in a rush; these days, if I'm short of time, it waits until the next morning. But the more valuable lesson was about owning up. If I'd tried to hide it and the client had noticed first, it would have been far worse, both for the firm and for me. Admitting it immediately was horrible for about five minutes, and then it was over. I've tried to remember that ever since.`,
            tag: "speaking.part2",
          },
          {
            id: "w4d7-i1-q6",
            type: "open-speaking",
            prompt: `SPEAKING MOCK, PART 3 (4 to 5 minutes). Read each question aloud and answer immediately, without notes.

1. Why do many people find it hard to admit their mistakes?
2. Do you think children should be allowed to make mistakes, or should adults protect them from failure?
3. How do attitudes to failure differ between your parents' generation and yours?
4. Some companies say they encourage employees to take risks. Do you think this is a good idea?
5. In the future, do you think people will be more or less tolerant of mistakes made in public?`,
            seconds: 270,
            guidance: [
              "Each answer should last 40 to 60 seconds, with a position, a reason, an example and one further step.",
              "Question 3 needs comparison language; question 5 needs speculation language.",
              ...SPEAKING_CHECK,
            ],
            modelAnswer: `1. Mostly pride, I think, and fear of the consequences. Admitting a mistake means admitting you're not as competent as people thought, and nobody enjoys that. In a lot of workplaces there's also a real risk: if the culture is to look for someone to blame, then keeping quiet seems the safer option. So I'd say it depends heavily on how the people around you are likely to react.

2. I think they need to be allowed to fail, within limits. A child who forgets their homework and gets told off by the teacher learns far more than one whose parent drives it to school for them. Obviously adults should step in where there's real danger. But if you protect children from every small failure, they tend to grow up either afraid of trying anything or unable to cope when things eventually go wrong.

3. Quite a lot, in my experience. My parents' generation saw failure as something shameful that reflected on the whole family, so you simply didn't talk about it. People my age are generally more open; we're used to hearing successful people describe everything that went wrong on the way. Having said that, I think the pressure to succeed is still there. We've just learned to talk about failure more comfortably, which isn't quite the same as accepting it.

4. In principle, yes, provided they mean it. Companies that never take risks rarely come up with anything new, and employees won't experiment if they think one failure will cost them their job. The trouble is that plenty of firms say this and then punish the first person whose project goes wrong. So it's a good idea only if the reward system actually matches the slogan.

5. That's hard to predict. On the one hand, social media has made people less forgiving; a single careless remark can follow someone for years. On the other hand, when everybody's mistakes are on display, perhaps we'll eventually get used to it and become more relaxed. If I had to guess, I'd say things may well get worse before they get better, but I doubt whether the current level of outrage can last forever.`,
            tag: "speaking.part3",
          },
        ],
      },
    ],
    errorReview: [
      "Stopping and re-recording answers during the mock, which hides the very problems the mock is meant to reveal.",
      "Giving Part 1 answers that are much longer than Part 3 answers, when it should be the other way round.",
      "Ending the Part 2 talk well before two minutes because the final point was rushed.",
      "Reviewing the recording once, forming a general impression and awarding yourself a band.",
      "Listing a dozen weaknesses and working on none of them systematically.",
      "Memorising the model answers instead of noticing how they are built.",
    ],
    completionCriteria: [
      "Recorded Parts 1, 2 and 3 in a single take lasting between 11 and 14 minutes.",
      "Completed the three-listen review and wrote one strength and one weakness for each of the four criteria.",
      "Chose two priorities for next week with a daily drill for each, and re-recorded your weakest answer.",
    ],
    tags: [
      "speaking.part1",
      "speaking.part2",
      "speaking.part3",
      "speaking.fluency",
      "speaking.lexis",
      "speaking.pronunciation",
    ],
  },
];
