// Unit 2, lesson 3: emotions and communication.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'emotions',
  title: 'Emotions and communication',
  summary: 'Emotions shape how we send and read messages. Emotional intelligence and clear emotion talk make us better communicators.',
  objectives: [
    'Define emotional intelligence and its main parts.',
    'Explain display rules, emotional contagion and emotion labor.',
    'Express feelings clearly with specific emotion words and I-statements.',
  ],
  sections: [
    {
      id: 'eq',
      title: 'Emotional intelligence and where feelings come from',
      levels: [
        `<p>Feelings like happy, mad, scared and sad change how we talk. When you are mad, your voice gets loud. When you are happy, you smile.</p>
         <p>Being "feelings smart" means you notice your feelings, you notice other people's feelings, and you stay calm enough to choose what to say.</p>`,
        `<p><b>Emotions</b> are feelings that include changes in your body (heart racing), your thoughts (how you judge a situation) and your behavior (what you do).</p>
         <p><b>Emotional intelligence</b> (EI or EQ) is the ability to understand and manage your own emotions and to read and respond to other people's. It includes:</p>
         <ul><li><b>Self-awareness</b>: noticing what you feel.</li>
         <li><b>Self-regulation</b>: managing those feelings so they do not run the show.</li>
         <li><b>Empathy</b>: sensing what others feel.</li>
         <li><b>Social skill</b>: using all of that to get along and work together.</li></ul>`,
        `<p><b>Emotional intelligence</b> (popularized by Daniel Goleman, building on Salovey and Mayer) is the ability to perceive, understand, use and manage emotions in yourself and others. Goleman's commonly taught components: <b>self-awareness, self-regulation, motivation, empathy and social skills</b>.</p>
         <p>Why emotions matter for communication:</p>
         <ul><li>Emotions have <b>physical</b>, <b>cognitive</b> and <b>behavioral</b> parts. Your <b>interpretation</b> of an event, not the event alone, drives much of the feeling.</li>
         <li><b>Primary</b> emotions (joy, sadness, fear, anger, surprise, disgust) blend into more complex ones, like jealousy or pride.</li>
         <li><b>Emotional contagion</b>: feelings spread from person to person, often through facial mimicry. A calm nurse can calm a scared patient; a panicked one spreads panic.</li></ul>`,
        `<p>The <b>cognitive appraisal</b> view (Lazarus) holds that emotions follow how we evaluate events against our goals. That is the basis of reappraisal, the regulation strategy with the strongest evidence; suppression tends to raise physiological arousal and hurt conversations because partners sense the mismatch.</p>
         <p>Critics note that "EQ" measures vary widely: ability tests (MSCEIT) and self-report trait scales measure different things and correlate weakly. Treat EI as a useful set of skills more than a single fixed trait.</p>`,
      ],
      remember: 'Notice, Name, Navigate: notice the feeling, name it, then choose your response.',
    },
    {
      id: 'expressing',
      title: 'Expressing emotions: display rules and clear emotion talk',
      levels: [
        `<p>We learn when it is OK to show feelings. You might cry at home but try not to cry at school.</p>
         <p>It helps to say exactly how you feel. "I feel left out" is clearer than "Whatever."</p>`,
        `<p><b>Display rules</b> are the unwritten rules of a culture or setting about which emotions to show, when and how much. Many workplaces expect calm and friendliness even when you feel stressed.</p>
         <p>To express feelings well:</p>
         <ul><li>Use <b>specific emotion words</b> ("frustrated," "disappointed") instead of vague ones ("bad").</li>
         <li>Use <b>I-statements</b>: "I feel worried when you drive fast" instead of "You are reckless."</li>
         <li>Pick the right <b>time and place</b>.</li></ul>`,
        `<ul><li><b>Display rules</b> vary by culture, gender norms and setting. Some cultures value restraint; others value open expression.</li>
         <li><b>Emotion labor</b> (Hochschild): managing your feelings to meet job expectations, like a flight attendant's smile or a nurse's calm. Long-term emotion labor can lead to burnout.</li>
         <li><b>Facilitative vs debilitative emotions</b>: some feelings help you act (mild nervousness before a test), others get in the way (panic, rage).</li>
         <li><b>Fallacies</b> that fuel debilitative emotions (from rational-emotive thinking): perfection ("I must never make a mistake"), approval ("everyone must like me"), overgeneralization ("I always mess up"), and catastrophic expectations ("this will be a disaster").</li></ul>
         <p><b>Clear emotion talk</b>: recognize the feeling, own it ("I feel..."), separate feeling from thinking ("I feel that you are wrong" is a thought, not a feeling), and match intensity (annoyed vs furious).</p>`,
        `<p>Hochschild separated <b>surface acting</b> (faking the display) from <b>deep acting</b> (working to actually feel the expected emotion). Surface acting is more strongly tied to exhaustion, which matters in health care where compassion fatigue is common.</p>
         <p>Ellis's rational-emotive behavior therapy frames the "fallacies" as irrational beliefs; disputing them is a form of cognitive reappraisal. In communication research, emotional expression is also strategic: people manage displays to protect face (theirs and others').</p>`,
      ],
      remember: '"I feel that..." usually starts a thought, not a feeling. Try "I feel + one emotion word."',
      tryIt: 'Rewrite "You never listen to me!" as an I-statement with a specific emotion word.',
    },
  ],
  flashcards: [
    card('Emotional intelligence', 'The ability to perceive, understand and manage emotions in yourself and others.'),
    card('Goleman\'s EI components', 'Self-awareness, self-regulation, motivation, empathy, social skills.'),
    card('Display rules', 'Cultural or setting-based rules about which emotions to show, when and how much.'),
    card('Emotional contagion', 'Emotions spreading from one person to another, often through mimicry.'),
    card('Emotion labor', 'Managing your feelings to meet job expectations (Hochschild).'),
    card('Facilitative vs debilitative emotions', 'Facilitative help you function; debilitative get in the way.'),
    card('Fallacy of approval', 'The irrational belief that you must win everyone\'s approval.'),
    card('Fallacy of catastrophic expectations', 'Assuming the worst possible outcome will happen.'),
    card('I-statement for feelings', '"I feel [emotion] when [behavior] because [effect]." Owns the feeling without blaming.'),
  ],
};

export const glossary = [
  term('Emotional intelligence', 'Ability to understand and manage emotions in yourself and others.', 'emotions'),
  term('Display rules', 'Norms about which emotions to show in a culture or setting.', 'emotions'),
  term('Emotional contagion', 'The spread of emotions from person to person.', 'emotions'),
  term('Emotion labor', 'Managing feelings to meet the emotional demands of a job.', 'emotions'),
];

export const questions = [
  q('e1', 'emotions', 1, 'Which is a clear way to share a feeling?', ['"I feel left out."', '"Whatever."', 'Slamming a door'], 0, 'Naming the feeling helps others understand you.'),
  q('e2', 'emotions', 2, 'Noticing that you are getting angry before you speak shows which part of emotional intelligence?', ['Self-awareness', 'Social loafing', 'Emotional contagion', 'Display rules'], 0, 'Self-awareness is recognizing your own feelings.'),
  q('e3', 'emotions', 2, 'A calm nurse helps a nervous patient relax. This shows:', ['Emotional contagion', 'Semantic noise', 'Groupthink', 'Catastrophizing'], 0, 'Emotions spread between people; calm can be contagious too.'),
  q('e4', 'emotions', 2, 'Unwritten rules about when to show emotions are called:', ['Display rules', 'Norms of reciprocity', 'Channels', 'Dialectics'], 0, 'Display rules guide emotional expression in a culture or setting.'),
  q('e5', 'emotions', 2, 'Which is the best I-statement?', ['"I feel worried when you text while driving."', '"You are so careless."', '"I feel that you are wrong."', '"Everyone thinks you are rude."'], 0, 'It names a feeling and a specific behavior without blaming.'),
  q('e6', 'emotions', 2, 'Smiling and staying pleasant with a rude customer because your job expects it is:', ['Emotion labor', 'Emotional contagion', 'Self-disclosure', 'Perception checking'], 0, 'Emotion labor is managing feelings to meet job demands.'),
  q('e7', 'emotions', 3, '"I feel that this policy is unfair" is really:', ['A thought, not a feeling', 'A perfect emotion statement', 'A nonverbal cue', 'An example of display rules'], 0, '"I feel that" usually introduces an opinion. A feeling would be "I feel frustrated."'),
  q('e8', 'emotions', 3, '"If I mess up this speech, my whole life is ruined." This is the fallacy of:', ['Catastrophic expectations', 'Approval', 'Helplessness', 'Overgeneralization'], 0, 'Expecting the worst possible outcome is catastrophic thinking.'),
  q('e9', 'emotions', 3, 'A little nervousness that makes you practice harder is a:', ['Facilitative emotion', 'Debilitative emotion', 'Display rule', 'Fallacy'], 0, 'Facilitative emotions help you function.'),
  q('e10', 'emotions', 3, 'Select all components of emotional intelligence (Goleman).', ['Self-awareness', 'Self-regulation', 'Empathy', 'Social skills', 'Perfect grammar'], [0, 1, 2, 3], 'Grammar is not an EI component; motivation is the fifth one.'),
  q('e11', 'emotions', 3, '"Everybody in class has to like my presentation or I failed." Which fallacy?', ['Approval', 'Causation', 'Catastrophic expectations', 'Perfection only'], 0, 'Needing everyone\'s approval is the fallacy of approval.'),
  q('e12', 'emotions', 3, 'Long-term emotion labor without support is most linked to:', ['Burnout', 'Better grades', 'Higher media richness', 'Groupthink'], 0, 'Constantly managing feelings for work can wear people down.'),
  q('e13', 'emotions', 4, 'Hochschild\'s "surface acting" means:', ['Displaying an emotion you do not actually feel', 'Changing your real feelings to match the job', 'Hiding all emotions completely', 'Acting in a theater'], 0, 'Surface acting fakes the display; deep acting works to feel the emotion.'),
  q('e14', 'emotions', 4, 'Which emotion regulation strategy has the strongest support for healthy conversations?', ['Cognitive reappraisal', 'Suppression', 'Venting at full volume', 'Avoidance'], 0, 'Reappraisal changes the interpretation; suppression tends to raise arousal.'),
];
