// Unit 6: Listening in Community (Bowman ch. 6).
// Hearing vs listening, the listening process, types and barriers, and active listening skills.
import { q, card, term } from './kit.js';
import * as more from './more/listening.js';

const stages = {
  id: 'process',
  title: 'Hearing, listening and the listening process',
  summary: 'Hearing is physical; listening is an active process of making sense of what we hear.',
  objectives: [
    'Distinguish hearing from listening.',
    'Describe the stages of the listening process.',
    'Identify listening styles and goals.',
  ],
  sections: [
    {
      id: 'hearing',
      title: 'Hearing is not listening',
      levels: [
        `<p>Your ears hear sounds all day, like cars and birds. Listening is when you pay attention and try to understand what someone means. Hearing just happens. Listening takes work.</p>`,
        `<ul><li><b>Hearing</b> is the physical process of sound waves reaching your ears and brain. It is automatic.</li>
         <li><b>Listening</b> is the active process of paying attention to, understanding, remembering and responding to messages.</li></ul>
         <p>Most people think they are good listeners, but studies show we remember only part of what we hear, especially a day later.</p>`,
        `<p><b>Hearing</b> is passive and physiological. <b>Listening</b> is an active, learned process of receiving, understanding, remembering, evaluating and responding to messages. People spend a large share of their communicating time listening, yet get little training in it.</p>
         <p>Brownell's <b>HURIER model</b> of the listening process:</p>
         <ol><li><b>Hearing</b>: receiving and attending to the message (focusing attention).</li>
         <li><b>Understanding</b>: making sense of words and nonverbal cues.</li>
         <li><b>Remembering</b>: storing and recalling it. Memory fades fast, so note taking helps.</li>
         <li><b>Interpreting</b>: grasping the speaker's feelings and intent in context.</li>
         <li><b>Evaluating</b>: judging accuracy, logic and evidence.</li>
         <li><b>Responding</b>: giving feedback, verbal and nonverbal.</li></ol>
         <p>Many intro textbooks use a simpler five-stage version: <b>receiving, understanding, remembering, evaluating, responding</b>. Either way, a breakdown at any step means the message does not get through.</p>`,
        `<p>The International Listening Association has defined listening as "the process of receiving, constructing meaning from, and responding to spoken and/or nonverbal messages." Working memory limits matter: people think several times faster than others speak (roughly 125 to 175 words per minute for speech versus much faster processing), which creates spare capacity that wanders into <b>pseudolistening</b> unless redirected toward summarizing and questioning. Research on clinical listening finds physicians often interrupt patients within about 11 to 23 seconds of their opening statement, and that letting patients finish adds little time but surfaces more concerns.</p>`,
      ],
      remember: 'HURIER: Hear, Understand, Remember, Interpret, Evaluate, Respond.',
    },
    {
      id: 'types',
      title: 'Types and goals of listening',
      levels: [
        `<p>We listen for different reasons. Sometimes we listen to learn, like in class. Sometimes we listen to help a friend feel better. Sometimes we listen just for fun, like to music.</p>`,
        `<ul><li><b>Informational</b> (comprehensive) listening: to learn and understand, like a lecture.</li>
         <li><b>Critical</b> (evaluative) listening: to judge whether a message is true or convincing, like an ad.</li>
         <li><b>Empathic</b> listening: to understand someone's feelings and support them.</li>
         <li><b>Appreciative</b> listening: for enjoyment, like music or a funny story.</li>
         <li><b>Discriminative</b> listening: picking up differences in sounds, like a change in a patient's breathing.</li></ul>`,
        `<table><tr><th>Type</th><th>Goal</th><th>Example</th></tr>
         <tr><td><b>Discriminative</b></td><td>Detect differences in sounds and tone</td><td>Noticing wheezing or a shaky voice</td></tr>
         <tr><td><b>Informational</b> (comprehensive)</td><td>Understand and retain information</td><td>Shift report, a lecture</td></tr>
         <tr><td><b>Critical</b> (evaluative)</td><td>Assess logic, evidence and credibility</td><td>Judging a supplement ad or a political speech</td></tr>
         <tr><td><b>Empathic</b> (therapeutic)</td><td>Understand feelings and offer support</td><td>A frightened patient before surgery</td></tr>
         <tr><td><b>Appreciative</b></td><td>Enjoyment</td><td>A podcast or concert</td></tr></table>
         <p><b>Listening styles</b> describe preferences: <b>relational</b> (people-oriented, focused on feelings), <b>analytical</b> (wants the full story before judging), <b>critical</b> (looks for errors and inconsistencies) and <b>task-oriented</b> (wants efficiency and action). Competent listeners switch styles to fit the situation.</p>`,
        `<p>Bodie and Worthington's revised Listening Styles Profile (LSP-R, 2010) replaced older people/action/content/time categories with relational, analytical, critical and task-oriented styles, finding they are partly stable traits. Graham Bodie's work on <b>supportive listening</b> shows that perceived responsiveness (feeling understood, validated and cared for) predicts how helpful a conversation feels more than the specific advice given.</p>`,
      ],
      remember: 'Listening types: Discriminative, Informational, Critical, Empathic, Appreciative. "Dogs In Cars Eat Apples."',
    },
  ],
  flashcards: [
    card('Hearing vs listening', 'Hearing: physical, automatic reception of sound. Listening: active process of making sense of messages.'),
    card('HURIER model', 'Brownell\'s listening process: Hearing, Understanding, Remembering, Interpreting, Evaluating, Responding.'),
    card('Informational listening', 'Listening to understand and retain information.'),
    card('Critical listening', 'Listening to evaluate logic, evidence and credibility.'),
    card('Empathic listening', 'Listening to understand feelings and offer support.'),
    card('Appreciative listening', 'Listening for enjoyment.'),
    card('Discriminative listening', 'Listening to detect differences in sounds or tone.'),
    card('Relational listening style', 'A people-oriented style focused on others\' feelings.'),
  ],
};

const skills = {
  id: 'active',
  title: 'Barriers and active listening skills',
  summary: 'Noise, bad habits and wandering minds get in the way; active listening skills fix that.',
  objectives: [
    'Identify barriers to listening and poor listening habits.',
    'Use paraphrasing, clarifying questions and nonverbal attending.',
    'Choose a helpful response style when someone shares a problem.',
  ],
  sections: [
    {
      id: 'barriers',
      title: 'Barriers and bad habits',
      levels: [
        `<p>It is hard to listen when you are on your phone, thinking about lunch, or waiting for your turn to talk. Those are listening traps.</p>`,
        `<p>Common listening problems:</p>
         <ul><li><b>Pseudolistening</b>: pretending to listen while your mind is elsewhere.</li>
         <li><b>Selective listening</b>: only paying attention to parts you care about.</li>
         <li><b>Defensive listening</b>: taking things as attacks.</li>
         <li><b>Stage hogging</b>: turning the conversation back to yourself.</li>
         <li><b>Ambushing</b>: listening only to find something to attack.</li>
         <li><b>Insulated listening</b>: ignoring topics you don't want to hear.</li></ul>`,
        `<p><b>Barriers</b> to listening come from the environment and from the listener:</p>
         <ul><li><b>Environmental</b>: physical noise, interruptions, devices. (Recall the four kinds of noise from Unit 1.)</li>
         <li><b>Physiological</b>: hearing loss, fatigue, hunger.</li>
         <li><b>Psychological</b>: preoccupation, stress, bias, <b>message overload</b>.</li>
         <li><b>Rapid thought</b>: our minds process faster than people speak, so we drift.</li>
         <li><b>Lack of effort or training</b>.</li></ul>
         <p><b>Poor listening habits</b>:</p>
         <ul><li><b>Pseudolistening</b>: faking attention.</li>
         <li><b>Stage hogging</b> (conversational narcissism): redirecting to yourself.</li>
         <li><b>Selective listening</b>: tuning in only to what interests you.</li>
         <li><b>Insulated listening</b>: avoiding unwelcome topics.</li>
         <li><b>Defensive listening</b>: hearing innocent remarks as attacks.</li>
         <li><b>Ambushing</b>: gathering ammunition to attack.</li>
         <li><b>Insensitive listening</b>: taking words at face value and missing feelings.</li>
         <li><b>Eavesdropping</b> and <b>interrupting</b>.</li></ul>`,
        `<p>Multitasking research (Ophir, Nass and Wagner, 2009) found heavy media multitaskers performed worse on task switching and filtering irrelevant information, and later studies show laptop use in class lowers comprehension even for nearby students. Derber's analysis of <b>conversational narcissism</b> distinguishes the <b>shift response</b> (turning attention to yourself: "That reminds me of when I...") from the <b>support response</b> (keeping focus on the speaker: "What happened next?").</p>`,
      ],
      remember: 'If you are planning your reply, you are not listening.',
    },
    {
      id: 'active-skills',
      title: 'Active listening and responding',
      levels: [
        `<p>Good listeners look at the speaker, nod, and ask questions. They might say back what they heard: "So you're worried about the test?" That shows they really get it.</p>`,
        `<p><b>Active listening</b> means fully focusing, understanding and responding. Skills:</p>
         <ul><li><b>Attending</b>: eye contact, facing the person, putting the phone away.</li>
         <li><b>Paraphrasing</b>: restating the message in your own words: "So you feel overwhelmed by clinicals."</li>
         <li><b>Asking questions</b>: "What part worries you most?"</li>
         <li><b>Not interrupting</b> and waiting before giving advice.</li></ul>`,
        `<p><b>Active listening</b> skills:</p>
         <ul><li><b>Nonverbal attending</b>: SOLER is a helpful reminder: <b>S</b>it squarely, <b>O</b>pen posture, <b>L</b>ean forward, <b>E</b>ye contact, <b>R</b>elax.</li>
         <li><b>Paraphrasing</b>: restate content ("So the meds made you dizzy") or feelings ("You sound frustrated").</li>
         <li><b>Clarifying questions</b>: open-ended questions ("Tell me more about...") invite detail; closed questions ("Did it start today?") get specific facts.</li>
         <li><b>Summarizing</b>: pulling together main points at the end.</li></ul>
         <p><b>Response styles</b> when someone shares a problem:</p>
         <table><tr><th>Style</th><th>Example</th><th>When it helps</th></tr>
         <tr><td><b>Supporting</b></td><td>"That sounds really hard. I'm here."</td><td>Strong emotions</td></tr>
         <tr><td><b>Questioning</b></td><td>"What did the instructor say?"</td><td>Getting the full picture</td></tr>
         <tr><td><b>Paraphrasing</b></td><td>"You feel like you're falling behind."</td><td>Showing understanding, checking accuracy</td></tr>
         <tr><td><b>Analyzing</b></td><td>"Maybe you're stressed because of work hours."</td><td>Only if invited</td></tr>
         <tr><td><b>Advising</b></td><td>"You should talk to your advisor."</td><td>When asked for advice</td></tr>
         <tr><td><b>Evaluating</b></td><td>"You should have studied earlier."</td><td>Rarely; often triggers defensiveness</td></tr></table>
         <p>Start with supporting, questioning and paraphrasing; offer advice only when asked. In nursing, therapeutic communication follows the same path: open-ended questions, restating, reflecting feelings and silence used on purpose.</p>`,
        `<p>Carl Rogers's person-centered approach grounded active listening in <b>empathy</b>, <b>unconditional positive regard</b> and <b>congruence</b>. Research by Weger and colleagues (2014) found that active listening responses made people feel more understood than simple acknowledgments, but did not always increase satisfaction, suggesting formulaic paraphrasing can feel scripted. Effective paraphrasing reflects the speaker's meaning, not just their words, which is why parroting ("So you said you're tired") can backfire.</p>`,
      ],
      remember: 'SOLER: Sit squarely, Open posture, Lean in, Eye contact, Relax.',
      tryIt: 'In your next conversation, paraphrase once before you give any opinion. Notice how the other person reacts.',
    },
  ],
  flashcards: [
    card('Pseudolistening', 'Pretending to listen while your mind is elsewhere.'),
    card('Stage hogging', 'Turning the conversation back to yourself (conversational narcissism).'),
    card('Ambushing', 'Listening only to gather material to attack the speaker.'),
    card('Selective listening', 'Paying attention only to parts of a message that interest you.'),
    card('Active listening', 'Fully focusing, understanding, remembering and responding, using attending, paraphrasing and questions.'),
    card('Paraphrasing', 'Restating the speaker\'s message or feelings in your own words.'),
    card('SOLER', 'Sit squarely, Open posture, Lean forward, Eye contact, Relax.'),
    card('Supporting response', 'A response that shows care and solidarity, best for strong emotions.'),
    card('Open vs closed questions', 'Open invites detail ("Tell me about..."). Closed gets a specific answer ("Did it start today?").'),
  ],
};

const unit = {
  id: 'listening',
  title: 'Listening',
  intro: 'Why listening is different from hearing, the stages and types of listening, what gets in the way, and the skills of active listening.',
  lessons: [stages, skills],
  glossary: [
    term('Hearing', 'The physical reception of sound.', 'process'),
    term('Listening', 'The active process of making sense of and responding to messages.', 'process'),
    term('HURIER', 'Brownell\'s six-stage listening model.', 'process', 'HYOOR-ee-er'),
    term('Comprehensive listening', 'Listening to understand information (informational listening).', 'process'),
    term('Empathic listening', 'Listening to understand another\'s feelings.', 'process', 'em-PATH-ik'),
    term('Discriminative listening', 'Listening to detect differences in sounds.', 'process'),
    term('Pseudolistening', 'Faking attention.', 'active', 'SOO-doh-lis-en-ing'),
    term('Conversational narcissism', 'Habitually shifting conversations to yourself.', 'active', 'NAR-sih-siz-um'),
    term('Paraphrase', 'A restatement of a message in your own words.', 'active', 'PAIR-uh-frayz'),
    term('Message overload', 'Receiving more messages than you can process.', 'active'),
    term('Therapeutic communication', 'Purposeful, patient-centered communication that supports well-being.', 'active'),
  ],
  questions: [
    q('h1', 'process', 1, 'Which takes effort: hearing or listening?', ['Listening', 'Hearing', 'Neither'], 0, 'Hearing happens automatically; listening is active.'),
    q('h2', 'process', 1, 'Listening to your favorite song just to enjoy it is:', ['Appreciative listening', 'Critical listening', 'Ambushing'], 0, 'Appreciative listening is for enjoyment.'),
    q('h3', 'process', 2, 'The physical process of sound reaching your ears and brain is:', ['Hearing', 'Listening', 'Paraphrasing', 'Evaluating'], 0, 'Hearing is physiological and automatic.'),
    q('h4', 'process', 2, 'Which stage of listening involves storing and recalling information?', ['Remembering', 'Responding', 'Evaluating', 'Hearing'], 0, 'Remembering is the memory stage.'),
    q('h5', 'process', 2, 'Listening carefully during shift report so you know each patient\'s plan is:', ['Informational listening', 'Appreciative listening', 'Empathic listening', 'Ambushing'], 0, 'The goal is to understand and retain information.'),
    q('h6', 'process', 2, 'Judging whether a supplement commercial\'s claims are supported by evidence is:', ['Critical listening', 'Appreciative listening', 'Discriminative listening', 'Pseudolistening'], 0, 'Critical listening evaluates logic and evidence.'),
    q('h7', 'process', 2, 'Listening to understand a scared friend\'s feelings is:', ['Empathic listening', 'Critical listening', 'Discriminative listening', 'Selective listening'], 0, 'Empathic listening focuses on feelings and support.'),
    q('h8', 'process', 2, 'Noticing a change in a patient\'s breathing sounds is:', ['Discriminative listening', 'Appreciative listening', 'Critical listening', 'Stage hogging'], 0, 'Discriminative listening detects differences in sounds.'),
    q('h9', 'process', 3, 'Put the HURIER stages in order.', ['Hearing, Understanding, Remembering, Interpreting, Evaluating, Responding', 'Hearing, Responding, Interpreting, Understanding, Evaluating, Remembering', 'Understanding, Hearing, Evaluating, Remembering, Responding, Interpreting', 'Remembering, Hearing, Understanding, Responding, Interpreting, Evaluating'], 0, 'HURIER spells the order.'),
    q('h10', 'process', 3, 'In the HURIER model, grasping the speaker\'s feelings and intent is:', ['Interpreting', 'Hearing', 'Remembering', 'Evaluating'], 0, 'Interpreting reads meaning and intent in context.'),
    q('h11', 'process', 3, 'A listener who wants all the facts before forming an opinion has which style?', ['Analytical', 'Relational', 'Task-oriented', 'Appreciative'], 0, 'Analytical listeners withhold judgment until they have the full story.'),
    q('h12', 'process', 3, 'A listener who wants people to "get to the point" so they can act has which style?', ['Task-oriented', 'Relational', 'Analytical', 'Empathic'], 0, 'Task-oriented listeners value efficiency.'),
    q('h13', 'process', 3, 'Why do our minds wander when listening?', ['We can think much faster than people speak', 'We think slower than people speak', 'Listening is automatic', 'Sound travels too slowly'], 0, 'The spare mental capacity invites daydreaming.'),
    q('h14', 'process', 3, 'Select all stages of the HURIER model.', ['Understanding', 'Interpreting', 'Responding', 'Rehearsing'], [0, 1, 2], 'Rehearsing is not a stage.'),
    q('h15', 'process', 3, 'Which type of listening fits a nurse hearing a patient describe fear of surgery?', ['Empathic', 'Appreciative', 'Critical', 'Discriminative'], 0, 'Understand and support feelings first.'),
    q('h16', 'process', 4, 'Research on doctor-patient visits found that physicians often:', ['Interrupt patients\' opening statements within about 11 to 23 seconds', 'Let patients talk for 10 minutes uninterrupted', 'Never ask questions', 'Use only closed questions'], 0, 'Letting patients finish surfaces more concerns at little time cost.'),
    q('a1', 'active', 1, 'Which is a sign of good listening?', ['Nodding and asking questions', 'Checking your phone', 'Interrupting a lot'], 0, 'Attention and questions show you care.'),
    q('a2', 'active', 1, 'Thinking about lunch while a friend talks is a:', ['Listening trap', 'Listening skill', 'Kind of feedback'], 0, 'Your attention has wandered.'),
    q('a3', 'active', 2, 'Nodding and saying "uh-huh" while thinking about something else is:', ['Pseudolistening', 'Active listening', 'Paraphrasing', 'Critical listening'], 0, 'Pretending to listen.'),
    q('a4', 'active', 2, 'Your friend talks about her bad day and you say, "That\'s nothing, listen to MY day." This is:', ['Stage hogging', 'Supporting', 'Paraphrasing', 'Empathic listening'], 0, 'Turning the focus to yourself.'),
    q('a5', 'active', 2, 'Listening only to find flaws so you can attack the speaker is:', ['Ambushing', 'Insulated listening', 'Selective listening', 'Pseudolistening'], 0, 'Ambushers gather ammunition.'),
    q('a6', 'active', 2, '"So you\'re saying the new schedule leaves you no time to study?" is an example of:', ['Paraphrasing', 'Advising', 'Evaluating', 'Ambushing'], 0, 'Restating the message in your own words.'),
    q('a7', 'active', 2, 'Which is an open-ended question?', ['"Tell me about your pain."', '"Is your pain a 5?"', '"Did it start today?"', '"Are you okay?"'], 0, 'Open questions invite detail.'),
    q('a8', 'active', 2, 'Only paying attention when the instructor says "this will be on the test" is:', ['Selective listening', 'Empathic listening', 'Stage hogging', 'Ambushing'], 0, 'Tuning in only to what interests you.'),
    q('a9', 'active', 3, 'What does SOLER stand for?', ['Sit squarely, Open posture, Lean forward, Eye contact, Relax', 'Speak slowly, Observe, Listen, Evaluate, Respond', 'Smile, Offer help, Listen, Explain, Repeat', 'Sit, Organize, Lean, Explain, Remember'], 0, 'SOLER is a reminder for nonverbal attending.'),
    q('a10', 'active', 3, 'A friend is crying about a breakup. Which response is usually best first?', ['Supporting: "That sounds so painful. I\'m here."', 'Evaluating: "You should have seen it coming."', 'Advising: "Delete his number now."', 'Analyzing: "You pick the wrong guys."'], 0, 'Strong emotion calls for support before advice.'),
    q('a11', 'active', 3, 'Why is evaluating usually a risky response to someone sharing a problem?', ['Judgment tends to trigger defensiveness', 'It is too supportive', 'It asks too many questions', 'It is the same as paraphrasing'], 0, 'Evaluations can feel like criticism.'),
    q('a12', 'active', 3, 'A coworker overhears every remark as criticism of her. This is:', ['Defensive listening', 'Appreciative listening', 'Insensitive listening', 'Active listening'], 0, 'Defensive listeners hear attacks where there are none.'),
    q('a13', 'active', 3, 'Select all active listening behaviors.', ['Paraphrasing', 'Asking clarifying questions', 'Summarizing at the end', 'Planning your rebuttal while they talk'], [0, 1, 2], 'Planning a rebuttal is ambushing, not active listening.'),
    q('a14', 'active', 3, '"You sound really frustrated about the parking situation" paraphrases:', ['Feelings', 'Content only', 'Advice', 'An evaluation'], 0, 'Reflecting emotion is a feelings paraphrase.'),
    q('a15', 'active', 3, 'When is advising most appropriate?', ['When the person asks for advice', 'Always, right away', 'Never', 'Before they finish talking'], 0, 'Unsolicited advice can feel dismissive.'),
    q('a16', 'active', 4, 'Derber\'s "support response" differs from the "shift response" because it:', ['Keeps the focus on the speaker', 'Shifts focus to the listener', 'Ends the conversation', 'Evaluates the speaker'], 0, 'Support responses ask follow-ups; shift responses redirect to yourself.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
