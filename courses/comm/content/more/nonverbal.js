// Unit 5, lesson 3: culture, deception and improving nonverbal skills.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'nv-skills',
  title: 'Culture, deception and nonverbal skill',
  summary: 'Nonverbal meanings change across cultures, lie detection is harder than people think, and nonverbal skill can be practiced.',
  objectives: [
    'Give examples of how nonverbal meanings differ across cultures.',
    'Explain what research says about detecting deception from nonverbal cues.',
    'Use strategies to send and read nonverbal messages more accurately.',
  ],
  sections: [
    {
      id: 'nv-culture',
      title: 'Nonverbal communication across cultures',
      levels: [
        `<p>A thumbs up means "good job" in the U.S. In some other countries it is rude! The same body signal can mean different things in different places.</p>`,
        `<p>Many nonverbal signals are learned from our culture:</p>
         <ul><li><b>Gestures</b>: the "OK" sign or thumbs up can be offensive in some countries.</li>
         <li><b>Eye contact</b>: in the U.S., eye contact shows honesty; in some cultures, looking down shows respect to elders.</li>
         <li><b>Personal space</b>: some cultures stand closer when talking than others.</li>
         <li><b>Touch</b>: how much touching is normal varies a lot.</li></ul>
         <p>Some facial expressions, like smiling when happy, are recognized almost everywhere.</p>`,
        `<ul><li><b>Universal vs learned</b>: Ekman's research found basic facial expressions (happiness, sadness, fear, anger, surprise, disgust) are widely recognized across cultures, but <b>display rules</b> control when people show them.</li>
         <li><b>Emblems</b> (gestures with direct verbal translations, like a wave) are the most culture-specific nonverbal cues.</li>
         <li><b>Contact vs noncontact cultures</b>: contact cultures (many Latin American, Southern European and Middle Eastern cultures) use closer distances and more touch; noncontact cultures (many Northern European and East Asian cultures, and much of the U.S.) use more space and less touch.</li>
         <li><b>Chronemics</b> also varies: <b>monochronic</b> cultures treat time as linear and value punctuality; <b>polychronic</b> cultures handle several things at once and value relationships over schedules.</li>
         <li>In health care, touch, eye contact and modesty norms matter. Asking permission before touching and explaining what you are doing respects differences.</li></ul>`,
        `<p>Ekman and Friesen's neurocultural theory pairs universal facial affect programs with culture-specific display rules; Matsumoto's work shows people recognize expressions most accurately within their own culture (an in-group advantage). Barrett's constructed emotion theory challenges strong universality, arguing that categorization of expressions is shaped by language and context.</p>
         <p>Hall's proxemics and Hall's monochronic and polychronic time come from the same anthropologist and remain the standard framework, though cultures are not uniform and generational and urban differences are large.</p>`,
      ],
      remember: 'Faces are mostly universal; gestures are mostly local.',
    },
    {
      id: 'deception-skill',
      title: 'Deception cues and building nonverbal skill',
      levels: [
        `<p>Lots of people think liars always look away. That is not true! Some honest people look away when they are nervous, and some liars stare right at you.</p>`,
        `<p>Research shows most people are only a little better than a coin flip at spotting lies. There is no single "lie signal" like looking away or fidgeting.</p>
         <p>To read nonverbal cues better:</p>
         <ul><li>Look at <b>clusters</b> of cues, not just one.</li>
         <li>Know the person's <b>baseline</b> (how they usually act).</li>
         <li>Consider the <b>context</b>: crossed arms might mean the room is cold.</li>
         <li>Check your guess by asking, which is called <b>perception checking</b>.</li></ul>`,
        `<p><b>Deception research</b> (Bond and DePaulo's meta-analysis) found average lie-detection accuracy around 54 percent, barely above chance. Common beliefs (liars avoid eye contact, fidget) are weak or wrong. Better predictors come from the <b>content</b> of what people say (fewer details, inconsistencies) than from body language.</p>
         <p><b>Leakage</b> is when true feelings slip out nonverbally despite efforts to hide them, but it is unreliable as a lie test.</p>
         <p><b>Improving nonverbal competence</b>:</p>
         <ul><li><b>Sending</b>: make your verbal and nonverbal messages <b>congruent</b> (matching). An "I'm fine" with a tense face and flat voice sends a mixed message, and people tend to believe the nonverbal part.</li>
         <li><b>Receiving</b>: read clusters, compare with baseline, consider context and culture, and verify with perception checks.</li>
         <li><b>Monitor yourself</b>: record a practice speech to spot distracting habits.</li></ul>`,
        `<p>Levine's truth-default theory explains low accuracy: people presume honesty unless a trigger arises, which is usually adaptive. Most lies are detected later through third-party information or physical evidence, not in-the-moment demeanor. Microexpression training programs (for example, SPOT at airports) have weak evidence of effectiveness.</p>
         <p>Interpersonal deception theory (Buller and Burgoon) treats deception as interactive: deceivers adjust to suspicion, and receivers' suspicion leaks back, so both sides shape the outcome.</p>`,
      ],
      remember: 'One cue is a clue, a cluster is evidence, and a question is proof.',
      tryIt: 'Watch a short video with the sound off for one minute. Write what you think each person feels, then replay with sound to check.',
    },
  ],
  flashcards: [
    card('Emblems', 'Gestures with a direct verbal translation (wave, thumbs up); the most culture-specific cues.'),
    card('Contact vs noncontact cultures', 'Contact: closer distances and more touch. Noncontact: more space, less touch.'),
    card('Monochronic vs polychronic time', 'Monochronic: one thing at a time, punctuality. Polychronic: many things at once, relationships first.'),
    card('Universal facial expressions', 'Happiness, sadness, fear, anger, surprise, disgust: widely recognized (Ekman).'),
    card('Lie detection accuracy', 'About 54 percent on average, barely above chance (Bond and DePaulo).'),
    card('Leakage', 'True feelings slipping out nonverbally despite attempts to hide them.'),
    card('Baseline', 'How a person usually behaves; needed to interpret changes.'),
    card('Congruent messages', 'Verbal and nonverbal messages that match.'),
    card('Mixed message', 'Words and nonverbal cues that conflict; people usually trust the nonverbal part.'),
  ],
};

export const glossary = [
  term('Emblem', 'A gesture that stands for a specific word or phrase.', 'nv-skills'),
  term('Contact culture', 'A culture that uses close distances and frequent touch.', 'nv-skills'),
  term('Polychronic time', 'Treating time as flexible and handling many tasks at once.', 'nv-skills'),
  term('Leakage', 'Unintended nonverbal signs of hidden feelings.', 'nv-skills'),
];

export const questions = [
  q('ns1', 'nv-skills', 1, 'Does a thumbs up mean "good job" everywhere in the world?', ['No, in some places it is rude', 'Yes, everywhere', 'Only in schools'], 0, 'Gesture meanings vary by culture.'),
  q('ns2', 'nv-skills', 2, 'Which nonverbal cue is most likely to change meaning from culture to culture?', ['Emblems like the "OK" sign', 'A smile of happiness', 'A look of fear', 'A look of surprise'], 0, 'Emblems are learned; basic facial expressions are widely shared.'),
  q('ns3', 'nv-skills', 2, 'On average, how accurate are people at detecting lies?', ['About 54 percent, barely better than chance', 'About 90 percent', 'About 10 percent', 'Perfect if they watch the eyes'], 0, 'Meta-analysis shows accuracy near chance.'),
  q('ns4', 'nv-skills', 2, 'Your friend says "I\'m fine" while frowning and using a flat voice. This is:', ['A mixed message', 'A congruent message', 'An emblem', 'Jargon'], 0, 'Words and nonverbals conflict.'),
  q('ns5', 'nv-skills', 2, 'A culture where people stand close and touch often during conversation is a:', ['Contact culture', 'Noncontact culture', 'Low-context culture only', 'Monochronic culture'], 0, 'Contact cultures use more touch and closer distances.'),
  q('ns6', 'nv-skills', 2, 'Treating appointments as strict and doing one thing at a time reflects:', ['Monochronic time', 'Polychronic time', 'Haptics', 'Leakage'], 0, 'Monochronic cultures value schedules and punctuality.'),
  q('ns7', 'nv-skills', 3, 'Why should you know someone\'s baseline before reading their nonverbal cues?', ['You can only judge a change if you know how they normally act', 'Baselines prove lying', 'It replaces listening', 'It is required by law'], 0, 'Changes from baseline are more meaningful than single cues.'),
  q('ns8', 'nv-skills', 3, 'Which is the better clue to deception according to research?', ['Inconsistencies and few details in what is said', 'Looking away', 'Fidgeting', 'Crossing arms'], 0, 'Speech content beats body language as a cue.'),
  q('ns9', 'nv-skills', 3, 'When verbal and nonverbal messages conflict, people usually believe:', ['The nonverbal message', 'The verbal message', 'Whichever is louder', 'Neither'], 0, 'Nonverbal cues feel harder to fake.'),
  q('ns10', 'nv-skills', 3, 'Select all good habits for reading nonverbal cues accurately.', ['Look for clusters of cues', 'Compare with the person\'s baseline', 'Consider context and culture', 'Trust a single cue completely'], [0, 1, 2], 'Single cues are unreliable.'),
  q('ns11', 'nv-skills', 3, 'A patient from a culture that values modesty seems uncomfortable during an exam. What is the best response?', ['Explain each step and ask permission before touching', 'Ignore it and move quickly', 'Make extended eye contact to reassure them', 'Joke to lighten the mood'], 0, 'Asking permission respects cultural norms about touch.'),
  q('ns12', 'nv-skills', 3, 'Ekman found that basic facial expressions are widely recognized, but what controls when people show them?', ['Display rules', 'Emblems', 'Jargon', 'Chronemics'], 0, 'Culture shapes display rules.'),
  q('ns13', 'nv-skills', 4, 'Levine\'s truth-default theory explains low lie-detection accuracy by saying people:', ['Presume others are honest unless something triggers suspicion', 'Are trained to spot microexpressions', 'Always assume others lie', 'Focus only on vocal pitch'], 0, 'The truth default is usually adaptive.'),
];
