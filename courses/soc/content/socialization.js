// Unit 4: Socialization (Benokraitis SOC 7e ch. 4; OpenStax 3e ch. 5).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/socialization.js';

const nature = {
  id: 'nature',
  title: 'Nature, nurture and why socialization matters',
  summary: 'We become human through social contact. Cases of isolated children and studies of monkeys show what happens without it.',
  objectives: [
    'Define socialization and explain why it matters.',
    'Explain the nature versus nurture debate and the sociological position.',
    'Describe what cases of extreme isolation (such as Genie and Anna) show.',
    'Describe Harlow\'s monkey studies and what they reveal about contact and comfort.',
  ],
  sections: [
    {
      id: 'nature-nurture',
      title: 'Nature, nurture and isolation',
      levels: [
        `<p>Babies aren't born knowing how to talk, share or say please. They learn it from the people around them. That learning is called <b>socialization</b>.</p>
         <p>Some sad stories show kids who were kept away from people. They had a very hard time learning to talk and play, even after they were rescued. People need people.</p>`,
        `<p><b>Socialization</b> is the lifelong process of learning the culture of your society and developing a sense of self. Through it we learn language, norms, values and roles.</p>
         <p><b>Nature versus nurture</b>: are we shaped more by biology (genes) or by our environment and social experiences? Sociologists stress <b>nurture</b>, while recognizing that nature and nurture work together.</p>
         <p>Cases of <b>extreme isolation</b>, such as <b>Genie</b>, a California girl locked in a room until age 13, show that without early social contact children do not develop normal language or social skills.</p>`,
        `<p><b>Socialization</b>: the lifelong process through which people learn the attitudes, values and behaviors of their culture and develop a <b>self</b>. It serves society (passing on culture) and the individual (developing identity and skills).</p>
         <p><b>Nature vs. nurture</b>: sociobiology emphasizes genetic influences; sociology emphasizes social environment. Most researchers now see an interaction: genes set ranges, environments shape outcomes (twin studies show both matter).</p>
         <p><b>Isolation studies</b></p>
         <ul><li><b>Anna</b> (studied by Kingsley Davis, 1940s): kept in an attic with minimal contact; at 6 could not walk or talk; made limited progress before dying at 10.</li>
         <li><b>Genie</b> (found 1970, age 13): strapped to a chair in a room for years; learned words but never mastered grammar, supporting the idea of a <b>critical period</b> for language.</li>
         <li><b>Romanian orphanages</b> (1980s to 1990s): children with little adult interaction showed delayed growth, attachment problems and lower IQ; those adopted earlier recovered more.</li></ul>
         <p><b>Harry and Margaret Harlow's monkey studies</b> (1950s to 60s): infant rhesus monkeys preferred a soft cloth "mother" without food over a wire "mother" with a bottle, showing the need for comfort and contact. Monkeys raised in isolation became fearful and could not interact normally.</p>`,
        `<p>Research on the Bucharest Early Intervention Project, a randomized trial of foster care versus institutional care, found that children placed in families before about age two showed much better cognitive and emotional outcomes, providing rare experimental evidence on sensitive periods. Epigenetics shows that social experiences (stress, neglect) can change how genes are expressed, blurring the line between nature and nurture.</p>`,
      ],
      remember: 'No people, no person: isolation cases (Anna, Genie) and Harlow\'s monkeys all show we need social contact to develop.',
    },
  ],
  flashcards: [
    { front: 'Socialization', back: 'The lifelong process of learning one\'s culture and developing a sense of self.' },
    { front: 'Nature vs. nurture', back: 'Debate over whether biology (nature) or social environment (nurture) shapes behavior; sociology stresses nurture.' },
    { front: 'Genie', back: 'Girl isolated until 13; learned words but not grammar, suggesting a critical period for language.' },
    { front: 'Harlow\'s monkey studies', back: 'Infant monkeys preferred a soft cloth mother over a wire one with food: contact and comfort matter.' },
    { front: 'Anna (Kingsley Davis)', back: 'Isolated child who at age 6 could not walk or talk, showing the need for social contact.' },
  ],
};

const theories = {
  id: 'theories',
  title: 'Theories of the self',
  summary: 'Cooley, Mead, Freud, Piaget, Kohlberg, Gilligan and Erikson each explain how a self develops.',
  objectives: [
    'Explain Cooley\'s looking-glass self.',
    'Describe Mead\'s I and me, and the preparatory, play and game stages.',
    'Define significant others and the generalized other.',
    'Summarize Freud, Piaget, Kohlberg, Gilligan and Erikson on development.',
  ],
  sections: [
    {
      id: 'cooley-mead',
      title: 'Cooley and Mead: the self comes from others',
      levels: [
        `<p>How do you know if you're funny? You watch how people react when you tell a joke. If they laugh, you start to think, "I'm funny!" Other people are like a mirror that helps you see yourself.</p>
         <p>Little kids also learn by pretending. First they copy. Then they play "doctor" or "mom." Later they play team games where they have to know what everybody else is doing.</p>`,
        `<p><b>Charles Horton Cooley</b>: the <b>looking-glass self</b>. We see ourselves through other people's reactions, like looking in a mirror. Three steps: (1) we imagine how we look to others, (2) we imagine how they judge us, (3) we develop feelings about ourselves (pride or shame).</p>
         <p><b>George Herbert Mead</b>: the self develops through social interaction and <b>role-taking</b> (seeing the world from someone else's view). Three stages:</p>
         <ul><li><b>Preparatory</b> (to about age 3): children imitate others without understanding.</li>
         <li><b>Play</b> (about 3 to 6): children pretend to be one other person at a time (playing house).</li>
         <li><b>Game</b> (about 7 and up): children consider many roles at once and the rules of the group (playing baseball).</li></ul>`,
        `<p><b>Cooley's looking-glass self</b> (1902): we imagine (1) how we appear to others, (2) how they judge that appearance, and (3) feel pride or mortification. Note that we can misjudge others' views; the self rests on our <i>perceptions</i> of their reactions.</p>
         <p><b>Mead's theory of the self</b>: the self is not present at birth; it emerges through interaction and <b>symbols</b>.</p>
         <ul><li><b>The "I"</b>: the spontaneous, creative, unsocialized part of the self.</li>
         <li><b>The "me"</b>: the socialized part, aware of others' expectations.</li>
         <li><b>Significant others</b>: specific people whose opinions matter most, especially early (parents, siblings, caregivers).</li>
         <li><b>Generalized other</b>: the internalized attitudes and expectations of society as a whole. Reached in the game stage.</li></ul>
         <table><tr><th>Mead's stage</th><th>What happens</th></tr>
         <tr><td>Preparatory (imitation)</td><td>Mimics others without understanding</td></tr>
         <tr><td>Play</td><td>Takes the role of one significant other at a time</td></tr>
         <tr><td>Game</td><td>Takes multiple roles at once; understands the generalized other</td></tr></table>`,
        `<p>Mead's ideas were published after his death from students' notes (<i>Mind, Self, and Society</i>, 1934) and formed the basis of Blumer's symbolic interactionism. Contemporary work on online identity examines a "networked looking-glass self": likes, followers and comments as quantified reflected appraisals, which may intensify self-monitoring, especially among adolescents.</p>`,
      ],
      remember: 'Cooley\'s Looking-glass: I see me through you. Mead\'s stages are P-P-G: Preparatory, Play, Game.',
    },
    {
      id: 'psych-theories',
      title: 'Psychological theories: Freud, Piaget, Kohlberg, Gilligan, Erikson',
      levels: [
        `<p>Some scientists who study the mind also explained how kids grow up. One said there's a part of you that wants things right now and a part that knows the rules. Another said kids think in different ways at different ages. Another said people face a new big challenge at each stage of life.</p>`,
        `<ul><li><b>Sigmund Freud</b>: personality has three parts. The <b>id</b> wants pleasure now, the <b>superego</b> is our conscience (society's rules), and the <b>ego</b> balances the two.</li>
         <li><b>Jean Piaget</b>: children's thinking develops in four <b>cognitive stages</b>: sensorimotor, preoperational, concrete operational, formal operational.</li>
         <li><b>Lawrence Kohlberg</b>: moral reasoning develops in stages, from obeying to avoid punishment, to following rules, to abstract principles of justice.</li>
         <li><b>Carol Gilligan</b>: Kohlberg studied only boys; girls often reason using an <b>ethic of care</b> (relationships) rather than an <b>ethic of justice</b> (rules).</li>
         <li><b>Erik Erikson</b>: eight stages across the whole life, each with a crisis to resolve (like trust vs. mistrust in infancy, identity vs. role confusion in adolescence).</li></ul>`,
        `<table><tr><th>Theorist</th><th>Key ideas</th></tr>
         <tr><td><b>Freud</b></td><td><b>Id</b> (biological drives, pleasure principle), <b>ego</b> (reality, mediates), <b>superego</b> (internalized norms, conscience). Socialization builds the superego.</td></tr>
         <tr><td><b>Piaget</b></td><td>Cognitive stages: <b>sensorimotor</b> (0 to 2, senses, object permanence), <b>preoperational</b> (2 to 7, symbols and language, egocentric), <b>concrete operational</b> (7 to 11, logic about concrete things, conservation), <b>formal operational</b> (12+, abstract thinking).</td></tr>
         <tr><td><b>Kohlberg</b></td><td>Moral development: <b>preconventional</b> (avoid punishment, gain reward), <b>conventional</b> (meet others' expectations, follow law), <b>postconventional</b> (universal ethical principles).</td></tr>
         <tr><td><b>Gilligan</b></td><td>Critiqued Kohlberg's all-male sample. Women more often use a <b>care perspective</b> (responsibility, relationships); men more often a <b>justice perspective</b> (rules, rights). Differences are socialized, not innate.</td></tr>
         <tr><td><b>Erikson</b></td><td>Eight psychosocial stages from infancy to old age: trust vs. mistrust; autonomy vs. shame; initiative vs. guilt; industry vs. inferiority; <b>identity vs. role confusion</b> (adolescence); intimacy vs. isolation; generativity vs. stagnation; integrity vs. despair. Development is lifelong.</td></tr></table>`,
        `<p>Later research found gender differences in moral reasoning smaller than Gilligan proposed, but her work reshaped developmental psychology by challenging male-normed samples. Erikson's stages are widely used in nursing (growth and development assessment), though critics note they reflect mid-20th-century Western life courses. Piaget underestimated young children: infants show early forms of object knowledge before the ages he proposed.</p>`,
      ],
      remember: 'Freud\'s id = "I want it NOW." Superego = "Super strict conscience." Ego = the referee.',
    },
  ],
  flashcards: [
    { front: 'Looking-glass self', back: 'Cooley: we develop a self-image by imagining how others see and judge us.' },
    { front: 'Mead\'s three stages', back: 'Preparatory (imitation), play (one role at a time), game (many roles and rules at once).' },
    { front: 'Significant others vs. generalized other', back: 'Significant others: specific important people. Generalized other: society\'s overall expectations.' },
    { front: 'Mead\'s "I" and "me"', back: '"I": spontaneous, creative self. "Me": socialized self aware of others\' expectations.' },
    { front: 'Freud: id, ego, superego', back: 'Id: drives. Superego: conscience. Ego: balances the two with reality.' },
    { front: 'Piaget\'s stages', back: 'Sensorimotor, preoperational, concrete operational, formal operational.' },
    { front: 'Kohlberg\'s levels', back: 'Preconventional, conventional, postconventional moral reasoning.' },
    { front: 'Gilligan', back: 'Critiqued Kohlberg\'s male sample; described an ethic of care alongside an ethic of justice.' },
    { front: 'Erikson', back: 'Eight psychosocial stages across the life span, each with a crisis (e.g., identity vs. role confusion).' },
  ],
};

const agents = {
  id: 'agents',
  title: 'Agents of socialization and the life course',
  summary: 'Family, peers, school, media, religion and work all teach us. We keep being socialized for life.',
  objectives: [
    'Identify the major agents of socialization and what each teaches.',
    'Define anticipatory socialization, resocialization and total institutions.',
    'Describe socialization across the life course.',
  ],
  sections: [
    {
      id: 'agents-list',
      title: 'Who teaches us',
      levels: [
        `<p>Lots of people and places teach you how to act: your family first, then friends, school, TV and the internet, church and later your job. Each one teaches different lessons.</p>`,
        `<p><b>Agents of socialization</b> are the people, groups and institutions that teach us culture:</p>
         <ul><li><b>Family</b>: the first and most important agent; teaches language, values, gender roles and social class habits.</li>
         <li><b>Peers</b>: people of similar age and status; especially strong in adolescence.</li>
         <li><b>School</b>: teaches skills and also discipline, punctuality and competition.</li>
         <li><b>Mass media</b>: TV, movies, the internet and social media shape beliefs and images of what is normal.</li>
         <li><b>Religion</b>, <b>the workplace</b> and <b>the government</b> also socialize us.</li></ul>`,
        `<ul><li><b>Family</b>: primary agent. Teaches language, values and the <b>social class</b> habits that shape later life (Melvin Kohn found working-class parents stress obedience, middle-class parents stress self-direction; Annette Lareau's <b>concerted cultivation</b> vs. <b>natural growth</b>).</li>
         <li><b>Peers</b>: equal-status groups; teach independence from parents and status within the group; peer pressure.</li>
         <li><b>School</b>: formal curriculum plus the <b>hidden curriculum</b> (obedience, punctuality, competition, respect for authority).</li>
         <li><b>Mass media and technology</b>: model gender, race and consumer norms; social media adds constant peer comparison.</li>
         <li><b>Religion</b>: values, rituals and life-course ceremonies.</li>
         <li><b>Workplace</b>: occupational socialization, such as nursing students learning professional norms during clinicals.</li>
         <li><b>Government</b>: sets age-based rights (driving, voting, drinking, retirement) that mark life stages.</li></ul>
         <p><b>Gender socialization</b> runs through every agent: toys, chores, media and teachers' expectations.</p>`,
        `<p>Lareau's <i>Unequal Childhoods</i> (2003) followed families and found middle-class parents trained children to negotiate with institutions (questioning doctors, asking teachers for accommodations), a skill that pays off later. Research on "digital socialization" asks how algorithmic feeds act as agents in their own right, selecting what norms and images young people see.</p>`,
      ],
      remember: 'The big agents: Family, Friends (peers), Faculty (school), Feeds (media), Faith, Field of work.',
    },
    {
      id: 'life-course',
      title: 'Resocialization, total institutions and the life course',
      levels: [
        `<p>You never stop learning how to fit in. When you start a new job, become a parent, or join the army, you have to learn brand-new ways to act. Sometimes places like the army or a prison make people unlearn old habits completely.</p>`,
        `<ul><li><b>Anticipatory socialization</b>: learning the norms of a role before you take it on (nursing students practicing in clinicals; a teen working part-time).</li>
         <li><b>Resocialization</b>: unlearning old norms and learning new ones, often after a major change (joining the military, entering prison, rehab).</li>
         <li>A <b>total institution</b> (Erving Goffman) is a place where people are cut off from society and every part of life is controlled (prisons, boot camps, psychiatric hospitals).</li>
         <li><b>Degradation ceremony</b>: a ritual that strips away a person's old identity (shaved heads, uniforms, numbers).</li></ul>
         <p>Socialization continues across the <b>life course</b>: childhood, adolescence, adulthood and old age each bring new roles.</p>`,
        `<ul><li><b>Anticipatory socialization</b>: rehearsing future roles (med students in white-coat ceremonies; engaged couples preparing for marriage).</li>
         <li><b>Resocialization</b>: discarding old behavior patterns and adopting new ones; can be voluntary (rehab, joining a religious order) or involuntary (prison).</li>
         <li><b>Total institutions</b> (Goffman, <i>Asylums</i>, 1961): all activities in one place under one authority; residents do the same things together on a strict schedule; activities serve the institution's goals. Examples: prisons, military boot camp, psychiatric hospitals, some nursing homes, convents.</li>
         <li><b>Degradation ceremony</b> (Harold Garfinkel): ritual that humiliates and strips the old identity, such as intake procedures.</li>
         <li><b>Rites of passage</b>: rituals marking a status change (graduation, quinceañera, bar or bat mitzvah, pinning ceremony for nurses).</li></ul>
         <p><b>Life course</b>: childhood (a socially constructed stage; historically, children were treated as small adults), adolescence, the newer stage of <b>emerging adulthood</b> (roughly 18 to 29: exploring identity before settling), middle adulthood (often the "sandwich generation" caring for both children and parents), and later life (retirement, loss, and preparing for death).</p>`,
        `<p>Life-course research (Glen Elder's <i>Children of the Great Depression</i>) emphasizes timing (when in life an event hits), linked lives (your life is tied to others'), and historical context. Jeffrey Arnett's "emerging adulthood" is debated: critics argue it describes middle-class young adults who can afford exploration, while working-class young adults often take on adult roles earlier out of necessity.</p>`,
      ],
      remember: 'Anticipatory = before the role. Resocialization = REset your habits. Total institution = Total control.',
    },
  ],
  flashcards: [
    { front: 'Agents of socialization', back: 'People, groups and institutions that teach culture: family, peers, school, media, religion, work, government.' },
    { front: 'Most important agent of socialization', back: 'The family, especially in early childhood.' },
    { front: 'Peer group', back: 'People of roughly the same age and status; strongest influence in adolescence.' },
    { front: 'Anticipatory socialization', back: 'Learning the norms of a role before actually taking it on.' },
    { front: 'Resocialization', back: 'Unlearning old norms and behaviors and learning new ones.' },
    { front: 'Total institution', back: 'Goffman: a place that isolates people from society and controls all of life (prison, boot camp).' },
    { front: 'Degradation ceremony', back: 'A ritual that strips away a person\'s old identity, often on entering a total institution.' },
    { front: 'Rite of passage', back: 'A ritual marking a change of status, like graduation or a nursing pinning ceremony.' },
  ],
};

const questions = [
  // nature
  mc('n1', 'nature', 1, 'Babies learn to talk mainly because...', ['people around them talk to them', 'they are born knowing words', 'they read books', 'they hear music'], 0, 'Language is learned through social interaction.'),
  mc('n2', 'nature', 2, 'Socialization is...', ['the lifelong process of learning culture and developing a self', 'only something that happens in childhood', 'making friends at parties', 'a genetic process'], 0, 'Socialization continues throughout life.'),
  mc('n3', 'nature', 2, 'Sociologists generally emphasize which side of the nature-nurture debate?', ['nurture (social environment)', 'nature (genes only)', 'neither', 'astrology'], 0, 'Sociology stresses social influences while recognizing biology plays a role.'),
  mc('n4', 'nature', 3, 'What did Harlow\'s studies of infant monkeys show?', ['infants need comfort and contact, not just food', 'infants prefer whichever mother provides food', 'monkeys raised alone develop normally', 'nature matters more than nurture in all cases'], 0, 'Infant monkeys clung to the cloth mother even though the wire mother had the bottle.'),
  mc('n5', 'nature', 3, 'Genie learned many words after her rescue but never mastered grammar. This supports the idea of...', ['a critical period for language development', 'the looking-glass self', 'total institutions', 'cultural relativism'], 0, 'Missing early exposure appears to limit later language learning.'),
  mc('n6', 'nature', 3, 'Children adopted early from understaffed Romanian orphanages recovered more fully than those adopted later. This suggests that...', ['timing of social contact in early life matters for development', 'genes completely determine development', 'socialization only happens at school', 'isolation has no lasting effect'], 0, 'Early caregiving has lasting effects, consistent with sensitive periods.', ['apply']),
  mc('n7', 'nature', 4, 'Epigenetics complicates the nature-nurture debate because it shows that...', ['social experiences can change how genes are expressed', 'genes never change their activity', 'culture is inherited through DNA', 'socialization has no biological effects'], 0, 'Environment can switch gene expression on or off, so nature and nurture interact.'),
  // theories
  mc('t1', 'theories', 1, 'When you decide you are funny because people laugh at your jokes, other people are acting like a...', ['mirror', 'wall', 'teacher\'s grade book', 'clock'], 0, 'Cooley\'s looking-glass self: others\' reactions are a mirror.'),
  mc('t2', 'theories', 2, 'Who developed the concept of the looking-glass self?', ['Charles Horton Cooley', 'George Herbert Mead', 'Sigmund Freud', 'Jean Piaget'], 0, 'Cooley introduced the looking-glass self in 1902.'),
  mc('t3', 'theories', 2, 'In Mead\'s play stage, children...', ['pretend to be one other person at a time', 'understand the rules of complex team games', 'only imitate without understanding', 'reason about abstract justice'], 0, 'The play stage involves taking the role of one significant other.'),
  mc('t4', 'theories', 3, 'A 9-year-old playing second base knows what the pitcher, the batter and the runner are likely to do. In Mead\'s terms, she has reached the...', ['game stage', 'play stage', 'preparatory stage', 'formal operational stage'], 0, 'Taking many roles at once and following group rules marks the game stage.', ['apply']),
  mc('t5', 'theories', 3, 'Mead\'s "generalized other" refers to...', ['the attitudes and expectations of society as a whole', 'a child\'s parents', 'the spontaneous part of the self', 'a stranger on the street'], 0, 'The generalized other is the internalized expectations of the wider community.'),
  mc('t6', 'theories', 3, 'Jordan thinks his coworkers see him as lazy, so he starts to feel ashamed and doubts himself, even though they actually think he is fine. Cooley would say...', ['his self-image rests on his perceptions of others\' judgments, even if those perceptions are wrong', 'his id is in control', 'he is in Piaget\'s preoperational stage', 'he is experiencing resocialization'], 0, 'The looking-glass self depends on how we imagine others see us.', ['apply']),
  mc('t7', 'theories', 2, 'In Freud\'s theory, the part of the personality that acts as our conscience is the...', ['superego', 'id', 'ego', 'generalized other'], 0, 'The superego holds internalized norms.'),
  mc('t8', 'theories', 3, 'A child insists a tall, thin glass holds more juice than a short, wide glass with the same amount. In Piaget\'s terms, the child has not yet mastered conservation and is likely in the...', ['preoperational stage', 'formal operational stage', 'concrete operational stage', 'game stage'], 0, 'Conservation develops in the concrete operational stage (about 7 to 11).', ['apply']),
  mc('t9', 'theories', 3, 'Carol Gilligan criticized Kohlberg because...', ['his research was based only on boys, and he overlooked an ethic of care', 'he ignored childhood', 'he studied monkeys', 'he said morality is innate'], 0, 'Gilligan argued women often reason through care and relationships.'),
  mc('t10', 'theories', 3, 'According to Erikson, the main challenge of adolescence is...', ['identity vs. role confusion', 'trust vs. mistrust', 'integrity vs. despair', 'generativity vs. stagnation'], 0, 'Teens work out who they are.'),
  mc('t11', 'theories', 3, 'A teen decides not to shoplift only because she might get caught. In Kohlberg\'s scheme, this reasoning is...', ['preconventional', 'conventional', 'postconventional', 'formal operational'], 0, 'Avoiding punishment is the preconventional level.', ['apply']),
  mc('t12', 'theories', 3, 'A 70-year-old looks back on life with acceptance and a sense of meaning. Erikson would say he has resolved...', ['integrity vs. despair', 'industry vs. inferiority', 'intimacy vs. isolation', 'autonomy vs. shame'], 0, 'Integrity vs. despair is the final stage of later life.', ['apply']),
  sata('t13', 'theories', 3, 'Which are among Mead\'s ideas? Select all that apply.', ['the "I" and the "me"', 'the generalized other', 'the play and game stages', 'the id and superego', 'the ethic of care'], [0, 1, 2], 'Id and superego are Freud\'s; ethic of care is Gilligan\'s.'),
  mc('t14', 'theories', 4, 'Mead\'s ideas were mostly published...', ['after his death, from his students\' lecture notes', 'in a single best-selling textbook he wrote', 'as a series of monkey experiments', 'as part of Freud\'s work'], 0, 'Mind, Self, and Society (1934) was compiled from students\' notes.'),
  // agents
  mc('a1', 'agents', 1, 'Who usually teaches us the most when we are very young?', ['our family', 'our coworkers', 'the government', 'strangers'], 0, 'The family is the first and most important agent of socialization.'),
  mc('a2', 'agents', 2, 'Which agent of socialization is usually most influential during adolescence?', ['peers', 'the workplace', 'the government', 'religion'], 0, 'Peer groups gain influence in the teen years.'),
  mc('a3', 'agents', 2, 'Learning a role before you actually take it on is...', ['anticipatory socialization', 'resocialization', 'a degradation ceremony', 'the looking-glass self'], 0, 'Anticipatory socialization prepares us for future roles.'),
  mc('a4', 'agents', 3, 'A nursing student practicing patient care during clinical rotations before graduation is going through...', ['anticipatory socialization', 'resocialization', 'a total institution', 'cultural lag'], 0, 'She is learning the professional role ahead of time.', ['apply']),
  mc('a5', 'agents', 3, 'A new Army recruit has his head shaved, receives a uniform and a number, and must follow a strict schedule with others. Goffman would call boot camp a...', ['total institution', 'primary group', 'subculture', 'reference group'], 0, 'Total institutions control every aspect of residents\' lives.', ['apply']),
  mc('a6', 'agents', 3, 'The process of unlearning old norms and learning new ones, as when someone enters prison, is...', ['resocialization', 'anticipatory socialization', 'the play stage', 'primary socialization'], 0, 'Resocialization involves a sharp break with past behavior.'),
  mc('a7', 'agents', 3, 'Schools teach reading and math, but also teach children to be on time, wait their turn and obey authority. These unofficial lessons are the...', ['hidden curriculum', 'manifest curriculum', 'generalized other', 'looking-glass self'], 0, 'The hidden curriculum is the unstated lessons schools teach.', ['apply']),
  mc('a8', 'agents', 3, 'Annette Lareau found that middle-class parents tend to practice "concerted cultivation," which means...', ['organizing children\'s activities and teaching them to negotiate with institutions', 'letting children play freely without structure', 'stressing obedience to authority above all', 'sending children to work early'], 0, 'Concerted cultivation builds skills that institutions reward.'),
  mc('a9', 'agents', 2, 'A ritual that marks a change in status, like graduation or a nursing pinning ceremony, is a...', ['rite of passage', 'degradation ceremony', 'folkway', 'total institution'], 0, 'Rites of passage mark transitions.'),
  sata('a10', 'agents', 3, 'Which are examples of total institutions? Select all that apply.', ['a maximum-security prison', 'military boot camp', 'a locked psychiatric hospital', 'a public high school', 'a shopping mall'], [0, 1, 2], 'Total institutions isolate residents and control all of daily life.'),
  mc('a11', 'agents', 3, 'Garfinkel\'s term for a ritual that strips away a person\'s former identity is a...', ['degradation ceremony', 'rite of passage', 'hidden curriculum', 'role exit'], 0, 'Degradation ceremonies humiliate and reset identity.'),
  mc('a12', 'agents', 3, 'A 42-year-old caring for both her teenage kids and her aging mother is part of the...', ['sandwich generation', 'emerging adulthood stage', 'game stage', 'generalized other'], 0, 'The sandwich generation is caught between caring for children and parents.', ['apply']),
  mc('a13', 'agents', 4, 'Glen Elder\'s life-course research emphasizes...', ['the timing of events, linked lives and historical context', 'only genetic influences', 'that childhood has no lasting effects', 'Freud\'s id and ego'], 0, 'Elder showed how historical events like the Great Depression shaped lives differently by age.'),
];

export default extend({
  id: 'socialization',
  title: 'Socialization',
  intro: 'How we become who we are: nature and nurture, the theorists who explained the self, the agents that teach us, and how socialization continues for life.',
  lessons: [nature, theories, agents],
  questions,
  glossary: [
    { term: 'socialization', say: 'soh-shuh-luh-ZAY-shun', def: 'Learning culture and developing a self.', lesson: 'nature' },
    { term: 'Harlow', say: 'HAR-loh', def: 'Harry Harlow, who studied infant monkeys and contact comfort.', lesson: 'nature' },
    { term: 'looking-glass self', say: 'LOOK-ing glass SELF', def: 'Cooley: self-image from imagined judgments of others.', lesson: 'theories' },
    { term: 'generalized other', say: 'JEN-er-uh-lyzd UH-ther', def: 'Mead: society\'s overall expectations.', lesson: 'theories' },
    { term: 'superego', say: 'soo-per-EE-goh', def: 'Freud: conscience; internalized norms.', lesson: 'theories' },
    { term: 'Piaget', say: 'pee-uh-ZHAY', def: 'Jean Piaget, who described cognitive stages.', lesson: 'theories' },
    { term: 'Erikson', say: 'AIR-ik-sun', def: 'Erik Erikson, who described eight life stages.', lesson: 'theories' },
    { term: 'Kohlberg', say: 'KOLE-berg', def: 'Lawrence Kohlberg, who described stages of moral reasoning.', lesson: 'theories' },
    { term: 'anticipatory socialization', say: 'an-TIS-ih-puh-tor-ee soh-shuh-luh-ZAY-shun', def: 'Learning a role before taking it on.', lesson: 'agents' },
    { term: 'total institution', say: 'TOH-tul in-stih-TOO-shun', def: 'Goffman: a place that controls all of residents\' lives.', lesson: 'agents' },
  ],
}, more);
