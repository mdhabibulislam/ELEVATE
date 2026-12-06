import type { PracticeTest } from "../../types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const YNNG = ["YES", "NO", "NOT GIVEN"];

const P2_PARAGRAPHS = ["A", "B", "C", "D", "E", "F", "G"];

const P2_ENDINGS = [
  "A. copy the sound qualities of different vowels.",
  "B. now perform chiefly for an audience of outsiders.",
  "C. keep only the pitch pattern of the spoken words.",
  "D. processed whistled sounds with both halves of the brain to a similar extent.",
  "E. are unable to understand whistling from other regions.",
  "F. prefer to put their fingers in their mouths when whistling in the forest.",
  "G. learned the skill through lessons at school.",
];

const P3_THEORIES = [
  "A. the oasis theory",
  "B. the population pressure theory",
  "C. the feasting theory",
  "D. the ritual-first theory",
];

export const reading2: NonNullable<PracticeTest["reading"]> = {
  passages: [
    // ───────────────────────── Passage 1 ─────────────────────────
    {
      n: 1,
      title: "Catching the Wind",
      text: `In the desert cities of the Iranian plateau, where summer temperatures regularly exceed forty degrees Celsius, the skyline is broken by tall, rectangular towers rising from the roofs of older houses. These are windcatchers, known in Persian as badgirs, and for many centuries they kept buildings habitable without consuming any fuel. Nobody knows precisely when the first one was built. Structures of a similar kind are shown in ancient Egyptian paintings, and both regions have been proposed as the birthplace of the idea, but the surviving evidence is too thin to settle the matter. The best-preserved examples stand in the city of Yazd, where several hundred survive and the tallest rises more than thirty metres above the garden it serves.

A windcatcher works in two distinct ways, depending on the weather. When a breeze is blowing, openings near the top of the tower face into it and catch the moving air, which is cooler and cleaner at that height than the dusty air at street level. Inside, the tower is divided by vertical partitions made of mud brick, and these direct the air down a shaft into the main living room below. As fresh air enters, the warm, stale air already in the house is pushed out, either through windows or up the opposite side of the tower, where the wind passing over the top creates a region of low pressure.

On still days the tower operates more like a chimney. The sun heats its upper walls, the air inside them warms and rises, and it escapes through the openings. This upward movement draws air out of the rooms beneath, and replacement air is pulled into the house from the shaded courtyard or, in the most sophisticated buildings, from below ground.

It is this underground connection that produced the most impressive results. Many towns on the plateau were supplied with water by qanats, gently sloping tunnels that carried groundwater from the foot of the mountains, sometimes over tens of kilometres. Where a qanat passed beneath a house, builders linked the basement to the tunnel with a vertical shaft. Air drawn through the shaft passed over the cold running water and lost much of its heat through evaporation before entering the basement, a room where families typically spent the hottest hours of the afternoon. The same principle was applied to cisterns, the domed reservoirs in which drinking water was stored, and to ice houses, where ice collected in winter could be kept through the summer.

The design of the towers varied considerably from one region to another. In Yazd, where the wind is unreliable and may come from any quarter, towers were tall and commonly had four or even eight sides so that they could catch a breeze from any direction. In the town of Meybod, by contrast, a strong and dusty wind blows from the desert, and builders there favoured a low tower with a single opening that faced away from it, towards a gentler breeze. Along the humid coast of the Persian Gulf, where evaporation does little to cool the air and the aim was simply to keep it moving, towers were short but very broad. Height brought its own difficulties: a tall tower of mud brick was liable to crack, so wooden beams were built into the walls to strengthen them, and their projecting ends served as a ladder for the workers who carried out repairs.

With the arrival of electricity and mechanical air conditioning in the twentieth century, most windcatchers fell out of use. Many were bricked up to keep out dust and birds, and the skills needed to build them were no longer passed on. In recent decades, however, architects concerned about the energy consumed by cooling have returned to the idea. Modern versions, made of steel and glass rather than mud brick, have been installed on schools, offices and shopping centres in several countries. They are usually fitted with sensors and motorised dampers, which close the openings automatically when the weather turns cold or wet.

Engineers who have tested these systems are careful not to exaggerate what they can achieve. A windcatcher cannot lower the temperature of a room as far as a refrigeration unit can, and it is of little help on a hot night with no wind. In a deep modern building, moreover, the air it supplies may not reach rooms far from the shaft. Its supporters reply that the comparison misses the point: a device that removes even part of the cooling load, at almost no running cost, allows mechanical equipment to be smaller and to run for fewer hours. For that reason the windcatcher is increasingly regarded not as a relic but as one component of a low-energy building.`,
      groups: [
        {
          id: "r2-p1-g1",
          type: "diagram-labelling",
          instructions:
            "Questions 1–4. Label the diagram below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          stimulus: `Diagram: cross-section of a house with a windcatcher, built above a qanat (labels listed from top to bottom)

[Top of tower] Openings – face into the breeze and catch the moving air
[Inside the tower] (1) ____ made of mud brick – divide the tower vertically and guide the air downwards
[Directly beneath the tower] Shaft – carries the air into the main (2) ____
[Lowest room of the house] (3) ____ – joined to the tunnel by a vertical shaft; occupied by the family on hot afternoons
[Tunnel beneath the house] Qanat – air travelling over the (4) ____ is cooled by evaporation`,
          questions: [
            {
              id: "r2-p1-q1",
              type: "diagram-labelling",
              prompt: "[Inside the tower] ____ made of mud brick – divide the tower vertically and guide the air downwards",
              answer: ["partitions", "vertical partitions"],
              maxWords: 2,
              explanation:
                "Paragraph 2: 'Inside, the tower is divided by vertical partitions made of mud brick, and these direct the air down a shaft'.",
              tag: "reading.diagram-labelling",
            },
            {
              id: "r2-p1-q2",
              type: "diagram-labelling",
              prompt: "[Directly beneath the tower] Shaft – carries the air into the main ____",
              answer: ["living room"],
              maxWords: 2,
              explanation:
                "Paragraph 2: the partitions 'direct the air down a shaft into the main living room below'.",
              tag: "reading.diagram-labelling",
            },
            {
              id: "r2-p1-q3",
              type: "diagram-labelling",
              prompt: "[Lowest room of the house] ____ – joined to the tunnel by a vertical shaft; occupied by the family on hot afternoons",
              answer: ["basement"],
              maxWords: 2,
              explanation:
                "Paragraph 4: 'builders linked the basement to the tunnel with a vertical shaft ... the basement, a room where families typically spent the hottest hours of the afternoon'.",
              tag: "reading.diagram-labelling",
            },
            {
              id: "r2-p1-q4",
              type: "diagram-labelling",
              prompt: "[Tunnel beneath the house] Qanat – air travelling over the ____ is cooled by evaporation",
              answer: ["running water", "water", "cold water", "groundwater"],
              maxWords: 2,
              explanation:
                "Paragraph 4: 'Air drawn through the shaft passed over the cold running water and lost much of its heat through evaporation'.",
              tag: "reading.diagram-labelling",
            },
          ],
        },
        {
          id: "r2-p1-g2",
          type: "table-completion",
          instructions:
            "Questions 5–8. Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          stimulus: `Regional designs of windcatcher

Location | Local conditions | Typical tower
Yazd | the wind is (5) ____ and can blow from any direction | tall, with four or eight sides
Meybod | a powerful, dusty wind from the desert | low, with a (6) ____ opening turned away from the desert wind
Persian Gulf coast | (7) ____ ; cooling by evaporation is ineffective | short but very broad

Note: in tall towers, (8) ____ set into the walls add strength and can be climbed during repairs.`,
          questions: [
            {
              id: "r2-p1-q5",
              type: "table-completion",
              prompt: "Yazd – local conditions: the wind is ____ and can blow from any direction",
              answer: ["unreliable"],
              maxWords: 2,
              explanation:
                "Paragraph 5: 'In Yazd, where the wind is unreliable and may come from any quarter, towers were tall and commonly had four or even eight sides'.",
              tag: "reading.table-completion",
            },
            {
              id: "r2-p1-q6",
              type: "table-completion",
              prompt: "Meybod – typical tower: low, with a ____ opening turned away from the desert wind",
              answer: ["single"],
              maxWords: 2,
              explanation:
                "Paragraph 5: in Meybod 'builders there favoured a low tower with a single opening that faced away from it'.",
              tag: "reading.table-completion",
            },
            {
              id: "r2-p1-q7",
              type: "table-completion",
              prompt: "Persian Gulf coast – local conditions: ____ ; cooling by evaporation is ineffective",
              answer: ["humid"],
              maxWords: 2,
              explanation:
                "Paragraph 5: 'Along the humid coast of the Persian Gulf, where evaporation does little to cool the air ... towers were short but very broad.'",
              tag: "reading.table-completion",
            },
            {
              id: "r2-p1-q8",
              type: "table-completion",
              prompt: "In tall towers, ____ set into the walls add strength and can be climbed during repairs.",
              answer: ["wooden beams", "beams"],
              maxWords: 2,
              explanation:
                "Paragraph 5: 'wooden beams were built into the walls to strengthen them, and their projecting ends served as a ladder for the workers who carried out repairs'.",
              tag: "reading.table-completion",
            },
          ],
        },
        {
          id: "r2-p1-g3",
          type: "true-false-not-given",
          instructions:
            "Questions 9–13. Do the following statements agree with the information given in the passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
          questions: [
            {
              id: "r2-p1-q9",
              type: "true-false-not-given",
              prompt: "It is uncertain in which part of the world the windcatcher was first developed.",
              options: TFNG,
              answer: ["TRUE"],
              explanation:
                "Paragraph 1: 'both regions have been proposed as the birthplace of the idea, but the surviving evidence is too thin to settle the matter'.",
              tag: "reading.tfng",
            },
            {
              id: "r2-p1-q10",
              type: "true-false-not-given",
              prompt: "Some windcatchers that were no longer used were sealed to stop dust getting into buildings.",
              options: TFNG,
              answer: ["TRUE"],
              explanation: "Paragraph 6: 'Many were bricked up to keep out dust and birds'.",
              tag: "reading.tfng",
            },
            {
              id: "r2-p1-q11",
              type: "true-false-not-given",
              prompt: "Modern windcatchers are constructed from the same materials as traditional ones.",
              options: TFNG,
              answer: ["FALSE"],
              explanation:
                "Paragraph 6: 'Modern versions, made of steel and glass rather than mud brick, have been installed on schools, offices and shopping centres'.",
              tag: "reading.tfng",
            },
            {
              id: "r2-p1-q12",
              type: "true-false-not-given",
              prompt: "A modern windcatcher costs less to install than a mechanical air-conditioning system.",
              options: TFNG,
              answer: ["NOT GIVEN"],
              explanation:
                "The passage mentions only 'almost no running cost'. It says nothing about the cost of installing a windcatcher compared with air conditioning.",
              tag: "reading.tfng",
            },
            {
              id: "r2-p1-q13",
              type: "true-false-not-given",
              prompt: "A windcatcher is able to cool a room to the same degree as a refrigeration unit.",
              options: TFNG,
              answer: ["FALSE"],
              explanation:
                "Paragraph 7: 'A windcatcher cannot lower the temperature of a room as far as a refrigeration unit can'.",
              tag: "reading.tfng",
            },
          ],
        },
      ],
    },

    // ───────────────────────── Passage 2 ─────────────────────────
    {
      n: 2,
      title: "Speech Carried on a Whistle",
      text: `A. On steep mountainsides, in dense forest and across deep ravines, shouting is a poor way to communicate: the voice fades within a couple of hundred metres and words blur into echoes. In a number of places around the world, people have solved the problem by whistling. These are not simple signals like a shepherd's call to a dog. A whistled language is a way of transmitting ordinary sentences of the local spoken language – questions, jokes, news of a birth or a death – over distances that the voice cannot reach. Several dozen such systems have been documented, and specialists suspect that others have vanished unrecorded.

B. Whistling can do this because of the way it strips speech down. A whistle is a single clear tone concentrated in a narrow band of frequencies, roughly between one and four kilohertz, where human hearing is most acute and where the rustle of wind and leaves offers little competition. Under favourable conditions a skilled whistler can be understood several kilometres away. What is lost is the rich texture of the voice, so whistlers must convey their meaning through changes in pitch alone, together with the interruptions and glides that stand in for consonants.

C. How this is done depends on the spoken language concerned. In languages such as Spanish, Greek and Turkish, where the meaning of a word does not depend on the pitch of the voice, whistlers imitate the changing resonances of the mouth: the vowel in 'see' becomes a high whistle, the vowel in 'saw' a low one. In tonal languages, which are common in West Africa, Southeast Asia and parts of Mexico, a syllable spoken on a high pitch may mean something entirely different from the same syllable on a low pitch. Here whistlers discard the vowels and consonants almost completely and reproduce only the melody of the tones. Either way, a great deal of information is thrown away, and listeners rely heavily on context to fill the gaps. Conversations therefore tend to concern predictable topics, and a whistler who introduces an unexpected subject may have to repeat the message several times.

D. The geographical pattern is striking. Whistled languages are found almost exclusively where the terrain makes travel slow and the population is thinly scattered: on volcanic islands, in highland villages, among forest hunters. The linguist Odile Ferrand, who has compared more than twenty communities, argues that landscape shapes even the technique. In open mountain country people whistle with fingers in the mouth to produce the piercing volume needed across a valley, whereas forest peoples favour a softer whistle made with the lips alone, which travels a shorter distance but is less likely to startle game during a hunt.

E. Whistled speech has also attracted the attention of neuroscientists. It is well established that, in most people, spoken language is processed chiefly by the left half of the brain, while the right half takes the larger share in handling pitch and melody. Whistled language is an awkward case, being language carried by melody. When researchers played whistled syllables to fluent whistlers from a village in northern Turkey, sending different syllables to each ear, they found that the two halves of the brain contributed about equally. For spoken syllables, the same volunteers showed the usual left-sided advantage. The finding suggests that the division of labour in the brain depends not only on whether a signal is linguistic but also on its physical form.

F. Everywhere, the practice is in retreat. Roads have shortened journeys that once took half a day, and a mobile phone carries further than any whistle. As young people leave for the cities, fewer children grow up hearing whistled conversation in the fields, which is where it was traditionally acquired – not through formal teaching but by imitation while herding animals. In some villages the remaining whistlers are all over fifty, and several of them told Ferrand that they now whistle mainly at festivals, for the benefit of visitors.

G. Whether deliberate intervention can reverse this trend is uncertain. On one of the Canary Islands, the local whistled language has been a compulsory subject in primary schools since the end of the 1990s, and thousands of children can now whistle simple phrases. Critics observe that few of them use it outside the classroom, and that a skill maintained by timetable is not the same as a living means of communication. Supporters respond that the alternative was extinction within a generation, and that the classroom has at least preserved the knowledge on which any future use depends. For linguists the question is more than local. Whistled languages demonstrate how flexibly human speech can be reshaped to fit its surroundings, and each one that disappears takes with it evidence that cannot be reconstructed from recordings alone.`,
      groups: [
        {
          id: "r2-p2-g1",
          type: "matching-information",
          instructions:
            "Questions 14–18. The passage has seven paragraphs, A–G. Which paragraph contains the following information? Choose the correct letter, A–G. NB You may use any letter more than once.",
          sharedOptions: P2_PARAGRAPHS,
          questions: [
            {
              id: "r2-p2-q14",
              type: "matching-information",
              prompt: "a description of how children used to pick up the ability to whistle",
              options: P2_PARAGRAPHS,
              answer: ["F"],
              explanation:
                "Paragraph F: whistled conversation 'was traditionally acquired – not through formal teaching but by imitation while herding animals'. (Paragraph G describes present-day school lessons, not the traditional way.)",
              tag: "reading.matching-information",
            },
            {
              id: "r2-p2-q15",
              type: "matching-information",
              prompt: "an explanation of why a whistle is easily heard against natural background noise",
              options: P2_PARAGRAPHS,
              answer: ["B"],
              explanation:
                "Paragraph B: a whistle lies in 'a narrow band of frequencies ... where human hearing is most acute and where the rustle of wind and leaves offers little competition'.",
              tag: "reading.matching-information",
            },
            {
              id: "r2-p2-q16",
              type: "matching-information",
              prompt: "a reference to opposing opinions about the value of a teaching programme",
              options: P2_PARAGRAPHS,
              answer: ["G"],
              explanation:
                "Paragraph G: 'Critics observe that few of them use it outside the classroom ... Supporters respond that the alternative was extinction within a generation'.",
              tag: "reading.matching-information",
            },
            {
              id: "r2-p2-q17",
              type: "matching-information",
              prompt: "an example of how the method of whistling varies with the type of landscape",
              options: P2_PARAGRAPHS,
              answer: ["D"],
              explanation:
                "Paragraph D: 'In open mountain country people whistle with fingers in the mouth ... whereas forest peoples favour a softer whistle made with the lips alone'.",
              tag: "reading.matching-information",
            },
            {
              id: "r2-p2-q18",
              type: "matching-information",
              prompt: "the reason why whistled exchanges are usually limited to subjects the listener expects",
              options: P2_PARAGRAPHS,
              answer: ["C"],
              explanation:
                "Paragraph C: 'a great deal of information is thrown away, and listeners rely heavily on context to fill the gaps. Conversations therefore tend to concern predictable topics'.",
              tag: "reading.matching-information",
            },
          ],
        },
        {
          id: "r2-p2-g2",
          type: "matching-sentence-endings",
          instructions:
            "Questions 19–22. Complete each sentence with the correct ending, A–G, below. There are more endings than sentences, so you will not use them all.",
          sharedOptions: P2_ENDINGS,
          questions: [
            {
              id: "r2-p2-q19",
              type: "matching-sentence-endings",
              prompt: "People who whistle languages such as Spanish or Turkish",
              options: P2_ENDINGS,
              answer: ["A. copy the sound qualities of different vowels."],
              explanation:
                "Paragraph C: in languages such as Spanish, Greek and Turkish 'whistlers imitate the changing resonances of the mouth: the vowel in 'see' becomes a high whistle, the vowel in 'saw' a low one'.",
              tag: "reading.sentence-endings",
            },
            {
              id: "r2-p2-q20",
              type: "matching-sentence-endings",
              prompt: "People who whistle tonal languages",
              options: P2_ENDINGS,
              answer: ["C. keep only the pitch pattern of the spoken words."],
              explanation:
                "Paragraph C: in tonal languages 'whistlers discard the vowels and consonants almost completely and reproduce only the melody of the tones'.",
              tag: "reading.sentence-endings",
            },
            {
              id: "r2-p2-q21",
              type: "matching-sentence-endings",
              prompt: "Fluent whistlers who took part in a listening experiment",
              options: P2_ENDINGS,
              answer: ["D. processed whistled sounds with both halves of the brain to a similar extent."],
              explanation:
                "Paragraph E: when whistled syllables were played to fluent whistlers, 'they found that the two halves of the brain contributed about equally'.",
              tag: "reading.sentence-endings",
            },
            {
              id: "r2-p2-q22",
              type: "matching-sentence-endings",
              prompt: "Some of the older whistlers who spoke to Ferrand",
              options: P2_ENDINGS,
              answer: ["B. now perform chiefly for an audience of outsiders."],
              explanation:
                "Paragraph F: 'several of them told Ferrand that they now whistle mainly at festivals, for the benefit of visitors'. Ending G is wrong because the skill was acquired 'not through formal teaching'.",
              tag: "reading.sentence-endings",
            },
          ],
        },
        {
          id: "r2-p2-g3",
          type: "sentence-completion",
          instructions:
            "Questions 23–26. Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          questions: [
            {
              id: "r2-p2-q23",
              type: "sentence-completion",
              prompt: "Because so much is missing from a whistled message, listeners depend on ____ in order to understand it.",
              answer: ["context"],
              maxWords: 2,
              explanation:
                "Paragraph C: 'a great deal of information is thrown away, and listeners rely heavily on context to fill the gaps'.",
              tag: "reading.sentence-completion",
            },
            {
              id: "r2-p2-q24",
              type: "sentence-completion",
              prompt: "People living in forests produce a quieter whistle using only their ____ .",
              answer: ["lips"],
              maxWords: 2,
              explanation:
                "Paragraph D: 'forest peoples favour a softer whistle made with the lips alone'.",
              tag: "reading.sentence-completion",
            },
            {
              id: "r2-p2-q25",
              type: "sentence-completion",
              prompt: "In most people, pitch and melody are dealt with mainly by the ____ half of the brain.",
              answer: ["right"],
              maxWords: 2,
              explanation:
                "Paragraph E: 'the right half takes the larger share in handling pitch and melody'.",
              tag: "reading.sentence-completion",
            },
            {
              id: "r2-p2-q26",
              type: "sentence-completion",
              prompt: "On one of the Canary Islands, children have had to study the whistled language in ____ since the late 1990s.",
              answer: ["primary schools", "primary school", "schools"],
              maxWords: 2,
              explanation:
                "Paragraph G: 'the local whistled language has been a compulsory subject in primary schools since the end of the 1990s'.",
              tag: "reading.sentence-completion",
            },
          ],
        },
      ],
    },

    // ───────────────────────── Passage 3 ─────────────────────────
    {
      n: 3,
      title: "Why Did Foragers Become Farmers?",
      text: `For more than nine-tenths of our species' existence, every human being lived by hunting, fishing and gathering wild plants. Then, beginning roughly eleven thousand years ago in the hills of the Near East, and independently in at least half a dozen other regions over the following millennia, communities began to cultivate crops and keep animals. The consequences – villages, cities, writing, states – are so vast that the change was long regarded as needing no explanation. Farming was assumed to be self-evidently superior, an invention which, once somebody had stumbled upon it, any sensible forager would adopt.

That assumption did not survive contact with the evidence. Studies of surviving hunter-gatherer groups in the second half of the twentieth century showed that they typically obtained their food in a few hours' work a day and knew perfectly well how plants reproduce; they simply saw no reason to plant them. Meanwhile, skeletons excavated from early farming settlements told a grim story. Compared with their foraging ancestors, the first farmers were shorter, their teeth were more decayed, and their bones bore the marks of repetitive labour and of diseases that flourish in crowded settlements. If agriculture meant more work for a poorer diet, the question was no longer how people discovered it, but why they put up with it.

The earliest systematic answer blamed the climate. According to what became known as the oasis theory, the end of the last ice age brought drought to the Near East, forcing people, animals and plants to crowd together around the remaining sources of water, where close contact led naturally to domestication. The theory was elegant, but it was proposed before much relevant fieldwork had been done. When sediment cores were eventually analysed, they indicated that the region had in fact been growing wetter, not drier, at the critical time, and the theory was largely abandoned.

A second school of thought looked to demography. Advocates of the population pressure theory argued that foraging populations had slowly grown until, by the end of the ice age, the best territories were full. Groups pushed into poorer land could no longer survive on wild foods alone and were obliged to boost the supply by sowing seed. On this view, farming was not a discovery but a last resort. The argument accounts neatly for the poor health of early farmers. Its weakness is one of evidence: at several of the sites where cultivation began earliest, there is little sign that people were short of food, and wild resources appear to have been abundant.

This observation inspired a quite different proposal, sometimes called the feasting theory. Its starting point is that the first domesticated plants in several regions were not obvious staples but foods suited to display or to brewing. It is suggested that those seeking status competed to hold lavish feasts, and the need for a dependable surplus of prized foods drove the first experiments in cultivation. Farming, in other words, was born of plenty rather than of want. I find the idea ingenious, but it rests heavily on comparisons with recent societies, and competitive generosity leaves few traces that an excavator can recognise with confidence.

The most dramatic challenge to all these accounts came from excavations on a hilltop in the south-east of modern Turkey, where enormous carved stone pillars arranged in rings were found to predate any known farming village in the area. Monuments had always been thought to require an agricultural economy; here, apparently, were foragers building on a grand scale. Some scholars drew the bold conclusion that the usual sequence should be reversed. Their ritual-first theory holds that people initially gathered for religious purposes, and that feeding the crowds of builders and worshippers created the pressure to cultivate the wild cereals growing nearby. More recent work at the site has complicated the picture, uncovering what may be ordinary houses and equipment for processing grain in great quantities, so the claim that it was a purely ceremonial centre now looks premature.

Where does this leave the question? My own view is that the search for a single cause has been the principal obstacle to answering it. Each theory was constructed with one region in mind and then stretched to cover the world, yet there is no reason to suppose that rice farmers in East Asia and maize growers in Central America were responding to the same pressures as wheat farmers in the Near East. It is also increasingly clear that there was no moment of invention. Genetic studies of ancient grain suggest that wild cereals were being tended for two thousand years or more before fully domesticated varieties emerged, a period so long that nobody living through it could have perceived a change of direction.

Climate, too, deserves reconsideration, though not in the manner the oasis theory imagined. Ice cores show that the ice age climate was not merely cold but violently unstable, swinging between extremes within a single lifetime, whereas the eleven millennia since have been unusually steady. Under the earlier conditions, anyone who invested months of labour in a crop would regularly have lost it; agriculture may have been not so much undiscovered as impossible. If this is right, stability did not cause farming, but permitted the slow, unplanned drift towards it that different communities then followed for reasons of their own.`,
      groups: [
        {
          id: "r2-p3-g1",
          type: "multiple-choice",
          instructions: "Questions 27–31. Choose the correct letter, A, B, C or D.",
          questions: [
            {
              id: "r2-p3-q27",
              type: "multiple-choice",
              prompt: "According to the first paragraph, scholars used to believe that the adoption of farming",
              options: [
                "A. took place in a single region of the world.",
                "B. did not need explaining because its advantages were obvious.",
                "C. was resisted for a long time by sensible foragers.",
                "D. could only happen once villages had been established.",
              ],
              answer: ["B. did not need explaining because its advantages were obvious."],
              explanation:
                "Paragraph 1: 'the change was long regarded as needing no explanation. Farming was assumed to be self-evidently superior'. A is contradicted by 'independently in at least half a dozen other regions'; villages are named as a consequence, not a precondition.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r2-p3-q28",
              type: "multiple-choice",
              prompt: "What did twentieth-century studies of hunter-gatherer groups reveal?",
              options: [
                "A. They had no understanding of how plants grow.",
                "B. They spent more hours obtaining food than farmers did.",
                "C. They had the knowledge needed to cultivate plants but no wish to do so.",
                "D. They suffered from the diseases associated with crowded settlements.",
              ],
              answer: ["C. They had the knowledge needed to cultivate plants but no wish to do so."],
              explanation:
                "Paragraph 2: they 'knew perfectly well how plants reproduce; they simply saw no reason to plant them'. They obtained food 'in a few hours' work a day', and the diseases of crowding are attributed to the first farmers, not to foragers.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r2-p3-q29",
              type: "multiple-choice",
              prompt: "The oasis theory lost support because",
              options: [
                "A. it failed to account for the domestication of animals.",
                "B. evidence showed that the climate had changed in the opposite way to the one it assumed.",
                "C. later fieldwork proved that nobody had lived near the region's water sources.",
                "D. a more elegant theory about the climate was put forward.",
              ],
              answer: [
                "B. evidence showed that the climate had changed in the opposite way to the one it assumed.",
              ],
              explanation:
                "Paragraph 3: the theory assumed 'drought', but sediment cores 'indicated that the region had in fact been growing wetter, not drier, at the critical time, and the theory was largely abandoned'.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r2-p3-q30",
              type: "multiple-choice",
              prompt: "What does the writer say about the hilltop site in Turkey?",
              options: [
                "A. It proves that religion was the cause of agriculture.",
                "B. It is now known to have been built by an early farming community.",
                "C. Later discoveries have cast doubt on an early interpretation of it.",
                "D. It contains the oldest domesticated cereals found so far.",
              ],
              answer: ["C. Later discoveries have cast doubt on an early interpretation of it."],
              explanation:
                "Paragraph 6: 'More recent work at the site has complicated the picture ... so the claim that it was a purely ceremonial centre now looks premature.' The pillars 'predate any known farming village', and the cereals nearby are described as 'wild'.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r2-p3-q31",
              type: "multiple-choice",
              prompt: "In the final paragraph, the writer suggests that a stable climate",
              options: [
                "A. left communities with no choice but to start farming.",
                "B. made farming possible without determining why it was taken up.",
                "C. explains why farming appeared first in the Near East.",
                "D. had little bearing on the beginnings of agriculture.",
              ],
              answer: ["B. made farming possible without determining why it was taken up."],
              explanation:
                "Paragraph 8: 'stability did not cause farming, but permitted the slow, unplanned drift towards it that different communities then followed for reasons of their own'.",
              tag: "reading.multiple-choice",
            },
          ],
        },
        {
          id: "r2-p3-g2",
          type: "yes-no-not-given",
          instructions:
            "Questions 32–36. Do the following statements agree with the views of the writer in the passage? Choose YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
          questions: [
            {
              id: "r2-p3-q32",
              type: "yes-no-not-given",
              prompt: "The first farmers were less healthy than the foragers who had lived before them.",
              options: YNNG,
              answer: ["YES"],
              explanation:
                "Paragraph 2: 'Compared with their foraging ancestors, the first farmers were shorter, their teeth were more decayed, and their bones bore the marks of repetitive labour and of diseases'; paragraph 4 also refers to 'the poor health of early farmers'.",
              tag: "reading.ynng",
            },
            {
              id: "r2-p3-q33",
              type: "yes-no-not-given",
              prompt: "The archaeological record at the earliest farming sites supports the population pressure theory.",
              options: YNNG,
              answer: ["NO"],
              explanation:
                "Paragraph 4: 'Its weakness is one of evidence: at several of the sites where cultivation began earliest, there is little sign that people were short of food'.",
              tag: "reading.ynng",
            },
            {
              id: "r2-p3-q34",
              type: "yes-no-not-given",
              prompt: "It is hard to find reliable physical evidence for the feasting theory.",
              options: YNNG,
              answer: ["YES"],
              explanation:
                "Paragraph 5: 'competitive generosity leaves few traces that an excavator can recognise with confidence'.",
              tag: "reading.ynng",
            },
            {
              id: "r2-p3-q35",
              type: "yes-no-not-given",
              prompt: "The people who built the hilltop monuments in Turkey had migrated there from another region.",
              options: YNNG,
              answer: ["NOT GIVEN"],
              explanation:
                "Paragraph 6 describes the builders as foragers but says nothing about where they came from, so the writer's view on migration cannot be known.",
              tag: "reading.ynng",
            },
            {
              id: "r2-p3-q36",
              type: "yes-no-not-given",
              prompt: "Researchers have been right to look for one explanation that applies to every region.",
              options: YNNG,
              answer: ["NO"],
              explanation:
                "Paragraph 7: 'My own view is that the search for a single cause has been the principal obstacle to answering it', since there is 'no reason to suppose' different regions 'were responding to the same pressures'.",
              tag: "reading.ynng",
            },
          ],
        },
        {
          id: "r2-p3-g3",
          type: "matching-features",
          instructions:
            "Questions 37–40. Look at the following claims and the list of theories below. Match each claim with the theory that makes it, A–D. NB You may use any letter more than once.",
          sharedOptions: P3_THEORIES,
          questions: [
            {
              id: "r2-p3-q37",
              type: "matching-features",
              prompt: "Cultivation began as a means of producing foods that would raise a person's social standing.",
              options: P3_THEORIES,
              answer: ["C. the feasting theory"],
              explanation:
                "Paragraph 5: 'those seeking status competed to hold lavish feasts, and the need for a dependable surplus of prized foods drove the first experiments in cultivation'.",
              tag: "reading.matching-features",
            },
            {
              id: "r2-p3-q38",
              type: "matching-features",
              prompt: "People turned to farming unwillingly, when wild food was no longer sufficient.",
              options: P3_THEORIES,
              answer: ["B. the population pressure theory"],
              explanation:
                "Paragraph 4: groups 'could no longer survive on wild foods alone and were obliged to boost the supply by sowing seed. On this view, farming was not a discovery but a last resort.'",
              tag: "reading.matching-features",
            },
            {
              id: "r2-p3-q39",
              type: "matching-features",
              prompt: "A shortage of water brought humans and other species into close proximity.",
              options: P3_THEORIES,
              answer: ["A. the oasis theory"],
              explanation:
                "Paragraph 3: drought forced 'people, animals and plants to crowd together around the remaining sources of water, where close contact led naturally to domestication'.",
              tag: "reading.matching-features",
            },
            {
              id: "r2-p3-q40",
              type: "matching-features",
              prompt: "Supplying food to those who constructed and visited a sacred place led to the growing of crops.",
              options: P3_THEORIES,
              answer: ["D. the ritual-first theory"],
              explanation:
                "Paragraph 6: the ritual-first theory holds 'that feeding the crowds of builders and worshippers created the pressure to cultivate the wild cereals growing nearby'.",
              tag: "reading.matching-features",
            },
          ],
        },
      ],
    },
  ],
};
