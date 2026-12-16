// Unit 8: Social Stratification, United States and Global (Benokraitis SOC 7e ch. 8; OpenStax 3e ch. 9 and 10).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/stratification.js';

const systems = {
  id: 'systems',
  title: 'Systems and theories of stratification',
  summary: 'Every society ranks people. Slavery, caste and class are the main systems, and theorists disagree about why ranking exists.',
  objectives: [
    'Define social stratification and life chances.',
    'Compare slavery, caste and class systems, and open versus closed systems.',
    'Explain Marx\'s and Weber\'s views of stratification (class, status, power).',
    'Explain the Davis-Moore thesis and its critiques.',
  ],
  sections: [
    {
      id: 'strat-systems',
      title: 'Slavery, caste and class',
      levels: [
        `<p>In every society, some people have more money, power and respect than others. It's like a ladder with people on different steps. In some societies you're stuck on the step you were born on. In others you can climb up or slide down.</p>`,
        `<p><b>Social stratification</b> is a society's ranking of people into layers based on wealth, power and prestige. Your position shapes your <b>life chances</b>: your odds of good health, education, a long life and success.</p>
         <ul><li><b>Slavery</b>: some people legally own others.</li>
         <li><b>Caste system</b>: position is fixed at birth by family; marrying or changing jobs outside your caste is forbidden (traditional India, apartheid South Africa). A <b>closed system</b>.</li>
         <li><b>Class system</b>: position is based partly on birth and partly on achievement; people can move up or down. An <b>open system</b>.</li></ul>
         <p><b>Social mobility</b> is movement from one layer to another.</p>`,
        `<p><b>Social stratification</b>: a structured ranking of groups that is (1) a trait of society, not just individuals, (2) persistent across generations, (3) universal but variable, and (4) supported by beliefs that make it seem fair. <b>Life chances</b> (Weber) include infant survival, life expectancy, education and health.</p>
         <ul><li><b>Slavery</b>: the most extreme inequality; people treated as property. Still exists today as forced labor and human trafficking.</li>
         <li><b>Caste</b>: ascribed, hereditary, <b>endogamous</b> (marry within the caste), rigid. India's caste system was outlawed in 1950 but persists informally.</li>
         <li><b>Class</b>: based largely on economic position; mixes ascribed and achieved status; <b>open</b> to mobility, at least in principle. <b>Meritocracy</b> is an ideal system where position depends entirely on talent and effort; no real society fully achieves it.</li>
         <li><b>Estate system</b> (feudal Europe): nobility, clergy, commoners, with land as the basis of power.</li></ul>
         <p><b>Open vs. closed systems</b>: open systems allow mobility based on achievement; closed systems allow little or none.</p>`,
        `<p>Social scientists track inequality with the <b>Gini coefficient</b> (0 = perfect equality, 1 = one person has everything); the U.S. has one of the highest Gini values among rich democracies. The "Great Gatsby curve" (Alan Krueger) shows that countries with more income inequality tend to have less intergenerational mobility, challenging the idea that high inequality is the price of opportunity.</p>`,
      ],
      remember: 'Caste = Cast in stone at birth (closed). Class = you can Climb (open).',
    },
    {
      id: 'strat-theories',
      title: 'Marx, Weber and Davis-Moore',
      levels: [
        `<p>Why are some people rich and others poor? One thinker said it's because rich owners take advantage of workers. Another said money isn't the only thing; respect and power matter too. Others said important jobs pay more so the best people will do them.</p>`,
        `<ul><li><b>Karl Marx</b>: society has two main classes: the <b>bourgeoisie</b> (owners) and the <b>proletariat</b> (workers). Owners get rich by paying workers less than the value they create.</li>
         <li><b>Max Weber</b>: stratification has three parts: <b>class</b> (wealth), <b>status</b> (prestige, respect), and <b>power</b> (ability to get your way). They don't always match.</li>
         <li><b>Davis-Moore thesis</b> (functionalist): inequality is necessary; important jobs that need lots of training must pay more to attract talented people.</li>
         <li>Critics say Davis-Moore ignores that many people never get the chance to train, and that pay often doesn't match importance (childcare workers vs. celebrities).</li></ul>`,
        `<p><b>Marx</b>: class is defined by relationship to the <b>means of production</b>. Capitalists extract <b>surplus value</b> from workers. Workers suffer <b>alienation</b>. <b>False consciousness</b> (accepting the ideas of the ruling class) prevents workers from seeing shared interests; <b>class consciousness</b> could lead to revolution.</p>
         <p><b>Weber's three dimensions</b> (multidimensional approach):</p>
         <ul><li><b>Class</b>: economic position; life chances in the market.</li>
         <li><b>Status</b>: social honor or prestige (<b>occupational prestige</b>: physicians and nurses rank high; a clergy member may have high status but modest income).</li>
         <li><b>Power</b> (party): ability to achieve goals despite resistance.</li></ul>
         <p><b>Socioeconomic status (SES)</b>: a combined measure of income, education and occupational prestige, which grows out of Weber's approach.</p>
         <p><b>Davis-Moore thesis</b> (1945): stratification is <b>functional</b>; society must motivate the most qualified people to fill the most important positions by attaching higher rewards.</p>
         <p><b>Critiques</b> (Melvin Tumin): importance is hard to measure; rewards reflect power, not just importance; stratification blocks talent among the poor; inequality passes down generations. <b>Symbolic interactionists</b> study how class shows up in everyday life (<b>conspicuous consumption</b>, Thorstein Veblen; tastes and speech).</p>`,
        `<p>Erik Olin Wright updated Marx with "contradictory class locations" for managers and professionals, who are both workers and controllers of others. Bourdieu added <b>cultural capital</b> and <b>social capital</b> to economic capital. Recent work on the "top 1%" (Thomas Piketty) shows that returns on capital exceeding economic growth (r &gt; g) tend to concentrate wealth over time.</p>`,
      ],
      remember: 'Weber\'s 3 Ps: Property (class), Prestige (status), Power.',
    },
  ],
  flashcards: [
    { front: 'Social stratification', back: 'A society\'s structured ranking of people by wealth, power and prestige.' },
    { front: 'Life chances', back: 'Weber: the odds of good outcomes (health, education, long life) linked to one\'s position.' },
    { front: 'Caste system', back: 'Closed system: status fixed at birth, marriage within caste.' },
    { front: 'Class system', back: 'Open system: position based partly on achievement; mobility possible.' },
    { front: 'Meritocracy', back: 'An ideal system where rewards depend only on talent and effort.' },
    { front: 'Weber\'s three dimensions of stratification', back: 'Class (wealth), status (prestige), power.' },
    { front: 'Davis-Moore thesis', back: 'Functionalist: inequality motivates talented people to fill important positions.' },
    { front: 'Socioeconomic status (SES)', back: 'A combined measure of income, education and occupational prestige.' },
    { front: 'False consciousness', back: 'Marx: workers adopting beliefs that support the class that exploits them.' },
  ],
};

const usClass = {
  id: 'usclass',
  title: 'Class, poverty and mobility in the United States',
  summary: 'Wealth is far more unequal than income. Poverty has social causes, and mobility is more limited than many believe.',
  objectives: [
    'Distinguish income from wealth and describe U.S. inequality.',
    'Describe the U.S. class structure.',
    'Distinguish absolute and relative poverty and describe who is poor.',
    'Compare individual and structural explanations of poverty.',
    'Distinguish intergenerational, intragenerational, horizontal, vertical and structural mobility.',
  ],
  sections: [
    {
      id: 'income-wealth',
      title: 'Income, wealth and class',
      levels: [
        `<p>Income is the money you get from your paycheck each week. Wealth is everything you own, like a house or savings, minus what you owe. Some families earn a little but own a lot from their grandparents; others earn okay but own almost nothing.</p>`,
        `<ul><li><b>Income</b>: money received over a period of time (wages, salaries, investment earnings).</li>
         <li><b>Wealth</b>: the value of everything you own (homes, savings, stocks) minus your debts. Wealth is passed down across generations.</li></ul>
         <p>In the U.S., wealth is much more unequal than income: the richest 10% of households own about two-thirds of all wealth.</p>
         <p>A common model of the <b>U.S. class structure</b>: upper class, upper-middle class, middle class, working class, working poor, and the underclass (the very poor).</p>`,
        `<p><b>Income vs. wealth</b>: income is a flow; wealth is a stock. Wealth provides security in emergencies (an illness or layoff), pays for college, and can be inherited, so it reproduces class across generations. The racial wealth gap is far larger than the income gap: typical white households hold several times the wealth of typical Black households, rooted partly in historical exclusion from homeownership (redlining).</p>
         <p><b>U.S. class structure</b> (a commonly used model, based on Gilbert and Kahl):</p>
         <ul><li><b>Upper (capitalist) class</b> (about 1%): wealth from investments and inheritance; "old money" vs. "new money."</li>
         <li><b>Upper-middle class</b>: highly educated professionals and managers (physicians, attorneys).</li>
         <li><b>Middle (lower-middle) class</b>: semi-professionals, lower managers, skilled crafts and some nurses and teachers.</li>
         <li><b>Working class</b>: factory, clerical and service jobs with less security.</li>
         <li><b>Working poor</b>: employed but earning too little to escape poverty.</li>
         <li><b>Underclass</b>: persistently poor, often outside the formal labor market.</li></ul>
         <p><b>Class matters</b> for health and life expectancy, education, family life and political participation.</p>`,
        `<p>Raj Chetty's research with tax records found that a child born in 1940 had about a 90% chance of earning more than their parents, versus about 50% for a child born in 1980, mostly because growth became more unequally shared. Chetty's "Opportunity Atlas" shows mobility varies sharply by neighborhood, with segregation, income inequality, school quality, family structure and social capital as key correlates.</p>`,
      ],
      remember: 'Income = what comes IN (flow). Wealth = what you have WAITING (stock).',
    },
    {
      id: 'poverty-mobility',
      title: 'Poverty and social mobility',
      levels: [
        `<p>Some people are so poor they can't get enough food or a safe place to live. Others aren't starving but have much less than most people around them. Being poor isn't just about one person's choices. Things like jobs leaving town or low pay matter a lot.</p>`,
        `<ul><li><b>Absolute poverty</b>: not having enough to meet basic needs like food, shelter and health care.</li>
         <li><b>Relative poverty</b>: having much less than most people in your society.</li>
         <li>The U.S. government uses an official <b>poverty line</b> (threshold) based on family size.</li></ul>
         <p><b>Who is poor in the U.S.?</b> Children, women (the <b>feminization of poverty</b>), single-mother families, and Black, Hispanic and Native American people have higher poverty rates.</p>
         <p><b>Explanations</b>: <b>individual</b> (lack of effort or skills) vs. <b>structural</b> (low wages, job loss, discrimination, lack of child care). Sociologists stress structural causes.</p>
         <p><b>Social mobility</b>: <b>intergenerational</b> (between parents and children) and <b>intragenerational</b> (within one person's lifetime). <b>Upward</b> or <b>downward</b>.</p>`,
        `<ul><li><b>Absolute poverty</b>: deprivation of basic necessities. <b>Relative poverty</b>: deprivation relative to the society's standard of living.</li>
         <li><b>Official poverty line</b>: developed in the 1960s (Mollie Orshansky) as about three times the cost of a minimum food budget; criticized for ignoring housing, child care, medical costs and benefits. The <b>Supplemental Poverty Measure</b> addresses some of this.</li>
         <li><b>Feminization of poverty</b> (Diana Pearce): women and their children make up a growing share of the poor, due to the pay gap, single parenthood and caregiving.</li>
         <li><b>Explanations</b>: <b>culture of poverty</b> (Oscar Lewis: values that perpetuate poverty) and <b>individualistic</b> explanations vs. <b>structural</b> explanations (William Julius Wilson: deindustrialization removed jobs from inner cities, <i>When Work Disappears</i>). Most sociologists see structural causes as primary.</li>
         <li><b>Functions of poverty</b> (Herbert Gans): poverty provides cheap labor and jobs for those who serve the poor, which helps explain why it persists.</li></ul>
         <p><b>Types of mobility</b></p>
         <ul><li><b>Vertical</b> (up or down the ladder) vs. <b>horizontal</b> (change of position at the same level, such as an RN changing hospitals).</li>
         <li><b>Intergenerational</b> (child vs. parents) vs. <b>intragenerational</b> (during one career).</li>
         <li><b>Structural mobility</b>: movement caused by changes in the economy rather than individual effort (the growth of health care jobs; the loss of factory jobs).</li></ul>`,
        `<p>Matthew Desmond's <i>Evicted</i> (2016) showed eviction as a cause, not just a consequence, of poverty, and his <i>Poverty, by America</i> (2023) argues that the non-poor benefit from poverty through cheap labor, low prices and tax policies favoring homeowners. The expanded Child Tax Credit of 2021 cut measured child poverty nearly in half for a year, then child poverty rose after it expired, a natural experiment in structural policy.</p>`,
      ],
      remember: 'Absolute = can\'t meet basic needs. Relative = less than those around you.',
    },
  ],
  flashcards: [
    { front: 'Income vs. wealth', back: 'Income: money received over time. Wealth: assets owned minus debts.' },
    { front: 'Absolute poverty', back: 'Lacking resources to meet basic needs like food and shelter.' },
    { front: 'Relative poverty', back: 'Having much less than the average standard of living in one\'s society.' },
    { front: 'Feminization of poverty', back: 'Women and their children make up a growing share of the poor.' },
    { front: 'Culture of poverty', back: 'Oscar Lewis: the idea that values of the poor perpetuate poverty (widely criticized).' },
    { front: 'Structural explanation of poverty', back: 'Poverty results from economic and social structures (low wages, job loss, discrimination).' },
    { front: 'Intergenerational vs. intragenerational mobility', back: 'Inter: between parents and children. Intra: within one person\'s lifetime.' },
    { front: 'Horizontal mobility', back: 'Changing positions without changing social rank.' },
    { front: 'Structural mobility', back: 'Mobility caused by changes in the economy rather than individual effort.' },
    { front: 'Working poor', back: 'People who work but earn too little to escape poverty.' },
  ],
};

const globalStrat = {
  id: 'global',
  title: 'Global stratification',
  summary: 'Countries are ranked too. Modernization, dependency and world-systems theories explain why some nations are rich and others poor.',
  objectives: [
    'Describe high-, middle- and low-income countries.',
    'Compare modernization theory, dependency theory and world-systems theory.',
    'Explain core, semi-periphery and periphery nations.',
  ],
  sections: [
    {
      id: 'global-theories',
      title: 'Rich and poor nations',
      levels: [
        `<p>Some countries have lots of money, good hospitals and schools. Others don't. Some people think poor countries just need to change their ways. Others think rich countries took advantage of poor ones and still do.</p>`,
        `<p><b>Global stratification</b> is the unequal distribution of wealth, power and prestige among nations. The World Bank groups countries into <b>high-income</b>, <b>middle-income</b> and <b>low-income</b> nations.</p>
         <ul><li><b>Modernization theory</b>: poor countries are poor because they have traditional values and technology; they will get richer by adopting modern values, technology and industry like Western nations did.</li>
         <li><b>Dependency theory</b>: poor countries are poor because rich countries exploited them through <b>colonialism</b> and still do through debt and trade.</li>
         <li><b>World-systems theory</b> (Immanuel Wallerstein): the world economy has <b>core</b> nations (rich, powerful), <b>semi-periphery</b> nations (in between) and <b>periphery</b> nations (poor, supply raw materials and cheap labor).</li></ul>`,
        `<p><b>Global stratification</b>: measured by gross national income per person, human development (the UN Human Development Index combines income, education and life expectancy), and extreme poverty (living on less than about $2 a day). Low-income nations have higher infant mortality and lower life expectancy.</p>
         <p><b>Modernization theory</b> (functionalist; W. W. Rostow's stages of growth: traditional, take-off, drive to maturity, high mass consumption). Critics: ethnocentric (assumes the Western path is the only one) and ignores how rich nations shape poor ones.</p>
         <p><b>Dependency theory</b> (conflict; Andre Gunder Frank): <b>colonialism</b> and <b>neocolonialism</b> (economic control without political rule, through debt, trade terms and multinational corporations) keep poor nations dependent.</p>
         <p><b>World-systems theory</b> (Wallerstein, conflict): a single capitalist world economy.</p>
         <ul><li><b>Core</b>: rich, industrialized, diversified economies (U.S., Western Europe, Japan).</li>
         <li><b>Semi-periphery</b>: industrializing, in between (Brazil, Mexico, India, China).</li>
         <li><b>Periphery</b>: poor, export raw materials and cheap labor, dependent on the core (much of sub-Saharan Africa).</li></ul>
         <p><b>Multinational corporations</b> and <b>globalization</b>: functionalists say they bring jobs and technology; conflict theorists say they exploit cheap labor ("sweatshops") and drain profits to the core.</p>`,
        `<p>The rapid growth of East Asian economies (South Korea, Taiwan, then China) challenged strict dependency theory; "developmental state" theorists stress active industrial policy. Global extreme poverty fell dramatically from the 1990s to 2019, mostly in Asia, then rose during the COVID-19 pandemic. "Global care chains" (Arlie Hochschild) describe how women from poorer nations migrate to provide care work, including nursing, in richer ones, often leaving their own children in the care of others.</p>`,
      ],
      remember: 'Modernization blames tradition INSIDE. Dependency and world-systems blame exploitation from OUTSIDE.',
    },
  ],
  flashcards: [
    { front: 'Global stratification', back: 'Unequal distribution of wealth, power and prestige among nations.' },
    { front: 'Modernization theory', back: 'Functionalist: poor nations will develop by adopting modern values, technology and industry.' },
    { front: 'Dependency theory', back: 'Conflict: rich nations exploited poor ones through colonialism and keep them dependent.' },
    { front: 'World-systems theory', back: 'Wallerstein: core, semi-periphery and periphery nations in one capitalist world economy.' },
    { front: 'Core vs. periphery nations', back: 'Core: rich, powerful, industrial. Periphery: poor, supply raw materials and cheap labor.' },
    { front: 'Neocolonialism', back: 'Economic control of poorer nations by richer ones without formal political rule.' },
  ],
};

const questions = [
  // systems
  mc('s1', 'systems', 1, 'In some societies, people are stuck on the step of the ladder they were born on. This is a...', ['caste system', 'class system', 'meritocracy', 'democracy'], 0, 'Caste systems are closed and based on birth.'),
  mc('s2', 'systems', 2, 'A society\'s ranking of people into layers by wealth, power and prestige is...', ['social stratification', 'social mobility', 'socialization', 'globalization'], 0, 'Stratification is structured inequality.'),
  mc('s3', 'systems', 2, 'Weber\'s three dimensions of stratification are...', ['class, status and power', 'id, ego and superego', 'core, semi-periphery and periphery', 'income, wealth and poverty'], 0, 'Weber added status and power to Marx\'s economic focus.'),
  mc('s4', 'systems', 3, 'A pastor has modest income but is highly respected in town. In Weber\'s terms, she ranks higher in ___ than in class.', ['status', 'power', 'wealth', 'caste'], 0, 'Status is prestige, which can differ from economic class.', ['apply']),
  mc('s5', 'systems', 3, 'The Davis-Moore thesis argues that...', ['inequality motivates qualified people to fill the most important positions', 'inequality is caused by exploitation', 'everyone should earn the same', 'class has no effect on life chances'], 0, 'Davis and Moore offered a functionalist defense of stratification.'),
  mc('s6', 'systems', 3, 'A critic notes that childcare workers are essential but poorly paid, while some celebrities earn millions. This challenges...', ['the Davis-Moore thesis', 'dependency theory', 'Weber\'s concept of status', 'the culture of poverty'], 0, 'Rewards do not consistently match functional importance.', ['apply']),
  mc('s7', 'systems', 3, 'Low-wage workers who strongly oppose taxes on the very rich, believing they will be rich someday, show what Marx would call...', ['false consciousness', 'class consciousness', 'status inconsistency', 'structural mobility'], 0, 'False consciousness is adopting beliefs that serve the ruling class.', ['apply']),
  mc('s8', 'systems', 3, 'A system that allows movement between layers based on achievement is called...', ['open', 'closed', 'endogamous', 'caste-based'], 0, 'Class systems are relatively open.'),
  mc('s9', 'systems', 2, 'A person\'s odds of good health, education and a long life, shaped by their social position, are their...', ['life chances', 'mores', 'roles', 'status symbols'], 0, 'Weber used "life chances" for these outcomes.'),
  mc('s10', 'systems', 4, 'The "Great Gatsby curve" shows that countries with higher income inequality tend to have...', ['lower intergenerational mobility', 'higher mobility', 'no relationship to mobility', 'lower poverty rates'], 0, 'Inequality and immobility tend to go together across countries.'),
  // usclass
  mc('u1', 'usclass', 1, 'Everything a family owns, like a house and savings, minus what they owe, is their...', ['wealth', 'income', 'salary', 'status'], 0, 'Wealth is assets minus debts.'),
  mc('u2', 'usclass', 2, 'In the U.S., which is distributed more unequally?', ['wealth', 'income', 'they are equally distributed', 'neither is unequal'], 0, 'Wealth is far more concentrated than income.'),
  mc('u3', 'usclass', 2, 'Not having enough to meet basic needs like food and shelter is...', ['absolute poverty', 'relative poverty', 'structural mobility', 'the feminization of poverty'], 0, 'Absolute poverty is deprivation of basic necessities.'),
  mc('u4', 'usclass', 3, 'A family in the U.S. has food and housing but far less than most Americans, and cannot afford things most families consider normal. They experience...', ['relative poverty', 'absolute poverty', 'downward structural mobility', 'status inconsistency'], 0, 'Relative poverty is measured against the society\'s standard of living.', ['apply']),
  mc('u5', 'usclass', 3, 'Maria\'s father was a factory worker; Maria is a registered nurse. This is...', ['upward intergenerational mobility', 'intragenerational mobility', 'horizontal mobility', 'downward mobility'], 0, 'Mobility comparing a child to her parent is intergenerational.', ['apply']),
  mc('u6', 'usclass', 3, 'Darnell began his career as a nursing assistant and is now a hospital administrator. This is...', ['upward intragenerational mobility', 'intergenerational mobility', 'horizontal mobility', 'structural poverty'], 0, 'Intragenerational mobility happens within one person\'s lifetime.', ['apply']),
  mc('u7', 'usclass', 3, 'An RN leaves one hospital for a similar RN job at another hospital. This is...', ['horizontal mobility', 'vertical mobility', 'intergenerational mobility', 'downward mobility'], 0, 'Horizontal mobility is a change at the same level.', ['apply']),
  mc('u8', 'usclass', 3, 'When a region\'s factories close and thousands of workers fall into lower-paid service jobs, sociologists call this...', ['structural (downward) mobility', 'horizontal mobility', 'the culture of poverty', 'a caste system'], 0, 'Structural mobility comes from changes in the economy, not individual effort.', ['apply']),
  mc('u9', 'usclass', 3, 'William Julius Wilson explained concentrated urban poverty mainly by...', ['the loss of industrial jobs from inner cities', 'the culture of poverty', 'individual laziness', 'too much welfare'], 0, 'Wilson emphasized deindustrialization and joblessness.'),
  mc('u10', 'usclass', 3, 'The trend in which women and children make up a growing share of the poor is the...', ['feminization of poverty', 'glass ceiling', 'second shift', 'culture of poverty'], 0, 'Diana Pearce coined the term.'),
  mc('u11', 'usclass', 3, 'Herbert Gans argued that poverty persists partly because it...', ['serves functions for the non-poor, such as providing cheap labor', 'is caused only by individual choices', 'has no effects on society', 'is a recent invention'], 0, 'Gans\'s functional analysis of poverty was meant to provoke.'),
  sata('u12', 'usclass', 3, 'Which groups have higher-than-average poverty rates in the U.S.? Select all that apply.', ['children', 'single-mother families', 'Native Americans', 'upper-middle-class professionals'], [0, 1, 2], 'Children, single-mother households and several racial and ethnic minority groups have higher poverty rates.'),
  mc('u13', 'usclass', 2, 'People who have jobs but still earn too little to escape poverty are called the...', ['working poor', 'underclass', 'upper-middle class', 'bourgeoisie'], 0, 'Many of the working poor hold full-time jobs.'),
  mc('u14', 'usclass', 3, 'Explaining poverty by low wages, job loss and lack of affordable child care is a ___ explanation.', ['structural', 'individual', 'culture of poverty', 'biological'], 0, 'Structural explanations look at the economy and institutions.'),
  mc('u15', 'usclass', 4, 'Raj Chetty\'s research found that the chance of earning more than one\'s parents...', ['fell from about 90% for children born in 1940 to about 50% for those born in 1980', 'rose steadily over the century', 'is identical in every neighborhood', 'depends only on individual effort'], 0, 'Absolute mobility declined, and it varies sharply by place.'),
  // global
  mc('g1', 'global', 1, 'Some countries have much more money than others. This is called global...', ['inequality (stratification)', 'equality', 'socialization', 'culture shock'], 0, 'Global stratification ranks nations.'),
  mc('g2', 'global', 2, 'Which theory says poor countries can become rich by adopting modern values and technology?', ['modernization theory', 'dependency theory', 'world-systems theory', 'conflict theory'], 0, 'Modernization theory sees traditional culture as the barrier.'),
  mc('g3', 'global', 2, 'Who developed world-systems theory?', ['Immanuel Wallerstein', 'W. W. Rostow', 'Karl Marx', 'Max Weber'], 0, 'Wallerstein described core, semi-periphery and periphery.'),
  mc('g4', 'global', 3, 'A country that mainly exports raw materials like cocoa and copper, and relies on loans from rich nations, is a ___ nation in world-systems theory.', ['periphery', 'core', 'semi-periphery', 'postindustrial'], 0, 'Periphery nations supply raw materials and cheap labor.', ['apply']),
  mc('g5', 'global', 3, 'A sociologist argues that African nations remain poor because centuries of colonial rule drained their resources and debt still ties them to rich countries. This is...', ['dependency theory', 'modernization theory', 'the Davis-Moore thesis', 'the culture of poverty'], 0, 'Dependency theory blames colonialism and ongoing exploitation.', ['apply']),
  mc('g6', 'global', 3, 'Mexico and Brazil, which are industrializing and fall between rich and poor nations, are examples of...', ['semi-periphery nations', 'core nations', 'periphery nations', 'caste systems'], 0, 'Semi-periphery nations are in between.'),
  mc('g7', 'global', 3, 'A major criticism of modernization theory is that it...', ['is ethnocentric, assuming the Western path is the only path to development', 'blames rich nations too much', 'ignores technology', 'focuses only on micro-level interaction'], 0, 'Critics say it treats Western development as universal.'),
  mc('g8', 'global', 3, 'Rich nations controlling poorer ones through debt and trade rules, without ruling them politically, is called...', ['neocolonialism', 'modernization', 'meritocracy', 'structural mobility'], 0, 'Neocolonialism is economic control without formal political rule.'),
  mc('g9', 'global', 4, 'Hochschild\'s "global care chains" describe...', ['women from poorer nations migrating to do care work in richer ones, leaving their own families in others\' care', 'supply chains for medical equipment', 'chains of hospitals owned by one company', 'the spread of fast food'], 0, 'Care work, including nursing, flows from poorer to richer countries.'),
];

export default extend({
  id: 'stratification',
  title: 'Social Stratification: United States and Global',
  intro: 'How societies rank people, why theorists disagree about inequality, class, wealth and poverty in the U.S., how people move up or down, and why some nations are rich and others poor.',
  lessons: [systems, usClass, globalStrat],
  questions,
  glossary: [
    { term: 'stratification', say: 'strat-ih-fih-KAY-shun', def: 'Ranking of people into layers.', lesson: 'systems' },
    { term: 'caste', say: 'KAST', def: 'A closed, birth-based rank.', lesson: 'systems' },
    { term: 'meritocracy', say: 'mair-ih-TOK-ruh-see', def: 'Rewards based purely on merit.', lesson: 'systems' },
    { term: 'endogamy', say: 'en-DOG-uh-mee', def: 'Marrying within one\'s own group.', lesson: 'systems' },
    { term: 'socioeconomic status', say: 'soh-see-oh-ek-uh-NOM-ik STAT-us', def: 'Combined income, education and occupation.', lesson: 'systems' },
    { term: 'intergenerational mobility', say: 'in-ter-jen-uh-RAY-shun-ul moh-BIL-ih-tee', def: 'Change in position between generations.', lesson: 'usclass' },
    { term: 'intragenerational mobility', say: 'in-truh-jen-uh-RAY-shun-ul moh-BIL-ih-tee', def: 'Change in position within one lifetime.', lesson: 'usclass' },
    { term: 'Wallerstein', say: 'WALL-er-styne', def: 'Immanuel Wallerstein, world-systems theorist.', lesson: 'global' },
    { term: 'periphery', say: 'puh-RIF-uh-ree', def: 'Poor nations at the edge of the world economy.', lesson: 'global' },
    { term: 'neocolonialism', say: 'nee-oh-kuh-LOH-nee-uh-liz-um', def: 'Economic control without political rule.', lesson: 'global' },
  ],
}, more);
