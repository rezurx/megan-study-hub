// Unit 13: Education and Religion (Benokraitis SOC 7e ch. 13; OpenStax 3e ch. 15 and 16).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/edurel.js';

const education = {
  id: 'education',
  title: 'Education',
  summary: 'Schools teach more than reading and math. They also sort students, pass on culture and can reproduce inequality.',
  objectives: [
    'Describe manifest and latent functions of education.',
    'Explain the hidden curriculum, tracking and credentialism from a conflict view.',
    'Explain the self-fulfilling prophecy and the Pygmalion effect.',
    'Describe inequality in U.S. education, including school funding and the achievement gap.',
  ],
  sections: [
    {
      id: 'edu-theories',
      title: 'What schools do: three perspectives',
      levels: [
        `<p>School teaches you to read, write and do math. But it also teaches you to sit still, raise your hand, be on time and get along with others. Some kids get put in faster or slower groups, and that can change how far they go.</p>`,
        `<p><b>Education</b> is the social institution that formally teaches knowledge, skills and values.</p>
         <ul><li><b>Functionalists</b>: schools teach skills (a <b>manifest function</b>), pass on culture, prepare people for jobs, and integrate diverse students. <b>Latent functions</b> include child care, keeping young people out of the job market, and a place to make friends and find partners.</li>
         <li><b>Conflict theorists</b>: schools reproduce inequality. <b>Tracking</b> puts students in different programs (honors vs. basic), often by class and race. The <b>hidden curriculum</b> teaches obedience. <b>Credentialism</b> means jobs demand more degrees than the work really requires.</li>
         <li><b>Symbolic interactionists</b>: teacher expectations shape student performance through a <b>self-fulfilling prophecy</b>.</li></ul>`,
        `<p><b>Functionalist</b>: manifest functions (transmitting knowledge and skills, <b>cultural transmission</b>, social integration, <b>sorting</b> students into roles by talent, innovation). Latent functions (child care, delaying entry into the labor market, building networks, matchmaking).</p>
         <p><b>Conflict</b></p>
         <ul><li><b>Hidden curriculum</b>: obedience, punctuality, competition, respect for authority, which prepare working-class students for subordinate jobs (Samuel Bowles and Herbert Gintis's <b>correspondence principle</b>: school organization mirrors the workplace).</li>
         <li><b>Tracking</b> (ability grouping): lower tracks receive less demanding instruction; disproportionately low-income and minority students; can lock in disadvantage.</li>
         <li><b>Credentialism</b> (Randall Collins): rising degree requirements protect higher-status groups and raise the cost of entry (a bachelor's degree now required for jobs that once needed a high school diploma).</li>
         <li><b>Cultural capital</b> (Bourdieu): schools reward the language, tastes and habits of middle- and upper-class families.</li></ul>
         <p><b>Symbolic interactionist</b></p>
         <ul><li><b>Self-fulfilling prophecy</b> / <b>Pygmalion effect</b>: Robert Rosenthal and Lenore Jacobson (1968) told teachers that randomly chosen students were "bloomers"; those students showed larger IQ gains, apparently because teachers treated them differently.</li>
         <li><b>Labeling</b> of students ("gifted," "troublemaker") shapes identity and outcomes.</li></ul>
         <p><b>Feminist</b>: gendered expectations in subjects (math, nursing), Title IX, and women now earning most college degrees.</p>`,
        `<p>Replications of the Pygmalion study found smaller effects than the original, concentrated in early grades and among students from stigmatized groups. Research on "stereotype threat" (Claude Steele) shows that reminding students of a negative stereotype about their group can lower test performance, while brief "belonging" interventions can narrow gaps.</p>`,
      ],
      remember: 'Functionalists: schools Sort and Socialize. Conflict: schools Stack the deck (tracking, credentials). Interactionists: Self-fulfilling prophecy.',
    },
    {
      id: 'edu-inequality',
      title: 'Inequality in American education',
      levels: [
        `<p>Some schools have new books, computers and lots of teachers. Others have old books and crowded classrooms. Often that depends on how much money families in the neighborhood have.</p>`,
        `<ul><li><b>School funding</b>: much of public school money comes from local property taxes, so wealthy areas have better-funded schools.</li>
         <li><b>Achievement gap</b>: differences in test scores and graduation rates by income and race.</li>
         <li><b>Segregation</b>: many schools are still highly segregated by race and income.</li>
         <li><b>College costs</b> and <b>student debt</b> limit who can attend and finish college.</li>
         <li><b>Community colleges</b> provide open access and affordable training, including many nursing programs.</li></ul>`,
        `<ul><li><b>Funding</b>: reliance on local property taxes produces large spending gaps between districts; state formulas only partly offset them.</li>
         <li><b>Coleman Report</b> (1966): family background and peers mattered more for achievement than school resources, which fueled debate about how much schools can equalize.</li>
         <li><b>Achievement and opportunity gaps</b>: linked to family income, neighborhood poverty, school quality and summer learning loss (students from low-income families lose more over the summer).</li>
         <li><b>Resegregation</b>: many districts became more segregated after court desegregation orders ended.</li>
         <li><b>School choice</b>: charter schools and vouchers, debated for effects on equity.</li>
         <li><b>Higher education</b>: the college wage premium makes degrees valuable, but rising tuition and student debt (well over $1.5 trillion nationally) limit access. <b>First-generation students</b> face extra hurdles. Community colleges enroll a large share of low-income and minority students; transfer and completion rates are key equity issues.</li>
         <li><b>Gender</b>: women now earn the majority of bachelor's degrees, though fields remain segregated (nursing about 90% women; engineering mostly men).</li></ul>`,
        `<p>Research using lottery-based admission to charter schools finds wide variation, with some urban "no excuses" charters producing large test gains and others none. The Tennessee STAR experiment (randomly assigning K-3 students to small or regular classes) found lasting benefits from small classes, especially for Black and low-income students.</p>`,
      ],
      remember: 'Property taxes fund schools, so a rich ZIP code buys a richer school.',
    },
  ],
  flashcards: [
    { front: 'Manifest vs. latent functions of education', back: 'Manifest: teaching skills, passing on culture. Latent: child care, delaying job entry, making friends and partners.' },
    { front: 'Hidden curriculum', back: 'Unstated lessons schools teach: obedience, punctuality, competition, respect for authority.' },
    { front: 'Tracking', back: 'Placing students in different programs by perceived ability; can reproduce inequality.' },
    { front: 'Credentialism', back: 'Emphasizing degrees and credentials beyond what a job actually requires.' },
    { front: 'Self-fulfilling prophecy (education)', back: 'Teacher expectations shape student performance (Pygmalion effect).' },
    { front: 'Correspondence principle', back: 'Bowles and Gintis: school organization mirrors the workplace, preparing students for their class position.' },
    { front: 'Coleman Report', back: '1966 study finding family background mattered more than school resources for achievement.' },
    { front: 'Cultural capital', back: 'Bourdieu: tastes, language and habits that schools reward, mostly from higher-class families.' },
  ],
};

const religion = {
  id: 'religion',
  title: 'Religion',
  summary: 'Every society has religion in some form. Durkheim, Marx and Weber each explained what religion does for society.',
  objectives: [
    'Define religion and distinguish sacred and profane.',
    'Explain Durkheim\'s, Marx\'s and Weber\'s views of religion.',
    'Distinguish ecclesia, church, denomination, sect and cult (new religious movement).',
    'Describe secularization, fundamentalism and civil religion, and religion in the U.S.',
  ],
  sections: [
    {
      id: 'rel-theories',
      title: 'Durkheim, Marx and Weber on religion',
      levels: [
        `<p>Every society has beliefs about what is holy and special. Religion brings people together, gives life meaning and helps people through hard times. One thinker also said religion can keep poor people from fighting for a better life.</p>`,
        `<p><b>Religion</b> is a system of beliefs and practices about the <b>sacred</b> that unites people into a community.</p>
         <ul><li><b>Émile Durkheim</b> (functionalist): religion separates the <b>sacred</b> (holy, set apart, treated with awe) from the <b>profane</b> (ordinary, everyday). Religion brings people together, gives life meaning and supports social norms.</li>
         <li><b>Karl Marx</b> (conflict): religion is the "<b>opium of the people</b>." It eases suffering but distracts the poor from injustice and supports the powerful.</li>
         <li><b>Max Weber</b>: religion can cause social change. In <i>The Protestant Ethic and the Spirit of Capitalism</i>, he argued that Calvinist beliefs about hard work and saving helped capitalism grow.</li></ul>`,
        `<p><b>Durkheim</b> (<i>The Elementary Forms of Religious Life</i>, 1912)</p>
         <ul><li><b>Sacred vs. profane</b>; <b>rituals</b> (ceremonies that bind people) and <b>collective effervescence</b> (the energy of shared ritual).</li>
         <li>Functions: social cohesion, social control (moral norms), meaning and purpose, emotional support, and rites of passage.</li>
         <li>In worshiping the sacred, groups are in a sense worshiping society itself.</li></ul>
         <p><b>Marx</b>: religion as <b>ideology</b> that legitimizes inequality ("divine right" of kings; promising reward in the afterlife). Counterexamples: <b>liberation theology</b> in Latin America and Black churches in the civil rights movement used religion to challenge injustice.</p>
         <p><b>Weber</b>: the <b>Protestant ethic</b>: Calvinist belief in <b>predestination</b> created anxiety; worldly success and disciplined, ascetic work came to be seen as signs of salvation, encouraging reinvestment that fueled capitalism. Religion as an independent cause of social change, not only a reflection of economics.</p>
         <p><b>Feminist</b>: most world religions have been patriarchal (male clergy and leadership), though women are often the most active participants. <b>Symbolic interactionist</b>: how religious symbols, rituals and identities are given meaning in everyday life.</p>`,
        `<p>Peter Berger described religion as a "sacred canopy" that makes a society's order feel cosmically meaningful; he later reversed his own earlier prediction of global secularization, noting that most of the world was becoming more religious, not less. Research on religion and health finds regular attendance associated with lower mortality and depression, likely through social support, though causation is debated.</p>`,
      ],
      remember: 'Durkheim = religion Draws people together. Marx = religion is a drug (opium). Weber = religion can drive change (Protestant ethic).',
    },
    {
      id: 'rel-org',
      title: 'Religious organizations and trends',
      levels: [
        `<p>Some religious groups are huge and old. Some are small and new. Today, more Americans say they don't belong to any religion than in the past, but religion is still important to many people.</p>`,
        `<p><b>Types of religious organizations</b>:</p>
         <ul><li><b>Ecclesia</b>: a state religion that includes most people in a society (the Church of England historically).</li>
         <li><b>Church</b>: a large, established religious body well integrated into society.</li>
         <li><b>Denomination</b>: a church that is independent of the state and accepts religious diversity (Methodists, Baptists).</li>
         <li><b>Sect</b>: a smaller group that has broken away from a larger religion and is more strict.</li>
         <li><b>Cult</b> or <b>new religious movement</b>: a new religion with new beliefs, often led by a charismatic leader.</li></ul>
         <p><b>Secularization</b>: the decline of religion's influence in society. <b>Fundamentalism</b>: strict adherence to traditional beliefs and literal readings of scripture.</p>`,
        `<ul><li><b>Church-sect typology</b> (Ernst Troeltsch, H. Richard Niebuhr): <b>ecclesia</b> → <b>church/denomination</b> (formal, trained clergy, accommodates society) vs. <b>sect</b> (informal, emotional worship, lay leadership, tension with society). Sects that grow often become denominations.</li>
         <li><b>New religious movement (cult)</b>: new or unconventional beliefs; strong tension with society; many fade, a few become major religions (Christianity began as one).</li>
         <li><b>Secularization</b>: declining influence of religion on public institutions and individual belief. In the U.S., the "<b>nones</b>" (religiously unaffiliated) rose to roughly 28% of adults by the 2020s, but many still believe in God or a higher power.</li>
         <li><b>Religious revival and fundamentalism</b>: growth of evangelical and conservative movements; religious nationalism globally.</li>
         <li><b>Civil religion</b> (Robert Bellah): quasi-religious national beliefs and rituals ("In God We Trust," the Pledge, presidential oaths, Memorial Day).</li>
         <li><b>Religion in the U.S.</b>: largely Christian, with growing religious diversity (Muslim, Hindu, Buddhist communities); high religiosity compared with other wealthy nations; church attendance tied to region (higher in the South), age and politics.</li>
         <li><b>Megachurches</b> (2,000+ weekly attendees) and <b>electronic religion</b> (televangelism, streaming services).</li></ul>`,
        `<p>Rational choice theories of religion (Rodney Stark, Roger Finke) treat congregations as competing in a "religious marketplace"; they argue religious pluralism and no state church explain high U.S. religiosity, while state monopolies (as in parts of Europe) breed lazy churches and low participation. Critics question how well market models fit belief and identity.</p>`,
      ],
      remember: 'Big to small, old to new: Ecclesia, Church, Denomination, Sect, Cult (new religious movement).',
    },
  ],
  flashcards: [
    { front: 'Sacred vs. profane', back: 'Durkheim: sacred is holy and set apart; profane is ordinary and everyday.' },
    { front: 'Durkheim on religion', back: 'Religion unites people, reinforces norms and gives meaning (functionalist).' },
    { front: '"Opium of the people"', back: 'Marx: religion eases suffering but distracts from injustice and supports the powerful.' },
    { front: 'Protestant ethic', back: 'Weber: Calvinist beliefs about disciplined work and saving helped spark capitalism.' },
    { front: 'Denomination', back: 'A religious body independent of the state that accepts religious diversity.' },
    { front: 'Sect', back: 'A smaller, stricter group that broke away from a larger religion.' },
    { front: 'Cult / new religious movement', back: 'A new religion with novel beliefs, often led by a charismatic leader.' },
    { front: 'Secularization', back: 'The declining influence of religion in society.' },
    { front: 'Civil religion', back: 'Bellah: quasi-religious beliefs and rituals tied to the nation.' },
    { front: 'Ecclesia', back: 'A state religion that includes most members of a society.' },
  ],
};

const questions = [
  // education
  mc('d1', 'education', 1, 'Besides reading and math, school also teaches kids to...', ['be on time and follow rules', 'drive cars', 'pay taxes', 'vote'], 0, 'These unofficial lessons are the hidden curriculum.'),
  mc('d2', 'education', 2, 'Placing students in different programs (honors, regular, basic) by perceived ability is...', ['tracking', 'credentialism', 'secularization', 'the hidden curriculum'], 0, 'Tracking sorts students into ability groups.'),
  mc('d3', 'education', 2, 'Which is a latent function of education?', ['providing child care while parents work', 'teaching reading', 'teaching math', 'teaching history'], 0, 'Child care is an unintended function.'),
  mc('d4', 'education', 3, 'A job posting for a receptionist requires a bachelor\'s degree, though the work has not changed from when a high school diploma was enough. This is...', ['credentialism', 'tracking', 'the Pygmalion effect', 'cultural transmission'], 0, 'Credentialism raises degree requirements beyond job needs.', ['apply']),
  mc('d5', 'education', 3, 'A teacher expects a student to struggle, gives her less attention, and the student\'s grades drop. This is a...', ['self-fulfilling prophecy', 'manifest function', 'correspondence principle', 'secularization'], 0, 'Expectations shaped behavior and outcomes.', ['apply']),
  mc('d6', 'education', 3, 'In Rosenthal and Jacobson\'s study, students whom teachers were told would "bloom"...', ['showed larger gains, though they were chosen at random', 'did worse than others', 'were actually the smartest students', 'dropped out'], 0, 'Teacher expectations alone produced differences.'),
  mc('d7', 'education', 3, 'Bowles and Gintis argued that schools mirror the workplace, teaching working-class students obedience for future low-level jobs. This is the...', ['correspondence principle', 'Pygmalion effect', 'Coleman Report', 'Thomas theorem'], 0, 'Conflict theorists see school as preparing students for their class position.'),
  mc('d8', 'education', 3, 'Students in a wealthy suburb have new laptops and small classes, while a nearby poor district has outdated books, largely because of differences in local property taxes. This illustrates...', ['funding inequality in public education', 'credentialism', 'the hidden curriculum', 'civil religion'], 0, 'Local property tax funding creates resource gaps.', ['apply']),
  mc('d9', 'education', 3, 'Which perspective emphasizes that schools reproduce class inequality through tracking and the hidden curriculum?', ['conflict', 'functionalist', 'symbolic interactionist', 'rational choice'], 0, 'Conflict theory focuses on how schools maintain inequality.'),
  mc('d10', 'education', 3, 'A middle-class student knows how to talk to professors, ask for extensions and navigate financial aid because her parents taught her. Bourdieu would call this...', ['cultural capital', 'credentialism', 'tracking', 'the second shift'], 0, 'Cultural capital is rewarded by schools.', ['apply']),
  mc('d11', 'education', 3, 'The 1966 Coleman Report concluded that student achievement depended most on...', ['family background and peers', 'school buildings', 'teacher salaries alone', 'class size alone'], 0, 'Coleman found family background mattered more than school resources.'),
  sata('d12', 'education', 3, 'Which are manifest functions of education? Select all that apply.', ['teaching knowledge and skills', 'transmitting culture', 'preparing students for jobs', 'matchmaking'], [0, 1, 2], 'Matchmaking is a latent function.'),
  mc('d13', 'education', 2, 'Schools passing on a society\'s values, history and language to the next generation is called...', ['cultural transmission', 'credentialism', 'tracking', 'secularization'], 0, 'Cultural transmission is a functionalist emphasis.'),
  mc('d14', 'education', 4, 'Claude Steele\'s research on "stereotype threat" found that...', ['reminding students of a negative stereotype about their group can lower their test performance', 'stereotypes improve performance', 'stereotypes have no effect', 'only teachers are affected by stereotypes'], 0, 'Situational cues can depress performance.'),
  // religion
  mc('r1', 'religion', 1, 'Religion often helps people...', ['feel connected and find meaning', 'stop eating', 'learn chemistry', 'avoid all rules'], 0, 'Religion builds community and meaning.'),
  mc('r2', 'religion', 2, 'Durkheim divided the world into the sacred and the...', ['profane', 'secular state', 'proletariat', 'periphery'], 0, 'The profane is ordinary, everyday life.'),
  mc('r3', 'religion', 2, 'Who called religion the "opium of the people"?', ['Karl Marx', 'Émile Durkheim', 'Max Weber', 'Robert Bellah'], 0, 'Marx saw religion as soothing but distracting from injustice.'),
  mc('r4', 'religion', 2, 'Weber\'s The Protestant Ethic and the Spirit of Capitalism argued that...', ['Calvinist beliefs encouraged hard work and saving that helped capitalism grow', 'religion is only a distraction', 'religion has no effect on the economy', 'capitalism created Protestantism'], 0, 'Weber showed ideas can drive economic change.'),
  mc('r5', 'religion', 3, 'A wedding ring, a cross or a prayer rug treated with special reverence are examples of what Durkheim called the...', ['sacred', 'profane', 'secular', 'ecclesia'], 0, 'Sacred objects are set apart and treated with awe.', ['apply']),
  mc('r6', 'religion', 3, 'A sociologist notes that a church teaches the poor to accept their lot because they will be rewarded in heaven, which discourages protest. This is a ___ view.', ['conflict (Marxist)', 'functionalist', 'Weberian', 'symbolic interactionist'], 0, 'Marx argued religion legitimizes inequality.', ['apply']),
  mc('r7', 'religion', 3, 'After a tornado, a town gathers at a candlelight vigil and feels a strong sense of unity. Durkheim would emphasize religion\'s function of...', ['promoting social cohesion', 'causing secularization', 'legitimizing class rule', 'creating sects'], 0, 'Shared ritual builds solidarity (collective effervescence).', ['apply']),
  mc('r8', 'religion', 3, 'A small group breaks away from a large denomination because it thinks the denomination has become too worldly, and adopts stricter rules. This is a...', ['sect', 'ecclesia', 'denomination', 'civil religion'], 0, 'Sects split off and are stricter.', ['apply']),
  mc('r9', 'religion', 3, 'Methodists, Presbyterians and Baptists in the U.S. are examples of...', ['denominations', 'ecclesiae', 'cults', 'sects'], 0, 'Denominations are independent of the state and accept pluralism.'),
  mc('r10', 'religion', 3, 'Reciting "one nation, under God" in the Pledge of Allegiance and "In God We Trust" on money are examples of...', ['civil religion', 'fundamentalism', 'secularization', 'a sect'], 0, 'Bellah\'s civil religion blends national and religious symbols.', ['apply']),
  mc('r11', 'religion', 3, 'The declining influence of religion on social institutions and public life is...', ['secularization', 'fundamentalism', 'civil religion', 'ecclesia'], 0, 'Secularization describes religion\'s shrinking role.'),
  mc('r12', 'religion', 3, 'Black churches organizing the civil rights movement challenge which view of religion?', ['Marx\'s view that religion always supports the powerful', 'Durkheim\'s view that religion unites people', 'Weber\'s view that religion can drive change', 'Bellah\'s civil religion'], 0, 'Religion can also inspire resistance to injustice.'),
  sata('r13', 'religion', 3, 'Which are functions of religion according to functionalists? Select all that apply.', ['social cohesion', 'social control', 'providing meaning and purpose', 'emotional support in crises', 'causing class conflict'], [0, 1, 2, 3], 'Class conflict is a conflict theory emphasis.'),
  mc('r14', 'religion', 2, 'Americans who say they have no religious affiliation are often called...', ['"nones"', '"sects"', '"ecclesiae"', '"profanes"'], 0, 'The "nones" have grown to roughly a quarter or more of U.S. adults.'),
  mc('r15', 'religion', 4, 'Rational choice theorists such as Stark and Finke argue that U.S. religiosity is high because...', ['many religious groups compete in an open "religious marketplace"', 'the U.S. has a state church', 'Americans are less educated', 'secularization is complete'], 0, 'Competition among congregations is said to keep participation high.'),
];

export default extend({
  id: 'edurel',
  title: 'Education and Religion',
  intro: 'What schools teach beyond the textbook, how education can widen or narrow inequality, and what Durkheim, Marx and Weber said religion does for society.',
  lessons: [education, religion],
  questions,
  glossary: [
    { term: 'credentialism', say: 'kruh-DEN-shul-iz-um', def: 'Overemphasis on degrees for jobs.', lesson: 'education' },
    { term: 'Pygmalion effect', say: 'pig-MAY-lee-un ih-FEKT', def: 'Expectations raising performance.', lesson: 'education' },
    { term: 'Bourdieu', say: 'boor-DYUH', def: 'Pierre Bourdieu, who described cultural capital.', lesson: 'education' },
    { term: 'sacred', say: 'SAY-krid', def: 'Holy, set apart, treated with awe.', lesson: 'religion' },
    { term: 'profane', say: 'proh-FAYN', def: 'Ordinary, everyday.', lesson: 'religion' },
    { term: 'ecclesia', say: 'ih-KLEE-zee-uh', def: 'A state religion.', lesson: 'religion' },
    { term: 'denomination', say: 'dih-nom-ih-NAY-shun', def: 'A church independent of the state.', lesson: 'religion' },
    { term: 'secularization', say: 'sek-yuh-ler-ih-ZAY-shun', def: 'Decline of religion\'s influence.', lesson: 'religion' },
    { term: 'predestination', say: 'pree-des-tuh-NAY-shun', def: 'Belief that God has already chosen who is saved.', lesson: 'religion' },
  ],
}, more);
