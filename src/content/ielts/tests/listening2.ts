import type { ObjectiveQuestion, PracticeTest, QuestionType } from "../../types";

/**
 * ELEVATE original IELTS-style Listening paper 2.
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

const script1 = `Agent: Good afternoon, Swift Move Removals, Greg speaking.
Caller: Hello. I'm moving house next month, and I'd like to get a price and, if it's reasonable, make a booking.
Agent: Certainly. I'll fill in a booking form as we talk. Can I take your name, please?
Caller: Yes, it's Hannah Kessler.
Agent: Is that K-E-S-T-L-E-R?
Caller: No, there's no T in it. It's K-E-S-S-L-E-R.
Agent: Thank you. And where are you moving from?
Caller: Sixty-two Thornby Lane. That's T-H-O-R-N-B-Y.
Agent: Sixty-two Thornby Lane. Is that a house or a flat?
Caller: It's a flat. It's on the second floor. No, sorry, the third. I always forget that the ground floor doesn't count. And I'm afraid there's no lift.
Agent: Third floor, no lift. That's fine, but I'll make a note so that we send enough people. And what's the new address?
Caller: Five Mill Street, in Ashcombe.
Agent: Ashcombe. How is that spelt?
Caller: A-S-H-C-O-M-B-E.
Agent: Oh yes, I know it. That must be about twenty-five miles from you.
Caller: It's less than that if you take the new bypass. I checked, and it's eighteen miles.
Agent: Sorry, did you say eighty?
Caller: No, eighteen. One eight.
Agent: Ah, good. That keeps the price down. And when would you like to move?
Caller: Ideally on Saturday, the twenty-first of June.
Agent: Let me check. I'm sorry, our Saturdays in June are all taken. I could do Tuesday the twenty-fourth or Thursday the twenty-sixth.
Caller: Thursday's no good. I've got a meeting at work that I can't miss. I'll take the Tuesday, so that's the twenty-fourth of June.
Agent: The twenty-fourth of June. Now, timing.
Caller: Could the van come at about nine o'clock?
Agent: Our crews like to start early to avoid the traffic. They leave the depot at half past seven, so they would be with you at a quarter past eight. Is that all right?
Caller: A quarter past eight. Yes, I suppose I can be ready by then.
Agent: Good. Is there anything that needs special care? Antiques, or anything very heavy?
Caller: There's a big wardrobe, but it comes apart, so that shouldn't be a problem. The thing I'm really worried about is my piano.
Agent: Is it an upright or a grand?
Caller: Just an upright.
Agent: We can manage that, but with three flights of stairs there is an extra charge. I'll put it down under special care. Now, do you need any packing materials?
Caller: Yes, please. Boxes. I thought about twenty would do.
Agent: For a two-bedroom flat we normally recommend forty.
Caller: Forty! Well, I've already got ten from my sister, so if you could send thirty, that should be enough.
Agent: Thirty boxes. We'll deliver those a week before the move. Right, the price. The basic charge for that distance is four hundred and twenty pounds. The piano adds another forty-five. Insurance is included at no extra cost, so the total comes to four hundred and sixty-five pounds.
Caller: Four hundred and sixty-five. That's rather less than I'd feared, actually.
Agent: Would you like to go ahead, then?
Caller: Yes, please.
Agent: Lovely. I'll email you a confirmation this afternoon. We ask for a deposit of fifty pounds within a week, and the rest is due on the day.
Caller: That's fine. One more thing: will the crew take the wardrobe apart, or should I do it myself?
Agent: They'll do that for you, and put it back together at the other end. There's no charge for it.
Caller: Excellent. Thank you very much, Greg.
Agent: You're welcome, Hannah. Goodbye.`;

// ───────────────────────── Section 2 ─────────────────────────

const script2 = `Speaker: Hello, and welcome to Out and About on Westbury Community Radio. Today's programme is all about the Westbury Arts Festival, which begins a week on Friday.

Speaker: Regular visitors will know that the festival used to be squeezed into a single weekend. It was extended to a full week last year, and that's staying the same. The big change this time is where it's happening. The Market Square is being repaved, so the whole festival is moving to Castle Park, on the other side of the river. And before anyone asks, no, it isn't all free. The daytime events are, as always, but you'll still need tickets for the evening concerts.

Speaker: So, about those tickets. You can buy them at the gate on the night, but you'll pay the full price of twelve pounds. Online they're ten pounds, although a booking fee of one pound fifty is added when you pay. The best deal is at the tourist office in Bridge Street, where they're ten pounds with nothing added.

Speaker: Now, getting there. The railway station is a good thirty minutes' walk from the park, and the last train leaves before the concerts end, so I wouldn't rely on that. Cycling sounds sensible, but last year the bike racks were full by ten in the morning, and there are even fewer at the park. My advice is to use the park-and-ride bus from the retail park. It runs every ten minutes until midnight.

Speaker: And what about the weather? Last year, when it poured, the outdoor shows were moved to the Town Hall, which, frankly, was chaos. This year nothing will be cancelled, and nobody will be sent across town. A marquee, a really huge tent, has been put up beside the lake, and performances will simply transfer into it.

Speaker: Let me pick out a few highlights. First, the pottery workshop on Monday. All the clay and tools are supplied, so just turn up in old clothes, but only if you've reserved a place. There are just twelve spaces, and you have to book through the festival website by Wednesday at the latest.

Speaker: The street theatre parade is always a favourite. Now, the printed programme says Saturday afternoon. Ignore that. Because of a road closure, the parade will now take place on the Sunday, at the same time of two o'clock.

Speaker: Then there's the lantern walk around the lake on Tuesday. It sets off at nine in the evening, so it's rather late for the very little ones. And please note that lanterns aren't handed out. You'll need to bring one with you, or at least a torch.

Speaker: If you do have small children, head for the storytelling tent. The sessions, at eleven each morning, are designed for the under-fives, with songs and puppets, and they last only twenty minutes.

Speaker: The food market has been part of the festival for years. We had hoped that a well-known television chef would open it, but she's had to pull out. No matter. It drew bigger crowds than anything else last year, so get there early.

Speaker: And finally, the silent disco on Friday night. Everyone dances wearing headphones, which are provided. It's something the festival has never tried before, so we're all curious to see how it goes. It ends at eleven sharp, exactly as stated in the programme, out of respect for the neighbours.

Speaker: That's all from me for now. After the news, we'll be talking to one of the festival's organisers.`;

const eventOptions = [
  "A. It is suitable for very young children.",
  "B. It must be booked in advance.",
  "C. It has been moved to a different day.",
  "D. It is being held for the first time.",
  "E. It attracted the most people last year.",
  "F. It will be opened by a celebrity.",
  "G. It finishes later than advertised.",
  "H. People must bring their own equipment.",
];

// ───────────────────────── Section 3 ─────────────────────────

const script3 = `Lena: Hi, Omar. Shall we get this presentation planned? I still can't quite remember how we ended up with vertical farming. Was it on Dr Hughes's list of suggested topics?
Omar: No, it wasn't on her list at all, actually. I suggested it because we've had whole lectures on rooftop gardens and allotments, but hardly a mention of this. It seemed like a gap.
Lena: I thought perhaps you'd been round one of these farms.
Omar: I wish I had. I've only seen videos.
Lena: Well, anyway, let's think about content. The advantages first. The companies always advertise the water saving, don't they? Ninety-five per cent less than a field.
Omar: They do, and it's impressive. But for a module about cities, I'd say the most important thing is that the food is produced a few miles from the people who eat it, instead of being brought in by lorry from hundreds of miles away.
Lena: Mm, you're right, that is the main benefit, being so near the customers. And the fact that no pesticides are needed is a nice extra, but I wouldn't put it first.
Omar: Agreed. Then the problems. Energy must be the big one.
Lena: Definitely. From what I've read, the electricity bill for the lighting is the main thing preventing these businesses from making a profit. Nothing else comes close.
Omar: But isn't the cost dropping fast as the lights improve?
Lena: It dropped a lot ten years ago, but it's levelled off now.
Omar: And do you think the critics exaggerate the figures?
Lena: No, most of the numbers come from the companies' own reports.
Omar: OK. Something that surprised me was the crops. I knew that plants grow fast indoors, that's the whole idea. What I hadn't realised is that it's nearly all lettuce and herbs. There's so little variety.
Lena: That struck me too. I'd imagined tomatoes, wheat, everything. As for flavour, apparently people can't tell the difference in tests, so there's no story there.
Omar: Now, the case study. Dr Hughes said we need one.
Lena: I thought we could compare two farms, say one in Japan and one in the Netherlands.
Omar: In a ten-minute talk? That's a lot. What about just telling the story of GreenStack, the company that went bankrupt two years ago? One business, and why it collapsed. I think the audience would remember that.
Lena: Fine, let's go with that. I did think of interviewing the man who sells salad at the Saturday market, but it turns out he uses ordinary greenhouses.
Omar: Right. Shall we divide up the jobs? What about the slides?
Lena: I'm hopeless at design. You've seen my posters.
Omar: I'll do the slides, then. I quite enjoy it.
Lena: Thanks. In return, I'll write the introduction. I've already got an idea for the opening.
Omar: Great. Then there are the energy statistics. That's a big job.
Lena: Too big for one person. Why don't we split it? I'll go through the journal articles and you look at the industry reports, and we'll put the figures together at the weekend.
Omar: OK, we'll share that one. And the handout? I could do that.
Lena: You've got the slides, which will take hours. Leave the handout to me. It's only one page.
Omar: If you're sure. Last thing: we need to ask Dr Hughes whether we can practise in the seminar room before the day.
Lena: I could email her tonight.
Omar: Don't bother. I've got her seminar on Thursday, so I'll speak to her then.
Lena: Perfect. So shall we meet again on Sunday afternoon to see how far we've got?
Omar: Sunday's fine. The library, at two?
Lena: See you there.`;

const whoOptions = ["A. Lena", "B. Omar", "C. both Lena and Omar"];

// ───────────────────────── Section 4 ─────────────────────────

const script4 = `Speaker: Good morning. Today we're going to trace the history of something we all take for granted: knowing what time it is.

Speaker: The earliest devices relied on the sun. A sundial is simple and cheap, and the Egyptians were using them more than three thousand years ago. Its weaknesses are obvious, though. It tells you nothing at night, and it's no better in cloudy weather.

Speaker: The alternative was the water clock, in which water dripped steadily from one container into another, and the level showed the hour. These worked indoors and after dark, and in ancient Athens they were used in the law courts to limit the length of speeches. But the rate at which the water flowed altered with temperature. On a cold day it ran more slowly, and in a hard winter it might freeze altogether.

Speaker: The real breakthrough was the mechanical clock, driven by a falling weight. You might assume that these first appeared in royal palaces, or in town squares. In fact, the earliest ones we know of were built in monasteries in Europe, towards the end of the thirteenth century, because the monks had to pray at fixed hours of the day and night. Interestingly, these machines didn't have a face. They simply rang a bell. Indeed, the word clock comes from an old word meaning bell.

Speaker: They weren't accurate. An early mechanical clock might gain or lose a quarter of an hour a day. That changed in sixteen fifty-six, when the Dutch scientist Christiaan Huygens built the first pendulum clock. Because a pendulum swings at a constant rate, the error fell to roughly fifteen seconds a day. For the first time, it was worth adding a minute hand.

Speaker: Pendulums are no use on a rolling ship, however, and sailors had an urgent problem. Latitude, your position north or south, could be found quite easily from the height of the sun. But to work out longitude, your position east or west, you had to know the exact time at your home port, and no clock could keep that time at sea. The solution came not from an astronomer but from John Harrison, an Englishman who had trained as a carpenter. He spent some forty years perfecting a clock that would stay accurate on a long voyage.

Speaker: On land, meanwhile, every town still kept its own local time, set by the sun, so clocks in the west of a country ran several minutes behind those in the east. Nobody minded until the nineteenth century. What made a single standard time necessary was the spread of the railways. You can't publish a timetable if every station keeps a different time. The electric telegraph helped, by allowing time signals to be sent instantly along the line, but it was the trains that created the need. Then, in eighteen eighty-four, an international conference held in Washington chose the line passing through Greenwich, in London, as the prime meridian, the starting point from which the world's time is counted.

Speaker: The twentieth century brought the quartz clock, in the nineteen twenties, which uses a vibrating crystal, and later the atomic clock, which counts the vibrations of atoms. The best atomic clocks would lose less than a second in millions of years. Does that degree of precision matter? It does. Satellite navigation, the system in your phone that shows where you are, depends on it entirely. Without atomic clocks, it couldn't function.

Speaker: So, from shadows on a stone to vibrating atoms, each step has been driven by a practical need. Next time, we'll look at how these changes affected the way people worked.`;

// ───────────────────────── Paper ─────────────────────────

export const listening2: NonNullable<PracticeTest["listening"]> = {
  sections: [
    {
      n: 1,
      title: "Section 1: Booking a house move",
      context: "A phone call to a removal company to get a price and book a house move",
      script: script1,
      groups: [
        {
          id: "l2-s1-g1",
          type: "form-completion",
          instructions:
            "Questions 1–10. Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",
          stimulus: `SWIFT MOVE REMOVALS – BOOKING FORM

Customer name: Hannah (1) ____
Moving from: 62 (2) ____ Lane
Type of property: flat on the (3) ____ floor (no lift)
Moving to: 5 Mill Street, (4) ____
Distance: (5) ____ miles
Date of move: (6) ____
Van arrives at: (7) ____ am
Item needing special care: (8) ____
Number of boxes to deliver: (9) ____
Total cost: £ (10) ____`,
          questions: [
            gap(
              "l2-s1-q1",
              "form-completion",
              "Customer name: Hannah ____",
              ["Kessler"],
              1,
              true,
              'The agent guesses wrongly and the caller corrects him: "No, there\'s no T in it. It\'s K-E-S-S-L-E-R."',
              "listening.spelling",
            ),
            gap(
              "l2-s1-q2",
              "form-completion",
              "Moving from: 62 ____ Lane",
              ["Thornby"],
              1,
              true,
              '"Sixty-two Thornby Lane. That\'s T-H-O-R-N-B-Y."',
              "listening.spelling",
            ),
            gap(
              "l2-s1-q3",
              "form-completion",
              "Type of property: flat on the ____ floor (no lift)",
              ["third", "3rd", "3"],
              1,
              true,
              'A self-correction: "It\'s on the second floor. No, sorry, the third." The agent confirms: "Third floor, no lift."',
              "listening.distractors",
            ),
            gap(
              "l2-s1-q4",
              "form-completion",
              "Moving to: 5 Mill Street, ____",
              ["Ashcombe"],
              1,
              true,
              '"Five Mill Street, in Ashcombe... A-S-H-C-O-M-B-E."',
              "listening.spelling",
            ),
            gap(
              "l2-s1-q5",
              "form-completion",
              "Distance: ____ miles",
              ["18", "eighteen"],
              1,
              true,
              'The agent guesses twenty-five and then mishears "eighty": "No, eighteen. One eight."',
              "listening.numbers",
            ),
            gap(
              "l2-s1-q6",
              "form-completion",
              "Date of move: ____",
              ["24 June", "June 24", "24th June", "June 24th"],
              1,
              true,
              'Saturday 21 June is fully booked and Thursday 26th is impossible: "I\'ll take the Tuesday, so that\'s the twenty-fourth of June."',
              "listening.distractors",
            ),
            gap(
              "l2-s1-q7",
              "form-completion",
              "Van arrives at: ____ am",
              ["8.15", "8:15", "quarter past eight", "a quarter past eight", "8.15 am", "8:15 am", "8.15am", "8:15am"],
              1,
              true,
              'She asks for nine o\'clock; the crew leaves the depot at half past seven, "so they would be with you at a quarter past eight".',
              "listening.numbers",
            ),
            gap(
              "l2-s1-q8",
              "form-completion",
              "Item needing special care: ____",
              ["piano"],
              1,
              true,
              'The wardrobe "comes apart, so that shouldn\'t be a problem. The thing I\'m really worried about is my piano." – "I\'ll put it down under special care."',
              "listening.distractors",
            ),
            gap(
              "l2-s1-q9",
              "form-completion",
              "Number of boxes to deliver: ____",
              ["30", "thirty"],
              1,
              true,
              'Twenty is her first idea and forty is the recommendation, but "I\'ve already got ten from my sister, so if you could send thirty" – "Thirty boxes."',
              "listening.numbers",
            ),
            gap(
              "l2-s1-q10",
              "form-completion",
              "Total cost: £ ____",
              ["465", "£465", "four hundred and sixty-five"],
              1,
              true,
              '"The basic charge... is four hundred and twenty pounds. The piano adds another forty-five... so the total comes to four hundred and sixty-five pounds."',
              "listening.numbers",
            ),
          ],
        },
      ],
    },
    {
      n: 2,
      title: "Section 2: Westbury Arts Festival",
      context: "A local radio presenter giving information about a town's annual arts festival",
      script: script2,
      groups: [
        {
          id: "l2-s2-g1",
          type: "multiple-choice",
          instructions: "Questions 11–14. Choose the correct letter, A, B or C.",
          questions: [
            pick(
              "l2-s2-q11",
              "multiple-choice",
              "What is different about the festival this year?",
              ["A. It lasts longer than before.", "B. It is in a new location.", "C. All the events are free."],
              "B. It is in a new location.",
              'The week-long format began last year ("that\'s staying the same"). "The big change this time is where it\'s happening... the whole festival is moving to Castle Park." Evening concerts still need tickets.',
              "listening.distractors",
            ),
            pick(
              "l2-s2-q12",
              "multiple-choice",
              "The cheapest way to buy a ticket for an evening concert is",
              ["A. on the festival website.", "B. at the tourist office.", "C. at the gate."],
              "B. at the tourist office.",
              'Gate: twelve pounds. Online: ten pounds plus "a booking fee of one pound fifty". "The best deal is at the tourist office in Bridge Street, where they\'re ten pounds with nothing added."',
              "listening.numbers",
            ),
            pick(
              "l2-s2-q13",
              "multiple-choice",
              "The speaker recommends that visitors travel to the festival by",
              ["A. park-and-ride bus.", "B. bicycle.", "C. train."],
              "A. park-and-ride bus.",
              'The train: "I wouldn\'t rely on that." Cycling: the racks fill up. "My advice is to use the park-and-ride bus from the retail park."',
              "listening.multiple-choice",
            ),
            pick(
              "l2-s2-q14",
              "multiple-choice",
              "If it rains this year, outdoor performances will",
              ["A. be cancelled.", "B. take place in the Town Hall.", "C. be held in a large tent."],
              "C. be held in a large tent.",
              'The Town Hall was last year\'s arrangement. "This year nothing will be cancelled... A marquee, a really huge tent, has been put up beside the lake, and performances will simply transfer into it."',
              "listening.distractors",
            ),
          ],
        },
        {
          id: "l2-s2-g2",
          type: "matching-features",
          instructions:
            "Questions 15–20. What does the speaker say about each of the following festival events? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 15–20.",
          sharedOptions: eventOptions,
          questions: [
            pick(
              "l2-s2-q15",
              "matching-features",
              "Pottery workshop",
              eventOptions,
              "B. It must be booked in advance.",
              '"...only if you\'ve reserved a place. There are just twelve spaces, and you have to book through the festival website by Wednesday." (Clay and tools are supplied, so H is wrong.)',
              "listening.matching",
            ),
            pick(
              "l2-s2-q16",
              "matching-features",
              "Street theatre parade",
              eventOptions,
              "C. It has been moved to a different day.",
              '"The printed programme says Saturday afternoon. Ignore that... the parade will now take place on the Sunday."',
              "listening.matching",
            ),
            pick(
              "l2-s2-q17",
              "matching-features",
              "Lantern walk",
              eventOptions,
              "H. People must bring their own equipment.",
              '"Lanterns aren\'t handed out. You\'ll need to bring one with you, or at least a torch." (It is "rather late for the very little ones", so A is wrong.)',
              "listening.matching",
            ),
            pick(
              "l2-s2-q18",
              "matching-features",
              "Storytelling tent",
              eventOptions,
              "A. It is suitable for very young children.",
              '"If you do have small children, head for the storytelling tent. The sessions... are designed for the under-fives."',
              "listening.matching",
            ),
            pick(
              "l2-s2-q19",
              "matching-features",
              "Food market",
              eventOptions,
              "E. It attracted the most people last year.",
              '"It drew bigger crowds than anything else last year." (It has run "for years", and the television chef has "had to pull out", so D and F are wrong.)',
              "listening.matching",
            ),
            pick(
              "l2-s2-q20",
              "matching-features",
              "Silent disco",
              eventOptions,
              "D. It is being held for the first time.",
              '"It\'s something the festival has never tried before." (Headphones "are provided" and it ends "at eleven sharp, exactly as stated in the programme", so H and G are wrong.)',
              "listening.matching",
            ),
          ],
        },
      ],
    },
    {
      n: 3,
      title: "Section 3: Presentation on vertical farming",
      context: "Two students, Lena and Omar, planning a joint presentation for an urban agriculture module",
      script: script3,
      groups: [
        {
          id: "l2-s3-g1",
          type: "multiple-choice",
          instructions: "Questions 21–25. Choose the correct letter, A, B or C.",
          questions: [
            pick(
              "l2-s3-q21",
              "multiple-choice",
              "Why did Omar suggest vertical farming as the topic?",
              [
                "A. It was on a list provided by the tutor.",
                "B. It had received little attention on the course.",
                "C. He had been to see a vertical farm.",
              ],
              "B. It had received little attention on the course.",
              '"It wasn\'t on her list at all... we\'ve had whole lectures on rooftop gardens and allotments, but hardly a mention of this. It seemed like a gap." He has "only seen videos".',
              "listening.multiple-choice",
            ),
            pick(
              "l2-s3-q22",
              "multiple-choice",
              "The students agree that the most important advantage of vertical farms is that",
              [
                "A. they use far less water.",
                "B. they do not require pesticides.",
                "C. they grow food close to consumers.",
              ],
              "C. they grow food close to consumers.",
              'Omar: "the most important thing is that the food is produced a few miles from the people who eat it." Lena: "you\'re right, that is the main benefit, being so near the customers."',
              "listening.distractors",
            ),
            pick(
              "l2-s3-q23",
              "multiple-choice",
              "What does Lena say about the cost of energy for vertical farms?",
              [
                "A. It is falling rapidly.",
                "B. It is the main obstacle to making a profit.",
                "C. It has been exaggerated by critics.",
              ],
              "B. It is the main obstacle to making a profit.",
              '"The electricity bill for the lighting is the main thing preventing these businesses from making a profit." The cost has "levelled off", and the figures "come from the companies\' own reports".',
              "listening.multiple-choice",
            ),
            pick(
              "l2-s3-q24",
              "multiple-choice",
              "Both students were surprised by",
              [
                "A. how limited the range of crops is.",
                "B. how quickly the crops grow.",
                "C. how different the crops taste.",
              ],
              "A. how limited the range of crops is.",
              'Omar: "What I hadn\'t realised is that it\'s nearly all lettuce and herbs. There\'s so little variety." Lena: "That struck me too." Fast growth was already known, and people "can\'t tell the difference" in flavour.',
              "listening.distractors",
            ),
            pick(
              "l2-s3-q25",
              "multiple-choice",
              "For their case study, the students decide to",
              [
                "A. compare farms in two different countries.",
                "B. describe a single company that failed.",
                "C. interview a local grower.",
              ],
              "B. describe a single company that failed.",
              'Omar: "What about just telling the story of GreenStack, the company that went bankrupt two years ago? One business, and why it collapsed." Lena: "Fine, let\'s go with that."',
              "listening.multiple-choice",
            ),
          ],
        },
        {
          id: "l2-s3-g2",
          type: "matching-features",
          instructions:
            "Questions 26–30. Who will do each of the following tasks? Choose the correct letter, A, B or C. You may use any letter more than once.",
          sharedOptions: whoOptions,
          questions: [
            pick(
              "l2-s3-q26",
              "matching-features",
              "design the slides",
              whoOptions,
              "B. Omar",
              'Lena: "I\'m hopeless at design." Omar: "I\'ll do the slides, then."',
              "listening.matching",
            ),
            pick(
              "l2-s3-q27",
              "matching-features",
              "write the introduction",
              whoOptions,
              "A. Lena",
              'Lena: "In return, I\'ll write the introduction."',
              "listening.matching",
            ),
            pick(
              "l2-s3-q28",
              "matching-features",
              "find statistics on energy use",
              whoOptions,
              "C. both Lena and Omar",
              'Lena: "Why don\'t we split it? I\'ll go through the journal articles and you look at the industry reports." Omar: "OK, we\'ll share that one."',
              "listening.matching",
            ),
            pick(
              "l2-s3-q29",
              "matching-features",
              "prepare the handout",
              whoOptions,
              "A. Lena",
              'Omar offers ("I could do that"), but Lena says: "You\'ve got the slides... Leave the handout to me."',
              "listening.distractors",
            ),
            pick(
              "l2-s3-q30",
              "matching-features",
              "ask the tutor about a room for practising",
              whoOptions,
              "B. Omar",
              'Lena offers to email, but Omar says: "Don\'t bother. I\'ve got her seminar on Thursday, so I\'ll speak to her then."',
              "listening.distractors",
            ),
          ],
        },
      ],
    },
    {
      n: 4,
      title: "Section 4: A history of timekeeping",
      context: "A university lecture on the history of clocks and the measurement of time",
      script: script4,
      groups: [
        {
          id: "l2-s4-g1",
          type: "note-completion",
          instructions:
            "Questions 31–40. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
          stimulus: `A HISTORY OF TIMEKEEPING

Early methods
• Sundials: no use at night or in (31) ____ weather
• Water clocks: the flow of the water changed with (32) ____

Mechanical clocks
• first built in European (33) ____ in the late thirteenth century
• had no (34) ____; they rang a bell instead
• Pendulum clock (1656): error reduced to about (35) ____ seconds a day

Time at sea
• sailors needed the exact time in order to calculate (36) ____
• the problem was solved by John Harrison, who had trained as a (37) ____

Standard time
• became necessary because of the spread of the (38) ____
• 1884: Greenwich chosen as the prime (39) ____

Modern clocks
• quartz clocks (1920s), then atomic clocks
• atomic clocks are essential for (40) ____ navigation`,
          questions: [
            gap(
              "l2-s4-q31",
              "note-completion",
              "Sundials: no use at night or in ____ weather",
              ["cloudy"],
              1,
              true,
              '"It tells you nothing at night, and it\'s no better in cloudy weather."',
              "listening.note-completion",
            ),
            gap(
              "l2-s4-q32",
              "note-completion",
              "Water clocks: the flow of the water changed with ____",
              ["temperature"],
              1,
              true,
              '"The rate at which the water flowed altered with temperature. On a cold day it ran more slowly."',
              "listening.note-completion",
            ),
            gap(
              "l2-s4-q33",
              "note-completion",
              "first built in European ____ in the late thirteenth century",
              ["monasteries"],
              1,
              true,
              'Palaces and town squares are distractors: "In fact, the earliest ones we know of were built in monasteries in Europe, towards the end of the thirteenth century."',
              "listening.distractors",
            ),
            gap(
              "l2-s4-q34",
              "note-completion",
              "had no ____; they rang a bell instead",
              ["face"],
              1,
              true,
              '"Interestingly, these machines didn\'t have a face. They simply rang a bell."',
              "listening.note-completion",
            ),
            gap(
              "l2-s4-q35",
              "note-completion",
              "Pendulum clock (1656): error reduced to about ____ seconds a day",
              ["15", "fifteen"],
              1,
              true,
              'Earlier clocks could be wrong by "a quarter of an hour a day"; with the pendulum "the error fell to roughly fifteen seconds a day".',
              "listening.numbers",
            ),
            gap(
              "l2-s4-q36",
              "note-completion",
              "sailors needed the exact time in order to calculate ____",
              ["longitude"],
              1,
              true,
              'Latitude "could be found quite easily from the height of the sun. But to work out longitude... you had to know the exact time at your home port."',
              "listening.distractors",
            ),
            gap(
              "l2-s4-q37",
              "note-completion",
              "the problem was solved by John Harrison, who had trained as a ____",
              ["carpenter"],
              1,
              true,
              '"The solution came not from an astronomer but from John Harrison, an Englishman who had trained as a carpenter."',
              "listening.distractors",
            ),
            gap(
              "l2-s4-q38",
              "note-completion",
              "became necessary because of the spread of the ____",
              ["railways", "railway", "trains"],
              1,
              true,
              '"What made a single standard time necessary was the spread of the railways." The telegraph only "helped": "it was the trains that created the need."',
              "listening.distractors",
            ),
            gap(
              "l2-s4-q39",
              "note-completion",
              "1884: Greenwich chosen as the prime ____",
              ["meridian"],
              1,
              true,
              '"An international conference held in Washington chose the line passing through Greenwich, in London, as the prime meridian."',
              "listening.spelling",
            ),
            gap(
              "l2-s4-q40",
              "note-completion",
              "atomic clocks are essential for ____ navigation",
              ["satellite"],
              1,
              true,
              '"Satellite navigation, the system in your phone that shows where you are, depends on it entirely. Without atomic clocks, it couldn\'t function."',
              "listening.note-completion",
            ),
          ],
        },
      ],
    },
  ],
};
