// Unit 10: Organizational Connections (Bowman ch. 10).
// How messages flow in organizations, organizational culture, leadership and workplace communication skills.
import { q, card, term } from './kit.js';
import * as more from './more/organizational.js';

const flow = {
  id: 'org-flow',
  title: 'How organizations communicate',
  summary: 'Messages move up, down and across an organization through formal and informal channels, shaped by its culture.',
  objectives: [
    'Describe downward, upward and horizontal communication and the grapevine.',
    'Summarize major approaches to organizations: classical, human relations, human resources and systems.',
    'Explain organizational culture and socialization.',
  ],
  sections: [
    {
      id: 'directions',
      title: 'Message flow: up, down, across and the grapevine',
      levels: [
        `<p>At a job, the boss tells workers what to do (down). Workers tell the boss what is happening (up). Coworkers talk to each other (across). And sometimes news spreads through gossip, called the grapevine.</p>`,
        `<p>An <b>organization</b> is a group of people working together toward shared goals, with structure and roles (a hospital, a school, a business).</p>
         <ul><li><b>Downward</b> communication goes from managers to employees: instructions, policies, feedback.</li>
         <li><b>Upward</b> communication goes from employees to managers: reports, concerns, ideas.</li>
         <li><b>Horizontal</b> (lateral) communication goes between coworkers at the same level.</li>
         <li><b>Formal</b> communication follows official channels. <b>Informal</b> communication, including the <b>grapevine</b>, spreads through personal networks.</li></ul>`,
        `<p><b>Organizational communication</b> is the sending and receiving of messages that create and maintain an organization.</p>
         <table><tr><th>Direction</th><th>Purpose</th><th>Common problems</th></tr>
         <tr><td><b>Downward</b></td><td>Job instructions, rationale, policies, performance feedback</td><td>Overload, distortion as messages pass through layers</td></tr>
         <tr><td><b>Upward</b></td><td>Reports, problems, suggestions, feedback on morale</td><td>Fear of punishment leads to filtering bad news</td></tr>
         <tr><td><b>Horizontal</b></td><td>Coordinating tasks, solving problems, support</td><td>Territoriality, competition between departments</td></tr></table>
         <p>The <b>grapevine</b> is the informal network. It is fast and often surprisingly accurate (studies estimate around 75% to 90% for non-controversial information), but it spreads rumors when official information is missing. Leaders reduce harmful rumors by sharing information early and honestly.</p>
         <p>In health care, structured tools improve these flows. <b>SBAR</b> (Situation, Background, Assessment, Recommendation) makes upward communication to a provider clear and complete; standardized <b>handoffs</b> improve horizontal communication between shifts.</p>`,
        `<p>Research on <b>upward distortion</b> (Roberts and O'Reilly) found subordinates who distrust superiors or want promotion filter unfavorable information. In hospitals, studies of <b>speaking up</b> and <b>voice</b> show that perceived psychological safety and leader inclusiveness (Nembhard and Edmondson, 2006) predict whether staff report errors, which links organizational communication directly to patient safety. The Joint Commission has repeatedly identified communication failures as a leading root cause of sentinel events.</p>`,
      ],
      remember: 'SBAR: Situation, Background, Assessment, Recommendation. Clear upward talk in four steps.',
    },
    {
      id: 'approaches',
      title: 'Approaches to organizations and organizational culture',
      levels: [
        `<p>Some workplaces treat workers like parts of a machine. Better workplaces care about people's feelings and ideas. Every workplace also has its own "personality," called its culture.</p>`,
        `<p>Ways people have thought about organizations:</p>
         <ul><li><b>Classical</b>: the organization is a machine; focus on rules, efficiency and hierarchy.</li>
         <li><b>Human relations</b>: workers are people with feelings; happy workers do better work.</li>
         <li><b>Human resources</b>: workers have valuable ideas; involve them in decisions.</li>
         <li><b>Systems</b>: the organization is like a living body where all parts affect each other.</li></ul>
         <p><b>Organizational culture</b> is the shared values, stories and habits of a workplace: "how we do things here."</p>`,
        `<table><tr><th>Approach</th><th>Key idea</th><th>Communication focus</th></tr>
         <tr><td><b>Classical</b> (Taylor's scientific management, Weber's bureaucracy, Fayol)</td><td>Efficiency, division of labor, clear hierarchy</td><td>Downward, formal, task-focused</td></tr>
         <tr><td><b>Human relations</b> (Hawthorne studies, Mayo)</td><td>Attention and social needs affect productivity</td><td>Interpersonal, attention to morale</td></tr>
         <tr><td><b>Human resources</b> (McGregor\'s Theory X and Y)</td><td>Employees are capable contributors</td><td>Upward and participative</td></tr>
         <tr><td><b>Systems</b></td><td>Interdependent parts within an environment</td><td>Feedback loops, all directions</td></tr></table>
         <p><b>Theory X</b> managers assume workers dislike work and need control; <b>Theory Y</b> managers assume workers are motivated and seek responsibility.</p>
         <p><b>Organizational culture</b> is the shared values, beliefs, rituals, stories, heroes and language of an organization. You see it in how people dress, what gets celebrated, who eats lunch together and what stories get told to new hires. <b>Organizational socialization</b> is how newcomers learn the culture: <b>anticipatory</b> (before joining, like clinicals), <b>encounter</b> (first days, orientation), and <b>metamorphosis</b> (becoming an insider).</p>`,
        `<p>The Hawthorne studies (1924 to 1932) are often summarized as "workers improve when observed," but reanalyses (Levitt and List, 2011) found the original lighting data showed little such effect; the lasting contribution was attention to informal groups and norms. Schein's three levels of culture (artifacts, espoused values, basic underlying assumptions) and Pacanowsky and O'Donnell-Trujillo's performance approach treat culture as something organizations <b>are</b>, not something they simply <b>have</b>, which complicates leaders' attempts to engineer it.</p>`,
      ],
      remember: 'Theory X = eXternal control needed. Theory Y = Yes, workers want to contribute.',
    },
  ],
  flashcards: [
    card('Downward communication', 'Messages from managers to employees: instructions, policies, feedback.'),
    card('Upward communication', 'Messages from employees to managers: reports, concerns, suggestions.'),
    card('Horizontal communication', 'Messages between coworkers at the same level, for coordination.'),
    card('Grapevine', 'Informal communication network; fast, often fairly accurate, but spreads rumors.'),
    card('SBAR', 'Situation, Background, Assessment, Recommendation: a structured handoff and reporting tool.'),
    card('Human relations approach', 'Workers\' social needs and morale affect productivity (Hawthorne studies).'),
    card('Theory X vs Theory Y', 'X: workers need control. Y: workers are motivated and seek responsibility (McGregor).'),
    card('Organizational culture', 'Shared values, stories, rituals and language: "how we do things here."'),
    card('Organizational socialization', 'How newcomers learn the culture: anticipatory, encounter, metamorphosis.'),
  ],
};

const leading = {
  id: 'leading',
  title: 'Leadership and workplace communication',
  summary: 'Leaders influence through communication. Good workplace communicators give clear feedback, run good meetings and stay professional.',
  objectives: [
    'Distinguish leadership from management and compare leadership styles.',
    'Describe transformational and servant leadership.',
    'Apply skills for feedback, meetings, professional email and interviews.',
  ],
  sections: [
    {
      id: 'styles',
      title: 'Leadership approaches',
      levels: [
        `<p>A leader is someone who helps a group move toward a goal. Some leaders give orders. Some ask everyone for ideas. The best leaders make people feel inspired to do their best.</p>`,
        `<ul><li><b>Leadership</b> is influencing others toward a goal. <b>Management</b> is planning and organizing the work.</li>
         <li><b>Transformational</b> leaders inspire people with a vision and help them grow.</li>
         <li><b>Transactional</b> leaders use rewards and consequences to get tasks done.</li>
         <li><b>Servant</b> leaders put their team's needs first.</li>
         <li><b>Situational</b> leaders change their style depending on how ready the team is.</li></ul>`,
        `<p><b>Leadership</b> is the communication process of influencing others toward shared goals; <b>management</b> focuses on planning, organizing and controlling resources. A person can manage without leading, or lead without a title.</p>
         <ul><li><b>Trait approach</b>: early research looked for traits of born leaders (intelligence, confidence); traits alone predict leadership weakly.</li>
         <li><b>Style approach</b>: Lewin's <b>autocratic, democratic, laissez-faire</b> (Unit 8); later task-oriented vs relationship-oriented styles.</li>
         <li><b>Situational leadership</b> (Hersey and Blanchard): match <b>directing, coaching, supporting or delegating</b> to followers' competence and commitment. A new grad nurse may need directing; an experienced charge nurse, delegating.</li>
         <li><b>Transactional leadership</b>: exchanges (rewards for performance), monitoring and correcting.</li>
         <li><b>Transformational leadership</b> (Burns; Bass): the four I's: <b>idealized influence</b> (role model), <b>inspirational motivation</b> (vision), <b>intellectual stimulation</b> (challenge assumptions) and <b>individualized consideration</b> (mentoring).</li>
         <li><b>Servant leadership</b> (Greenleaf): leading by serving others' growth and well-being.</li></ul>
         <p>Leaders draw on <b>power</b> (French and Raven, more in Unit 11): legitimate, reward, coercive, expert and referent.</p>`,
        `<p>Meta-analyses (Judge and Piccolo, 2004) found transformational leadership correlates with follower satisfaction and leader effectiveness, but contingent reward (transactional) also performs well, and the two often coexist. Critics argue the transformational construct blends causes and effects and can romanticize leaders. In nursing, the Magnet Recognition Program lists transformational leadership as a core component, linking it to retention and patient outcomes.</p>`,
      ],
      remember: 'Transformational four I\'s: Influence (idealized), Inspiration, Intellectual stimulation, Individual consideration.',
    },
    {
      id: 'workplace-skills',
      title: 'Feedback, meetings and professional messages',
      levels: [
        `<p>At work, it helps to be clear and polite. Say what went well and what to fix. In meetings, stick to the plan. In emails, use a clear subject and check your spelling.</p>`,
        `<ul><li>Good <b>feedback</b> is specific, timely and about behavior, not personality.</li>
         <li>Good <b>meetings</b> have an agenda, start and end on time, and end with who will do what.</li>
         <li>Professional <b>emails</b> have a clear subject line, a greeting, a short message and a signature.</li>
         <li>In a <b>job interview</b>, prepare answers, ask questions, and follow up with a thank-you.</li></ul>`,
        `<p><b>Giving feedback</b>: describe specific behavior and its impact, then invite a response or plan. One model is <b>SBI</b>: <b>S</b>ituation, <b>B</b>ehavior, <b>I</b>mpact ("During report today [S], you skipped the allergy section [B], which nearly led to a med error [I]"). Avoid the "compliment sandwich" when it hides the real message. <b>Receiving feedback</b>: listen, ask clarifying questions, thank the person, decide what to act on.</p>
         <p><b>Meetings</b>: share an agenda beforehand, assign a facilitator and note taker, keep to time, and close with <b>action items</b> (who, what, by when).</p>
         <p><b>Professional email</b>: specific subject line, appropriate greeting, purpose in the first sentence, short paragraphs, clear request, professional signature, and proofreading. Assume anything written can be forwarded. Never include patient identifiers in unsecured messages.</p>
         <p><b>Interviews</b> (see also Appendix B in your book): research the organization, prepare stories using <b>STAR</b> (<b>S</b>ituation, <b>T</b>ask, <b>A</b>ction, <b>R</b>esult) for behavioral questions ("Tell me about a time you handled conflict"), prepare your own questions, and send a thank-you within a day.</p>`,
        `<p>Research on feedback (Kluger and DeNisi's 1996 meta-analysis) found that about a third of feedback interventions actually lowered performance, mostly when feedback shifted attention to the self (praise or criticism of the person) rather than the task. Behavioral interview questions have higher predictive validity than unstructured interviews (Schmidt and Hunter), which is why structured, STAR-style answers have become standard in health care hiring.</p>`,
      ],
      remember: 'STAR for interview stories: Situation, Task, Action, Result.',
      tryIt: 'Write a STAR answer to "Tell me about a time you worked on a team that had a problem."',
    },
  ],
  flashcards: [
    card('Leadership vs management', 'Leadership: influencing people toward goals. Management: planning and organizing resources.'),
    card('Transformational leadership', 'Inspires followers with vision and develops them: the four I\'s (Bass).'),
    card('Transactional leadership', 'Uses rewards and corrections in exchange for performance.'),
    card('Servant leadership', 'Leading by putting followers\' growth and needs first (Greenleaf).'),
    card('Situational leadership', 'Matching directing, coaching, supporting or delegating to followers\' readiness.'),
    card('SBI feedback model', 'Situation, Behavior, Impact.'),
    card('Action items', 'Meeting outcomes stating who will do what by when.'),
    card('STAR method', 'Situation, Task, Action, Result: structure for behavioral interview answers.'),
  ],
};

const unit = {
  id: 'organizational',
  title: 'Organizational Connections',
  intro: 'How messages travel through workplaces, how thinking about organizations has changed, what organizational culture is, and the leadership and professional skills that help you thrive at work.',
  lessons: [flow, leading],
  glossary: [
    term('Organizational communication', 'Messages that create and maintain an organization.', 'org-flow'),
    term('Grapevine', 'The informal communication network.', 'org-flow'),
    term('SBAR', 'Situation, Background, Assessment, Recommendation.', 'org-flow', 'ESS-bar'),
    term('Bureaucracy', 'Organization based on rules, hierarchy and specialized roles (Weber).', 'org-flow', 'byoo-ROK-ruh-see'),
    term('Hawthorne studies', 'Research that led to the human relations approach.', 'org-flow'),
    term('Organizational culture', 'An organization\'s shared values, stories and practices.', 'org-flow'),
    term('Socialization', 'How newcomers learn an organization\'s culture.', 'org-flow'),
    term('Transformational leadership', 'Leadership that inspires and develops followers.', 'leading'),
    term('Servant leadership', 'Leadership focused on serving followers.', 'leading'),
    term('Action item', 'A task assigned in a meeting with an owner and deadline.', 'leading'),
    term('STAR', 'Situation, Task, Action, Result interview answer format.', 'leading'),
  ],
  questions: [
    q('o1', 'org-flow', 1, 'A boss telling workers about a new rule is communication going:', ['Down', 'Up', 'Sideways'], 0, 'From managers to employees is downward.'),
    q('o2', 'org-flow', 1, 'Gossip that spreads around a workplace is called the:', ['Grapevine', 'Agenda', 'Hierarchy'], 0, 'The grapevine is the informal network.'),
    q('o3', 'org-flow', 2, 'A nurse reporting a safety concern to the nurse manager is:', ['Upward communication', 'Downward communication', 'Horizontal communication', 'The grapevine'], 0, 'From employee to manager.'),
    q('o4', 'org-flow', 2, 'Two nurses on the same unit coordinating breaks is:', ['Horizontal communication', 'Upward communication', 'Downward communication', 'Mass communication'], 0, 'Same-level communication is horizontal (lateral).'),
    q('o5', 'org-flow', 2, 'What does SBAR stand for?', ['Situation, Background, Assessment, Recommendation', 'Safety, Behavior, Action, Response', 'Summary, Body, Argument, Review', 'Source, Barrier, Audience, Result'], 0, 'SBAR structures reports to providers.'),
    q('o6', 'org-flow', 2, 'Which approach treated organizations like machines focused on efficiency?', ['Classical', 'Human relations', 'Systems', 'Human resources'], 0, 'Taylor, Weber and Fayol.'),
    q('o7', 'org-flow', 2, 'The Hawthorne studies led to which approach?', ['Human relations', 'Classical', 'Bureaucracy', 'Theory X'], 0, 'Attention to workers\' social needs.'),
    q('o8', 'org-flow', 2, 'The shared values, stories and practices of a workplace are its:', ['Organizational culture', 'Hierarchy', 'Grapevine', 'Agenda'], 0, '"How we do things here."'),
    q('o9', 'org-flow', 3, 'Employees afraid of punishment often filter bad news before passing it to supervisors. This is a common problem with:', ['Upward communication', 'Downward communication', 'Horizontal communication', 'Organizational culture'], 0, 'Upward distortion hides problems.'),
    q('o10', 'org-flow', 3, 'When official information is missing, the grapevine tends to:', ['Fill the gap with rumors', 'Stop completely', 'Become slower', 'Become more formal'], 0, 'Share information early to reduce rumors.'),
    q('o11', 'org-flow', 3, 'A manager believes employees dislike work and must be closely watched. This is:', ['Theory X', 'Theory Y', 'Servant leadership', 'Systems approach'], 0, 'McGregor\'s Theory X.'),
    q('o12', 'org-flow', 3, 'The systems approach sees an organization as:', ['Interdependent parts that affect each other within an environment', 'A machine with replaceable parts', 'A collection of unrelated individuals', 'A strict chain of command only'], 0, 'Change one part and others are affected.'),
    q('o13', 'org-flow', 3, 'Nursing students learning hospital norms during clinicals before being hired is which socialization phase?', ['Anticipatory', 'Encounter', 'Metamorphosis', 'Adjourning'], 0, 'Anticipatory socialization happens before joining.'),
    q('o14', 'org-flow', 3, 'Select all parts of SBAR.', ['Situation', 'Background', 'Assessment', 'Recommendation', 'Blame'], [0, 1, 2, 3], 'SBAR has four parts.'),
    q('o15', 'org-flow', 3, 'In SBAR, "I think the patient needs to be seen now and may need a chest X-ray" is the:', ['Recommendation', 'Situation', 'Background', 'Assessment'], 0, 'Recommendation states what you want done.'),
    q('o16', 'org-flow', 4, 'Reanalysis of the original Hawthorne lighting data suggested:', ['The "observation effect" was much weaker than the popular story claims', 'Lighting was the main cause of productivity', 'Workers were never observed', 'The studies were never conducted'], 0, 'Levitt and List found little evidence for the famous effect.'),
    q('l1', 'leading', 1, 'A leader is someone who:', ['Helps a group move toward a goal', 'Always yells the loudest', 'Never listens to others'], 0, 'Leadership is influence toward a goal.'),
    q('l2', 'leading', 1, 'A good meeting usually:', ['Has a plan and ends on time', 'Has no plan', 'Lasts as long as possible'], 0, 'Agendas and time limits keep meetings useful.'),
    q('l3', 'leading', 2, 'A leader who inspires people with a vision and helps them grow is:', ['Transformational', 'Transactional', 'Laissez-faire', 'Autocratic'], 0, 'Transformational leaders inspire and develop.'),
    q('l4', 'leading', 2, 'A leader who offers bonuses for meeting targets is mainly using:', ['Transactional leadership', 'Servant leadership', 'Transformational leadership', 'Laissez-faire leadership'], 0, 'Exchanges of rewards for performance.'),
    q('l5', 'leading', 2, 'A leader who focuses first on the team\'s needs and growth is a:', ['Servant leader', 'Autocratic leader', 'Transactional leader', 'Bureaucratic leader'], 0, 'Greenleaf\'s servant leadership.'),
    q('l6', 'leading', 2, 'Good feedback is:', ['Specific, timely and about behavior', 'Vague and delayed', 'About personality', 'Only positive'], 0, 'Specific behavior feedback is actionable.'),
    q('l7', 'leading', 2, 'Which email subject line is most professional?', ['"Question about Friday\'s clinical schedule"', '"hey"', '"URGENT!!!!"', '"(no subject)"'], 0, 'Specific subject lines help the reader.'),
    q('l8', 'leading', 2, 'Meeting outcomes that state who will do what by when are:', ['Action items', 'Agendas', 'Minutes only', 'Norms'], 0, 'Action items create accountability.'),
    q('l9', 'leading', 3, 'Which is the difference between leadership and management?', ['Leadership influences people toward goals; management plans and organizes resources', 'They are identical', 'Management requires no communication', 'Leadership always requires a title'], 0, 'You can lead without a title.'),
    q('l10', 'leading', 3, 'A charge nurse gives step-by-step direction to a brand-new graduate but delegates to an experienced nurse. This fits:', ['Situational leadership', 'Laissez-faire leadership', 'Theory X', 'Trait approach'], 0, 'Match style to follower readiness.'),
    q('l11', 'leading', 3, 'Which is an SBI feedback statement?', ['"In today\'s huddle, you interrupted Maria twice, and she stopped sharing ideas."', '"You\'re rude."', '"Great job, but you\'re bad at meetings, but nice shoes."', '"Everyone thinks you need to improve."'], 0, 'Situation, Behavior, Impact.'),
    q('l12', 'leading', 3, 'In a behavioral interview, "Tell me about a time you made a mistake" is best answered with:', ['A STAR story', 'A one-word answer', 'A story that blames coworkers', 'A refusal to answer'], 0, 'Situation, Task, Action, Result.'),
    q('l13', 'leading', 3, 'Select all of the transformational leader\'s "four I\'s."', ['Idealized influence', 'Inspirational motivation', 'Intellectual stimulation', 'Individualized consideration', 'Intimidation'], [0, 1, 2, 3], 'Intimidation is not part of it.'),
    q('l14', 'leading', 3, 'Why should you assume a work email may be forwarded?', ['Written messages are permanent and can reach unintended readers', 'Emails disappear after reading', 'Forwarding is illegal', 'Only managers read email'], 0, 'Write as if anyone might read it.'),
    q('l15', 'leading', 3, 'When receiving critical feedback, the best first response is to:', ['Listen, ask clarifying questions and thank the person', 'Defend yourself immediately', 'Criticize them back', 'Ignore it'], 0, 'Understand it first, then decide what to act on.'),
    q('l16', 'leading', 4, 'Kluger and DeNisi\'s meta-analysis found feedback sometimes lowers performance, especially when it:', ['Shifts attention to the self rather than the task', 'Is specific about the task', 'Is given promptly', 'Includes a plan'], 0, 'Person-focused feedback can backfire.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
