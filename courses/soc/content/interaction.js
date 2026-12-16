// Unit 5: Social Interaction in Everyday Life (Benokraitis SOC 7e ch. 5; OpenStax 3e ch. 4).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/interaction.js';

const structure = {
  id: 'structure',
  title: 'Statuses and roles',
  summary: 'Social structure is built from statuses (positions) and roles (the behavior expected of them).',
  objectives: [
    'Define status, status set, ascribed status, achieved status and master status.',
    'Define role, role set, role conflict, role strain and role exit.',
    'Explain status inconsistency.',
    'Apply these terms to everyday situations.',
  ],
  sections: [
    {
      id: 'status',
      title: 'Statuses',
      levels: [
        `<p>You have lots of "spots" in life at the same time. You might be a daughter, a sister, a student, a friend and a cashier, all at once. Some spots you were born into, like being someone's daughter. Some you earned, like becoming a student at college.</p>`,
        `<p>A <b>status</b> is a social position a person holds (student, nurse, mother, patient). Your <b>status set</b> is all the statuses you hold at one time.</p>
         <ul><li><b>Ascribed status</b>: given at birth or assigned without effort (age, sex, race, being someone's daughter).</li>
         <li><b>Achieved status</b>: earned or chosen (nurse, college graduate, wife, convicted felon).</li>
         <li><b>Master status</b>: a status that dominates how others see you and outweighs your other statuses (often race, disability, a famous job, or a criminal record).</li></ul>`,
        `<ul><li><b>Status</b>: a socially defined position in a group or society. It is a position, not a ranking (though statuses can carry prestige).</li>
         <li><b>Status set</b> (Robert Merton): all statuses a person holds at a given time.</li>
         <li><b>Ascribed status</b>: assigned regardless of ability or effort: sex, race, ethnicity, age, family background.</li>
         <li><b>Achieved status</b>: attained through effort or choice: occupation, education, marital status. Some statuses mix both (social class).</li>
         <li><b>Master status</b> (Everett Hughes): the status that shapes a person's identity and others' reactions above all others. Can be ascribed (race, disability) or achieved (president, ex-convict). A patient may find that "cancer patient" becomes a master status.</li>
         <li><b>Status inconsistency</b>: holding statuses of very different rank (a PhD who drives for a rideshare app; a wealthy person from a stigmatized group).</li>
         <li><b>Status symbols</b>: signs that identify a status (a wedding ring, a white coat, a stethoscope, a luxury car).</li></ul>`,
        `<p>Hughes's classic example was race as a master status that could override professional status ("a Black physician" being treated first as Black). Disability scholars criticize how impairment often becomes a master status, reducing a person to a diagnosis. Patient-centered nursing language ("a person with diabetes" rather than "a diabetic") is partly a response to this.</p>`,
      ],
      remember: 'ASCribed = Assigned at birth. ACHieved = you ACHieve it. MASTER status = the one that MASTERS all the others.',
    },
    {
      id: 'roles',
      title: 'Roles and role problems',
      levels: [
        `<p>Each spot you hold comes with jobs people expect you to do. A student is supposed to study. A mom is supposed to take care of her kids. Sometimes two of your jobs fight each other, like when your work needs you at the same time your kid has a school play.</p>`,
        `<p>A <b>role</b> is the behavior expected of someone who holds a status. You <b>occupy</b> a status but <b>play</b> a role.</p>
         <ul><li><b>Role conflict</b>: the expectations of two <b>different statuses</b> clash (a nurse who is also a mother is called in to work on her child's birthday).</li>
         <li><b>Role strain</b>: tension among the demands of a <b>single status</b> (a nurse must be caring with patients but also enforce rules they dislike).</li>
         <li><b>Role exit</b>: leaving a role that was central to your identity (retiring, divorcing, leaving the military).</li></ul>`,
        `<ul><li><b>Role</b>: expected behavior attached to a status. <b>Role performance</b>: what a person actually does (can differ from expectations).</li>
         <li><b>Role set</b> (Merton): the multiple roles attached to a single status (a nurse relates to patients, families, physicians, managers and other nurses).</li>
         <li><b>Role conflict</b>: incompatible expectations from <b>two or more statuses</b> held at the same time. Example: a student who is also an employee faces a final exam during a required shift.</li>
         <li><b>Role strain</b>: incompatible demands <b>within one status</b>. Example: a professor must be supportive to students yet grade them rigorously.</li>
         <li><b>Role exit</b> (Helen Rose Fuchs Ebaugh, a former nun): the process of disengaging from a central role: doubts, searching for alternatives, the turning point, and creating an "ex-role" identity (ex-spouse, ex-nun, retiree).</li></ul>`,
        `<p>Arlie Hochschild's concept of <b>emotional labor</b> (managing feelings as part of a job, from <i>The Managed Heart</i>, 1983) is a major source of role strain in service and caring work, including nursing. "Moral distress," when nurses know the ethically right action but cannot take it because of institutional constraints, can be analyzed as severe role strain.</p>`,
      ],
      remember: 'Conflict = two statuses Collide. Strain = one status Stretched in different directions.',
    },
  ],
  flashcards: [
    { front: 'Status', back: 'A socially defined position a person holds.' },
    { front: 'Ascribed vs. achieved status', back: 'Ascribed: assigned at birth or without effort. Achieved: earned or chosen.' },
    { front: 'Master status', back: 'The status that dominates a person\'s identity and how others see them.' },
    { front: 'Status inconsistency', back: 'Holding statuses of very different prestige or rank.' },
    { front: 'Role', back: 'The behavior expected of a person who holds a particular status.' },
    { front: 'Role conflict', back: 'Clashing expectations between two or more different statuses.' },
    { front: 'Role strain', back: 'Clashing demands within a single status.' },
    { front: 'Role exit', back: 'Disengaging from a role central to your identity (Ebaugh).' },
  ],
};

const everyday = {
  id: 'everyday',
  title: 'Constructing everyday reality',
  summary: 'We build reality together. Goffman compared social life to a play, and our bodies and spaces speak without words.',
  objectives: [
    'Explain the social construction of reality and the Thomas theorem.',
    'Describe Goffman\'s dramaturgy: front stage, back stage and impression management.',
    'Describe ethnomethodology and Garfinkel\'s breaching experiments.',
    'Explain nonverbal communication and Hall\'s zones of personal space.',
  ],
  sections: [
    {
      id: 'construction',
      title: 'Social construction of reality and dramaturgy',
      levels: [
        `<p>If everyone believes something is real, people act like it's real, and that makes it real in what happens next. If kids believe a playground is haunted, nobody plays there, even if there are no ghosts.</p>
         <p>We also act a little like actors on a stage. You act one way in front of your teacher and a different way with your best friend at home.</p>`,
        `<p>The <b>social construction of reality</b> (Peter Berger and Thomas Luckmann): people create their reality through social interaction and shared meanings. Money, borders and grades matter because we agree they do.</p>
         <p>The <b>Thomas theorem</b> (W. I. and Dorothy Thomas): "If people define situations as real, they are real in their consequences."</p>
         <p><b>Erving Goffman's dramaturgy</b> compares social life to a theater:</p>
         <ul><li><b>Front stage</b>: where we perform for an audience (a server smiling at customers).</li>
         <li><b>Back stage</b>: where we relax and drop the act (the kitchen).</li>
         <li><b>Impression management</b>: controlling how others see us.</li></ul>`,
        `<ul><li><b>Social construction of reality</b> (Berger and Luckmann, 1966): reality is created through interaction, then experienced as objective and "natural." Example: race categories are social, but they produce real inequalities.</li>
         <li><b>Thomas theorem</b>: definitions of situations shape behavior and outcomes. A rumor of a bank failure causes a run that makes the bank fail.</li>
         <li><b>Self-fulfilling prophecy</b> (Merton): a false definition of a situation produces behavior that makes it come true.</li></ul>
         <p><b>Dramaturgical analysis</b> (Goffman, <i>The Presentation of Self in Everyday Life</i>, 1959)</p>
         <ul><li><b>Front stage</b>: public performance following expected scripts; <b>back stage</b>: private, where performers prepare and relax (nurses' break room vs. patient room).</li>
         <li><b>Impression management</b>: using appearance, manner and setting ("props") to shape others' views.</li>
         <li><b>Face-work</b>: actions to save face (yours or others') after an embarrassment, such as laughing off a stumble.</li>
         <li><b>Teamwork</b>: performers cooperate to maintain an impression (a surgical team projecting calm).</li></ul>
         <p><b>Ethnomethodology</b> (Harold Garfinkel): the study of the taken-for-granted rules people use to make sense of everyday life. <b>Breaching experiments</b> deliberately break unspoken rules (facing the back of an elevator, acting like a boarder in your family's home) to reveal them.</p>`,
        `<p>Hochschild extended Goffman with <b>surface acting</b> (faking an emotion) versus <b>deep acting</b> (working to actually feel it). Online life adds new stages: curated profiles as front stage, private group chats as back stage, and "context collapse" (danah boyd) when different audiences who normally see different performances all see the same post.</p>`,
      ],
      remember: 'Thomas theorem: if you THINK it\'s real, it\'s real in its consequences.',
    },
    {
      id: 'nonverbal',
      title: 'Nonverbal communication and personal space',
      levels: [
        `<p>You can say a lot without words. A smile, crossed arms, rolling your eyes or standing really close to someone all send messages.</p>`,
        `<p><b>Nonverbal communication</b> is sending messages without words: facial expressions, gestures, eye contact, posture, touch, tone of voice, and how close we stand.</p>
         <p>Anthropologist <b>Edward Hall</b> studied <b>personal space</b>, the area around us that we consider ours. Americans tend to use four zones:</p>
         <ul><li><b>Intimate</b> (up to about 18 inches): close family, partners.</li>
         <li><b>Personal</b> (18 inches to 4 feet): friends.</li>
         <li><b>Social</b> (4 to 12 feet): formal or business interactions.</li>
         <li><b>Public</b> (more than 12 feet): speeches, lectures.</li></ul>
         <p>How much space feels comfortable varies by culture.</p>`,
        `<p><b>Nonverbal communication</b> includes kinesics (body movement and gestures), facial expressions, eye contact, haptics (touch), paralanguage (tone, pitch, pauses), appearance, and proxemics (use of space). Some facial expressions of basic emotions appear widely across cultures (Paul Ekman), but <b>display rules</b> about when to show them are cultural.</p>
         <p><b>Hall's proxemic zones</b> (for middle-class Americans): <b>intimate</b> (0 to 18 in), <b>personal</b> (18 in to 4 ft), <b>social</b> (4 to 12 ft), <b>public</b> (12 ft and beyond). Health care routinely enters intimate space, which is why explaining before touching matters.</p>
         <p><b>Status and nonverbal behavior</b>: higher-status people tend to touch lower-status people more, take more space, and interrupt more. Gender norms shape nonverbal behavior as well (women are expected to smile more).</p>
         <p><b>Online interaction</b>: emojis, response times and "read" receipts act as nonverbal cues in digital communication.</p>`,
        `<p>Research on "microaggressions" (Chester Pierce; Derald Wing Sue) shows how brief verbal and nonverbal slights (clutching a purse, assuming someone is staff) communicate status and exclusion. Ekman's universality claims are debated: Lisa Feldman Barrett's work suggests emotion categories and facial readings are more culturally constructed than once thought.</p>`,
      ],
      remember: 'Hall\'s zones, small to big: Intimate, Personal, Social, Public. "I Prefer Some Privacy."',
    },
  ],
  flashcards: [
    { front: 'Social construction of reality', back: 'Berger and Luckmann: people create reality through interaction and shared meanings.' },
    { front: 'Thomas theorem', back: 'If people define situations as real, they are real in their consequences.' },
    { front: 'Dramaturgy', back: 'Goffman: analyzing social life as a theatrical performance.' },
    { front: 'Front stage vs. back stage', back: 'Front: public performance for an audience. Back: private area to relax and prepare.' },
    { front: 'Impression management', back: 'Controlling the impression others form of us.' },
    { front: 'Ethnomethodology', back: 'Garfinkel: study of the everyday, taken-for-granted rules people use to make sense of life.' },
    { front: 'Breaching experiment', back: 'Deliberately breaking an unspoken rule to reveal it.' },
    { front: 'Hall\'s four zones of personal space', back: 'Intimate (0 to 18 in), personal (18 in to 4 ft), social (4 to 12 ft), public (12 ft+).' },
    { front: 'Self-fulfilling prophecy', back: 'Merton: a false belief leads to behavior that makes it come true.' },
  ],
};

const questions = [
  // structure
  mc('s1', 'structure', 1, 'Being someone\'s daughter is a spot you were...', ['born into', 'hired for', 'elected to', 'given as a prize'], 0, 'Statuses you are born into are ascribed.'),
  mc('s2', 'structure', 2, 'A status you earn or choose, like registered nurse, is...', ['achieved', 'ascribed', 'a master status always', 'a role'], 0, 'Achieved statuses come from effort or choice.'),
  mc('s3', 'structure', 2, 'The behavior expected of someone in a status is a...', ['role', 'status set', 'master status', 'norm violation'], 0, 'You occupy a status and play a role.'),
  mc('s4', 'structure', 2, 'All the statuses a person holds at one time make up their...', ['status set', 'role set', 'master status', 'reference group'], 0, 'Merton\'s status set is all statuses held simultaneously.'),
  mc('s5', 'structure', 3, 'After a famous athlete is arrested, news stories call him "the accused" and ignore his other accomplishments. His criminal charge has become a...', ['master status', 'role exit', 'status set', 'role strain'], 0, 'A master status overrides others in shaping how people see someone.', ['apply']),
  mc('s6', 'structure', 3, 'A nurse who is also a single mother is told to work an extra shift on the night of her son\'s school play. She is experiencing...', ['role conflict', 'role strain', 'role exit', 'status inconsistency'], 0, 'Two different statuses (nurse, mother) make clashing demands.', ['apply']),
  mc('s7', 'structure', 3, 'A charge nurse must be friendly and supportive with her staff but also has to write them up for being late. Within her one job, she feels...', ['role strain', 'role conflict', 'role exit', 'anticipatory socialization'], 0, 'Clashing demands within a single status is role strain.', ['apply']),
  mc('s8', 'structure', 3, 'A former Marine, recently discharged, struggles to build a new identity as a civilian. This process is...', ['role exit', 'role strain', 'resocialization into the military', 'status inconsistency'], 0, 'Ebaugh described role exit as leaving a central role and creating an "ex" identity.', ['apply']),
  mc('s9', 'structure', 3, 'A man with a PhD in history works as a rideshare driver. Sociologists call this...', ['status inconsistency', 'role exit', 'master status', 'ascribed status'], 0, 'Status inconsistency is holding positions of very different rank.', ['apply']),
  sata('s10', 'structure', 3, 'Which are ascribed statuses? Select all that apply.', ['age', 'race', 'being a sister', 'college graduate', 'registered nurse'], [0, 1, 2], 'Ascribed statuses are assigned, not earned.'),
  mc('s11', 'structure', 3, 'Merton\'s "role set" refers to...', ['the multiple roles attached to a single status', 'all the statuses a person holds', 'leaving a role', 'roles that conflict between statuses'], 0, 'One status (nurse) involves roles toward patients, doctors, families and others.'),
  mc('s12', 'structure', 2, 'A white coat and stethoscope that signal "medical professional" are examples of...', ['status symbols', 'role strain', 'taboos', 'master statuses'], 0, 'Status symbols identify a status.'),
  mc('s13', 'structure', 4, 'Hochschild\'s concept of "emotional labor" describes...', ['managing one\'s own feelings as part of a paid job', 'physical labor in factories', 'housework done for free', 'the stress of role exit'], 0, 'Flight attendants, nurses and servers manage emotions as part of their work.'),
  // everyday
  mc('e1', 'everyday', 1, 'You act one way in front of your boss and a more relaxed way with your best friend at home. This is like an actor who...', ['plays to different audiences', 'forgets lines', 'never performs', 'only works alone'], 0, 'Goffman compared everyday life to a theatrical performance.'),
  mc('e2', 'everyday', 2, '"If people define situations as real, they are real in their consequences" is the...', ['Thomas theorem', 'Sapir-Whorf hypothesis', 'Peter principle', 'iron law of oligarchy'], 0, 'W. I. and Dorothy Thomas stated this in 1928.'),
  mc('e3', 'everyday', 2, 'In Goffman\'s dramaturgy, the area where people relax and drop their performance is the...', ['back stage', 'front stage', 'role set', 'generalized other'], 0, 'Back stage is out of the audience\'s view.'),
  mc('e4', 'everyday', 3, 'Nurses joke and vent in the break room but are calm and professional in patient rooms. The break room is...', ['back stage', 'front stage', 'a total institution', 'a primary group'], 0, 'Back stage is where performers relax and prepare.', ['apply']),
  mc('e5', 'everyday', 3, 'Before a job interview, Tasha picks a conservative outfit, practices a firm handshake and rehearses answers. She is engaging in...', ['impression management', 'role exit', 'ethnomethodology', 'cultural relativism'], 0, 'Impression management is shaping how others see you.', ['apply']),
  mc('e6', 'everyday', 3, 'Rumors that a bank is failing lead customers to withdraw all their money, which causes the bank to fail. This illustrates...', ['the Thomas theorem (a self-fulfilling prophecy)', 'role strain', 'the Hawthorne effect', 'cultural lag'], 0, 'Defining the situation as real produced real consequences.', ['apply']),
  mc('e7', 'everyday', 3, 'A student stands facing the back wall of a crowded elevator to see how others react. This is a...', ['breaching experiment', 'content analysis', 'survey', 'degradation ceremony'], 0, 'Garfinkel\'s breaching experiments break unspoken rules to reveal them.', ['apply']),
  mc('e8', 'everyday', 3, 'Garfinkel\'s ethnomethodology studies...', ['the taken-for-granted rules people use to make sense of everyday life', 'the history of ethnic groups', 'large-scale economic systems', 'genetic influences on behavior'], 0, 'Ethnomethodology looks at the methods ordinary people use to make social order.'),
  mc('e9', 'everyday', 2, 'Who developed the four zones of personal space?', ['Edward Hall', 'Erving Goffman', 'Harold Garfinkel', 'George Herbert Mead'], 0, 'Hall studied proxemics.'),
  mc('e10', 'everyday', 3, 'A professor lecturing to a hall of 200 students from about 20 feet away is using which of Hall\'s zones?', ['public', 'social', 'personal', 'intimate'], 0, 'Public distance is about 12 feet and beyond.', ['apply']),
  mc('e11', 'everyday', 3, 'A nurse explains each step before touching a patient because care requires entering the patient\'s...', ['intimate distance', 'public distance', 'social distance', 'back stage'], 0, 'Intimate distance (up to about 18 inches) is normally reserved for close relationships.', ['apply']),
  mc('e12', 'everyday', 3, 'Who argued that people create reality through social interaction, in The Social Construction of Reality?', ['Peter Berger and Thomas Luckmann', 'Karl Marx and Friedrich Engels', 'Edward Hall', 'Max Weber'], 0, 'Berger and Luckmann published it in 1966.'),
  mc('e13', 'everyday', 3, 'After tripping in front of a crowd, a man jokes, "I meant to do that!" Goffman would call this...', ['face-work', 'role exit', 'a breaching experiment', 'anticipatory socialization'], 0, 'Face-work repairs an impression after embarrassment.', ['apply']),
  sata('e14', 'everyday', 3, 'Which are forms of nonverbal communication? Select all that apply.', ['eye contact', 'tone of voice', 'personal space', 'a written email', 'a text message\'s words'], [0, 1, 2], 'Written words are verbal; tone, eye contact and space are nonverbal.'),
  mc('e15', 'everyday', 4, 'danah boyd\'s "context collapse" describes...', ['different audiences who normally see different performances all seeing the same social media post', 'the end of face-to-face interaction', 'the loss of nonverbal cues in phone calls', 'a total institution shutting down'], 0, 'Social media flattens multiple audiences into one.'),
  mc('e16', 'everyday', 1, 'Crossing your arms and frowning sends a message...', ['without using words', 'only by writing', 'that nobody can read', 'that means the same as a smile'], 0, 'Body language is nonverbal communication.'),
  mc('s14', 'structure', 2, 'A status that is assigned at birth or without effort, like race or age, is...', ['ascribed', 'achieved', 'a role', 'a role set'], 0, 'Ascribed statuses are assigned regardless of effort.'),
  mc('e17', 'everyday', 3, 'A teacher believes a student is gifted, gives her extra attention, and the student\'s scores rise. Merton would call this a...', ['self-fulfilling prophecy', 'role exit', 'breaching experiment', 'status inconsistency'], 0, 'An expectation produced behavior that made it come true.', ['apply']),
];

export default extend({
  id: 'interaction',
  title: 'Social Interaction in Everyday Life',
  intro: 'The building blocks of social structure (statuses and roles), how we construct reality together, Goffman\'s dramaturgy, and the messages we send without words.',
  lessons: [structure, everyday],
  questions,
  glossary: [
    { term: 'ascribed status', say: 'uh-SKRYBD STAT-us', def: 'A status assigned without effort.', lesson: 'structure' },
    { term: 'achieved status', say: 'uh-CHEEVD STAT-us', def: 'A status earned or chosen.', lesson: 'structure' },
    { term: 'master status', say: 'MAS-ter STAT-us', def: 'The status that dominates identity.', lesson: 'structure' },
    { term: 'role strain', say: 'ROLE STRAYN', def: 'Conflicting demands within one status.', lesson: 'structure' },
    { term: 'dramaturgy', say: 'DRAM-uh-ter-jee', def: 'Goffman\'s view of life as theater.', lesson: 'everyday' },
    { term: 'Goffman', say: 'GOFF-mun', def: 'Erving Goffman, who studied self-presentation.', lesson: 'everyday' },
    { term: 'ethnomethodology', say: 'eth-noh-meth-uh-DOL-uh-jee', def: 'Study of taken-for-granted everyday rules.', lesson: 'everyday' },
    { term: 'Garfinkel', say: 'GAR-fing-kul', def: 'Harold Garfinkel, founder of ethnomethodology.', lesson: 'everyday' },
    { term: 'proxemics', say: 'prok-SEE-miks', def: 'The study of how people use space.', lesson: 'everyday' },
    { term: 'Thomas theorem', say: 'TOM-us THEER-um', def: 'Situations defined as real are real in their consequences.', lesson: 'everyday' },
  ],
}, more);
