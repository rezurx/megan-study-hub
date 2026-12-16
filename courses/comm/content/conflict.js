// Unit 11: Conflict and Justice (Bowman ch. 11).
// What conflict is, conflict styles, managing conflict constructively, power, and communicating for justice.
import { q, card, term } from './kit.js';
import * as more from './more/conflict.js';

const styles = {
  id: 'conflict-styles',
  title: 'Understanding conflict and conflict styles',
  summary: 'Conflict is normal. How we handle it, avoiding, competing, accommodating, compromising or collaborating, decides whether it helps or hurts.',
  objectives: [
    'Define interpersonal conflict and explain why it can be constructive.',
    'Describe the five conflict styles and when each fits.',
    'Recognize destructive patterns like the demand-withdraw pattern.',
  ],
  sections: [
    {
      id: 'define-conflict',
      title: 'What conflict is',
      levels: [
        `<p>Conflict is when people want different things, like two kids who both want the last cookie. Conflict is normal. It can even help people understand each other better if they talk it out kindly.</p>`,
        `<p><b>Conflict</b> is an expressed struggle between people who depend on each other and see their goals as incompatible or resources as scarce.</p>
         <ul><li>Conflict is a <b>normal</b> part of relationships.</li>
         <li><b>Constructive</b> conflict focuses on the problem and leads to solutions and growth.</li>
         <li><b>Destructive</b> conflict attacks people, escalates, and damages relationships.</li></ul>`,
        `<p>Hocker and Wilmot define <b>conflict</b> as an <b>expressed struggle</b> between at least two <b>interdependent</b> parties who perceive <b>incompatible goals</b>, <b>scarce resources</b> and <b>interference</b> from the other in achieving their goals.</p>
         <ul><li><b>Expressed</b>: it is communicated, verbally or nonverbally.</li>
         <li><b>Interdependent</b>: what one does affects the other.</li>
         <li><b>Perceived</b>: the incompatibility only has to seem real.</li></ul>
         <p>Types: <b>content</b> conflicts (facts, plans), <b>relationship</b> conflicts (respect, power, closeness), <b>value</b> conflicts (deep beliefs) and <b>ego</b> or face conflicts.</p>
         <p><b>Constructive</b> conflict: focuses on issues, uses I-language, seeks mutual gain, and may strengthen the relationship. <b>Destructive</b> conflict: personal attacks, <b>escalatory spirals</b> (each response more hostile), <b>de-escalatory spirals</b> (both withdraw until the relationship fades), <b>gunnysacking</b> (storing up grievances and dumping them all at once) and the <b>demand-withdraw pattern</b> (one pushes, the other retreats).</p>`,
        `<p>Gottman's observational research distinguishes conflict styles in stable couples (validating, volatile and conflict-avoiding can all work) from unstable ones; what matters is a ratio of about five positive interactions to every negative one during conflict. Research on the demand-withdraw pattern (Christensen and Heavey) finds it predicts dissatisfaction, and roles depend partly on who wants change rather than fixed gender differences.</p>`,
      ],
      remember: 'Conflict is not the enemy. How you handle it decides if it builds or breaks.',
    },
    {
      id: 'five-styles',
      title: 'Five conflict styles',
      levels: [
        `<p>When people disagree, they might hide from the problem, try to win, give in, meet halfway, or work together so everybody wins. Working together is often best for big problems.</p>`,
        `<p>The five <b>conflict styles</b> (Thomas-Kilmann):</p>
         <ul><li><b>Avoiding</b>: staying away from the conflict.</li>
         <li><b>Competing</b> (dominating): trying to win.</li>
         <li><b>Accommodating</b>: giving in to the other person.</li>
         <li><b>Compromising</b>: each side gives up something.</li>
         <li><b>Collaborating</b>: working together for a solution that fully satisfies both.</li></ul>`,
        `<p>The Thomas-Kilmann model places styles on two dimensions: <b>assertiveness</b> (concern for your own goals) and <b>cooperativeness</b> (concern for the other's goals).</p>
         <table><tr><th>Style</th><th>Concern for self / other</th><th>Outcome</th><th>When it fits</th></tr>
         <tr><td><b>Avoiding</b></td><td>Low / low</td><td>Lose-lose</td><td>Trivial issues, cooling-off time, danger</td></tr>
         <tr><td><b>Competing</b></td><td>High / low</td><td>Win-lose</td><td>Emergencies, safety issues, unpopular but needed decisions</td></tr>
         <tr><td><b>Accommodating</b></td><td>Low / high</td><td>Lose-win</td><td>Issue matters more to the other, preserving harmony, you were wrong</td></tr>
         <tr><td><b>Compromising</b></td><td>Medium / medium</td><td>Partial win-partial lose</td><td>Equal power, time pressure, temporary fixes</td></tr>
         <tr><td><b>Collaborating</b></td><td>High / high</td><td>Win-win</td><td>Important issues, ongoing relationships, time available</td></tr></table>
         <p>No style is always best. Competing is right when a coworker is about to give the wrong medication; collaborating is better for building a fair holiday schedule.</p>`,
        `<p>Blake and Mouton's managerial grid inspired the Thomas-Kilmann Conflict Mode Instrument (1974), which measures style preferences in forced-choice pairs. Cross-cultural research (Ting-Toomey) shows collectivistic cultures favor avoiding and obliging styles to protect mutual face, which Western models can misread as weakness. Rahim's model adds that integrating (collaborating) correlates with satisfaction in organizations, but it requires time, trust and information sharing.</p>`,
      ],
      remember: 'Two dials: concern for me and concern for you. Both high = collaborate. Both low = avoid.',
    },
  ],
  flashcards: [
    card('Conflict (Hocker and Wilmot)', 'An expressed struggle between interdependent parties who perceive incompatible goals, scarce resources and interference.'),
    card('Constructive vs destructive conflict', 'Constructive: issue-focused, seeks solutions. Destructive: personal attacks, escalation, damage.'),
    card('Gunnysacking', 'Storing up grievances and unloading them all at once.'),
    card('Demand-withdraw pattern', 'One person pushes for change while the other avoids or retreats.'),
    card('Avoiding style', 'Low concern for self and other; stays away from conflict (lose-lose).'),
    card('Competing style', 'High concern for self, low for other; tries to win (win-lose).'),
    card('Accommodating style', 'Low concern for self, high for other; gives in (lose-win).'),
    card('Compromising style', 'Moderate concern for both; each gives up something.'),
    card('Collaborating style', 'High concern for both; works toward a win-win solution.'),
  ],
};

const justice = {
  id: 'justice',
  title: 'Managing conflict, power and communicating for justice',
  summary: 'Use a clear process to work through conflict, understand how power works, and speak up for fairness constructively.',
  objectives: [
    'Apply a step-by-step approach to collaborative conflict management.',
    'Identify French and Raven\'s five bases of power.',
    'Describe how communication can challenge injustice: speaking up, allyship and dialogue.',
  ],
  sections: [
    {
      id: 'managing',
      title: 'Working through conflict',
      levels: [
        `<p>To solve a fight: calm down first, take turns talking, listen, say how you feel without blaming, and think of ideas together. Then pick one you both like.</p>`,
        `<p>Steps for working through conflict:</p>
         <ol><li><b>Prepare</b>: calm down and pick a good time and place.</li>
         <li><b>Describe</b> the problem using I-language.</li>
         <li><b>Listen</b> to the other side and paraphrase.</li>
         <li><b>Brainstorm</b> solutions together.</li>
         <li><b>Agree</b> on a solution and try it.</li>
         <li><b>Follow up</b> to see if it worked.</li></ol>`,
        `<p>A collaborative approach (drawing on Fisher and Ury's <b>principled negotiation</b>, "Getting to Yes"):</p>
         <ul><li><b>Separate the people from the problem</b>: attack the issue, not the person.</li>
         <li><b>Focus on interests, not positions</b>: a <b>position</b> is what someone says they want ("I need Saturday off"); an <b>interest</b> is why ("my child's recital"). Interests often have more than one solution.</li>
         <li><b>Invent options for mutual gain</b>: brainstorm before judging.</li>
         <li><b>Use objective criteria</b>: fair standards, like seniority rules or policy.</li></ul>
         <p>Useful tools: <b>I-messages</b> (Unit 4), <b>perception checking</b> (Unit 2), <b>paraphrasing</b> (Unit 6), and the <b>DESC script</b>: <b>D</b>escribe the behavior, <b>E</b>xpress your feelings, <b>S</b>pecify what you want, <b>C</b>onsequences (positive results of the change). Take a <b>time-out</b> if emotions run too high (flooding), and agree to return.</p>`,
        `<p>Fisher and Ury's interest-based approach is widely used in health care mediation, though critics note it assumes roughly equal power and may underplay structural inequalities. Research on emotional <b>flooding</b> (Gottman) found heart rates above about 100 beats per minute impair listening, supporting the advice to pause for at least 20 minutes before continuing a heated conflict.</p>`,
      ],
      remember: 'DESC: Describe, Express, Specify, Consequences.',
      tryIt: 'Write a DESC script for a roommate who keeps playing loud music the night before your exams.',
    },
    {
      id: 'power-justice',
      title: 'Power and communicating for justice',
      levels: [
        `<p>Some people have more power, like a teacher in a classroom. Using power fairly matters. When something is unfair, like someone being left out or treated badly, we can speak up kindly and bravely.</p>`,
        `<p><b>Power</b> shapes conflict. French and Raven named five <b>bases of power</b>:</p>
         <ul><li><b>Legitimate</b>: from a position or title (a manager).</li>
         <li><b>Reward</b>: ability to give rewards.</li>
         <li><b>Coercive</b>: ability to punish.</li>
         <li><b>Expert</b>: from knowledge or skill.</li>
         <li><b>Referent</b>: from being liked and respected.</li></ul>
         <p><b>Communicating for justice</b> means using your voice to challenge unfair treatment, like speaking up when someone is excluded or making room for quiet voices.</p>`,
        `<p><b>French and Raven's bases of power</b>:</p>
         <table><tr><th>Power</th><th>Source</th><th>Example</th></tr>
         <tr><td><b>Legitimate</b></td><td>Formal role or title</td><td>A charge nurse assigning patients</td></tr>
         <tr><td><b>Reward</b></td><td>Control of rewards</td><td>A manager approving schedule requests</td></tr>
         <tr><td><b>Coercive</b></td><td>Ability to punish</td><td>Threat of a write-up</td></tr>
         <tr><td><b>Expert</b></td><td>Knowledge and skill</td><td>The wound-care specialist everyone asks</td></tr>
         <tr><td><b>Referent</b></td><td>Admiration and liking</td><td>A respected coworker whose opinion sways others</td></tr></table>
         <p>Raven later added <b>informational</b> power (controlling access to information). Expert and referent power tend to produce real commitment; coercive power produces compliance and resentment.</p>
         <p><b>Communication and social justice</b>: conflicts are often rooted in unequal power and unfair systems, not just personal differences. Ways to communicate for justice:</p>
         <ul><li><b>Speaking up</b> (voice) about unfair or unsafe practices, using respectful, specific language.</li>
         <li>Recognizing <b>microaggressions</b>: brief, everyday comments that communicate bias ("You speak English so well") even when unintended.</li>
         <li><b>Allyship</b>: people with more privilege using it to support others: amplifying their ideas, crediting them, intervening.</li>
         <li><b>Bystander intervention</b>: the "5 D's": <b>D</b>irect, <b>D</b>istract, <b>D</b>elegate, <b>D</b>elay (check in afterward), <b>D</b>ocument.</li>
         <li><b>Dialogue</b> over debate: dialogue seeks understanding; debate seeks to win.</li></ul>`,
        `<p>Critical scholars caution that "civility" norms can be used to silence those raising justice concerns (tone policing). Research on microaggressions (Sue and colleagues, 2007) has been influential in health professions education, though Lilienfeld (2017) argued the construct needs clearer definitions and stronger evidence about effects. Dialogue traditions (Bohm; Freire's <b>Pedagogy of the Oppressed</b>) frame communication as a tool for collective liberation and critical consciousness.</p>`,
      ],
      remember: 'Power bases: Legitimate, Reward, Coercive, Expert, Referent. "Lazy Rabbits Can\'t Eat Radishes."',
    },
  ],
  flashcards: [
    card('Position vs interest', 'Position: what someone says they want. Interest: why they want it. Negotiate interests.'),
    card('Principled negotiation', 'Separate people from problem, focus on interests, invent options for mutual gain, use objective criteria (Fisher and Ury).'),
    card('DESC script', 'Describe, Express, Specify, Consequences.'),
    card('French and Raven\'s power bases', 'Legitimate, reward, coercive, expert, referent.'),
    card('Referent power', 'Power from being liked, admired and respected.'),
    card('Expert power', 'Power from knowledge and skill.'),
    card('Microaggression', 'A brief, everyday comment or action that communicates bias, often unintentionally.'),
    card('Allyship', 'Using your privilege or position to support and amplify others.'),
    card('Dialogue vs debate', 'Dialogue seeks mutual understanding; debate seeks to win.'),
  ],
};

const unit = {
  id: 'conflict',
  title: 'Conflict and Justice',
  intro: 'What conflict is, the styles people use, how to work through it constructively, how power shapes it, and how communication can stand up for fairness.',
  lessons: [styles, justice],
  glossary: [
    term('Conflict', 'An expressed struggle between interdependent parties over perceived incompatible goals.', 'conflict-styles'),
    term('Interdependent', 'When each party\'s actions affect the other.', 'conflict-styles'),
    term('Escalatory spiral', 'A pattern where each response is more hostile than the last.', 'conflict-styles'),
    term('Gunnysacking', 'Saving up grievances and dumping them all at once.', 'conflict-styles'),
    term('Collaborating', 'Win-win conflict style with high concern for both sides.', 'conflict-styles'),
    term('Interests', 'The underlying needs behind a position.', 'justice'),
    term('DESC', 'Describe, Express, Specify, Consequences.', 'justice'),
    term('Legitimate power', 'Power from a formal position.', 'justice'),
    term('Coercive power', 'Power from the ability to punish.', 'justice', 'koh-ER-siv'),
    term('Microaggression', 'An everyday comment that communicates bias.', 'justice', 'MY-kroh-uh-GRESH-un'),
    term('Bystander intervention', 'Stepping in when witnessing harm: direct, distract, delegate, delay, document.', 'justice'),
  ],
  questions: [
    q('c1', 'conflict-styles', 1, 'Is conflict always bad?', ['No, it can help people understand each other', 'Yes, always', 'Only at school'], 0, 'Conflict is normal and can be constructive.'),
    q('c2', 'conflict-styles', 1, 'Working together so everybody gets what they need is called:', ['Collaborating', 'Avoiding', 'Giving up'], 0, 'Collaboration aims for win-win.'),
    q('c3', 'conflict-styles', 2, 'Conflict that focuses on the problem and leads to solutions is:', ['Constructive', 'Destructive', 'Escalatory', 'Avoidant'], 0, 'Constructive conflict helps relationships grow.'),
    q('c4', 'conflict-styles', 2, 'Ignoring a disagreement and hoping it goes away is which style?', ['Avoiding', 'Competing', 'Collaborating', 'Compromising'], 0, 'Avoiding stays away from conflict.'),
    q('c5', 'conflict-styles', 2, 'Insisting on your way no matter what the other wants is which style?', ['Competing', 'Accommodating', 'Avoiding', 'Collaborating'], 0, 'Competing is win-lose.'),
    q('c6', 'conflict-styles', 2, 'Giving in so the other person gets what they want is which style?', ['Accommodating', 'Competing', 'Compromising', 'Avoiding'], 0, 'Accommodating is lose-win.'),
    q('c7', 'conflict-styles', 2, 'Each roommate agrees to clean on alternate weeks, though both wanted something different. This is:', ['Compromising', 'Collaborating', 'Avoiding', 'Competing'], 0, 'Each side gives up something.'),
    q('c8', 'conflict-styles', 2, 'Bringing up every complaint from the past year in one argument is:', ['Gunnysacking', 'Collaborating', 'Perception checking', 'Accommodating'], 0, 'Stored grievances dumped at once.'),
    q('c9', 'conflict-styles', 3, 'Which style is high in both assertiveness and cooperativeness?', ['Collaborating', 'Compromising', 'Avoiding', 'Accommodating'], 0, 'High concern for self and other.'),
    q('c10', 'conflict-styles', 3, 'A nurse sees a coworker about to give the wrong medication and firmly stops her. Which style fits this emergency?', ['Competing', 'Avoiding', 'Accommodating', 'Compromising'], 0, 'Safety emergencies call for assertive action.'),
    q('c11', 'conflict-styles', 3, 'One partner keeps pushing to talk about money while the other leaves the room. This is the:', ['Demand-withdraw pattern', 'Collaborating style', 'De-escalatory spiral only', 'Principled negotiation'], 0, 'One demands, the other withdraws.'),
    q('c12', 'conflict-styles', 3, 'According to Hocker and Wilmot, conflict requires parties who are:', ['Interdependent', 'Strangers', 'Equal in power', 'From different cultures'], 0, 'What one does affects the other.'),
    q('c13', 'conflict-styles', 3, 'Insults trade back and forth, each worse than the last. This is:', ['An escalatory spiral', 'A de-escalatory spiral', 'Compromise', 'Collaboration'], 0, 'Hostility grows with each turn.'),
    q('c14', 'conflict-styles', 3, 'Select all situations where avoiding might be appropriate.', ['The issue is trivial', 'You need time to cool off', 'Confronting would be physically dangerous', 'A patient\'s safety is at risk'], [0, 1, 2], 'Safety risks require action, not avoidance.'),
    q('c15', 'conflict-styles', 3, 'Why can accommodating be a good choice sometimes?', ['When the issue matters much more to the other person or you were wrong', 'It always produces win-win', 'It shows high concern for self', 'It avoids the issue completely'], 0, 'Yielding can preserve goodwill when stakes are low for you.'),
    q('c16', 'conflict-styles', 4, 'Ting-Toomey\'s research suggests collectivistic cultures may prefer avoiding or obliging styles mainly to:', ['Protect mutual face and harmony', 'Win conflicts quickly', 'Show weakness', 'Avoid all relationships'], 0, 'Face concerns shape style preferences across cultures.'),
    q('j1', 'justice', 1, 'A good first step before talking through a fight is to:', ['Calm down', 'Yell louder', 'Walk away forever'], 0, 'Calm minds solve problems better.'),
    q('j2', 'justice', 1, 'If someone is being left out and treated unfairly, you can:', ['Speak up kindly', 'Join in', 'Laugh'], 0, 'Speaking up is communicating for fairness.'),
    q('j3', 'justice', 2, '"I need Saturday off" is a position. What is an interest?', ['"I want to see my daughter\'s recital."', '"I need Saturday off."', '"You never give me weekends."', '"Policy says so."'], 0, 'Interests explain why.'),
    q('j4', 'justice', 2, 'What does the "D" in the DESC script stand for?', ['Describe', 'Demand', 'Decide', 'Defend'], 0, 'Describe the behavior first.'),
    q('j5', 'justice', 2, 'Power that comes from a formal title or position is:', ['Legitimate power', 'Referent power', 'Expert power', 'Coercive power'], 0, 'Legitimate power comes with the role.'),
    q('j6', 'justice', 2, 'Coworkers follow a respected nurse\'s lead because they admire her. This is:', ['Referent power', 'Coercive power', 'Legitimate power', 'Reward power'], 0, 'Referent power comes from liking and respect.'),
    q('j7', 'justice', 2, 'Power based on knowledge and skill is:', ['Expert power', 'Reward power', 'Coercive power', 'Legitimate power'], 0, 'The specialist everyone consults has expert power.'),
    q('j8', 'justice', 2, 'Telling a coworker "You speak English so well" when she was born in the U.S. is an example of a:', ['Microaggression', 'Compliment with no impact', 'DESC script', 'Collaborating style'], 0, 'It communicates an assumption of foreignness.'),
    q('j9', 'justice', 3, 'Which is the best example of separating the people from the problem?', ['"Let\'s figure out how to cover the weekend shifts fairly."', '"You\'re selfish about weekends."', '"You always get your way."', '"Fine, do whatever you want."'], 0, 'Focus on the shared problem.'),
    q('j10', 'justice', 3, 'Put the DESC script in order.', ['Describe, Express, Specify, Consequences', 'Demand, Explain, Solve, Close', 'Express, Describe, Specify, Consequences', 'Describe, Specify, Express, Close'], 0, 'DESC spells the order.'),
    q('j11', 'justice', 3, 'Which kind of power tends to produce resentment and mere compliance?', ['Coercive', 'Referent', 'Expert', 'Informational'], 0, 'Threats get compliance, not commitment.'),
    q('j12', 'justice', 3, 'During a meeting, Ana\'s idea is ignored until a senior colleague repeats it. Ally behavior would be to say:', ['"That builds on what Ana suggested earlier."', 'Nothing', '"Great idea!" to the colleague only', '"Ana should speak louder."'], 0, 'Amplify and credit the original speaker.'),
    q('j13', 'justice', 3, 'Select all of the 5 D\'s of bystander intervention.', ['Direct', 'Distract', 'Delegate', 'Document', 'Deny'], [0, 1, 2, 3], 'The fifth D is Delay (check in afterward), not deny.'),
    q('j14', 'justice', 3, 'How does dialogue differ from debate?', ['Dialogue seeks understanding; debate seeks to win', 'They are the same', 'Debate seeks understanding; dialogue seeks to win', 'Dialogue is always written'], 0, 'Dialogue explores; debate competes.'),
    q('j15', 'justice', 3, 'Which principle is part of Fisher and Ury\'s principled negotiation?', ['Use objective criteria', 'Hold firm to your position', 'Attack the other person\'s character', 'Avoid brainstorming'], 0, 'Fair standards guide decisions.'),
    q('j16', 'justice', 4, 'A criticism of interest-based negotiation is that it:', ['Assumes roughly equal power and may overlook structural inequality', 'Ignores interests', 'Requires coercive power', 'Works only in courts'], 0, 'Power imbalances can distort "win-win" outcomes.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
