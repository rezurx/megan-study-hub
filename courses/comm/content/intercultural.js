// Unit 9: Intercultural Connections (Bowman ch. 9).
// Culture and its dimensions, barriers like ethnocentrism, and intercultural competence.
import { q, card, term } from './kit.js';
import * as more from './more/intercultural.js';

const culture = {
  id: 'culture',
  title: 'Culture and its dimensions',
  summary: 'Culture is learned, shared and shapes how we communicate. Researchers compare cultures along several dimensions.',
  objectives: [
    'Define culture and explain why it matters for communication.',
    'Describe Hofstede\'s cultural dimensions.',
    'Contrast high-context and low-context communication.',
  ],
  sections: [
    {
      id: 'define-culture',
      title: 'What culture is',
      levels: [
        `<p>Culture is the way a group of people lives: the food they eat, the holidays they celebrate, how they greet each other. We learn our culture from our families and the people around us.</p>`,
        `<p><b>Culture</b> is the shared beliefs, values, norms and practices of a group of people. It is:</p>
         <ul><li><b>Learned</b>, not born with.</li>
         <li><b>Shared</b> by a group.</li>
         <li><b>Passed down</b> through generations.</li>
         <li><b>Changing</b> over time.</li></ul>
         <p>Like an iceberg, some of culture is easy to see (food, clothing, language) but most is hidden below the surface (values, ideas about time, respect and family).</p>`,
        `<p><b>Culture</b> is a learned system of shared beliefs, values, norms and practices that shapes the behavior of a group and is passed between generations. Key ideas:</p>
         <ul><li>The <b>iceberg model</b>: visible artifacts (food, dress, holidays) sit on top of invisible values and assumptions (views of time, authority, individual vs group, health and illness).</li>
         <li><b>Enculturation</b>: learning your own culture growing up. <b>Acculturation</b>: adapting to a new culture while possibly keeping your own.</li>
         <li><b>Intercultural communication</b> is communication between people whose cultural backgrounds differ enough to affect meaning.</li>
         <li>Culture includes <b>nationality</b> but also <b>ethnicity</b>, <b>religion</b>, <b>region</b>, <b>generation</b>, <b>socioeconomic class</b>, <b>ability</b> and more (see co-cultures in Unit 3).</li></ul>
         <p>For nurses, culture shapes how patients describe pain, who makes health decisions (the patient alone or the family), dietary rules, modesty and touch, and beliefs about illness. <b>Culturally responsive care</b> starts with asking rather than assuming.</p>`,
        `<p>Scholars caution against treating cultures as fixed national boxes. <b>Critical intercultural communication</b> (Martin and Nakayama) emphasizes power, history and hybridity: identities are dynamic and shaped by migration, colonialism and globalization. Kleinman's <b>explanatory models</b> approach in medicine asks patients what they call the problem, what they think caused it, and what treatment they expect, which avoids stereotyping by culture while surfacing beliefs that matter clinically.</p>`,
      ],
      remember: 'Culture is an iceberg: most of it is under the water.',
    },
    {
      id: 'dimensions',
      title: 'Cultural dimensions and context',
      levels: [
        `<p>In some families, everyone decides things together. In others, each person decides for themselves. Some people say exactly what they mean; others hint and expect you to understand. Cultures differ in these ways.</p>`,
        `<ul><li><b>Individualism vs collectivism</b>: Is the focus on "me" or on "we" (family, group)?</li>
         <li><b>Power distance</b>: How much do people accept that some have more power (bosses, elders)?</li>
         <li><b>Uncertainty avoidance</b>: How comfortable are people with change and the unknown?</li>
         <li><b>High-context</b> cultures communicate a lot through hints, relationships and setting. <b>Low-context</b> cultures say things directly in words.</li></ul>`,
        `<p><b>Hofstede's dimensions</b> (from studies of IBM employees in many countries, later expanded):</p>
         <table><tr><th>Dimension</th><th>Low end</th><th>High end</th></tr>
         <tr><td><b>Individualism vs collectivism</b></td><td>Collectivist: group harmony, "we" identity (Guatemala, China)</td><td>Individualist: personal goals, "I" identity (U.S., Australia)</td></tr>
         <tr><td><b>Power distance</b></td><td>Low: equality expected, informal with bosses (Denmark, Israel)</td><td>High: hierarchy accepted, formal titles (Malaysia, Mexico)</td></tr>
         <tr><td><b>Uncertainty avoidance</b></td><td>Low: comfortable with ambiguity (Singapore, Jamaica)</td><td>High: prefers rules and predictability (Greece, Japan)</td></tr>
         <tr><td><b>Masculinity vs femininity</b> (achievement vs nurturing)</td><td>Feminine: cooperation, quality of life (Sweden)</td><td>Masculine: competition, achievement (Japan)</td></tr>
         <tr><td><b>Long- vs short-term orientation</b></td><td>Short: tradition, quick results</td><td>Long: persistence, saving for the future</td></tr>
         <tr><td><b>Indulgence vs restraint</b></td><td>Restraint: strict social norms</td><td>Indulgence: freedom to enjoy life</td></tr></table>
         <p><b>High- vs low-context</b> (Edward T. Hall): in <b>high-context</b> cultures (Japan, many Arab and Latin American cultures), meaning is in the setting, relationship and nonverbal cues, and messages are indirect. In <b>low-context</b> cultures (U.S., Germany), meaning is in the explicit words. A patient from a high-context culture may say "maybe" or "I will try" to avoid a direct "no."</p>`,
        `<p>Hofstede's work is influential but criticized: the original data came from one company, nations are treated as homogeneous, and scores can be used to stereotype individuals (an "ecological fallacy"). The GLOBE study (House and colleagues) expanded to nine dimensions and distinguished cultural practices ("as is") from values ("should be"), sometimes finding they diverge. Trompenaars and Hampden-Turner offer alternative dimensions such as universalism vs particularism.</p>`,
      ],
      remember: 'Hofstede\'s big four: Individualism, Power distance, Uncertainty avoidance, Masculinity. "I Prefer Understanding Many."',
    },
  ],
  flashcards: [
    card('Culture', 'A learned, shared system of beliefs, values, norms and practices passed between generations.'),
    card('Iceberg model of culture', 'Visible behaviors and artifacts above; hidden values and assumptions below.'),
    card('Individualism vs collectivism', 'Emphasis on personal goals and "I" vs group harmony and "we."'),
    card('Power distance', 'How much a culture accepts unequal distribution of power.'),
    card('Uncertainty avoidance', 'How much a culture prefers rules and predictability over ambiguity.'),
    card('High-context culture', 'Meaning relies on setting, relationships and nonverbal cues; indirect messages.'),
    card('Low-context culture', 'Meaning is in explicit words; direct messages.'),
    card('Acculturation', 'Adapting to a new culture while possibly keeping parts of your own.'),
  ],
};

const competence = {
  id: 'competence',
  title: 'Barriers and intercultural competence',
  summary: 'Ethnocentrism, stereotypes and prejudice block understanding; curiosity, humility and skills build it.',
  objectives: [
    'Distinguish ethnocentrism, cultural relativism, stereotyping, prejudice and discrimination.',
    'Describe culture shock and its stages.',
    'Apply strategies for intercultural competence and cultural humility.',
  ],
  sections: [
    {
      id: 'barriers',
      title: 'Ethnocentrism, stereotypes and prejudice',
      levels: [
        `<p>Thinking your way of doing things is the only right way can make it hard to get along with others. Instead, we can be curious about why others do things differently.</p>`,
        `<ul><li><b>Ethnocentrism</b>: believing your own culture is better than others.</li>
         <li><b>Cultural relativism</b>: trying to understand a culture on its own terms.</li>
         <li><b>Stereotype</b>: a generalization about a group ("all teenagers are lazy").</li>
         <li><b>Prejudice</b>: a negative attitude toward a group.</li>
         <li><b>Discrimination</b>: treating people unfairly because of their group.</li></ul>`,
        `<p>Barriers to intercultural communication:</p>
         <ul><li><b>Ethnocentrism</b>: judging other cultures by the standards of your own and seeing yours as superior. Its opposite is <b>cultural relativism</b>: understanding practices within their own cultural context.</li>
         <li><b>Stereotyping</b>: a <b>thought</b> (generalization) applied to individuals.</li>
         <li><b>Prejudice</b>: an <b>attitude</b> or feeling, usually negative, toward a group.</li>
         <li><b>Discrimination</b>: an <b>action</b>, unfair treatment based on group membership.</li>
         <li><b>Anxiety and uncertainty</b>: fear of saying the wrong thing leads people to avoid intercultural contact.</li>
         <li><b>Language barriers</b>: use professional interpreters, not family members, for medical conversations.</li></ul>
         <p><b>Culture shock</b> is the disorientation of living in an unfamiliar culture. A common model: <b>honeymoon</b> (excitement), <b>crisis</b> or frustration, <b>adjustment</b> (recovery), and <b>adaptation</b> (biculturalism). People may feel <b>reverse culture shock</b> on returning home.</p>`,
        `<p>Gudykunst's <b>anxiety/uncertainty management theory</b> proposes that effective intercultural communication requires keeping anxiety and uncertainty between minimum and maximum thresholds: too little and we stop paying attention; too much and we fall back on stereotypes. Allport's <b>contact hypothesis</b> holds that intergroup contact reduces prejudice under conditions of equal status, common goals, cooperation and institutional support; a meta-analysis by Pettigrew and Tropp (2006) of over 500 studies found contact reliably reduces prejudice, even when not all conditions are met.</p>`,
      ],
      remember: 'Stereotype = Thought. Prejudice = Feeling. Discrimination = Action.',
    },
    {
      id: 'building',
      title: 'Building intercultural competence',
      levels: [
        `<p>To get along with people from other cultures: be curious, ask questions kindly, listen a lot, and don't assume. If you make a mistake, say sorry and learn.</p>`,
        `<p><b>Intercultural competence</b> means communicating well and respectfully with people from other cultures. It takes:</p>
         <ul><li><b>Motivation</b>: wanting to learn and connect.</li>
         <li><b>Knowledge</b>: learning about other cultures and your own.</li>
         <li><b>Skills</b>: listening, asking, adapting.</li>
         <li><b>Cultural humility</b>: knowing you will never be an expert in someone else's culture, so you keep learning from them.</li></ul>`,
        `<p><b>Intercultural communication competence</b> (ICC) has three parts, mirroring general competence:</p>
         <ul><li><b>Motivation</b>: curiosity, openness, willingness to tolerate ambiguity.</li>
         <li><b>Knowledge</b>: <b>self-awareness</b> of your own cultural lens, plus culture-specific and culture-general knowledge.</li>
         <li><b>Skills</b>: mindful listening, perception checking (Unit 2), empathy, adapting your style, managing uncertainty.</li></ul>
         <p><b>Cultural humility</b> (Tervalon and Murray-Garcia, 1998) emphasizes lifelong self-reflection, recognizing power imbalances, and learning from each person rather than claiming mastery of "a culture." It is now widely taught in nursing alongside cultural competence.</p>
         <p>Practical strategies: ask open questions ("What do you call this illness? What do you think caused it?"), avoid idioms and slang with non-native speakers, use trained interpreters, check understanding with teach-back, and watch for different norms of eye contact, touch, space and directness.</p>`,
        `<p>Bennett's <b>Developmental Model of Intercultural Sensitivity</b> (DMIS) describes movement from ethnocentric stages (denial, defense, minimization) to ethnorelative stages (acceptance, adaptation, integration), measured by the Intercultural Development Inventory. Deardorff's process model of ICC (2006), based on a Delphi study of intercultural scholars, places attitudes (respect, openness, curiosity) at the base, leading to knowledge and skills, then internal outcomes (an ethnorelative frame) and external outcomes (effective, appropriate behavior).</p>`,
      ],
      remember: 'Cultural humility: ask, don\'t assume. The patient is the expert on their own culture.',
      tryIt: 'Write two open questions a nurse could ask to learn about a patient\'s beliefs without stereotyping.',
    },
  ],
  flashcards: [
    card('Ethnocentrism', 'Judging other cultures by your own and seeing yours as superior.'),
    card('Cultural relativism', 'Understanding a culture\'s practices within their own context.'),
    card('Stereotype vs prejudice vs discrimination', 'Stereotype: a generalization (thought). Prejudice: a negative attitude (feeling). Discrimination: unfair treatment (action).'),
    card('Culture shock', 'Disorientation in an unfamiliar culture: honeymoon, crisis, adjustment, adaptation.'),
    card('Intercultural competence', 'Motivation, knowledge and skills to communicate effectively and appropriately across cultures.'),
    card('Cultural humility', 'Lifelong self-reflection and learning from each person, recognizing power imbalances.'),
    card('Professional interpreter', 'Use trained interpreters, not family, for medical conversations.'),
    card('Contact hypothesis', 'Cooperative contact between groups under good conditions reduces prejudice (Allport).'),
  ],
};

const unit = {
  id: 'intercultural',
  title: 'Intercultural Connections',
  intro: 'What culture is, how cultures differ, what gets in the way of understanding, and how to build intercultural competence and humility.',
  lessons: [culture, competence],
  glossary: [
    term('Culture', 'Learned, shared beliefs, values and practices of a group.', 'culture'),
    term('Enculturation', 'Learning your own culture.', 'culture', 'en-kul-chur-AY-shun'),
    term('Acculturation', 'Adapting to a new culture.', 'culture', 'uh-kul-chur-AY-shun'),
    term('Collectivism', 'Cultural emphasis on group goals and harmony.', 'culture'),
    term('Power distance', 'Acceptance of unequal power.', 'culture'),
    term('High-context', 'Communication style relying on implicit, contextual cues.', 'culture'),
    term('Ethnocentrism', 'Seeing your own culture as superior.', 'competence', 'eth-noh-SEN-triz-um'),
    term('Cultural relativism', 'Understanding a culture on its own terms.', 'competence'),
    term('Prejudice', 'A negative attitude toward a group.', 'competence', 'PREJ-uh-dis'),
    term('Discrimination', 'Unfair treatment based on group membership.', 'competence'),
    term('Cultural humility', 'Ongoing self-reflection and learning from others about their culture.', 'competence'),
  ],
  questions: [
    q('u1', 'culture', 1, 'Where do we learn our culture?', ['From family and the people around us', 'We are born knowing it', 'Only from school'], 0, 'Culture is learned.'),
    q('u2', 'culture', 1, 'Food, holidays and clothing are parts of culture that are:', ['Easy to see', 'Hidden', 'Not culture at all'], 0, 'They are the top of the iceberg.'),
    q('u3', 'culture', 2, 'Which is TRUE about culture?', ['It is learned and shared', 'It is genetic', 'It never changes', 'Only countries have culture'], 0, 'Culture is learned, shared and changes over time.'),
    q('u4', 'culture', 2, 'In the iceberg model, values about time and authority are:', ['Below the surface', 'Above the surface', 'Not part of culture', 'The same in every culture'], 0, 'Most of culture is hidden.'),
    q('u5', 'culture', 2, 'A culture that emphasizes family and group goals over personal goals is:', ['Collectivistic', 'Individualistic', 'Low-context', 'Low power distance'], 0, 'Collectivism: "we" before "I."'),
    q('u6', 'culture', 2, 'Employees call the CEO by her first name and question her openly. This suggests:', ['Low power distance', 'High power distance', 'High uncertainty avoidance', 'Collectivism'], 0, 'Low power distance expects equality.'),
    q('u7', 'culture', 2, 'A culture that prefers clear rules and feels uneasy with ambiguity is high in:', ['Uncertainty avoidance', 'Indulgence', 'Individualism', 'Femininity'], 0, 'High uncertainty avoidance values predictability.'),
    q('u8', 'culture', 2, 'Who identified dimensions such as individualism and power distance from studies of employees in many countries?', ['Geert Hofstede', 'Irving Janis', 'Bruce Tuckman', 'Mark Knapp'], 0, 'Hofstede\'s cultural dimensions.'),
    q('u9', 'culture', 3, 'In a high-context culture, much of the meaning is found in:', ['The relationship, setting and nonverbal cues', 'The exact words used', 'Written contracts only', 'Volume of speech'], 0, 'High-context messages are implicit.'),
    q('u10', 'culture', 3, 'A patient answers "I will try" when asked to quit smoking, meaning a polite "no." This fits:', ['High-context, indirect communication', 'Low-context communication', 'Low power distance', 'Individualism'], 0, 'Indirect refusals preserve harmony.'),
    q('u11', 'culture', 3, 'Adapting to a new culture after moving there is called:', ['Acculturation', 'Enculturation', 'Ethnocentrism', 'Circumscribing'], 0, 'Enculturation is learning your first culture.'),
    q('u12', 'culture', 3, 'In a high power distance culture, a patient may:', ['Avoid questioning the doctor out of respect', 'Call the doctor by first name', 'Argue openly with every recommendation', 'Expect equal status with providers'], 0, 'Hierarchy is accepted and deferred to.'),
    q('u13', 'culture', 3, 'Select all of Hofstede\'s dimensions.', ['Individualism vs collectivism', 'Power distance', 'Uncertainty avoidance', 'Breadth vs depth'], [0, 1, 2], 'Breadth and depth come from social penetration theory.'),
    q('u14', 'culture', 3, 'Why should a nurse avoid predicting a patient\'s beliefs from their nationality alone?', ['Individuals vary within any culture, so assuming is stereotyping', 'Culture never affects health', 'Nationality is always irrelevant', 'Hofstede\'s scores apply to every individual'], 0, 'Group tendencies do not determine any one person.'),
    q('u15', 'culture', 3, 'The U.S. is typically described as:', ['Individualistic and low-context', 'Collectivistic and high-context', 'High power distance and high-context', 'Collectivistic and low-context'], 0, 'Direct, explicit, "I"-focused.'),
    q('u16', 'culture', 4, 'A major criticism of Hofstede\'s research is that it:', ['Treats nations as uniform and drew on one company\'s employees', 'Studied too many companies', 'Ignored power distance', 'Only studied children'], 0, 'IBM data and national averages can lead to stereotyping individuals.'),
    q('i1', 'competence', 1, 'Thinking your way of doing things is the only right way makes it:', ['Harder to get along with others', 'Easier to make friends', 'More fun to travel'], 0, 'That is ethnocentrism.'),
    q('i2', 'competence', 1, 'When you meet someone from a different culture, a good first step is to:', ['Be curious and ask kindly', 'Assume you know them', 'Avoid them'], 0, 'Curiosity and kind questions build understanding.'),
    q('i3', 'competence', 2, 'Believing your culture is better than others is:', ['Ethnocentrism', 'Cultural relativism', 'Acculturation', 'Cultural humility'], 0, 'Ethno = people/culture; centrism = at the center.'),
    q('i4', 'competence', 2, 'A negative attitude toward a group of people is:', ['Prejudice', 'Discrimination', 'Stereotyping', 'Acculturation'], 0, 'Prejudice is a feeling or attitude.'),
    q('i5', 'competence', 2, 'Refusing to hire someone because of their religion is:', ['Discrimination', 'Prejudice only', 'A stereotype only', 'Cultural relativism'], 0, 'Discrimination is an action.'),
    q('i6', 'competence', 2, 'The excited first stage of culture shock is the:', ['Honeymoon stage', 'Crisis stage', 'Adjustment stage', 'Adaptation stage'], 0, 'Everything is new and exciting at first.'),
    q('i7', 'competence', 2, 'For a medical conversation with a patient who speaks limited English, the best choice is:', ['A trained medical interpreter', 'The patient\'s 10-year-old child', 'Speaking louder in English', 'A translation app with no review'], 0, 'Trained interpreters protect accuracy and privacy.'),
    q('i8', 'competence', 2, 'Understanding another culture\'s practice within its own context is:', ['Cultural relativism', 'Ethnocentrism', 'Prejudice', 'Groupthink'], 0, 'Relativism suspends judgment to understand.'),
    q('i9', 'competence', 3, 'Which correctly matches the terms?', ['Stereotype = thought, prejudice = feeling, discrimination = action', 'Stereotype = action, prejudice = thought, discrimination = feeling', 'All three mean the same', 'Stereotype = feeling, prejudice = action, discrimination = thought'], 0, 'Think, feel, act.'),
    q('i10', 'competence', 3, 'Cultural humility differs from "cultural competence" in that it emphasizes:', ['Ongoing self-reflection and learning from each person', 'Mastering every culture\'s facts', 'Treating everyone the same', 'Avoiding cultural topics'], 0, 'You never become an expert in someone else\'s culture.'),
    q('i11', 'competence', 3, 'Which question best reflects cultural humility?', ['"What do you think caused your illness?"', '"People from your country believe in herbs, right?"', '"Why don\'t you just do it the American way?"', '"Your culture is so interesting, do you eat spicy food?"'], 0, 'Open questions let the patient explain their own beliefs.'),
    q('i12', 'competence', 3, 'A student studying abroad feels frustrated and homesick after the first month. Which stage of culture shock?', ['Crisis (frustration)', 'Honeymoon', 'Adaptation', 'Reverse culture shock'], 0, 'Crisis follows the honeymoon.'),
    q('i13', 'competence', 3, 'Select all parts of intercultural communication competence.', ['Motivation', 'Knowledge', 'Skills', 'Ethnocentrism'], [0, 1, 2], 'Ethnocentrism is a barrier.'),
    q('i14', 'competence', 3, 'Why avoid idioms like "hit the ground running" with non-native speakers?', ['Idioms do not translate literally and create semantic noise', 'Idioms are rude', 'Idioms are always low-context', 'It is required by law'], 0, 'Figurative language confuses literal interpretation.'),
    q('i15', 'competence', 3, 'Feeling out of place in your own culture after returning from a long trip abroad is:', ['Reverse culture shock', 'Ethnocentrism', 'Enculturation', 'Honeymoon stage'], 0, 'Home can feel strange after adapting elsewhere.'),
    q('i16', 'competence', 4, 'In Bennett\'s DMIS, which stage is ethnorelative?', ['Adaptation', 'Denial', 'Defense', 'Minimization'], 0, 'Denial, defense and minimization are ethnocentric stages.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
