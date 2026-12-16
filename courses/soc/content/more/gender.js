// Build-out for Unit 9: Gender and Sexuality. Written fresh for this app; nothing copied from the textbook.
import { mc, sata } from '../helpers.js';

const genderTheories = {
  id: 'gender-theories',
  title: 'Gender across cultures, and theories of gender',
  levels: [
    `<p>What counts as "boy stuff" and "girl stuff" changes from place to place and over time. That tells us a lot of it is learned, not built in at birth.</p>`,
    `<ul><li>Gender roles vary across cultures: anthropologist <b>Margaret Mead</b> reported societies in New Guinea where expectations for men and women differed sharply from American ones.</li>
     <li><b>Functionalism</b> (Talcott Parsons): separate roles (men <b>instrumental</b>, women <b>expressive</b>) kept families stable.</li>
     <li><b>Conflict theory</b>: gender inequality benefits men, especially by keeping women's labor unpaid or cheap.</li>
     <li><b>Feminist theory</b>: patriarchy is built into institutions and can be changed.</li>
     <li><b>Symbolic interactionism</b>: we "do gender" in everyday interaction (West and Zimmerman).</li></ul>`,
    `<table><tr><th>Perspective</th><th>View of gender</th><th>Critique</th></tr>
     <tr><td><b>Functionalist</b></td><td>Parsons: complementary instrumental and expressive roles meet family and social needs.</td><td>Describes 1950s middle-class white families; ignores power and women's paid work.</td></tr>
     <tr><td><b>Conflict</b></td><td>Friedrich Engels linked women's subordination to private property and inheritance. Men gain from unpaid domestic work.</td><td>Focuses on economics more than culture.</td></tr>
     <tr><td><b>Feminist</b></td><td>Liberal feminism: equal rights and opportunity. Socialist feminism: capitalism and patriarchy together. Radical feminism: patriarchy as the root of oppression. Intersectional feminism: race and class shape gender.</td><td>Branches disagree about causes and solutions.</td></tr>
     <tr><td><b>Interactionist</b></td><td>Gender is performed and policed in daily interaction ("doing gender").</td><td>Can underplay structural inequality.</td></tr></table>`,
    `<p>Cross-national data complicate simple explanations. The "gender equality paradox" debate asks why some highly gender-equal countries have larger gaps in fields like engineering. Critics argue the pattern depends on how data are measured, and that economic security, not innate preference, shapes choices.</p>`,
  ],
  remember: 'Parsons: men INSTRUMENTAL (tasks), women EXPRESSIVE (emotions). Feminists: those roles reflect power, not nature.',
};

const genderPower = {
  id: 'gender-power',
  title: 'Gender in education, politics and violence',
  levels: [
    `<p>Today more women than men graduate from college in the U.S. But women still hold fewer top jobs in business and government, and many women face violence from people they know.</p>`,
    `<ul><li><b>Education</b>: women now earn most U.S. bachelor's degrees, but are still underrepresented in engineering and computer science. <b>Title IX</b> (1972) banned sex discrimination in federally funded education, including sports.</li>
     <li><b>Politics</b>: women hold about a quarter to a third of seats in Congress, far below half.</li>
     <li><b>Violence</b>: <b>intimate partner violence</b> affects millions, mostly women. Most sexual assaults are committed by someone the victim knows.</li></ul>`,
    `<ul><li><b>Hidden curriculum</b> in schools: studies have found teachers call on boys more often and praise girls for neatness and boys for effort, shaping confidence.</li>
     <li><b>Political participation</b>: women vote at higher rates than men, yet face barriers to running for office, such as fundraising networks and family expectations.</li>
     <li><b>Violence and power</b>: feminists see gender-based violence as a way of maintaining control. The <b>#MeToo movement</b> (from 2017) brought public attention to sexual harassment.</li>
     <li><b>Global</b>: practices such as child marriage and gender gaps in schooling persist in many low-income nations, while women's education is one of the strongest predictors of lower fertility and better child health.</li></ul>`,
    `<p>In nursing, a female-majority profession, men often experience the "glass escalator" (Christine Williams): faster promotion into supervisory roles. Researchers find this advantage is weaker for men of color, an example of intersectionality.</p>`,
  ],
  remember: 'Title IX (1972) = no sex discrimination in schools that get federal money, including sports.',
};

const sexualityTheories = {
  id: 'sexuality-theories',
  title: 'Studying sexuality: Kinsey and the three perspectives',
  levels: [
    `<p>Scientists who asked thousands of people about their lives found that people's attractions don't always fit into just two neat boxes.</p>`,
    `<ul><li><b>Alfred Kinsey</b> (1940s and 1950s) surveyed thousands of Americans and proposed a <b>scale</b> from exclusively heterosexual (0) to exclusively homosexual (6).</li>
     <li><b>Functionalists</b>: norms about sex regulate reproduction and family formation.</li>
     <li><b>Conflict theorists</b>: groups with power define which sexualities are "normal," and others face discrimination.</li>
     <li><b>Interactionists</b>: the meanings of sexual behavior are learned and change over time (for example, sexual scripts).</li></ul>`,
    `<ul><li>Kinsey's samples were not random, but his work showed far more variation in sexual behavior than Americans assumed and helped move sexuality into scientific study.</li>
     <li><b>Queer theory</b> challenges fixed categories of sexuality and gender and questions heteronormativity.</li>
     <li>Legal change: <i>Lawrence v. Texas</i> (2003) struck down sodomy laws; <i>Obergefell v. Hodges</i> (2015) legalized same-sex marriage nationwide; <i>Bostock v. Clayton County</i> (2020) held that firing someone for being gay or transgender is sex discrimination.</li>
     <li>LGBTQ youth face higher rates of homelessness and suicide risk, linked to family rejection and stigma rather than identity itself.</li></ul>`,
    `<p>Minority stress theory (Ilan Meyer) explains higher rates of depression and anxiety among sexual minorities as a result of stigma, discrimination and concealment, not sexual orientation itself. Supportive policies and family acceptance are associated with better mental health outcomes.</p>`,
  ],
  remember: 'Kinsey scale: 0 to 6. Sexuality is a continuum, not two boxes.',
};

export default {
  sections: { basics: [genderTheories], inequality: [genderPower], sexuality: [sexualityTheories] },
  flashcards: {
    basics: [
      { front: 'Margaret Mead (gender)', back: 'Anthropologist whose New Guinea studies showed gender roles vary across cultures.' },
      { front: 'Engels on gender', back: 'Linked women\'s subordination to private property and inheritance.' },
      { front: 'Liberal vs. radical feminism', back: 'Liberal: equal rights within the system. Radical: patriarchy itself is the root of oppression.' },
    ],
    inequality: [
      { front: 'Title IX (1972)', back: 'Banned sex discrimination in federally funded education programs, including sports.' },
      { front: 'Intimate partner violence', back: 'Physical, sexual or emotional abuse by a current or former partner.' },
      { front: '#MeToo movement', back: 'Movement from 2017 that publicized sexual harassment and assault.' },
    ],
    sexuality: [
      { front: 'Kinsey scale', back: 'A 0 to 6 scale from exclusively heterosexual to exclusively homosexual.' },
      { front: 'Queer theory', back: 'Challenges fixed categories of sexuality and gender.' },
      { front: 'Minority stress theory', back: 'Meyer: stigma and discrimination, not orientation itself, raise mental health risks for sexual minorities.' },
    ],
  },
  questions: [
    mc('k1', 'basics', 2, 'Talcott Parsons said men in families play an ___ role and women an ___ role.', ['instrumental; expressive', 'expressive; instrumental', 'ascribed; achieved', 'primary; secondary'], 0, 'Instrumental = task-oriented; expressive = emotional support.'),
    mc('k2', 'basics', 3, 'Margaret Mead\'s studies of societies in New Guinea are often used to show that...', ['gender roles vary across cultures, so much of gender is learned', 'gender roles are identical everywhere', 'gender is purely biological', 'women are always expressive'], 0, 'Variation across cultures points to socialization.'),
    mc('k3', 'basics', 3, 'Which perspective links women\'s subordination to private property and inheritance?', ['conflict theory (Engels)', 'functionalism (Parsons)', 'symbolic interactionism', 'exchange theory'], 0, 'Engels tied patriarchy to property.'),
    mc('k4', 'basics', 3, 'An activist says women will be equal once laws guarantee equal pay and equal access to jobs. That view is closest to...', ['liberal feminism', 'radical feminism', 'functionalism', 'socialist feminism'], 0, 'Liberal feminism seeks equality through rights and reform.', ['apply']),
    mc('k5', 'basics', 3, 'A writer argues that patriarchy is the root of all oppression and must be dismantled, not reformed. This is...', ['radical feminism', 'liberal feminism', 'functionalism', 'symbolic interactionism'], 0, 'Radical feminism targets patriarchy itself.', ['apply']),
    mc('k6', 'inequality', 2, 'Title IX (1972) prohibits...', ['sex discrimination in federally funded education, including sports', 'racial discrimination in voting', 'age discrimination at work', 'all private school tuition'], 0, 'Title IX transformed women\'s school sports.'),
    mc('k7', 'inequality', 3, 'A study finds teachers praise boys for effort and girls for neatness. Sociologists would say this is part of the...', ['hidden curriculum', 'manifest function', 'glass ceiling', 'sexual script'], 0, 'Schools teach gender expectations without meaning to.', ['apply']),
    mc('k8', 'inequality', 3, 'A male nurse is promoted to unit manager faster than female nurses with the same experience. This is the...', ['glass escalator', 'glass ceiling', 'second shift', 'motherhood penalty'], 0, 'Christine Williams described men\'s advantages in female-dominated jobs.', ['apply']),
    mc('k9', 'inequality', 3, 'Feminist sociologists interpret intimate partner violence mainly as...', ['a way of maintaining power and control', 'a random private event', 'a functional family role', 'caused only by alcohol'], 0, 'Feminists stress power and control.'),
    mc('k10', 'inequality', 2, 'In the U.S. today, who earns the majority of bachelor\'s degrees?', ['women', 'men', 'about exactly half each', 'it is not measured'], 0, 'Women now outnumber men among college graduates.'),
    mc('k11', 'sexuality', 2, 'Alfred Kinsey\'s research suggested that sexual orientation is...', ['a continuum, measured on a 0 to 6 scale', 'always exclusively one of two types', 'determined by birth order', 'the same across all people'], 0, 'Kinsey found wide variation.'),
    mc('k12', 'sexuality', 3, 'Which Supreme Court case legalized same-sex marriage nationwide?', ['Obergefell v. Hodges (2015)', 'Lawrence v. Texas (2003)', 'Brown v. Board of Education (1954)', 'Bostock v. Clayton County (2020)'], 0, 'Obergefell, 2015.'),
    mc('k13', 'sexuality', 3, 'A conflict theorist studying sexuality would focus on...', ['how powerful groups define what is "normal" and stigmatize others', 'how sexual norms regulate reproduction', 'how people learn sexual scripts in interaction', 'the biology of attraction'], 0, 'Conflict theory focuses on power and inequality.'),
    mc('k14', 'sexuality', 3, 'A researcher finds that LGBTQ adults in supportive states report less depression than those in hostile states. This supports...', ['minority stress theory', 'the Kinsey scale', 'the contact hypothesis', 'technological determinism'], 0, 'Stigma, not identity, drives the risk.', ['apply']),
    sata('k15', 'basics', 3, 'Which are branches of feminist theory? Select all that apply.', ['liberal feminism', 'socialist feminism', 'radical feminism', 'instrumental feminism'], [0, 1, 2], 'Instrumental is Parsons\'s role term, not a feminism.'),
    mc('k16', 'sexuality', 4, 'Bostock v. Clayton County (2020) held that...', ['firing someone for being gay or transgender is sex discrimination under the Civil Rights Act', 'same-sex marriage is legal', 'sodomy laws are unconstitutional', 'Title IX covers sports'], 0, 'Bostock extended Title VII protections.'),
  ],
  who: [
    ['Talcott Parsons', 'instrumental and expressive family roles', 'basics'],
    ['Candace West and Don Zimmerman', '"doing gender" in everyday interaction', 'basics'],
    ['Margaret Mead', 'cross-cultural evidence that gender roles are learned', 'basics'],
    ['Friedrich Engels', 'women\'s subordination arising from private property', 'basics'],
    ['Arlie Hochschild', 'the second shift of housework after paid work', 'inequality'],
    ['Christine Williams', 'the glass escalator for men in female-dominated jobs', 'inequality'],
    ['Alfred Kinsey', 'a 0 to 6 scale of sexual orientation', 'sexuality'],
  ],
};
