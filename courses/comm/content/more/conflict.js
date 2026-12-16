// Unit 11, lesson 3: negotiation, conflict across cultures and online.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'negotiation',
  title: 'Negotiation and conflict in context',
  summary: 'Principled negotiation focuses on interests, not positions. Culture and channels change how conflict plays out.',
  objectives: [
    'Apply principled negotiation: separate people from the problem, focus on interests, invent options, use objective criteria.',
    'Explain how culture and face concerns shape conflict styles.',
    'Manage conflict over text and social media.',
  ],
  sections: [
    {
      id: 'principled',
      title: 'Principled negotiation',
      levels: [
        `<p>Two kids want the last orange. One wants the juice and the other wants the peel for baking. If they just cut it in half, both lose. If they ask "why do you want it?" both can get everything they need!</p>`,
        `<p><b>Negotiation</b> is talking to reach an agreement when people want different things.</p>
         <ul><li>A <b>position</b> is what someone says they want ("I want the car Saturday").</li>
         <li>An <b>interest</b> is why they want it ("I need to get to work").</li></ul>
         <p>Focusing on interests helps you find <b>win-win</b> solutions where both people get what they really need.</p>`,
        `<p><b>Principled negotiation</b> (Fisher and Ury, <i>Getting to Yes</i>) has four steps:</p>
         <ol><li><b>Separate the people from the problem</b>: attack the issue, not each other.</li>
         <li><b>Focus on interests, not positions</b>: ask "why?" to find underlying needs.</li>
         <li><b>Invent options for mutual gain</b>: brainstorm before deciding.</li>
         <li><b>Insist on objective criteria</b>: use fair standards (market value, policy, data).</li></ol>
         <p><b>BATNA</b>: your Best Alternative To a Negotiated Agreement. Knowing it tells you when to walk away.</p>
         <p><b>Distributive</b> (win-lose) bargaining treats the resource as a fixed pie. <b>Integrative</b> (win-win) bargaining looks for ways to expand the pie, like the orange example.</p>`,
        `<p>Integrative potential is often missed because of the "fixed-pie bias" (Bazerman and Neale): negotiators assume interests are opposed when they are compatible. Sharing priorities, making multi-issue offers, and logrolling (trading on issues valued differently) unlock joint gains.</p>
         <p>Critics of Getting to Yes note it underplays power asymmetries; a weak BATNA limits leverage regardless of technique. In health care, shared decision making applies similar logic: find the patient's interests (goals, values) behind a stated position ("I don't want that medication").</p>`,
      ],
      remember: 'Positions are the What; interests are the Why. Ask why.',
      tryIt: 'Two roommates both want the bigger bedroom. List one position and two possible interests for each.',
    },
    {
      id: 'conflict-context',
      title: 'Conflict across cultures and online',
      levels: [
        `<p>In some families, people argue loudly and then hug. In others, people never argue out loud. Arguing over text is extra tricky because you cannot hear someone's voice.</p>`,
        `<p><b>Culture</b> affects how people handle conflict. Some cultures prefer to talk about problems directly. Others prefer indirect ways so nobody is embarrassed.</p>
         <p><b>Face</b> is the public image a person wants to keep. Protecting face matters a lot in conflict.</p>
         <p><b>Online conflict</b> escalates fast because there is no tone of voice or facial expression. Tips: do not argue by text, wait before replying, and move to a call or in-person talk.</p>`,
        `<p><b>Face-negotiation theory</b> (Stella Ting-Toomey):</p>
         <ul><li>People in <b>individualist</b> cultures tend to focus on <b>self-face</b> and use more direct, dominating or competing styles.</li>
         <li>People in <b>collectivist</b> cultures tend to focus on <b>other-face</b> and <b>mutual face</b> and use more avoiding, obliging or third-party (mediator) styles.</li>
         <li><b>Facework</b> is communication that protects or restores face, like letting someone save face with a private conversation.</li></ul>
         <p><b>Mediated conflict</b>: lean, asynchronous channels lose tone, so ambiguous messages get read negatively (a negativity bias online). The <b>online disinhibition effect</b> makes people say harsher things than they would face to face. Strategies: pause before replying, assume good intent, ask clarifying questions, avoid group-chat arguments, and switch to a richer channel for serious conflict.</p>
         <p><b>Third-party help</b>: <b>mediation</b> (a neutral person helps both sides reach their own agreement) vs <b>arbitration</b> (a neutral person decides for them).</p>`,
        `<p>Ting-Toomey's later work adds that individual self-construal (independent vs interdependent) predicts style better than national culture alone. Suler's online disinhibition effect lists dissociative anonymity, invisibility, asynchronicity and minimized authority as drivers.</p>
         <p>Research on email emotion (Kruger and colleagues) found senders greatly overestimate how well tone, especially sarcasm, comes across, which is why written conflict escalates.</p>`,
      ],
      remember: 'Mediator Mends (you decide). Arbitrator Announces (they decide).',
    },
  ],
  flashcards: [
    card('Principled negotiation', 'Fisher and Ury: separate people from problem, focus on interests, invent options, use objective criteria.'),
    card('Position vs interest', 'Position: what someone says they want. Interest: why they want it.'),
    card('BATNA', 'Best Alternative To a Negotiated Agreement; tells you when to walk away.'),
    card('Distributive vs integrative bargaining', 'Distributive: win-lose, fixed pie. Integrative: win-win, expand the pie.'),
    card('Face', 'The public self-image a person wants to maintain.'),
    card('Face-negotiation theory', 'Ting-Toomey: culture shapes face concerns, which shape conflict styles.'),
    card('Online disinhibition effect', 'People say harsher things online than face to face.'),
    card('Mediation vs arbitration', 'Mediation: neutral helper, parties decide. Arbitration: neutral party decides.'),
  ],
};

export const glossary = [
  term('BATNA', 'Best alternative to a negotiated agreement.', 'negotiation'),
  term('Integrative bargaining', 'Negotiation aimed at win-win solutions that expand the pie.', 'negotiation'),
  term('Face-negotiation theory', 'Theory linking culture, face concerns and conflict styles.', 'negotiation'),
  term('Mediation', 'A neutral third party helps disputants reach their own agreement.', 'negotiation'),
];

export const questions = [
  q('n1', 'negotiation', 1, 'Two kids want the same orange: one for juice, one for the peel. What is the best solution?', ['Ask why each wants it, then share so both get what they need', 'Throw the orange away', 'Let the bigger kid have it'], 0, 'Asking about interests finds win-win solutions.'),
  q('n2', 'negotiation', 2, '"I want the car on Saturday" is a(n):', ['Position', 'Interest', 'BATNA', 'Objective criterion'], 0, 'A position is the stated demand.'),
  q('n3', 'negotiation', 2, '"I need to get to my clinical shift" is a(n):', ['Interest', 'Position', 'Ultimatum', 'Arbitration'], 0, 'An interest is the reason behind a position.'),
  q('n4', 'negotiation', 2, 'Your best option if negotiation fails is your:', ['BATNA', 'Position', 'Face', 'Mediator'], 0, 'BATNA = Best Alternative To a Negotiated Agreement.'),
  q('n5', 'negotiation', 2, 'Treating a negotiation as a fixed pie where one side\'s gain is the other\'s loss is:', ['Distributive bargaining', 'Integrative bargaining', 'Mediation', 'Facework'], 0, 'Distributive bargaining is win-lose.'),
  q('n6', 'negotiation', 2, 'A neutral person helps two coworkers reach their own agreement. This is:', ['Mediation', 'Arbitration', 'Litigation', 'Avoidance'], 0, 'Mediators help; they do not decide.'),
  q('n7', 'negotiation', 3, 'Using the hospital\'s posted policy to decide who gets holiday shifts applies which principle?', ['Insist on objective criteria', 'Focus on positions', 'Attack the person', 'Avoid the problem'], 0, 'Fair standards make agreements feel legitimate.'),
  q('n8', 'negotiation', 3, 'Face-negotiation theory predicts that people focused on other-face will more often:', ['Avoid or oblige to protect others\' image', 'Compete aggressively', 'Argue in public', 'Ignore relationships'], 0, 'Concern for others\' face favors indirect styles.'),
  q('n9', 'negotiation', 3, 'Why does conflict over text escalate so easily?', ['Tone is lost and ambiguous messages get read negatively', 'Texts are too long', 'Texting is synchronous', 'Texts carry more nonverbal cues'], 0, 'Lean channels strip tone.'),
  q('n10', 'negotiation', 3, 'Select all steps of principled negotiation.', ['Separate the people from the problem', 'Focus on interests, not positions', 'Invent options for mutual gain', 'Insist on objective criteria', 'Make threats early'], [0, 1, 2, 3], 'Threats are not part of principled negotiation.'),
  q('n11', 'negotiation', 3, 'Someone posts a cruel comment online they would never say in person. This illustrates:', ['The online disinhibition effect', 'Convergence', 'Integrative bargaining', 'Media richness'], 0, 'Anonymity and distance lower inhibitions.'),
  q('n12', 'negotiation', 3, 'Talking to a coworker privately instead of correcting them in front of the team is an example of:', ['Facework', 'Arbitration', 'Distributive bargaining', 'Divergence'], 0, 'Facework protects others\' public image.'),
  q('n13', 'negotiation', 4, 'The "fixed-pie bias" in negotiation refers to:', ['Assuming interests are opposed when they may be compatible', 'Splitting everything 50/50', 'Refusing to negotiate', 'Focusing on objective criteria'], 0, 'This bias hides integrative solutions.'),
];
