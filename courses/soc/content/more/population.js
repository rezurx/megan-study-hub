// Build-out for Unit 15: Population, Urbanization, and the Environment. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const urbanTheories = {
  id: 'urban-theories',
  title: 'How cities grow and how city life feels',
  levels: [
    `<p>Cities grow in patterns, like rings around a center or clusters of busy spots. Some people worried city life would make everyone lonely, but many city people build close circles of friends in their neighborhoods.</p>`,
    `<ul><li><b>Concentric zone model</b> (Ernest Burgess, Chicago School): cities grow in rings, from the business district outward to commuter suburbs.</li>
     <li><b>Sector model</b> (Homer Hoyt): cities grow in wedges along transportation routes.</li>
     <li><b>Multiple nuclei model</b> (Harris and Ullman): cities develop several centers (business, shopping, industry).</li>
     <li><b>Louis Wirth</b>: city life is large, dense and diverse, which makes relationships more impersonal (<b>urbanism as a way of life</b>).</li>
     <li><b>Herbert Gans</b>: many city dwellers live in tight-knit "urban villages."</li></ul>`,
    `<ul><li><b>Urban ecology</b> (Chicago School: Robert Park, Burgess) treated the city like an ecosystem in which groups compete for space through invasion and succession.</li>
     <li><b>Political economy / conflict view</b>: cities are shaped by investors, developers and governments seeking profit (the <b>growth machine</b>, Logan and Molotch), not by natural forces.</li>
     <li><b>Gans's urban types</b>: cosmopolites, unmarried and childless people, ethnic villagers, the deprived and the trapped. Only the last two match Wirth's picture of isolation.</li>
     <li><b>Edge cities</b> (Joel Garreau): suburban business centers with offices and malls but few homes. <b>Global cities</b> (Saskia Sassen), like New York, London and Tokyo, are command centers of the world economy.</li>
     <li><b>Megacities</b> have 10 million or more people; most are now in Asia, Africa and Latin America.</li></ul>`,
    `<p>Concentrated neighborhood poverty has measurable effects. The Moving to Opportunity experiment found that young children whose families moved to lower-poverty neighborhoods earned significantly more as adults (Raj Chetty and colleagues), evidence that place itself shapes life chances.</p>`,
  ],
  remember: 'Concentric = Rings. Sector = Wedges. Multiple nuclei = Many centers.',
};

const climate = {
  id: 'climate-society',
  title: 'Climate change, disasters and sustainability',
  levels: [
    `<p>The Earth is getting warmer because of gases from cars, factories and power plants. Poor people and poor countries usually get hurt the most, even though they made the least pollution.</p>`,
    `<ul><li><b>Climate change</b>: long-term warming driven mainly by greenhouse gases from burning fossil fuels.</li>
     <li>Disasters are partly <b>social</b>: who gets hurt depends on wealth, housing and political power, not just the storm.</li>
     <li><b>Ecological footprint</b>: the land and resources needed to support a person's or nation's consumption. Rich nations have much larger footprints.</li>
     <li><b>Sustainability</b>: meeting today's needs without harming future generations.</li></ul>`,
    `<ul><li><b>Hurricane Katrina</b> (2005): poor and Black New Orleans residents were more likely to lack cars to evacuate and lived in more flood-prone areas, showing how disasters expose existing inequality.</li>
     <li><b>Climate justice</b>: low-income countries contribute little to emissions but face the greatest harm from rising seas, drought and heat.</li>
     <li><b>Ecological modernization theory</b>: technology and markets can make growth greener. <b>Treadmill of production</b> theory disagrees: capitalism's need for constant growth keeps harming the environment.</li>
     <li><b>Environmental movement</b> milestones: Rachel Carson's <i>Silent Spring</i> (1962) and the first Earth Day (1970).</li></ul>`,
    `<p>Heat is the deadliest weather hazard in the U.S. Studies of the 1995 Chicago heat wave (Eric Klinenberg, <i>Heat Wave</i>) found that isolated elderly people in neighborhoods with few businesses and little street life died at higher rates, a "social autopsy" showing that social ties protect health.</p>`,
  ],
  remember: 'Disasters are natural events with SOCIAL outcomes: who gets hurt depends on who has resources.',
};

export default {
  sections: { urban: [urbanTheories], environment: [climate] },
  flashcards: {
    urban: [
      { front: 'Sector model', back: 'Hoyt: cities grow in wedges along transportation routes.' },
      { front: 'Multiple nuclei model', back: 'Harris and Ullman: cities develop several separate centers.' },
      { front: 'Urbanism as a way of life', back: 'Wirth: size, density and diversity make city relationships impersonal.' },
      { front: 'Urban villagers', back: 'Gans: city residents who live in close-knit ethnic neighborhoods.' },
      { front: 'Global city', back: 'Sassen: a city that serves as a command center of the world economy.' },
      { front: 'Edge city', back: 'A suburban business center with offices and shopping but few residents.' },
    ],
    environment: [
      { front: 'Ecological footprint', back: 'The land and resources needed to support a person\'s or nation\'s consumption.' },
      { front: 'Climate justice', back: 'Those who did least to cause climate change often suffer the most from it.' },
      { front: 'Ecological modernization theory', back: 'Technology and markets can make economic growth environmentally sustainable.' },
      { front: 'Silent Spring (1962)', back: 'Rachel Carson\'s book on pesticides that helped launch the environmental movement.' },
    ],
  },
  questions: [
    mc('k1', 'urban', 2, 'The model that pictures a city growing in rings around a central business district is the...', ['concentric zone model', 'sector model', 'multiple nuclei model', 'demographic transition model'], 0, 'Burgess, Chicago School.'),
    mc('k2', 'urban', 2, 'The model in which cities develop several separate centers is the...', ['multiple nuclei model', 'concentric zone model', 'sector model', 'growth machine'], 0, 'Harris and Ullman.'),
    mc('k3', 'urban', 3, 'A city\'s factories and working-class housing stretch out in a long wedge along a railroad line. This fits the...', ['sector model', 'concentric zone model', 'multiple nuclei model', 'edge city model'], 0, 'Hoyt\'s sectors follow transportation routes.', ['apply']),
    mc('k4', 'urban', 3, 'Louis Wirth argued that city life tends to make relationships...', ['impersonal and superficial', 'more intimate', 'identical to rural life', 'based mostly on kinship'], 0, 'Wirth: size, density and diversity.'),
    mc('k5', 'urban', 3, 'In a Boston neighborhood, Italian American families know their neighbors, shop at family stores and attend the same church. Gans would call them...', ['urban villagers', 'cosmopolites', 'the trapped', 'edge city residents'], 0, 'Gans found close-knit urban villages.', ['apply']),
    mc('k6', 'urban', 3, 'A suburb near a highway interchange has office towers and a mall but few homes. This is an...', ['edge city', 'urban village', 'megacity', 'central business district'], 0, 'Garreau\'s edge cities.', ['apply']),
    mc('k7', 'urban', 3, 'New York, London and Tokyo are called global cities because they...', ['are command centers of the world economy', 'have the largest populations', 'are capitals', 'have no suburbs'], 0, 'Sassen\'s concept.'),
    mc('k8', 'environment', 2, 'The land and resources needed to support a person\'s consumption is their...', ['ecological footprint', 'carbon tax', 'treadmill of production', 'growth machine'], 0, 'Rich nations have the largest footprints.'),
    mc('k9', 'environment', 3, 'During Hurricane Katrina, poorer residents without cars were less able to evacuate. Sociologists use this to show that...', ['disasters expose existing social inequality', 'disasters affect everyone equally', 'only nature determines disaster outcomes', 'cities should not exist near water'], 0, 'Disaster outcomes are social.', ['apply']),
    mc('k10', 'environment', 3, 'A small island nation produces almost no greenhouse gases but faces rising seas. This illustrates...', ['climate justice concerns', 'ecological modernization', 'the tragedy of the commons solved', 'zero population growth'], 0, 'Those least responsible often suffer most.', ['apply']),
    mc('k11', 'environment', 3, 'Which theory argues that green technology and markets can make growth sustainable?', ['ecological modernization theory', 'treadmill of production theory', 'Malthusian theory', 'dependency theory'], 0, 'Treadmill of production theory disagrees.'),
    mc('k12', 'environment', 3, 'Klinenberg\'s study of the 1995 Chicago heat wave found that deaths were higher among...', ['isolated elderly people in neighborhoods with little street life', 'young athletes', 'wealthy suburban families', 'people with air conditioning'], 0, 'Social isolation raised the death toll.'),
    mc('k13', 'environment', 2, 'Which book helped launch the modern environmental movement?', ['Silent Spring by Rachel Carson', 'The Communist Manifesto', 'The Protestant Ethic', 'Heat Wave'], 0, 'Carson wrote about pesticides in 1962.'),
    sata('k14', 'urban', 3, 'Which are Chicago School ideas about cities? Select all that apply.', ['the concentric zone model', 'urban ecology', 'invasion and succession', 'the growth machine'], [0, 1, 2], 'The growth machine is Logan and Molotch\'s political economy view.'),
  ],
  who: [
    ['Thomas Malthus', 'population growing faster than the food supply', 'demography'],
    ['Ernest Burgess', 'the concentric zone model of cities', 'urban'],
    ['Louis Wirth', 'urbanism as a way of life (impersonal city relationships)', 'urban'],
    ['Herbert Gans', 'urban villagers in close-knit city neighborhoods', 'urban'],
    ['Ferdinand Tonnies', 'Gemeinschaft and Gesellschaft', 'urban'],
    ['Saskia Sassen', 'global cities', 'urban'],
    ['John Logan and Harvey Molotch', 'the city as a growth machine', 'urban'],
    ['Rachel Carson', 'Silent Spring and the dangers of pesticides', 'environment'],
  ],
};
