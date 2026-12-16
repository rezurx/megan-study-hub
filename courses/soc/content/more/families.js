// Build-out for Unit 12: Families and Aging. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const loveParenting = {
  id: 'love-parenting',
  title: 'Choosing partners and raising children',
  summary: 'Who we marry is shaped by social forces more than we think, and how parents raise children varies by culture and class.',
  objectives: [
    'Explain how propinquity, homogamy and culture shape partner choice.',
    'Compare romantic love and arranged marriage.',
    'Describe Baumrind\'s four parenting styles.',
    'Explain Lareau\'s concerted cultivation and natural growth.',
  ],
  sections: [
    {
      id: 'partner-choice',
      title: 'Love and partner choice',
      levels: [
        `<p>People usually fall in love with someone who lives nearby, goes to the same school, or is a lot like them. In some places, families pick partners for their children, and many of those marriages are happy too.</p>`,
        `<ul><li><b>Propinquity</b>: we tend to form relationships with people who are physically close (same neighborhood, school or job).</li>
         <li><b>Homogamy</b>: choosing a partner similar in age, race, religion, education and class.</li>
         <li><b>Heterogamy</b>: choosing a partner who differs in important ways.</li>
         <li><b>Romantic love</b> as the main basis for marriage is fairly recent and most common in Western societies. <b>Arranged marriages</b>, where families choose partners, remain common in parts of South Asia, the Middle East and Africa.</li></ul>`,
        `<ul><li><b>Filter theory</b>: we narrow the field of eligible partners step by step, by proximity, then similarity, then compatibility.</li>
         <li><b>Assortative mating</b> by education has increased, which some researchers argue widens income inequality between households.</li>
         <li><b>Online dating</b> is now the most common way U.S. couples meet. It widens the pool beyond propinquity, but people still tend to choose similar partners.</li>
         <li>Interracial and interethnic marriage has risen sharply: about one in five new U.S. marriages are between people of different races or ethnicities, up from a few percent in 1967, the year <i>Loving v. Virginia</i> struck down bans on interracial marriage.</li>
         <li>Marriage rates are falling and people marry later; the median age at first marriage is about 30 for men and 28 for women.</li></ul>`,
        `<p>Married people on average report better health and longer lives. Researchers debate how much is a protective effect (social support, monitoring of health behaviors, pooled income) versus selection (healthier, wealthier people being more likely to marry). Relationship quality matters: unhappy marriages are associated with worse health than being single.</p>`,
      ],
      remember: 'Proximity + similarity: we usually marry someone NEAR us and LIKE us.',
    },
    {
      id: 'parenting',
      title: 'Parenting styles and social class',
      levels: [
        `<p>Some parents make lots of rules. Some let kids do almost anything. The parents who set clear rules but also explain them and show lots of love tend to raise kids who do well.</p>`,
        `<ul><li><b>Diana Baumrind\'s parenting styles</b>:
          <ul><li><b>Authoritative</b>: high warmth and high expectations; explains rules. Linked to the best outcomes in U.S. studies.</li>
          <li><b>Authoritarian</b>: strict rules, low warmth, "because I said so."</li>
          <li><b>Permissive</b>: warm but few rules or demands.</li>
          <li><b>Neglectful (uninvolved)</b>: low warmth and low demands.</li></ul></li></ul>`,
        `<ul><li><b>Annette Lareau</b>, <i>Unequal Childhoods</i>: middle-class parents practice <b>concerted cultivation</b>, filling children\'s time with organized activities and teaching them to negotiate with adults and institutions. Working-class and poor parents practice <b>accomplishment of natural growth</b>, giving children more unstructured time and teaching respect for authority.</li>
         <li>Lareau found both styles have strengths, but schools and employers reward the skills from concerted cultivation, which helps pass class advantages to the next generation.</li>
         <li>Parenting styles and their effects vary by culture: strict parenting combined with warmth may be read differently in different communities.</li>
         <li>About 2.5 million U.S. children are raised by grandparents, often because of parental substance use, incarceration or death ("grandfamilies"). Over 350,000 children are in foster care.</li></ul>`,
        `<p>Adverse childhood experiences (ACEs), such as abuse, neglect, household substance use and parental incarceration, are linked in large studies to higher adult rates of heart disease, depression and substance use. Sociologists stress that ACEs cluster in communities with concentrated poverty, so prevention involves policy as well as parenting.</p>`,
      ],
      remember: 'AuthoritaTIVE = warm + firm (the gold standard). AuthoritaRIAN = firm, not warm.',
    },
  ],
  flashcards: [
    { front: 'Propinquity', back: 'Physical closeness, which makes relationships more likely.' },
    { front: 'Heterogamy', back: 'Choosing a partner who differs in important social traits.' },
    { front: 'Arranged marriage', back: 'A marriage in which families choose the partners.' },
    { front: 'Filter theory', back: 'We narrow possible partners step by step: proximity, similarity, compatibility.' },
    { front: 'Loving v. Virginia (1967)', back: 'Supreme Court case that struck down bans on interracial marriage.' },
    { front: 'Authoritative parenting', back: 'High warmth and high expectations, with explained rules (Baumrind).' },
    { front: 'Authoritarian vs. permissive parenting', back: 'Strict and cold vs. warm with few rules.' },
    { front: 'Concerted cultivation', back: 'Lareau: middle-class parenting with organized activities and teaching kids to negotiate with institutions.' },
    { front: 'Accomplishment of natural growth', back: 'Lareau: working-class parenting with unstructured time and respect for authority.' },
  ],
};

export default {
  lessons: [loveParenting],
  questions: [
    mc('k1', 'love-parenting', 2, 'Choosing a partner who is similar to you in age, religion and education is called...', ['homogamy', 'heterogamy', 'exogamy', 'polygyny'], 0, 'Similarity is the norm.'),
    mc('k2', 'love-parenting', 3, 'Priya and Dev met because they lived in the same apartment building. This illustrates...', ['propinquity', 'heterogamy', 'arranged marriage', 'serial monogamy'], 0, 'Physical closeness shapes who we meet.', ['apply']),
    mc('k3', 'love-parenting', 3, 'A nurse from a working-class Catholic family marries a wealthy Jewish lawyer 15 years older. This is an example of...', ['heterogamy', 'homogamy', 'endogamy', 'propinquity'], 0, 'They differ in class, religion and age.', ['apply']),
    mc('k4', 'love-parenting', 2, 'Which Supreme Court case struck down state bans on interracial marriage?', ['Loving v. Virginia (1967)', 'Obergefell v. Hodges (2015)', 'Plessy v. Ferguson (1896)', 'Roe v. Wade (1973)'], 0, 'Loving v. Virginia, 1967.'),
    mc('k5', 'love-parenting', 2, 'Parents who are warm, set high expectations and explain their rules are using which style?', ['authoritative', 'authoritarian', 'permissive', 'neglectful'], 0, 'Baumrind\'s authoritative style.'),
    mc('k6', 'love-parenting', 3, 'A father enforces strict rules, rarely shows affection and answers "Why?" with "Because I said so." His style is...', ['authoritarian', 'authoritative', 'permissive', 'uninvolved'], 0, 'Firm but not warm.', ['apply']),
    mc('k7', 'love-parenting', 3, 'A mother is loving but lets her 9-year-old choose bedtime, skip homework and eat whatever he likes. Her style is...', ['permissive', 'authoritarian', 'authoritative', 'neglectful'], 0, 'Warm with few demands.', ['apply']),
    mc('k8', 'love-parenting', 3, 'A middle-class family schedules soccer, piano and tutoring, and coaches their child to ask the doctor questions. Lareau calls this...', ['concerted cultivation', 'accomplishment of natural growth', 'anticipatory socialization', 'the hidden curriculum'], 0, 'Organized activities and negotiating skills.', ['apply']),
    mc('k9', 'love-parenting', 3, 'Lareau found that the parenting style of working-class families...', ['gave children independence but fewer skills that institutions reward', 'was always harmful', 'was identical to middle-class parenting', 'involved more organized activities'], 0, 'Both styles have strengths, but institutions reward one.'),
    mc('k10', 'love-parenting', 3, 'The idea that we narrow possible partners step by step, by proximity, then similarity, then compatibility, is...', ['filter theory', 'exchange theory', 'activity theory', 'the contact hypothesis'], 0, 'Filter theory of mate selection.'),
    mc('k11', 'love-parenting', 2, 'Today the most common way new U.S. couples meet is...', ['online', 'through arranged marriage', 'at church', 'in high school'], 0, 'Online dating has become the leading way couples meet.'),
    sata('k12', 'love-parenting', 3, 'Which are among Baumrind\'s parenting styles? Select all that apply.', ['authoritative', 'authoritarian', 'permissive', 'charismatic'], [0, 1, 2], 'Charismatic is a type of authority (Weber), not a parenting style.'),
    mc('k13', 'love-parenting', 4, 'The link between marriage and better health is debated partly because of...', ['selection: healthier, wealthier people are more likely to marry', 'a lack of any data', 'the Hawthorne effect', 'cultural lag'], 0, 'Protection vs. selection.'),
  ],
  who: [
    ['Elisabeth Kubler-Ross', 'five stages of dying: denial, anger, bargaining, depression, acceptance', 'aging'],
    ['Elaine Cumming and William Henry', 'disengagement theory of aging', 'aging'],
    ['Diana Baumrind', 'authoritative, authoritarian and permissive parenting styles', 'love-parenting'],
    ['Annette Lareau', 'concerted cultivation vs. natural growth', 'love-parenting'],
  ],
};
