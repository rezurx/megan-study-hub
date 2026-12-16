// Unit 14, lesson 3: why persuasion works (attitudes, theories, motivated sequence).
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'persuasion-theory',
  title: 'Why persuasion works',
  summary: 'Persuasion targets attitudes, beliefs, values and actions. Theories like ELM, social judgment and cognitive dissonance explain when it succeeds.',
  objectives: [
    'Distinguish attitudes, beliefs, values and behaviors as persuasive targets.',
    'Explain the elaboration likelihood model, social judgment theory and cognitive dissonance.',
    'Build a persuasive speech with Monroe\'s motivated sequence and adapt to audience position.',
  ],
  sections: [
    {
      id: 'targets-theories',
      title: 'Persuasive targets and theories',
      levels: [
        `<p>Getting someone to change their mind is hard! It works better when you start with something they already agree with and take small steps.</p>`,
        `<p>Persuasion can try to change:</p>
         <ul><li><b>Attitudes</b>: how much you like or dislike something.</li>
         <li><b>Beliefs</b>: what you think is true or false.</li>
         <li><b>Values</b>: deep ideas about what is right and important (hardest to change).</li>
         <li><b>Behaviors</b>: what people actually do.</li></ul>
         <p><b>Cognitive dissonance</b> is the uncomfortable feeling when your actions do not match your beliefs. People try to fix it, which can open the door to persuasion.</p>`,
        `<p><b>Persuasive targets</b>, from easiest to hardest to change: <b>behaviors and attitudes</b> (likes and dislikes), <b>beliefs</b> (true/false judgments), and <b>values</b> (enduring ideals like freedom or family).</p>
         <p><b>Theories you should know</b>:</p>
         <ul><li><b>Elaboration likelihood model</b> (Petty and Cacioppo): the <b>central route</b> is careful thinking about arguments (used when the listener is motivated and able); the <b>peripheral route</b> relies on cues like speaker attractiveness, number of arguments or emotion. Central-route changes last longer.</li>
         <li><b>Social judgment theory</b> (Sherif): each listener has a <b>latitude of acceptance</b>, <b>noncommitment</b> and <b>rejection</b>. Messages that fall in the latitude of rejection backfire, so ask for small changes. <b>Ego involvement</b> widens the latitude of rejection.</li>
         <li><b>Cognitive dissonance theory</b> (Festinger): inconsistency between beliefs and behaviors creates discomfort that people reduce by changing a belief or a behavior, or by rationalizing. Persuaders can highlight dissonance and offer their proposal as the fix.</li></ul>`,
        `<p>ELM research shows the same variable can play different roles: an attractive source acts as a peripheral cue under low elaboration but as an argument (for a beauty product) under high elaboration. The persuasion-knowledge model adds that recognizing a persuasion attempt can trigger resistance (reactance), which two-sided messages that acknowledge and refute counterarguments help reduce.</p>
         <p>Inoculation theory (McGuire) shows exposing audiences to weakened counterarguments first builds resistance to later persuasion, now widely used in "prebunking" misinformation.</p>`,
      ],
      remember: 'ELM: Central = Careful Content. Peripheral = Pretty Packaging.',
    },
    {
      id: 'motivated-sequence',
      title: 'Monroe\'s motivated sequence and audience position',
      levels: [
        `<p>A good persuasive speech is like a story: grab attention, show a problem, give the fix, show how great things will be, then ask people to act.</p>`,
        `<p><b>Monroe's motivated sequence</b> has five steps:</p>
         <ol><li><b>Attention</b>: grab the audience.</li>
         <li><b>Need</b>: show there is a problem.</li>
         <li><b>Satisfaction</b>: give your solution.</li>
         <li><b>Visualization</b>: help them picture the results.</li>
         <li><b>Action</b>: tell them exactly what to do.</li></ol>
         <p>Know where your audience stands: <b>agree</b>, <b>undecided</b> or <b>opposed</b>. Change your approach for each.</p>`,
        `<p><b>Monroe's motivated sequence</b> (Alan Monroe) is built on how people move from problem to action:</p>
         <table><tr><th>Step</th><th>What you do</th><th>Example (flu shots)</th></tr>
         <tr><td>Attention</td><td>Hook with a story, statistic or question</td><td>"Last winter, flu sent thousands of people to the hospital..."</td></tr>
         <tr><td>Need</td><td>Show the problem and its effect on this audience</td><td>Students miss class and spread it in dorms</td></tr>
         <tr><td>Satisfaction</td><td>Present the solution and answer objections</td><td>Free campus clinic; address "it gives you the flu" myth</td></tr>
         <tr><td>Visualization</td><td>Picture the future with (positive) or without (negative) the solution</td><td>A semester with no lost week</td></tr>
         <tr><td>Action</td><td>Specific, doable request</td><td>"Clinic is open Tuesday 10 to 2; go after this class."</td></tr></table>
         <p><b>Adapting to audience position</b>:</p>
         <ul><li><b>Favorable</b>: reinforce and move to action; emotional energy works.</li>
         <li><b>Neutral or undecided</b>: show why it matters to them; give clear evidence.</li>
         <li><b>Hostile</b>: find common ground first, ask for a small change (social judgment theory), use strong evidence and a <b>two-sided message</b> that addresses their objections.</li></ul>`,
        `<p>Two-sided refutational messages are more persuasive than one-sided messages for informed or opposed audiences (Allen's meta-analysis), while non-refutational two-sided messages (mentioning objections without answering them) are least effective.</p>
         <p>The motivated sequence maps onto problem-solution organization but adds visualization, which leverages narrative transportation: audiences absorbed in an imagined future counterargue less.</p>`,
      ],
      remember: 'Monroe\'s steps: "All Nurses Should Visit Africa" (Attention, Need, Satisfaction, Visualization, Action).',
      tryIt: 'Outline a two-minute motivated-sequence speech asking classmates to sign up as organ donors.',
    },
  ],
  flashcards: [
    card('Attitudes, beliefs, values', 'Attitudes: likes/dislikes. Beliefs: true/false judgments. Values: enduring ideals (hardest to change).'),
    card('Elaboration likelihood model', 'Central route: careful argument processing. Peripheral route: cues like attractiveness (Petty and Cacioppo).'),
    card('Central route persuasion', 'Careful evaluation of arguments; produces lasting change.'),
    card('Peripheral route persuasion', 'Persuasion through surface cues; change is weaker and shorter-lived.'),
    card('Social judgment theory', 'Listeners have latitudes of acceptance, noncommitment and rejection; ask for small changes (Sherif).'),
    card('Cognitive dissonance', 'Discomfort from inconsistent beliefs and actions, which people try to reduce (Festinger).'),
    card('Monroe\'s motivated sequence', 'Attention, Need, Satisfaction, Visualization, Action.'),
    card('Two-sided message', 'Presents and refutes opposing arguments; best for opposed or informed audiences.'),
    card('Inoculation theory', 'Exposing people to weakened counterarguments builds resistance to persuasion.'),
  ],
};

export const glossary = [
  term('Elaboration likelihood model', 'Theory of central and peripheral routes to persuasion.', 'persuasion-theory'),
  term('Latitude of rejection', 'Range of positions a listener finds unacceptable.', 'persuasion-theory'),
  term('Cognitive dissonance', 'Discomfort from holding inconsistent beliefs or actions.', 'persuasion-theory'),
  term('Two-sided message', 'A persuasive message that presents and refutes opposing arguments.', 'persuasion-theory'),
];

export const questions = [
  q('pt1', 'persuasion-theory', 1, 'What is a good way to start changing someone\'s mind?', ['Begin with something they already agree with', 'Yell louder', 'Call them names'], 0, 'Common ground opens the door.'),
  q('pt2', 'persuasion-theory', 2, 'Which is hardest to change through persuasion?', ['Values', 'Attitudes', 'A single behavior', 'Preferences for snacks'], 0, 'Values are deep and enduring.'),
  q('pt3', 'persuasion-theory', 2, 'Thinking carefully about the strength of a speaker\'s arguments is the:', ['Central route', 'Peripheral route', 'Latitude of rejection', 'Visualization step'], 0, 'ELM central route = careful thinking.'),
  q('pt4', 'persuasion-theory', 2, 'Being persuaded because the speaker is a celebrity is the:', ['Peripheral route', 'Central route', 'Need step', 'Two-sided message'], 0, 'Peripheral cues bypass argument quality.'),
  q('pt5', 'persuasion-theory', 2, 'The first step of Monroe\'s motivated sequence is:', ['Attention', 'Need', 'Action', 'Visualization'], 0, 'Attention, Need, Satisfaction, Visualization, Action.'),
  q('pt6', 'persuasion-theory', 2, 'Someone who smokes but knows it is unhealthy feels uncomfortable. This is:', ['Cognitive dissonance', 'Social loafing', 'Leakage', 'Convergence'], 0, 'Belief and behavior conflict.'),
  q('pt7', 'persuasion-theory', 3, 'Your audience strongly opposes your position. Social judgment theory suggests you should:', ['Ask for a small change that falls near their latitude of acceptance', 'Ask for the biggest change possible', 'Avoid evidence', 'Insult their view'], 0, 'Messages in the latitude of rejection backfire.'),
  q('pt8', 'persuasion-theory', 3, 'Helping the audience picture life after adopting your solution is which motivated-sequence step?', ['Visualization', 'Satisfaction', 'Need', 'Attention'], 0, 'Visualization paints the future.'),
  q('pt9', 'persuasion-theory', 3, 'Why does central route persuasion matter for a speech asking people to change health habits?', ['Changes made through careful thinking last longer', 'It is faster', 'It works without evidence', 'It relies on attractiveness'], 0, 'Central-route attitudes are more durable.'),
  q('pt10', 'persuasion-theory', 3, 'Select all steps of Monroe\'s motivated sequence.', ['Attention', 'Need', 'Satisfaction', 'Visualization', 'Action', 'Refutation'], [0, 1, 2, 3, 4], 'Refutation is not one of the five steps.'),
  q('pt11', 'persuasion-theory', 3, 'For a hostile audience, which message type is usually most effective?', ['A two-sided message that refutes objections', 'A one-sided message', 'A message that ignores objections', 'A purely emotional appeal'], 0, 'Refutational two-sided messages work best with opposed listeners.'),
  q('pt12', 'persuasion-theory', 3, 'When a listener is personally very invested in an issue (high ego involvement), their latitude of rejection is:', ['Wider', 'Narrower', 'Gone', 'Unchanged'], 0, 'Ego involvement makes more positions unacceptable.'),
  q('pt13', 'persuasion-theory', 3, 'In a speech urging flu shots, explaining the free campus clinic and addressing myths belongs in which step?', ['Satisfaction', 'Need', 'Attention', 'Visualization'], 0, 'Satisfaction presents the solution and answers objections.'),
  q('pt14', 'persuasion-theory', 4, 'Inoculation theory suggests resistance to persuasion is built by:', ['Exposing people to weakened counterarguments first', 'Avoiding all opposing views', 'Repeating one argument many times', 'Using only peripheral cues'], 0, 'Like a vaccine for attitudes.'),
];
