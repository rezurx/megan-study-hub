// Unit 5: Nonverbal Messaging (Bowman ch. 5).
// Principles and functions of nonverbal communication and its types (codes).
import { q, card, term } from './kit.js';
import * as more from './more/nonverbal.js';

const principles = {
  id: 'nv-basics',
  title: 'What nonverbal communication does',
  summary: 'Everything except the words themselves sends a message, and it often matters more than the words.',
  objectives: [
    'Define nonverbal communication and explain how it differs from verbal communication.',
    'Describe the functions of nonverbal communication: repeating, substituting, complementing, contradicting, regulating, accenting.',
    'Explain why nonverbal cues are ambiguous and culture-bound.',
  ],
  sections: [
    {
      id: 'nv-define',
      title: 'Nonverbal communication and its features',
      levels: [
        `<p>You can tell when a friend is sad even if they say "I'm fine." Their face, voice and body tell you. Those messages without words are called nonverbal communication.</p>`,
        `<p><b>Nonverbal communication</b> is every message other than the words themselves: facial expressions, eye contact, gestures, posture, tone of voice, touch, space, clothing and even time.</p>
         <ul><li>It is <b>always happening</b> when people can see or hear you.</li>
         <li>It is <b>ambiguous</b>: crossed arms could mean angry, cold or comfortable.</li>
         <li>It is often <b>more believable</b> than words when they disagree.</li>
         <li>It varies by <b>culture</b>.</li></ul>`,
        `<p><b>Nonverbal communication</b> is the process of sending and receiving messages without words. Note that <b>vocal</b> does not mean verbal: tone, pitch and pauses are vocal but nonverbal (<b>paralanguage</b>).</p>
         <p>How nonverbal differs from verbal:</p>
         <ul><li><b>Continuous</b>: it flows without clear beginning and end, unlike words.</li>
         <li><b>Multichannel</b>: face, voice and body send cues at once.</li>
         <li><b>Ambiguous</b>: one cue can have many meanings, so read clusters of cues in context.</li>
         <li><b>Less conscious</b> and harder to control, which is why we trust it when words and body conflict.</li>
         <li>Strongest at expressing <b>emotions and relationship</b> messages (liking, power, closeness).</li>
         <li>Some cues are close to <b>universal</b> (basic facial expressions of emotion), but most are <b>culture-bound</b> (gestures, eye contact, space).</li></ul>`,
        `<p>The often-quoted "93% of meaning is nonverbal" comes from Mehrabian's 1967 studies, which tested single words spoken with conflicting tones and faces, about liking only. Mehrabian himself says it does not apply to communication in general. Ekman's cross-cultural studies supported universal recognition of a few basic emotions, but later work (Barrett's theory of constructed emotion; studies with the Himba and Trobriand Islanders) argues recognition depends more on context and learned concepts than once thought. Deception research shows people detect lies only slightly better than chance (about 54% in Bond and DePaulo's meta-analysis), so "reading body language" for lies is unreliable.</p>`,
      ],
      remember: 'When words and body disagree, people believe the body. Make them match.',
    },
    {
      id: 'nv-functions',
      title: 'How nonverbal and verbal messages work together',
      levels: [
        `<p>Sometimes you nod while you say "yes." Sometimes you just wave instead of saying "hi." Your body can help your words, replace them, or even disagree with them.</p>`,
        `<p>Nonverbal cues can:</p>
         <ul><li><b>Repeat</b> the words: saying "go left" and pointing left.</li>
         <li><b>Substitute</b> for words: a thumbs-up instead of "good job."</li>
         <li><b>Complement</b> words: a warm tone with "I missed you."</li>
         <li><b>Contradict</b> words: saying "I'm fine" with tears in your eyes.</li>
         <li><b>Regulate</b> conversation: raising a hand to take a turn.</li>
         <li><b>Accent</b> words: pounding the table on "now."</li></ul>`,
        `<table><tr><th>Function</th><th>What it does</th><th>Example</th></tr>
         <tr><td><b>Repeating</b></td><td>Says the same thing as the words</td><td>"Three times a day" while holding up three fingers</td></tr>
         <tr><td><b>Substituting</b></td><td>Replaces words</td><td>A nod for "yes"; a finger to the lips for "quiet"</td></tr>
         <tr><td><b>Complementing</b></td><td>Adds to or fits the words' meaning</td><td>Gentle voice while delivering bad news</td></tr>
         <tr><td><b>Contradicting</b></td><td>Conflicts with the words</td><td>"I\'m not nervous" with shaking hands</td></tr>
         <tr><td><b>Regulating</b></td><td>Manages turn taking</td><td>Leaning forward and inhaling to signal you want to speak</td></tr>
         <tr><td><b>Accenting</b></td><td>Emphasizes part of a message</td><td>Stressing a word or tapping the paper on the key line</td></tr></table>
         <p>Repeating and complementing are easy to mix up: repeating could stand alone with the same meaning (pointing left); complementing adds a layer the words alone lack (warmth, sincerity).</p>
         <p>Nonverbal cues also help <b>manage impressions</b>, <b>express emotion</b>, <b>signal relationships</b> (liking, dominance) and help deceive or detect deception, imperfectly.</p>`,
        `<p>Ekman and Friesen classified body movements: <b>emblems</b> (gestures with direct verbal translations, like the peace sign, which substitute for words), <b>illustrators</b> (movements that accompany speech and repeat or accent it), <b>affect displays</b> (facial expressions of emotion), <b>regulators</b> (cues that manage turn taking) and <b>adaptors</b> (self-touching or object manipulation that release tension, like clicking a pen). Emblems are highly culture specific: the "OK" sign is offensive in parts of Europe and Latin America.</p>`,
      ],
      remember: 'Six functions: Repeat, Substitute, Complement, Contradict, Regulate, Accent. "Really Smart Cats Can Read Anything."',
    },
  ],
  flashcards: [
    card('Nonverbal communication', 'Messages sent without words: face, eyes, gestures, voice, touch, space, time, appearance.'),
    card('Why nonverbal is believed over words', 'It is less conscious and harder to control, so people trust it when the two conflict.'),
    card('Repeating', 'A nonverbal cue that says the same thing as the words (pointing while saying "over there").'),
    card('Substituting', 'A nonverbal cue that replaces words (a nod for yes).'),
    card('Complementing', 'A nonverbal cue that adds to the words\' meaning (warm tone with "I missed you").'),
    card('Contradicting', 'A nonverbal cue that conflicts with the words ("I\'m fine" while crying).'),
    card('Regulating', 'Nonverbal cues that manage turn taking in conversation.'),
    card('Accenting', 'A nonverbal cue that emphasizes part of a verbal message.'),
  ],
};

const codes = {
  id: 'nv-codes',
  title: 'Types of nonverbal communication',
  summary: 'Body, face and eyes, voice, touch, space, time, appearance and environment all send messages.',
  objectives: [
    'Identify kinesics, oculesics, paralanguage, haptics, proxemics, chronemics, artifacts and environment.',
    'Describe Hall\'s four zones of personal space.',
    'Apply nonverbal skills in professional and health care settings.',
  ],
  sections: [
    {
      id: 'body-voice',
      title: 'Body, face, eyes and voice',
      levels: [
        `<p>Your body talks! A smile says "I'm happy." Looking at someone shows you are listening. A loud, fast voice can sound angry, and a soft, slow voice can sound calm.</p>`,
        `<ul><li><b>Kinesics</b>: body movement, gestures and posture.</li>
         <li><b>Facial expressions</b> show emotions.</li>
         <li><b>Oculesics</b>: eye behavior, like eye contact.</li>
         <li><b>Paralanguage</b> (vocalics): how you say something, like tone, volume, speed, pauses and "um."</li></ul>
         <p>"I'm SO happy for you" can sound sincere or sarcastic depending on paralanguage.</p>`,
        `<p><b>Kinesics</b> is the study of body movement: gestures, posture and body orientation. An <b>open posture</b> (uncrossed arms, facing the person) signals interest; leaning forward signals engagement.</p>
         <p><b>Facial expressions</b> communicate emotion; people also use <b>display rules</b> (cultural norms for when to show or hide emotions), like hiding disappointment when receiving a gift.</p>
         <p><b>Oculesics</b> (eye behavior) regulates conversation, shows attention and signals intimacy or dominance. In mainstream U.S. culture, steady eye contact suggests honesty; in many East Asian, Indigenous and other cultures, lowering the eyes shows respect, especially to elders or authority.</p>
         <p><b>Paralanguage</b> (<b>vocalics</b>) is everything vocal except the words: <b>pitch</b>, <b>rate</b>, <b>volume</b>, <b>tone</b>, <b>pauses</b>, and <b>vocalized pauses</b> or fillers ("um," "like"). Sarcasm lives almost entirely in paralanguage. In patient care, a calm, slower rate and lower volume help de-escalate an anxious patient.</p>`,
        `<p>Birdwhistell, who coined "kinesics," argued body movement is learned and culture specific, building a "kinemic" grammar parallel to phonemes; his strong claims are now seen as overstated. Research on <b>nonverbal immediacy</b> (Mehrabian; Andersen) links smiling, eye contact, forward lean and vocal variety to liking and, in classrooms, to student motivation and perceived learning. The "power posing" claims (Carney, Cuddy and Yap, 2010) about hormones did not replicate, though small effects on felt confidence may remain.</p>`,
      ],
      remember: 'KIN-esics = body language (your kin can read it). Para-language = beside the words.',
    },
    {
      id: 'space-touch-time',
      title: 'Space, touch, time and appearance',
      levels: [
        `<p>Standing really close to a stranger feels weird. That is because everyone has a "bubble" of personal space. Being on time, how you dress and a pat on the back also send messages.</p>`,
        `<ul><li><b>Proxemics</b>: how we use space and distance.</li>
         <li><b>Haptics</b>: touch, like a handshake or a hug.</li>
         <li><b>Chronemics</b>: how we use time, like being on time or late.</li>
         <li><b>Artifacts</b>: objects and appearance, like clothes, badges, tattoos.</li>
         <li><b>Environment</b>: the room itself, like lighting, furniture and noise.</li></ul>`,
        `<p><b>Proxemics</b>: Edward T. Hall described four distance zones for mainstream U.S. culture:</p>
         <table><tr><th>Zone</th><th>Distance</th><th>Used for</th></tr>
         <tr><td><b>Intimate</b></td><td>0 to 18 inches</td><td>Close partners, family, comforting; also physical care</td></tr>
         <tr><td><b>Personal</b></td><td>18 inches to 4 feet</td><td>Friends, conversations</td></tr>
         <tr><td><b>Social</b></td><td>4 to 12 feet</td><td>Professional and business interactions</td></tr>
         <tr><td><b>Public</b></td><td>12 feet and beyond</td><td>Speeches, lectures</td></tr></table>
         <p>Nurses enter intimate space constantly, so explaining before touching ("I'm going to listen to your lungs now") respects the patient. <b>Territoriality</b> is claiming space (a patient's room, a seat in class).</p>
         <p><b>Haptics</b>: touch can be functional-professional (an exam), social-polite (a handshake), friendship-warmth, love-intimacy, or sexual. Touch norms vary widely by culture and person; consent matters.</p>
         <p><b>Chronemics</b>: <b>monochronic</b> cultures (U.S., Germany) treat time as linear and value punctuality and one task at a time; <b>polychronic</b> cultures (many Latin American, Middle Eastern and African cultures) treat time as flexible and relationships as more important than schedules. Status matters too: people may wait longer for high-status people.</p>
         <p><b>Artifacts and appearance</b> (scrubs, a name badge, jewelry) shape first impressions and credibility. <b>Environment</b> (lighting, seating, temperature, privacy curtains) affects comfort and how freely people talk.</p>`,
        `<p>Burgoon's <b>expectancy violations theory</b> explains reactions when someone breaks our spatial or touch expectations: we judge the violation by its <b>valence</b> and the violator's <b>reward value</b>. A close approach from someone we like may be a positive violation; from a stranger, a negative one. Hall's zones were based on observations of middle-class adults in the northeastern U.S. and are not universal; contact cultures (for example in the Mediterranean and Latin America) use closer distances and more touch than noncontact cultures (Northern Europe, East Asia).</p>`,
      ],
      remember: 'Hall\'s zones in feet: Intimate under 1.5, Personal 1.5 to 4, Social 4 to 12, Public 12+.',
      tryIt: 'Next time you are in line, notice how far apart people stand. Which of Hall\'s zones is that?',
    },
  ],
  flashcards: [
    card('Kinesics', 'Body movement, gestures and posture.'),
    card('Oculesics', 'Eye behavior, including eye contact.'),
    card('Paralanguage (vocalics)', 'How something is said: pitch, rate, volume, tone, pauses, fillers.'),
    card('Proxemics', 'The use of space and distance in communication.'),
    card('Hall\'s four zones', 'Intimate (0 to 18 in), personal (18 in to 4 ft), social (4 to 12 ft), public (12+ ft).'),
    card('Haptics', 'Communication through touch.'),
    card('Chronemics', 'How time is used and perceived in communication (monochronic vs polychronic).'),
    card('Artifacts', 'Objects and appearance that communicate: clothing, badges, jewelry, tattoos.'),
    card('Display rules', 'Cultural norms about when and how to show emotions.'),
  ],
};

const unit = {
  id: 'nonverbal',
  title: 'Nonverbal Messaging',
  intro: 'How faces, bodies, voices, touch, space, time and appearance send messages, and how they work with words.',
  lessons: [principles, codes],
  glossary: [
    term('Nonverbal communication', 'Messages sent without words.', 'nv-basics'),
    term('Emblem', 'A gesture with a direct verbal translation, like a thumbs-up.', 'nv-basics'),
    term('Illustrator', 'A gesture that accompanies and illustrates speech.', 'nv-basics'),
    term('Adaptor', 'A nervous or self-soothing movement, like tapping a pen.', 'nv-basics'),
    term('Regulator', 'A cue that manages turn taking.', 'nv-basics'),
    term('Kinesics', 'Body movement and gestures.', 'nv-codes', 'kih-NEE-siks'),
    term('Oculesics', 'Eye behavior.', 'nv-codes', 'ok-yoo-LEE-siks'),
    term('Paralanguage', 'Vocal cues other than words.', 'nv-codes', 'PAIR-uh-lang-gwij'),
    term('Proxemics', 'Use of space and distance.', 'nv-codes', 'prok-SEE-miks'),
    term('Haptics', 'Communication through touch.', 'nv-codes', 'HAP-tiks'),
    term('Chronemics', 'Use of time in communication.', 'nv-codes', 'kroh-NEE-miks'),
    term('Monochronic', 'Treating time as linear and doing one thing at a time.', 'nv-codes', 'mon-oh-KRON-ik'),
  ],
  questions: [
    q('n1', 'nv-basics', 1, 'Your friend says "I\'m fine" but looks like they might cry. What should you believe more?', ['Their face and body', 'Only their words', 'Nothing at all'], 0, 'When words and body disagree, the body is usually more honest.'),
    q('n2', 'nv-basics', 1, 'Waving hello without saying anything is:', ['Nonverbal communication', 'Not communication', 'Verbal communication'], 0, 'Messages without words are nonverbal.'),
    q('n3', 'nv-basics', 2, 'Which is an example of nonverbal communication?', ['Tone of voice', 'The words in a text', 'A written essay', 'A dictionary definition'], 0, 'Tone is vocal but nonverbal (paralanguage).'),
    q('n4', 'nv-basics', 2, 'Why is nonverbal communication called ambiguous?', ['The same cue can mean different things', 'It never means anything', 'It only happens in writing', 'It is always intentional'], 0, 'Crossed arms could mean cold, angry or comfortable.'),
    q('n5', 'nv-basics', 2, 'Giving a thumbs-up instead of saying "good job" is:', ['Substituting', 'Contradicting', 'Regulating', 'Accenting'], 0, 'The gesture replaces the words.'),
    q('n6', 'nv-basics', 2, 'Saying "I\'m not nervous" with shaking hands is:', ['Contradicting', 'Repeating', 'Complementing', 'Substituting'], 0, 'The body conflicts with the words.'),
    q('n7', 'nv-basics', 2, 'Raising your hand to get a turn to speak is:', ['Regulating', 'Accenting', 'Complementing', 'Contradicting'], 0, 'Regulating cues manage turn taking.'),
    q('n8', 'nv-basics', 2, 'Nonverbal communication is especially strong at expressing:', ['Emotions and relationships', 'Complex technical details', 'Dates and times', 'Abstract theories'], 0, 'Liking, power and feelings come through nonverbally.'),
    q('n9', 'nv-basics', 3, 'A nurse says "Take one pill three times a day" while holding up three fingers. This is:', ['Repeating', 'Contradicting', 'Regulating', 'Substituting'], 0, 'The gesture says the same thing as the words.'),
    q('n10', 'nv-basics', 3, 'Using a gentle, warm voice while giving a patient bad news is:', ['Complementing', 'Repeating', 'Substituting', 'Regulating'], 0, 'The tone adds compassion the words alone lack.'),
    q('n11', 'nv-basics', 3, 'Stressing the word "now" and tapping the table as you say it is:', ['Accenting', 'Regulating', 'Substituting', 'Contradicting'], 0, 'Accenting emphasizes part of a message.'),
    q('n12', 'nv-basics', 3, 'Why do people tend to believe nonverbal cues over words when they conflict?', ['Nonverbal cues are less consciously controlled', 'Words are always lies', 'Nonverbal cues are more specific', 'People cannot hear words well'], 0, 'Less control makes them seem more genuine.'),
    q('n13', 'nv-basics', 3, 'Select all true statements about nonverbal communication.', ['It is continuous', 'It is multichannel', 'It is mostly culture-bound', 'It always has one clear meaning'], [0, 1, 2], 'It is ambiguous, not one clear meaning.'),
    q('n14', 'nv-basics', 3, 'Mehrabian\'s "93% nonverbal" finding applies to:', ['Feelings of liking when tone and words conflict, not all communication', 'Every conversation', 'Only written messages', 'Public speeches only'], 0, 'Mehrabian says it was misapplied to communication in general.'),
    q('n15', 'nv-basics', 3, 'Clicking a pen repeatedly while nervous is called an:', ['Adaptor', 'Emblem', 'Illustrator', 'Regulator'], 0, 'Adaptors release tension (Ekman and Friesen).'),
    q('n16', 'nv-basics', 4, 'Meta-analyses of deception detection find that people spot lies:', ['Only slightly better than chance', 'About 90% of the time', 'Perfectly when watching eyes', 'Worse than chance always'], 0, 'Bond and DePaulo found about 54% accuracy.'),
    q('k1', 'nv-codes', 1, 'Standing very close to a stranger usually feels:', ['Uncomfortable', 'Normal', 'Polite'], 0, 'Everyone has a personal space bubble.'),
    q('k2', 'nv-codes', 1, 'Which shows you are listening?', ['Looking at the speaker and nodding', 'Looking at your phone', 'Turning your back'], 0, 'Eye contact and nods show attention.'),
    q('k3', 'nv-codes', 2, 'The study of body movement, gestures and posture is:', ['Kinesics', 'Haptics', 'Proxemics', 'Chronemics'], 0, 'Kinesics is body language.'),
    q('k4', 'nv-codes', 2, 'Tone, pitch, rate and volume are part of:', ['Paralanguage', 'Proxemics', 'Haptics', 'Artifacts'], 0, 'Paralanguage (vocalics) is how you say it.'),
    q('k5', 'nv-codes', 2, 'A handshake is an example of:', ['Haptics', 'Chronemics', 'Oculesics', 'Proxemics'], 0, 'Haptics is touch.'),
    q('k6', 'nv-codes', 2, 'How people use and perceive time is:', ['Chronemics', 'Kinesics', 'Haptics', 'Oculesics'], 0, 'Chronos = time.'),
    q('k7', 'nv-codes', 2, 'A nurse\'s scrubs and ID badge are examples of:', ['Artifacts', 'Paralanguage', 'Regulators', 'Chronemics'], 0, 'Objects and appearance are artifacts.'),
    q('k8', 'nv-codes', 2, 'The study of eye behavior is:', ['Oculesics', 'Kinesics', 'Haptics', 'Proxemics'], 0, 'Ocular = eyes.'),
    q('k9', 'nv-codes', 3, 'According to Hall, a typical professional conversation at a desk happens in which zone?', ['Social (4 to 12 feet)', 'Intimate (0 to 18 inches)', 'Personal (18 inches to 4 feet)', 'Public (12+ feet)'], 0, 'Business interactions use social distance.'),
    q('k10', 'nv-codes', 3, 'A conversation with a good friend usually happens at which distance?', ['Personal (18 inches to 4 feet)', 'Public (12+ feet)', 'Social (4 to 12 feet)', 'Intimate (0 to 18 inches)'], 0, 'Friends talk in personal space.'),
    q('k11', 'nv-codes', 3, 'Why should a nurse explain before touching a patient during an assessment?', ['It respects the patient when entering intimate space', 'It is required by Hall\'s theory', 'It makes the exam faster', 'Patients cannot see the nurse'], 0, 'Care requires entering intimate space, so explaining builds trust and consent.'),
    q('k12', 'nv-codes', 3, 'A culture that values punctuality and doing one thing at a time is:', ['Monochronic', 'Polychronic', 'High contact', 'Collectivistic'], 0, 'Monochronic cultures see time as linear.'),
    q('k13', 'nv-codes', 3, '"Oh, GREAT job" said in a flat, slow tone usually signals sarcasm through:', ['Paralanguage', 'Proxemics', 'Artifacts', 'Haptics'], 0, 'Sarcasm lives in vocal cues.'),
    q('k14', 'nv-codes', 3, 'A patient from a culture where lowering the eyes shows respect avoids eye contact with the nurse. The nurse should:', ['Recognize a cultural norm, not assume dishonesty', 'Assume the patient is lying', 'Insist on eye contact', 'Document the patient as uncooperative'], 0, 'Eye contact norms vary by culture.'),
    q('k15', 'nv-codes', 3, 'Select all examples of environment as a nonverbal message.', ['Dim lighting in a quiet room', 'Chairs arranged in a circle', 'A privacy curtain pulled closed', 'The speaker\'s pitch'], [0, 1, 2], 'Pitch is paralanguage, not environment.'),
    q('k16', 'nv-codes', 4, 'Expectancy violations theory says our reaction to someone standing too close depends partly on:', ['The violator\'s reward value (how much we like them)', 'The room temperature only', 'Their vocabulary', 'Whether it is a weekday'], 0, 'Burgoon: valence and reward value shape whether a violation feels positive or negative.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
