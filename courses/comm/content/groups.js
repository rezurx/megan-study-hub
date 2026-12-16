// Unit 8: Group Connections (Bowman ch. 8).
// What makes a small group, group development, roles and norms, groupthink, and problem solving.
import { q, card, term } from './kit.js';
import * as more from './more/groups.js';

const dynamics = {
  id: 'dynamics',
  title: 'Small groups: development, roles and norms',
  summary: 'Groups go through stages, and members play task, maintenance and sometimes self-centered roles.',
  objectives: [
    'Define a small group and a team.',
    'Describe Tuckman\'s stages of group development.',
    'Identify task, maintenance (social) and individual (self-centered) roles, and explain norms and cohesion.',
  ],
  sections: [
    {
      id: 'tuckman',
      title: 'What a group is and how it develops',
      levels: [
        `<p>A group is a few people working together on something, like building a sandcastle. At first everyone is polite, then they argue about how to build it, then they agree on a plan, then they get it done.</p>`,
        `<p>A <b>small group</b> is about 3 to 12 people who share a goal, talk with each other, and depend on each other. A <b>team</b> is a group with clear roles and a shared goal it is responsible for.</p>
         <p><b>Tuckman's stages</b>:</p>
         <ol><li><b>Forming</b>: getting to know each other; polite and unsure.</li>
         <li><b>Storming</b>: conflict over ideas and roles.</li>
         <li><b>Norming</b>: agreeing on rules and ways of working.</li>
         <li><b>Performing</b>: getting the work done well.</li>
         <li><b>Adjourning</b>: finishing and wrapping up.</li></ol>`,
        `<p>A <b>small group</b> has three to about twelve members who are <b>interdependent</b>, share a <b>common goal</b>, interact over time and see themselves as a group. Below three there is no coalition or majority; above about twelve, subgroups form and participation drops. <b>Synergy</b> is when the group achieves more than members could alone; <b>social loafing</b> is when members slack because others will pick up the work.</p>
         <p><b>Tuckman's model</b> (1965; adjourning added in 1977):</p>
         <table><tr><th>Stage</th><th>What happens</th><th>Helpful communication</th></tr>
         <tr><td><b>Forming</b></td><td>Uncertainty, politeness, testing</td><td>Introductions, clarify the goal</td></tr>
         <tr><td><b>Storming</b></td><td>Conflict over roles, leadership, ideas</td><td>Listen, manage conflict openly</td></tr>
         <tr><td><b>Norming</b></td><td>Norms and roles settle; cohesion grows</td><td>Agree on expectations, deadlines</td></tr>
         <tr><td><b>Performing</b></td><td>Productive work toward the goal</td><td>Task focus, feedback</td></tr>
         <tr><td><b>Adjourning</b></td><td>Wrap up, reflect, disband</td><td>Recognize contributions, debrief</td></tr></table>
         <p>Storming is normal and useful: groups that skip it often have hidden conflict later.</p>`,
        `<p>Tuckman's model was built from a literature review of therapy and training groups, not direct observation of work teams. Gersick's <b>punctuated equilibrium</b> model (1988) found project teams often work in one pattern until roughly the midpoint of their deadline, then make a sudden transition and change approach. Many groups cycle through stages repeatedly as membership or tasks change, so stages are best seen as tendencies.</p>`,
      ],
      remember: 'Forming, Storming, Norming, Performing, Adjourning. It rhymes, so it sticks.',
    },
    {
      id: 'roles',
      title: 'Roles, norms and cohesion',
      levels: [
        `<p>In a group, people play different parts. Someone keeps track of the plan, someone makes everyone laugh, and sometimes someone just goofs off. Groups have rules too, like "everyone gets a turn."</p>`,
        `<ul><li><b>Task roles</b> get the work done: giving ideas, finding information, summarizing.</li>
         <li><b>Maintenance</b> (social) roles keep people getting along: encouraging, easing tension, making sure everyone talks.</li>
         <li><b>Individual</b> (self-centered) roles hurt the group: blocking ideas, joking around too much, seeking attention, not helping.</li>
         <li><b>Norms</b> are the group's rules, spoken or unspoken.</li>
         <li><b>Cohesion</b> is how close and committed the group feels.</li></ul>`,
        `<p>Benne and Sheats classified member roles:</p>
         <ul><li><b>Task roles</b>: <b>initiator-contributor</b> (proposes ideas), <b>information seeker/giver</b>, <b>opinion seeker/giver</b>, <b>elaborator</b>, <b>coordinator</b>, <b>orienter</b> (summarizes, keeps on track), <b>evaluator-critic</b>, <b>recorder</b>.</li>
         <li><b>Maintenance roles</b>: <b>encourager</b>, <b>harmonizer</b> (mediates conflict), <b>compromiser</b>, <b>gatekeeper</b> (makes sure everyone gets to speak), <b>standard setter</b>, <b>follower</b>.</li>
         <li><b>Individual (self-centered) roles</b>: <b>aggressor</b>, <b>blocker</b> (stubbornly resists), <b>recognition seeker</b>, <b>dominator</b>, <b>joker</b> (playboy), <b>special interest pleader</b>, <b>help seeker</b>.</li></ul>
         <p><b>Norms</b> are shared expectations for behavior; they can be <b>explicit</b> (written ground rules) or <b>implicit</b> (unspoken, like always arriving 5 minutes early). <b>Cohesion</b> is members' attraction to and commitment to the group; moderate-to-high cohesion improves satisfaction and performance, but very high cohesion can lead to <b>groupthink</b>.</p>`,
        `<p>Role emergence research (Bormann's Minnesota studies) found leaders in leaderless groups emerge by a "method of residues": members who seem uninformed, too quiet or too bossy are eliminated as candidates first. Meta-analyses (Mullen and Copper, 1994) show cohesion relates to performance mainly through commitment to the task, and the link is stronger in small groups and when performance drives cohesion rather than the reverse.</p>`,
      ],
      remember: 'Task roles = get it Done. Maintenance roles = keep people Together. Individual roles = all about Me.',
      tryIt: 'Think of your last group project. Which roles did you play, and which role was missing?',
    },
  ],
  flashcards: [
    card('Small group', '3 to about 12 interdependent people with a shared goal who interact and see themselves as a group.'),
    card('Tuckman\'s stages', 'Forming, storming, norming, performing, adjourning.'),
    card('Storming', 'Group stage of conflict over ideas, roles and leadership.'),
    card('Task roles', 'Roles that help the group get its work done (initiator, information giver, orienter).'),
    card('Maintenance roles', 'Roles that keep relationships healthy (encourager, harmonizer, gatekeeper).'),
    card('Individual (self-centered) roles', 'Roles that serve the person over the group (blocker, dominator, joker).'),
    card('Gatekeeper', 'Maintenance role that makes sure everyone gets a chance to speak.'),
    card('Social loafing', 'Members putting in less effort because others will carry the load.'),
    card('Cohesion', 'How attracted and committed members are to the group.'),
  ],
};

const deciding = {
  id: 'deciding',
  title: 'Decision making, groupthink and leadership in groups',
  summary: 'Groups decide in different ways, can fall into groupthink, and solve problems best with a clear process.',
  objectives: [
    'Compare decision-making methods: consensus, majority vote, authority, compromise.',
    'Identify symptoms of groupthink and ways to prevent it.',
    'Apply the reflective thinking (standard agenda) process to solve problems.',
  ],
  sections: [
    {
      id: 'groupthink',
      title: 'Making decisions and avoiding groupthink',
      levels: [
        `<p>Sometimes everyone in a group agrees just to be nice, even when they think the idea is bad. That can lead to a really bad decision. It is okay to speak up.</p>`,
        `<p>Ways groups decide:</p>
         <ul><li><b>Consensus</b>: everyone agrees (or can live with it).</li>
         <li><b>Majority vote</b>: more than half decide.</li>
         <li><b>Decision by authority</b>: the leader decides, maybe after hearing ideas.</li>
         <li><b>Compromise</b>: each side gives up something.</li></ul>
         <p><b>Groupthink</b> is when a group wants to get along so much that nobody questions bad ideas.</p>`,
        `<table><tr><th>Method</th><th>Pros</th><th>Cons</th></tr>
         <tr><td><b>Consensus</b></td><td>Strong commitment, high-quality decisions</td><td>Slow; hard with large groups</td></tr>
         <tr><td><b>Majority vote</b></td><td>Fast, clear</td><td>Losing side may disengage</td></tr>
         <tr><td><b>Authority</b> (with or without input)</td><td>Efficient, clear accountability</td><td>Less buy-in; depends on one person's judgment</td></tr>
         <tr><td><b>Compromise</b></td><td>Everyone gets something</td><td>Can produce a watered-down solution</td></tr></table>
         <p><b>Groupthink</b> (Irving Janis, 1972) is the deterioration of decision quality when the desire for harmony overrides critical thinking. Symptoms:</p>
         <ul><li><b>Illusion of invulnerability</b> and of <b>unanimity</b>.</li>
         <li><b>Self-censorship</b>: members keep doubts to themselves.</li>
         <li><b>Direct pressure</b> on dissenters.</li>
         <li><b>Mindguards</b>: members shield the group from contrary information.</li>
         <li><b>Collective rationalization</b> and <b>stereotyping outsiders</b>.</li></ul>
         <p>Prevention: assign a <b>devil's advocate</b>, have the leader withhold their opinion at first, invite outside experts, break into subgroups, and hold a "second-chance" meeting before final decisions. In health care, speaking up about safety concerns (for example with "CUS" words: I am <b>C</b>oncerned, I am <b>U</b>ncomfortable, this is a <b>S</b>afety issue) counters the same pressure.</p>`,
        `<p>Janis drew on case studies (the Bay of Pigs, Pearl Harbor, Vietnam escalation); the Challenger disaster is a frequent later example. Experimental tests of the full model have produced mixed support: cohesion alone does not reliably cause groupthink, while directive leadership and insulation from outside input are stronger predictors. Related concepts include the <b>Abilene paradox</b> (Harvey), where a group collectively chooses something no individual wanted, and <b>group polarization</b>, where discussion pushes groups toward more extreme positions.</p>`,
      ],
      remember: 'Groupthink fix: Devil\'s advocate, Leader speaks last, Outside eyes, Second-chance meeting.',
    },
    {
      id: 'reflective',
      title: 'Problem solving and leadership',
      levels: [
        `<p>When a group has a problem, it helps to follow steps: figure out what the problem really is, think of lots of ideas, pick the best one, and try it.</p>`,
        `<p>The <b>reflective thinking process</b> (also called the standard agenda) is a step-by-step way to solve problems:</p>
         <ol><li>Define the problem.</li><li>Analyze it (causes, effects).</li><li>Set criteria for a good solution.</li><li>Brainstorm possible solutions.</li><li>Choose the best solution.</li><li>Put it into action and check how it works.</li></ol>
         <p><b>Brainstorming</b> means listing as many ideas as possible without judging them yet.</p>`,
        `<p>Dewey's <b>reflective thinking process</b>, adapted for groups as the <b>standard agenda</b>:</p>
         <ol><li><b>Identify and define</b> the problem (phrase it as an open question: "How can we reduce missed meds on night shift?").</li>
         <li><b>Analyze</b> the problem: causes, history, who is affected.</li>
         <li><b>Establish criteria</b> for an acceptable solution (cost, time, safety).</li>
         <li><b>Generate solutions</b>: <b>brainstorming</b> (quantity first, no criticism, build on ideas) or <b>nominal group technique</b> (members write ideas silently, share round-robin, then rank).</li>
         <li><b>Evaluate and select</b> the best solution against the criteria.</li>
         <li><b>Implement and assess</b>.</li></ol>
         <p><b>Leadership in groups</b>: designated leaders are appointed; <b>emergent</b> leaders arise from the group's interaction. Styles (Lewin): <b>autocratic</b> (leader decides; fast, good in crises), <b>democratic</b> (group participates; higher satisfaction), <b>laissez-faire</b> (hands off; works only with skilled, motivated members). <b>Shared leadership</b> means different members lead different functions.</p>`,
        `<p>Studies of brainstorming (Diehl and Stroebe, 1987) found nominal groups (individuals working alone, ideas pooled) usually generate more and better ideas than interacting groups, because of <b>production blocking</b> (waiting your turn), evaluation apprehension and social loafing. <b>Electronic brainstorming</b> reduces blocking. Hirokawa's <b>functional perspective</b> holds that decision quality depends on performing key functions (understanding the problem, setting criteria, evaluating positives and negatives of options), not on following a fixed agenda order.</p>`,
      ],
      remember: 'Reflective thinking: Define, Analyze, Criteria, Brainstorm, Choose, Act. "Do All Cats Bring Cute Animals?"',
      tryIt: 'Phrase this as a problem question for a group: "Our study group never finishes on time."',
    },
  ],
  flashcards: [
    card('Consensus', 'A decision every member agrees with or can support.'),
    card('Groupthink', 'When the desire for harmony overrides critical thinking, causing poor decisions (Janis).'),
    card('Symptoms of groupthink', 'Illusions of invulnerability and unanimity, self-censorship, pressure on dissenters, mindguards.'),
    card('Devil\'s advocate', 'A member assigned to argue against the group\'s favored idea to test it.'),
    card('Reflective thinking process', 'Define, analyze, set criteria, generate solutions, choose, implement (Dewey; standard agenda).'),
    card('Brainstorming', 'Generating many ideas without judging them, then evaluating later.'),
    card('Nominal group technique', 'Members write ideas silently, share in turn, then rank them.'),
    card('Lewin\'s leadership styles', 'Autocratic, democratic, laissez-faire.'),
  ],
};

const unit = {
  id: 'groups',
  title: 'Group Connections',
  intro: 'How small groups form and develop, the roles members play, how groups make decisions and avoid groupthink, and how to lead group problem solving.',
  lessons: [dynamics, deciding],
  glossary: [
    term('Synergy', 'When a group accomplishes more than members could alone.', 'dynamics', 'SIN-er-jee'),
    term('Social loafing', 'Reduced effort by individuals in a group.', 'dynamics'),
    term('Norms', 'Shared expectations for behavior in a group.', 'dynamics'),
    term('Cohesion', 'Members\' attraction and commitment to a group.', 'dynamics', 'koh-HEE-zhun'),
    term('Gatekeeper', 'Member who manages who gets to speak.', 'dynamics'),
    term('Blocker', 'Self-centered role that stubbornly resists group ideas.', 'dynamics'),
    term('Groupthink', 'Poor decisions caused by pressure for harmony.', 'deciding'),
    term('Mindguard', 'Member who shields the group from contrary information.', 'deciding'),
    term('Standard agenda', 'Step-by-step group problem-solving process based on Dewey.', 'deciding'),
    term('Emergent leader', 'A leader who arises from group interaction rather than appointment.', 'deciding'),
    term('Laissez-faire', 'Hands-off leadership style.', 'deciding', 'les-ay-FAIR'),
  ],
  questions: [
    q('g1', 'dynamics', 1, 'Three friends building a sandcastle together are a:', ['Small group', 'Mass audience', 'Dyad'], 0, 'A few people working toward a shared goal.'),
    q('g2', 'dynamics', 1, 'The person in a group who makes everyone feel included is helping the group:', ['Get along', 'Fail', 'Argue more'], 0, 'That is a maintenance role.'),
    q('g3', 'dynamics', 2, 'In which stage do group members argue about ideas and roles?', ['Storming', 'Forming', 'Norming', 'Adjourning'], 0, 'Storming is the conflict stage.'),
    q('g4', 'dynamics', 2, 'A new group whose members are polite and unsure of their roles is in the ___ stage.', ['Forming', 'Performing', 'Storming', 'Adjourning'], 0, 'Forming: getting to know each other.'),
    q('g5', 'dynamics', 2, 'A group agrees on deadlines and how to share work. This is:', ['Norming', 'Storming', 'Forming', 'Adjourning'], 0, 'Norming sets rules and expectations.'),
    q('g6', 'dynamics', 2, 'A member who keeps the conversation on track and summarizes progress plays a:', ['Task role', 'Maintenance role', 'Self-centered role', 'Mindguard role'], 0, 'The orienter is a task role.'),
    q('g7', 'dynamics', 2, 'A member who makes sure quiet people get a chance to talk is the:', ['Gatekeeper', 'Blocker', 'Dominator', 'Recorder'], 0, 'Gatekeeping is a maintenance role.'),
    q('g8', 'dynamics', 2, 'A member who jokes constantly and distracts the group is playing a:', ['Self-centered role', 'Task role', 'Maintenance role', 'Leadership role'], 0, 'The joker serves themselves, not the group.'),
    q('g9', 'dynamics', 3, 'A group member does almost nothing because "the others will finish it anyway." This is:', ['Social loafing', 'Synergy', 'Gatekeeping', 'Norming'], 0, 'Social loafing is reduced individual effort in groups.'),
    q('g10', 'dynamics', 3, 'Why does a small group usually have at least three members?', ['Two people form a dyad; three allows coalitions and group dynamics', 'Groups need an odd number', 'Three is the legal minimum', 'Two people cannot communicate'], 0, 'A dyad has different dynamics than a group.'),
    q('g11', 'dynamics', 3, 'Which statement about storming is accurate?', ['It is normal and can help the group work through differences', 'It means the group has failed', 'Effective groups always skip it', 'It happens only after adjourning'], 0, 'Conflict handled well builds stronger norms.'),
    q('g12', 'dynamics', 3, 'Members always arrive five minutes early, though no one ever said to. This is an:', ['Implicit norm', 'Explicit norm', 'Individual role', 'Adjourning behavior'], 0, 'Unspoken expectations are implicit norms.'),
    q('g13', 'dynamics', 3, 'Select all maintenance (social) roles.', ['Encourager', 'Harmonizer', 'Gatekeeper', 'Information giver'], [0, 1, 2], 'Information giver is a task role.'),
    q('g14', 'dynamics', 3, 'A member who stubbornly rejects every idea without offering alternatives is the:', ['Blocker', 'Harmonizer', 'Orienter', 'Compromiser'], 0, 'Blocking is a self-centered role.'),
    q('g15', 'dynamics', 3, 'A group achieves far more together than any member could alone. This is:', ['Synergy', 'Social loafing', 'Groupthink', 'Circumscribing'], 0, 'Synergy is the group bonus.'),
    q('g16', 'dynamics', 4, 'Gersick\'s punctuated equilibrium model found that project teams often:', ['Change approach suddenly around the midpoint of their deadline', 'Move smoothly through Tuckman\'s stages in order', 'Never change strategy', 'Storm only at the end'], 0, 'Teams shift at a midpoint transition.'),
    q('d1', 'deciding', 1, 'Everyone in a group agrees to a bad idea just to avoid arguing. This can lead to:', ['A bad decision', 'A perfect decision', 'More arguments'], 0, 'This is groupthink.'),
    q('d2', 'deciding', 1, 'Listing lots of ideas without judging them first is called:', ['Brainstorming', 'Voting', 'Arguing'], 0, 'Judge ideas later, not during brainstorming.'),
    q('d3', 'deciding', 2, 'A decision every member agrees with or can support is reached by:', ['Consensus', 'Majority vote', 'Decision by authority', 'Coin flip'], 0, 'Consensus means full support.'),
    q('d4', 'deciding', 2, 'Which decision method is fastest but may leave the losing side less committed?', ['Majority vote', 'Consensus', 'Brainstorming', 'Nominal group technique'], 0, 'Voting is quick but creates winners and losers.'),
    q('d5', 'deciding', 2, 'Who developed the concept of groupthink?', ['Irving Janis', 'Bruce Tuckman', 'John Dewey', 'Edward Hall'], 0, 'Janis, 1972.'),
    q('d6', 'deciding', 2, 'Members keep their doubts to themselves so they do not disrupt the group. This groupthink symptom is:', ['Self-censorship', 'Mindguarding', 'Illusion of vulnerability', 'Synergy'], 0, 'Self-censorship hides useful objections.'),
    q('d7', 'deciding', 2, 'The first step of the reflective thinking process is to:', ['Define the problem', 'Brainstorm solutions', 'Vote', 'Implement the plan'], 0, 'You cannot solve a problem you have not defined.'),
    q('d8', 'deciding', 2, 'A leader who makes decisions alone is using which style?', ['Autocratic', 'Democratic', 'Laissez-faire', 'Shared'], 0, 'Autocratic leaders decide for the group.'),
    q('d9', 'deciding', 3, 'Which is the best way to prevent groupthink?', ['Assign someone to play devil\'s advocate', 'Have the leader announce their preference first', 'Discourage outside opinions', 'Increase pressure to agree'], 0, 'Built-in disagreement tests ideas.'),
    q('d10', 'deciding', 3, 'A member hides a critical report from the group so the plan will not be questioned. This member is a:', ['Mindguard', 'Gatekeeper', 'Devil\'s advocate', 'Harmonizer'], 0, 'Mindguards shield the group from contrary information.'),
    q('d11', 'deciding', 3, 'Put the reflective thinking steps in order.', ['Define, analyze, set criteria, generate solutions, choose, implement', 'Brainstorm, define, vote, analyze, implement, set criteria', 'Choose, define, analyze, implement, set criteria, brainstorm', 'Analyze, choose, define, brainstorm, set criteria, implement'], 0, 'Dewey\'s standard agenda.'),
    q('d12', 'deciding', 3, 'In which reflective thinking step does a group decide a solution must cost under $500 and be ready in a month?', ['Establishing criteria', 'Defining the problem', 'Brainstorming', 'Implementing'], 0, 'Criteria are the standards solutions must meet.'),
    q('d13', 'deciding', 3, 'Members write ideas alone, share them one at a time, then rank them. This is:', ['Nominal group technique', 'Groupthink', 'Majority vote', 'Laissez-faire leadership'], 0, 'NGT reduces conformity pressure.'),
    q('d14', 'deciding', 3, 'Select all symptoms of groupthink.', ['Illusion of unanimity', 'Pressure on dissenters', 'Stereotyping outsiders', 'Inviting outside experts'], [0, 1, 2], 'Inviting outsiders prevents groupthink.'),
    q('d15', 'deciding', 3, 'A leader who lets a skilled team run itself with little direction uses which style?', ['Laissez-faire', 'Autocratic', 'Democratic', 'Coercive'], 0, 'Hands off: works with motivated, skilled members.'),
    q('d16', 'deciding', 4, 'Diehl and Stroebe found interacting brainstorming groups often produce fewer ideas than nominal groups mainly because of:', ['Production blocking', 'Too many devil\'s advocates', 'Excess cohesion', 'Laissez-faire leadership'], 0, 'Waiting your turn makes people forget or drop ideas.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
