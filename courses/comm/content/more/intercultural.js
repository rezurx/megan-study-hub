// Unit 9, lesson 3: adapting across cultures (accommodation, culture shock, intercultural relationships).
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'adapting',
  title: 'Adapting across cultures',
  summary: 'We adjust our communication to others, go through stages when entering a new culture, and build relationships across differences.',
  objectives: [
    'Explain communication accommodation theory: convergence, divergence and over-accommodation.',
    'Describe the stages of culture shock and acculturation strategies.',
    'Identify benefits and challenges of intercultural relationships, including in health care.',
  ],
  sections: [
    {
      id: 'accommodation',
      title: 'Communication accommodation and culture shock',
      levels: [
        `<p>When you talk to a little kid, you use simple words. When you talk to your grandma, you might speak more slowly. Changing how you talk to fit the other person is normal.</p>
         <p>Moving to a new place can feel exciting at first, then hard, then OK again.</p>`,
        `<p><b>Communication accommodation theory</b> says we change how we talk to fit the people we are talking to.</p>
         <ul><li><b>Convergence</b>: becoming more like the other person (matching their speed or word choice) to build connection.</li>
         <li><b>Divergence</b>: making your speech more different to show you are not part of their group.</li></ul>
         <p><b>Culture shock</b> is the stress and confusion people feel when they move into a new culture. It often follows a pattern: excitement (honeymoon), frustration, adjustment, and finally feeling at home.</p>`,
        `<p><b>Communication accommodation theory</b> (Howard Giles):</p>
         <ul><li><b>Convergence</b>: adapting toward the other person's speech rate, accent, vocabulary or nonverbal style. Usually increases liking and perceived similarity.</li>
         <li><b>Divergence</b>: emphasizing differences, often to assert group identity.</li>
         <li><b>Over-accommodation</b>: adjusting too much, often based on stereotypes, like talking slowly and loudly to an older adult or a non-native speaker. It feels patronizing.</li></ul>
         <p><b>Culture shock</b> (the U-curve model, Oberg and Lysgaard): <b>honeymoon</b> (excitement), <b>crisis</b> or frustration (homesickness, confusion), <b>adjustment</b> (learning the rules), and <b>adaptation</b> or mastery. Returning home can bring <b>reverse culture shock</b> (the W-curve).</p>
         <p><b>Acculturation strategies</b> (Berry): <b>assimilation</b> (adopt the new culture, drop the old), <b>separation</b> (keep the old, avoid the new), <b>integration</b> (keep both), and <b>marginalization</b> (lose connection to both). Integration is generally linked to the best well-being.</p>`,
        `<p>CAT research shows convergence is evaluated relative to intent: perceived upward convergence (toward a higher-status variety) can read as ingratiating, and non-accommodation from a powerful party signals social distance. Elderspeak studies in long-term care link over-accommodation to resistance to care among residents with dementia.</p>
         <p>Longitudinal data do not consistently support a neat U-curve; adjustment trajectories vary widely, and many sojourners report the hardest period at arrival. Treat the stages as a helpful map, not a schedule.</p>`,
      ],
      remember: 'Converge to Connect, Diverge to Distance.',
    },
    {
      id: 'relationships-care',
      title: 'Intercultural relationships and culturally responsive care',
      levels: [
        `<p>Having friends from different cultures teaches you new foods, words and ways of seeing the world. It takes patience and lots of questions.</p>`,
        `<p><b>Intercultural relationships</b> are friendships, romances or work ties between people from different cultures. Benefits include learning about other ways of life and breaking down stereotypes. Challenges include different expectations and misunderstandings.</p>
         <p>In health care, <b>culturally responsive care</b> means respecting patients' beliefs and needs, using professional interpreters, and asking instead of assuming.</p>`,
        `<p><b>Intercultural relationships</b>:</p>
         <ul><li><b>Benefits</b>: broader worldview, reduced stereotypes (the <b>contact hypothesis</b>: positive contact between groups reduces prejudice, especially with equal status and shared goals), and new skills.</li>
         <li><b>Challenges</b>: different communication styles (high vs low context), family disapproval, language barriers, and stereotypes from others.</li>
         <li><b>Turning points</b> such as meeting families or holidays often surface cultural differences that need open talk.</li></ul>
         <p><b>Culturally responsive health communication</b>:</p>
         <ul><li>Use <b>trained medical interpreters</b>, not family members, especially children, for clinical information.</li>
         <li>Ask about beliefs and preferences (for example, the LEARN model: <b>L</b>isten, <b>E</b>xplain, <b>A</b>cknowledge, <b>R</b>ecommend, <b>N</b>egotiate).</li>
         <li>Practice <b>cultural humility</b>: ongoing self-reflection and learning from each patient, rather than assuming you have "mastered" a culture.</li></ul>`,
        `<p>Allport's contact hypothesis is well supported: Pettigrew and Tropp's meta-analysis of over 500 studies found intergroup contact reliably reduces prejudice, with friendship being especially powerful. Effects generalize to the out-group as a whole, not only the individuals met.</p>
         <p>Cultural humility (Tervalon and Murray-Garcia) was proposed as a corrective to "cultural competence" checklists that risk stereotyping. Research on ad hoc interpreters shows higher rates of clinically significant errors than with trained interpreters.</p>`,
      ],
      remember: 'LEARN with patients: Listen, Explain, Acknowledge, Recommend, Negotiate.',
      tryIt: 'Write two open questions you could ask a patient to learn about their health beliefs without assuming.',
    },
  ],
  flashcards: [
    card('Communication accommodation theory', 'We adjust our communication toward (convergence) or away from (divergence) others (Giles).'),
    card('Convergence', 'Adapting your speech toward the other person to build connection.'),
    card('Divergence', 'Emphasizing speech differences to show group distinctness.'),
    card('Over-accommodation', 'Adjusting too much, often based on stereotypes; feels patronizing.'),
    card('Culture shock stages (U-curve)', 'Honeymoon, crisis, adjustment, adaptation.'),
    card('Reverse culture shock', 'Stress of readjusting to your home culture after living abroad.'),
    card('Berry\'s acculturation strategies', 'Assimilation, separation, integration, marginalization; integration is healthiest.'),
    card('Contact hypothesis', 'Positive contact between groups reduces prejudice, especially with equal status and shared goals.'),
    card('Cultural humility', 'Ongoing self-reflection and learning from others rather than claiming mastery of a culture.'),
  ],
};

export const glossary = [
  term('Convergence', 'Adjusting communication to become more like the other person.', 'adapting'),
  term('Culture shock', 'Stress and disorientation when entering a new culture.', 'adapting'),
  term('Integration', 'Keeping your original culture while also adopting the new one.', 'adapting'),
  term('Cultural humility', 'A lifelong, reflective approach to learning about others\' cultures.', 'adapting'),
];

export const questions = [
  q('ad1', 'adapting', 1, 'How might moving to a new country feel at first?', ['Exciting, then sometimes hard', 'Always easy', 'Always scary forever'], 0, 'Culture shock often starts with a honeymoon phase.'),
  q('ad2', 'adapting', 2, 'You start speaking a little slower to match a calm, slow-talking patient. This is:', ['Convergence', 'Divergence', 'Ethnocentrism', 'Culture shock'], 0, 'Convergence means adapting toward the other person.'),
  q('ad3', 'adapting', 2, 'Talking very loudly and slowly to an older adult who hears fine is:', ['Over-accommodation', 'Convergence done well', 'Divergence', 'Active listening'], 0, 'Over-accommodation based on stereotypes feels patronizing.'),
  q('ad4', 'adapting', 2, 'The excited first stage of culture shock is the:', ['Honeymoon stage', 'Crisis stage', 'Adjustment stage', 'Adaptation stage'], 0, 'Everything feels new and exciting at first.'),
  q('ad5', 'adapting', 2, 'Feeling out of place after returning home from a semester abroad is:', ['Reverse culture shock', 'Ethnocentrism', 'Convergence', 'Assimilation'], 0, 'Readjusting to home can be stressful too.'),
  q('ad6', 'adapting', 2, 'Keeping your home culture while also adopting the new one is which acculturation strategy?', ['Integration', 'Assimilation', 'Separation', 'Marginalization'], 0, 'Integration keeps both.'),
  q('ad7', 'adapting', 3, 'A teen exaggerates their regional accent around out-of-town visitors to show pride. This is:', ['Divergence', 'Convergence', 'Over-accommodation', 'Integration'], 0, 'Divergence emphasizes group differences.'),
  q('ad8', 'adapting', 3, 'Why should a nurse use a trained interpreter instead of a patient\'s child?', ['Trained interpreters make fewer errors and protect privacy', 'Children are always rude', 'It is faster to use the child', 'Interpreters are cheaper'], 0, 'Ad hoc interpreters make more clinically significant errors.'),
  q('ad9', 'adapting', 3, 'The contact hypothesis says prejudice decreases most when groups have:', ['Equal status and shared goals', 'Competition', 'No contact', 'Strict separation'], 0, 'Allport identified these conditions.'),
  q('ad10', 'adapting', 3, 'Select all stages of the U-curve of culture shock.', ['Honeymoon', 'Crisis', 'Adjustment', 'Adaptation', 'Forming'], [0, 1, 2, 3], 'Forming is a group development stage.'),
  q('ad11', 'adapting', 3, 'Which best describes cultural humility?', ['Ongoing reflection and learning from each person', 'Memorizing facts about every culture', 'Treating everyone exactly the same', 'Avoiding talk about culture'], 0, 'Humility is a lifelong stance, not a checklist.'),
  q('ad12', 'adapting', 3, 'Which acculturation strategy is generally linked to the best well-being?', ['Integration', 'Marginalization', 'Separation', 'Assimilation'], 0, 'Keeping ties to both cultures supports well-being.'),
  q('ad13', 'adapting', 4, 'Pettigrew and Tropp\'s meta-analysis found intergroup contact:', ['Reliably reduces prejudice, and effects generalize to the whole out-group', 'Increases prejudice', 'Has no measurable effect', 'Works only for children'], 0, 'Over 500 studies support the contact hypothesis.'),
];
