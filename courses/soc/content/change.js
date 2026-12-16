// Unit 16: Social Change: Collective Behavior, Social Movements, and Technology
// (Benokraitis SOC 7e ch. 16; OpenStax 3e ch. 8 and 21).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/change.js';

const collective = {
  id: 'collective',
  title: 'Collective behavior',
  summary: 'Crowds, riots, panics, rumors and fads are relatively spontaneous, short-lived group behavior. Several theories explain them.',
  objectives: [
    'Define collective behavior and give examples.',
    'Describe types of crowds (Blumer) and mass behavior: rumors, fads, fashions, panics, mass hysteria.',
    'Compare contagion, convergence, emergent-norm and value-added theories.',
  ],
  sections: [
    {
      id: 'crowds',
      title: 'Crowds, rumors, fads and panics',
      levels: [
        `<p>Sometimes lots of people suddenly do the same thing: a whole stadium does "the wave," everyone buys the same toy, or people rush to buy toilet paper because they're scared. That's collective behavior.</p>`,
        `<p><b>Collective behavior</b> is relatively spontaneous, unstructured behavior by a large number of people that does not follow everyday norms.</p>
         <ul><li><b>Crowd</b>: a temporary gathering of people who share a focus (a concert, a protest).</li>
         <li><b>Mob</b>: an emotional crowd bent on violence against a target. <b>Riot</b>: a crowd that turns violent and destructive in a more widespread way.</li>
         <li><b>Rumor</b>: unverified information passed from person to person. <b>Urban legends</b> and <b>misinformation</b> online are modern forms.</li>
         <li><b>Fad</b>: a short-lived, enthusiastic trend (a viral dance challenge). <b>Fashion</b>: a longer-lasting trend in style.</li>
         <li><b>Panic</b>: people react to a perceived threat with fear and irrational action (a stampede, panic buying).</li>
         <li><b>Mass hysteria</b>: widespread fear spread through a large population, often from a false belief.</li></ul>`,
        `<p><b>Herbert Blumer's types of crowds</b></p>
         <ul><li><b>Casual</b>: people who happen to be in the same place (watching a street performer).</li>
         <li><b>Conventional</b>: deliberately planned, following norms (a lecture, a funeral).</li>
         <li><b>Expressive</b>: gathered to release emotion (a concert, New Year's Eve in Times Square).</li>
         <li><b>Acting</b>: focused on a goal, sometimes violent (a mob, a riot).</li>
         <li>(Others add <b>protest</b> crowds.)</li></ul>
         <p><b>Mass behavior</b> (dispersed collective behavior): rumors, gossip, urban legends, fads, fashions, <b>moral panics</b> (exaggerated public concern that a group threatens society, Stanley Cohen), and <b>mass hysteria</b>. Social media accelerates rumors and misinformation.</p>
         <p><b>Theories</b></p>
         <ul><li><b>Contagion theory</b> (Gustave Le Bon): crowds have a hypnotic influence; anonymity and emotion spread, and people lose individual judgment.</li>
         <li><b>Convergence theory</b> (Floyd Allport): crowds are made up of people who already share ideas and dispositions; like-minded people converge.</li>
         <li><b>Emergent-norm theory</b> (Ralph Turner and Lewis Killian): crowds develop new norms on the spot to fit an unusual situation; members are still rational.</li>
         <li><b>Value-added theory</b> (Neil Smelser): six conditions must build on each other: structural conduciveness, structural strain, a generalized belief, a precipitating event, mobilization for action, and weak social control.</li></ul>`,
        `<p>Research on disasters (Enrico Quarantelli, the Disaster Research Center) finds that true panic is rare; people usually help each other, and "panic" is often a media frame. Studies of the 2020 toilet paper shortages show "panic buying" was partly rational stocking up amplified by supply chain limits and social media images of empty shelves.</p>`,
      ],
      remember: 'Contagion = Catching it (crowd emotion spreads). Convergence = Coming together already alike. Emergent norm = making new rules on the spot.',
    },
  ],
  flashcards: [
    { front: 'Collective behavior', back: 'Relatively spontaneous, unstructured behavior by many people that departs from everyday norms.' },
    { front: 'Mob vs. riot', back: 'Mob: emotional crowd aimed at a specific target. Riot: widespread violent, destructive crowd behavior.' },
    { front: 'Fad vs. fashion', back: 'Fad: short-lived enthusiasm. Fashion: longer-lasting style trend.' },
    { front: 'Moral panic', back: 'Exaggerated public fear that a group threatens society (Stanley Cohen).' },
    { front: 'Contagion theory', back: 'Le Bon: crowds have a hypnotic effect; emotion spreads and judgment is lost.' },
    { front: 'Convergence theory', back: 'Crowds form from people who already share ideas and dispositions.' },
    { front: 'Emergent-norm theory', back: 'Turner and Killian: crowds create new norms to fit unusual situations.' },
    { front: 'Value-added theory', back: 'Smelser: six conditions combine to produce collective behavior.' },
    { front: 'Blumer\'s crowd types', back: 'Casual, conventional, expressive, acting.' },
  ],
};

const movements = {
  id: 'movements',
  title: 'Social movements',
  summary: 'Social movements are organized efforts to create or resist change. They differ in how much change they want and from whom.',
  objectives: [
    'Define social movement and compare alternative, redemptive, reformative, revolutionary and resistance movements.',
    'Explain relative deprivation, resource mobilization, framing and new social movement theories.',
    'Describe the stages of social movements.',
  ],
  sections: [
    {
      id: 'movement-types',
      title: 'Types and theories of social movements',
      levels: [
        `<p>When lots of people team up on purpose to change something big, like getting women the right to vote or protecting the planet, that's a social movement. Some movements want small changes; some want to change everything.</p>`,
        `<p>A <b>social movement</b> is an organized, ongoing effort by a group of people to promote or resist social change.</p>
         <p><b>Types</b> (David Aberle), by how much change they want and who they want to change:</p>
         <ul><li><b>Alternative</b>: limited change in some individuals (a campaign urging people to quit texting while driving).</li>
         <li><b>Redemptive</b>: total change in individuals (religious conversion movements, Alcoholics Anonymous).</li>
         <li><b>Reformative</b>: limited change for everyone in society (the environmental movement, the civil rights movement\'s legal reforms).</li>
         <li><b>Revolutionary</b>: total change of society (the American and Russian revolutions).</li>
         <li><b>Resistance</b> (reactionary) movements try to stop or reverse change.</li></ul>`,
        `<p><b>Aberle's typology</b></p>
         <table><tr><th></th><th>Limited change</th><th>Radical change</th></tr>
         <tr><td><b>Specific individuals</b></td><td>Alternative</td><td>Redemptive</td></tr>
         <tr><td><b>Everyone (society)</b></td><td>Reformative</td><td>Revolutionary</td></tr></table>
         <p>Also: <b>resistance</b> movements (opposing change, such as anti-immigration or anti-abortion-rights or anti-gun-control movements depending on the direction of change) and <b>transnational</b> movements (global climate activism).</p>
         <p><b>Theories</b></p>
         <ul><li><b>Relative deprivation theory</b>: people mobilize when they feel deprived compared with others or with what they expected, not simply when they are poor. <b>Rising expectations</b>: revolutions often come as conditions begin improving.</li>
         <li><b>Resource mobilization theory</b> (John McCarthy and Mayer Zald): grievances are everywhere; movements succeed when they can gather resources (money, members, leaders, media access, organizations).</li>
         <li><b>Political process / opportunity theory</b> (Doug McAdam): movements grow when political openings appear (a sympathetic court, divided elites).</li>
         <li><b>Framing theory</b> (David Snow, Robert Benford): movements must define problems, blame and solutions in ways that resonate ("frame alignment").</li>
         <li><b>New social movement theory</b>: newer movements focus on identity, quality of life and values (environment, LGBTQ rights) rather than economic class, and are often global and media-driven.</li></ul>
         <p><b>Stages</b> (Blumer, Armand Mauss, Charles Tilly): (1) <b>emergence</b> (widespread discontent), (2) <b>coalescence</b> (organizing, leaders, strategy), (3) <b>bureaucratization</b> (formal organization, paid staff), (4) <b>decline</b> (success, failure, co-optation of leaders, repression, or becoming mainstream).</p>`,
        `<p>Erica Chenoweth and Maria Stephan's research on campaigns from 1900 to 2006 found nonviolent resistance campaigns succeeded about twice as often as violent ones, partly because they attract broader participation (the "3.5% rule": no campaign that mobilized 3.5% of the population failed, though later cases complicate this). Zeynep Tufekci argues that digital tools make it easy to assemble huge protests quickly, but those movements may lack the organizational "muscle" built through slower organizing.</p>`,
      ],
      remember: 'Aberle: Alternative (a little, some people), Redemptive (a lot, some people), Reformative (a little, everyone), Revolutionary (a lot, everyone).',
    },
  ],
  flashcards: [
    { front: 'Social movement', back: 'An organized, ongoing effort to promote or resist social change.' },
    { front: 'Alternative movement', back: 'Seeks limited change in some individuals.' },
    { front: 'Redemptive movement', back: 'Seeks total change in some individuals.' },
    { front: 'Reformative movement', back: 'Seeks limited change in society as a whole.' },
    { front: 'Revolutionary movement', back: 'Seeks total change of society.' },
    { front: 'Resistance movement', back: 'Seeks to stop or reverse social change.' },
    { front: 'Relative deprivation', back: 'Feeling deprived compared with others or with expectations, which can spur movements.' },
    { front: 'Resource mobilization theory', back: 'Movements succeed when they gather money, members, leaders and media access.' },
    { front: 'Framing', back: 'How a movement defines a problem, who is to blame and what should be done.' },
    { front: 'Stages of social movements', back: 'Emergence, coalescence, bureaucratization, decline.' },
  ],
};

const tech = {
  id: 'tech',
  title: 'Technology and social change',
  summary: 'Technology, the environment, population, conflict and ideas all drive change. Theories of change disagree about direction and causes.',
  objectives: [
    'Identify sources of social change.',
    'Compare evolutionary, functionalist, conflict and cyclical theories of change.',
    'Explain cultural lag, the digital divide and technological determinism.',
    'Describe modernization and its effects on community and individualism.',
  ],
  sections: [
    {
      id: 'sources-theories',
      title: 'Sources and theories of social change',
      levels: [
        `<p>Things keep changing: new inventions like the smartphone, people moving to new places, wars, and new ideas. Some changes help everyone. Some help some people more than others, like when not everyone can afford internet at home.</p>`,
        `<p><b>Social change</b> is a significant change in social behavior, culture or structure over time.</p>
         <p><b>Sources of change</b>: technology, the natural environment, population changes, social conflict, new ideas (values and beliefs), and diffusion from other cultures.</p>
         <ul><li><b>Evolutionary theories</b>: societies move gradually from simple to complex.</li>
         <li><b>Functionalist</b>: change happens gradually as society adapts to stay in balance.</li>
         <li><b>Conflict</b>: change comes from struggles between groups over power and resources.</li>
         <li><b>Cyclical</b>: societies rise and fall in cycles.</li></ul>
         <p><b>Digital divide</b>: the gap between people who have access to computers and the internet and those who don't.</p>`,
        `<ul><li><b>Sources of change</b>: <b>technology</b> (the printing press, the automobile, the internet, AI); <b>population</b> (aging, migration); <b>environment</b> (climate, disasters, pandemics); <b>conflict</b> (wars, class and civil rights struggles); <b>ideas</b> (Weber's Protestant ethic, democracy, equality); <b>diffusion</b>.</li>
         <li><b>Evolutionary theory</b>: <b>unilinear</b> (all societies follow the same path; Comte, Spencer) vs. <b>multilinear</b> (many paths to complexity).</li>
         <li><b>Functionalist / equilibrium theory</b> (Parsons): society adjusts to change to restore balance; change is gradual.</li>
         <li><b>Conflict theory</b> (Marx): change results from class struggle; conflict is the engine of history.</li>
         <li><b>Cyclical theories</b>: Oswald Spengler (civilizations go through life cycles and decline), Arnold Toynbee (civilizations rise by meeting challenges and fall when elites fail to respond), Pitirim Sorokin (societies swing between "sensate" and "ideational" cultures).</li>
         <li><b>Cultural lag</b> (Ogburn): nonmaterial culture lags behind technology (laws on AI, social media and privacy trailing the technology).</li>
         <li><b>Technological determinism</b>: the view that technology drives social change (Marshall McLuhan: "the medium is the message"). Critics argue society also shapes which technologies are developed and how they are used (<b>social construction of technology</b>).</li>
         <li><b>Digital divide</b>: gaps in access and skills by income, age, race and rural vs. urban location; broadband gaps in rural Tennessee; telehealth depends on it.</li>
         <li><b>Modernization</b>: decline of small, traditional communities; more individual choice; more diversity; awareness of time; and (per Tönnies, Durkheim, Weber) both freedom and risk of isolation and anomie. <b>Postmodernity</b> and <b>risk society</b> (Ulrich Beck): modern societies increasingly manage risks they themselves produced (pollution, nuclear accidents, pandemics).</li></ul>`,
        `<p>Shoshana Zuboff's "surveillance capitalism" describes business models built on collecting and predicting human behavior from digital data. Research on algorithmic bias (Ruha Benjamin's "New Jim Code"; studies of a widely used health care risk algorithm that underestimated Black patients' needs because it used past spending as a proxy for illness) shows that technologies can encode existing inequalities, an example of social structure shaping technology.</p>`,
      ],
      remember: 'Sources of change: TEP CID: Technology, Environment, Population, Conflict, Ideas, Diffusion.',
    },
  ],
  flashcards: [
    { front: 'Social change', back: 'Significant change over time in behavior, culture or social structure.' },
    { front: 'Sources of social change', back: 'Technology, environment, population, conflict, ideas and diffusion.' },
    { front: 'Evolutionary theory of change', back: 'Societies move from simple to complex (unilinear or multilinear).' },
    { front: 'Cyclical theory of change', back: 'Societies rise and fall in cycles (Spengler, Toynbee, Sorokin).' },
    { front: 'Digital divide', back: 'Gap between those with and without access to computers, the internet and digital skills.' },
    { front: 'Technological determinism', back: 'The view that technology is the main driver of social change.' },
    { front: 'Risk society', back: 'Beck: modern societies must manage risks they themselves create.' },
    { front: 'Cultural lag (in change)', back: 'Ogburn: laws, norms and values trail behind new technology.' },
  ],
};

const questions = [
  // collective
  mc('c1', 'collective', 1, 'A whole stadium suddenly doing "the wave" together is an example of...', ['collective behavior', 'a bureaucracy', 'a social institution', 'a caste system'], 0, 'Spontaneous group behavior is collective behavior.'),
  mc('c2', 'collective', 2, 'A short-lived, enthusiastic trend such as a viral dance challenge is a...', ['fad', 'fashion', 'social movement', 'institution'], 0, 'Fads are brief; fashions last longer.'),
  mc('c3', 'collective', 2, 'People who happen to stop and watch a street performer form a ___ crowd.', ['casual', 'conventional', 'expressive', 'acting'], 0, 'Casual crowds share a place by chance.', ['apply']),
  mc('c4', 'collective', 3, 'Fans at a concert scream, sing and dance together to release emotion. Blumer would call this an ___ crowd.', ['expressive', 'acting', 'casual', 'conventional'], 0, 'Expressive crowds gather to release emotion.', ['apply']),
  mc('c5', 'collective', 3, 'Students attending a scheduled graduation ceremony and following its rules form a ___ crowd.', ['conventional', 'acting', 'casual', 'expressive'], 0, 'Conventional crowds are planned and norm-following.', ['apply']),
  mc('c6', 'collective', 3, 'Which theory says crowds have a hypnotic effect that makes people lose their individual judgment?', ['contagion theory (Le Bon)', 'convergence theory', 'emergent-norm theory', 'resource mobilization theory'], 0, 'Le Bon described the crowd mind.'),
  mc('c7', 'collective', 3, 'A sociologist notes that the people who show up at a political rally already share the same views before they arrive. This supports...', ['convergence theory', 'contagion theory', 'emergent-norm theory', 'value-added theory'], 0, 'Convergence: like-minded people come together.', ['apply']),
  mc('c8', 'collective', 3, 'During a sudden building evacuation, people in the stairwell quickly agree that children and older adults should go first, a rule no one planned. This illustrates...', ['emergent-norm theory', 'contagion theory', 'convergence theory', 'the iron law of oligarchy'], 0, 'New norms emerge to fit an unusual situation.', ['apply']),
  mc('c9', 'collective', 3, 'Smelser\'s value-added theory says collective behavior happens when...', ['several conditions build on each other, including strain, a generalized belief and a precipitating event', 'a crowd becomes hypnotized', 'like-minded people converge by chance', 'resources are mobilized by formal organizations only'], 0, 'Smelser listed six conditions.'),
  mc('c10', 'collective', 3, 'In early 2020, shoppers emptied store shelves of toilet paper out of fear of shortages. This is best described as...', ['panic buying (a panic)', 'a social movement', 'a fashion', 'a conventional crowd'], 0, 'A panic is a fearful reaction to a perceived threat.', ['apply']),
  mc('c11', 'collective', 3, 'Media coverage creates widespread fear that a new teen trend is destroying a generation, far beyond the real risk. Stanley Cohen would call this a...', ['moral panic', 'fad', 'emergent norm', 'reformative movement'], 0, 'Moral panics exaggerate threats posed by a group or behavior.', ['apply']),
  mc('c12', 'collective', 2, 'Unverified information passed from person to person is a...', ['rumor', 'fashion', 'norm', 'law'], 0, 'Rumors spread fast, especially online.'),
  sata('c13', 'collective', 3, 'Which are among Blumer\'s types of crowds? Select all that apply.', ['casual', 'conventional', 'expressive', 'acting', 'bureaucratic'], [0, 1, 2, 3], 'Bureaucratic is not a crowd type.'),
  mc('c14', 'collective', 4, 'Disaster research by Quarantelli and others has found that during disasters...', ['true panic is rare and people usually help one another', 'panic is the most common reaction', 'people always riot', 'crowds lose all norms'], 0, '"Panic" is often a media frame rather than reality.'),
  // movements
  mc('m1', 'movements', 1, 'Lots of people working together on purpose to change something big, like winning the right to vote, is a...', ['social movement', 'fad', 'casual crowd', 'rumor'], 0, 'Social movements are organized and ongoing.'),
  mc('m2', 'movements', 2, 'A movement that wants limited change for everyone in society is...', ['reformative', 'revolutionary', 'redemptive', 'alternative'], 0, 'Reformative movements seek limited, society-wide change.'),
  mc('m3', 'movements', 2, 'A movement that seeks to stop or reverse social change is a...', ['resistance movement', 'reformative movement', 'redemptive movement', 'fad'], 0, 'Resistance movements oppose change.'),
  mc('m4', 'movements', 3, 'Alcoholics Anonymous aims for a total transformation of the individuals who join. This is a ___ movement.', ['redemptive', 'reformative', 'revolutionary', 'alternative'], 0, 'Redemptive movements seek radical change in individuals.', ['apply']),
  mc('m5', 'movements', 3, 'A campaign urges drivers to stop texting while driving, aiming for a specific change in some people\'s behavior. This is an ___ movement.', ['alternative', 'revolutionary', 'redemptive', 'resistance'], 0, 'Alternative movements seek limited change in some individuals.', ['apply']),
  mc('m6', 'movements', 3, 'A movement that seeks to overthrow the government and completely remake society is...', ['revolutionary', 'reformative', 'alternative', 'redemptive'], 0, 'Revolutionary movements seek total societal change.'),
  mc('m7', 'movements', 3, 'The nurses\' union campaigns for laws setting safe patient-to-nurse ratios in all hospitals statewide. This is a ___ movement.', ['reformative', 'revolutionary', 'redemptive', 'alternative'], 0, 'It seeks specific, limited change across society.', ['apply']),
  mc('m8', 'movements', 3, 'Workers in a growing economy protest because their wages lag far behind their bosses\' and their own expectations, though they are not poor. This fits...', ['relative deprivation theory', 'resource mobilization theory', 'contagion theory', 'convergence theory'], 0, 'Relative deprivation: feeling deprived compared with others or expectations.', ['apply']),
  mc('m9', 'movements', 3, 'A movement succeeds because it raised money, recruited skilled leaders, partnered with churches and got media coverage. Which theory best explains its success?', ['resource mobilization theory', 'relative deprivation theory', 'contagion theory', 'cyclical theory'], 0, 'Resource mobilization stresses organization and resources.', ['apply']),
  mc('m10', 'movements', 3, 'Activists describe a policy as "a threat to every family\'s health" to win broad support. They are...', ['framing the issue', 'experiencing cultural lag', 'forming a casual crowd', 'bureaucratizing'], 0, 'Framing defines problems in ways that resonate.', ['apply']),
  mc('m11', 'movements', 3, 'A movement hires paid staff, sets up offices and follows formal procedures. It has reached the ___ stage.', ['bureaucratization', 'emergence', 'coalescence', 'decline'], 0, 'Bureaucratization brings formal organization.', ['apply']),
  mc('m12', 'movements', 3, 'Which is the usual order of stages in a social movement?', ['emergence, coalescence, bureaucratization, decline', 'decline, emergence, coalescence, bureaucratization', 'coalescence, emergence, decline, bureaucratization', 'bureaucratization, emergence, decline, coalescence'], 0, 'Movements emerge, organize, formalize, then decline.'),
  mc('m13', 'movements', 3, 'New social movement theory says recent movements tend to focus on...', ['identity, values and quality of life rather than economic class', 'only wages and working hours', 'restoring monarchies', 'religious conversion only'], 0, 'Examples include environmental and LGBTQ rights movements.'),
  mc('m14', 'movements', 4, 'Chenoweth and Stephan found that, from 1900 to 2006, nonviolent campaigns...', ['succeeded about twice as often as violent ones', 'always failed', 'succeeded less often than violent ones', 'had no measurable outcomes'], 0, 'Nonviolence tends to draw broader participation.'),
  // tech
  mc('t1', 'tech', 1, 'Some families can\'t afford internet at home while others can. This gap is called the...', ['digital divide', 'glass ceiling', 'generation gap', 'cultural universal'], 0, 'The digital divide is unequal access to technology.'),
  mc('t2', 'tech', 2, 'Which is a source of social change?', ['new technology', 'a folkway', 'a status symbol', 'a dyad'], 0, 'Technology is a major driver of change.'),
  mc('t3', 'tech', 2, 'Which theory says societies rise and fall in repeating patterns?', ['cyclical theory', 'evolutionary theory', 'conflict theory', 'resource mobilization theory'], 0, 'Spengler, Toynbee and Sorokin proposed cyclical theories.'),
  mc('t4', 'tech', 3, 'A patient in rural Tennessee cannot use telehealth because there is no broadband where she lives. This illustrates...', ['the digital divide', 'technological determinism', 'cyclical change', 'a moral panic'], 0, 'Unequal internet access limits telehealth.', ['apply']),
  mc('t5', 'tech', 3, 'Laws about AI-generated images and patient privacy on social media trail years behind the technology. This is...', ['cultural lag', 'the digital divide', 'emergent norm', 'diffusion'], 0, 'Ogburn: nonmaterial culture lags behind material culture.', ['apply']),
  mc('t6', 'tech', 3, 'Which perspective sees social change as coming from struggle between groups over power and resources?', ['conflict', 'functionalist', 'cyclical', 'evolutionary'], 0, 'Marx saw class struggle as the engine of change.'),
  mc('t7', 'tech', 3, 'The belief that technology is the main force shaping society is...', ['technological determinism', 'cultural relativism', 'resource mobilization', 'modernization theory'], 0, 'McLuhan is associated with this view.'),
  mc('t8', 'tech', 3, 'Parsons saw social change as gradual adjustments that restore balance to society. This is the ___ view.', ['functionalist (equilibrium)', 'conflict', 'cyclical', 'revolutionary'], 0, 'Functionalists emphasize equilibrium.'),
  mc('t9', 'tech', 3, 'A hospital algorithm used past health spending to predict need, and because less had been spent on Black patients, it underestimated their needs. This shows that technology can...', ['encode existing social inequalities', 'never be biased', 'only reduce inequality', 'replace all human decisions fairly'], 0, 'Biased data produce biased tools.', ['apply']),
  mc('t10', 'tech', 3, 'Ulrich Beck\'s "risk society" describes modern societies that...', ['must manage risks they themselves created, like pollution and pandemics', 'have eliminated all risks', 'are returning to traditional life', 'have no technology'], 0, 'Modernization produces its own large-scale risks.'),
  sata('t11', 'tech', 3, 'Which are sources of social change? Select all that apply.', ['technology', 'population shifts', 'social conflict', 'new ideas', 'a single personal habit'], [0, 1, 2, 3], 'Change sources are large-scale forces.'),
  mc('t12', 'tech', 4, 'Shoshana Zuboff\'s "surveillance capitalism" refers to...', ['business models built on collecting and predicting human behavior from digital data', 'government spying only', 'security cameras in stores', 'the digital divide'], 0, 'Data about behavior becomes a raw material for profit.'),
  mc('t13', 'tech', 1, 'Smartphones changed how people talk, shop and date. New inventions can cause...', ['social change', 'nothing at all', 'a caste system', 'a folkway only'], 0, 'Technology is a powerful source of change.'),
];

export default extend({
  id: 'change',
  title: 'Social Change: Collective Behavior, Social Movements, and Technology',
  intro: 'Crowds, rumors, fads and panics, how social movements form and succeed, and how technology and other forces change society.',
  lessons: [collective, movements, tech],
  questions,
  glossary: [
    { term: 'collective behavior', say: 'kuh-LEK-tiv bih-HAYV-yer', def: 'Spontaneous behavior by many people.', lesson: 'collective' },
    { term: 'Le Bon', say: 'luh BOHN', def: 'Gustave Le Bon, contagion theorist.', lesson: 'collective' },
    { term: 'contagion theory', say: 'kun-TAY-jun THEER-ee', def: 'Crowds spread emotion and override judgment.', lesson: 'collective' },
    { term: 'Smelser', say: 'SMEL-ser', def: 'Neil Smelser, value-added theorist.', lesson: 'collective' },
    { term: 'redemptive', say: 'rih-DEMP-tiv', def: 'Seeking total change in individuals.', lesson: 'movements' },
    { term: 'relative deprivation', say: 'REL-uh-tiv dep-rih-VAY-shun', def: 'Feeling deprived compared with others.', lesson: 'movements' },
    { term: 'resource mobilization', say: 'REE-sors moh-bih-lih-ZAY-shun', def: 'Gathering resources for a movement.', lesson: 'movements' },
    { term: 'technological determinism', say: 'tek-nuh-LOJ-ih-kul dih-TER-mih-niz-um', def: 'Technology drives social change.', lesson: 'tech' },
    { term: 'digital divide', say: 'DIJ-ih-tul dih-VYDE', def: 'Unequal access to digital technology.', lesson: 'tech' },
  ],
}, more);
