// Unit 12: Families and Aging (Benokraitis SOC 7e ch. 12; OpenStax 3e ch. 13 and 14).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/families.js';

const families = {
  id: 'fam',
  title: 'Families: forms, theories and trends',
  summary: 'Families take many forms across cultures. Theories explain what families do, and American families have changed dramatically.',
  objectives: [
    'Define family and distinguish family of orientation and family of procreation, nuclear and extended families.',
    'Describe marriage forms (monogamy, polygamy, polygyny, polyandry) and rules (endogamy, exogamy).',
    'Describe patterns of descent, residence and authority.',
    'Apply functionalist, conflict, feminist and interactionist views to families.',
    'Describe trends: cohabitation, delayed marriage, divorce, single-parent and blended families, and family violence.',
  ],
  sections: [
    {
      id: 'family-forms',
      title: 'What counts as a family',
      levels: [
        `<p>Families come in lots of shapes. Some are a mom, a dad and kids. Some have one parent. Some have grandparents living in the same house. Some have two moms or two dads. In some places, a man can have more than one wife.</p>`,
        `<p>A <b>family</b> is a group of people related by blood, marriage, adoption or choice who share resources and care for each other.</p>
         <ul><li><b>Family of orientation</b>: the family you are born or adopted into.</li>
         <li><b>Family of procreation</b>: the family you create through marriage or partnership and having children.</li>
         <li><b>Nuclear family</b>: parents and their children. <b>Extended family</b>: includes grandparents, aunts, uncles and cousins.</li></ul>
         <p><b>Marriage forms</b>: <b>monogamy</b> (one spouse) and <b>polygamy</b> (more than one spouse). Polygamy includes <b>polygyny</b> (one man, several wives) and <b>polyandry</b> (one woman, several husbands).</p>
         <p><b>Endogamy</b>: marrying within your own group. <b>Exogamy</b>: marrying outside your group.</p>`,
        `<ul><li><b>Family</b>: definitions are contested; sociologists increasingly include cohabiting couples, same-sex couples and "chosen" or <b>fictive kin</b>.</li>
         <li><b>Kinship</b>: social network of people related by common ancestry, marriage or adoption.</li>
         <li><b>Monogamy</b>; <b>serial monogamy</b> (one spouse at a time, but several over a lifetime, common in the U.S.). <b>Polygamy</b>: <b>polygyny</b> (most common form of polygamy worldwide) and <b>polyandry</b> (rare; parts of Tibet and Nepal).</li>
         <li><b>Endogamy</b> (within religion, race, class, caste) and <b>exogamy</b> (incest taboo requires marrying outside close kin). <b>Homogamy</b>: marrying someone with similar traits.</li>
         <li><b>Descent</b>: <b>patrilineal</b> (through the father), <b>matrilineal</b> (through the mother), <b>bilateral</b> (both; the U.S. norm).</li>
         <li><b>Residence</b>: <b>patrilocal</b> (live with husband's family), <b>matrilocal</b> (with wife's family), <b>neolocal</b> (a new home; the U.S. norm).</li>
         <li><b>Authority</b>: <b>patriarchal</b>, <b>matriarchal</b>, <b>egalitarian</b>.</li></ul>
         <p><b>Perspectives</b></p>
         <ul><li><b>Functionalist</b>: families provide reproduction, socialization, regulation of sexual behavior, economic and emotional support, and social placement (assigning status).</li>
         <li><b>Conflict</b>: families reproduce class inequality through inheritance; family life involves power struggles.</li>
         <li><b>Feminist</b>: unequal division of housework and care; family violence; the second shift.</li>
         <li><b>Symbolic interactionist</b>: how family members define roles and create meaning; how "family" is negotiated in everyday life.</li>
         <li><b>Family life course / exchange theory</b>: mate selection as weighing costs and rewards.</li></ul>`,
        `<p>Andrew Cherlin's "deinstitutionalization of marriage" argument holds that marriage has shifted from a required institution to a "capstone" achievement people enter after they feel financially secure, which helps explain why marriage rates have fallen most among working-class adults. Stephanie Coontz's history shows the 1950s breadwinner-homemaker family was a historical anomaly rather than a long tradition.</p>`,
      ],
      remember: 'Polygyny = many GYNos (women). Polyandry = many ANDRos (men). Orientation = where you were Oriented (born). Procreation = the one you Produce.',
    },
    {
      id: 'family-trends',
      title: 'Changing American families',
      levels: [
        `<p>Today, people wait longer to get married. Many couples live together without marrying. Some marriages end in divorce, and some families mix kids from earlier relationships. Sadly, some families also have violence at home.</p>`,
        `<ul><li><b>Delayed marriage</b>: the median age at first marriage is now around 30 for men and 28 for women.</li>
         <li><b>Cohabitation</b>: unmarried couples living together; most married couples today lived together first.</li>
         <li><b>Divorce</b>: rose sharply in the 1960s and 70s and has declined since about 1980. <b>No-fault divorce</b> made it easier.</li>
         <li><b>Single-parent families</b>: most are headed by mothers and have higher poverty rates.</li>
         <li><b>Blended (stepfamilies)</b>: families with children from previous relationships.</li>
         <li><b>Childfree</b> couples and <b>same-sex families</b> are more common and accepted.</li>
         <li><b>Family violence</b>: <b>intimate partner violence</b>, child abuse and neglect, and elder abuse.</li></ul>`,
        `<ul><li><b>Marriage trends</b>: lower marriage rates, later marriage, more singlehood; marriage increasingly concentrated among college-educated adults.</li>
         <li><b>Cohabitation</b>: now normative before marriage; less stable on average than marriage in the U.S.</li>
         <li><b>Divorce</b>: risk factors include marrying young, low income, less education, cohabitation with multiple partners, and parental divorce. Effects on children depend on conflict levels and economic loss; most children of divorce do well over time.</li>
         <li><b>Single-parent families</b>: about a quarter of U.S. children live with one parent, the highest share among rich countries; strongly linked to the <b>feminization of poverty</b>.</li>
         <li><b>Blended families</b>: face role ambiguity (what is a stepparent's authority?).</li>
         <li><b>Boomerang kids</b>: adult children moving back home; <b>multigenerational</b> households have grown.</li>
         <li><b>Intimate partner violence (IPV)</b>: about one in four women and one in ten men experience severe physical violence, sexual violence or stalking by a partner. The <b>cycle of violence</b> (tension, incident, reconciliation, calm) helps explain why victims stay, along with economic dependence, fear and children. Nurses are often first to identify IPV.</li>
         <li><b>Child maltreatment</b>: neglect is the most common form.</li></ul>`,
        `<p>Research on "family complexity" (children with half-siblings and multiple parental partners) shows it is concentrated among lower-income families and tied to instability. Comparative work finds U.S. family policy (no national paid parental leave, limited child care subsidies) is an outlier among wealthy nations; countries with generous leave and child care show smaller "motherhood penalties."</p>`,
      ],
      remember: 'Modern family trends: Later, Living together, Leaving (divorce), and Layered (blended).',
    },
  ],
  flashcards: [
    { front: 'Family of orientation vs. procreation', back: 'Orientation: the family you are born into. Procreation: the family you create.' },
    { front: 'Nuclear vs. extended family', back: 'Nuclear: parents and children. Extended: also grandparents, aunts, uncles, cousins.' },
    { front: 'Polygyny vs. polyandry', back: 'Polygyny: one man, several wives. Polyandry: one woman, several husbands.' },
    { front: 'Endogamy vs. exogamy', back: 'Endogamy: marrying within your group. Exogamy: marrying outside it.' },
    { front: 'Bilateral descent', back: 'Tracing kinship through both parents (the U.S. norm).' },
    { front: 'Neolocal residence', back: 'A married couple sets up a new home of their own.' },
    { front: 'Functions of the family (functionalist)', back: 'Reproduction, socialization, regulating sex, economic and emotional support, social placement.' },
    { front: 'Cohabitation', back: 'An unmarried couple living together in a sexual relationship.' },
    { front: 'Blended family', back: 'A family that includes children from previous relationships (stepfamily).' },
    { front: 'Intimate partner violence', back: 'Physical, sexual or psychological abuse by a current or former partner.' },
    { front: 'Serial monogamy', back: 'Having one spouse at a time, but several over a lifetime.' },
  ],
};

const aging = {
  id: 'aging',
  title: 'Growing older',
  summary: 'Americans are living longer. Theories of aging disagree about what older adults need, and ageism shapes how they are treated.',
  objectives: [
    'Define gerontology, ageism and the graying of America.',
    'Compare disengagement, activity, continuity and age stratification theories.',
    'Describe challenges of later life: income, health, caregiving and elder abuse.',
    'Describe Kübler-Ross\'s stages of dying and the role of hospice.',
  ],
  sections: [
    {
      id: 'aging-theories',
      title: 'Theories of aging and ageism',
      levels: [
        `<p>People are living longer than ever. Some think older people should slow down and step back. Others think staying busy keeps them happy and healthy. Treating people unfairly just because they're old is called ageism.</p>`,
        `<ul><li><b>Gerontology</b>: the study of aging and older adults.</li>
         <li><b>Graying of America</b>: the growing share of older people in the population as baby boomers age and people live longer.</li>
         <li><b>Ageism</b>: prejudice and discrimination based on age, especially against older people.</li></ul>
         <p><b>Theories of aging</b>:</p>
         <ul><li><b>Disengagement theory</b> (functionalist): older people and society gradually withdraw from each other, letting younger people take over roles.</li>
         <li><b>Activity theory</b> (interactionist): older people are happier when they stay active and find new roles.</li>
         <li><b>Continuity theory</b>: people adapt best when they keep up the habits, interests and relationships of earlier life.</li>
         <li><b>Age stratification</b> (conflict): society gives people unequal resources and power based on age.</li></ul>`,
        `<ul><li><b>Demography of aging</b>: Americans 65+ were about 17% of the population in the 2020s and are projected to reach about one in five by 2030 as all baby boomers pass 65. Women outlive men by about five years, so the oldest age groups are mostly women. The <b>old-age dependency ratio</b> (older people per working-age person) is rising.</li>
         <li><b>Ageism</b> (Robert Butler coined the term): stereotypes of older people as frail, forgetful or unproductive; age discrimination in hiring; <b>elderspeak</b> (talking to older adults like children) in care settings.</li>
         <li><b>Disengagement theory</b> (Cumming and Henry, 1961): mutual withdrawal is natural and functional. Critics: many older adults want to stay engaged; it can justify neglect.</li>
         <li><b>Activity theory</b> (Robert Havighurst): replacing lost roles (work, spouse) with new ones (volunteering, grandparenting) supports well-being. Critics: ignores health and money limits.</li>
         <li><b>Continuity theory</b> (Robert Atchley): maintaining consistent identity and routines.</li>
         <li><b>Conflict / age stratification</b> and <b>political economy of aging</b>: capitalism values productivity, so retired people lose status; older women and minorities face compounded disadvantage.</li>
         <li><b>Subculture of aging</b>, <b>age cohorts</b> and the <b>life course</b> perspective.</li></ul>`,
        `<p>Socioemotional selectivity theory (Laura Carstensen) explains why older adults report higher emotional well-being despite losses: as time horizons shorten, people prioritize emotionally meaningful relationships. Research on "successful aging" (Rowe and Kahn) has been criticized for implying that people with chronic illness or disability have aged "unsuccessfully."</p>`,
      ],
      remember: 'Disengagement = Drop out. Activity = stay Active. Continuity = keep it Consistent.',
    },
    {
      id: 'later-life',
      title: 'Challenges of later life, death and dying',
      levels: [
        `<p>Getting older can bring challenges: money worries, health problems, and needing help from family. Families often take care of older relatives. At the end of life, special care called hospice helps people be comfortable.</p>`,
        `<ul><li><b>Income</b>: Social Security keeps many older adults out of poverty; older women and minorities are poorer.</li>
         <li><b>Health</b>: chronic conditions increase with age; Medicare covers most people 65+.</li>
         <li><b>Caregiving</b>: most care for older adults is unpaid and done by family, mostly women.</li>
         <li><b>Elder abuse</b>: physical, emotional, sexual or financial abuse or neglect of older adults, often by family or caregivers.</li>
         <li><b>Death and dying</b>: Elisabeth Kübler-Ross described five stages people may go through: <b>denial, anger, bargaining, depression, acceptance</b>.</li>
         <li><b>Hospice</b>: care focused on comfort and quality of life, not cure, for people near the end of life.</li></ul>`,
        `<ul><li><b>Economic security</b>: Social Security cut poverty among older Americans dramatically since the 1960s; it is the main income source for many. Women face lower benefits from lower lifetime earnings and caregiving gaps.</li>
         <li><b>Health</b>: Medicare (65+) and Medicaid (main payer for long-term nursing home care); dementia is a major cause of disability.</li>
         <li><b>Family caregiving</b>: millions of unpaid caregivers; caregiver burden affects caregivers' health and finances.</li>
         <li><b>Elder abuse</b>: estimated to affect about one in ten older adults living in the community; financial exploitation and neglect are common; vastly underreported. Nurses are mandated reporters in many states.</li>
         <li><b>Kübler-Ross</b> (<i>On Death and Dying</i>, 1969): denial, anger, bargaining, depression, acceptance. Not everyone goes through every stage or in order.</li>
         <li><b>Hospice</b> and <b>palliative care</b>: comfort-focused care; hospice typically for a prognosis of six months or less. <b>Advance directives</b> and debates over <b>medical aid in dying</b> (legal in some states).</li></ul>`,
        `<p>The "medicalization of death" moved most deaths from homes to hospitals in the 20th century; the hospice movement (Cicely Saunders, London, 1967) pushed back. Research questions the stage model of grief: George Bonanno's work finds resilience is the most common response to loss, rather than a sequence of stages.</p>`,
      ],
      remember: 'Kübler-Ross: DABDA. Denial, Anger, Bargaining, Depression, Acceptance.',
    },
  ],
  flashcards: [
    { front: 'Gerontology', back: 'The scientific study of aging and older adults.' },
    { front: 'Ageism', back: 'Prejudice and discrimination based on age.' },
    { front: 'Disengagement theory', back: 'Functionalist: older people and society gradually withdraw from each other.' },
    { front: 'Activity theory', back: 'Older people are happier when they stay active and take on new roles.' },
    { front: 'Continuity theory', back: 'People age best by keeping up earlier habits, interests and relationships.' },
    { front: 'Age stratification', back: 'Conflict view: society distributes resources and power unequally by age.' },
    { front: 'Elder abuse', back: 'Physical, emotional, sexual, financial abuse or neglect of older adults.' },
    { front: 'Kübler-Ross\'s stages', back: 'Denial, anger, bargaining, depression, acceptance (DABDA).' },
    { front: 'Hospice', back: 'End-of-life care focused on comfort and quality of life rather than cure.' },
    { front: 'Graying of America', back: 'The rising share of older adults in the U.S. population.' },
  ],
};

const questions = [
  // fam
  mc('f1', 'fam', 1, 'A family with a mom, a dad and their kids living together is a...', ['nuclear family', 'extended family', 'blended family', 'polygamous family'], 0, 'Nuclear families are parents and children.'),
  mc('f2', 'fam', 2, 'The family you are born or adopted into is your family of...', ['orientation', 'procreation', 'choice', 'residence'], 0, 'Family of orientation is the one you grow up in.'),
  mc('f3', 'fam', 2, 'A marriage of one man to several wives is...', ['polygyny', 'polyandry', 'monogamy', 'endogamy'], 0, 'Polygyny is the most common form of polygamy.'),
  mc('f4', 'fam', 2, 'Marrying within your own religious, racial or social group is...', ['endogamy', 'exogamy', 'polyandry', 'bilateral descent'], 0, 'Endogamy keeps marriage within the group.'),
  mc('f5', 'fam', 3, 'Samira married Jon and they had two children. For Samira, this new household is her family of...', ['procreation', 'orientation', 'descent', 'residence'], 0, 'The family you create is your family of procreation.', ['apply']),
  mc('f6', 'fam', 3, 'A newly married couple moves into their own apartment instead of living with either set of parents. This residence pattern is...', ['neolocal', 'patrilocal', 'matrilocal', 'bilateral'], 0, 'Neolocal residence means a new home.', ['apply']),
  mc('f7', 'fam', 3, 'In the U.S., children usually trace their family line through both parents. This is...', ['bilateral descent', 'patrilineal descent', 'matrilineal descent', 'polyandry'], 0, 'Bilateral descent counts both sides.'),
  mc('f8', 'fam', 3, 'A woman marries for the third time after two divorces, but has only one spouse at a time. This is...', ['serial monogamy', 'polygyny', 'polyandry', 'exogamy'], 0, 'Serial monogamy: one spouse at a time across a lifetime.', ['apply']),
  mc('f9', 'fam', 3, 'Which perspective argues that families perform essential functions like socializing children and regulating sexual behavior?', ['functionalist', 'conflict', 'symbolic interactionist', 'feminist'], 0, 'Functionalists list the family\'s functions for society.'),
  mc('f10', 'fam', 3, 'A sociologist studies how wealthy families pass down property and connections, keeping their children at the top. This is a ___ analysis.', ['conflict', 'functionalist', 'symbolic interactionist', 'disengagement'], 0, 'Conflict theory emphasizes how families reproduce inequality.', ['apply']),
  mc('f11', 'fam', 3, 'After marrying, Dana and her husband bring together his two children and her daughter under one roof. This is a...', ['blended family', 'nuclear family of orientation', 'polyandrous family', 'extended family'], 0, 'Blended families include children from previous relationships.', ['apply']),
  mc('f12', 'fam', 3, 'An abuser apologizes, promises to change and is loving for a while, then tension builds and violence occurs again. This pattern is the...', ['cycle of violence', 'second shift', 'glass escalator', 'sandwich generation'], 0, 'The cycle helps explain why victims may stay.', ['apply']),
  mc('f13', 'fam', 2, 'Unmarried couples living together is called...', ['cohabitation', 'polygamy', 'endogamy', 'homogamy'], 0, 'Cohabitation is now common before marriage.'),
  mc('f14', 'fam', 3, 'Since about 1980, the U.S. divorce rate has...', ['generally declined', 'risen sharply every year', 'stayed exactly the same', 'dropped to zero'], 0, 'Divorce peaked around 1980 and has declined since.'),
  sata('f15', 'fam', 3, 'Which are functions of the family according to functionalists? Select all that apply.', ['reproduction', 'socialization of children', 'economic and emotional support', 'social placement', 'producing class conflict'], [0, 1, 2, 3], 'Class conflict is a conflict theory emphasis, not a function.'),
  mc('f16', 'fam', 4, 'Andrew Cherlin describes marriage today as a "capstone," meaning...', ['people marry after they feel financially and personally established', 'marriage is required before adulthood', 'marriage is disappearing completely', 'only the wealthy may marry'], 0, 'Marriage has become a marker of achievement rather than a starting point.'),
  // aging
  mc('a1', 'aging', 1, 'Treating someone unfairly just because they are old is...', ['ageism', 'sexism', 'racism', 'ethnocentrism'], 0, 'Ageism is age-based prejudice and discrimination.'),
  mc('a2', 'aging', 2, 'The scientific study of aging is...', ['gerontology', 'demography', 'ethnography', 'epidemiology'], 0, 'Gerontology studies aging.'),
  mc('a3', 'aging', 2, 'Which theory says older people are happiest when they stay busy and take on new roles?', ['activity theory', 'disengagement theory', 'age stratification theory', 'labeling theory'], 0, 'Activity theory stresses engagement.'),
  mc('a4', 'aging', 3, 'After retiring, Harold starts volunteering at the hospital and coaching youth baseball, and says he feels better than ever. This supports...', ['activity theory', 'disengagement theory', 'the Peter principle', 'dependency theory'], 0, 'New roles replace lost ones.', ['apply']),
  mc('a5', 'aging', 3, 'A company encourages older workers to retire so younger workers can advance, arguing this keeps the organization running smoothly. This reflects...', ['disengagement theory', 'activity theory', 'continuity theory', 'labeling theory'], 0, 'Functionalist disengagement theory sees withdrawal as good for society.', ['apply']),
  mc('a6', 'aging', 3, 'Rosa painted and gardened her whole life and keeps doing both at 80, adjusting only for her arthritis. This fits...', ['continuity theory', 'disengagement theory', 'age stratification', 'exchange theory'], 0, 'Continuity theory: keep consistent habits and identity.', ['apply']),
  mc('a7', 'aging', 3, 'A sociologist argues that because capitalism values productivity, retired people lose status and resources. This is ___ theory.', ['age stratification (conflict)', 'activity', 'continuity', 'disengagement'], 0, 'Conflict views emphasize unequal distribution by age.'),
  mc('a8', 'aging', 3, 'A staff member speaks to a 90-year-old resident in a sing-song voice, calling her "sweetie" and using baby talk. This is called...', ['elderspeak, a form of ageism', 'continuity', 'activity theory', 'a rite of passage'], 0, 'Elderspeak treats older adults like children.', ['apply']),
  mc('a9', 'aging', 3, 'An adult son takes money from his mother\'s bank account without permission. This is...', ['elder abuse (financial exploitation)', 'disengagement', 'neolocal residence', 'activity theory'], 0, 'Financial exploitation is a common form of elder abuse.', ['apply']),
  mc('a10', 'aging', 2, 'Which is the correct order of Kübler-Ross\'s stages of dying?', ['denial, anger, bargaining, depression, acceptance', 'anger, denial, acceptance, bargaining, depression', 'acceptance, denial, anger, depression, bargaining', 'bargaining, depression, anger, acceptance, denial'], 0, 'DABDA.'),
  mc('a11', 'aging', 3, 'A dying patient says, "If I can just live to see my granddaughter\'s wedding, I\'ll be ready." Kübler-Ross would call this...', ['bargaining', 'denial', 'anger', 'acceptance'], 0, 'Bargaining tries to negotiate more time.', ['apply']),
  mc('a12', 'aging', 3, 'Care that focuses on comfort and quality of life for a person near death, rather than cure, is...', ['hospice', 'rehabilitation', 'acute care', 'resocialization'], 0, 'Hospice is comfort-focused end-of-life care.'),
  mc('a13', 'aging', 3, 'Why are the oldest age groups in the U.S. mostly women?', ['women live longer than men on average', 'more girls are born than boys', 'men move abroad when they retire', 'Census does not count older men'], 0, 'Women\'s life expectancy is about five years higher.'),
  mc('a14', 'aging', 4, 'Carstensen\'s socioemotional selectivity theory explains that older adults...', ['focus on emotionally meaningful relationships as time horizons shorten', 'withdraw from all relationships', 'prefer meeting many new acquaintances', 'are always less happy than young adults'], 0, 'This helps explain higher emotional well-being in later life.'),
];

export default extend({
  id: 'families',
  title: 'Families and Aging',
  intro: 'The many forms families take, what theories say families do, how American families are changing, and the sociology of growing older and dying.',
  lessons: [families, aging],
  questions,
  glossary: [
    { term: 'polygyny', say: 'puh-LIJ-uh-nee', def: 'One man with several wives.', lesson: 'fam' },
    { term: 'polyandry', say: 'POL-ee-an-dree', def: 'One woman with several husbands.', lesson: 'fam' },
    { term: 'monogamy', say: 'muh-NOG-uh-mee', def: 'Marriage to one spouse.', lesson: 'fam' },
    { term: 'endogamy', say: 'en-DOG-uh-mee', def: 'Marrying within one\'s group.', lesson: 'fam' },
    { term: 'exogamy', say: 'ek-SOG-uh-mee', def: 'Marrying outside one\'s group.', lesson: 'fam' },
    { term: 'cohabitation', say: 'koh-hab-ih-TAY-shun', def: 'Living together without marriage.', lesson: 'fam' },
    { term: 'neolocal', say: 'nee-oh-LOH-kul', def: 'Setting up a new, separate household.', lesson: 'fam' },
    { term: 'gerontology', say: 'jair-un-TOL-uh-jee', def: 'The study of aging.', lesson: 'aging' },
    { term: 'ageism', say: 'AY-jiz-um', def: 'Prejudice based on age.', lesson: 'aging' },
    { term: 'Kübler-Ross', say: 'KOOB-ler ROSS', def: 'Elisabeth Kübler-Ross, who described stages of dying.', lesson: 'aging' },
    { term: 'hospice', say: 'HOS-pis', def: 'Comfort-focused end-of-life care.', lesson: 'aging' },
  ],
}, more);
