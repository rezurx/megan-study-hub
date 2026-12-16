// Unit 9: Gender and Sexuality (Benokraitis SOC 7e ch. 9; OpenStax 3e ch. 12).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/gender.js';

const genderBasics = {
  id: 'basics',
  title: 'Sex, gender and gender socialization',
  summary: 'Sex refers to biology; gender is the social meaning attached to it. We learn gender from birth.',
  objectives: [
    'Distinguish sex, gender, gender identity and gender expression.',
    'Explain gender roles, gender stereotypes and gender socialization.',
    'Describe how agents of socialization teach gender.',
    'Apply functionalist, conflict, feminist and interactionist perspectives to gender.',
  ],
  sections: [
    {
      id: 'sex-gender',
      title: 'Sex versus gender',
      levels: [
        `<p>Your body is one thing. The ideas people have about how boys and girls "should" act are another. Blue for boys and pink for girls isn't from our bodies; people made that up. (A hundred years ago, pink was often called a boy's color!)</p>`,
        `<ul><li><b>Sex</b>: biological traits such as chromosomes, hormones and reproductive organs (female, male, intersex).</li>
         <li><b>Gender</b>: the social and cultural expectations about how women and men should think and behave (feminine, masculine).</li>
         <li><b>Gender identity</b>: a person's internal sense of being a woman, a man, both or neither. <b>Transgender</b> people have a gender identity that differs from the sex assigned at birth; <b>cisgender</b> people's identity matches it.</li>
         <li><b>Gender roles</b>: the behaviors a society expects from women and men.</li>
         <li><b>Gender stereotypes</b>: oversimplified beliefs about what women and men are like ("women are emotional," "men don't cry").</li></ul>`,
        `<ul><li><b>Sex</b>: biological characteristics. <b>Intersex</b> people have reproductive or sexual anatomy that does not fit typical definitions of female or male.</li>
         <li><b>Gender</b>: socially constructed expectations; varies across cultures and time, which shows it is learned (Margaret Mead's studies of New Guinea societies found very different gender patterns).</li>
         <li><b>Gender identity</b> and <b>gender expression</b> (how a person presents gender through clothing, behavior and appearance).</li>
         <li><b>Gender socialization</b>: learning gender through agents: parents (toys, chores, how they talk to sons vs. daughters), peers (policing gender nonconformity), schools (teachers' attention), media (stereotyped portrayals), and religion.</li>
         <li><b>"Doing gender"</b> (Candace West and Don Zimmerman): gender is something we continuously perform in interaction, not just something we have.</li></ul>
         <p><b>Perspectives</b></p>
         <ul><li><b>Functionalist</b> (Talcott Parsons): men fill <b>instrumental</b> roles (breadwinning), women <b>expressive</b> roles (nurturing), which keeps families stable. Criticized as outdated and justifying inequality.</li>
         <li><b>Conflict</b>: gender inequality benefits men and capitalists (unpaid domestic labor).</li>
         <li><b>Feminist</b>: <b>patriarchy</b>, a system in which men dominate, structures institutions. Intersectional feminism examines how race and class shape gender.</li>
         <li><b>Symbolic interactionist</b>: gender is created and reinforced through everyday interaction and language.</li></ul>`,
        `<p>Judith Butler's theory of <b>gender performativity</b> argues that repeated acts produce the appearance of a stable gender, rather than expressing a gender that exists first. Research on hormones and brain differences shows average differences with large overlap, and the "gender similarities hypothesis" (Janet Hyde) found most psychological differences between men and women are small. Health research increasingly separates sex-linked biology (drug metabolism, heart attack presentation) from gendered social factors (care-seeking, caregiving burden).</p>`,
      ],
      remember: 'Sex is biology (between the legs). Gender is social (between the ears and in the culture).',
    },
  ],
  flashcards: [
    { front: 'Sex vs. gender', back: 'Sex: biological traits. Gender: socially constructed expectations for women and men.' },
    { front: 'Gender identity', back: 'A person\'s internal sense of their own gender.' },
    { front: 'Transgender vs. cisgender', back: 'Transgender: identity differs from sex assigned at birth. Cisgender: identity matches it.' },
    { front: 'Gender roles', back: 'Behaviors a society expects of women and men.' },
    { front: 'Gender socialization', back: 'Learning gender norms through family, peers, school, media and religion.' },
    { front: 'Doing gender', back: 'West and Zimmerman: gender is performed in everyday interaction.' },
    { front: 'Patriarchy', back: 'A social system in which men hold most power and authority.' },
    { front: 'Instrumental vs. expressive roles (Parsons)', back: 'Instrumental: task-oriented, breadwinning (men). Expressive: nurturing (women). Criticized by feminists.' },
  ],
};

const inequality = {
  id: 'inequality',
  title: 'Gender inequality',
  summary: 'Gaps in pay, jobs, housework and power persist. Feminism is the movement to close them.',
  objectives: [
    'Describe the gender pay gap and its causes.',
    'Explain occupational sex segregation, the glass ceiling and the glass escalator.',
    'Define the second shift and sexual harassment.',
    'Describe the waves of feminism.',
  ],
  sections: [
    {
      id: 'work-home',
      title: 'Gender at work and at home',
      levels: [
        `<p>Women in the U.S. still earn less money than men, on average. Many jobs are mostly done by women or mostly by men. And after work, women often do more of the cooking, cleaning and childcare at home.</p>`,
        `<ul><li><b>Gender pay gap</b>: women working full time earn about 82 to 84 cents for every dollar men earn.</li>
         <li><b>Occupational sex segregation</b>: women and men work in different jobs (most nurses and teachers are women; most engineers and construction workers are men). Jobs held mostly by women tend to pay less.</li>
         <li><b>Glass ceiling</b>: invisible barriers that keep women from reaching top positions.</li>
         <li><b>Glass escalator</b>: men in female-dominated jobs (like nursing) are often pushed up quickly into leadership.</li>
         <li><b>Second shift</b> (Arlie Hochschild): after a paid workday, women often come home to a second "shift" of housework and childcare.</li>
         <li><b>Sexual harassment</b>: unwelcome sexual advances, requests or conduct at work or school.</li></ul>`,
        `<ul><li><b>Pay gap causes</b>: occupational segregation, fewer hours and career interruptions for caregiving, the <b>motherhood penalty</b> (mothers earn less; fathers often get a <b>fatherhood bonus</b>), devaluation of "women's work," and discrimination. The gap is larger for Black and Hispanic women.</li>
         <li><b>Occupational segregation</b>: "pink-collar" jobs (nursing, childcare, administrative support) are female-dominated and lower paid. When a field becomes more female, its pay tends to fall.</li>
         <li><b>Glass ceiling</b>: women are a small share of Fortune 500 CEOs. <b>Glass cliff</b>: women are more likely to be put in leadership during a crisis, when failure is likely.</li>
         <li><b>Glass escalator</b> (Christine Williams): men in nursing, teaching and social work are tracked toward administration and higher pay; research shows this applies mainly to white men.</li>
         <li><b>Second shift</b> (Hochschild, 1989): employed women did about an extra month of 24-hour days of housework a year. The gap has narrowed but persists, especially in childcare and "mental load."</li>
         <li><b>Sexual harassment</b>: <b>quid pro quo</b> (job benefits in exchange for sexual favors) and <b>hostile environment</b>. The #MeToo movement (2017) brought new attention.</li></ul>
         <p><b>Feminism</b>: belief in social, political and economic equality of the sexes.</p>
         <ul><li><b>First wave</b> (mid-1800s to 1920): property rights and the vote (19th Amendment, 1920).</li>
         <li><b>Second wave</b> (1960s to 1980s): workplace equality, reproductive rights, the Equal Pay Act (1963), Title IX (1972).</li>
         <li><b>Third and fourth waves</b> (1990s onward): intersectionality, diversity of women's experiences, online activism.</li></ul>`,
        `<p>Claudia Goldin (Nobel Prize in economics, 2023) showed that much of today's pay gap comes from "greedy jobs" that reward long, inflexible hours disproportionately; couples often specialize, with one partner (usually the man) taking the greedy job. Paula England's work on the devaluation of care work shows care occupations pay less than their skill requirements predict, which has direct implications for nursing wages.</p>`,
      ],
      remember: 'Glass CEILING blocks women going up. Glass ESCALATOR carries men up in women\'s fields.',
    },
  ],
  flashcards: [
    { front: 'Gender pay gap', back: 'Women working full time earn roughly 82 to 84 cents per dollar earned by men.' },
    { front: 'Occupational sex segregation', back: 'Concentration of women and men in different occupations.' },
    { front: 'Glass ceiling', back: 'Invisible barriers that keep women out of top positions.' },
    { front: 'Glass escalator', back: 'Williams: men in female-dominated jobs are pushed up into leadership.' },
    { front: 'Second shift', back: 'Hochschild: housework and childcare women do after their paid workday.' },
    { front: 'Motherhood penalty', back: 'Mothers earn less than childless women; fathers often get a wage bonus.' },
    { front: 'Quid pro quo vs. hostile environment harassment', back: 'Quid pro quo: benefits for sexual favors. Hostile environment: pervasive unwelcome conduct.' },
    { front: 'Waves of feminism', back: 'First: the vote. Second: workplace and reproductive rights. Third/fourth: intersectionality and online activism.' },
  ],
};

const sexuality = {
  id: 'sexuality',
  title: 'Sexuality',
  summary: 'Sexual orientation, sexual scripts and norms about sexuality are shaped by culture and change over time.',
  objectives: [
    'Define sexual orientation and describe major orientations.',
    'Explain heteronormativity and homophobia.',
    'Describe sexual scripts and the sexual double standard.',
    'Describe how attitudes and laws about same-sex relationships have changed.',
  ],
  sections: [
    {
      id: 'orientation',
      title: 'Sexual orientation and sexual norms',
      levels: [
        `<p>People can fall in love with or be attracted to different kinds of people. Every culture has rules about love and relationships, and those rules have changed a lot over time.</p>`,
        `<ul><li><b>Sexual orientation</b>: a lasting pattern of emotional, romantic and sexual attraction: <b>heterosexual</b> (other sex), <b>homosexual</b> (gay or lesbian), <b>bisexual</b> (more than one gender), <b>asexual</b> (little or no sexual attraction).</li>
         <li><b>Heteronormativity</b>: the assumption that heterosexuality is the normal or only natural orientation.</li>
         <li><b>Homophobia</b>: fear of and hostility toward gay, lesbian or bisexual people.</li>
         <li><b>Sexual double standard</b>: the same sexual behavior is judged more harshly for women than for men.</li></ul>
         <p>Attitudes have changed fast: same-sex marriage became legal nationwide in 2015 (<i>Obergefell v. Hodges</i>).</p>`,
        `<ul><li><b>Sexual orientation</b> is distinct from gender identity. Alfred Kinsey's research (1940s to 1950s) described orientation on a continuum (the Kinsey scale) rather than as two boxes.</li>
         <li><b>Sexual scripts</b> (John Gagnon and William Simon): culturally learned guidelines for who, what, when, where and why of sexual behavior; they vary across cultures and change over time.</li>
         <li><b>Heteronormativity</b> and <b>heterosexism</b> (institutional bias favoring heterosexuals). <b>Homophobia</b> and <b>biphobia</b>.</li>
         <li><b>Sexual double standard</b>: women are judged more harshly than men for the same behavior.</li>
         <li><b>Legal change</b>: <i>Lawrence v. Texas</i> (2003) struck down sodomy laws; <i>Obergefell v. Hodges</i> (2015) legalized same-sex marriage nationwide. Public support for same-sex marriage rose from about a quarter of Americans in the mid-1990s to about 70% by the 2020s.</li>
         <li><b>Queer theory</b>: challenges fixed categories of sexuality and gender and questions what is treated as "normal."</li></ul>
         <p><b>Perspectives</b>: functionalists link sexual norms to family stability and reproduction; conflict theorists show how sexual minorities have been denied rights; interactionists study how sexual identities are labeled and given meaning.</p>`,
        `<p>LGBTQ health disparities (higher rates of depression, substance use and some cancers, and lower rates of preventive care) are explained by the <b>minority stress model</b> (Ilan Meyer): chronic stress from stigma, discrimination and concealment harms health. Nursing guidelines now emphasize asking about sexual orientation and gender identity in inclusive ways because disclosure improves care.</p>`,
      ],
      remember: 'Orientation = who you\'re drawn TO. Gender identity = who you ARE. Separate things.',
    },
  ],
  flashcards: [
    { front: 'Sexual orientation', back: 'An enduring pattern of emotional, romantic and sexual attraction.' },
    { front: 'Heteronormativity', back: 'The assumption that heterosexuality is the normal or only natural orientation.' },
    { front: 'Homophobia', back: 'Fear of and hostility toward gay, lesbian and bisexual people.' },
    { front: 'Sexual double standard', back: 'Judging the same sexual behavior more harshly in women than in men.' },
    { front: 'Sexual scripts', back: 'Culturally learned guidelines for sexual behavior (Gagnon and Simon).' },
    { front: 'Obergefell v. Hodges (2015)', back: 'Supreme Court decision legalizing same-sex marriage nationwide.' },
  ],
};

const questions = [
  // basics
  mc('b1', 'basics', 1, 'The idea that "blue is for boys and pink is for girls" comes from...', ['culture', 'biology', 'genes', 'hormones'], 0, 'Color associations are social, and they have changed over time.'),
  mc('b2', 'basics', 2, 'Gender refers to...', ['social and cultural expectations for women and men', 'biological traits like chromosomes', 'sexual orientation', 'a person\'s age'], 0, 'Gender is socially constructed; sex is biological.'),
  mc('b3', 'basics', 2, 'A person\'s internal sense of being a woman, a man, both or neither is their...', ['gender identity', 'sex', 'sexual orientation', 'gender role'], 0, 'Gender identity is internal.'),
  mc('b4', 'basics', 3, 'Parents give their daughter dolls and a play kitchen and their son trucks and toy tools. This is an example of...', ['gender socialization', 'the glass escalator', 'heteronormativity', 'the second shift'], 0, 'Toys teach gender roles.', ['apply']),
  mc('b5', 'basics', 3, 'Talcott Parsons argued that men fill ___ roles and women fill ___ roles in the family.', ['instrumental; expressive', 'expressive; instrumental', 'primary; secondary', 'achieved; ascribed'], 0, 'Feminists criticized this functionalist view as justifying inequality.'),
  mc('b6', 'basics', 3, 'West and Zimmerman\'s idea of "doing gender" means...', ['gender is continuously performed and reinforced in everyday interaction', 'gender is fixed at birth', 'only women have gender', 'gender is unrelated to culture'], 0, 'Gender is an ongoing accomplishment in interaction.'),
  mc('b7', 'basics', 3, 'Margaret Mead found that gender patterns differed greatly across societies in New Guinea. This suggests gender is...', ['largely learned and culturally variable', 'entirely biological', 'the same everywhere', 'determined by hormones'], 0, 'Cross-cultural variation points to social construction.'),
  mc('b8', 'basics', 3, 'A boy who cries at school is teased and called names by other boys until he stops. His peers are...', ['policing gender norms', 'practicing cultural relativism', 'experiencing the glass escalator', 'showing role exit'], 0, 'Peers enforce gender expectations through informal sanctions.', ['apply']),
  mc('b9', 'basics', 2, 'A system in which men hold most power and authority is called...', ['patriarchy', 'meritocracy', 'bureaucracy', 'matrilineal descent'], 0, 'Feminist theory centers on patriarchy.'),
  mc('b10', 'basics', 4, 'Janet Hyde\'s "gender similarities hypothesis" found that...', ['most psychological differences between men and women are small', 'men and women differ greatly on most traits', 'gender has no social component', 'only biology explains behavior'], 0, 'Distributions overlap heavily for most traits.'),
  // inequality
  mc('i1', 'inequality', 1, 'On average in the U.S., women working full time earn...', ['less than men', 'more than men', 'exactly the same as men', 'nothing'], 0, 'A gender pay gap persists.'),
  mc('i2', 'inequality', 2, 'Invisible barriers that keep women from reaching top positions are called the...', ['glass ceiling', 'glass escalator', 'second shift', 'iron cage'], 0, 'The glass ceiling blocks advancement to the top.'),
  mc('i3', 'inequality', 2, 'Who described the "second shift"?', ['Arlie Hochschild', 'Christine Williams', 'Talcott Parsons', 'Max Weber'], 0, 'Hochschild\'s The Second Shift was published in 1989.'),
  mc('i4', 'inequality', 3, 'Jake is one of few men on a nursing unit and is promoted to unit manager much faster than his equally qualified female coworkers. This illustrates the...', ['glass escalator', 'glass ceiling', 'second shift', 'motherhood penalty'], 0, 'Williams described men rising quickly in female-dominated fields.', ['apply']),
  mc('i5', 'inequality', 3, 'After working a 12-hour shift at the hospital, Keisha comes home and does most of the cooking, laundry and homework help. Hochschild would call this the...', ['second shift', 'glass escalator', 'double consciousness', 'role exit'], 0, 'The second shift is unpaid domestic work after paid work.', ['apply']),
  mc('i6', 'inequality', 3, 'Most registered nurses are women and most engineers are men. This pattern is called...', ['occupational sex segregation', 'the glass escalator', 'heteronormativity', 'horizontal mobility'], 0, 'Occupational segregation concentrates men and women in different jobs.'),
  mc('i7', 'inequality', 3, 'A supervisor tells an employee she will get a promotion if she goes on a date with him. This is ___ sexual harassment.', ['quid pro quo', 'hostile environment', 'glass ceiling', 'second shift'], 0, 'Quid pro quo means "this for that."', ['apply']),
  mc('i8', 'inequality', 3, 'Research shows mothers tend to earn less after having children, while fathers often earn more. These are the...', ['motherhood penalty and fatherhood bonus', 'glass ceiling and glass escalator', 'first and second waves of feminism', 'manifest and latent functions'], 0, 'Parenthood affects women\'s and men\'s pay in opposite directions.'),
  mc('i9', 'inequality', 3, 'The first wave of feminism focused mainly on...', ['women\'s right to vote and property rights', 'online activism', 'intersectionality', 'Title IX'], 0, 'The 19th Amendment (1920) was the first wave\'s major victory.'),
  sata('i10', 'inequality', 3, 'Which help explain the gender pay gap? Select all that apply.', ['occupational segregation', 'career interruptions for caregiving', 'discrimination', 'the devaluation of jobs mostly held by women', 'women being less intelligent'], [0, 1, 2, 3], 'The gap reflects structural factors, not ability.'),
  mc('i11', 'inequality', 3, 'Title IX (1972) and the Equal Pay Act (1963) are achievements of the...', ['second wave of feminism', 'first wave of feminism', 'fourth wave of feminism', 'industrial revolution'], 0, 'The second wave focused on workplace and education equality.'),
  mc('i12', 'inequality', 4, 'Claudia Goldin argues that much of the remaining pay gap comes from...', ['"greedy jobs" that disproportionately reward long, inflexible hours', 'women choosing not to work', 'lower education among women', 'legal pay discrimination only'], 0, 'Couples often split into one greedy job and one flexible job.'),
  // sexuality
  mc('x1', 'sexuality', 1, 'Rules about love and relationships...', ['differ across cultures and change over time', 'are the same everywhere', 'never change', 'come only from biology'], 0, 'Sexual norms are culturally shaped.'),
  mc('x2', 'sexuality', 2, 'The assumption that heterosexuality is the only normal orientation is...', ['heteronormativity', 'homophobia', 'patriarchy', 'the double standard'], 0, 'Heteronormativity treats heterosexuality as the default.'),
  mc('x3', 'sexuality', 2, 'The Supreme Court case that legalized same-sex marriage nationwide in 2015 was...', ['Obergefell v. Hodges', 'Brown v. Board of Education', 'Roe v. Wade', 'Plessy v. Ferguson'], 0, 'Obergefell was decided in 2015.'),
  mc('x4', 'sexuality', 3, 'A young woman is called names for having several partners, while a young man with the same history is praised. This illustrates the...', ['sexual double standard', 'glass ceiling', 'second shift', 'Kinsey scale'], 0, 'The double standard judges women more harshly.', ['apply']),
  mc('x5', 'sexuality', 3, 'A health form only offers "husband" or "wife" as options for a patient\'s spouse. This reflects...', ['heteronormativity', 'the glass escalator', 'cultural relativism', 'the second shift'], 0, 'Assuming all spouses are of the other sex is heteronormative.', ['apply']),
  mc('x6', 'sexuality', 3, 'Alfred Kinsey\'s research suggested that sexual orientation...', ['falls along a continuum', 'has exactly two categories', 'is the same as gender identity', 'never varies'], 0, 'The Kinsey scale ranges from exclusively heterosexual to exclusively homosexual.'),
  mc('x7', 'sexuality', 3, 'Culturally learned guidelines about who, when and how people engage in sexual behavior are called...', ['sexual scripts', 'mores', 'gender roles', 'role sets'], 0, 'Gagnon and Simon introduced sexual scripts.'),
  mc('x8', 'sexuality', 4, 'Meyer\'s minority stress model explains LGBTQ health disparities through...', ['chronic stress from stigma, discrimination and concealment', 'genetic differences', 'lower education only', 'individual lifestyle choices only'], 0, 'Minority stress links social conditions to health outcomes.'),
  mc('x9', 'sexuality', 2, 'Sexual orientation and gender identity are...', ['separate concepts', 'the same thing', 'both biological sex', 'both gender roles'], 0, 'Orientation is about attraction; gender identity is about one\'s sense of self.'),
];

export default extend({
  id: 'gender',
  title: 'Gender and Sexuality',
  intro: 'The difference between sex and gender, how we learn gender, gaps between women and men at work and home, feminism, and how norms about sexuality have changed.',
  lessons: [genderBasics, inequality, sexuality],
  questions,
  glossary: [
    { term: 'gender', say: 'JEN-der', def: 'Socially constructed expectations for women and men.', lesson: 'basics' },
    { term: 'intersex', say: 'IN-ter-seks', def: 'Sex traits that do not fit typical female or male definitions.', lesson: 'basics' },
    { term: 'cisgender', say: 'sis-JEN-der', def: 'Gender identity matches sex assigned at birth.', lesson: 'basics' },
    { term: 'patriarchy', say: 'PAY-tree-ar-kee', def: 'A system of male dominance.', lesson: 'basics' },
    { term: 'Hochschild', say: 'HOKE-shild', def: 'Arlie Hochschild, who described the second shift.', lesson: 'inequality' },
    { term: 'quid pro quo', say: 'KWID proh KWOH', def: 'Something given in exchange for something else.', lesson: 'inequality' },
    { term: 'heteronormativity', say: 'het-er-oh-nor-muh-TIV-ih-tee', def: 'Assuming heterosexuality is the norm.', lesson: 'sexuality' },
    { term: 'Obergefell', say: 'OH-ber-guh-fel', def: 'The 2015 case legalizing same-sex marriage.', lesson: 'sexuality' },
    { term: 'Kinsey', say: 'KIN-zee', def: 'Alfred Kinsey, who described orientation as a continuum.', lesson: 'sexuality' },
  ],
}, more);
