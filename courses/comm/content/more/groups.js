// Unit 8, lesson 3: working in teams (virtual teams, social loafing, group presentations).
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'teams',
  title: 'Making teams work',
  summary: 'Great teams share goals, hold each other accountable, handle difficult members, and present as one voice.',
  objectives: [
    'Describe traits of effective teams and the problem of social loafing.',
    'Explain how virtual teams differ and how to make them work.',
    'Plan and deliver a group presentation in one of the standard formats.',
  ],
  sections: [
    {
      id: 'team-traits',
      title: 'Effective teams, loafing and virtual work',
      levels: [
        `<p>A good team is like a good band. Everybody plays their part, they practice together, and nobody sits back and lets the others do all the work.</p>`,
        `<p>A <b>team</b> is a group whose members work closely together toward a shared goal. Effective teams have:</p>
         <ul><li>A <b>clear goal</b> everyone understands.</li>
         <li><b>Clear roles</b> and fair division of work.</li>
         <li><b>Trust</b> and open communication.</li>
         <li><b>Accountability</b>: members follow through.</li></ul>
         <p><b>Social loafing</b> is when someone puts in less effort in a group than they would alone, because they think others will pick up the slack.</p>
         <p><b>Virtual teams</b> work through video calls, chat and shared documents instead of meeting in person.</p>`,
        `<p>Traits of effective teams (drawing on Larson and LaFasto and on Google's Project Aristotle):</p>
         <ul><li><b>Clear, elevating goal</b> and results-driven structure.</li>
         <li><b>Psychological safety</b>: members feel safe to speak up, admit mistakes and ask questions. Project Aristotle found this the top predictor of team success.</li>
         <li><b>Dependability</b>, structure and clarity, meaning of work, and impact.</li></ul>
         <p><b>Social loafing</b> rises when individual effort is not identifiable. Fixes: assign specific tasks, set deadlines, use peer evaluations, and make each person's contribution visible (for example, shared documents with names on sections).</p>
         <p><b>Virtual teams</b> face lean channels, time zones and less informal talk. Best practices: agree on norms (response times, which channel for what), turn cameras on for key meetings, over-communicate decisions in writing, and build in social time.</p>`,
        `<p>Edmondson's research on hospital teams found that better units reported more errors, because psychological safety made reporting safe, not because they made more mistakes. That reframed safety as a precondition for learning.</p>
         <p>Karau and Williams' collective effort model explains loafing: effort depends on expecting that effort matters and that the outcome is valued. Loafing shrinks when tasks are meaningful, groups are cohesive, and contributions are identifiable.</p>`,
      ],
      remember: 'Loafing loves hiding. Make every contribution visible.',
    },
    {
      id: 'group-presenting',
      title: 'Difficult members and group presentations',
      levels: [
        `<p>Sometimes a group member talks too much, never talks, or is always grumpy. A good team talks about it kindly instead of complaining behind their back.</p>
         <p>When a group gives a speech together, they plan who says what and practice together.</p>`,
        `<p>Common <b>difficult behaviors</b>: the person who dominates, the person who never contributes, the one who is always late, and the one who blocks every idea. Talk to the person privately, describe the behavior, and ask for a change.</p>
         <p><b>Group presentation formats</b>:</p>
         <ul><li><b>Symposium</b>: each member gives a short speech on one part of the topic.</li>
         <li><b>Panel discussion</b>: members discuss a topic in front of an audience, often with a moderator.</li>
         <li><b>Forum</b>: the audience asks questions and the group answers.</li></ul>`,
        `<p><b>Handling difficult members</b>: address it early, privately and specifically (a DESC script from Unit 11 works well); revisit group norms; redistribute tasks; and, as a last resort, involve the instructor or supervisor. Self-centered roles (blocker, dominator, recognition seeker, joker) from Unit 8's role lesson are what you are managing.</p>
         <p><b>Group presentation formats</b>:</p>
         <table><tr><th>Format</th><th>How it works</th></tr>
         <tr><td>Symposium</td><td>Each member presents a prepared speech on one aspect; a moderator ties them together.</td></tr>
         <tr><td>Panel discussion</td><td>Members converse informally on a topic for an audience, guided by a moderator.</td></tr>
         <tr><td>Forum</td><td>An open question-and-answer session with the audience, often following a symposium or panel.</td></tr>
         <tr><td>Team presentation</td><td>One coordinated speech with shared intro, smooth handoffs and unified slides.</td></tr></table>
         <p>Tips: use one slide template, plan transitions between speakers ("Now Maria will explain..."), rehearse as a group with a timer, and have everyone engaged while others speak.</p>`,
        `<p>Research on "bad apples" (Felps and colleagues) found a single withholding, negative or deviant member can drag down team performance more than a strong member lifts it, mainly by eroding trust and norms. Early, direct intervention is more effective than waiting.</p>
         <p>For group presentations, audiences judge coordination as a credibility cue: inconsistent visuals or abrupt handoffs lower perceived competence even when content is strong.</p>`,
      ],
      remember: 'Symposium = Separate speeches. Panel = People chatting. Forum = Floor asks questions.',
      tryIt: 'Plan the handoff sentences for a four-person group presentation on hand hygiene.',
    },
  ],
  flashcards: [
    card('Team', 'A group whose members work closely and interdependently toward a shared goal.'),
    card('Social loafing', 'Putting in less effort in a group than you would alone.'),
    card('Psychological safety', 'A shared belief that it is safe to speak up and take risks on a team.'),
    card('Virtual team', 'A team that works mainly through technology instead of face to face.'),
    card('Symposium', 'Group format where each member gives a prepared speech on one part of the topic.'),
    card('Panel discussion', 'Members discuss a topic informally in front of an audience, guided by a moderator.'),
    card('Forum', 'Open question-and-answer session between a group and its audience.'),
    card('Fixing social loafing', 'Specific tasks, visible contributions, deadlines and peer evaluations.'),
  ],
};

export const glossary = [
  term('Social loafing', 'Reduced effort when working in a group.', 'teams'),
  term('Psychological safety', 'Feeling safe to speak up and take risks in a team.', 'teams'),
  term('Symposium', 'A series of short prepared speeches by group members on one topic.', 'teams'),
  term('Forum', 'A question-and-answer session between a group and its audience.', 'teams'),
];

export const questions = [
  q('t1', 'teams', 1, 'What makes a good team?', ['Everyone does their part', 'One person does all the work', 'Nobody talks'], 0, 'Good teams share the work.'),
  q('t2', 'teams', 2, 'A group member lets everyone else do the work on a project. This is:', ['Social loafing', 'Groupthink', 'Psychological safety', 'A forum'], 0, 'Social loafing is reduced effort in a group.'),
  q('t3', 'teams', 2, 'Google\'s Project Aristotle found the top predictor of team success was:', ['Psychological safety', 'Having the smartest members', 'Meeting every day', 'Team size'], 0, 'Feeling safe to speak up mattered most.'),
  q('t4', 'teams', 2, 'Each group member gives a short prepared speech on one part of the topic. This format is a:', ['Symposium', 'Panel discussion', 'Forum', 'Brainstorm'], 0, 'Symposium = separate speeches.'),
  q('t5', 'teams', 2, 'An audience asks questions and the group answers. This is a:', ['Forum', 'Symposium', 'Panel', 'Monologue'], 0, 'A forum is open Q and A.'),
  q('t6', 'teams', 2, 'Which is the best way to reduce social loafing?', ['Assign specific tasks and make contributions visible', 'Give one grade with no tracking', 'Let the leader do everything', 'Avoid deadlines'], 0, 'Identifiable effort reduces loafing.'),
  q('t7', 'teams', 3, 'A virtual team keeps missing messages because some use email and others use group chat. The best fix is:', ['Agree on norms for which channel to use for what', 'Stop communicating', 'Only use video calls', 'Let each person choose any channel'], 0, 'Clear channel norms prevent confusion.'),
  q('t8', 'teams', 3, 'Members discuss a topic informally in front of an audience with a moderator. This is a:', ['Panel discussion', 'Symposium', 'Forum', 'Team presentation'], 0, 'Panel = people chatting.'),
  q('t9', 'teams', 3, 'One member dominates every meeting. What is the best first step?', ['Talk privately, describe the behavior, and ask for a change', 'Complain about them to the rest of the group', 'Quit the group', 'Report them to the dean'], 0, 'Address it early, privately and specifically.'),
  q('t10', 'teams', 3, 'Select all good practices for a group presentation.', ['Use one slide template', 'Plan smooth handoffs between speakers', 'Rehearse together with a timer', 'Let each person design their own slides separately'], [0, 1, 2], 'Mismatched slides look uncoordinated.'),
  q('t11', 'teams', 3, 'Edmondson found that better hospital teams reported more errors because:', ['Psychological safety made reporting safe', 'They were less skilled', 'They had more patients', 'They used lean channels'], 0, 'Safety enables learning from mistakes.'),
  q('t12', 'teams', 3, 'Social loafing is most likely when:', ['Individual effort cannot be identified', 'Each person has a named task', 'Peer evaluations are used', 'The group is small and cohesive'], 0, 'Hidden effort invites loafing.'),
  q('t13', 'teams', 4, 'Karau and Williams\' collective effort model says people work hard in groups when they:', ['Expect their effort to matter and value the outcome', 'Can hide their effort', 'Are in very large groups', 'Have no deadlines'], 0, 'Effort depends on expectancy and value.'),
];
