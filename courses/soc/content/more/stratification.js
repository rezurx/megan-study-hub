// Build-out for Unit 8: Social Stratification. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const globalPoverty = {
  id: 'global-poverty',
  title: 'Measuring global poverty, and modern slavery',
  levels: [
    `<p>Around the world, hundreds of millions of people live on just a couple of dollars a day. Some children have to work instead of going to school, and some people are even forced to work for no pay.</p>`,
    `<ul><li><b>Extreme poverty</b>: the World Bank sets the international poverty line at about $2 to $3 a day per person. Around 700 million people live below it, most in sub-Saharan Africa.</li>
     <li><b>Gross national income (GNI) per person</b>: average income per person, used to group countries as high-, middle- or low-income.</li>
     <li><b>Human Development Index (HDI)</b>: combines life expectancy, education and income to compare countries.</li>
     <li><b>Child labor</b>: about 160 million children worldwide work, many in dangerous conditions.</li>
     <li><b>Modern slavery</b>: forced labor, debt bondage and <b>human trafficking</b> still trap tens of millions of people.</li></ul>`,
    `<ul><li>Extreme poverty fell dramatically after 1990, mainly because of growth in China and India, though progress slowed after 2020.</li>
     <li>Women and girls are overrepresented among the world\'s poorest, with less access to land, credit and schooling.</li>
     <li><b>Microfinance</b> (Muhammad Yunus\'s Grameen Bank): small loans to poor entrepreneurs, mostly women. Results are mixed: helpful for some, but studies show modest average effects on poverty.</li>
     <li><b>Debt bondage</b>: people work to pay off a loan that keeps growing, so they can never leave.</li>
     <li>Explanations connect to theory: <b>modernization theory</b> blames traditional cultures and lack of technology; <b>dependency</b> and <b>world-systems</b> theories blame colonial history and unequal trade.</li></ul>`,
    `<p>Life expectancy at birth differs by more than 25 years between the highest- and lowest-income countries. Most of the gap comes from deaths of young children from preventable causes such as diarrhea, pneumonia and malaria, which inexpensive interventions (oral rehydration, vaccines, bed nets) can prevent.</p>`,
  ],
  remember: 'HDI = Health (life expectancy) + Education + Income.',
};

const classLife = {
  id: 'class-life',
  title: 'How class shapes everyday life',
  levels: [
    `<p>How much money your family has affects where you live, what school you go to, what you eat and even how long you live.</p>`,
    `<ul><li>Class affects <b>health</b>: lower-income Americans have shorter lives and more chronic illness.</li>
     <li>Class affects <b>education</b>: children from high-income families are far more likely to finish college.</li>
     <li>Class affects <b>family life</b>, <b>politics</b> (higher-income people vote more often) and <b>values</b>.</li>
     <li><b>Conspicuous consumption</b> (Thorstein Veblen): buying expensive things to show off status.</li></ul>`,
    `<ul><li>The richest 1% of Americans live about 10 to 15 years longer than the poorest 1% (Chetty and colleagues).</li>
     <li>Bourdieu: class is passed on through <b>economic capital</b> (money), <b>social capital</b> (networks) and <b>cultural capital</b> (tastes, knowledge, manners that institutions reward).</li>
     <li><b>Neighborhood effects</b>: growing up in high-mobility areas raises children\'s adult incomes.</li>
     <li><b>Hidden injuries of class</b> (Richard Sennett and Jonathan Cobb): working-class people may blame themselves for limited success in a society that preaches meritocracy.</li>
     <li><b>The American Dream</b> and meritocracy: most Americans believe hard work brings success, but intergenerational mobility in the U.S. is lower than in many European countries such as Denmark and Canada.</li></ul>`,
    `<p>The Whitehall studies of British civil servants (Michael Marmot) found a step-by-step <b>social gradient</b> in health: even among people with jobs and health care, each lower rank had higher mortality, pointing to job control and chronic stress, not just poverty or access to care.</p>`,
  ],
  remember: 'Bourdieu\'s three capitals: Economic ($), Social (who you know), Cultural (what you know and how you act).',
};

export default {
  sections: { global: [globalPoverty], usclass: [classLife] },
  flashcards: {
    global: [
      { front: 'Extreme poverty (global)', back: 'Living below the World Bank\'s international poverty line, about $2 to $3 a day.' },
      { front: 'Human Development Index (HDI)', back: 'Combines life expectancy, education and income to compare countries.' },
      { front: 'Debt bondage', back: 'Forced work to pay off a debt that keeps growing.' },
      { front: 'Microfinance', back: 'Small loans to poor entrepreneurs (Yunus, Grameen Bank).' },
    ],
    usclass: [
      { front: 'Conspicuous consumption', back: 'Veblen: spending on luxury goods to display status.' },
      { front: 'Economic, social and cultural capital', back: 'Bourdieu: money, networks, and tastes or knowledge that institutions reward.' },
      { front: 'Social gradient in health', back: 'Marmot: health worsens step by step down the class ladder.' },
    ],
  },
  questions: [
    mc('k1', 'global', 2, 'Which measure combines life expectancy, education and income to compare countries?', ['Human Development Index', 'Gini coefficient', 'GNI per person', 'poverty line'], 0, 'HDI is broader than income alone.'),
    mc('k2', 'global', 3, 'A man in South Asia borrows money for medical bills and must work at a brick kiln to repay it, but interest keeps growing so he can never leave. This is...', ['debt bondage', 'microfinance', 'neocolonialism', 'structural mobility'], 0, 'A form of modern slavery.', ['apply']),
    mc('k3', 'global', 3, 'A women\'s cooperative in Bangladesh receives a $150 loan to start a sewing business. This is an example of...', ['microfinance', 'debt bondage', 'dependency theory', 'conspicuous consumption'], 0, 'Yunus pioneered microloans.', ['apply']),
    mc('k4', 'global', 3, 'The large drop in extreme poverty since 1990 was driven mainly by...', ['economic growth in China and India', 'foreign aid alone', 'population decline in Africa', 'microfinance alone'], 0, 'Asian growth lifted hundreds of millions.'),
    mc('k5', 'global', 3, 'A sociologist argues that a poor African country stays poor because colonial powers set up its economy to export raw materials cheaply. Which theory fits?', ['dependency theory', 'modernization theory', 'Davis-Moore thesis', 'culture of poverty'], 0, 'Dependency theory blames colonial history and unequal trade.', ['apply']),
    mc('k6', 'usclass', 2, 'Veblen\'s term for buying expensive goods to show off status is...', ['conspicuous consumption', 'cultural capital', 'false consciousness', 'structural mobility'], 0, 'Displaying wealth signals status.'),
    mc('k7', 'usclass', 3, 'A wealthy family buys a luxury SUV they rarely drive mainly so neighbors notice it. This is...', ['conspicuous consumption', 'horizontal mobility', 'relative poverty', 'meritocracy'], 0, 'Spending for status display.', ['apply']),
    mc('k8', 'usclass', 3, 'Marmot\'s Whitehall studies found that among British civil servants...', ['each lower job rank had higher mortality', 'only the poorest had worse health', 'rank had no effect on health', 'higher ranks died younger'], 0, 'The social gradient in health.'),
    mc('k9', 'usclass', 3, 'A first-generation college student knows the material but feels lost at networking events because she doesn\'t know the unwritten rules. Bourdieu would say she lacks...', ['cultural capital', 'economic capital only', 'false consciousness', 'achieved status'], 0, 'Tastes and know-how that institutions reward.', ['apply']),
    mc('k10', 'usclass', 3, 'Compared with many European countries such as Denmark, intergenerational mobility in the U.S. is...', ['lower', 'higher', 'exactly the same', 'impossible to measure'], 0, 'The American Dream is less attainable than many believe.'),
    sata('k11', 'usclass', 3, 'Which are among Bourdieu\'s forms of capital? Select all that apply.', ['economic capital', 'social capital', 'cultural capital', 'charismatic capital'], [0, 1, 2], 'Charisma is a Weberian type of authority.'),
  ],
  who: [
    ['Karl Marx', 'class conflict between the bourgeoisie and the proletariat', 'systems'],
    ['Max Weber', 'three dimensions of stratification: class, status, power', 'systems'],
    ['Kingsley Davis and Wilbert Moore', 'stratification is functional because it fills important jobs', 'systems'],
    ['Oscar Lewis', 'the culture of poverty', 'usclass'],
    ['William Julius Wilson', 'structural causes of urban poverty and the loss of jobs', 'usclass'],
    ['Herbert Gans', 'the positive functions of poverty for society', 'usclass'],
    ['Thorstein Veblen', 'conspicuous consumption', 'usclass'],
    ['Immanuel Wallerstein', 'world-systems theory: core, semi-periphery, periphery', 'global'],
    ['Walt Rostow', 'modernization theory\'s stages of economic growth', 'global'],
  ],
};
