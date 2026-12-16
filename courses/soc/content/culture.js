// Unit 3: Culture (Benokraitis SOC 7e ch. 3; OpenStax 3e ch. 3).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/culture.js';

const elements = {
  id: 'elements',
  title: 'The elements of culture',
  summary: 'Culture is everything a group learns and shares: objects, symbols, language, values and the rules called norms.',
  objectives: [
    'Define culture and distinguish material from nonmaterial culture.',
    'Explain the role of symbols and language, including the Sapir-Whorf hypothesis.',
    'Distinguish values, norms, folkways, mores, taboos and laws.',
    'Define formal and informal sanctions, positive and negative.',
  ],
  sections: [
    {
      id: 'material-symbols',
      title: 'Culture, symbols and language',
      levels: [
        `<p>Culture is all the stuff your group learns and shares. Some of it you can touch, like phones, food and clothes. Some of it lives in your head, like your language, what you believe is good, and how you say hello.</p>
         <p>A thumbs-up means "good job" here. In some other places it can be rude! The meaning comes from the group, not the thumb.</p>`,
        `<p><b>Culture</b> is the shared way of life of a group: the knowledge, language, values, customs and objects passed from one generation to the next. Culture is <b>learned</b>, not inborn.</p>
         <ul><li><b>Material culture</b>: physical things people make and use (smartphones, scrubs, cars, buildings).</li>
         <li><b>Nonmaterial culture</b>: ideas, beliefs, values, language and rules.</li></ul>
         <p>A <b>symbol</b> is anything that stands for something else and has a shared meaning (a wedding ring, a red cross, an emoji). <b>Language</b> is a system of symbols that lets us share ideas and pass on culture.</p>`,
        `<p><b>Culture</b>: the learned and shared beliefs, values, behaviors and material objects of a group. It is <b>learned</b>, <b>shared</b>, <b>symbolic</b>, <b>changing</b>, and both <b>material</b> and <b>nonmaterial</b>. Culture is <b>universal</b> (every society has it) yet <b>varies</b> greatly.</p>
         <p><b>Cultural universals</b> (George Murdock): customs found in every known culture, such as family, food taboos, funeral rites, language and some form of religion. Their specific forms differ.</p>
         <p><b>Symbols</b> carry meanings that are arbitrary and agreed upon. The same gesture can mean different things across cultures.</p>
         <p><b>Language</b> is the most important symbol system. The <b>Sapir-Whorf hypothesis</b> (linguistic relativity) says language shapes how we perceive and think about the world. The strong version (language determines thought) is rejected; the weak version (language influences thought) has support. Example: languages that use cardinal directions instead of "left/right" (some Aboriginal Australian languages) are linked to excellent spatial orientation.</p>`,
        `<p>Cultural sociologists distinguish culture as a coherent system (Clifford Geertz's "webs of significance") from culture as a <b>toolkit</b> (Ann Swidler, 1986): people draw selectively on a repertoire of habits, skills and styles to construct strategies of action, and different cultural tools come out in "settled" versus "unsettled" times. Bourdieu's <b>cultural capital</b> (tastes, credentials, ways of speaking) helps explain how culture reproduces class advantage.</p>`,
      ],
      remember: 'Material = you can touch it. Nonmaterial = it lives in your head.',
    },
    {
      id: 'values-norms',
      title: 'Values, norms and sanctions',
      levels: [
        `<p>Values are the things your group thinks are really important, like being honest or working hard.</p>
         <p>Norms are the rules. Some are small, like "say please." Some are big, like "don't steal." If you break a small rule, people might look at you funny. If you break a big rule, you could get in serious trouble.</p>`,
        `<p><b>Values</b> are shared ideas about what is good, right and important (freedom, individualism, hard work).</p>
         <p><b>Norms</b> are the rules and expectations for behavior.</p>
         <ul><li><b>Folkways</b>: everyday customs; breaking them is rude but not serious (not saying thank you, wearing pajamas to class).</li>
         <li><b>Mores</b> (MOR-ayz): strongly held norms with moral meaning; breaking them brings strong reactions (lying under oath, cheating on a spouse).</li>
         <li><b>Taboos</b>: mores so strong that violating them is unthinkable (incest, cannibalism).</li>
         <li><b>Laws</b>: formal norms written down and enforced by the government.</li></ul>
         <p><b>Sanctions</b> are rewards or punishments for following or breaking norms.</p>`,
        `<p><b>Values</b>: abstract standards of what is desirable. Core U.S. values often listed: individualism, achievement and success, work, freedom, equality, democracy, progress, material comfort, practicality. Values can conflict (individual freedom vs. equality). <b>Ideal culture</b> is what a society claims to value; <b>real culture</b> is how people actually behave.</p>
         <p><b>Norms</b>: specific rules that put values into practice.</p>
         <table><tr><th>Type</th><th>Strength</th><th>Example</th></tr>
         <tr><td><b>Folkways</b> (William Graham Sumner)</td><td>Weak, informal</td><td>Facing forward in an elevator</td></tr>
         <tr><td><b>Mores</b></td><td>Strong, moral</td><td>Not abandoning a child</td></tr>
         <tr><td><b>Taboos</b></td><td>Strongest</td><td>Incest</td></tr>
         <tr><td><b>Laws</b></td><td>Formal, written, state-enforced</td><td>Speed limits; homicide statutes</td></tr></table>
         <p><b>Formal norms</b> are written down (laws, hospital policies); <b>informal norms</b> are understood but unwritten.</p>
         <p><b>Sanctions</b>: <b>positive</b> (rewards) or <b>negative</b> (punishments); <b>formal</b> (official: a diploma, a fine, a raise, jail) or <b>informal</b> (unofficial: a smile, a compliment, an eye roll, gossip).</p>`,
        `<p>Durkheim argued that punishing norm violations is functional: it reaffirms the group's moral boundaries. Research on "norm cascades" (Cass Sunstein) shows how norms can flip quickly once enough people visibly defect, as with smoking in public places or same-sex marriage acceptance. Behavioral economists use "social norms nudges" (telling people most neighbors pay taxes on time) to change behavior.</p>`,
      ],
      remember: 'Folkways = Fork etiquette (small stuff). Mores = Morals (big stuff). Laws = written by Lawmakers.',
    },
  ],
  flashcards: [
    { front: 'Culture', back: 'The learned and shared beliefs, values, behaviors and objects of a group.' },
    { front: 'Material vs. nonmaterial culture', back: 'Material: physical objects. Nonmaterial: ideas, values, beliefs, language, norms.' },
    { front: 'Symbol', back: 'Anything that stands for something else and carries a shared meaning.' },
    { front: 'Sapir-Whorf hypothesis', back: 'Language shapes how people perceive and think about the world (linguistic relativity).' },
    { front: 'Values', back: 'Shared standards of what is good, right and desirable.' },
    { front: 'Folkways', back: 'Everyday customs; violations bring mild reactions.' },
    { front: 'Mores', back: 'Norms with strong moral significance; violations bring serious reactions.' },
    { front: 'Taboo', back: 'A more so strong that its violation is considered unthinkable.' },
    { front: 'Sanctions', back: 'Rewards (positive) or punishments (negative), formal or informal, for norm behavior.' },
    { front: 'Ideal vs. real culture', back: 'Ideal: what people say they value. Real: how they actually behave.' },
  ],
};

const diversity = {
  id: 'diversity',
  title: 'Cultural diversity and change',
  summary: 'Societies contain many subcultures. How we judge other cultures, and how cultures change, are central questions.',
  objectives: [
    'Distinguish subcultures and countercultures.',
    'Compare ethnocentrism and cultural relativism.',
    'Define culture shock, high culture and popular culture.',
    'Explain cultural change: discovery, invention, diffusion, cultural lag and globalization.',
    'Apply functionalist, conflict, feminist and interactionist views to culture.',
  ],
  sections: [
    {
      id: 'subcultures',
      title: 'Subcultures, countercultures and judging other cultures',
      levels: [
        `<p>Inside a big group, there are smaller groups with their own special words and ways, like gamers, nurses or skateboarders. Some small groups go against the big group's rules on purpose.</p>
         <p>When you think your own way is the only right way, that's called being ethnocentric. Trying to understand other people's ways from their point of view is called cultural relativism.</p>`,
        `<ul><li>A <b>subculture</b> is a group that shares the main culture but also has its own distinctive values, norms or language (nurses, gamers, the Amish, military families).</li>
         <li>A <b>counterculture</b> is a group whose values and norms <b>openly reject</b> the main culture (1960s hippies, some extremist or separatist groups).</li>
         <li><b>Ethnocentrism</b>: judging other cultures by the standards of your own and seeing yours as superior.</li>
         <li><b>Cultural relativism</b>: trying to understand a culture on its own terms.</li>
         <li><b>Culture shock</b>: the confusion and stress you feel when you enter an unfamiliar culture.</li></ul>`,
        `<ul><li><b>Subculture</b>: participates in the dominant culture while holding distinctive patterns. Medical slang and shift-work routines make hospital staff a subculture.</li>
         <li><b>Counterculture</b>: deliberately opposes dominant values (the 1960s youth movement; militia movements).</li>
         <li><b>Ethnocentrism</b> (William Graham Sumner): judging others by your culture's standards. It can build group loyalty (a function) but also fuels prejudice and conflict (a dysfunction).</li>
         <li><b>Cultural relativism</b>: evaluating a practice in its own cultural context. It does not mean every practice is morally acceptable; it is a method for understanding. Critics debate how to handle practices that violate human rights.</li>
         <li><b>Xenocentrism</b>: the belief that other cultures are superior to your own (assuming imported goods are always better).</li>
         <li><b>Culture shock</b>: disorientation in an unfamiliar culture; often followed by adjustment. <b>Reverse culture shock</b> can happen when you return home.</li>
         <li><b>High culture</b>: cultural patterns associated with elites (opera, fine art). <b>Popular culture</b>: patterns widespread among the population (streaming shows, pop music, sports).</li>
         <li><b>Multiculturalism</b>: recognizing and respecting cultural diversity within a society.</li></ul>`,
        `<p>Horace Miner's classic satire "Body Ritual among the Nacirema" (1956) describes American hygiene habits ("Nacirema" is "American" spelled backward) in the detached language of anthropology, showing how strange our own routines look through an outsider's eyes. Medical anthropologists use "cultural humility" (lifelong self-reflection and partnership) rather than "cultural competence" (mastering facts about groups), since checklists about cultures can become stereotypes.</p>`,
      ],
      remember: 'SUBculture = a smaller group UNDER the main culture. COUNTERculture = runs COUNTER to it.',
    },
    {
      id: 'culture-change',
      title: 'How culture changes, and theories of culture',
      levels: [
        `<p>Culture keeps changing. People invent new things, like phones. Ideas travel from place to place, like pizza going from Italy to everywhere. Sometimes our rules and habits take a while to catch up with new inventions.</p>`,
        `<p>Cultures change through:</p>
         <ul><li><b>Discovery</b>: finding something that already existed (a new medicine from a plant).</li>
         <li><b>Invention</b>: creating something new (the internet).</li>
         <li><b>Diffusion</b>: spreading cultural traits from one group to another (sushi in American grocery stores).</li></ul>
         <p><b>Cultural lag</b> (William Ogburn): nonmaterial culture (rules, values) takes time to catch up with changes in material culture (technology). Example: laws about texting and driving came years after cell phones.</p>
         <p><b>Globalization</b> spreads goods, ideas and people around the world.</p>`,
        `<p><b>Sources of change</b>: discovery, invention, diffusion. <b>Cultural lag</b> (Ogburn): the gap between fast-changing material culture and slower nonmaterial culture (medical technology that keeps people alive on ventilators came before ethical and legal norms about end-of-life decisions). <b>Cultural leveling</b>: cultures becoming more similar through globalization and media ("McDonaldization" of global food). <b>Cultural imperialism</b>: one culture's dominance spreading at the expense of others.</p>
         <p><b>Theoretical views of culture</b></p>
         <ul><li><b>Functionalist</b>: culture provides shared values and norms that hold society together; cultural universals exist because they meet basic needs.</li>
         <li><b>Conflict</b>: dominant culture reflects and protects the interests of powerful groups (Marx: "the ruling ideas are the ideas of the ruling class"). Popular culture can distract people from inequality.</li>
         <li><b>Feminist</b>: culture often reinforces male dominance (language like "mankind," media portrayals).</li>
         <li><b>Symbolic interactionist</b>: culture is created and changed in everyday interaction as people negotiate the meaning of symbols.</li></ul>`,
        `<p>Globalization debates contrast <b>homogenization</b> (a single global consumer culture) with <b>hybridization</b> or "glocalization" (local cultures adapting global forms, like regional McDonald's menus, K-pop blending styles). Research on cultural omnivores (Richard Peterson) found that high-status people now signal status not by liking only high culture but by liking a broad range of genres.</p>`,
      ],
      remember: 'Cultural LAG: the rules LAG behind the gadgets.',
    },
  ],
  flashcards: [
    { front: 'Subculture', back: 'A group with distinctive values or norms that still participates in the dominant culture.' },
    { front: 'Counterculture', back: 'A group whose values and norms openly oppose the dominant culture.' },
    { front: 'Ethnocentrism', back: 'Judging other cultures by your own culture\'s standards, seeing yours as superior.' },
    { front: 'Cultural relativism', back: 'Understanding a culture\'s practices in its own context.' },
    { front: 'Culture shock', back: 'Disorientation and stress when encountering an unfamiliar culture.' },
    { front: 'Diffusion', back: 'The spread of cultural traits from one group or society to another.' },
    { front: 'Cultural lag', back: 'Ogburn: nonmaterial culture lags behind changes in material culture (technology).' },
    { front: 'High culture vs. popular culture', back: 'High: associated with elites. Popular: widespread among the general population.' },
    { front: 'Xenocentrism', back: 'Believing other cultures are superior to your own.' },
  ],
};

const questions = [
  // elements
  mc('c1', 'elements', 1, 'Which of these is part of material culture?', ['a smartphone', 'a belief in honesty', 'a language', 'a rule about manners'], 0, 'Material culture is physical objects.'),
  mc('c2', 'elements', 2, 'Values are...', ['shared ideas about what is good and important', 'physical objects people make', 'laws written by the government', 'genetic traits'], 0, 'Values are abstract standards of what is desirable.'),
  mc('c3', 'elements', 2, 'Norms with strong moral significance, whose violation brings serious reactions, are...', ['mores', 'folkways', 'symbols', 'values'], 0, 'Mores carry moral weight; folkways are everyday customs.'),
  mc('c4', 'elements', 2, 'Which is an example of nonmaterial culture?', ['the belief that hard work pays off', 'a hospital bed', 'a stethoscope', 'a car'], 0, 'Beliefs and values are nonmaterial.'),
  mc('c5', 'elements', 3, 'A student wears pajamas to a job interview. Most people would view this as violating a...', ['folkway', 'more', 'taboo', 'law'], 0, 'Dress customs are folkways; the reaction is disapproval, not moral outrage.', ['apply']),
  mc('c6', 'elements', 3, 'A nurse receives an "Employee of the Month" award. This is a...', ['formal positive sanction', 'informal positive sanction', 'formal negative sanction', 'informal negative sanction'], 0, 'An official award is formal and rewards behavior, so it is positive.', ['apply']),
  mc('c7', 'elements', 3, 'Classmates roll their eyes when someone talks during a movie. This is an...', ['informal negative sanction', 'formal negative sanction', 'informal positive sanction', 'formal positive sanction'], 0, 'Eye rolls are unofficial punishments.', ['apply']),
  mc('c8', 'elements', 3, 'The Sapir-Whorf hypothesis states that...', ['language shapes how we perceive and think about reality', 'all languages are the same underneath', 'culture is inherited genetically', 'symbols have fixed meanings everywhere'], 0, 'Linguistic relativity: language influences thought.'),
  mc('c9', 'elements', 3, 'Americans say they value equality, but income gaps by race and gender persist. This gap illustrates...', ['ideal culture versus real culture', 'cultural diffusion', 'a counterculture', 'cultural relativism'], 0, 'Ideal culture is what is professed; real culture is actual behavior.', ['apply']),
  mc('c10', 'elements', 2, 'Customs found in every known culture, such as funerals and family, are called...', ['cultural universals', 'countercultures', 'folkways', 'taboos'], 0, 'Murdock identified many cultural universals.'),
  sata('c11', 'elements', 3, 'Which are characteristics of culture? Select all that apply.', ['it is learned', 'it is shared', 'it is symbolic', 'it is genetically inherited', 'it never changes'], [0, 1, 2], 'Culture is learned, shared, symbolic and changing.'),
  mc('c12', 'elements', 1, 'A thumbs-up means "good job" in the U.S. but can be rude elsewhere. This shows that the meaning of a symbol...', ['comes from the group that uses it', 'is the same everywhere', 'is set by biology', 'never changes'], 0, 'Symbol meanings are shared and arbitrary, set by culture.'),
  mc('c13', 'elements', 3, 'Which is the strongest type of norm, so strong that violating it is unthinkable?', ['taboo', 'folkway', 'informal norm', 'value'], 0, 'Taboos are the strongest mores.'),
  mc('c14', 'elements', 4, 'Ann Swidler described culture as a "toolkit," meaning...', ['people draw selectively on a repertoire of habits and skills to build strategies of action', 'culture is a single coherent system everyone follows', 'culture is only material objects', 'tools determine culture'], 0, 'The toolkit view emphasizes selective, strategic use of culture.'),
  // diversity
  mc('d1', 'diversity', 1, 'Thinking your own group\'s way is the only right way is called...', ['ethnocentrism', 'cultural relativism', 'diffusion', 'invention'], 0, 'Ethnocentrism judges others by your own standards.'),
  mc('d2', 'diversity', 2, 'A group that shares the main culture but has its own special language and customs, like nurses or gamers, is a...', ['subculture', 'counterculture', 'taboo', 'cultural universal'], 0, 'Subcultures participate in the larger culture.'),
  mc('d3', 'diversity', 2, 'Sushi becoming popular in Tennessee grocery stores is an example of...', ['diffusion', 'invention', 'discovery', 'cultural lag'], 0, 'Diffusion is the spread of a cultural trait from one society to another.', ['apply']),
  mc('d4', 'diversity', 3, 'An exchange student feels anxious and disoriented during her first weeks in Japan. She is experiencing...', ['culture shock', 'cultural lag', 'xenocentrism', 'anomie'], 0, 'Culture shock is the stress of encountering an unfamiliar culture.', ['apply']),
  mc('d5', 'diversity', 3, 'A group that openly rejects mainstream values, such as a separatist commune that refuses to pay taxes, is a...', ['counterculture', 'subculture', 'reference group', 'primary group'], 0, 'Countercultures oppose the dominant culture.', ['apply']),
  mc('d6', 'diversity', 3, 'Ventilators can keep patients alive for years, but laws and family norms about when to stop treatment developed much more slowly. This illustrates...', ['cultural lag', 'cultural diffusion', 'ethnocentrism', 'culture shock'], 0, 'Ogburn\'s cultural lag: norms trail technology.', ['apply']),
  mc('d7', 'diversity', 3, 'A nursing student tries to understand why a patient\'s family insists on staying overnight in large numbers by learning about the family\'s cultural expectations, rather than judging them. She is practicing...', ['cultural relativism', 'ethnocentrism', 'xenocentrism', 'cultural imperialism'], 0, 'Cultural relativism means understanding practices in their own context.', ['apply']),
  mc('d8', 'diversity', 3, 'Someone assumes any product made in Europe must be better than one made in the U.S. This is...', ['xenocentrism', 'ethnocentrism', 'cultural relativism', 'diffusion'], 0, 'Xenocentrism is believing other cultures are superior to your own.', ['apply']),
  mc('d9', 'diversity', 3, 'Which perspective argues that dominant cultural values tend to serve the interests of the powerful?', ['conflict', 'functionalist', 'symbolic interactionist', 'positivist'], 0, 'Conflict theorists see culture as reinforcing inequality.'),
  mc('d10', 'diversity', 2, 'Who introduced the concept of cultural lag?', ['William Ogburn', 'Max Weber', 'Karl Marx', 'George Murdock'], 0, 'Ogburn described the lag between material and nonmaterial culture.'),
  mc('d11', 'diversity', 2, 'Streaming shows, pop music and professional sports are examples of...', ['popular culture', 'high culture', 'counterculture', 'taboos'], 0, 'Popular culture is widespread across the population.'),
  mc('d12', 'diversity', 3, 'From a functionalist view, ethnocentrism can be functional because it...', ['builds group loyalty and solidarity', 'always reduces conflict between groups', 'encourages people to adopt other cultures', 'creates new inventions'], 0, 'Ethnocentrism strengthens in-group loyalty, though it can also fuel conflict (a dysfunction).'),
  mc('d13', 'diversity', 3, 'Creating something that did not exist before, such as the smartphone, is cultural...', ['invention', 'discovery', 'diffusion', 'lag'], 0, 'Invention creates new cultural elements; discovery finds what already existed.'),
  mc('d14', 'diversity', 4, 'Horace Miner\'s "Body Ritual among the Nacirema" was written to show...', ['how strange our own familiar customs look through an outsider\'s eyes', 'that Americans have no culture', 'that anthropology is useless', 'the origins of cultural lag'], 0, 'Nacirema is "American" spelled backward; the satire makes the familiar strange.'),
  mc('d15', 'diversity', 4, '"Glocalization" refers to...', ['global cultural forms being adapted to local cultures', 'the total loss of local cultures', 'one country controlling all media', 'cultural lag in rural areas'], 0, 'Glocalization describes hybrid blends of global and local culture.'),
  mc('c15', 'elements', 2, 'Formal norms written down and enforced by the government are...', ['laws', 'folkways', 'values', 'symbols'], 0, 'Laws are formal norms backed by the state.'),
  mc('c16', 'elements', 3, 'A hospital policy requiring staff to wash hands before every patient contact is a...', ['formal norm', 'informal norm', 'folkway', 'value'], 0, 'Written, official rules are formal norms.', ['apply']),
  mc('d16', 'diversity', 3, 'Cultures around the world becoming more alike because of global media and chains is called...', ['cultural leveling', 'cultural lag', 'counterculture', 'cultural relativism'], 0, 'Cultural leveling is the process by which cultures become more similar.'),
];

export default extend({
  id: 'culture',
  title: 'Culture',
  intro: 'What culture is made of (symbols, language, values and norms), how societies hold many subcultures, how we judge other cultures, and how culture changes.',
  lessons: [elements, diversity],
  questions,
  glossary: [
    { term: 'mores', say: 'MOR-ayz', def: 'Norms with strong moral significance.', lesson: 'elements' },
    { term: 'folkways', say: 'FOKE-wayz', def: 'Everyday customs with mild sanctions.', lesson: 'elements' },
    { term: 'taboo', say: 'tuh-BOO', def: 'A norm so strong its violation is unthinkable.', lesson: 'elements' },
    { term: 'Sapir-Whorf hypothesis', say: 'suh-PEER WORF hy-POTH-uh-sis', def: 'Language shapes thought and perception.', lesson: 'elements' },
    { term: 'sanction', say: 'SANK-shun', def: 'A reward or punishment for norm behavior.', lesson: 'elements' },
    { term: 'ethnocentrism', say: 'eth-noh-SEN-triz-um', def: 'Judging others by your own culture\'s standards.', lesson: 'diversity' },
    { term: 'cultural relativism', say: 'KUL-chur-ul REL-uh-tiv-iz-um', def: 'Understanding a culture on its own terms.', lesson: 'diversity' },
    { term: 'xenocentrism', say: 'zee-noh-SEN-triz-um', def: 'Believing other cultures are superior to your own.', lesson: 'diversity' },
    { term: 'diffusion', say: 'dih-FYOO-zhun', def: 'Spread of cultural traits between groups.', lesson: 'diversity' },
    { term: 'counterculture', say: 'KOWN-ter-kul-chur', def: 'A group that opposes dominant cultural values.', lesson: 'diversity' },
  ],
}, more);
