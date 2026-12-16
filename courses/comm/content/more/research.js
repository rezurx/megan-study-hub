// Unit 15, lesson 3: language and style in speeches.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'speech-style',
  title: 'Language and style in speeches',
  summary: 'Speeches are written for the ear. Clear, vivid, inclusive language and a few rhetorical devices make ideas stick.',
  objectives: [
    'Explain how oral style differs from written style.',
    'Use clear, vivid and inclusive language appropriate to the audience.',
    'Identify and use common rhetorical devices such as repetition, parallelism, alliteration, metaphor and antithesis.',
  ],
  sections: [
    {
      id: 'oral-style',
      title: 'Writing for the ear: oral style and clear language',
      levels: [
        `<p>When you read a book, you can go back and read a sentence again. When you listen to a speech, you can't! So speakers use short sentences, simple words, and say important things more than once.</p>`,
        `<p><b>Oral style</b> is the way we talk in a speech. It is different from writing an essay:</p>
         <ul><li>Use <b>shorter sentences</b> and everyday words.</li>
         <li>Use <b>personal pronouns</b> like "you," "we" and "I."</li>
         <li><b>Repeat</b> key ideas so listeners remember them.</li>
         <li>Use <b>concrete</b> words that create pictures ("a crowded ER waiting room") instead of vague ones ("a busy place").</li></ul>
         <p>Use <b>inclusive language</b> that does not leave out or stereotype any group.</p>`,
        `<p><b>Oral vs written style</b>: listeners cannot re-read, so speeches need more <b>repetition</b>, <b>signposts</b> (Unit 15), shorter sentences, contractions, direct address ("you"), and fewer complex statistics read in a row.</p>
         <p><b>Qualities of effective speech language</b>:</p>
         <ul><li><b>Clarity</b>: familiar words, concrete rather than abstract terms (climb down the ladder of abstraction from Unit 4), and no unexplained jargon.</li>
         <li><b>Vividness</b>: imagery that appeals to the senses, and active voice ("Nurses saved 40 lives" rather than "40 lives were saved").</li>
         <li><b>Appropriateness</b>: fit the audience, occasion, topic and your own credibility.</li>
         <li><b>Inclusiveness</b>: avoid generic "he," use people-first or identity-first language as preferred ("a person with diabetes" vs "a diabetic"), and avoid stereotypes.</li>
         <li><b>Economy</b>: cut filler phrases ("at this point in time" becomes "now").</li></ul>`,
        `<p>Ong's work on orality describes oral cultures' reliance on repetition, formulas and additive structure because memory, not text, carried knowledge; good speeches borrow those features for the same reason. Psycholinguistic research on processing fluency shows simpler wording raises perceived speaker intelligence (Oppenheimer's "utilize long words needlessly" studies).</p>
         <p>Language choices are also identity work: style-shifting toward an audience (Unit 9's accommodation theory) builds identification, Burke's term for the shared substance that underlies persuasion.</p>`,
      ],
      remember: 'Ears can\'t rewind: say it short, say it concrete, say it again.',
    },
    {
      id: 'devices',
      title: 'Rhetorical devices that make ideas memorable',
      levels: [
        `<p>Speakers use word tricks to make ideas easy to remember. Saying "Stop, drop and roll" is easier to remember than a long sentence because it has a rhythm.</p>`,
        `<p>Common <b>rhetorical devices</b>:</p>
         <ul><li><b>Repetition</b>: repeating a word or phrase ("We will not stop. We will not quit.").</li>
         <li><b>Alliteration</b>: repeating beginning sounds ("Practice, patience and persistence").</li>
         <li><b>Parallelism</b>: using the same sentence pattern ("Learn it, live it, love it").</li>
         <li><b>Metaphor</b>: saying one thing is another ("The heart is a pump").</li>
         <li><b>Simile</b>: comparing with "like" or "as" ("Her voice was as calm as a lake").</li>
         <li><b>Rhetorical question</b>: a question asked for effect, not an answer.</li></ul>`,
        `<table><tr><th>Device</th><th>Definition</th><th>Example</th></tr>
         <tr><td>Repetition / anaphora</td><td>Repeating a word or phrase, often at the start of clauses (anaphora)</td><td>"I have a dream..." repeated by Martin Luther King Jr.</td></tr>
         <tr><td>Parallelism</td><td>Similar grammatical structure across phrases</td><td>"Assess, plan, implement, evaluate."</td></tr>
         <tr><td>Antithesis</td><td>Contrasting ideas in parallel structure</td><td>"Ask not what your country can do for you; ask what you can do for your country."</td></tr>
         <tr><td>Alliteration</td><td>Repeated initial consonant sounds</td><td>"Wash, wipe, wait."</td></tr>
         <tr><td>Tricolon (rule of three)</td><td>Three parallel items</td><td>"Clear, concise, compassionate."</td></tr>
         <tr><td>Metaphor / simile</td><td>Implicit / explicit comparison</td><td>"Arteries are highways" / "like a clogged highway"</td></tr>
         <tr><td>Hyperbole</td><td>Deliberate exaggeration</td><td>"I've told you a million times."</td></tr>
         <tr><td>Rhetorical question</td><td>A question meant to provoke thought</td><td>"How many of you have waited hours in an ER?"</td></tr>
         <tr><td>Onomatopoeia</td><td>Words that imitate sounds</td><td>"The monitor beeped."</td></tr></table>
         <p>Use devices sparingly: one or two well-placed devices in an introduction or conclusion are memorable; too many sound gimmicky.</p>`,
        `<p>Classical rhetoric treated style (<i>elocutio</i>) as one of five canons alongside invention, arrangement, memory and delivery. Atkinson's research on political speeches found three-part lists and contrasts reliably triggered applause, evidence that devices cue audience response timing.</p>
         <p>Metaphors are not just decoration: conceptual metaphor theory (Lakoff and Johnson) shows framing (crime as a "beast" vs a "virus") shifts which policies audiences prefer, an ethical consideration for persuasive speakers.</p>`,
      ],
      remember: 'Rule of three: Clear, Catchy, Close. Three items feel complete.',
      tryIt: 'Write a closing line for a speech on hand washing that uses alliteration or a tricolon.',
    },
  ],
  flashcards: [
    card('Oral style', 'Speech language for the ear: short sentences, direct address, repetition, concrete words.'),
    card('Concrete vs abstract words', 'Concrete words create images ("crowded ER"); abstract words are vague ("busy place").'),
    card('Inclusive language', 'Language that does not exclude or stereotype groups.'),
    card('Active voice', 'The subject does the action ("Nurses saved lives"); more vivid than passive voice.'),
    card('Anaphora', 'Repeating a word or phrase at the start of successive clauses.'),
    card('Parallelism', 'Using the same grammatical pattern across phrases.'),
    card('Antithesis', 'Contrasting ideas in parallel structure.'),
    card('Alliteration', 'Repeating initial consonant sounds.'),
    card('Tricolon', 'A series of three parallel items; the rule of three.'),
    card('Metaphor vs simile', 'Metaphor: implicit comparison. Simile: explicit comparison with "like" or "as."'),
  ],
};

export const glossary = [
  term('Oral style', 'Language suited to listeners rather than readers.', 'speech-style'),
  term('Anaphora', 'Repeating words at the start of successive clauses.', 'speech-style', 'uh-NAF-or-uh'),
  term('Antithesis', 'Placing contrasting ideas side by side in parallel form.', 'speech-style', 'an-TITH-uh-sis'),
  term('Tricolon', 'A set of three parallel words, phrases or clauses.', 'speech-style', 'try-KOH-lon'),
];

export const questions = [
  q('ss1', 'speech-style', 1, 'Why do speakers repeat important ideas?', ['Listeners can\'t go back and re-read', 'To fill time', 'Because they forgot'], 0, 'Repetition helps listeners remember.'),
  q('ss2', 'speech-style', 2, 'Compared with written style, oral style uses:', ['Shorter sentences and more repetition', 'Longer, complex sentences', 'No personal pronouns', 'More footnotes'], 0, 'Speech is written for the ear.'),
  q('ss3', 'speech-style', 2, '"Practice, patience and persistence" uses:', ['Alliteration', 'Antithesis', 'Onomatopoeia', 'Hyperbole'], 0, 'Repeated beginning sounds.'),
  q('ss4', 'speech-style', 2, '"The heart is a pump" is a:', ['Metaphor', 'Simile', 'Rhetorical question', 'Hyperbole'], 0, 'A metaphor compares without "like" or "as."'),
  q('ss5', 'speech-style', 2, '"How many of you have waited hours in an ER?" asked without expecting an answer is a:', ['Rhetorical question', 'Closed question', 'Probing question', 'Metaphor'], 0, 'Rhetorical questions provoke thought.'),
  q('ss6', 'speech-style', 2, '"A crowded, noisy ER waiting room" instead of "a busy place" is an example of:', ['Concrete language', 'Abstract language', 'Jargon', 'Passive voice'], 0, 'Concrete words create pictures.'),
  q('ss7', 'speech-style', 3, '"Ask not what your country can do for you; ask what you can do for your country" uses:', ['Antithesis', 'Alliteration', 'Onomatopoeia', 'Simile'], 0, 'It contrasts ideas in parallel structure.'),
  q('ss8', 'speech-style', 3, 'Repeating "I have a dream" at the start of several sentences is called:', ['Anaphora', 'Antithesis', 'Hyperbole', 'Simile'], 0, 'Anaphora is repetition at the start of clauses.'),
  q('ss9', 'speech-style', 3, 'Which sentence uses active voice?', ['"Nurses vaccinated 300 students."', '"300 students were vaccinated."', '"Vaccinations were given."', '"It was decided that vaccines would be given."'], 0, 'In active voice, the subject does the action.'),
  q('ss10', 'speech-style', 3, 'Select all examples of inclusive language.', ['"Firefighter" instead of "fireman"', '"A person with diabetes" if that is their preference', '"Everyone should bring their book"', '"Every nurse should bring her badge" for a mixed group'], [0, 1, 2], 'Assuming all nurses are women excludes others.'),
  q('ss11', 'speech-style', 3, '"Clear, concise, compassionate" is an example of a:', ['Tricolon', 'Simile', 'Antithesis', 'Rhetorical question'], 0, 'Three parallel items form a tricolon.'),
  q('ss12', 'speech-style', 3, 'Why should rhetorical devices be used sparingly?', ['Too many sound gimmicky and distract from the message', 'They are against speech rules', 'Audiences never notice them', 'They only work in writing'], 0, 'A few well-placed devices are most memorable.'),
  q('ss13', 'speech-style', 3, '"Her voice was as calm as a lake" is a:', ['Simile', 'Metaphor', 'Anaphora', 'Tricolon'], 0, 'Similes use "like" or "as."'),
  q('ss14', 'speech-style', 4, 'In classical rhetoric, style (elocutio) is one of five canons. Which list is correct?', ['Invention, arrangement, style, memory, delivery', 'Attention, need, satisfaction, visualization, action', 'Ethos, pathos, logos, kairos, telos', 'Forming, storming, norming, performing, adjourning'], 0, 'These are Cicero\'s five canons of rhetoric.'),
];
