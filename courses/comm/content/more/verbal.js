// Unit 4, lesson 3: language in context (dialects, code-switching, jargon, gendered styles).
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'language-context',
  title: 'Language in context',
  summary: 'The same idea can be said in many ways. Skilled communicators adjust their words to the people and setting.',
  objectives: [
    'Explain dialects, code-switching, jargon and slang and when each fits.',
    'Compare denotative and connotative meaning and high vs low language.',
    'Describe research on gendered conversation styles and its limits.',
  ],
  sections: [
    {
      id: 'varieties',
      title: 'Dialects, code-switching, jargon and slang',
      levels: [
        `<p>People in different places talk in different ways. In Tennessee you might say "y'all." In other places, people say "you guys."</p>
         <p>You probably talk one way with friends and another way with your teacher. That is normal and smart!</p>`,
        `<ul><li>A <b>dialect</b> is a version of a language used by a group, with its own words, grammar and accent. Southern English is a dialect. No dialect is "wrong."</li>
         <li><b>Code-switching</b> is changing the way you talk depending on who you are with, like using more formal speech at a job interview.</li>
         <li><b>Jargon</b> is special vocabulary used by a profession, like "stat" or "PRN" in a hospital.</li>
         <li><b>Slang</b> is informal, trendy words used by a group, like "no cap."</li></ul>`,
        `<ul><li><b>Dialects</b> are rule-governed varieties of a language tied to region, ethnicity or class. Linguists treat all dialects as equally systematic; "standard" English is the variety with the most social prestige, not the most correct one.</li>
         <li><b>Code-switching</b>: shifting between languages, dialects or styles to fit the audience. It can help people fit in, but having to do it constantly can be tiring and can signal that one's home dialect is not valued.</li>
         <li><b>Jargon</b> is efficient inside a group but becomes <b>semantic noise</b> with outsiders. Telling a patient they are "NPO" without explaining is a classic example.</li>
         <li><b>Slang</b> marks in-group membership and changes fast.</li>
         <li><b>Denotative</b> meaning is the dictionary definition; <b>connotative</b> meaning is the emotional associations. "Thrifty" and "cheap" share a denotation but carry different connotations.</li>
         <li><b>High language</b> is formal and polished; <b>low language</b> is casual and everyday. Match the level to the situation.</li></ul>`,
        `<p>Sociolinguists (Labov) showed that dialect features such as African American English copula deletion follow consistent grammatical rules, undercutting "deficit" views. Perceived dialect still affects judgments of competence, so code-switching is also a response to linguistic discrimination.</p>
         <p>Health literacy research shows a large share of adults struggle with complex health information; plain-language and teach-back methods are evidence-based ways to cut jargon noise.</p>`,
      ],
      remember: 'Jargon is a shortcut for insiders and a roadblock for outsiders. Translate it.',
      tryIt: 'Pick a term from your major (like "vital signs") and explain it to a 10-year-old in one sentence.',
    },
    {
      id: 'gender-language',
      title: 'Gender, culture and conversation styles',
      levels: [
        `<p>Some people like to talk to share feelings. Others like to talk to fix problems. Both ways are OK, but they can cause mix-ups.</p>`,
        `<p>Some researchers noticed patterns in how people raised as boys and girls talk:</p>
         <ul><li><b>Rapport talk</b>: talking to build connection and share feelings.</li>
         <li><b>Report talk</b>: talking to share information, solve problems or show expertise.</li></ul>
         <p>These are only tendencies. Many people use both, and personality, culture and the situation matter a lot.</p>`,
        `<p>Deborah Tannen popularized the idea of <b>genderlects</b>: women tend toward <b>rapport talk</b> (connection, support, matching experiences) and men toward <b>report talk</b> (information, status, problem solving). A classic mix-up: one person shares a problem wanting empathy, the other offers solutions.</p>
         <p>Other patterns researchers have studied:</p>
         <ul><li><b>Powerless speech</b> features (hedges like "kind of," tag questions like "...right?", disclaimers) are linked more to lower-status roles than to gender itself.</li>
         <li>Who interrupts and who gets interrupted often reflects power in the setting.</li></ul>
         <p>Test tip: the modern view is that gender differences in talk are <b>small and context-dependent</b>; overlap between groups is much bigger than the difference.</p>`,
        `<p>Meta-analyses (Leaper and Ayres; Hyde's gender similarities hypothesis) find most gender differences in communication are small and shift with context, role and power. "Different cultures" framing (Maltz and Borker) has been criticized for hiding power differences behind a story of mere misunderstanding.</p>
         <p>Linguistic relativity also enters here: grammatical gender, generic "he," and the shift toward singular "they" show how language choices can make groups more or less visible.</p>`,
      ],
      remember: 'Rapport talk = Relationship. Report talk = Results.',
    },
  ],
  flashcards: [
    card('Dialect', 'A rule-governed variety of a language tied to a region, ethnicity or class.'),
    card('Code-switching', 'Shifting language, dialect or style to fit the audience or setting.'),
    card('Jargon', 'Specialized vocabulary of a profession or group; noise to outsiders.'),
    card('Slang', 'Informal, fast-changing words that mark in-group membership.'),
    card('Denotative meaning', 'The literal, dictionary meaning of a word.'),
    card('Connotative meaning', 'The emotional associations a word carries.'),
    card('High vs low language', 'High: formal and polished. Low: casual and everyday.'),
    card('Rapport talk vs report talk', 'Rapport: talk to connect. Report: talk to inform or solve problems (Tannen).'),
    card('Teach-back', 'Asking a listener to explain information in their own words to check understanding.'),
  ],
};

export const glossary = [
  term('Dialect', 'A variety of a language used by a particular group.', 'language-context'),
  term('Code-switching', 'Changing language or style to fit the audience.', 'language-context'),
  term('Connotation', 'The emotional meaning a word suggests.', 'language-context'),
  term('Rapport talk', 'Conversation aimed at building connection.', 'language-context'),
];

export const questions = [
  q('lc1', 'language-context', 1, 'Is it OK to talk differently with friends than with your teacher?', ['Yes, that is normal and smart', 'No, you must always talk the same', 'Only on weekends'], 0, 'Adjusting how you talk to the setting is a skill.'),
  q('lc2', 'language-context', 2, 'Saying "y\'all" is part of Southern English, which is a:', ['Dialect', 'Jargon', 'Channel', 'Fallacy'], 0, 'A dialect is a regional or group variety of a language.'),
  q('lc3', 'language-context', 2, 'Using more formal speech at a job interview than with friends is:', ['Code-switching', 'Groupthink', 'Polarization', 'Emotional contagion'], 0, 'Code-switching means adapting your style to the setting.'),
  q('lc4', 'language-context', 2, 'A nurse tells a patient, "We\'ll start you on a PRN med." The patient looks confused. The problem is:', ['Jargon causing semantic noise', 'Physical noise', 'Too much feedback', 'A rich channel'], 0, 'Professional jargon confuses outsiders.'),
  q('lc5', 'language-context', 2, '"Thrifty" and "cheap" have similar dictionary meanings but different:', ['Connotations', 'Denotations', 'Channels', 'Dialects'], 0, 'Connotation is the emotional association.'),
  q('lc6', 'language-context', 2, 'Talking mainly to build connection and share feelings is called:', ['Rapport talk', 'Report talk', 'Jargon', 'High language'], 0, 'Rapport talk is relationship-focused.'),
  q('lc7', 'language-context', 3, 'Linguists say "standard" English is:', ['The variety with the most social prestige, not the most correct', 'The only grammatical form of English', 'A type of slang', 'Jargon used by teachers'], 0, 'All dialects are rule-governed; prestige is social.'),
  q('lc8', 'language-context', 3, 'Your friend vents about a bad day and you immediately list ways to fix it. They get upset. Tannen would say:', ['They wanted rapport talk; you gave report talk', 'They wanted report talk', 'You used too much slang', 'You used a lean channel'], 0, 'A classic rapport vs report mismatch.'),
  q('lc9', 'language-context', 3, 'What does current research say about gender differences in communication?', ['They are small and depend heavily on context', 'They are huge and fixed', 'They do not exist at all', 'They are only about vocabulary size'], 0, 'Overlap between groups is much larger than differences.'),
  q('lc10', 'language-context', 3, 'Which method best checks that a patient understood instructions?', ['Teach-back: ask them to explain it in their own words', 'Ask "Do you understand?"', 'Speak louder', 'Use more medical terms'], 0, 'Teach-back reveals gaps that a yes/no question hides.'),
  q('lc11', 'language-context', 3, 'Select all examples of jargon.', ['"Stat"', '"NPO"', '"Bounce rate" in marketing', '"Hello"'], [0, 1, 2], 'Everyday greetings are not jargon.'),
  q('lc12', 'language-context', 3, 'Hedges like "kind of" and tag questions like "...right?" are linked more strongly to:', ['Lower-status roles', 'Only women', 'Only men', 'Formal writing'], 0, 'Powerless speech tracks status and power more than gender.'),
  q('lc13', 'language-context', 4, 'Hyde\'s gender similarities hypothesis states that:', ['Men and women are similar on most psychological and communication variables', 'Men and women speak different languages', 'Gender differences grow larger with age in all areas', 'Only nonverbal behavior differs'], 0, 'Most differences are small.'),
];
