// Unit 6, lesson 3: critical listening and listening in context.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'listening-context',
  title: 'Critical listening and listening in context',
  summary: 'Good listeners evaluate what they hear, adapt to technology and culture, and know their own listening style.',
  objectives: [
    'Evaluate messages by checking evidence, reasoning and source credibility.',
    'Describe the four listening styles and when each helps.',
    'Explain how technology, multitasking and culture affect listening.',
  ],
  sections: [
    {
      id: 'critical',
      title: 'Critical listening: evaluating what you hear',
      levels: [
        `<p>Not everything people say is true. A smart listener asks, "How do you know that?" before believing something.</p>`,
        `<p><b>Critical listening</b> means judging whether a message makes sense and can be trusted. Ask yourself:</p>
         <ul><li>Who is the <b>source</b>? Do they know the topic? Do they gain something if I believe them?</li>
         <li>What is the <b>evidence</b>? Facts, numbers, expert opinion, or just a story?</li>
         <li>Is the <b>reasoning</b> fair, or does it jump to conclusions?</li>
         <li>Is it a <b>fact</b> (can be checked) or an <b>opinion</b> (a belief)?</li></ul>`,
        `<p><b>Critical (evaluative) listening</b> is listening to judge the quality of a message. Key moves:</p>
         <ul><li><b>Assess credibility</b>: expertise, trustworthiness and possible bias of the source.</li>
         <li><b>Separate facts from inferences and opinions</b> (links to Unit 4).</li>
         <li><b>Weigh evidence</b>: is it recent, relevant, from a credible source, and sufficient?</li>
         <li><b>Spot fallacies</b> such as ad hominem, bandwagon, slippery slope and hasty generalization (covered fully in Unit 14).</li>
         <li><b>Recognize emotional appeals</b> and ask whether the emotion is backed by evidence.</li></ul>
         <p>Critical listening also protects against health misinformation. If a social media post says a supplement "cures" a disease, a critical listener asks who is selling it and where the studies are.</p>`,
        `<p>Dual-process models (the elaboration likelihood model, Unit 14) predict that listeners with low motivation or ability process messages peripherally, relying on cues like attractiveness or number of arguments. Critical listening is essentially deliberate central-route processing.</p>
         <p>Confirmation bias is the biggest internal threat: we scrutinize disliked claims harder than liked ones. A practical check is to ask, "What evidence would change my mind?" before evaluating.</p>`,
      ],
      remember: 'S.E.R.F. check: Source, Evidence, Reasoning, Fact or opinion?',
      tryIt: 'Find one health claim on social media and run the S.E.R.F. check on it.',
    },
    {
      id: 'styles-context',
      title: 'Listening styles, technology and culture',
      levels: [
        `<p>Some people listen for feelings. Some listen for facts. Some want you to get to the point. Knowing your style helps you listen better.</p>
         <p>Phones can make it hard to listen. Put the phone down when someone is talking to you.</p>`,
        `<p>There are four common <b>listening styles</b>:</p>
         <ul><li><b>Relational</b> (people-oriented): focuses on feelings and the relationship.</li>
         <li><b>Analytical</b>: wants the full story and thinks it through before judging.</li>
         <li><b>Critical</b>: looks for mistakes and checks the evidence.</li>
         <li><b>Task-oriented</b>: wants efficient, to-the-point messages.</li></ul>
         <p><b>Multitasking</b> (like checking your phone) hurts listening. Your brain switches back and forth and misses things.</p>`,
        `<table><tr><th>Style</th><th>Strength</th><th>Watch out for</th></tr>
         <tr><td>Relational</td><td>Empathy, builds trust</td><td>Losing objectivity, taking on others' emotions</td></tr>
         <tr><td>Analytical</td><td>Withholds judgment, thorough</td><td>Seems slow when quick action is needed</td></tr>
         <tr><td>Critical</td><td>Catches errors and inconsistencies</td><td>Can seem fault-finding</td></tr>
         <tr><td>Task-oriented</td><td>Efficient, action-focused</td><td>Impatience, missing emotional content</td></tr></table>
         <p>(These four come from Bodie, Worthington and colleagues' revision of the older people, action, content and time styles.)</p>
         <ul><li><b>Technology</b>: "multitasking" is really task switching, which lowers comprehension and memory. Even a phone face-down on the table can reduce conversation quality.</li>
         <li><b>Culture</b>: in some cultures, silence while listening shows respect; in others, frequent verbal feedback ("mm-hm") shows attention. Eye contact norms differ too.</li>
         <li><b>Health care</b>: patients who feel listened to share more information and follow care plans better.</li></ul>`,
        `<p>Studies of the "iPhone effect" (Misra and colleagues) found lower empathic concern in conversations with a visible phone. Research on media multitasking links heavy multitaskers to greater distractibility, though causality is debated.</p>
         <p>Listening style research shows styles are preferences, not fixed traits; competent listeners shift style to the goal, such as relational with a grieving friend and critical with a sales pitch.</p>`,
      ],
      remember: 'Feelings, Full story, Flaws, Fast: relational, analytical, critical, task-oriented.',
    },
  ],
  flashcards: [
    card('Critical listening', 'Listening to evaluate a message\'s evidence, reasoning and source credibility.'),
    card('Source credibility', 'How believable a source is: expertise, trustworthiness and lack of bias.'),
    card('Fact vs opinion', 'A fact can be checked; an opinion is a belief or judgment.'),
    card('Relational listening style', 'Focuses on feelings and the relationship.'),
    card('Analytical listening style', 'Wants the full story and withholds judgment.'),
    card('Critical listening style', 'Looks for errors and evaluates evidence.'),
    card('Task-oriented listening style', 'Prefers efficient, to-the-point messages focused on action.'),
    card('Multitasking and listening', 'Switching between tasks lowers comprehension and memory.'),
    card('Confirmation bias', 'Favoring information that supports what you already believe.'),
  ],
};

export const glossary = [
  term('Critical listening', 'Listening to judge the quality of a message.', 'listening-context'),
  term('Listening style', 'A preferred way of listening: relational, analytical, critical or task-oriented.', 'listening-context'),
  term('Confirmation bias', 'Seeking or favoring information that confirms existing beliefs.', 'listening-context'),
  term('Task switching', 'Moving attention back and forth between tasks, often mislabeled multitasking.', 'listening-context'),
];

export const questions = [
  q('lx1', 'listening-context', 1, 'Should you put your phone down when a friend is talking to you?', ['Yes, it helps you really listen', 'No, phones help you listen', 'Only if they are crying'], 0, 'Phones pull attention away.'),
  q('lx2', 'listening-context', 2, 'Listening to judge whether a message is true and well supported is:', ['Critical listening', 'Relational listening', 'Pseudolistening', 'Hearing'], 0, 'Critical listening evaluates evidence and reasoning.'),
  q('lx3', 'listening-context', 2, 'Which listening style focuses on feelings and the relationship?', ['Relational', 'Task-oriented', 'Critical', 'Analytical'], 0, 'Relational listeners are people-oriented.'),
  q('lx4', 'listening-context', 2, 'A manager says, "Just give me the bottom line." Their listening style is most likely:', ['Task-oriented', 'Relational', 'Analytical', 'Empathic'], 0, 'Task-oriented listeners want efficiency.'),
  q('lx5', 'listening-context', 2, '"Nursing school is the hardest program at Vol State" is:', ['An opinion', 'A fact', 'Jargon', 'An emblem'], 0, 'It is a judgment that cannot be strictly verified.'),
  q('lx6', 'listening-context', 2, 'Checking your phone during a lecture mostly causes:', ['Task switching that lowers comprehension', 'Better note taking', 'Deeper focus', 'Active listening'], 0, 'The brain switches, it does not truly multitask.'),
  q('lx7', 'listening-context', 3, 'A website selling a supplement says it "cures anxiety." What should a critical listener ask first?', ['Who benefits and where is the evidence?', 'How nice is the website design?', 'How many likes does it have?', 'Is the font easy to read?'], 0, 'Check source bias and evidence.'),
  q('lx8', 'listening-context', 3, 'Which listening style risks seeming fault-finding?', ['Critical', 'Relational', 'Analytical', 'Task-oriented'], 0, 'Critical listeners focus on errors.'),
  q('lx9', 'listening-context', 3, 'In some cultures, staying silent while someone talks shows:', ['Respect and attention', 'Boredom only', 'Disagreement', 'Rudeness'], 0, 'Feedback norms vary across cultures.'),
  q('lx10', 'listening-context', 3, 'Select all parts of evaluating evidence.', ['Is it recent?', 'Is it from a credible source?', 'Is it relevant?', 'Is it long?'], [0, 1, 2], 'Length is not a measure of evidence quality.'),
  q('lx11', 'listening-context', 3, 'You agree with a speaker\'s view, so you do not check their facts. That is:', ['Confirmation bias', 'Critical listening', 'Paraphrasing', 'Perception checking'], 0, 'We scrutinize claims we like less.'),
  q('lx12', 'listening-context', 3, 'A friend calls crying about a breakup. Which listening style fits best right now?', ['Relational', 'Critical', 'Task-oriented', 'Analytical with fact checking'], 0, 'Match your style to the goal; this is a support moment.'),
  q('lx13', 'listening-context', 4, 'Research on the "iPhone effect" found that a visible phone during conversation:', ['Lowered feelings of empathic concern', 'Improved trust', 'Had no effect', 'Increased eye contact'], 0, 'Even a visible phone can reduce conversation quality.'),
];
