// Unit 15: Population, Urbanization, and the Environment (Benokraitis SOC 7e ch. 15; OpenStax 3e ch. 20).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/population.js';

const demography = {
  id: 'demography',
  title: 'Population and demography',
  summary: 'Populations change through births, deaths and migration. Malthus feared overpopulation; the demographic transition describes what actually happened.',
  objectives: [
    'Define demography, fertility, mortality and migration, and related rates.',
    'Explain push and pull factors in migration.',
    'Describe Malthus\'s theory and its critiques.',
    'Explain the stages of the demographic transition.',
    'Read a population pyramid and explain zero population growth.',
  ],
  sections: [
    {
      id: 'pop-basics',
      title: 'Births, deaths and migration',
      levels: [
        `<p>The number of people in a place goes up when babies are born or people move in. It goes down when people die or move away. Scientists who count and study this are called demographers.</p>`,
        `<p><b>Demography</b> is the study of the size, composition and distribution of populations.</p>
         <ul><li><b>Fertility</b>: births. The <b>crude birth rate</b> is births per 1,000 people per year. The <b>total fertility rate</b> is the average number of children per woman.</li>
         <li><b>Mortality</b>: deaths. The <b>crude death rate</b> is deaths per 1,000 people per year. <b>Infant mortality rate</b>: deaths of babies under age 1 per 1,000 live births.</li>
         <li><b>Migration</b>: movement into (<b>immigration</b>) or out of (<b>emigration</b>) a place.</li>
         <li><b>Push factors</b> drive people out (war, poverty). <b>Pull factors</b> draw people in (jobs, freedom, family).</li></ul>`,
        `<ul><li><b>Demography</b>: three processes change populations: fertility, mortality and migration.</li>
         <li><b>Fertility</b>: <b>crude birth rate</b> (births per 1,000 population); <b>total fertility rate (TFR)</b>; <b>replacement level</b> is about 2.1 children per woman. U.S. TFR is now about 1.6, below replacement. <b>Fecundity</b> is the biological potential to bear children.</li>
         <li><b>Mortality</b>: <b>crude death rate</b>; <b>infant mortality rate</b> (a key indicator of a society's health and development); <b>life expectancy</b>.</li>
         <li><b>Migration</b>: <b>internal</b> (within a country, such as the Great Migration of Black Americans from the South) vs. <b>international</b>. <b>Push-pull factors</b>. <b>Net migration</b> = immigrants minus emigrants.</li>
         <li><b>Growth rate</b> = (births minus deaths) plus net migration. <b>Doubling time</b> shrinks as growth rises.</li>
         <li><b>Population pyramid</b> (age-sex structure): a wide base means a young, fast-growing population (Niger); a rectangle or inverted shape means an older, slow- or no-growth population (Japan).</li>
         <li><b>Zero population growth</b>: births plus immigration equal deaths plus emigration.</li></ul>`,
        `<p>Many rich countries now face <b>below-replacement fertility</b> and population aging; South Korea's fertility rate fell below 1.0 child per woman. The UN projects world population to peak around 10.3 billion in the 2080s. Demographers debate whether policies like cash baby bonuses raise fertility (effects are usually small) versus deeper changes like affordable housing, child care and gender-equal division of care.</p>`,
      ],
      remember: 'Population change = Born + Moved in − Died − Moved out.',
    },
    {
      id: 'malthus-transition',
      title: 'Malthus and the demographic transition',
      levels: [
        `<p>About 200 years ago, a man named Malthus worried that people would have so many babies that there wouldn't be enough food. That mostly hasn't happened, because farms got better and families got smaller as countries got richer.</p>`,
        `<ul><li><b>Thomas Malthus</b> (1798): population grows <b>geometrically</b> (2, 4, 8, 16) while food supply grows <b>arithmetically</b> (1, 2, 3, 4), so population will outrun food, leading to famine, disease and war unless people limit births.</li>
         <li><b>Critiques</b>: technology greatly increased food production, and birth rates fell as countries developed.</li>
         <li><b>Demographic transition theory</b>: as societies industrialize, they move from high birth and death rates to low birth and death rates.</li></ul>`,
        `<p><b>Malthusian theory</b>: <b>positive checks</b> (famine, disease, war raise deaths) and <b>preventive checks</b> (delayed marriage, abstinence lower births). <b>Neo-Malthusians</b> (Paul Ehrlich, <i>The Population Bomb</i>, 1968) warned of overpopulation and environmental collapse. <b>Critics</b>: Marx argued the problem was unequal distribution, not population; food production has outpaced population growth; famines are usually caused by politics and poverty (Amartya Sen).</p>
         <p><b>Demographic transition theory</b></p>
         <table><tr><th>Stage</th><th>Birth rate</th><th>Death rate</th><th>Growth</th></tr>
         <tr><td>1. Preindustrial</td><td>High</td><td>High</td><td>Slow, stable</td></tr>
         <tr><td>2. Early industrial</td><td>High</td><td>Falling fast (sanitation, food, medicine)</td><td>Rapid ("population explosion")</td></tr>
         <tr><td>3. Mature industrial</td><td>Falling (urban life, education for women, birth control, children cost more)</td><td>Low</td><td>Slowing</td></tr>
         <tr><td>4. Postindustrial</td><td>Low</td><td>Low</td><td>Stable or near zero</td></tr></table>
         <p>Some demographers add a fifth stage with fertility below replacement and population decline (Japan, Italy). Many low-income countries remain in stage 2 or 3.</p>`,
        `<p>The demographic transition model was built on European history and does not fit every case: death rates fell much faster in the 20th century developing world because of imported vaccines and antibiotics, producing faster growth than Europe ever had. Women's education is the single strongest predictor of falling fertility across countries.</p>`,
      ],
      remember: 'Transition: deaths drop FIRST (stage 2), births drop LATER (stage 3). The gap between them is the population boom.',
    },
  ],
  flashcards: [
    { front: 'Demography', back: 'The study of the size, composition and distribution of populations.' },
    { front: 'Fertility vs. fecundity', back: 'Fertility: actual births. Fecundity: biological potential to bear children.' },
    { front: 'Crude birth rate', back: 'Number of births per 1,000 people per year.' },
    { front: 'Infant mortality rate', back: 'Deaths of infants under 1 year per 1,000 live births.' },
    { front: 'Push and pull factors', back: 'Push: forces driving people out (war, poverty). Pull: forces attracting them (jobs, freedom).' },
    { front: 'Malthus', back: 'Population grows geometrically, food arithmetically, so population will outstrip food.' },
    { front: 'Demographic transition', back: 'Shift from high birth and death rates to low birth and death rates as societies industrialize.' },
    { front: 'Replacement level fertility', back: 'About 2.1 children per woman, enough to keep a population stable.' },
    { front: 'Zero population growth', back: 'Births plus immigration equal deaths plus emigration.' },
    { front: 'Population pyramid', back: 'A graph of a population\'s age and sex structure.' },
  ],
};

const urban = {
  id: 'urban',
  title: 'Urbanization',
  summary: 'Most people now live in or near cities. Sociologists study how city life changes relationships and how cities grow and divide.',
  objectives: [
    'Define urbanization and describe the growth of cities and suburbs.',
    'Explain Tönnies\'s Gemeinschaft and Gesellschaft.',
    'Describe urban ecology models (concentric zone).',
    'Explain gentrification, urban sprawl and the political economy view of cities.',
  ],
  sections: [
    {
      id: 'cities',
      title: 'Cities, suburbs and community',
      levels: [
        `<p>Long ago, most people lived on farms or in small villages where everyone knew each other. Now most people live in or near cities, where you pass lots of strangers every day. Sociologists wonder: how does that change friendship and community?</p>`,
        `<p><b>Urbanization</b> is the growth of cities and the movement of people from rural areas into cities. More than half the world's people, and over 80% of Americans, now live in urban areas.</p>
         <ul><li><b>Suburbs</b>: communities outside a city; grew fast after World War II with cars, highways and home loans.</li>
         <li><b>Megalopolis</b>: a chain of connected cities (Boston to Washington, D.C.).</li>
         <li><b>Ferdinand Tönnies</b>: <b>Gemeinschaft</b> ("community") is close-knit village life with personal ties; <b>Gesellschaft</b> ("society") is impersonal city life based on self-interest.</li>
         <li><b>Gentrification</b>: wealthier people move into a poorer neighborhood, raising rents and often pushing out longtime residents.</li></ul>`,
        `<ul><li><b>Urbanization</b> history: early cities (about 5,000 years ago), preindustrial cities, the industrial city, and today's <b>metropolis</b> and <b>megacities</b> (10 million+, most now in Asia, Africa and Latin America).</li>
         <li><b>Suburbanization</b> after 1945 was supported by federal highways and mortgage programs that largely excluded Black families (redlining), producing "white flight" and urban disinvestment.</li>
         <li><b>Tönnies</b>: <b>Gemeinschaft</b> (personal, traditional, kin-based) vs. <b>Gesellschaft</b> (impersonal, contractual, individualistic). Compare Durkheim's mechanical vs. organic solidarity.</li>
         <li><b>Georg Simmel</b>: city dwellers develop a "blasé attitude" to cope with constant stimulation.</li>
         <li><b>Urban ecology</b> (Chicago School): cities grow like ecosystems. <b>Concentric zone model</b> (Ernest Burgess): rings outward from the central business district, through a zone in transition, working-class homes, middle-class residences and commuter suburbs. Also the <b>sector model</b> and <b>multiple nuclei model</b>.</li>
         <li><b>Political economy (conflict) view</b>: cities are shaped by investors, developers and governments seeking profit (the "growth machine," Logan and Molotch), not natural processes.</li>
         <li><b>Gentrification</b>, <b>urban sprawl</b> (low-density development spreading outward), and <b>edge cities</b>.</li>
         <li><b>Rural America</b>: population loss, hospital closures, aging, and the opioid crisis.</li></ul>`,
        `<p>Herbert Gans's <i>The Urban Villagers</i> (1962) challenged the idea that cities destroy community: he found tight-knit "urban villages" among Italian Americans in Boston, which was then torn down through urban renewal. Robert Sampson's concept of <b>collective efficacy</b> (neighbors' shared willingness to intervene for the common good) predicts lower violence across Chicago neighborhoods better than poverty alone.</p>`,
      ],
      remember: 'Gemeinschaft = Gem of a small town (everyone knows you). Gesellschaft = Get down to business (strangers, contracts).',
    },
  ],
  flashcards: [
    { front: 'Urbanization', back: 'The growth of cities and the movement of people from rural to urban areas.' },
    { front: 'Gemeinschaft', back: 'Tönnies: close-knit community based on personal ties and tradition.' },
    { front: 'Gesellschaft', back: 'Tönnies: impersonal society based on self-interest and contracts.' },
    { front: 'Gentrification', back: 'Wealthier people moving into poorer neighborhoods, raising costs and displacing residents.' },
    { front: 'Concentric zone model', back: 'Burgess: cities grow in rings outward from the central business district.' },
    { front: 'Megalopolis', back: 'A continuous chain of connected metropolitan areas.' },
    { front: 'Urban sprawl', back: 'Low-density development spreading outward from cities.' },
    { front: 'Growth machine', back: 'Logan and Molotch: coalitions of developers and officials pushing city growth for profit.' },
  ],
};

const environment = {
  id: 'environment',
  title: 'The environment',
  summary: 'Environmental problems are social problems. The harms are not shared equally.',
  objectives: [
    'Describe major environmental problems: climate change, pollution, waste and resource depletion.',
    'Explain environmental racism and environmental justice.',
    'Explain the treadmill of production and the tragedy of the commons.',
    'Describe sustainable development.',
  ],
  sections: [
    {
      id: 'env-justice',
      title: 'Environmental sociology and environmental justice',
      levels: [
        `<p>Pollution, trash and a warming planet hurt everyone, but they hurt some people more. Factories and dumps are more often built near poor neighborhoods and communities of color, where people have less power to say no.</p>`,
        `<ul><li><b>Environmental sociology</b> studies how society and the natural environment affect each other.</li>
         <li><b>Climate change</b>: long-term warming of the planet caused mainly by burning fossil fuels, leading to more extreme weather, heat waves and rising seas.</li>
         <li><b>Pollution</b> of air, water and land harms health.</li>
         <li><b>Environmental racism</b>: low-income communities and communities of color are more likely to be exposed to pollution and hazardous waste.</li>
         <li><b>Environmental justice</b>: the movement for a fair share of environmental benefits and harms for everyone.</li>
         <li><b>Sustainable development</b>: meeting today's needs without harming future generations' ability to meet theirs.</li></ul>`,
        `<ul><li><b>Environmental racism</b>: the 1987 United Church of Christ report found race was the strongest predictor of where hazardous waste sites were located. Robert Bullard (the "father of environmental justice") documented siting in Black communities in the South. The <b>Flint water crisis</b> (2014) is a well-known case.</li>
         <li><b>Environmental justice movement</b>: grew from 1982 protests in Warren County, North Carolina, against a toxic landfill.</li>
         <li><b>Treadmill of production</b> (Allan Schnaiberg, conflict): capitalism requires constant growth, which requires more resource extraction and pollution.</li>
         <li><b>Tragedy of the commons</b> (Garrett Hardin): when people share a resource (air, oceans, fisheries), each benefits from overusing it, so the shared resource is depleted.</li>
         <li><b>Ecological modernization</b> (functionalist-leaning): technology and regulation can make growth greener.</li>
         <li><b>Climate change and health</b>: heat illness, spread of vector-borne disease, disasters; the poor and older adults are most vulnerable (the 1995 Chicago heat wave killed hundreds, mostly isolated older adults in poor neighborhoods, as Eric Klinenberg documented).</li>
         <li><b>Global inequality</b>: rich nations produced most historical emissions, while poor nations face the worst effects.</li>
         <li><b>Sustainable development</b> (Brundtland Report, 1987).</li></ul>`,
        `<p>Klinenberg's <i>Heat Wave</i> found that two adjacent Chicago neighborhoods with similar poverty had very different death rates: the one with active street life and dense social ties lost far fewer residents, showing that social infrastructure is a public health intervention. Research on "climate gentrification" suggests that higher-elevation, lower-income neighborhoods in coastal cities face new displacement pressure as sea levels rise.</p>`,
      ],
      remember: 'Environmental racism: the dump goes where the power ISN\'T.',
    },
  ],
  flashcards: [
    { front: 'Environmental racism', back: 'Disproportionate exposure of low-income and minority communities to pollution and hazards.' },
    { front: 'Environmental justice', back: 'The movement for fair distribution of environmental benefits and harms.' },
    { front: 'Treadmill of production', back: 'Schnaiberg: capitalism\'s need for growth drives resource use and pollution.' },
    { front: 'Tragedy of the commons', back: 'Hardin: shared resources get overused because each user benefits individually.' },
    { front: 'Sustainable development', back: 'Meeting present needs without compromising future generations\' ability to meet theirs.' },
    { front: 'Climate change', back: 'Long-term warming mainly from burning fossil fuels, causing extreme weather and health risks.' },
  ],
};

const questions = [
  // demography
  mc('d1', 'demography', 1, 'A town\'s population goes up when...', ['babies are born or people move in', 'people move away', 'people die', 'nobody changes'], 0, 'Births and in-migration increase population.'),
  mc('d2', 'demography', 2, 'The study of population size, composition and distribution is...', ['demography', 'ecology', 'gerontology', 'epidemiology'], 0, 'Demography studies populations.'),
  mc('d3', 'demography', 2, 'The number of births per 1,000 people per year is the...', ['crude birth rate', 'total fertility rate', 'infant mortality rate', 'crude death rate'], 0, 'Crude birth rate is a simple rate per 1,000 people.'),
  mc('d4', 'demography', 2, 'Malthus predicted that...', ['population would grow faster than the food supply', 'food would grow faster than population', 'birth rates would fall to zero', 'cities would disappear'], 0, 'Malthus: geometric population growth vs. arithmetic food growth.'),
  mc('d5', 'demography', 3, 'A family leaves Honduras because of gang violence and moves to Nashville, where relatives have found construction jobs. The violence is a ___ factor; the jobs are a ___ factor.', ['push; pull', 'pull; push', 'push; push', 'pull; pull'], 0, 'Push drives people out; pull draws them in.', ['apply']),
  mc('d6', 'demography', 3, 'In which stage of the demographic transition does population grow fastest?', ['stage 2: death rates fall while birth rates stay high', 'stage 1: both rates high', 'stage 3: birth rates fall', 'stage 4: both rates low'], 0, 'The gap between births and deaths is widest in stage 2.'),
  mc('d7', 'demography', 3, 'A country introduces vaccines and clean water, and deaths drop sharply, but families still have six or seven children. It is most likely in...', ['stage 2 of the demographic transition', 'stage 1', 'stage 4', 'zero population growth'], 0, 'Falling deaths with high births is stage 2.', ['apply']),
  mc('d8', 'demography', 3, 'A population pyramid with a very wide base and narrow top describes a population that is...', ['young and growing quickly', 'old and shrinking', 'stable', 'mostly retirees'], 0, 'A wide base means many children.', ['apply']),
  mc('d9', 'demography', 3, 'Replacement-level fertility is about...', ['2.1 children per woman', '1.0 child per woman', '4.0 children per woman', '0.5 children per woman'], 0, 'About 2.1 replaces both parents allowing for early deaths.'),
  mc('d10', 'demography', 3, 'The number of babies who die before age 1 per 1,000 live births is the...', ['infant mortality rate', 'crude death rate', 'total fertility rate', 'life expectancy'], 0, 'Infant mortality is a key indicator of societal health.'),
  mc('d11', 'demography', 3, 'Which factor most strongly predicts falling birth rates across countries?', ['women\'s education', 'warmer climate', 'larger houses', 'more religious holidays'], 0, 'Educated women tend to marry later and have fewer children.'),
  mc('d12', 'demography', 3, 'Marx criticized Malthus by arguing that hunger is caused mainly by...', ['unequal distribution of resources under capitalism', 'too many people', 'bad weather only', 'lack of religion'], 0, 'Marx saw distribution, not population, as the problem.'),
  sata('d13', 'demography', 3, 'Which three processes change the size of a population? Select all that apply.', ['fertility', 'mortality', 'migration', 'urbanization'], [0, 1, 2], 'Urbanization redistributes people but does not change total population size.'),
  mc('d14', 'demography', 4, 'Why did many developing countries in the 20th century grow faster than Europe did during its transition?', ['death rates fell very quickly with imported vaccines and antibiotics while birth rates stayed high', 'birth rates rose sharply', 'they skipped stage 2', 'migration doubled their populations'], 0, 'Rapid mortality decline created a wider gap.'),
  // urban
  mc('u1', 'urban', 1, 'Long ago, most people lived on farms. Today, most Americans live...', ['in or near cities', 'on farms', 'on boats', 'in castles'], 0, 'Over 80% of Americans live in urban areas.'),
  mc('u2', 'urban', 2, 'Close-knit village life where everyone knows each other is what Tönnies called...', ['Gemeinschaft', 'Gesellschaft', 'anomie', 'megalopolis'], 0, 'Gemeinschaft means community.'),
  mc('u3', 'urban', 3, 'In a big city, Lena buys coffee from strangers, rides the subway with hundreds of people she\'ll never see again, and her relationships are mostly based on contracts and convenience. Tönnies would call this...', ['Gesellschaft', 'Gemeinschaft', 'mechanical solidarity', 'a primary group'], 0, 'Gesellschaft is impersonal, contract-based society.', ['apply']),
  mc('u4', 'urban', 3, 'Young professionals buy and renovate old houses in a historically Black, working-class Nashville neighborhood; rents soar and longtime residents move out. This is...', ['gentrification', 'urban sprawl', 'suburbanization', 'Gemeinschaft'], 0, 'Gentrification displaces lower-income residents.', ['apply']),
  mc('u5', 'urban', 3, 'Burgess\'s model that describes cities growing in rings outward from a central business district is the...', ['concentric zone model', 'sector model', 'multiple nuclei model', 'demographic transition'], 0, 'Burgess was a Chicago School urban ecologist.'),
  mc('u6', 'urban', 3, 'A sociologist argues that a city\'s new stadium district was driven by developers and politicians who profit from growth, not by natural market forces. This is the ___ view of cities.', ['political economy (conflict)', 'urban ecology', 'functionalist', 'symbolic interactionist'], 0, 'The political economy view stresses power and profit ("growth machine").', ['apply']),
  mc('u7', 'urban', 3, 'After World War II, suburbs grew rapidly mainly because of...', ['cars, new highways and government-backed home loans', 'a decline in population', 'factories moving into downtowns', 'farm subsidies'], 0, 'Federal highways and mortgages fueled suburbanization, while redlining excluded many Black families.'),
  mc('u8', 'urban', 2, 'A continuous chain of cities, such as from Boston to Washington, D.C., is a...', ['megalopolis', 'suburb', 'Gemeinschaft', 'edge city'], 0, 'A megalopolis links multiple metro areas.'),
  mc('u9', 'urban', 3, 'Low-density housing developments and strip malls spreading farther and farther from Nashville into former farmland is...', ['urban sprawl', 'gentrification', 'Gemeinschaft', 'zero population growth'], 0, 'Sprawl is outward, low-density growth.', ['apply']),
  mc('u10', 'urban', 4, 'Robert Sampson\'s "collective efficacy" refers to...', ['neighbors\' shared willingness to act for the common good', 'the efficiency of city government', 'the number of police per block', 'average household income'], 0, 'Collective efficacy predicts lower neighborhood violence.'),
  // environment
  mc('e1', 'environment', 1, 'Factories and garbage dumps are more often built near...', ['poorer neighborhoods with less power to say no', 'wealthy neighborhoods', 'nowhere near people', 'only in other countries'], 0, 'This is environmental racism and inequality.'),
  mc('e2', 'environment', 2, 'The movement for fair distribution of environmental harms and benefits is called...', ['environmental justice', 'sustainable development', 'urban ecology', 'the treadmill of production'], 0, 'Environmental justice fights unequal exposure.'),
  mc('e3', 'environment', 3, 'A study finds that hazardous waste sites in a state are mostly located in Black and Latino neighborhoods, regardless of income. This illustrates...', ['environmental racism', 'gentrification', 'the tragedy of the commons', 'ecological modernization'], 0, 'Race predicting exposure is environmental racism.', ['apply']),
  mc('e4', 'environment', 3, 'Fishing boats each catch as many fish as they can from a shared ocean area until the fish population collapses. This is the...', ['tragedy of the commons', 'treadmill of production', 'demographic transition', 'epidemiological transition'], 0, 'Hardin: shared resources are overused.', ['apply']),
  mc('e5', 'environment', 3, 'Schnaiberg\'s "treadmill of production" argues that...', ['capitalism\'s need for constant growth drives resource use and pollution', 'technology will solve all environmental problems', 'population growth is the only cause of pollution', 'cities are better for the environment'], 0, 'It is a conflict theory of environmental harm.'),
  mc('e6', 'environment', 3, 'Meeting present needs without harming future generations\' ability to meet theirs is...', ['sustainable development', 'urban sprawl', 'the treadmill of production', 'modernization theory'], 0, 'Defined in the 1987 Brundtland Report.'),
  mc('e7', 'environment', 3, 'In Flint, Michigan, a mostly Black, low-income city, officials switched the water source to save money and residents were exposed to lead. Sociologists cite this as an example of...', ['environmental racism and injustice', 'ecological modernization', 'the tragedy of the commons', 'gentrification'], 0, 'Flint is a widely cited environmental justice case.', ['apply']),
  mc('e8', 'environment', 3, 'In the 1995 Chicago heat wave, deaths were concentrated among...', ['isolated older adults in poor neighborhoods', 'young athletes', 'wealthy suburban families', 'tourists'], 0, 'Klinenberg showed social isolation and neighborhood conditions shaped who died.'),
  sata('e9', 'environment', 3, 'Which groups tend to be most vulnerable to climate-related health threats such as heat waves? Select all that apply.', ['older adults', 'low-income communities', 'people living alone without social support', 'wealthy people with air conditioning'], [0, 1, 2], 'Vulnerability follows age, poverty and isolation.'),
  mc('e10', 'environment', 4, 'Klinenberg found that two neighboring Chicago areas with similar poverty had very different heat wave death rates mainly because of...', ['differences in social infrastructure and street life', 'differences in average temperature', 'one area had a hospital', 'random chance'], 0, 'Social ties and active public spaces protected residents.'),
];

export default extend({
  id: 'population',
  title: 'Population, Urbanization, and the Environment',
  intro: 'How populations grow and shrink, Malthus and the demographic transition, how cities shape community, and why environmental harms fall hardest on the least powerful.',
  lessons: [demography, urban, environment],
  questions,
  glossary: [
    { term: 'demography', say: 'dih-MOG-ruh-fee', def: 'Study of populations.', lesson: 'demography' },
    { term: 'Malthus', say: 'MAL-thus', def: 'Thomas Malthus, who warned of overpopulation.', lesson: 'demography' },
    { term: 'fecundity', say: 'fih-KUN-dih-tee', def: 'Biological potential to bear children.', lesson: 'demography' },
    { term: 'emigration', say: 'em-ih-GRAY-shun', def: 'Moving out of a country.', lesson: 'demography' },
    { term: 'Gemeinschaft', say: 'guh-MYNE-shahft', def: 'Close-knit community.', lesson: 'urban' },
    { term: 'Gesellschaft', say: 'guh-ZEL-shahft', def: 'Impersonal, contract-based society.', lesson: 'urban' },
    { term: 'Tönnies', say: 'TUH-nee-us', def: 'Ferdinand Tönnies, German sociologist.', lesson: 'urban' },
    { term: 'gentrification', say: 'jen-trih-fih-KAY-shun', def: 'Wealthier residents displacing poorer ones.', lesson: 'urban' },
    { term: 'environmental justice', say: 'en-vy-run-MEN-tul JUS-tis', def: 'Fair distribution of environmental harms.', lesson: 'environment' },
  ],
}, more);
