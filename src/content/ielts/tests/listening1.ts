import type { ObjectiveQuestion, PracticeTest, QuestionType } from "../../types";

/**
 * ELEVATE original IELTS-style Listening paper 1.
 * Written for this app; not authentic exam material.
 */

const gap = (
  id: string,
  type: QuestionType,
  prompt: string,
  answer: string[],
  maxWords: number,
  allowNumber: boolean,
  explanation: string,
  tag: string,
): ObjectiveQuestion => ({ id, type, prompt, answer, maxWords, allowNumber, explanation, tag });

const pick = (
  id: string,
  type: QuestionType,
  prompt: string,
  options: string[],
  answer: string,
  explanation: string,
  tag: string,
): ObjectiveQuestion => ({ id, type, prompt, options, answer: [answer], explanation, tag });

// ───────────────────────── Section 1 ─────────────────────────

const script1 = `Receptionist: Good morning, Riverside Leisure Centre. How can I help you?
Caller: Oh, hello. I've just moved to the area and I'd like to ask about becoming a member.
Receptionist: Of course. I can take your details over the phone and start the application now, if you like.
Caller: That would be great, thanks.
Receptionist: Right. Can I begin with your name?
Caller: Yes, it's Daniel Marlow.
Receptionist: Is that Marlow with an E on the end?
Caller: No, there's no E. It's M-A-R-L-O-W.
Receptionist: Lovely. And your address, Daniel?
Caller: It's twenty-seven Fenwick Road.
Receptionist: Could you spell the name of the road for me?
Caller: Sure. It's F-E-N-W-I-C-K. Fenwick Road.
Receptionist: Thank you. And the postcode?
Caller: B-R-four, seven-T-Q.
Receptionist: B-R-four, seven-T-Q. Got it. And a contact number?
Caller: I've only just changed my mobile and I can't remember the number yet, so I'll give you the landline. It's oh-one-six-one, four-nine-six, oh-two-seven-three.
Receptionist: Let me read that back. Oh-one-six-one, four-nine-six, oh-two-seven-five.
Caller: No, it ends in seven-three. Oh-two-seven-three.
Receptionist: Sorry, seven-three. Now, we have three kinds of membership: full, off-peak and student.
Caller: Well, I'm not a student, unfortunately. I was thinking of full membership. What exactly does off-peak mean?
Receptionist: Off-peak members can use the centre on weekdays until four in the afternoon, and all day on Sundays.
Caller: Oh, I see. Actually, I work evenings, I start at five, so I'd only ever come in during the day anyway. Put me down for off-peak, then.
Receptionist: Good choice. It's cheaper, too. Full membership is forty-five pounds a month, and off-peak is thirty-two.
Caller: Really? I thought the website said thirty-eight.
Receptionist: That figure is for the package that includes the sauna. The standard off-peak membership is thirty-two pounds.
Caller: I can live without a sauna. Thirty-two is fine.
Receptionist: And when would you like to start? Memberships normally run from the first of the month.
Caller: The first of March, then?
Receptionist: The first is a Saturday, and the office that issues the cards is closed at weekends. Shall we make it Monday, the third of March?
Caller: Yes, the third of March is fine.
Receptionist: We also like to know which activity new members are mainly interested in, so that we can send you the right timetable.
Caller: Well, I used to play a lot of tennis, but my knee isn't up to it any more. These days it's badminton. I'll probably use the pool now and then, but badminton is the main thing.
Receptionist: I'll note that down. Now, all new members have to attend an induction session before they use the gym equipment. We run them on Thursdays, one at a quarter past ten in the morning and one at half past two in the afternoon.
Caller: The morning would suit me best. Oh, hang on, I've got a dentist's appointment this Thursday morning. I'd better come to the afternoon one.
Receptionist: Half past two it is. It lasts about forty minutes.
Caller: Fine. Do I need to bring anything with me?
Receptionist: Yes. We need proof of address, so a bill or a bank statement, and a passport-sized photograph for your membership card.
Caller: What about a towel? Or a padlock for the lockers?
Receptionist: No, we provide towels, and the lockers just take a one-pound coin, which you get back. So it's only the proof of address and the photograph.
Caller: Great. And is there somewhere to park?
Receptionist: There's a car park behind the building, and it's free for members for up to three hours.
Caller: Perfect. Thanks very much for your help.
Receptionist: You're welcome, Daniel. We'll see you on Thursday.`;

// ───────────────────────── Section 2 ─────────────────────────

const script2 = `Speaker: Good morning, everyone, and welcome to Hollybrook City Farm. My name's Carol, and I coordinate the volunteer programme here. Before I hand out your badges, I'd like to tell you a little about the farm, and then explain where everything is.

Speaker: Let me start with some history. People often assume the farm was founded to give city children the chance to meet animals, and that's certainly a big part of what we do today. Others think it began as a way of growing cheap vegetables for the neighbourhood. In fact, back in nineteen eighty-four, a group of local residents set it up simply to stop this piece of old railway land from being sold and turned into a car park. The animals and the vegetable beds came later.

Speaker: Now, your hours. Some organisations insist on a minimum of four hours a week, or expect you to come in at weekends. We don't do either. All we ask is that you put your name on the rota by Friday for the following week, and you're very welcome to choose a different shift each time, depending on what else is going on in your life.

Speaker: There is one thing that every new volunteer has to do before working with the animals, and that's to go to the hand-washing demonstration given by our veterinary nurse. It only takes fifteen minutes, and she runs it every morning at nine. We do also recommend spending your first day alongside an experienced volunteer, but that's up to you. And the online safety course you may have heard about is only for people who are going to drive the tractor.

Speaker: A quick word about benefits. Volunteers used to get cheap lunches in the café, but I'm afraid that arrangement ended last year. What you do get is twenty per cent off everything in the farm shop: eggs, honey, plants and so on. We also run craft workshops at weekends, which are excellent, although volunteers pay the full fee for those, like everybody else.

Speaker: Right, let me explain the layout, so please look at the plan in your welcome pack. You'll see the entrance gate at the bottom of the plan, and the main path running straight up from the gate to the pond at the top. Halfway up, the main path is crossed by another path, so there's a crossroads in the middle of the farm.

Speaker: The first place you need to know is the volunteer hut, because that's where you sign in. Walk up the main path from the gate, and before you get to the crossroads you'll see a wooden building on your right, directly opposite the chicken run. That's the hut.

Speaker: The farm shop, where you can use your discount, is even easier to find. It's the building immediately on your left as you come through the gate. Don't confuse it with the café, which faces it on the other side of the gate.

Speaker: Many of you will be helping with the goats. To reach the goat paddock, go straight over the crossroads and carry on towards the pond. The paddock is on the left of the main path, just before you reach the water.

Speaker: You'll need forks and wheelbarrows, and those are kept in the tool store. At the crossroads, turn right and follow that path all the way to the end. It's locked at night, so ask me for the key.

Speaker: The herb garden is a lovely quiet spot. It isn't near the shop, as you might expect. Go right up to the pond, and the herb garden is beside it, on the right-hand side as you walk up the path.

Speaker: And finally, the compost bays. Because of the smell, they're as far from the café as we could manage. Turn left at the crossroads and walk to the far end of that path.

Speaker: Right, that's enough from me. Let's go and collect your badges.`;

const mapOptions = ["A", "B", "C", "D", "E", "F", "G", "H"];

const mapStimulus = `Plan of Hollybrook City Farm (described in words)

The plan is drawn with north at the top. The ENTRANCE GATE is at the bottom centre of the plan. You enter walking north, so west is on your left and east is on your right.
The MAIN PATH runs in a straight line north from the entrance gate to the POND, which is at the top centre of the plan.
Halfway up, a second path (the CROSS PATH) crosses the main path from west to east, forming a CROSSROADS in the middle of the farm.

Lettered positions on the plan:
A – immediately to the left (west) of the entrance gate, in the bottom left corner.
B – immediately to the right (east) of the entrance gate, in the bottom right corner, facing A.
C – on the left (west) side of the main path, between the gate and the crossroads.
D – on the right (east) side of the main path, between the gate and the crossroads, directly opposite C.
E – at the far left (western) end of the cross path.
F – at the far right (eastern) end of the cross path.
G – on the left (west) side of the main path, between the crossroads and the pond.
H – at the top right of the plan, immediately beside the pond on its right-hand (eastern) side.

15 Volunteer hut ____
16 Farm shop ____
17 Goat paddock ____
18 Tool store ____
19 Herb garden ____
20 Compost bays ____`;

// ───────────────────────── Section 3 ─────────────────────────

const script3 = `Dr Ellis: Come in, both of you. So, you're here to talk about your food waste project. Remind me how you settled on the topic. Was it the sustainability lecture last term?
Maya: Everyone assumes that, but no. It was actually Tom's idea.
Tom: Yes. I work in the kitchen of the campus canteen at weekends, and I couldn't believe how much went into the bins at the end of every shift. That's what made us want to measure it properly.
Dr Ellis: And I believe the university has now set itself a waste target?
Maya: It has, but that was announced after we'd already started.
Dr Ellis: Fine. Now, you told me your first survey didn't go well. Was it a poor response rate?
Maya: No, we had over two hundred replies, which was more than we'd hoped for.
Dr Ellis: So were the questions leading in some way?
Tom: I don't think so. We tried them out on our flatmates first. The trouble was that nearly everyone claimed they left hardly anything on their plates, and when we stood by the tray return and watched, that simply wasn't true. What people told us and what they really did were completely different.
Dr Ellis: That's very common with self-reported data. So what did you think of doing next?
Maya: We wondered about weighing the leftovers ourselves every day.
Dr Ellis: I wouldn't. The canteen already weighs its waste, so ask for their records rather than doing it yourselves. And you could interview the kitchen staff, but then you'd be collecting opinions all over again. My real advice is to stop trying to cover breakfast, lunch and dinner. Concentrate on lunch alone, and do it thoroughly.
Tom: That makes sense. Lunch is the busiest time anyway.
Dr Ellis: And what about the second questionnaire, the one on portion sizes?
Tom: That gave us a shock. We'd expected students to complain at the idea of getting less food. But almost two thirds said they would actually prefer smaller portions.
Maya: We didn't ask whether they'd expect to pay less, and of course we can't yet say whether smaller portions would reduce waste. That would need a trial.
Dr Ellis: Still, it's a useful finding. Now, I've read your draft report, so let's go through it. The introduction first.
Maya: Is the style too informal?
Dr Ellis: No, the style is fine throughout. The issue is that the introduction runs to nearly six hundred words. Cut it to about half that.
Maya: OK. And the literature review? I worried that was too long as well.
Dr Ellis: The length is acceptable. What concerns me is that most of the studies you cite were published before two thousand and ten. There's been a lot of work since then, so you need to bring in some more up-to-date sources.
Tom: We can do that. What about the methodology? We thought of moving the questionnaire out of that section and into an appendix.
Dr Ellis: It's already in the appendix, isn't it? Leave it there. My point about the methodology is different. Your description of how you sorted the waste into categories is hard to follow in words alone. Put in a diagram, a simple flow chart, and the reader will understand it at once.
Tom: Good idea.
Dr Ellis: Now, who is going to hear about your results?
Maya: We'd planned to present them to the catering committee, but it doesn't meet again until next term. So we've arranged to give a talk to the canteen manager instead. She's the person who can actually change things.
Dr Ellis: Excellent. A word of warning: don't fill your slides with tables of figures. Nobody can read them from the back of the room.
Tom: No, we thought we'd show the results mostly as graphs, with just one table at the very end.
Dr Ellis: Much better. And the written report. You'll remember the original deadline was the end of October.
Maya: Yes, we're a bit worried about that.
Dr Ellis: Well, because of the delay with your survey, I've agreed an extension for the whole group. I need it by the end of November, but no later.
Maya: That's a relief. Thank you.`;

const reportOptions = [
  "A. make it shorter",
  "B. add more recent sources",
  "C. include a diagram",
  "D. move part of it to an appendix",
  "E. rewrite it in a more formal style",
];

// ───────────────────────── Section 4 ─────────────────────────

const script4 = `Speaker: Good afternoon. In today's lecture I want to look at one of the most remarkable features of life in the sea: bioluminescence, the ability of living things to make their own light.

Speaker: Let's begin with a definition. Bioluminescence is light produced by a chemical reaction that takes place inside an organism. A substance called luciferin combines with oxygen, and energy is released in the form of light, with almost no heat. It's important not to confuse this with fluorescence. A fluorescent animal only glows when light from an outside source shines on it, whereas a bioluminescent one generates the light itself.

Speaker: So where do we find it? On land it's rare. Fireflies are the best-known example. In the ocean, though, it's everywhere. You might expect it to be most common on the deep sea floor, in total darkness, or perhaps near the surface. In fact, it's most widespread in what we call the twilight zone, between about two hundred and one thousand metres down, where only a faint trace of sunlight remains. Surveys suggest that roughly three quarters of the animals living there can produce light.

Speaker: What colour is this light? Overwhelmingly, it's blue. The reason is physical. Red light is absorbed within the first few metres of seawater, whereas blue light travels furthest. And since most deep-sea animals can only see blue, that's the colour that is worth producing. There are one or two exceptions, such as a type of dragonfish that makes red light, but they are rare.

Speaker: Now, why do animals go to the trouble of making light? There are several functions. The first is defence. You'll know that a squid in shallow water squirts dark ink when it's attacked. In the deep sea, dark ink would be useless, so certain shrimps instead release a glowing cloud of liquid, which confuses the predator while the shrimp escapes.

Speaker: A second defensive use is called counter-illumination. An animal swimming in dim water casts a shadow, which can be seen by hunters looking up from below. To avoid this, many fish have rows of light organs along their underside. These match the brightness of the water above, and the shadow disappears.

Speaker: Light can also be used for attack. The famous example is the anglerfish. The female has a long spine growing from her head, and at its tip there is a glowing lure. Small fish swim towards it, expecting a meal, and are swallowed.

Speaker: And finally, there's communication. Some species flash in particular patterns, and research indicates that the purpose is to help an individual find a mate in that enormous dark space.

Speaker: Where does the light actually come from? Many animals make the necessary chemicals themselves. But the anglerfish does not. Its light is produced by bacteria, which live inside the lure. The fish gives them food and shelter, and in return they provide the glow.

Speaker: Let me finish with some applications. In medicine, the genes responsible for producing light can be inserted into other cells, so that researchers can watch what those cells do. In cancer research, for instance, this lets scientists track the growth of tumours in the laboratory without any need for surgery. And in environmental science, light-producing bacteria are used to test water for pollution: the dimmer the glow, the more serious the problem.

Speaker: Next week we'll look at how these light organs evolved. Thank you.`;

// ───────────────────────── Paper ─────────────────────────

export const listening1: NonNullable<PracticeTest["listening"]> = {
  sections: [
    {
      n: 1,
      title: "Section 1: Leisure centre membership",
      context: "A phone call to a community leisure centre about becoming a member",
      script: script1,
      groups: [
        {
          id: "l1-s1-g1",
          type: "form-completion",
          instructions:
            "Questions 1–10. Complete the form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
          stimulus: `RIVERSIDE LEISURE CENTRE – MEMBERSHIP APPLICATION

Name: Daniel (1) ____
Address: 27 (2) ____ Road
Postcode: (3) ____
Contact number: (4) ____
Type of membership: (5) ____
Monthly fee: £ (6) ____
Start date: (7) ____
Main activity: (8) ____
Induction session: Thursday at (9) ____ pm
Bring: proof of address and a (10) ____`,
          questions: [
            gap(
              "l1-s1-q1",
              "form-completion",
              "Name: Daniel ____",
              ["Marlow"],
              2,
              true,
              'The caller spells his surname: "No, there\'s no E. It\'s M-A-R-L-O-W."',
              "listening.spelling",
            ),
            gap(
              "l1-s1-q2",
              "form-completion",
              "Address: 27 ____ Road",
              ["Fenwick"],
              2,
              true,
              'The caller spells the road name: "It\'s F-E-N-W-I-C-K. Fenwick Road."',
              "listening.spelling",
            ),
            gap(
              "l1-s1-q3",
              "form-completion",
              "Postcode: ____",
              ["BR4 7TQ", "BR47TQ"],
              2,
              true,
              'The postcode is given and repeated: "B-R-four, seven-T-Q."',
              "listening.spelling",
            ),
            gap(
              "l1-s1-q4",
              "form-completion",
              "Contact number: ____",
              ["0161 496 0273", "01614960273", "0161 4960273", "0161496 0273"],
              2,
              true,
              'The receptionist reads the number back wrongly ("oh-two-seven-five") and the caller corrects her: "No, it ends in seven-three. Oh-two-seven-three." The full number is 0161 496 0273.',
              "listening.numbers",
            ),
            gap(
              "l1-s1-q5",
              "form-completion",
              "Type of membership: ____",
              ["off-peak", "off peak", "offpeak"],
              2,
              true,
              'He first considers full membership, then changes his mind: "I\'d only ever come in during the day anyway. Put me down for off-peak, then."',
              "listening.distractors",
            ),
            gap(
              "l1-s1-q6",
              "form-completion",
              "Monthly fee: £ ____",
              ["32", "thirty-two", "thirty two", "£32"],
              2,
              true,
              '"Full membership is forty-five pounds a month, and off-peak is thirty-two." The £38 on the website is "for the package that includes the sauna".',
              "listening.numbers",
            ),
            gap(
              "l1-s1-q7",
              "form-completion",
              "Start date: ____",
              ["3 March", "March 3", "3rd March", "March 3rd", "Monday 3 March", "Monday 3rd March"],
              2,
              true,
              'The first of March is rejected because it is a Saturday: "Shall we make it Monday, the third of March?" – "Yes, the third of March is fine."',
              "listening.distractors",
            ),
            gap(
              "l1-s1-q8",
              "form-completion",
              "Main activity: ____",
              ["badminton"],
              2,
              true,
              'Tennis and swimming are distractors: "I used to play a lot of tennis... These days it\'s badminton... badminton is the main thing."',
              "listening.distractors",
            ),
            gap(
              "l1-s1-q9",
              "form-completion",
              "Induction session: Thursday at ____ pm",
              ["2.30", "2:30", "half past two", "2.30 pm", "2:30 pm", "2.30pm", "2:30pm", "two thirty"],
              2,
              true,
              'He cannot attend the 10.15 session because of the dentist: "I\'d better come to the afternoon one." – "Half past two it is."',
              "listening.numbers",
            ),
            gap(
              "l1-s1-q10",
              "form-completion",
              "Bring: proof of address and a ____",
              ["photograph", "photo", "passport photograph", "passport photo", "passport-sized photograph", "passport-sized photo"],
              2,
              true,
              '"We need proof of address... and a passport-sized photograph for your membership card." A towel and a padlock are not needed.',
              "listening.form-completion",
            ),
          ],
        },
      ],
    },
    {
      n: 2,
      title: "Section 2: Volunteering at a city farm",
      context: "A volunteer coordinator giving a welcome talk to new volunteers at a city farm",
      script: script2,
      groups: [
        {
          id: "l1-s2-g1",
          type: "multiple-choice",
          instructions: "Questions 11–14. Choose the correct letter, A, B or C.",
          questions: [
            pick(
              "l1-s2-q11",
              "multiple-choice",
              "Hollybrook City Farm was originally set up in order to",
              [
                "A. let city children have contact with animals.",
                "B. supply local people with inexpensive food.",
                "C. prevent a piece of land from being built on.",
              ],
              "C. prevent a piece of land from being built on.",
              'The first two reasons are what people "assume". "In fact... a group of local residents set it up simply to stop this piece of old railway land from being sold and turned into a car park."',
              "listening.multiple-choice",
            ),
            pick(
              "l1-s2-q12",
              "multiple-choice",
              "What does the speaker say about volunteers' working hours?",
              [
                "A. Volunteers must work at least four hours a week.",
                "B. Volunteers are expected to help at weekends.",
                "C. Volunteers can work a different shift every week.",
              ],
              "C. Volunteers can work a different shift every week.",
              'A minimum of four hours and weekend work are what "some organisations" require: "We don\'t do either... you\'re very welcome to choose a different shift each time."',
              "listening.distractors",
            ),
            pick(
              "l1-s2-q13",
              "multiple-choice",
              "Before working with animals, all new volunteers have to",
              [
                "A. complete a safety course on the internet.",
                "B. attend a demonstration of hand-washing.",
                "C. spend a day with an experienced volunteer.",
              ],
              "B. attend a demonstration of hand-washing.",
              '"There is one thing that every new volunteer has to do... go to the hand-washing demonstration." Working alongside an experienced volunteer is only recommended ("that\'s up to you") and the online course "is only for people who are going to drive the tractor".',
              "listening.multiple-choice",
            ),
            pick(
              "l1-s2-q14",
              "multiple-choice",
              "Volunteers are currently given a discount on",
              ["A. meals in the café.", "B. products in the farm shop.", "C. weekend workshops."],
              "B. products in the farm shop.",
              'Cheap café lunches "ended last year" and volunteers "pay the full fee" for workshops. "What you do get is twenty per cent off everything in the farm shop."',
              "listening.distractors",
            ),
          ],
        },
        {
          id: "l1-s2-g2",
          type: "map-labelling",
          instructions:
            "Questions 15–20. Label the plan below. Choose the correct letter, A–H, for each place. (The plan is described in words.)",
          sharedOptions: mapOptions,
          stimulus: mapStimulus,
          questions: [
            pick(
              "l1-s2-q15",
              "map-labelling",
              "Volunteer hut",
              mapOptions,
              "D",
              '"Walk up the main path from the gate, and before you get to the crossroads you\'ll see a wooden building on your right." The right-hand side of the main path between gate and crossroads is D.',
              "listening.maps",
            ),
            pick(
              "l1-s2-q16",
              "map-labelling",
              "Farm shop",
              mapOptions,
              "A",
              '"It\'s the building immediately on your left as you come through the gate." The café "faces it on the other side of the gate" (B).',
              "listening.maps",
            ),
            pick(
              "l1-s2-q17",
              "map-labelling",
              "Goat paddock",
              mapOptions,
              "G",
              '"Go straight over the crossroads and carry on towards the pond. The paddock is on the left of the main path, just before you reach the water."',
              "listening.maps",
            ),
            pick(
              "l1-s2-q18",
              "map-labelling",
              "Tool store",
              mapOptions,
              "F",
              '"At the crossroads, turn right and follow that path all the way to the end." Turning right when walking north takes you to the eastern end of the cross path.',
              "listening.maps",
            ),
            pick(
              "l1-s2-q19",
              "map-labelling",
              "Herb garden",
              mapOptions,
              "H",
              '"Go right up to the pond, and the herb garden is beside it, on the right-hand side as you walk up the path."',
              "listening.maps",
            ),
            pick(
              "l1-s2-q20",
              "map-labelling",
              "Compost bays",
              mapOptions,
              "E",
              '"Turn left at the crossroads and walk to the far end of that path." That is the western end of the cross path.',
              "listening.maps",
            ),
          ],
        },
      ],
    },
    {
      n: 3,
      title: "Section 3: Food waste research project",
      context: "Two students, Maya and Tom, discussing their research project on canteen food waste with their tutor, Dr Ellis",
      script: script3,
      groups: [
        {
          id: "l1-s3-g1",
          type: "multiple-choice",
          instructions: "Questions 21–24. Choose the correct letter, A, B or C.",
          questions: [
            pick(
              "l1-s3-q21",
              "multiple-choice",
              "Maya and Tom chose food waste as their topic because of",
              [
                "A. a lecture they attended last term.",
                "B. what Tom had seen in his part-time job.",
                "C. a target announced by the university.",
              ],
              "B. what Tom had seen in his part-time job.",
              'Tom: "I work in the kitchen of the campus canteen at weekends, and I couldn\'t believe how much went into the bins... That\'s what made us want to measure it properly." The lecture is denied and the target "was announced after we\'d already started".',
              "listening.multiple-choice",
            ),
            pick(
              "l1-s3-q22",
              "multiple-choice",
              "What was the problem with the students' first survey?",
              [
                "A. Too few people answered it.",
                "B. The wording of the questions influenced the answers.",
                "C. The answers did not match what people actually did.",
              ],
              "C. The answers did not match what people actually did.",
              'They "had over two hundred replies" and had tested the questions. "What people told us and what they really did were completely different."',
              "listening.distractors",
            ),
            pick(
              "l1-s3-q23",
              "multiple-choice",
              "What does Dr Ellis advise the students to do next?",
              [
                "A. weigh the canteen's waste themselves",
                "B. interview members of the kitchen staff",
                "C. limit their study to a single meal",
              ],
              "C. limit their study to a single meal",
              'He rejects weighing ("I wouldn\'t") and interviewing ("collecting opinions all over again"). "My real advice is to stop trying to cover breakfast, lunch and dinner. Concentrate on lunch alone."',
              "listening.distractors",
            ),
            pick(
              "l1-s3-q24",
              "multiple-choice",
              "What surprised the students about the second questionnaire?",
              [
                "A. Most students were in favour of smaller portions.",
                "B. Smaller portions did not lead to less waste.",
                "C. Students were willing to pay the same for less food.",
              ],
              "A. Most students were in favour of smaller portions.",
              '"That gave us a shock... almost two thirds said they would actually prefer smaller portions." Price was not asked about, and the effect on waste "would need a trial".',
              "listening.multiple-choice",
            ),
          ],
        },
        {
          id: "l1-s3-g2",
          type: "matching-features",
          instructions:
            "Questions 25–27. What change does Dr Ellis ask the students to make to each part of their draft report? Choose THREE answers from the box and write the correct letter, A–E, next to Questions 25–27.",
          sharedOptions: reportOptions,
          questions: [
            pick(
              "l1-s3-q25",
              "matching-features",
              "Introduction",
              reportOptions,
              "A. make it shorter",
              '"The style is fine throughout. The issue is that the introduction runs to nearly six hundred words. Cut it to about half that."',
              "listening.matching",
            ),
            pick(
              "l1-s3-q26",
              "matching-features",
              "Literature review",
              reportOptions,
              "B. add more recent sources",
              '"The length is acceptable... most of the studies you cite were published before two thousand and ten... you need to bring in some more up-to-date sources."',
              "listening.matching",
            ),
            pick(
              "l1-s3-q27",
              "matching-features",
              "Methodology",
              reportOptions,
              "C. include a diagram",
              'The questionnaire is "already in the appendix". "Your description of how you sorted the waste... is hard to follow in words alone. Put in a diagram, a simple flow chart."',
              "listening.matching",
            ),
          ],
        },
        {
          id: "l1-s3-g3",
          type: "sentence-completion",
          instructions: "Questions 28–30. Complete the sentences below. Write ONE WORD ONLY for each answer.",
          stimulus: `(28) The students are going to present their findings to the canteen ____.
(29) In their talk, most of the results will be displayed as ____.
(30) The written report has to be handed in by the end of ____.`,
          questions: [
            gap(
              "l1-s3-q28",
              "sentence-completion",
              "The students are going to present their findings to the canteen ____.",
              ["manager"],
              1,
              false,
              'The catering committee "doesn\'t meet again until next term. So we\'ve arranged to give a talk to the canteen manager instead."',
              "listening.sentence-completion",
            ),
            gap(
              "l1-s3-q29",
              "sentence-completion",
              "In their talk, most of the results will be displayed as ____.",
              ["graphs", "graph"],
              1,
              false,
              'Dr Ellis warns against "tables of figures". Tom: "we thought we\'d show the results mostly as graphs, with just one table at the very end."',
              "listening.distractors",
            ),
            gap(
              "l1-s3-q30",
              "sentence-completion",
              "The written report has to be handed in by the end of ____.",
              ["November"],
              1,
              false,
              '"The original deadline was the end of October... I\'ve agreed an extension... I need it by the end of November."',
              "listening.distractors",
            ),
          ],
        },
      ],
    },
    {
      n: 4,
      title: "Section 4: Bioluminescence in the ocean",
      context: "A university lecture in marine biology about animals that produce their own light",
      script: script4,
      groups: [
        {
          id: "l1-s4-g1",
          type: "note-completion",
          instructions: "Questions 31–40. Complete the notes below. Write ONE WORD ONLY for each answer.",
          stimulus: `BIOLUMINESCENCE IN THE OCEAN

Definition
• light produced by a (31) ____ reaction inside a living organism
• different from fluorescence, which needs an outside light source

Where it occurs
• rare on land
• most common in the (32) ____ zone (200–1,000 metres deep)

Colour
• usually (33) ____, because this colour travels furthest in seawater

Functions
• Defence: certain shrimps release a glowing (34) ____ of liquid to confuse predators
• Counter-illumination: light organs on the fish's (35) ____ make its shadow disappear
• Attack: the anglerfish attracts prey with a glowing (36) ____
• Communication: flashing patterns help an animal to find a (37) ____

Source of the light
• in the anglerfish, the light is made by (38) ____

Applications
• Medicine: used to track the growth of (39) ____
• Environmental science: used to test water for (40) ____`,
          questions: [
            gap(
              "l1-s4-q31",
              "note-completion",
              "light produced by a ____ reaction inside a living organism",
              ["chemical"],
              1,
              false,
              '"Bioluminescence is light produced by a chemical reaction that takes place inside an organism."',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q32",
              "note-completion",
              "most common in the ____ zone (200–1,000 metres deep)",
              ["twilight"],
              1,
              false,
              'The sea floor and the surface are distractors: "In fact, it\'s most widespread in what we call the twilight zone, between about two hundred and one thousand metres down."',
              "listening.distractors",
            ),
            gap(
              "l1-s4-q33",
              "note-completion",
              "usually ____, because this colour travels furthest in seawater",
              ["blue"],
              1,
              false,
              '"Overwhelmingly, it\'s blue... Red light is absorbed within the first few metres of seawater, whereas blue light travels furthest."',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q34",
              "note-completion",
              "Defence: certain shrimps release a glowing ____ of liquid to confuse predators",
              ["cloud"],
              1,
              false,
              '"Certain shrimps instead release a glowing cloud of liquid, which confuses the predator." (Dark ink is what a shallow-water squid uses.)',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q35",
              "note-completion",
              "Counter-illumination: light organs on the fish's ____ make its shadow disappear",
              ["underside"],
              1,
              false,
              '"Many fish have rows of light organs along their underside. These match the brightness of the water above, and the shadow disappears."',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q36",
              "note-completion",
              "Attack: the anglerfish attracts prey with a glowing ____",
              ["lure"],
              1,
              false,
              '"The female has a long spine growing from her head, and at its tip there is a glowing lure."',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q37",
              "note-completion",
              "Communication: flashing patterns help an animal to find a ____",
              ["mate"],
              1,
              false,
              '"The purpose is to help an individual find a mate in that enormous dark space."',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q38",
              "note-completion",
              "in the anglerfish, the light is made by ____",
              ["bacteria"],
              1,
              false,
              '"But the anglerfish does not [make the chemicals itself]. Its light is produced by bacteria, which live inside the lure."',
              "listening.note-completion",
            ),
            gap(
              "l1-s4-q39",
              "note-completion",
              "Medicine: used to track the growth of ____",
              ["tumours", "tumors"],
              1,
              false,
              '"In cancer research, for instance, this lets scientists track the growth of tumours in the laboratory."',
              "listening.spelling",
            ),
            gap(
              "l1-s4-q40",
              "note-completion",
              "Environmental science: used to test water for ____",
              ["pollution"],
              1,
              false,
              '"Light-producing bacteria are used to test water for pollution: the dimmer the glow, the more serious the problem."',
              "listening.note-completion",
            ),
          ],
        },
      ],
    },
  ],
};
