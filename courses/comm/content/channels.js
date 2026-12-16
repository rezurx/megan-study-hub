// Unit 1: Messages and Channels (Bowman ch. 1).
// What communication is, the three classic models, channels and noise, and communication competence.
import { q, card, term } from './kit.js';
import * as more from './more/channels.js';

const what = {
  id: 'what',
  title: 'What communication is and how it works',
  summary: 'Communication is the process of creating shared meaning with symbols. Three models show how our thinking about it grew.',
  objectives: [
    'Define communication and its key parts: sender, receiver, message, channel, noise, feedback and context.',
    'Compare the linear, interactive and transactional models.',
    'Explain why communication is a process that is irreversible and cannot be avoided.',
  ],
  sections: [
    {
      id: 'define',
      title: 'Defining communication',
      levels: [
        `<p>Communication is how we share what is in our heads with other people. We use words, faces, hands and even emojis.</p>
         <p>When your friend smiles and you smile back, you just communicated without saying a word.</p>`,
        `<p><b>Communication</b> is the process of using symbols (words, gestures, pictures) to create shared meaning between people.</p>
         <ul><li>The <b>sender</b> (source) has an idea and turns it into a message. That step is called <b>encoding</b>.</li>
         <li>The <b>receiver</b> takes in the message and figures out what it means. That is <b>decoding</b>.</li>
         <li>The <b>message</b> is what gets sent, and the <b>channel</b> is how it travels (face to face, text, phone, email).</li>
         <li><b>Feedback</b> is the receiver's response, and <b>noise</b> is anything that gets in the way.</li></ul>`,
        `<p><b>Communication</b> is the process of creating and sharing meaning through verbal and nonverbal symbols. Key ideas your tests will expect:</p>
         <ul><li><b>Symbols</b> are arbitrary: the word "dog" has no natural link to the animal. Meaning lives in people, not in words.</li>
         <li><b>Process</b>: it is ongoing and changing, not a single event.</li>
         <li><b>Encoding</b> turns thoughts into symbols; <b>decoding</b> interprets symbols.</li>
         <li><b>Context</b> is the setting: physical (place, time), social (relationship), psychological (moods), cultural (shared rules) and historical (past interactions).</li></ul>
         <p>Common principles:</p>
         <ul><li><b>You cannot not communicate</b> (Watzlawick and colleagues). Silence and a blank face still send messages when someone is there to interpret them.</li>
         <li><b>Communication is irreversible</b>: you cannot unsay something.</li>
         <li><b>Every message has a content level and a relationship level</b>: what is said, and what it says about how the people see each other. "Hand me that chart" can be polite or bossy depending on tone.</li>
         <li><b>Communication is learned</b>, and it is guided by rules and norms of a culture.</li></ul>`,
        `<p>Definitions in the field divide over intent. A <b>sender-centered</b> view counts only intentional messages; a <b>receiver-centered</b> view counts anything someone interprets, which is the logic behind "you cannot not communicate." Critics argue that axiom stretches "communication" to mean all behavior and blurs it with mere perception.</p>
         <p>The <b>constitutive view</b> (Craig's 1999 "Communication Theory as a Field") holds that communication does not just transmit pre-existing meanings but builds social reality: relationships, organizations and identities are made in talk. Craig maps seven traditions (rhetorical, semiotic, phenomenological, cybernetic, sociopsychological, sociocultural and critical) that each define the "problem" of communication differently.</p>`,
      ],
      remember: 'Meanings are in people, not in words. The same message can land in totally different ways.',
    },
    {
      id: 'models',
      title: 'Three models: linear, interactive, transactional',
      levels: [
        `<p>Imagine a paper airplane. One way of thinking says you throw your message and that is it. A better way says the other person throws one back. The best way says you are both throwing and catching at the same time.</p>`,
        `<ul><li>The <b>linear model</b> shows communication as a one-way street: a sender sends a message through a channel to a receiver. Noise can get in the way. Think of a radio ad.</li>
         <li>The <b>interactive model</b> adds <b>feedback</b>: the receiver answers back, like texting back and forth.</li>
         <li>The <b>transactional model</b> says both people send and receive at the same time. While you talk, you watch your friend's face and change what you say.</li></ul>`,
        `<table><tr><th>Model</th><th>Main idea</th><th>Limits</th></tr>
         <tr><td><b>Linear</b> (transmission; Shannon and Weaver, 1949)</td><td>One-way: source, message, channel, receiver, with noise as interference.</td><td>No feedback; treats the receiver as passive.</td></tr>
         <tr><td><b>Interactive</b> (Schramm)</td><td>Two-way turns with <b>feedback</b>; each person has a <b>field of experience</b> that shapes encoding and decoding. Meaning overlaps only where fields overlap.</td><td>Still takes turns, as if people only send or receive at one moment.</td></tr>
         <tr><td><b>Transactional</b> (Barnlund)</td><td>People are <b>communicators</b> who send and receive at the same time, in a shared context, and co-create meaning. Messages are verbal and nonverbal at once.</td><td>The most complete, but harder to diagram.</td></tr></table>
         <p>Test tip: if a question mentions <b>simultaneous</b> sending and receiving or <b>co-creating</b> meaning, the answer is transactional. If it mentions <b>feedback</b> as a separate turn, it is interactive. One-way with no response is linear.</p>`,
        `<p>Shannon and Weaver built their model for telephone engineering: their "information" is a statistical measure of uncertainty, not meaning, and Weaver himself flagged the jump from technical to semantic problems. Communication scholars borrowed the diagram anyway, which is why critics say the transmission view treats meaning as cargo. Barnlund's 1970 transactional model and later constitutive approaches answer that meaning is negotiated rather than delivered.</p>
         <p>Cybernetics (Wiener) supplied the idea of feedback as a self-correcting loop, which is why the interactive model looks like a thermostat. Research on real conversation shows the transactional picture is closer to what actually happens: listeners shape speakers' sentences in real time with nods and "mm-hm" backchannels.</p>`,
      ],
      remember: 'Linear = Lecture (one way). Interactive = Instant messages (turns). Transactional = Talking together (both at once).',
    },
  ],
  flashcards: [
    card('Communication', 'The process of creating and sharing meaning through verbal and nonverbal symbols.'),
    card('Encoding vs decoding', 'Encoding: turning thoughts into symbols (sending). Decoding: interpreting symbols (receiving).'),
    card('Feedback', 'The receiver\'s verbal or nonverbal response to a message.'),
    card('Linear model', 'One-way transmission: source, message, channel, receiver, with noise. No feedback. Shannon and Weaver.'),
    card('Interactive model', 'Two-way, turn-taking communication with feedback; fields of experience shape meaning. Schramm.'),
    card('Transactional model', 'Communicators send and receive at the same time and co-create meaning in context. Barnlund.'),
    card('Field of experience', 'A person\'s background, culture and knowledge that shape how they encode and decode.'),
    card('Content vs relationship level', 'Content: what is said. Relationship: what the message implies about how the people see each other.'),
  ],
};

const channels = {
  id: 'channels-noise',
  title: 'Channels, noise and communication competence',
  summary: 'Choose the right channel, watch out for four kinds of noise, and aim to be both effective and appropriate.',
  objectives: [
    'Compare channels by richness and synchronicity.',
    'Identify physical, physiological, psychological and semantic noise.',
    'Define communication competence and its parts.',
  ],
  sections: [
    {
      id: 'channel',
      title: 'Choosing a channel',
      levels: [
        `<p>A channel is the road your message travels on. You can talk face to face, call, text or write a letter. Big or sad news is best said face to face, so the other person can see you care.</p>`,
        `<p>The <b>channel</b> is the way a message travels: face to face, phone, video, text, email, social media, a letter.</p>
         <ul><li><b>Rich</b> channels carry lots of cues (voice, face, body). Face to face is the richest.</li>
         <li><b>Lean</b> channels carry fewer cues. A text or email has only words (plus emojis).</li>
         <li><b>Synchronous</b> channels happen in real time (a call). <b>Asynchronous</b> channels let people answer later (email).</li></ul>
         <p>Breaking up by text feels cold because a lean channel was used for a rich, emotional message.</p>`,
        `<p><b>Media richness theory</b> (Daft and Lengel) ranks channels by how many cues they carry, how fast feedback comes, how personal they feel and how natural their language is. Face to face is richest, then video, phone, personal written messages (email, text), and finally impersonal written messages (flyers, reports).</p>
         <ul><li>Match richness to the task: <b>ambiguous, emotional or complex</b> messages need rich channels; <b>routine, simple</b> messages fit lean channels.</li>
         <li><b>Synchronous</b> (live) vs <b>asynchronous</b> (delayed): asynchronous gives time to edit and leaves a permanent record, which is why policies and instructions often go by email.</li>
         <li>Many messages are <b>multichannel</b>: a speech uses the voice, the body and slides together.</li></ul>
         <p>Example from health care: a nurse explains new discharge instructions face to face (rich, allows questions) and also hands over a printed sheet (lean, but permanent to look at later). Using both covers each channel's weakness.</p>`,
        `<p>Media richness theory predicts people pick channels rationally, but field studies found people often choose by social norms, habit and what coworkers use (Fulk's <b>social influence model</b>). <b>Channel expansion theory</b> (Carlson and Zmud) adds that a channel feels richer as you gain experience with it and with the person on the other end, which explains why close friends can handle serious talks by text.</p>
         <p>Walther's <b>hyperpersonal model</b> goes further: lean, asynchronous channels can produce more intimacy than face to face because senders edit and idealize their self-presentation and receivers fill gaps with positive assumptions (more in Unit 12).</p>`,
      ],
      remember: 'Rich news, rich channel: the bigger or touchier the message, the more cues you need.',
      tryIt: 'Think of the last message that went wrong by text. Which richer channel would have worked better, and why?',
    },
    {
      id: 'noise-competence',
      title: 'Noise and communication competence',
      levels: [
        `<p>Noise is anything that gets in the way of a message. It can be real noise, like a leaf blower, or it can be inside you, like being hungry or worried.</p>
         <p>A good communicator says things in a way that works and that is kind and right for the moment.</p>`,
        `<p><b>Noise</b> is anything that interferes with a message. There are four kinds:</p>
         <ul><li><b>Physical</b> (external): sounds, a bad connection, a hot room.</li>
         <li><b>Physiological</b>: things in the body, like hunger, a headache or hearing loss.</li>
         <li><b>Psychological</b>: things in the mind, like worry, bias or daydreaming.</li>
         <li><b>Semantic</b>: confusion over word meanings, like jargon or slang the listener does not know.</li></ul>
         <p><b>Communication competence</b> means communicating in ways that are both <b>effective</b> (you reach your goal) and <b>appropriate</b> (you fit the situation and respect others).</p>`,
        `<table><tr><th>Noise</th><th>Source</th><th>Example</th></tr>
         <tr><td>Physical</td><td>Environment</td><td>Alarms beeping during a patient handoff</td></tr>
         <tr><td>Physiological</td><td>Body</td><td>Being exhausted at the end of a 12-hour shift</td></tr>
         <tr><td>Psychological</td><td>Thoughts and feelings</td><td>Stereotyping the speaker, stress about a test</td></tr>
         <tr><td>Semantic</td><td>Word meaning</td><td>Telling a patient they are "NPO" instead of "nothing to eat or drink"</td></tr></table>
         <p><b>Communication competence</b> has two standards: <b>effectiveness</b> (achieving goals) and <b>appropriateness</b> (meeting the expectations of the context and relationship). Being effective but rude, or polite but unclear, falls short.</p>
         <p>Competent communicators have:</p>
         <ul><li>A wide <b>repertoire</b> of behaviors and the skill to <b>choose</b> the right one.</li>
         <li><b>Empathy</b> and <b>perspective taking</b>.</li>
         <li><b>Cognitive complexity</b>: seeing a situation from several angles.</li>
         <li><b>Self-monitoring</b>: noticing your own behavior and its effect on others.</li>
         <li><b>Commitment</b> to the relationship and to communicating well.</li></ul>
         <p>Competence is <b>situational</b> and <b>learned</b>: no single style works everywhere, and anyone can get better.</p>`,
        `<p>Spitzberg and Cupach's <b>component model</b> breaks competence into <b>motivation</b> (wanting to communicate well), <b>knowledge</b> (knowing what fits) and <b>skill</b> (doing it). Low motivation, as with communication apprehension, can sink a person with high knowledge and skill.</p>
         <p>Competence is a judgment others make, not a trait you own: the same behavior is rated competent by one audience and not another. Critical scholars point out that "appropriate" usually means appropriate to the dominant group's norms, so competence standards can penalize code-switching speakers or neurodivergent communicators. Newer intercultural models stress adapting in both directions rather than one side conforming.</p>`,
      ],
      remember: 'Four kinds of noise: Physical, Physiological, Psychological, Semantic. "Please Pass Pretzels, Sam."',
    },
  ],
  flashcards: [
    card('Channel', 'The medium a message travels through: face to face, phone, text, email, video, social media.'),
    card('Media richness theory', 'Channels differ in cues, feedback speed and personal focus. Match rich channels to complex or emotional messages.'),
    card('Synchronous vs asynchronous', 'Synchronous: real time (call, face to face). Asynchronous: delayed (email, text, posts).'),
    card('Physical noise', 'Interference from the environment: sounds, poor signal, distractions.'),
    card('Physiological noise', 'Interference from the body: hunger, fatigue, illness, hearing loss.'),
    card('Psychological noise', 'Interference from the mind: stress, bias, daydreaming, strong emotions.'),
    card('Semantic noise', 'Interference from word meanings: jargon, slang, unclear or unfamiliar words.'),
    card('Communication competence', 'Communicating in ways that are both effective (meet goals) and appropriate (fit the situation).'),
    card('Self-monitoring', 'Paying attention to your own behavior and how others react, and adjusting.'),
  ],
};

const unit = {
  id: 'channels',
  title: 'Messages and Channels',
  intro: 'What communication is, how the classic models describe it, how to pick a channel, and what makes someone a competent communicator.',
  lessons: [what, channels],
  glossary: [
    term('Communication', 'The process of creating and sharing meaning through symbols.', 'what'),
    term('Encoding', 'Turning thoughts and feelings into symbols.', 'what'),
    term('Decoding', 'Interpreting the symbols someone else sends.', 'what'),
    term('Feedback', 'A receiver\'s response to a message.', 'what'),
    term('Context', 'The physical, social, psychological, cultural and historical setting of communication.', 'what'),
    term('Linear model', 'One-way view of communication with no feedback.', 'what'),
    term('Interactive model', 'Two-way, turn-taking view of communication that includes feedback.', 'what'),
    term('Transactional model', 'View of communication as simultaneous sending and receiving that co-creates meaning.', 'what'),
    term('Channel', 'The medium a message travels through.', 'channels-noise'),
    term('Noise', 'Anything that interferes with a message being received as intended.', 'channels-noise'),
    term('Media richness', 'How many cues and how much feedback a channel carries.', 'channels-noise'),
    term('Communication competence', 'Communicating effectively and appropriately.', 'channels-noise'),
  ],
  questions: [
    q('w1', 'what', 1, 'Your friend smiles at you across the room and you smile back. Did you communicate?', ['Yes, without words', 'No, nobody spoke', 'Only if you were close enough to touch'], 0, 'Smiles are nonverbal symbols. Communication uses words and nonverbal cues.'),
    q('w2', 'what', 1, 'What is the "receiver" in communication?', ['The person who takes in and interprets the message', 'The phone or computer used', 'The person who starts the message'], 0, 'The receiver decodes, or makes sense of, the message.'),
    q('w3', 'what', 2, 'Turning your thoughts into words or gestures is called:', ['Encoding', 'Decoding', 'Feedback', 'Noise'], 0, 'Encoding happens on the sending side; decoding on the receiving side.'),
    q('w4', 'what', 2, 'A nod from a listener while you are talking is an example of:', ['Feedback', 'Semantic noise', 'Encoding', 'A channel'], 0, 'Feedback is the receiver\'s response, verbal or nonverbal.'),
    q('w5', 'what', 2, 'Which model shows communication as a one-way process with no feedback?', ['Linear', 'Interactive', 'Transactional', 'Constitutive'], 0, 'The linear (transmission) model goes from sender to receiver only.'),
    q('w6', 'what', 2, 'Which model adds feedback as a separate turn but still treats people as either sending or receiving at a given moment?', ['Interactive', 'Linear', 'Transactional', 'Hyperpersonal'], 0, 'The interactive model has turns: send, then get feedback.'),
    q('w7', 'what', 2, 'Which model says both people send and receive messages at the same time?', ['Transactional', 'Linear', 'Interactive', 'Hierarchical'], 0, 'Transactional: simultaneous sending and receiving, co-creating meaning.'),
    q('w8', 'what', 2, '"You can\'t unsay something hurtful." Which principle is this?', ['Communication is irreversible', 'Communication is optional', 'Communication is linear', 'Meaning is in words'], 0, 'Once said, a message cannot be taken back, even with an apology.'),
    q('w9', 'what', 3, 'Why is the word "dog" called an arbitrary symbol?', ['There is no natural connection between the word and the animal', 'It is a word everyone agrees is rude', 'It always means the same thing to everyone', 'It is only used in writing'], 0, 'Symbols are arbitrary: we agree on their meaning; they do not naturally resemble what they stand for.'),
    q('w10', 'what', 3, 'A coworker says "Get me that file" in a sharp tone. The tone mostly sends a message about:', ['The relationship level', 'The content level', 'Semantic noise', 'The channel'], 0, 'The relationship level shows how the people see each other (here, a boss-like stance).'),
    q('w11', 'what', 3, 'In Schramm\'s interactive model, meaning is shared most easily when:', ['The two people\'s fields of experience overlap', 'The sender talks louder', 'There is no feedback', 'The message is written'], 0, 'Shared background (overlapping fields of experience) makes encoding and decoding match.'),
    q('w12', 'what', 3, 'A student sits silently with arms crossed during a group meeting. According to "you cannot not communicate," what happens?', ['Others will still read a message into the silence and posture', 'No message is sent because no words were used', 'Only the group leader can interpret it', 'The silence is noise, not communication'], 0, 'When someone is present to interpret, silence and posture send messages.'),
    q('w13', 'what', 3, 'Select all parts of context.', ['Physical', 'Cultural', 'Psychological', 'Historical', 'Alphabetical'], [0, 1, 2, 3], 'Context includes physical, social, psychological, cultural and historical settings.'),
    q('w14', 'what', 3, 'Which statement best fits the transactional model?', ['Meaning is co-created by communicators in context', 'Meaning travels intact from sender to receiver', 'Feedback only happens after the message ends', 'Noise is the only barrier to understanding'], 0, 'Co-creation of meaning is the heart of the transactional model.'),
    q('w15', 'what', 4, 'Shannon and Weaver\'s original model was built to solve what kind of problem?', ['Engineering signal transmission over telephone lines', 'Persuading juries', 'Improving family relationships', 'Teaching public speaking'], 0, 'It came from telephone engineering; "information" meant uncertainty, not meaning.'),
    q('w16', 'what', 4, 'The constitutive view of communication holds that communication:', ['Builds social reality such as relationships and identities', 'Simply moves pre-formed ideas between minds', 'Only counts when it is intentional', 'Is the same as information transfer'], 0, 'Craig and others argue talk creates, not just carries, social reality.'),
    q('c1', 'channels-noise', 1, 'Which is the best way to tell a close friend some very sad news?', ['Face to face', 'A group text', 'A sticky note'], 0, 'Big, emotional news needs a rich channel where they can see and hear you care.'),
    q('c2', 'channels-noise', 1, 'A leaf blower outside makes it hard to hear your teacher. That is:', ['Noise', 'Feedback', 'Encoding'], 0, 'Noise is anything that gets in the way of a message.'),
    q('c3', 'channels-noise', 2, 'Which channel is the richest?', ['Face to face', 'Text message', 'Email', 'A printed flyer'], 0, 'Face to face carries words, voice, face and body cues plus instant feedback.'),
    q('c4', 'channels-noise', 2, 'Email is an example of which kind of channel?', ['Asynchronous', 'Synchronous', 'Nonverbal only', 'Rich'], 0, 'Asynchronous channels let people respond later.'),
    q('c5', 'channels-noise', 2, 'You cannot focus on a lecture because you skipped lunch. What kind of noise is this?', ['Physiological', 'Physical', 'Semantic', 'Psychological'], 0, 'Hunger is a body state, so it is physiological noise.'),
    q('c6', 'channels-noise', 2, 'A patient is confused when the nurse says "You will be NPO after midnight." This is:', ['Semantic noise', 'Physical noise', 'Physiological noise', 'Feedback'], 0, 'Jargon the listener does not know is semantic noise.'),
    q('c7', 'channels-noise', 2, 'You tune out a speaker because you already decided people like them are boring. This is:', ['Psychological noise', 'Physiological noise', 'Semantic noise', 'Physical noise'], 0, 'Biases, worries and preconceptions are psychological noise.'),
    q('c8', 'channels-noise', 2, 'Communication competence means communicating in ways that are:', ['Effective and appropriate', 'Loud and fast', 'Formal and written', 'Long and detailed'], 0, 'Competence = effectiveness (reach your goal) + appropriateness (fit the situation).'),
    q('c9', 'channels-noise', 3, 'According to media richness theory, which message most needs a rich channel?', ['Telling an employee about a sensitive performance problem', 'Announcing the cafeteria\'s new hours', 'Sharing a link to the parking map', 'Confirming a meeting time'], 0, 'Ambiguous, emotional messages need many cues and fast feedback.'),
    q('c10', 'channels-noise', 3, 'A manager gets her point across by yelling at an employee in front of others. In competence terms, she was:', ['Effective but not appropriate', 'Appropriate but not effective', 'Both effective and appropriate', 'Neither, because no feedback occurred'], 0, 'She reached her goal (effective) but broke norms of respect (not appropriate).'),
    q('c11', 'channels-noise', 3, 'Select all the kinds of noise.', ['Physical', 'Physiological', 'Psychological', 'Semantic', 'Synchronous'], [0, 1, 2, 3], 'Synchronous describes a channel, not noise.'),
    q('c12', 'channels-noise', 3, 'Why do many workplaces send policy changes by email even though it is lean?', ['It is a permanent, reviewable record and the message is routine', 'Email is the richest channel', 'Email allows the most nonverbal cues', 'Policies are always emotional'], 0, 'Lean, asynchronous channels suit routine information and leave a record.'),
    q('c13', 'channels-noise', 3, 'Adjusting how you speak after noticing your listener looks confused shows:', ['Self-monitoring', 'Semantic noise', 'A linear model', 'A lean channel'], 0, 'Self-monitoring: watching your effect on others and adapting.'),
    q('c14', 'channels-noise', 3, 'Select all traits of a competent communicator.', ['A wide repertoire of behaviors', 'Empathy', 'Cognitive complexity', 'Using one style in every situation'], [0, 1, 2], 'Competence is situational, so one style for everything is not competent.'),
    q('c15', 'channels-noise', 3, 'A nurse explains discharge instructions out loud and also gives a printed sheet. Why is that smart?', ['Each channel covers the other\'s weakness: questions now, a record for later', 'Printed sheets are richer than talking', 'It removes all noise', 'It makes the message synchronous'], 0, 'Multichannel messages combine rich interaction with a permanent reference.'),
    q('c16', 'channels-noise', 4, 'Spitzberg and Cupach describe competence as built from which three components?', ['Motivation, knowledge and skill', 'Sender, message and receiver', 'Ethos, pathos and logos', 'Encoding, channel and decoding'], 0, 'You need to want to communicate well, know what fits, and be able to do it.'),
    q('c17', 'channels-noise', 4, 'Channel expansion theory explains that:', ['A channel feels richer as you gain experience with it and the person', 'Face to face always loses to email', 'Richness is fixed for every channel', 'Only managers choose channels'], 0, 'Experience with the medium, topic and partner increases perceived richness.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
