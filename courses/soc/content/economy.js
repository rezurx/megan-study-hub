// Unit 11: The Economy and Politics (Benokraitis SOC 7e ch. 11; OpenStax 3e ch. 17 and 18).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/economy.js';

const economy = {
  id: 'econ',
  title: 'The economy and work',
  summary: 'Economic systems organize production and distribution. Work in the U.S. has shifted from farms to factories to services.',
  objectives: [
    'Describe the three economic revolutions and sectors of the economy.',
    'Compare capitalism, socialism and mixed economies.',
    'Describe changes in U.S. work: deindustrialization, the service economy, the gig economy and unemployment.',
    'Apply sociological perspectives to the economy.',
  ],
  sections: [
    {
      id: 'econ-systems',
      title: 'Economic systems and sectors',
      levels: [
        `<p>The economy is how a society makes and shares the stuff people need, like food, houses and medicine. Long ago most people farmed. Then most people worked in factories. Now most people work in jobs that help others, like nurses, teachers and store workers.</p>`,
        `<p>The <b>economy</b> is the social institution that organizes the production, distribution and consumption of goods and services.</p>
         <ul><li><b>Primary sector</b>: taking resources from nature (farming, fishing, mining).</li>
         <li><b>Secondary sector</b>: turning raw materials into products (manufacturing).</li>
         <li><b>Tertiary sector</b>: providing services (health care, retail, education). Most U.S. jobs are now here.</li></ul>
         <p><b>Capitalism</b>: private ownership of businesses, profit motive, competition in a free market. <b>Socialism</b>: collective (government) ownership of major industries, meeting everyone's needs. Most countries, including the U.S., have <b>mixed economies</b>.</p>`,
        `<p><b>Economic revolutions</b>: agricultural (plow, surplus, cities), industrial (factories, wage labor; 1700s to 1800s), and information or <b>postindustrial</b> (computers, services; late 1900s onward).</p>
         <p><b>Sectors</b>: primary (extracting), secondary (manufacturing), tertiary (services). Some add a <b>quaternary</b> knowledge sector (research, IT).</p>
         <table><tr><th></th><th>Capitalism</th><th>Socialism</th></tr>
         <tr><td>Ownership</td><td>Private ownership of the means of production</td><td>Collective or state ownership</td></tr>
         <tr><td>Goal</td><td>Profit</td><td>Meeting collective needs</td></tr>
         <tr><td>Mechanism</td><td>Market competition, supply and demand</td><td>Central planning</td></tr>
         <tr><td>Critique</td><td>Inequality, instability, exploitation (Marx)</td><td>Inefficiency, limits on freedom</td></tr></table>
         <ul><li><b>Mixed economy</b> / <b>welfare capitalism</b>: markets plus government regulation and a safety net (Social Security, Medicare). <b>Democratic socialism</b> (Scandinavia): markets plus extensive public services funded by high taxes.</li>
         <li><b>Monopoly</b>: one company controls a market. <b>Oligopoly</b>: a few companies dominate (U.S. health insurers in many regions).</li>
         <li><b>Corporations</b> and <b>multinational corporations</b> (operating in many countries) hold great economic and political power.</li></ul>`,
        `<p>Economic sociologists (Mark Granovetter, Viviana Zelizer) argue that markets are <b>embedded</b> in social relationships: trust, networks and moral meanings shape economic action. Zelizer's work on "pricing the priceless child" and care work shows that people constantly negotiate how money and intimacy mix, which is central to paid caregiving.</p>`,
      ],
      remember: 'Sectors 1-2-3: Pull it from the earth, Put it together, Provide a service.',
    },
    {
      id: 'work',
      title: 'Work in the United States',
      levels: [
        `<p>Many factory jobs have closed or moved to other countries. Lots of new jobs are in hospitals, stores and offices. Some people now do short gig jobs, like driving for an app, instead of having one steady job.</p>`,
        `<ul><li><b>Deindustrialization</b>: the loss of manufacturing jobs, as factories close or move overseas.</li>
         <li><b>Outsourcing</b> (offshoring): sending work to lower-wage countries.</li>
         <li><b>Primary labor market</b>: good jobs with high pay, benefits and security. <b>Secondary labor market</b>: low-paying jobs with few benefits and little security.</li>
         <li><b>Gig economy</b>: short-term, freelance or app-based work (rideshare, delivery).</li>
         <li><b>Unemployment</b>: people looking for work but unable to find it. <b>Underemployment</b>: working part-time when you want full-time, or in a job below your skill level.</li>
         <li><b>Labor unions</b> negotiate wages and working conditions. Union membership has declined sharply.</li></ul>`,
        `<ul><li><b>Postindustrial economy</b>: services and information dominate; health care is now one of the largest U.S. employers.</li>
         <li><b>Dual labor market</b>: primary (professional, stable) vs. secondary (low-wage, unstable; disproportionately women, minorities and immigrants).</li>
         <li><b>Contingent and gig work</b>: temporary, part-time, contract and platform work; flexible but usually without health insurance, retirement or legal protections of employees. Travel nursing and per diem shifts are health care examples.</li>
         <li><b>Unemployment</b> types: <b>frictional</b> (between jobs), <b>structural</b> (skills or location mismatch, as after factory closures), <b>cyclical</b> (recessions). <b>Discouraged workers</b> have stopped looking and are not counted as unemployed.</li>
         <li><b>Automation</b> and <b>artificial intelligence</b>: replacing routine tasks; debated effects on jobs.</li>
         <li><b>Unions</b>: about a third of private-sector workers in the 1950s; under about 7% today. Nurses' unions remain active in some states.</li>
         <li><b>Alienation</b> (Marx) and job satisfaction: workers who lack control over their work report lower satisfaction.</li></ul>
         <p><b>Perspectives</b>: functionalists see the economy providing goods and jobs and stability; conflict theorists see capitalism concentrating wealth and exploiting labor; feminists highlight unpaid household labor and occupational segregation; interactionists study meaning and identity at work.</p>`,
        `<p>Research on "precarious work" (Arne Kalleberg) links the rise of insecure jobs since the 1970s to weaker unions, globalization and shareholder-value management. Burnout research in nursing connects staffing ratios and workload to patient mortality (Linda Aiken's studies found each added patient per nurse raised surgical patient mortality), a vivid case where organizational economics directly affects health.</p>`,
      ],
      remember: 'Unemployment types: Frictional (between jobs), Structural (skills don\'t fit), Cyclical (recession).',
    },
  ],
  flashcards: [
    { front: 'Economy', back: 'The institution that organizes production, distribution and consumption of goods and services.' },
    { front: 'Primary, secondary, tertiary sectors', back: 'Extracting resources; manufacturing; providing services.' },
    { front: 'Capitalism', back: 'Private ownership, profit motive and market competition.' },
    { front: 'Socialism', back: 'Collective ownership of major industries aimed at meeting collective needs.' },
    { front: 'Mixed economy', back: 'Combines markets with government regulation and social programs.' },
    { front: 'Deindustrialization', back: 'Loss of manufacturing jobs as factories close or move away.' },
    { front: 'Gig economy', back: 'Short-term, freelance or app-based work with few benefits.' },
    { front: 'Underemployment', back: 'Working part-time when wanting full-time, or in a job below one\'s skills.' },
    { front: 'Primary vs. secondary labor market', back: 'Primary: secure, well-paid jobs. Secondary: low-paid, insecure jobs.' },
    { front: 'Oligopoly', back: 'A few large companies dominate a market.' },
  ],
};

const politics = {
  id: 'politics',
  title: 'Power, authority and politics',
  summary: 'Power is getting your way; authority is power people accept as legitimate. Sociologists debate who really rules.',
  objectives: [
    'Distinguish power and authority.',
    'Describe Weber\'s three types of authority.',
    'Compare types of government: monarchy, authoritarianism, totalitarianism, democracy.',
    'Compare the pluralist and power elite models.',
    'Describe patterns of political participation in the U.S.',
  ],
  sections: [
    {
      id: 'authority',
      title: 'Power and Weber\'s types of authority',
      levels: [
        `<p>Power is being able to make things happen even when others don't want them to. When people agree that someone has the right to be in charge, like a fair judge or a chosen leader, that's called authority.</p>`,
        `<ul><li><b>Politics</b>: the social institution through which power is gained and used.</li>
         <li><b>Power</b> (Weber): the ability to get your way even when others resist.</li>
         <li><b>Authority</b>: power that people accept as <b>legitimate</b> (right and fair).</li></ul>
         <p>Max Weber's three types of authority:</p>
         <ul><li><b>Traditional</b>: based on custom and long-standing beliefs (kings, tribal elders).</li>
         <li><b>Charismatic</b>: based on a leader's extraordinary personal qualities (Martin Luther King Jr., Gandhi).</li>
         <li><b>Rational-legal</b>: based on written laws and rules; power belongs to the office, not the person (presidents, hospital administrators).</li></ul>`,
        `<ul><li><b>Power</b>: may rest on force (coercion), influence (persuasion) or authority (legitimacy).</li>
         <li><b>Traditional authority</b>: legitimacy from custom ("it has always been this way"); hereditary rulers.</li>
         <li><b>Charismatic authority</b>: legitimacy from devotion to an exceptional leader; unstable because it depends on one person. <b>Routinization of charisma</b>: after the leader dies, authority is transferred into traditional or rational-legal forms (a movement becomes an organization).</li>
         <li><b>Rational-legal authority</b>: legitimacy from rules and procedures; typical of modern bureaucracies and democracies. Officials can be removed by legal process.</li></ul>
         <p><b>Types of government</b></p>
         <ul><li><b>Monarchy</b>: rule by one person from a royal family (absolute or constitutional).</li>
         <li><b>Authoritarianism</b>: power concentrated in a leader or small group; citizens have little say (military juntas, dictatorships).</li>
         <li><b>Totalitarianism</b>: the government controls almost every aspect of life, including media and private life (North Korea, Nazi Germany).</li>
         <li><b>Democracy</b>: power exercised by the people, usually through elected <b>representatives</b> (representative democracy).</li></ul>`,
        `<p>Research on "democratic backsliding" (Steven Levitsky and Daniel Ziblatt, <i>How Democracies Die</i>) shows that modern democracies more often erode gradually through elected leaders weakening courts, media and election rules than through coups. Weber's ideal types remain useful because real leaders often mix them, such as a charismatic president operating within rational-legal limits.</p>`,
      ],
      remember: 'Weber\'s authority: T-C-R. Tradition ("always been"), Charisma ("amazing person"), Rules ("the office").',
    },
    {
      id: 'who-rules',
      title: 'Who rules? Pluralism, the power elite and participation',
      levels: [
        `<p>Who really makes the big decisions in the country? Some people think lots of different groups take turns winning. Others think a small group of very rich and powerful people runs most things behind the scenes.</p>`,
        `<ul><li><b>Pluralist model</b> (functionalist): power is spread among many competing groups (unions, businesses, churches, advocacy groups); none dominates.</li>
         <li><b>Power elite model</b> (C. Wright Mills, conflict): a small group of leaders from big business, the government and the military make the most important decisions.</li>
         <li><b>Interest groups</b> and <b>lobbyists</b> try to influence laws. <b>Political action committees (PACs)</b> raise money for candidates.</li></ul>
         <p>Voter turnout in the U.S. is lower than in many democracies. Older, wealthier and more educated people vote at higher rates.</p>`,
        `<ul><li><b>Pluralism</b> (Robert Dahl): power is dispersed; groups bargain and compromise; government acts as a referee.</li>
         <li><b>Power elite</b> (Mills, 1956): the heads of corporations, the executive branch and the military form an interlocking elite, moving between positions (the "revolving door").</li>
         <li><b>Ruling class</b> (G. William Domhoff): the corporate rich shape policy through think tanks, lobbying and campaign finance.</li>
         <li><b>Interest groups</b>, <b>lobbying</b>, <b>PACs</b> and <b>super PACs</b> (after <i>Citizens United</i>, 2010, allowing unlimited independent spending).</li>
         <li><b>Political socialization</b>: learning political attitudes, mostly from family.</li>
         <li><b>Participation</b>: turnout is higher among older, wealthier, more educated, and white citizens; <b>voter apathy</b> and barriers (registration rules, ID laws, work schedules) lower participation.</li>
         <li><b>Military-industrial complex</b> (Eisenhower): close ties between the military and defense contractors.</li></ul>
         <p><b>Perspectives</b>: functionalist (government maintains order, provides services, protects from external threats), conflict (government serves the powerful), feminist (women's underrepresentation in office), interactionist (how political symbols, slogans and identities are created).</p>`,
        `<p>Martin Gilens and Benjamin Page's study of nearly 1,800 policy issues found that policy outcomes tracked the preferences of economic elites and business groups far more than those of average citizens, which many read as support for elite models; critics point out that average and elite preferences often coincide. Political polarization research shows Americans increasingly sort into parties by geography, religion and education ("affective polarization").</p>`,
      ],
      remember: 'Pluralism = Plenty of groups share power. Power elite = a Few at the top (Mills).',
    },
  ],
  flashcards: [
    { front: 'Power vs. authority', back: 'Power: ability to get your way despite resistance. Authority: power seen as legitimate.' },
    { front: 'Traditional authority', back: 'Legitimacy based on custom and long-standing practice.' },
    { front: 'Charismatic authority', back: 'Legitimacy based on a leader\'s extraordinary personal qualities.' },
    { front: 'Rational-legal authority', back: 'Legitimacy based on written rules and the office, not the person.' },
    { front: 'Routinization of charisma', back: 'Turning charismatic authority into traditional or rational-legal authority.' },
    { front: 'Totalitarianism', back: 'Government controls nearly every aspect of public and private life.' },
    { front: 'Pluralist model', back: 'Power is shared among many competing groups.' },
    { front: 'Power elite', back: 'Mills: a small group of corporate, political and military leaders holds most power.' },
    { front: 'Political action committee (PAC)', back: 'An organization that raises money to support candidates or causes.' },
  ],
};

const questions = [
  // econ
  mc('e1', 'econ', 1, 'Most people in the U.S. today work in jobs that...', ['provide services, like nursing and retail', 'farm the land', 'mine coal', 'build ships by hand'], 0, 'The tertiary (service) sector is the largest.'),
  mc('e2', 'econ', 2, 'Manufacturing cars and clothing is part of the...', ['secondary sector', 'primary sector', 'tertiary sector', 'quaternary sector'], 0, 'The secondary sector turns raw materials into goods.'),
  mc('e3', 'econ', 2, 'An economic system based on private ownership, profit and market competition is...', ['capitalism', 'socialism', 'communism', 'feudalism'], 0, 'Capitalism centers on private property and markets.'),
  mc('e4', 'econ', 3, 'A registered nurse works in which sector of the economy?', ['tertiary', 'primary', 'secondary', 'extractive'], 0, 'Health care is a service.', ['apply']),
  mc('e5', 'econ', 3, 'A country with private businesses but also public health insurance, Social Security and strong regulations has a...', ['mixed economy', 'pure capitalist economy', 'pure socialist economy', 'feudal economy'], 0, 'Most modern nations, including the U.S., are mixed economies.', ['apply']),
  mc('e6', 'econ', 3, 'A Tennessee town loses its auto parts plant when the company moves production to Mexico. This is an example of...', ['deindustrialization and outsourcing', 'the gig economy', 'socialism', 'the primary sector growing'], 0, 'Factory jobs leaving for lower-wage countries is deindustrialization through outsourcing.', ['apply']),
  mc('e7', 'econ', 3, 'A woman with a bachelor\'s degree works 20 hours a week at a coffee shop because she cannot find full-time work in her field. She is...', ['underemployed', 'unemployed', 'a discouraged worker', 'in the primary labor market'], 0, 'Underemployment means working below one\'s skills or desired hours.', ['apply']),
  mc('e8', 'econ', 3, 'Workers lose jobs because their skills no longer match available jobs after automation. This is ___ unemployment.', ['structural', 'frictional', 'cyclical', 'seasonal'], 0, 'Structural unemployment results from a mismatch of skills or location.', ['apply']),
  mc('e9', 'econ', 3, 'A rideshare driver who works through an app, has no health insurance from the company, and is paid per trip works in the...', ['gig economy', 'primary labor market', 'secondary sector', 'public sector'], 0, 'Gig work is short-term, app-based and usually without benefits.', ['apply']),
  mc('e10', 'econ', 3, 'A market dominated by just a few large companies is an...', ['oligopoly', 'monopoly', 'oligarchy', 'cooperative'], 0, 'Oligopoly: a few firms; monopoly: one firm.'),
  mc('e11', 'econ', 3, 'Which perspective argues that capitalism concentrates wealth and exploits workers?', ['conflict', 'functionalist', 'symbolic interactionist', 'pluralist'], 0, 'Conflict theory, following Marx, emphasizes exploitation.'),
  mc('e12', 'econ', 2, 'People who want jobs but have stopped looking, and so are not counted as unemployed, are...', ['discouraged workers', 'underemployed workers', 'gig workers', 'frictionally unemployed'], 0, 'Discouraged workers are left out of the official unemployment rate.'),
  sata('e13', 'econ', 3, 'Which are typical features of the secondary labor market? Select all that apply.', ['low wages', 'few benefits', 'little job security', 'high professional prestige'], [0, 1, 2], 'Secondary labor market jobs are low-paid and insecure.'),
  mc('e14', 'econ', 4, 'Linda Aiken\'s nurse staffing research found that...', ['each additional patient per nurse was associated with higher surgical patient mortality', 'staffing has no effect on outcomes', 'more patients per nurse improved outcomes', 'only physician staffing matters'], 0, 'Workload is an organizational factor with direct health effects.'),
  // politics
  mc('p1', 'politics', 1, 'When people agree that someone has the right to be in charge, that is called...', ['authority', 'force', 'luck', 'a folkway'], 0, 'Authority is legitimate power.'),
  mc('p2', 'politics', 2, 'Weber defined power as...', ['the ability to get your way even when others resist', 'wealth only', 'being liked by many people', 'having a job title'], 0, 'Power can exist with or without legitimacy.'),
  mc('p3', 'politics', 2, 'Authority based on a leader\'s extraordinary personal qualities is...', ['charismatic', 'traditional', 'rational-legal', 'totalitarian'], 0, 'Charismatic authority rests on devotion to the leader.'),
  mc('p4', 'politics', 3, 'A hospital\'s chief nursing officer can give orders because of her official position, which is defined by written policies. This is ___ authority.', ['rational-legal', 'charismatic', 'traditional', 'coercive'], 0, 'Rational-legal authority belongs to the office.', ['apply']),
  mc('p5', 'politics', 3, 'A king rules because his family has ruled for centuries. This is ___ authority.', ['traditional', 'charismatic', 'rational-legal', 'democratic'], 0, 'Traditional authority rests on custom.', ['apply']),
  mc('p6', 'politics', 3, 'Martin Luther King Jr. inspired millions through his personal vision and speeches, without holding public office. This is ___ authority.', ['charismatic', 'rational-legal', 'traditional', 'totalitarian'], 0, 'King\'s authority came from personal qualities.', ['apply']),
  mc('p7', 'politics', 3, 'After a charismatic founder dies, the movement writes bylaws and elects officers. Weber called this...', ['the routinization of charisma', 'totalitarianism', 'the iron law of oligarchy', 'deindustrialization'], 0, 'Charisma is transformed into stable rules.', ['apply']),
  mc('p8', 'politics', 3, 'A government that controls the media, schools, economy and even private life is...', ['totalitarian', 'democratic', 'a constitutional monarchy', 'pluralist'], 0, 'Totalitarianism seeks total control.'),
  mc('p9', 'politics', 3, 'C. Wright Mills argued that the U.S. is run by a...', ['power elite of corporate, political and military leaders', 'large number of competing groups', 'hereditary monarchy', 'working-class majority'], 0, 'Mills described an interlocking power elite.'),
  mc('p10', 'politics', 3, 'A political scientist argues that unions, business groups, churches and advocacy groups all compete and no single group dominates. This is the...', ['pluralist model', 'power elite model', 'ruling class model', 'totalitarian model'], 0, 'Pluralism sees power as dispersed.', ['apply']),
  mc('p11', 'politics', 3, 'A former Pentagon official becomes an executive at a defense contractor, then returns to government. This "revolving door" supports...', ['the power elite model', 'the pluralist model', 'traditional authority', 'cultural relativism'], 0, 'Movement among elite positions is central to Mills\'s argument.', ['apply']),
  mc('p12', 'politics', 2, 'Which group of Americans tends to vote at the highest rates?', ['older, wealthier, more educated citizens', 'young adults ages 18 to 24', 'people with the lowest incomes', 'people who recently moved'], 0, 'Turnout rises with age, income and education.'),
  sata('p13', 'politics', 3, 'Which are Weber\'s three types of authority? Select all that apply.', ['traditional', 'charismatic', 'rational-legal', 'coercive', 'pluralist'], [0, 1, 2], 'Coercion is power without legitimacy; pluralism is a model of power distribution.'),
  mc('p14', 'politics', 4, 'Gilens and Page\'s study of U.S. policy outcomes found that policies tracked...', ['the preferences of economic elites and business groups much more than average citizens', 'only average citizens\' preferences', 'no group\'s preferences', 'only the military\'s preferences'], 0, 'Their findings are often cited in support of elite models.'),
  mc('p15', 'politics', 2, 'A system in which citizens elect representatives to make decisions is a...', ['representative democracy', 'monarchy', 'totalitarian state', 'theocracy'], 0, 'The U.S. is a representative democracy.'),
];

export default extend({
  id: 'economy',
  title: 'The Economy and Politics',
  intro: 'How economies are organized, how work in the U.S. has changed, the difference between power and authority, kinds of government, and who really rules.',
  lessons: [economy, politics],
  questions,
  glossary: [
    { term: 'capitalism', say: 'KAP-ih-tul-iz-um', def: 'Private ownership and market competition.', lesson: 'econ' },
    { term: 'socialism', say: 'SOH-shul-iz-um', def: 'Collective ownership to meet collective needs.', lesson: 'econ' },
    { term: 'tertiary sector', say: 'TER-shee-air-ee SEK-ter', def: 'The service part of the economy.', lesson: 'econ' },
    { term: 'deindustrialization', say: 'dee-in-dus-tree-ul-ih-ZAY-shun', def: 'Loss of manufacturing jobs.', lesson: 'econ' },
    { term: 'oligopoly', say: 'ol-ih-GOP-uh-lee', def: 'Market dominated by a few firms.', lesson: 'econ' },
    { term: 'charismatic', say: 'kair-iz-MAT-ik', def: 'Based on extraordinary personal qualities.', lesson: 'politics' },
    { term: 'legitimacy', say: 'luh-JIT-ih-muh-see', def: 'Acceptance of power as rightful.', lesson: 'politics' },
    { term: 'totalitarianism', say: 'toh-tal-ih-TAIR-ee-un-iz-um', def: 'Total government control of life.', lesson: 'politics' },
    { term: 'pluralism', say: 'PLOOR-uh-liz-um', def: 'Power shared among many groups.', lesson: 'politics' },
  ],
}, more);
