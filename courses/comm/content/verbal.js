// Unit 4: Verbal Messaging (Bowman ch. 4).
// How language works (symbols, meaning, rules) and how word choices help or hurt.
import { q, card, term } from './kit.js';
import * as more from './more/verbal.js';

const how = {
  id: 'language',
  title: 'How language works',
  summary: 'Words are symbols with agreed-on meanings, governed by rules, and meanings live in people.',
  objectives: [
    'Explain why language is symbolic, arbitrary and rule-governed.',
    'Distinguish denotative and connotative meaning.',
    'Describe levels of abstraction and the link between language and thought.',
  ],
  sections: [
    {
      id: 'symbols',
      title: 'Symbols, rules and meaning',
      levels: [
        `<p>Words are like name tags we agree to put on things. "Cat" is just a sound, but we all agree it means the furry animal. In another language, it is a totally different sound.</p>`,
        `<ul><li>Language is <b>symbolic</b>: words stand for things, ideas and feelings.</li>
         <li>Language is <b>arbitrary</b>: there is no natural reason a word means what it does. We agree on it.</li>
         <li>Language follows <b>rules</b>: grammar rules, sound rules and rules for what is polite in a situation.</li>
         <li><b>Denotation</b> is the dictionary meaning of a word. <b>Connotation</b> is the feeling or extra meaning it carries. "Thrifty" and "cheap" have similar denotations but very different connotations.</li></ul>`,
        `<p><b>Language</b> is a system of symbols and rules for combining them. Key properties:</p>
         <ul><li><b>Symbolic and arbitrary</b>: no inherent link between word and referent.</li>
         <li><b>Rule-governed</b>:
           <ul><li><b>Phonological</b> rules: how words sound.</li>
           <li><b>Syntactic</b> rules: word order and grammar ("The nurse checked the chart" vs "Chart the checked nurse").</li>
           <li><b>Semantic</b> rules: what words mean.</li>
           <li><b>Pragmatic</b> rules: how to interpret language in context ("Can you pass the salt?" is a request, not a question about ability).</li></ul></li>
         <li><b>Meanings are in people</b>: the <b>triangle of meaning</b> (Ogden and Richards) shows that a symbol connects to its referent only through a person's thought.</li></ul>
         <p><b>Denotative</b> meaning is the literal, shared definition. <b>Connotative</b> meaning is the emotional and personal association. "Elderly," "senior" and "old" share a denotation but not a connotation.</p>`,
        `<p>Saussure distinguished the <b>signifier</b> (sound or mark) from the <b>signified</b> (concept) and stressed that signs get meaning from their differences from other signs. Peirce added icons, indexes and symbols: only symbols are fully arbitrary, while icons resemble their objects and indexes are causally linked (smoke to fire). Pragmatics research (Grice's cooperative principle) explains how listeners infer implied meanings by assuming speakers are being relevant, truthful, clear and appropriately brief.</p>`,
      ],
      remember: 'DENotation = DENtionary (dictionary) meaning. CONnotation = CONnected feelings.',
    },
    {
      id: 'abstraction',
      title: 'Abstraction and language shaping thought',
      levels: [
        `<p>Some words are fuzzy, like "stuff" or "soon." Others are very clear, like "my blue backpack" or "at 3:00." Clear words help people understand you.</p>`,
        `<ul><li><b>Abstract</b> words are general and vague ("health," "be good").</li>
         <li><b>Concrete</b> words are specific and clear ("walk 30 minutes a day," "be home by 10").</li>
         <li>Using concrete words prevents misunderstandings.</li>
         <li>Some people believe the language we speak affects how we think. This is called the <b>Sapir-Whorf hypothesis</b>.</li></ul>`,
        `<p>The <b>ladder of abstraction</b> (Hayakawa) runs from very abstract at the top to very concrete at the bottom: "health care" → "medication" → "pain medication" → "acetaminophen 650 mg by mouth every 6 hours."</p>
         <ul><li>Abstract language is useful for summaries and big ideas but invites misunderstanding.</li>
         <li><b>Behavioral descriptions</b> (concrete) work better for feedback and instructions: not "be more professional" but "arrive by 6:45 and put your phone away during report."</li>
         <li><b>Equivocal</b> words have more than one meaning ("The patient is positive"). <b>Euphemisms</b> soften harsh ideas ("passed away"). <b>Jargon</b> is specialized language of a group.</li></ul>
         <p><b>Linguistic relativity</b> (the <b>Sapir-Whorf hypothesis</b>): language shapes how we perceive and think. The strong version (<b>linguistic determinism</b>, language decides thought) is rejected; the weak version (language influences what we notice and remember) has support.</p>`,
        `<p>Evidence for weak linguistic relativity includes color research (Russian speakers, who have separate basic words for light and dark blue, discriminate those shades faster) and spatial cognition (speakers of languages using cardinal directions, like Guugu Yimithirr, keep track of north even indoors). Lera Boroditsky's work on grammatical gender and time metaphors drew attention and some failed replications, so effect sizes remain debated.</p>`,
      ],
      remember: 'Climb down the ladder: the more concrete the word, the clearer the message.',
      tryIt: 'Rewrite "Take care of yourself after surgery" as three concrete instructions.',
    },
  ],
  flashcards: [
    card('Language', 'A system of symbols and rules for combining them.'),
    card('Arbitrary symbols', 'Words have no natural connection to what they represent; meaning is agreed on.'),
    card('Denotation', 'The literal, dictionary meaning of a word.'),
    card('Connotation', 'The emotional or personal associations a word carries.'),
    card('Syntactic rules', 'Rules for word order and grammar.'),
    card('Pragmatic rules', 'Rules for interpreting language in context ("Can you pass the salt?" is a request).'),
    card('Ladder of abstraction', 'A range of words from abstract (general) to concrete (specific). Hayakawa.'),
    card('Sapir-Whorf hypothesis', 'Linguistic relativity: language influences how we perceive and think.'),
    card('Equivocal language', 'Words with more than one meaning that can cause confusion.'),
  ],
};

const choices = {
  id: 'word-choices',
  title: 'Words that help and words that hurt',
  summary: 'I-language, owning your words and avoiding biased or inflammatory language make messages clearer and kinder.',
  objectives: [
    'Use I-language instead of you-language in difficult conversations.',
    'Distinguish facts, inferences and opinions.',
    'Recognize biased, inflammatory and powerless language.',
  ],
  sections: [
    {
      id: 'i-language',
      title: 'I-language, facts and inferences',
      levels: [
        `<p>Saying "You made me mad!" can start a fight. Saying "I felt upset when the plan changed" tells how you feel without blaming. That is a kinder way to talk.</p>`,
        `<ul><li><b>You-language</b> blames: "You never listen."</li>
         <li><b>I-language</b> owns your feelings: "I feel ignored when I'm interrupted."</li>
         <li>A <b>fact</b> can be checked ("She arrived at 7:20"). An <b>inference</b> is a guess based on facts ("She doesn't care about the job"). An <b>opinion</b> is a judgment ("She is a bad employee").</li></ul>
         <p>Mixing these up leads to arguments.</p>`,
        `<p><b>I-language</b> takes responsibility for your own feelings and reduces defensiveness. A full I-message has three parts:</p>
         <ol><li>The <b>behavior</b>: "When the med cart was left unlocked..."</li>
         <li>Your <b>feeling</b>: "...I felt worried..."</li>
         <li>The <b>consequence</b> or reason: "...because a patient could get into it."</li></ol>
         <p><b>You-language</b> ("You're so careless") assigns blame and invites defensiveness. Overusing "I" can sound self-centered, so <b>we-language</b> ("We need to keep the cart locked") is useful when building teamwork.</p>
         <p><b>Fact-inference confusion</b> happens when we treat a guess as if it were known. Facts are observable and verifiable; inferences go beyond what was observed; opinions add evaluation. Good communicators label inferences ("It seems like...") and check them.</p>`,
        `<p>Research on I-statements finds they lower perceived hostility, but in heated conflict, recipients still react mostly to the speaker's tone and the relationship history; Simmons and colleagues found I-statements did not always outperform you-statements when the core complaint was the same. Linguists also note that "I feel that you are lazy" is a you-statement in disguise: the feeling word is followed by a judgment, not a feeling.</p>`,
      ],
      remember: 'I-message = When (behavior), I feel (feeling), because (consequence).',
      tryIt: 'Turn "You always leave your dishes for me" into a three-part I-message.',
    },
    {
      id: 'biased',
      title: 'Biased, inflammatory and powerless language',
      levels: [
        `<p>Mean names and words that put down a whole group of people hurt. Kind communicators choose words that respect everyone.</p>`,
        `<ul><li><b>Biased language</b> unfairly puts down or leaves out groups of people, like calling every doctor "he."</li>
         <li><b>Person-first language</b> puts the person before the condition: "a patient with diabetes" instead of "a diabetic."</li>
         <li><b>Inflammatory language</b> uses loaded words to stir up strong emotions, like name calling.</li>
         <li><b>Powerless language</b> sounds unsure: lots of "um," "sort of," "I'm no expert, but..."</li></ul>`,
        `<p><b>Biased language</b> includes sexist terms (assuming "nurse" means a woman, "fireman" instead of "firefighter"), racist and ageist terms, and labels that reduce a person to one trait. Inclusive alternatives:</p>
         <ul><li>Gender-neutral terms ("chair," "police officer," singular "they" when gender is unknown).</li>
         <li><b>Person-first</b> language ("person with a substance use disorder") or <b>identity-first</b> language ("autistic person") as the group or person prefers. Ask when unsure.</li></ul>
         <p><b>Inflammatory language</b>: loaded words and labels meant to provoke ("snowflake," "thug"). <b>Profanity</b> and slurs damage credibility in most professional contexts.</p>
         <p><b>Powerful vs powerless language</b>: powerless forms include <b>hedges</b> ("kind of"), <b>hesitations</b> ("uh"), <b>tag questions</b> ("...right?"), <b>disclaimers</b> ("This might be wrong, but...") and <b>intensifiers</b> overused ("so, so important"). Powerful speech is direct and fluent and is generally rated more credible, though some hedging signals politeness and openness, which can help relationships.</p>`,
        `<p>Studies of courtroom testimony (O'Barr and Atkins, 1982) found witnesses using powerless speech were judged less credible regardless of gender, reframing "women's language" (Lakoff) as a pattern tied to status rather than gender. Later work on tag questions found many are facilitative (inviting others in) rather than uncertain, so context matters. Language guides from medical journals (AMA Manual of Style) now recommend person-first language for diseases while recognizing identity-first preferences in Deaf and autistic communities.</p>`,
      ],
      remember: 'Person first: say the person, then the condition.',
    },
  ],
  flashcards: [
    card('I-language', 'Owning your feelings: "I feel worried when..." Reduces defensiveness.'),
    card('You-language', 'Blaming language: "You always..." Increases defensiveness.'),
    card('Parts of an I-message', 'Behavior, feeling, consequence: "When X, I feel Y, because Z."'),
    card('Fact vs inference', 'Fact: observable and verifiable. Inference: a conclusion that goes beyond what was observed.'),
    card('Person-first language', 'Naming the person before the condition: "a patient with diabetes."'),
    card('Inflammatory language', 'Loaded words or labels meant to provoke strong emotion.'),
    card('Powerless language', 'Hedges, hesitations, tag questions and disclaimers that reduce perceived credibility.'),
    card('Biased language', 'Words that unfairly exclude, stereotype or demean groups of people.'),
  ],
};

const unit = {
  id: 'verbal',
  title: 'Verbal Messaging',
  intro: 'How language works as a system of symbols and rules, why meaning lives in people, and how to choose words that are clear, fair and effective.',
  lessons: [how, choices],
  glossary: [
    term('Denotation', 'Literal dictionary meaning.', 'language', 'dee-noh-TAY-shun'),
    term('Connotation', 'Emotional or personal meaning attached to a word.', 'language', 'kon-oh-TAY-shun'),
    term('Syntax', 'Rules for word order and grammar.', 'language', 'SIN-tax'),
    term('Pragmatics', 'How context shapes the meaning of what is said.', 'language', 'prag-MAT-iks'),
    term('Triangle of meaning', 'Model showing words link to things only through people\'s thoughts (Ogden and Richards).', 'language'),
    term('Abstraction', 'How general or specific a word is.', 'language'),
    term('Euphemism', 'A mild word substituted for a harsh one.', 'language', 'YOO-fuh-miz-um'),
    term('Jargon', 'Specialized vocabulary of a group or profession.', 'language'),
    term('Linguistic relativity', 'The idea that language influences thought (Sapir-Whorf).', 'language'),
    term('I-language', 'Statements that own your feelings rather than blame.', 'word-choices'),
    term('Inference', 'A conclusion drawn from facts that goes beyond them.', 'word-choices'),
    term('Hedge', 'A word that softens a claim, like "sort of."', 'word-choices'),
  ],
  questions: [
    q('l1', 'language', 1, 'Why do different languages have different words for "cat"?', ['Words are agreed-on labels, not natural names', 'Cats look different in each country', 'Only one language is right'], 0, 'Words are arbitrary symbols people agree on.'),
    q('l2', 'language', 1, 'Which is clearer?', ['"Be home by 10 p.m."', '"Be home at a good time."', '"Don\'t be late, okay?"'], 0, 'Concrete words leave less room for misunderstanding.'),
    q('l3', 'language', 2, 'The dictionary meaning of a word is its:', ['Denotation', 'Connotation', 'Syntax', 'Jargon'], 0, 'Denotation is the literal definition.'),
    q('l4', 'language', 2, '"Thrifty" and "cheap" have similar dictionary meanings but different feelings attached. The feelings are the words\':', ['Connotations', 'Denotations', 'Syntax', 'Phonology'], 0, 'Connotation is the emotional association.'),
    q('l5', 'language', 2, 'Language is called arbitrary because:', ['There is no natural link between a word and what it stands for', 'People speak randomly', 'Grammar has no rules', 'Words never change'], 0, 'Meaning comes from agreement, not nature.'),
    q('l6', 'language', 2, 'Which word is most concrete?', ['Acetaminophen 650 mg', 'Medicine', 'Health care', 'Treatment'], 0, 'The specific drug and dose is the bottom of the ladder of abstraction.'),
    q('l7', 'language', 2, 'The idea that the language we speak influences how we think is the:', ['Sapir-Whorf hypothesis', 'Johari window', 'Triangle of meaning', 'Media richness theory'], 0, 'Also called linguistic relativity.'),
    q('l8', 'language', 2, 'Specialized vocabulary used by a profession, like "NPO" or "PRN," is:', ['Jargon', 'A euphemism', 'Connotation', 'Slang from the 1980s'], 0, 'Jargon helps insiders but creates semantic noise for outsiders.'),
    q('l9', 'language', 3, '"Can you pass the salt?" is understood as a request, not a question about ability. Which rules explain this?', ['Pragmatic rules', 'Phonological rules', 'Syntactic rules', 'Semantic rules only'], 0, 'Pragmatic rules interpret language in context.'),
    q('l10', 'language', 3, '"Chart the checked nurse" breaks which type of rule?', ['Syntactic', 'Pragmatic', 'Phonological', 'Ethical'], 0, 'Syntax governs word order.'),
    q('l11', 'language', 3, 'The triangle of meaning shows that a word connects to the thing it names:', ['Only through a person\'s thoughts', 'Directly and naturally', 'Only in writing', 'Only in one language'], 0, 'Ogden and Richards: meanings are in people.'),
    q('l12', 'language', 3, '"The test came back positive" confuses a patient who thinks positive means good news. This is:', ['Equivocal language', 'A euphemism', 'Powerful language', 'Person-first language'], 0, 'Equivocal words have more than one meaning.'),
    q('l13', 'language', 3, 'Saying "passed away" instead of "died" is an example of a:', ['Euphemism', 'Hedge', 'Jargon term', 'Syntactic error'], 0, 'Euphemisms soften harsh ideas.'),
    q('l14', 'language', 3, 'Which version of the Sapir-Whorf hypothesis has research support?', ['Weak: language influences perception and thought', 'Strong: language completely determines thought', 'Neither has any support', 'Both are proven equally'], 0, 'Linguistic determinism (strong) is rejected; relativity (weak) has support.'),
    q('l15', 'language', 3, 'Select all that are concrete, behavioral descriptions.', ['"You arrived at 7:20 for a 7:00 shift."', '"You left two call lights unanswered."', '"You have a bad attitude."', '"Be more professional."'], [0, 1], 'Attitude and professionalism are abstract judgments.'),
    q('l16', 'language', 4, 'Grice\'s cooperative principle explains:', ['How listeners infer implied meaning by assuming speakers are relevant and truthful', 'Why groups cooperate on projects', 'How to share credit in speeches', 'Why language is arbitrary'], 0, 'Implicature relies on assumed cooperation.'),
    q('w1', 'word-choices', 1, 'Which is kinder and less likely to start a fight?', ['"I felt hurt when plans changed."', '"You ruined everything!"', '"You always do this."'], 0, 'I-language shares feelings without blame.'),
    q('w2', 'word-choices', 1, 'Calling people names usually:', ['Makes conversations worse', 'Helps solve problems', 'Shows respect'], 0, 'Inflammatory words stir up anger.'),
    q('w3', 'word-choices', 2, '"You never listen to me" is an example of:', ['You-language', 'I-language', 'We-language', 'Person-first language'], 0, 'It blames the other person.'),
    q('w4', 'word-choices', 2, 'Which statement is a fact rather than an inference?', ['"She clocked in at 7:20."', '"She doesn\'t care about her job."', '"She is lazy."', '"She is the worst nurse on the floor."'], 0, 'Facts are observable and verifiable.'),
    q('w5', 'word-choices', 2, 'Which is person-first language?', ['A patient with diabetes', 'A diabetic', 'The diabetic in room 4', 'Diabetics'], 0, 'Person first, then the condition.'),
    q('w6', 'word-choices', 2, '"I\'m probably wrong, but maybe we could, um, sort of try this?" shows:', ['Powerless language', 'Powerful language', 'Inflammatory language', 'Jargon'], 0, 'Disclaimers, hesitations and hedges sound unsure.'),
    q('w7', 'word-choices', 2, 'Using "firefighter" instead of "fireman" is an example of:', ['Inclusive, unbiased language', 'Jargon', 'A euphemism', 'Powerless language'], 0, 'Gender-neutral terms avoid sexist bias.'),
    q('w8', 'word-choices', 2, 'Loaded labels meant to provoke strong emotion are:', ['Inflammatory language', 'Concrete language', 'Denotations', 'Tag questions'], 0, 'Inflammatory language stirs anger and hurts credibility.'),
    q('w9', 'word-choices', 3, 'Which is a complete three-part I-message?', ['"When the cart is left unlocked, I feel worried, because a patient could reach the meds."', '"I feel that you are careless."', '"You need to lock the cart."', '"I\'m upset."'], 0, 'Behavior, feeling, consequence.'),
    q('w10', 'word-choices', 3, '"I feel that you are lazy" is really:', ['A you-statement disguised as an I-statement', 'A model I-message', 'A fact', 'Person-first language'], 0, 'A judgment follows "I feel that," not a feeling.'),
    q('w11', 'word-choices', 3, 'Why does I-language tend to reduce defensiveness?', ['It describes your experience instead of judging the other person', 'It is louder', 'It avoids all feelings', 'It always ends the conversation'], 0, 'Ownership invites the listener to understand rather than defend.'),
    q('w12', 'word-choices', 3, 'Select all forms of powerless language.', ['Hedges ("kind of")', 'Tag questions ("...right?")', 'Disclaimers ("I\'m no expert, but")', 'Direct, fluent statements'], [0, 1, 2], 'Direct, fluent speech is powerful language.'),
    q('w13', 'word-choices', 3, 'Your coworker skipped the huddle. You think "She doesn\'t respect the team." What is the best next step?', ['Treat it as an inference and check it with her', 'Tell everyone she disrespects the team', 'Report her immediately', 'Assume it is a fact'], 0, 'Avoid fact-inference confusion by checking.'),
    q('w14', 'word-choices', 3, 'When you are unsure whether someone prefers person-first or identity-first language, you should:', ['Ask or follow how they describe themselves', 'Always use identity-first', 'Avoid mentioning them', 'Use whatever is shortest'], 0, 'Preferences vary; follow the person\'s lead.'),
    q('w15', 'word-choices', 3, 'When might "we-language" work better than "I-language"?', ['When building shared responsibility on a team', 'When blaming someone', 'When disclosing a private feeling', 'Never'], 0, 'We-language signals shared ownership.'),
    q('w16', 'word-choices', 4, 'O\'Barr and Atkins\'s courtroom studies found that powerless speech:', ['Lowered credibility for both men and women', 'Only affected women', 'Increased credibility', 'Had no effect on juries'], 0, 'They linked the pattern to status, not gender.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
