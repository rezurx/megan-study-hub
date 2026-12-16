// Unit 3: Understanding Communities and Contexts (Bowman ch. 3).
// The contexts of communication, communities and co-cultures, identity, and communication ethics.
import { q, card, term } from './kit.js';
import * as more from './more/contexts.js';

const contexts = {
  id: 'levels',
  title: 'The contexts of communication',
  summary: 'Communication happens at different scales, from talking to yourself to reaching millions. Each has its own rules.',
  objectives: [
    'Name and describe the main contexts of communication.',
    'Explain how the number of people and the setting change communication.',
    'Describe what a community is and how communication builds it.',
  ],
  sections: [
    {
      id: 'contexts-list',
      title: 'From intrapersonal to mass communication',
      levels: [
        `<p>You talk to yourself in your head. You talk with one friend. You talk in a group project. You give a speech to the class. All of these are communication, just with different numbers of people.</p>`,
        `<ul><li><b>Intrapersonal</b>: communicating with yourself (self-talk, thinking through a decision).</li>
         <li><b>Interpersonal</b>: between two people, usually in a relationship (a friend, a patient).</li>
         <li><b>Small group</b>: about 3 to 12 people working together, like a study group.</li>
         <li><b>Organizational</b>: in workplaces and institutions, like a hospital.</li>
         <li><b>Public</b>: one speaker to an audience, like a speech.</li>
         <li><b>Mass and mediated</b>: messages sent through media to large audiences (TV, social media).</li>
         <li><b>Intercultural</b>: between people of different cultures. This can happen in any of the others.</li></ul>`,
        `<table><tr><th>Context</th><th>Key features</th><th>Example</th></tr>
         <tr><td><b>Intrapersonal</b></td><td>Internal dialogue; shapes self-concept and perception</td><td>Self-talk before an exam</td></tr>
         <tr><td><b>Interpersonal</b></td><td>Two people (a <b>dyad</b>); interdependent; personal and relational</td><td>Nurse and patient at the bedside</td></tr>
         <tr><td><b>Small group</b></td><td>3 to about 12 members; shared goal; members influence each other</td><td>A care team huddle</td></tr>
         <tr><td><b>Organizational</b></td><td>Hierarchy, formal and informal networks, roles</td><td>Hospital policies, shift reports</td></tr>
         <tr><td><b>Public</b></td><td>One to many; more planned; limited feedback</td><td>A class speech</td></tr>
         <tr><td><b>Mass/mediated</b></td><td>Through technology; large, often unseen audience; delayed feedback</td><td>A health department social media post</td></tr></table>
         <p>As the number of people grows, communication tends to become more <b>formal</b>, more <b>planned</b>, and feedback becomes <b>more limited and delayed</b>. <b>Intercultural</b> communication cuts across every context.</p>`,
        `<p>Contexts are a teaching convenience, not hard boundaries: a hospital team meeting is small group, organizational and possibly intercultural at once. Some scholars (for example in the "communication as constitutive of organization" or CCO school) argue organizations exist only as ongoing communication, collapsing the line between interpersonal and organizational. Network approaches replace contexts with patterns of ties: who talks to whom, how often, and through which media.</p>`,
      ],
      remember: 'Contexts grow in size: Me (intrapersonal), We two (interpersonal), Small crew (group), Workplace (organizational), Crowd (public), Everyone (mass).',
    },
    {
      id: 'communities',
      title: 'Communities and co-cultures',
      levels: [
        `<p>A community is a group of people who feel like they belong together, like your church, your class or your town. People in a community often share ways of talking, like inside jokes.</p>`,
        `<ul><li>A <b>community</b> is a group with shared identity, values or goals, held together by communication. It can be a neighborhood, a school or an online fan group.</li>
         <li>A <b>co-culture</b> is a smaller group inside a larger culture with its own ways of communicating, like nurses, gamers or people from a certain region.</li>
         <li>Communities have <b>norms</b>: unwritten rules about how to talk and act.</li></ul>`,
        `<p>A <b>community</b> is a group of people bound by shared identity, interests, place or practices, created and maintained through communication: shared stories, rituals, slang and norms. A <b>speech community</b> shares rules for using and interpreting language (for example, medical staff share abbreviations and handoff routines).</p>
         <ul><li><b>Co-cultures</b> are groups within a dominant culture whose members share distinct communication practices (based on ethnicity, religion, age, profession, region, ability or sexual orientation).</li>
         <li><b>In-groups</b> are groups we belong to; <b>out-groups</b> are groups we do not. We tend to favor in-group members, which can lead to bias.</li>
         <li><b>Code-switching</b> is shifting language or style to fit different communities, such as speaking one way at home and another at work.</li>
         <li><b>Online communities</b> form around shared interests rather than place, with their own norms and identities.</li></ul>
         <p>Identity is <b>multiple</b> and <b>intersectional</b>: a person is never only a nursing student but also a sister, a Tennessean, a person of faith and more, and which identity is <b>salient</b> depends on the context.</p>`,
        `<p>Social identity theory (Tajfel and Turner) explains in-group favoritism as a way people maintain positive self-esteem through group membership; even arbitrary "minimal groups" produce bias. Communication accommodation theory (Giles) describes <b>convergence</b> (adapting toward others to signal belonging) and <b>divergence</b> (emphasizing difference to assert identity). Crenshaw's concept of <b>intersectionality</b> (1989) holds that overlapping identities create distinct experiences of privilege and disadvantage that single-axis analysis misses.</p>`,
      ],
      remember: 'Co-culture = a culture within a culture, with its own talk.',
      tryIt: 'List three communities you belong to. What is one word or phrase that only members of each would understand?',
    },
  ],
  flashcards: [
    card('Intrapersonal communication', 'Communicating with yourself: self-talk, internal dialogue.'),
    card('Interpersonal communication', 'Communication between two people (a dyad), usually in a relationship.'),
    card('Small group communication', 'Communication among about 3 to 12 interdependent people with a shared goal.'),
    card('Public communication', 'One speaker addressing an audience; planned, with limited feedback.'),
    card('Mass/mediated communication', 'Messages sent through media technology to large audiences.'),
    card('Community', 'A group bound by shared identity, values or place, maintained through communication.'),
    card('Co-culture', 'A group within a larger culture that shares distinct communication practices.'),
    card('Code-switching', 'Shifting language or style to fit different groups or settings.'),
  ],
};

const ethics = {
  id: 'ethics',
  title: 'Identity, power and communication ethics',
  summary: 'Ethical communicators are honest, respectful and responsible for the effects of their words.',
  objectives: [
    'Explain why ethics matters in every communication context.',
    'Summarize the principles of the NCA Credo for Ethical Communication.',
    'Describe how power and privilege shape who gets heard.',
  ],
  sections: [
    {
      id: 'ethical',
      title: 'Ethical communication',
      levels: [
        `<p>Being an ethical communicator means telling the truth, being fair, and treating people with respect, even when you disagree with them.</p>`,
        `<p><b>Ethics</b> are standards of right and wrong. In communication, ethics means:</p>
         <ul><li>Being <b>honest</b> and accurate.</li>
         <li><b>Respecting</b> others, including people who disagree.</li>
         <li>Taking <b>responsibility</b> for what you say and its effects.</li>
         <li>Giving credit to sources and never <b>plagiarizing</b>.</li></ul>
         <p>The National Communication Association (NCA) wrote a <b>Credo for Ethical Communication</b> listing these kinds of principles.</p>`,
        `<p>The <b>NCA Credo for Ethical Communication</b> (adopted 1999) lists principles communicators should follow. In summary:</p>
         <ul><li><b>Truthfulness, accuracy, honesty and reason</b> are essential to integrity.</li>
         <li><b>Freedom of expression</b>, diverse perspectives and tolerance of dissent support decision making.</li>
         <li><b>Understand and respect</b> others before evaluating their messages.</li>
         <li><b>Access to communication resources</b> and opportunities matters for fulfilling human potential.</li>
         <li><b>Caring and mutual understanding</b> should guide personal relationships.</li>
         <li><b>Condemn</b> communication that degrades individuals through distortion, intimidation, coercion, hatred or violence.</li>
         <li>Express personal convictions <b>courageously</b> in pursuit of fairness and justice.</li>
         <li>Share information, opinions and feelings while <b>respecting privacy and confidentiality</b>.</li>
         <li><b>Accept responsibility</b> for the short- and long-term consequences of your communication.</li></ul>
         <p>Ethics shows up everywhere: confidentiality in health care (HIPAA), citing sources in a speech, not spreading misinformation online.</p>`,
        `<p>Ethical frameworks give different answers to hard cases. <b>Consequentialism</b> judges messages by outcomes (is a comforting lie to a dying patient justified?). <b>Deontology</b> (Kant) holds lying is wrong regardless of outcome. <b>Virtue ethics</b> asks what an honest, compassionate person would do. <b>Dialogic ethics</b> (Buber's I-Thou, Johannesen) values communication that treats the other as a full person rather than an object to be managed. Health communication ethics debates tensions between truth telling and hope, for example how much prognosis detail to share and when.</p>`,
      ],
      remember: 'Ethical speaker = Honest, Respectful, Responsible, Credits sources. "HRRC."',
    },
    {
      id: 'power',
      title: 'Power, privilege and voice',
      levels: [
        `<p>Some people get listened to more than others, just because of who they are. Fair communicators notice this and make room for everyone to talk.</p>`,
        `<ul><li><b>Power</b> is the ability to influence others or control what happens.</li>
         <li><b>Privilege</b> is an advantage some groups have that others do not, often without noticing it.</li>
         <li><b>Voice</b> means having the chance to speak and be heard.</li></ul>
         <p>For example, in a meeting, people with higher status often talk more, and others may stay quiet even when they have good ideas.</p>`,
        `<p><b>Power</b> shapes communication: who speaks first, who interrupts, whose ideas are credited and whose language is seen as "proper."</p>
         <ul><li><b>Privilege</b>: unearned advantages tied to social identities (for example race, gender, class, ability), often invisible to those who have them.</li>
         <li><b>Marginalized</b> groups are pushed to the edges of power and may have less access to channels and audiences.</li>
         <li><b>Muted group theory</b> (Kramarae) argues language is shaped mostly by dominant groups, so others must translate their experiences into terms that do not fit them well.</li>
         <li><b>Standpoint theory</b> argues people at different social positions see different parts of reality; those on the margins may notice things the powerful miss.</li></ul>
         <p>In health care, a power gap exists between providers and patients. Plain language, asking for questions and the <b>teach-back</b> method help patients have a voice in their own care.</p>`,
        `<p>Critical communication scholarship (influenced by Foucault and Gramsci) treats power as working through everyday discourse, not just force: <b>hegemony</b> is dominance maintained by consent, when the dominant group's view seems like common sense. Standpoint theory (Harding, Hartsock, Collins) argues knowledge is situated; Collins's "outsider within" describes how marginalized people inside institutions gain double vision. Critics ask whether standpoints risk essentializing groups, and newer work emphasizes standpoints as achieved through reflection rather than automatic.</p>`,
      ],
      remember: 'Power decides who speaks; ethics decides how we use our turn.',
    },
  ],
  flashcards: [
    card('Communication ethics', 'Standards of right and wrong applied to communication: honesty, respect, responsibility.'),
    card('NCA Credo', 'National Communication Association\'s principles for ethical communication (truthfulness, freedom of expression, respect, responsibility and more).'),
    card('Plagiarism', 'Presenting someone else\'s words or ideas as your own.'),
    card('Power', 'The ability to influence others or control outcomes.'),
    card('Privilege', 'Unearned advantages tied to social identity, often invisible to those who have them.'),
    card('Muted group theory', 'Dominant groups shape language, so marginalized groups struggle to express their experiences.'),
    card('Standpoint theory', 'Social position shapes what people can see and know.'),
    card('Teach-back', 'Asking patients to explain information in their own words to confirm understanding.'),
  ],
};

const unit = {
  id: 'contexts',
  title: 'Communities and Contexts',
  intro: 'The settings where communication happens, the communities and co-cultures we belong to, and the ethics and power that shape every message.',
  lessons: [contexts, ethics],
  glossary: [
    term('Intrapersonal', 'Communication within yourself.', 'levels'),
    term('Interpersonal', 'Communication between two connected people.', 'levels'),
    term('Dyad', 'A pair of people communicating.', 'levels', 'DY-ad'),
    term('Small group', 'About 3 to 12 interdependent people working toward a shared goal.', 'levels'),
    term('Co-culture', 'A group within a dominant culture with distinct communication practices.', 'levels'),
    term('Code-switching', 'Changing language or style to fit a group or setting.', 'levels'),
    term('In-group', 'A group you belong to and identify with.', 'levels'),
    term('Intersectionality', 'How overlapping identities create unique experiences of privilege and disadvantage.', 'levels'),
    term('Ethics', 'Standards of right and wrong.', 'ethics'),
    term('Privilege', 'Unearned advantage tied to social identity.', 'ethics'),
    term('Muted group theory', 'The idea that dominant groups shape language, muting others.', 'ethics'),
    term('Standpoint theory', 'The idea that social position shapes knowledge.', 'ethics'),
  ],
  questions: [
    q('x1', 'levels', 1, 'Talking to yourself in your head before a test is:', ['Intrapersonal communication', 'Public communication', 'Mass communication'], 0, 'Intra means within: communication with yourself.'),
    q('x2', 'levels', 1, 'A study group of five classmates is an example of:', ['Small group communication', 'Intrapersonal communication', 'Mass communication'], 0, 'Three to about twelve people working together is a small group.'),
    q('x3', 'levels', 2, 'A conversation between a nurse and one patient is:', ['Interpersonal communication', 'Public communication', 'Mass communication', 'Intrapersonal communication'], 0, 'Two people in a relationship: interpersonal (a dyad).'),
    q('x4', 'levels', 2, 'Giving a persuasive speech to your class is:', ['Public communication', 'Interpersonal communication', 'Intrapersonal communication', 'Small group communication'], 0, 'One speaker to an audience is public communication.'),
    q('x5', 'levels', 2, 'A health department posting a flu-shot video on social media is:', ['Mass or mediated communication', 'Intrapersonal communication', 'Small group communication', 'Interpersonal communication'], 0, 'Messages through media to a large audience.'),
    q('x6', 'levels', 2, 'A group within a larger culture that shares its own ways of communicating is a:', ['Co-culture', 'Dyad', 'Channel', 'Reference group'], 0, 'Nurses, gamers and regional groups can be co-cultures.'),
    q('x7', 'levels', 2, 'Speaking formally at work and casually with family is called:', ['Code-switching', 'Stereotyping', 'Social comparison', 'Muting'], 0, 'Shifting style to fit a setting or group is code-switching.'),
    q('x8', 'levels', 2, 'Unwritten rules about how to talk and act in a community are:', ['Norms', 'Channels', 'Schemata', 'Attributions'], 0, 'Norms are shared expectations for behavior.'),
    q('x9', 'levels', 3, 'As communication moves from interpersonal to mass, what usually happens to feedback?', ['It becomes more limited and delayed', 'It becomes faster', 'It disappears completely in every case', 'It becomes richer'], 0, 'Larger audiences mean less immediate, less detailed feedback.'),
    q('x10', 'levels', 3, 'Which context cuts across all of the others?', ['Intercultural', 'Intrapersonal', 'Public', 'Small group'], 0, 'People of different cultures can meet in any context.'),
    q('x11', 'levels', 3, 'Medical staff sharing abbreviations and handoff routines form a:', ['Speech community', 'Mass audience', 'Dyad', 'Out-group'], 0, 'A speech community shares rules for using and interpreting language.'),
    q('x12', 'levels', 3, 'Favoring people from your own group over others is called:', ['In-group favoritism', 'Code-switching', 'Self-monitoring', 'Media richness'], 0, 'We tend to favor in-group members, which can produce bias.'),
    q('x13', 'levels', 3, 'Select all examples of small group communication.', ['A care team huddle before a shift', 'A four-person class project meeting', 'A TV news broadcast', 'A diary entry'], [0, 1], 'TV is mass communication; a diary is intrapersonal.'),
    q('x14', 'levels', 3, 'Which identity feels most important to a person often depends on:', ['The context they are in', 'Nothing; it never changes', 'Only their age', 'Only their job'], 0, 'Identity is multiple, and salience shifts with context.'),
    q('x15', 'levels', 3, 'Public communication is usually more ___ than interpersonal communication.', ['Planned and formal', 'Spontaneous', 'Private', 'Two-way and equal'], 0, 'Speeches are prepared, formal and one-to-many.'),
    q('x16', 'levels', 4, 'Communication accommodation theory calls adapting your speech toward another person\'s style:', ['Convergence', 'Divergence', 'Muting', 'Hegemony'], 0, 'Convergence signals belonging; divergence emphasizes difference.'),
    q('e1', 'ethics', 1, 'An ethical communicator is:', ['Honest and respectful', 'Always the loudest', 'Never disagrees'], 0, 'Ethics means honesty, respect and responsibility.'),
    q('e2', 'ethics', 1, 'Using someone else\'s words in your speech without saying where they came from is:', ['Plagiarism', 'Feedback', 'Code-switching'], 0, 'Always give credit to your sources.'),
    q('e3', 'ethics', 2, 'Which organization wrote the Credo for Ethical Communication?', ['The National Communication Association', 'The American Nurses Association', 'The FCC', 'The Department of Education'], 0, 'The NCA adopted the Credo in 1999.'),
    q('e4', 'ethics', 2, 'Which is an NCA Credo principle?', ['Accept responsibility for the consequences of your communication', 'Win every argument', 'Avoid listening to dissent', 'Keep all opinions to yourself'], 0, 'Responsibility for consequences is part of the Credo.'),
    q('e5', 'ethics', 2, 'Sharing a patient\'s diagnosis with your friends breaks which ethical principle?', ['Privacy and confidentiality', 'Freedom of expression', 'Courage of conviction', 'Access to resources'], 0, 'The Credo and HIPAA both protect private information.'),
    q('e6', 'ethics', 2, 'Unearned advantages tied to social identity are called:', ['Privilege', 'Power distance', 'Credibility', 'Feedback'], 0, 'Privilege is often invisible to those who have it.'),
    q('e7', 'ethics', 2, 'The ability to influence others or control outcomes is:', ['Power', 'Noise', 'Self-esteem', 'A channel'], 0, 'Power shapes who speaks and whose ideas count.'),
    q('e8', 'ethics', 2, 'Asking a patient to explain instructions back in their own words is called:', ['Teach-back', 'Code-switching', 'Self-disclosure', 'Perception checking'], 0, 'Teach-back confirms understanding and gives the patient a voice.'),
    q('e9', 'ethics', 3, 'Muted group theory argues that:', ['Language is shaped mostly by dominant groups, making it harder for others to express their experience', 'Quiet people have nothing to say', 'Everyone has equal access to language', 'Groups should vote before speaking'], 0, 'Kramarae: marginalized groups must translate experience into the dominant group\'s terms.'),
    q('e10', 'ethics', 3, 'Standpoint theory holds that:', ['People\'s social positions shape what they can see and know', 'Only experts have valid knowledge', 'Everyone sees reality the same way', 'Standing while speaking increases credibility'], 0, 'Those on the margins may notice what the powerful miss.'),
    q('e11', 'ethics', 3, 'Select all behaviors consistent with the NCA Credo.', ['Citing sources accurately', 'Listening to understand before judging', 'Spreading a rumor you have not checked', 'Respecting confidentiality'], [0, 1, 3], 'Unchecked rumors violate truthfulness and accuracy.'),
    q('e12', 'ethics', 3, 'In a meeting, senior staff do most of the talking and newer staff stay quiet even with good ideas. This mainly shows:', ['How power affects voice', 'Semantic noise', 'The halo effect', 'Media richness'], 0, 'Status differences shape who speaks.'),
    q('e13', 'ethics', 3, 'Why does the Credo protect freedom of expression and tolerance of dissent?', ['Diverse perspectives lead to better decisions', 'Dissent should be punished', 'It keeps meetings short', 'It guarantees agreement'], 0, 'Hearing many views supports informed decision making.'),
    q('e14', 'ethics', 3, 'Which helps reduce the power gap between providers and patients?', ['Plain language and inviting questions', 'Using more jargon', 'Speaking faster', 'Avoiding eye contact'], 0, 'Clear language and inviting questions give patients voice.'),
    q('e15', 'ethics', 3, 'A speaker uses a scary but made-up statistic because it will persuade the audience. Ethically, this:', ['Violates truthfulness and accuracy', 'Is fine if it works', 'Is required for persuasion', 'Is acceptable if the cause is good'], 0, 'Fabricating evidence is unethical regardless of goal.'),
    q('e16', 'ethics', 4, 'Which ethical framework judges a message mainly by its outcomes?', ['Consequentialism', 'Deontology', 'Virtue ethics', 'Dialogic ethics'], 0, 'Deontology judges duties and rules; consequentialism judges results.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
