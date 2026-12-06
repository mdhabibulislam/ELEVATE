import type { PracticeTest } from "../../types";

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const YNNG = ["YES", "NO", "NOT GIVEN"];

const P2_HEADINGS = [
  "i. A signal that the choice has been made",
  "ii. Scouts that are persuaded to change sides",
  "iii. A dangerous interval between homes",
  "iv. Failures of the system and uses outside biology",
  "v. Why the queen leads the search",
  "vi. The features of a desirable site",
  "vii. How weaker proposals lose their supporters",
  "viii. Advertising in proportion to quality",
  "ix. Measuring the speed of a swarm in flight",
];

const P2_RESEARCHERS = ["A. Henrik Olsson", "B. Marta Kessel", "C. David Achterberg", "D. Rosalind Tay"];

export const reading1: NonNullable<PracticeTest["reading"]> = {
  passages: [
    // ───────────────────────── Passage 1 ─────────────────────────
    {
      n: 1,
      title: "Mail by Air Pressure",
      text: `Long before electronic messages, the fastest way to send a written note across a large city was to blow it through a pipe. Pneumatic post, as the method was called, used differences in air pressure to push small cylindrical carriers along tubes laid beneath the streets. For roughly a century, networks of this kind operated in dozens of cities, and at their height they were regarded as a symbol of modern urban life.

The idea grew out of a practical problem. By the middle of the nineteenth century the electric telegraph could transmit a message between cities in minutes, but the final stage of the journey remained slow. Telegrams arriving at a central office had to be carried to local branches by messenger boys on foot, and in crowded streets this could take longer than the transmission itself. In the 1850s an engineer working for a London telegraph company proposed linking the central office to the nearby stock exchange with a narrow tube, through which bundles of telegrams could be drawn by a steam-driven pump. The line was only about two hundred metres long, yet it proved so reliable that similar links were soon being built elsewhere.

Early systems simply sucked the carrier towards the pump, which meant that traffic could move in one direction only. The decisive improvement was to combine suction with compression: a vacuum was created ahead of the carrier while compressed air was applied behind it, so the same tube could be used for sending and receiving. Engineers also learned that tubes had to be laid with gentle curves, because carriers tended to jam at sharp bends, and locating a blockage under a paved road was an expensive business. One method was to fire a pistol into the tube and time the returning echo, from which the distance to the obstruction could be calculated.

The largest network was built in Paris, where the tubes were mostly installed inside the existing sewers and therefore required very little digging. By the 1930s it extended for more than 400 kilometres and connected almost every post office in the city. A customer wishing to use the service bought a special lightweight form, wrote the message on it and handed it over the counter. A clerk placed the form in a carrier – a metal cylinder with felt rings at each end to make an airtight seal – and inserted it into the tube. At each intermediate station an operator removed the carrier, read the destination and sent it on along the appropriate line. On reaching the office nearest the address, the form was passed to a messenger, who delivered it by bicycle. A message could normally expect to reach any address in the city within two hours, at a price well below that of a telegram.

Other cities adapted the technology to their own needs. Berlin's system was used heavily by government departments, while in New York much wider tubes were laid so that whole bags of ordinary letters could be moved between the general post office and railway stations. The carriers there were heavy steel containers able to hold several hundred letters each, and they travelled at around fifty kilometres an hour. The American networks, however, were leased from private companies rather than owned by the postal service, and the high annual rent became a constant source of political argument.

Decline came gradually. Motor vans could carry far greater volumes of mail, and they could be redirected whenever a city grew or its business districts shifted, whereas a tube could serve only the points it had been built to connect. The spread of the telephone removed much of the demand for urgent written messages, and maintenance costs rose as the pipes aged. Most networks closed in the decades after the Second World War. The Paris service survived until 1984, and the system in Prague continued to operate until it was badly damaged by flooding in 2002.

The principle itself has never disappeared. Many hospitals rely on pneumatic tubes to send blood samples from wards to laboratories, since a carrier travels faster than a porter and is not delayed by lifts or corridors. Banks and large shops use them to move cash from tills to a secure room, and in some newly built residential districts household waste is collected through underground pipes in the same way. What has changed is the scale: the modern systems serve a single building or neighbourhood rather than an entire city. The dream of a metropolis connected by air, once described in newspapers as the future of communication, has been replaced by something more modest but arguably more useful.`,
      groups: [
        {
          id: "r1-p1-g1",
          type: "true-false-not-given",
          instructions:
            "Questions 1–6. Do the following statements agree with the information given in the passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
          questions: [
            {
              id: "r1-p1-q1",
              type: "true-false-not-given",
              prompt:
                "In the mid-nineteenth century, carrying a telegram across a city could take more time than sending it from one city to another.",
              options: TFNG,
              answer: ["TRUE"],
              explanation:
                "Paragraph 2: telegrams 'had to be carried to local branches by messenger boys on foot, and in crowded streets this could take longer than the transmission itself'.",
              tag: "reading.tfng",
            },
            {
              id: "r1-p1-q2",
              type: "true-false-not-given",
              prompt: "The first tube link in London was powered by steam.",
              options: TFNG,
              answer: ["TRUE"],
              explanation:
                "Paragraph 2: bundles of telegrams 'could be drawn by a steam-driven pump'.",
              tag: "reading.tfng",
            },
            {
              id: "r1-p1-q3",
              type: "true-false-not-given",
              prompt: "The engineer who proposed the first London link went on to design systems in other countries.",
              options: TFNG,
              answer: ["NOT GIVEN"],
              explanation:
                "The passage says only that 'similar links were soon being built elsewhere'. It does not say who designed them or what the engineer did afterwards.",
              tag: "reading.tfng",
            },
            {
              id: "r1-p1-q4",
              type: "true-false-not-given",
              prompt: "In the earliest systems, carriers were able to travel along a tube in both directions.",
              options: TFNG,
              answer: ["FALSE"],
              explanation:
                "Paragraph 3: 'Early systems simply sucked the carrier towards the pump, which meant that traffic could move in one direction only.' Two-way use came later, with the combination of suction and compression.",
              tag: "reading.tfng",
            },
            {
              id: "r1-p1-q5",
              type: "true-false-not-given",
              prompt: "The sound of a gunshot was used to work out where a tube was blocked.",
              options: TFNG,
              answer: ["TRUE"],
              explanation:
                "Paragraph 3: 'One method was to fire a pistol into the tube and time the returning echo, from which the distance to the obstruction could be calculated.'",
              tag: "reading.tfng",
            },
            {
              id: "r1-p1-q6",
              type: "true-false-not-given",
              prompt: "Constructing the Paris network involved extensive excavation of the city's streets.",
              options: TFNG,
              answer: ["FALSE"],
              explanation:
                "Paragraph 4: the Paris tubes 'were mostly installed inside the existing sewers and therefore required very little digging'.",
              tag: "reading.tfng",
            },
          ],
        },
        {
          id: "r1-p1-g2",
          type: "flowchart-completion",
          instructions:
            "Questions 7–10. Complete the flow-chart below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          stimulus: `Sending a message by pneumatic post in Paris

Customer buys a special lightweight (7) ____ and writes the message on it
↓
Clerk puts it into a metal carrier, which has (8) ____ at both ends to keep it airtight
↓
At each intermediate station, an (9) ____ checks the destination and sends the carrier along the correct line
↓
At the office nearest the address, a messenger takes the message and delivers it by (10) ____`,
          questions: [
            {
              id: "r1-p1-q7",
              type: "flowchart-completion",
              prompt: "Customer buys a special lightweight ____ and writes the message on it",
              answer: ["form"],
              maxWords: 2,
              explanation:
                "Paragraph 4: 'A customer wishing to use the service bought a special lightweight form, wrote the message on it and handed it over the counter.'",
              tag: "reading.flowchart-completion",
            },
            {
              id: "r1-p1-q8",
              type: "flowchart-completion",
              prompt: "Clerk puts it into a metal carrier, which has ____ at both ends to keep it airtight",
              answer: ["felt rings", "rings"],
              maxWords: 2,
              explanation:
                "Paragraph 4: the carrier was 'a metal cylinder with felt rings at each end to make an airtight seal'.",
              tag: "reading.flowchart-completion",
            },
            {
              id: "r1-p1-q9",
              type: "flowchart-completion",
              prompt: "At each intermediate station, an ____ checks the destination and sends the carrier along the correct line",
              answer: ["operator"],
              maxWords: 2,
              explanation:
                "Paragraph 4: 'At each intermediate station an operator removed the carrier, read the destination and sent it on along the appropriate line.'",
              tag: "reading.flowchart-completion",
            },
            {
              id: "r1-p1-q10",
              type: "flowchart-completion",
              prompt: "At the office nearest the address, a messenger takes the message and delivers it by ____",
              answer: ["bicycle"],
              maxWords: 2,
              explanation:
                "Paragraph 4: 'the form was passed to a messenger, who delivered it by bicycle'.",
              tag: "reading.flowchart-completion",
            },
          ],
        },
        {
          id: "r1-p1-g3",
          type: "short-answer",
          instructions:
            "Questions 11–13. Answer the questions below. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.",
          questions: [
            {
              id: "r1-p1-q11",
              type: "short-answer",
              prompt: "What material were the carriers used in New York made of?",
              answer: ["steel", "heavy steel"],
              maxWords: 3,
              allowNumber: true,
              explanation:
                "Paragraph 5: 'The carriers there were heavy steel containers able to hold several hundred letters each'.",
              tag: "reading.short-answer",
            },
            {
              id: "r1-p1-q12",
              type: "short-answer",
              prompt: "What cost of the American networks caused continual political disagreement?",
              answer: ["high annual rent", "annual rent", "the annual rent", "rent", "the rent"],
              maxWords: 3,
              allowNumber: true,
              explanation:
                "Paragraph 5: the networks 'were leased from private companies ... and the high annual rent became a constant source of political argument'.",
              tag: "reading.short-answer",
            },
            {
              id: "r1-p1-q13",
              type: "short-answer",
              prompt: "What do many hospitals send to laboratories through pneumatic tubes?",
              answer: ["blood samples"],
              maxWords: 3,
              allowNumber: true,
              explanation:
                "Paragraph 7: 'Many hospitals rely on pneumatic tubes to send blood samples from wards to laboratories'.",
              tag: "reading.short-answer",
            },
          ],
        },
      ],
    },

    // ───────────────────────── Passage 2 ─────────────────────────
    {
      n: 2,
      title: "How a Swarm Chooses a Home",
      text: `A. Each spring, a thriving honeybee colony may outgrow its nest. When this happens, the old queen and roughly two-thirds of the workers leave to found a new colony, while the remainder stay behind with a newly reared queen. The departing bees do not fly straight to a new home. Instead they settle in a dense cluster, often hanging from a tree branch, and remain there for anything from a few hours to several days. During this period the swarm is extremely vulnerable: it has no shelter and no stored food beyond the honey the bees are carrying in their stomachs, and a spell of cold rain can destroy it. Finding a suitable cavity quickly, and choosing well, is therefore a matter of life and death.

B. The search is carried out by a small minority. Only a few hundred of the oldest and most experienced foragers act as scouts, flying out in all directions to inspect hollow trees, gaps in walls and other possible sites. The biologist Henrik Olsson, who spent many summers offering swarms artificial nest boxes of different designs, established what the scouts are looking for. The ideal cavity has a volume of about forty litres, an entrance small enough to defend, and a position several metres above the ground. Olsson observed that a scout examining a box would walk around its interior for up to half an hour, and he concluded that she was estimating its size from the distance walked.

C. A scout that has found a promising site returns to the cluster and performs a waggle dance on its surface, the same movement that foragers use to tell nest-mates where flowers are. The direction and duration of the dance indicate where the site lies, and other scouts that follow the dance may fly out to inspect it for themselves. Crucially, the number of times a scout repeats her dance depends on her assessment of the site. Marta Kessel, who marked individual scouts with dots of paint and filmed them, found that a bee returning from an excellent cavity might perform a hundred dance circuits, whereas one returning from a mediocre cavity might perform only a dozen. Better sites are thus promoted more vigorously and attract recruits more rapidly.

D. It was long assumed that the swarm reached agreement when dancers for the weaker sites were persuaded to switch their allegiance. Kessel's films showed otherwise. Almost every scout, whatever the merit of her site, danced a little less on each return trip and eventually stopped altogether; very few ever visited a second location. Support for a poor site fades because its advocates retire before they have recruited replacements, while support for a good site grows because each dancer recruits more than one successor. The debate is settled not by changing minds, but by the gradual disappearance of the less persuasive voices.

E. How, then, does the swarm know that the argument is over? One might expect the bees to wait until all the dances on the cluster point to the same place, but David Achterberg demonstrated that the crucial events take place at the candidate sites themselves. By placing two identical boxes at equal distances from a swarm and counting the bees at each, he showed that once about fifteen scouts were present together at one box, they returned to the cluster and began producing a high-pitched sound known as piping. This sound prompts the resting bees to warm their flight muscles in preparation for take-off. Reaching a threshold number at one site, rather than unanimity among the dancers, triggers the move – an arrangement that saves time, though it occasionally means that a swarm departs while a minority is still dancing for an alternative.

F. The process is not flawless. When Achterberg arranged for the threshold to be reached at two boxes simultaneously, some swarms took off, split in the air and had to settle again, wasting precious hours. Yet in the great majority of trials swarms selected the best of the options available, even when it was discovered last. Rosalind Tay, an engineer rather than a biologist, argues that this record is of more than zoological interest. She points out that the swarm succeeds without any leader and without any individual comparing the alternatives, and she has used the same rules – independent assessment, promotion according to merit, and a threshold for commitment – to design software that allocates tasks among groups of simple robots. Whether such borrowed principles can be extended to human committees, as some popular writers have claimed, is a question on which Tay herself remains cautious.`,
      groups: [
        {
          id: "r1-p2-g1",
          type: "matching-headings",
          instructions:
            "Questions 14–19. The passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below. There are more headings than paragraphs, so you will not use them all.",
          sharedOptions: P2_HEADINGS,
          questions: [
            {
              id: "r1-p2-q14",
              type: "matching-headings",
              prompt: "Paragraph A",
              options: P2_HEADINGS,
              answer: ["iii. A dangerous interval between homes"],
              explanation:
                "Paragraph A describes the period spent in a temporary cluster: 'During this period the swarm is extremely vulnerable: it has no shelter and no stored food ... a matter of life and death.'",
              tag: "reading.matching-headings",
            },
            {
              id: "r1-p2-q15",
              type: "matching-headings",
              prompt: "Paragraph B",
              options: P2_HEADINGS,
              answer: ["vi. The features of a desirable site"],
              explanation:
                "Paragraph B's main point is 'what the scouts are looking for': 'a volume of about forty litres, an entrance small enough to defend, and a position several metres above the ground'. The queen plays no part in the search, so heading v is wrong.",
              tag: "reading.matching-headings",
            },
            {
              id: "r1-p2-q16",
              type: "matching-headings",
              prompt: "Paragraph C",
              options: P2_HEADINGS,
              answer: ["viii. Advertising in proportion to quality"],
              explanation:
                "Paragraph C: 'the number of times a scout repeats her dance depends on her assessment of the site ... Better sites are thus promoted more vigorously'.",
              tag: "reading.matching-headings",
            },
            {
              id: "r1-p2-q17",
              type: "matching-headings",
              prompt: "Paragraph D",
              options: P2_HEADINGS,
              answer: ["vii. How weaker proposals lose their supporters"],
              explanation:
                "Paragraph D: 'Support for a poor site fades because its advocates retire before they have recruited replacements'. Heading ii is a distractor: the paragraph rejects the idea that scouts 'switch their allegiance' ('Kessel's films showed otherwise').",
              tag: "reading.matching-headings",
            },
            {
              id: "r1-p2-q18",
              type: "matching-headings",
              prompt: "Paragraph E",
              options: P2_HEADINGS,
              answer: ["i. A signal that the choice has been made"],
              explanation:
                "Paragraph E answers 'How ... does the swarm know that the argument is over?': once about fifteen scouts are at one box they begin 'producing a high-pitched sound known as piping', which 'triggers the move'.",
              tag: "reading.matching-headings",
            },
            {
              id: "r1-p2-q19",
              type: "matching-headings",
              prompt: "Paragraph F",
              options: P2_HEADINGS,
              answer: ["iv. Failures of the system and uses outside biology"],
              explanation:
                "Paragraph F begins 'The process is not flawless' (swarms that split in the air) and then turns to Tay's use of the same rules 'to design software that allocates tasks among groups of simple robots'.",
              tag: "reading.matching-headings",
            },
          ],
        },
        {
          id: "r1-p2-g2",
          type: "matching-features",
          instructions:
            "Questions 20–23. Look at the following findings and the list of researchers below. Match each finding with the correct researcher, A–D. NB You may use any letter more than once.",
          sharedOptions: P2_RESEARCHERS,
          questions: [
            {
              id: "r1-p2-q20",
              type: "matching-features",
              prompt: "Scouts seldom go on to inspect more than one potential site.",
              options: P2_RESEARCHERS,
              answer: ["B. Marta Kessel"],
              explanation:
                "Paragraph D: 'Kessel's films showed otherwise. Almost every scout ... eventually stopped altogether; very few ever visited a second location.'",
              tag: "reading.matching-features",
            },
            {
              id: "r1-p2-q21",
              type: "matching-features",
              prompt: "A bee judges how large a cavity is by moving around inside it.",
              options: P2_RESEARCHERS,
              answer: ["A. Henrik Olsson"],
              explanation:
                "Paragraph B: 'Olsson observed that a scout examining a box would walk around its interior for up to half an hour, and he concluded that she was estimating its size from the distance walked.'",
              tag: "reading.matching-features",
            },
            {
              id: "r1-p2-q22",
              type: "matching-features",
              prompt: "The swarm's decision-making method can be used to organise the work of machines.",
              options: P2_RESEARCHERS,
              answer: ["D. Rosalind Tay"],
              explanation:
                "Paragraph F: Tay 'has used the same rules ... to design software that allocates tasks among groups of simple robots'.",
              tag: "reading.matching-features",
            },
            {
              id: "r1-p2-q23",
              type: "matching-features",
              prompt: "The gathering of a particular number of scouts at one site sets off preparations for departure.",
              options: P2_RESEARCHERS,
              answer: ["C. David Achterberg"],
              explanation:
                "Paragraph E: Achterberg 'showed that once about fifteen scouts were present together at one box, they returned to the cluster and began producing a high-pitched sound known as piping', which makes the bees prepare 'for take-off'.",
              tag: "reading.matching-features",
            },
          ],
        },
        {
          id: "r1-p2-g3",
          type: "sentence-completion",
          instructions:
            "Questions 24–26. Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          questions: [
            {
              id: "r1-p2-q24",
              type: "sentence-completion",
              prompt: "When a colony divides, approximately ____ of the worker bees leave with the old queen.",
              answer: ["two-thirds", "two thirds", "2/3"],
              maxWords: 2,
              allowNumber: true,
              explanation:
                "Paragraph A: 'the old queen and roughly two-thirds of the workers leave to found a new colony'.",
              tag: "reading.sentence-completion",
            },
            {
              id: "r1-p2-q25",
              type: "sentence-completion",
              prompt: "According to Olsson, the best nest cavity has a capacity of roughly ____ litres.",
              answer: ["forty", "40"],
              maxWords: 2,
              allowNumber: true,
              explanation: "Paragraph B: 'The ideal cavity has a volume of about forty litres'.",
              tag: "reading.sentence-completion",
            },
            {
              id: "r1-p2-q26",
              type: "sentence-completion",
              prompt: "On hearing the sound known as piping, the bees in the cluster heat their ____ so that they are ready to leave.",
              answer: ["flight muscles"],
              maxWords: 2,
              allowNumber: true,
              explanation:
                "Paragraph E: 'This sound prompts the resting bees to warm their flight muscles in preparation for take-off.'",
              tag: "reading.sentence-completion",
            },
          ],
        },
      ],
    },

    // ───────────────────────── Passage 3 ─────────────────────────
    {
      n: 3,
      title: "The Knowledge We Think We Have",
      text: `Ask people whether they understand how a zip fastener works, or a flush toilet, or a bicycle, and most will say that they do. Ask them to write out a step-by-step explanation, and something curious happens: the confident reply dissolves into vague gestures and gaps. Psychologists call this the illusion of explanatory depth, and since it was first described at the end of the last century it has been reproduced with remarkable consistency. In the standard procedure, volunteers rate their understanding of an everyday device on a seven-point scale, attempt a detailed causal explanation, and then rate their understanding again. The second rating is almost always lower than the first. Nothing has been taught in the interval; the volunteers have simply discovered, by trying to use it, how little knowledge they actually possessed.

It would be easy to dismiss this as ordinary overconfidence, the same tendency that leads most drivers to consider themselves better than average. I think that reading is mistaken. In a series of studies, the psychologist Lena Farrow asked volunteers to rate not only their grasp of how devices work but also their knowledge of facts, such as capital cities, and of narratives, such as the plots of well-known films. Ratings for facts and stories barely moved when the volunteers were tested; only explanatory knowledge collapsed. People, it seems, are reasonably good at knowing whether they know a name or a sequence of events. What they misjudge is specifically their grasp of mechanism – of why one thing leads to another.

Several explanations have been proposed for this peculiar blind spot. One is that we confuse familiarity with comprehension: having used a zip thousands of times, we mistake fluency in operating the object for insight into its workings. Another is that devices are usually in front of us when we think about them, so that we can read off their parts as needed and never notice that the information is stored in the world rather than in our heads. The most far-reaching proposal, advanced by Farrow's colleague Tomas Brandt, is that the illusion is a by-product of the way human knowledge is organised. No individual understands more than a tiny fraction of the technologies on which daily life depends. We rely instead on a community of specialists, and because their expertise is so readily accessible, we fail to mark the boundary between what we know and what is merely known.

Brandt's idea has an uncomfortable implication, which he tested directly. If the feeling of understanding leaks in from the community, it ought to be possible to create it artificially. Volunteers were told about an invented natural phenomenon – a newly discovered rock that glowed – and half were informed that scientists had fully explained it, while the other half were told that it remained a mystery. No explanation was supplied to either group. Even so, those who believed that experts understood the glowing rock rated their own understanding of it significantly higher. The mere knowledge that an answer exists somewhere was experienced as a share in the answer.

The illusion matters most when it extends beyond gadgets. In another experiment, people who held strong views on policies such as a national flat tax or a cap on carbon emissions were asked to explain exactly how the policy would produce its effects. Their ratings of their own understanding fell, as expected, but so did the strength of their opinions: having confronted their ignorance, they adopted more moderate positions. Tellingly, a comparison group asked merely to list their reasons for supporting or opposing the policy showed no change in either respect. Producing reasons allows us to rehearse what we already feel; producing explanations forces us to confront what we do not know.

It is tempting to conclude that public debate could be repaired simply by demanding explanations from everyone, and some commentators have said as much. This strikes me as far too optimistic. The moderating effect has been demonstrated in the laboratory, among volunteers with nothing at stake, and it has not always reappeared when other research teams have repeated the work. People whose identity is bound up with a position may respond to exposure not with humility but with resentment. Nor is it obvious that the effect lasts: no study I am aware of has followed participants for more than a few weeks.

A more realistic lesson concerns how we regard our own dependence on others. Relying on experts is not a failing; it is the only way a complex society can function, and nobody should feel obliged to master the chemistry of every medicine before taking it. The error lies in forgetting that we are relying on them. Schools, in my view, could do much to correct this, not by cramming in more content but by regularly asking pupils to explain things they believe they understand, so that discovering the limits of one's knowledge becomes a familiar and unthreatening experience. A person who has learned to say 'I know that this is known, but I could not explain it myself' is better placed to choose whom to trust – and less easily persuaded that confidence is the same thing as understanding.`,
      groups: [
        {
          id: "r1-p3-g1",
          type: "yes-no-not-given",
          instructions:
            "Questions 27–31. Do the following statements agree with the claims of the writer in the passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
          questions: [
            {
              id: "r1-p3-q27",
              type: "yes-no-not-given",
              prompt: "The illusion of explanatory depth is best understood as one more instance of general overconfidence.",
              options: YNNG,
              answer: ["NO"],
              explanation:
                "Paragraph 2: 'It would be easy to dismiss this as ordinary overconfidence ... I think that reading is mistaken.'",
              tag: "reading.ynng",
            },
            {
              id: "r1-p3-q28",
              type: "yes-no-not-given",
              prompt: "People are fairly accurate when judging how well they know factual information.",
              options: YNNG,
              answer: ["YES"],
              explanation:
                "Paragraph 2: 'Ratings for facts and stories barely moved ... People, it seems, are reasonably good at knowing whether they know a name or a sequence of events.'",
              tag: "reading.ynng",
            },
            {
              id: "r1-p3-q29",
              type: "yes-no-not-given",
              prompt: "The illusion of explanatory depth affects older adults more strongly than younger ones.",
              options: YNNG,
              answer: ["NOT GIVEN"],
              explanation:
                "The writer describes 'volunteers' in general and never compares age groups, so there is no way of telling what the writer thinks about age.",
              tag: "reading.ynng",
            },
            {
              id: "r1-p3-q30",
              type: "yes-no-not-given",
              prompt: "Requiring people to give explanations would be a dependable way of improving public debate.",
              options: YNNG,
              answer: ["NO"],
              explanation:
                "Paragraph 6: 'It is tempting to conclude that public debate could be repaired simply by demanding explanations from everyone ... This strikes me as far too optimistic.'",
              tag: "reading.ynng",
            },
            {
              id: "r1-p3-q31",
              type: "yes-no-not-given",
              prompt: "It is reasonable for people to depend on specialist knowledge that they do not have themselves.",
              options: YNNG,
              answer: ["YES"],
              explanation:
                "Paragraph 7: 'Relying on experts is not a failing; it is the only way a complex society can function'.",
              tag: "reading.ynng",
            },
          ],
        },
        {
          id: "r1-p3-g2",
          type: "multiple-choice",
          instructions: "Questions 32–35. Choose the correct letter, A, B, C or D.",
          questions: [
            {
              id: "r1-p3-q32",
              type: "multiple-choice",
              prompt: "In the standard procedure described in the first paragraph, volunteers give a lower second rating because they",
              options: [
                "A. have been given new information about the device.",
                "B. have found out that they knew less than they had assumed.",
                "C. have been told that their explanation contained errors.",
                "D. have lost interest in the task by that stage.",
              ],
              answer: ["B. have found out that they knew less than they had assumed."],
              explanation:
                "Paragraph 1: 'Nothing has been taught in the interval; the volunteers have simply discovered, by trying to use it, how little knowledge they actually possessed.' This rules out A; C and D are not mentioned.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r1-p3-q33",
              type: "multiple-choice",
              prompt: "What did Brandt's experiment with the glowing rock demonstrate?",
              options: [
                "A. People understand natural phenomena less well than they understand machines.",
                "B. Volunteers are easily convinced by explanations that are false.",
                "C. Believing that others understand something makes people feel they understand it better themselves.",
                "D. Explanations given by scientists are trusted more than those given by other people.",
              ],
              answer: [
                "C. Believing that others understand something makes people feel they understand it better themselves.",
              ],
              explanation:
                "Paragraph 4: 'No explanation was supplied to either group. Even so, those who believed that experts understood the glowing rock rated their own understanding of it significantly higher.' Since no explanation was given, B and D cannot be right.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r1-p3-q34",
              type: "multiple-choice",
              prompt: "In the experiment on policy opinions, the people who were asked only to list their reasons",
              options: [
                "A. ended up holding more extreme views than before.",
                "B. held their views as strongly afterwards as they had before.",
                "C. lost confidence in their understanding of the policy.",
                "D. found the task harder than giving an explanation.",
              ],
              answer: ["B. held their views as strongly afterwards as they had before."],
              explanation:
                "Paragraph 5: the comparison group 'showed no change in either respect', i.e. neither their rated understanding nor 'the strength of their opinions' altered. This excludes A and C; D is not mentioned.",
              tag: "reading.multiple-choice",
            },
            {
              id: "r1-p3-q35",
              type: "multiple-choice",
              prompt: "What is the writer's main point in the final paragraph?",
              options: [
                "A. People should try to become less dependent on experts.",
                "B. We need to remain aware of how much of what we 'know' is held by other people.",
                "C. Pupils should be taught far more about how everyday technology works.",
                "D. A confident manner is a useful guide to whether someone can be trusted.",
              ],
              answer: ["B. We need to remain aware of how much of what we 'know' is held by other people."],
              explanation:
                "Paragraph 7: 'Relying on experts is not a failing ... The error lies in forgetting that we are relying on them.' A is contradicted, C is contradicted by 'not by cramming in more content', and D by 'less easily persuaded that confidence is the same thing as understanding'.",
              tag: "reading.multiple-choice",
            },
          ],
        },
        {
          id: "r1-p3-g3",
          type: "summary-completion",
          instructions:
            "Questions 36–40. Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          stimulus: `Explanations for the illusion

One suggestion is that people mistake (36) ____ with an object for comprehension: being skilled at operating something feels like insight into how it functions. A second is that, because devices are normally present when we think about them, we do not realise that the relevant information is held in the (37) ____ and not in our minds. Brandt's proposal is that the illusion results from the way in which human knowledge is (38) ____ . Each person understands only a very small (39) ____ of the technology used in everyday life and depends on a community of (40) ____ , whose knowledge is so easy to access that it feels like our own.`,
          questions: [
            {
              id: "r1-p3-q36",
              type: "summary-completion",
              prompt: "One suggestion is that people mistake ____ with an object for comprehension.",
              answer: ["familiarity"],
              maxWords: 1,
              explanation:
                "Paragraph 3: 'One is that we confuse familiarity with comprehension: having used a zip thousands of times, we mistake fluency in operating the object for insight into its workings.'",
              tag: "reading.summary-completion",
            },
            {
              id: "r1-p3-q37",
              type: "summary-completion",
              prompt: "We do not realise that the relevant information is held in the ____ and not in our minds.",
              answer: ["world"],
              maxWords: 1,
              explanation:
                "Paragraph 3: we 'never notice that the information is stored in the world rather than in our heads'.",
              tag: "reading.summary-completion",
            },
            {
              id: "r1-p3-q38",
              type: "summary-completion",
              prompt: "Brandt's proposal is that the illusion results from the way in which human knowledge is ____ .",
              answer: ["organised", "organized"],
              maxWords: 1,
              explanation:
                "Paragraph 3: Brandt's proposal 'is that the illusion is a by-product of the way human knowledge is organised'.",
              tag: "reading.summary-completion",
            },
            {
              id: "r1-p3-q39",
              type: "summary-completion",
              prompt: "Each person understands only a very small ____ of the technology used in everyday life.",
              answer: ["fraction"],
              maxWords: 1,
              explanation:
                "Paragraph 3: 'No individual understands more than a tiny fraction of the technologies on which daily life depends.'",
              tag: "reading.summary-completion",
            },
            {
              id: "r1-p3-q40",
              type: "summary-completion",
              prompt: "Each person depends on a community of ____ , whose knowledge is easy to access.",
              answer: ["specialists", "experts"],
              maxWords: 1,
              explanation:
                "Paragraph 3: 'We rely instead on a community of specialists, and because their expertise is so readily accessible ...'",
              tag: "reading.summary-completion",
            },
          ],
        },
      ],
    },
  ],
};
