// Unit 1, lesson 3: why communication matters (needs it meets, the field, careers).
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'why-matters',
  title: 'Why communication matters',
  summary: 'Communication meets our physical, identity, social and practical needs, and it is the skill employers ask for most.',
  objectives: [
    'Name the four kinds of needs communication meets and give an example of each.',
    'Explain why communication is studied as a field and what its main areas are.',
    'Describe why employers and health care settings rank communication skills so highly.',
  ],
  sections: [
    {
      id: 'needs',
      title: 'The needs communication meets',
      levels: [
        `<p>People need to talk to each other almost as much as they need food. Talking helps us feel safe, feel loved, know who we are, and get things done, like ordering lunch.</p>
         <p>When people are left alone for a long time, they feel sad and can even get sick.</p>`,
        `<p>Communication meets four big kinds of needs:</p>
         <ul><li><b>Physical needs</b>: talking with others helps our health. Lonely people get sick more often.</li>
         <li><b>Identity needs</b>: we learn who we are from how others talk to us.</li>
         <li><b>Social needs</b>: we build friendships and relationships through communication.</li>
         <li><b>Practical (instrumental) needs</b>: we use communication to get everyday jobs done, like asking for directions or applying for a job.</li></ul>`,
        `<table><tr><th>Need</th><th>What it means</th><th>Example</th></tr>
         <tr><td><b>Physical</b></td><td>Social contact supports health; isolation raises stress and illness risk.</td><td>Patients with strong support networks often recover faster.</td></tr>
         <tr><td><b>Identity</b></td><td>Our sense of self is built and confirmed through interaction (see reflected appraisals in Unit 2).</td><td>A coach calling you "a natural leader" shapes how you see yourself.</td></tr>
         <tr><td><b>Social / relational</b></td><td>We start, keep and end relationships through communication.</td><td>Checking in on a friend after a hard week.</td></tr>
         <tr><td><b>Practical / instrumental</b></td><td>Getting tasks done: informing, asking, persuading, coordinating.</td><td>Calling the pharmacy to refill a prescription.</td></tr></table>
         <p>Maslow's hierarchy is a handy link: communication helps meet needs from safety up through belonging, esteem and self-actualization.</p>`,
        `<p>Research on social isolation finds health effects comparable to well-known risk factors; meta-analyses by Holt-Lunstad and colleagues linked weak social ties to higher mortality. That gives the "physical needs" claim real teeth.</p>
         <p>Identity needs connect to symbolic interactionism (Mead, Cooley): the self is a social product. Instrumental and relational goals often run at once in one message, and much of communication competence is managing that tension, such as asking a favor (instrumental) without hurting the friendship (relational).</p>`,
      ],
      remember: 'P.I.S.P. "Please Include Some People": Physical, Identity, Social, Practical.',
      tryIt: 'Think about yesterday. Find one conversation that met each of the four needs.',
    },
    {
      id: 'field',
      title: 'Communication as a field and a career skill',
      levels: [
        `<p>Some people study communication in college, the same way others study science or math. They learn how people talk, listen and get along.</p>
         <p>Bosses love workers who explain things clearly and listen well.</p>`,
        `<p><b>Communication studies</b> is an academic field that looks at how people create meaning in many settings: one on one, in groups, at work, in public speeches and through media.</p>
         <p>Employers say communication skills (speaking, writing, listening and teamwork) are among the top things they want in new hires. In health care, clear communication helps prevent mistakes.</p>`,
        `<p>Communication has deep roots: <b>rhetoric</b> (the art of persuasion) was studied by Aristotle in ancient Greece. Today the field includes several main areas:</p>
         <ul><li><b>Interpersonal</b> communication (relationships)</li>
         <li><b>Small group</b> and <b>organizational</b> communication</li>
         <li><b>Intercultural</b> communication</li>
         <li><b>Public speaking and rhetoric</b></li>
         <li><b>Mass and mediated</b> communication (including social media)</li>
         <li><b>Health</b> communication</li></ul>
         <p>Employer surveys, such as those by the National Association of Colleges and Employers, consistently rank communication and teamwork near the top of desired skills. In hospitals, breakdowns in communication during handoffs are a leading contributor to serious errors, which is why tools like <b>SBAR</b> (Situation, Background, Assessment, Recommendation) exist.</p>`,
        `<p>The field split from English departments in 1914 when speech teachers formed what became the National Communication Association. It draws on both social science methods (surveys, experiments, content analysis) and humanistic or critical methods (rhetorical criticism, cultural studies).</p>
         <p>The Joint Commission has long cited communication failures as a top root cause of sentinel events, driving standardized handoff protocols. That is an applied example of the transactional model: structure reduces noise and builds shared meaning.</p>`,
      ],
      remember: 'Rhetoric is the oldest part of the field: Aristotle was doing communication studies 2,300 years ago.',
    },
  ],
  flashcards: [
    card('Physical needs', 'Communication supports health; social isolation raises stress and illness risk.'),
    card('Identity needs', 'We learn and confirm who we are through how others communicate with us.'),
    card('Social (relational) needs', 'We start, maintain and end relationships through communication.'),
    card('Practical (instrumental) needs', 'Using communication to get everyday tasks done.'),
    card('Rhetoric', 'The study and art of persuasive speaking and writing; studied by Aristotle.'),
    card('Communication studies', 'The academic field that studies how people create meaning across interpersonal, group, organizational, intercultural, public and mediated settings.'),
    card('SBAR', 'A structured handoff tool: Situation, Background, Assessment, Recommendation.'),
    card('Instrumental vs relational goals', 'Instrumental: get the task done. Relational: protect or build the relationship. Many messages have both.'),
  ],
};

export const glossary = [
  term('Identity needs', 'Needs for a sense of self that communication helps meet.', 'why-matters'),
  term('Instrumental needs', 'Practical, task-related needs met through communication.', 'why-matters'),
  term('Rhetoric', 'The art and study of persuasion.', 'why-matters'),
  term('SBAR', 'Situation, Background, Assessment, Recommendation: a structured handoff format.', 'why-matters'),
];

export const questions = [
  q('m1', 'why-matters', 1, 'Why do people need to talk with others?', ['To feel safe, loved and get things done', 'Only to pass tests', 'Talking is never needed'], 0, 'Communication meets many needs, from health to friendship to everyday tasks.'),
  q('m2', 'why-matters', 2, 'Calling a store to ask if they have a part in stock meets which need?', ['Practical (instrumental)', 'Identity', 'Physical', 'Social'], 0, 'Getting a task done is a practical or instrumental need.'),
  q('m3', 'why-matters', 2, 'Research linking loneliness to poorer health supports which need?', ['Physical', 'Practical', 'Identity', 'Semantic'], 0, 'Social contact affects physical health.'),
  q('m4', 'why-matters', 2, 'A teacher tells you that you are a strong writer, and you start to see yourself that way. Which need is this?', ['Identity', 'Physical', 'Practical', 'Instrumental'], 0, 'We build our self-concept through how others communicate with us.'),
  q('m5', 'why-matters', 2, 'Texting a friend "thinking of you, hope your test went well" mainly meets which need?', ['Social (relational)', 'Practical', 'Physical', 'Semantic'], 0, 'Keeping up relationships is a social or relational need.'),
  q('m6', 'why-matters', 2, 'Which ancient thinker is most linked to the study of rhetoric?', ['Aristotle', 'Shannon', 'Maslow', 'Schramm'], 0, 'Aristotle wrote the Rhetoric, a foundational work on persuasion.'),
  q('m7', 'why-matters', 3, 'Select all the areas that are part of communication studies.', ['Interpersonal', 'Organizational', 'Intercultural', 'Mass and mediated', 'Organic chemistry'], [0, 1, 2, 3], 'Chemistry is not a communication area; the others are.'),
  q('m8', 'why-matters', 3, 'Asking a coworker to cover your shift while also wanting them to still like you involves:', ['Both an instrumental and a relational goal', 'Only an identity need', 'Only a physical need', 'Neither goal'], 0, 'Most messages juggle getting something done and protecting the relationship.'),
  q('m9', 'why-matters', 3, 'Why do hospitals use structured formats like SBAR?', ['To reduce noise and missing information during handoffs', 'To make reports longer', 'To avoid talking to patients', 'Because it is required by grammar rules'], 0, 'Structure helps the next caregiver get the same meaning the sender intended.'),
  q('m10', 'why-matters', 3, 'Employer surveys usually rank communication skills:', ['Near the top of the skills they want', 'Below every technical skill', 'As unimportant after college', 'Only for sales jobs'], 0, 'Communication and teamwork are consistently among the most wanted skills.'),
  q('m11', 'why-matters', 3, 'Which statement best links communication to Maslow\'s hierarchy?', ['Communication helps meet needs from safety to belonging to esteem', 'Communication only meets the top level', 'Maslow said communication is unnecessary', 'Communication only meets bodily needs'], 0, 'Communication helps with many levels of need.'),
  q('m12', 'why-matters', 4, 'Symbolic interactionism (Mead) is most connected to which need?', ['Identity needs', 'Instrumental needs', 'Physical needs', 'Channel needs'], 0, 'Symbolic interactionism says the self is built through social interaction.'),
];
