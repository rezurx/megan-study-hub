// Build-out for Unit 13: Education and Religion. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const today = {
  id: 'today',
  title: 'Schools and faith today',
  summary: 'Current debates over testing, school choice and safety, and the world\'s major religions and how religion relates to health and daily life.',
  objectives: [
    'Describe testing and accountability laws and the debate over them.',
    'Compare homeschooling, charter schools and vouchers.',
    'Identify basic features of the world\'s major religions.',
    'Explain religiosity and links between religion and health.',
  ],
  sections: [
    {
      id: 'school-issues',
      title: 'Testing, school choice and school safety',
      levels: [
        `<p>Kids take big tests to see how schools are doing. Some families pick special schools or teach at home. People argue about which way works best and is most fair.</p>`,
        `<ul><li><b>Standardized testing</b>: the No Child Left Behind Act (2002) required yearly testing and penalized schools that missed targets; the Every Student Succeeds Act (2015) kept testing but gave states more control.</li>
         <li><b>School choice</b> options: <b>charter schools</b> (publicly funded, privately run, fewer regulations), <b>vouchers</b> (public money for private school tuition), and <b>homeschooling</b> (about 3 to 6 percent of U.S. students).</li>
         <li><b>School safety</b>: bullying, cyberbullying and school shootings are major concerns, though schools remain among the safest places for children.</li></ul>`,
        `<ul><li>Critics say high-stakes testing encourages <b>teaching to the test</b>, narrows the curriculum and punishes schools serving poor students. Supporters say it exposes achievement gaps that were once hidden.</li>
         <li>Jonathan Kozol\'s <i>Savage Inequalities</i> (1991) documented huge differences in funding and conditions between rich and poor school districts.</li>
         <li>Research on charter schools is mixed: some urban charters show strong gains, while average effects nationally are small. Critics worry choice programs drain funds from public schools and increase segregation.</li>
         <li><b>Globally</b>, about 250 million children are out of school, mostly in low-income countries; girls face the largest barriers in some regions.</li></ul>`,
        `<p>School nurses manage chronic conditions (asthma, diabetes, seizures), mental health crises and immunization compliance, yet many U.S. schools share one nurse across several buildings. Studies associate full-time school nurses with better attendance and fewer students sent home.</p>`,
      ],
      remember: 'NCLB (2002) = test and punish. ESSA (2015) = test, but states decide what to do.',
    },
    {
      id: 'world-religions',
      title: 'World religions and religion in daily life',
      levels: [
        `<p>People around the world believe in different gods, or in none. Some believe in one God, some in many gods, and some follow a teacher\'s path. Religion can also give people a community that helps them feel supported.</p>`,
        `<ul><li><b>Monotheism</b>: belief in one god (Judaism, Christianity, Islam). <b>Polytheism</b>: belief in many gods (forms of Hinduism). <b>Animism</b>: belief that spirits live in natural things.</li>
         <li><b>Christianity</b> (about 2.3 billion followers) and <b>Islam</b> (about 1.9 billion) are the largest world religions, followed by <b>Hinduism</b>.</li>
         <li><b>Judaism</b>: the oldest of the three Abrahamic faiths; the Torah is central.</li>
         <li><b>Buddhism</b>: founded by Siddhartha Gautama (the Buddha); focuses on ending suffering through the Eightfold Path, with or without belief in a god.</li></ul>`,
        `<ul><li><b>Religiosity</b>: how important religion is in a person\'s life, measured by belief, practice (attending services, prayer), experience and knowledge.</li>
         <li>The U.S. is more religious than most wealthy nations, but the share of adults with no religious affiliation ("nones") has grown to about a quarter or more.</li>
         <li>Hinduism is closely tied to the traditional caste system in India, though caste discrimination is now illegal there.</li>
         <li>Islam\'s Five Pillars: declaration of faith, prayer five times daily, charity, fasting during Ramadan, and pilgrimage to Mecca (the Hajj).</li>
         <li>Religion can unite (Durkheim) but also divide, as in religious conflicts and discrimination such as antisemitism and Islamophobia.</li></ul>`,
        `<p>Regular religious service attendance is associated in large cohort studies with lower mortality and depression, possibly through social support, healthier behaviors and a sense of meaning. Nurses are expected to assess spiritual needs: religious beliefs can affect diet, end-of-life choices and acceptance of treatments such as blood transfusions.</p>`,
      ],
      remember: 'Mono = one god. Poly = many gods. Animism = spirits in nature.',
    },
  ],
  flashcards: [
    { front: 'No Child Left Behind (2002)', back: 'Federal law requiring yearly testing and penalizing schools that missed targets.' },
    { front: 'Every Student Succeeds Act (2015)', back: 'Replaced NCLB; kept testing but returned more control to states.' },
    { front: 'Charter school', back: 'A publicly funded, independently run school with fewer regulations.' },
    { front: 'School voucher', back: 'Public money families can use toward private school tuition.' },
    { front: 'Savage Inequalities', back: 'Kozol: documented funding gaps between rich and poor school districts.' },
    { front: 'Monotheism vs. polytheism', back: 'Belief in one god vs. many gods.' },
    { front: 'Animism', back: 'Belief that spirits live in natural objects and forces.' },
    { front: 'Religiosity', back: 'How important religion is in a person\'s life: belief, practice, experience, knowledge.' },
    { front: 'Five Pillars of Islam', back: 'Faith, prayer, charity, fasting during Ramadan, pilgrimage to Mecca.' },
  ],
};

export default {
  lessons: [today],
  questions: [
    mc('k1', 'today', 2, 'A publicly funded school run independently with fewer regulations is a...', ['charter school', 'voucher', 'magnet program', 'private academy'], 0, 'Charters are public but independently run.'),
    mc('k2', 'today', 3, 'A teacher drops art projects to spend extra weeks drilling test-style questions. Critics of high-stakes testing call this...', ['teaching to the test', 'credentialism', 'tracking', 'the Pygmalion effect'], 0, 'Testing pressure narrows the curriculum.', ['apply']),
    mc('k3', 'today', 3, 'A state gives families money they can spend on private school tuition. This is a...', ['voucher program', 'charter school', 'tracking program', 'Head Start program'], 0, 'Vouchers fund private tuition.', ['apply']),
    mc('k4', 'today', 2, 'Which law required yearly standardized testing and penalized schools that missed targets?', ['No Child Left Behind (2002)', 'Title IX (1972)', 'Brown v. Board (1954)', 'the GI Bill (1944)'], 0, 'NCLB was later replaced by ESSA.'),
    mc('k5', 'today', 3, 'Jonathan Kozol\'s Savage Inequalities is best known for documenting...', ['huge funding gaps between rich and poor school districts', 'the benefits of tracking', 'the success of vouchers', 'declining religion'], 0, 'Conflict theorists cite it often.'),
    mc('k6', 'today', 2, 'Belief in one god is...', ['monotheism', 'polytheism', 'animism', 'secularism'], 0, 'Judaism, Christianity and Islam are monotheistic.'),
    mc('k7', 'today', 3, 'A community believes spirits live in rivers, trees and animals. This belief is...', ['animism', 'monotheism', 'civil religion', 'secularization'], 0, 'Animism sees spirits in nature.', ['apply']),
    mc('k8', 'today', 2, 'The two largest world religions by number of followers are...', ['Christianity and Islam', 'Hinduism and Buddhism', 'Judaism and Sikhism', 'Buddhism and Islam'], 0, 'Christianity is first, Islam second.'),
    mc('k9', 'today', 3, 'A survey asks how often people pray, attend services and how important faith is to them. It is measuring...', ['religiosity', 'secularization', 'civil religion', 'ecclesia'], 0, 'Religiosity has several dimensions.', ['apply']),
    mc('k10', 'today', 3, 'Which religion is closely linked historically to India\'s caste system?', ['Hinduism', 'Buddhism', 'Islam', 'Judaism'], 0, 'Caste discrimination is now illegal in India.'),
    mc('k11', 'today', 3, 'A patient who is a Jehovah\'s Witness declines a blood transfusion. Sociologically, this shows that religion...', ['shapes health decisions and must be considered in care', 'has no effect on health', 'is only a private feeling', 'always leads to worse outcomes'], 0, 'Spiritual assessment is part of care.', ['apply']),
    sata('k12', 'today', 3, 'Which are among the Five Pillars of Islam? Select all that apply.', ['prayer five times daily', 'fasting during Ramadan', 'pilgrimage to Mecca', 'the Eightfold Path'], [0, 1, 2], 'The Eightfold Path is Buddhist.'),
    mc('k13', 'today', 4, 'Large cohort studies link regular religious service attendance with lower mortality. A likely explanation sociologists offer is...', ['social support and healthier behaviors', 'divine intervention measured in the study', 'genetic differences', 'higher income only'], 0, 'Social mechanisms are the usual explanation.'),
  ],
  who: [
    ['Emile Durkheim', 'religion as the sacred vs. the profane, uniting a moral community', 'religion'],
    ['Karl Marx', 'religion as "the opium of the people"', 'religion'],
    ['Max Weber', 'the Protestant ethic and the spirit of capitalism', 'religion'],
    ['Samuel Bowles and Herbert Gintis', 'the correspondence principle: schools mirror the workplace', 'education'],
    ['Pierre Bourdieu', 'cultural capital', 'education'],
    ['James Coleman', 'the Coleman Report on family background and school achievement', 'education'],
    ['Robert Rosenthal and Lenore Jacobson', 'the Pygmalion effect (teacher expectations)', 'education'],
    ['Jonathan Kozol', 'Savage Inequalities in school funding', 'today'],
  ],
};
