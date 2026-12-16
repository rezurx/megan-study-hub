// Unit 2: Our Audience: The Self and Others (Bowman ch. 2).
// Self-concept, self-esteem, self-presentation, and how we perceive other people.
import { q, card, term } from './kit.js';
import * as more from './more/self.js';

const selfConcept = {
  id: 'self-concept',
  title: 'Self-concept, self-esteem and self-presentation',
  summary: 'Who you think you are grows out of communication, and it shapes how you talk to others.',
  objectives: [
    'Distinguish self-concept, self-image and self-esteem.',
    'Explain how reflected appraisals, social comparison and self-fulfilling prophecies shape the self.',
    'Describe impression management, face and the Johari window.',
  ],
  sections: [
    {
      id: 'self-forms',
      title: 'How the self forms',
      levels: [
        `<p>Your idea of who you are is called your self-concept. It grows from what people tell you about yourself and from comparing yourself to others.</p>
         <p>If your grandma always says you are a great helper, you start to believe it and act like one.</p>`,
        `<ul><li><b>Self-concept</b>: your overall picture of who you are (student, sister, funny, good at science).</li>
         <li><b>Self-esteem</b>: how you feel about that picture, positive or negative.</li>
         <li><b>Reflected appraisals</b>: we see ourselves partly through how others treat us. This is the "looking-glass self."</li>
         <li><b>Social comparison</b>: we judge ourselves by comparing to others around us.</li>
         <li><b>Self-fulfilling prophecy</b>: expecting something makes you act in ways that make it come true.</li></ul>`,
        `<p>The <b>self-concept</b> is the relatively stable set of perceptions you hold about yourself. <b>Self-esteem</b> is its evaluative part: how worthy or capable you judge yourself to be. The self is <b>subjective</b> (it may not match how others see you), <b>multidimensional</b>, and <b>changeable</b>, though people resist big changes.</p>
         <p>How it develops:</p>
         <ul><li><b>Reflected appraisals</b> (Cooley's <b>looking-glass self</b>): messages from <b>significant others</b> (parents, teachers, close friends) shape how we see ourselves.</li>
         <li><b>Social comparison</b>: we rate ourselves as superior or inferior and same or different by comparing to a <b>reference group</b>. Picking an unrealistic group (influencers, for example) lowers self-esteem.</li>
         <li><b>Culture and gender</b>: individualistic cultures stress a unique, independent self; collectivistic cultures stress an interdependent self tied to family and group.</li></ul>
         <p><b>Self-fulfilling prophecy</b>: an expectation leads to behavior that makes it come true. It can be <b>self-imposed</b> ("I'll bomb this speech," so you do not practice) or <b>imposed by others</b> (teachers' high expectations raising students' performance, the Pygmalion effect).</p>`,
        `<p>Mead's symbolic interactionism holds that the self emerges through role-taking in interaction: the "I" (spontaneous) and the "Me" (the internalized view of the generalized other). Festinger's social comparison theory (1954) distinguishes upward and downward comparison; upward comparison can inspire or deflate depending on perceived attainability.</p>
         <p>Rosenthal and Jacobson's 1968 Pygmalion study is famous but contested: effect sizes in replications are small and concentrated in early grades. Research on self-esteem (Baumeister and colleagues, 2003) found high self-esteem predicts happiness and persistence but does little to cause better grades or prevent risky behavior, which challenged self-esteem boosting programs.</p>`,
      ],
      remember: 'Looking-glass self: you see yourself in the mirror other people hold up.',
      tryIt: 'Write down three words that describe you. For each one, who first told you that about yourself?',
    },
    {
      id: 'presenting',
      title: 'Presenting yourself: face and the Johari window',
      levels: [
        `<p>We show different sides of ourselves in different places. You act one way with your friends and another way at a job interview. That is normal.</p>`,
        `<ul><li><b>Impression management</b> means trying to shape how others see you, like dressing up for an interview.</li>
         <li><b>Perceived self</b> is who you think you are in private. <b>Presenting self</b> (or <b>face</b>) is the version you show others.</li>
         <li>The <b>Johari window</b> is a box with four parts: things everyone knows about you (open), things only others see (blind), things you hide (hidden), and things nobody knows yet (unknown).</li></ul>`,
        `<p><b>Impression management</b> is the strategic shaping of how others see us. Goffman described social life as a performance with a <b>front stage</b> (public) and <b>back stage</b> (private, relaxed). The image we present and want others to accept is our <b>face</b>; actions that threaten it are <b>face-threatening acts</b>, and helping someone keep it is <b>facework</b>.</p>
         <p>The <b>Johari window</b> (Luft and Ingham) maps self-knowledge against what others know:</p>
         <table><tr><th></th><th>Known to self</th><th>Not known to self</th></tr>
         <tr><td><b>Known to others</b></td><td><b>Open</b> area</td><td><b>Blind</b> area</td></tr>
         <tr><td><b>Not known to others</b></td><td><b>Hidden</b> area</td><td><b>Unknown</b> area</td></tr></table>
         <ul><li><b>Self-disclosure</b> shrinks the hidden area and grows the open area.</li>
         <li><b>Feedback</b> from others shrinks the blind area.</li></ul>
         <p>Example: a classmate tells you that you say "like" constantly during presentations. That moves something from your blind area to your open area.</p>`,
        `<p>Brown and Levinson's politeness theory splits face into <b>positive face</b> (the wish to be liked and approved) and <b>negative face</b> (the wish to be autonomous and not imposed on). Requests threaten negative face, so we soften them ("Could you possibly..."); criticism threatens positive face. Ting-Toomey's face-negotiation theory links these to culture: individualistic cultures emphasize self-face, collectivistic cultures other-face and mutual face.</p>
         <p>Online, self-presentation becomes more selective and editable (Walther), and the "context collapse" of social media (Marwick and boyd) merges front stages that used to be separate, such as family, coworkers and friends seeing the same post.</p>`,
      ],
      remember: 'Johari: Open, Blind, Hidden, Unknown. Disclosure opens the hidden; feedback opens the blind.',
    },
  ],
  flashcards: [
    card('Self-concept', 'Your relatively stable set of perceptions about who you are.'),
    card('Self-esteem', 'How you evaluate your self-concept: your sense of worth.'),
    card('Reflected appraisals', 'Seeing yourself through how others treat you; the looking-glass self (Cooley).'),
    card('Social comparison', 'Judging yourself by comparing to a reference group.'),
    card('Self-fulfilling prophecy', 'An expectation that leads to behavior that makes it come true.'),
    card('Impression management', 'Strategically shaping how others see you.'),
    card('Face', 'The public self-image you want others to accept (Goffman).'),
    card('Johari window', 'Four areas of self-knowledge: open, blind, hidden, unknown. Disclosure and feedback grow the open area.'),
  ],
};

const perception = {
  id: 'perception',
  title: 'Perceiving others',
  summary: 'We select, organize and interpret what we notice, and our shortcuts often lead us wrong.',
  objectives: [
    'Describe the three stages of perception.',
    'Explain attribution and common errors such as the fundamental attribution error and self-serving bias.',
    'Use perception checking to avoid jumping to conclusions.',
  ],
  sections: [
    {
      id: 'stages',
      title: 'Selection, organization and interpretation',
      levels: [
        `<p>Your brain cannot notice everything at once. It picks a few things, sorts them into groups, and then decides what they mean. Two people can see the same thing and understand it in totally different ways.</p>`,
        `<p><b>Perception</b> is how we make sense of the world. It has three steps:</p>
         <ol><li><b>Selection</b>: we notice some things and ignore others. Loud, bright, moving or new things grab attention, and so do things we need or care about.</li>
         <li><b>Organization</b>: we sort what we noticed into categories, like "nurse," "teenager" or "friendly."</li>
         <li><b>Interpretation</b>: we decide what it means, based on our past experience and expectations.</li></ol>`,
        `<p><b>Perception</b> is the process of selecting, organizing and interpreting information to make sense of the world.</p>
         <ul><li><b>Selection</b> is driven by <b>salience</b>: stimuli that are intense, repetitious, contrasting or tied to our motives (hungry people notice food ads) get attention.</li>
         <li><b>Organization</b> uses <b>schemata</b> (mental frameworks) and <b>prototypes</b> (the clearest example of a category). Grouping people by visible traits can slide into <b>stereotyping</b>: generalizing a group's traits to an individual.</li>
         <li><b>Interpretation</b> is shaped by relational history, personal experience, expectations and knowledge. A late text from a new partner reads differently than one from a longtime friend.</li></ul>
         <p>Influences on perception: <b>physiological</b> (senses, fatigue, age), <b>cultural</b> (what is normal or polite), <b>social roles</b> (a nurse notices a patient's color; a friend may not), and <b>emotional state</b>.</p>`,
        `<p>Gestalt principles (proximity, similarity, closure) describe how the mind organizes stimuli into wholes. Cognitive psychology adds that perception is heavily <b>top-down</b>: expectations fill in gaps, which is efficient but error prone. Implicit association research shows people make fast, automatic category judgments they may not endorse on reflection; the predictive validity of the Implicit Association Test for actual behavior remains debated (Oswald and colleagues, 2013 meta-analysis).</p>`,
      ],
      remember: 'S-O-I: Select, Organize, Interpret. "Seeing Only Inklings."',
    },
    {
      id: 'attribution',
      title: 'Attribution errors and perception checking',
      levels: [
        `<p>When someone bumps into you, you might think they are rude. But maybe they tripped. Before deciding why someone did something, it helps to ask.</p>`,
        `<ul><li><b>Attribution</b> is how we explain why people do things.</li>
         <li>An <b>internal</b> attribution blames the person ("she's lazy"). An <b>external</b> attribution blames the situation ("her car broke down").</li>
         <li>The <b>fundamental attribution error</b>: blaming other people's personality and ignoring their situation.</li>
         <li>The <b>self-serving bias</b>: taking credit for our successes but blaming outside things for our failures.</li></ul>
         <p><b>Perception checking</b> means describing what you saw, giving two possible explanations, and asking.</p>`,
        `<p><b>Attributions</b> are explanations for behavior. Internal (dispositional) attributions point to personality or choices; external (situational) attributions point to circumstances.</p>
         <ul><li><b>Fundamental attribution error</b>: overestimating internal causes and underestimating external ones when judging <b>others</b>. A classmate is late: "irresponsible."</li>
         <li><b>Self-serving bias</b>: when we succeed, we credit ourselves (internal); when we fail, we blame circumstances (external). You ace a test: "I studied." You fail: "The test was unfair."</li>
         <li><b>Halo and horns effects</b>: one positive (or negative) trait colors our whole impression of someone.</li>
         <li><b>Primacy</b> and <b>recency</b> effects: first and last impressions carry extra weight.</li></ul>
         <p><b>Perception checking</b> has three parts:</p>
         <ol><li><b>Describe</b> the behavior: "I noticed you left the meeting early."</li>
         <li>Offer <b>two interpretations</b>: "I wasn't sure if you were upset about the plan or had somewhere to be."</li>
         <li><b>Request clarification</b>: "What happened?"</li></ol>`,
        `<p>Ross coined "fundamental attribution error" (1977); later cross-cultural work (Morris and Peng) found it weaker in collectivistic cultures, where people attend more to context, so some scholars call it the <b>correspondence bias</b> and treat it as culturally variable rather than fundamental. The <b>actor-observer asymmetry</b> (Jones and Nisbett) predicted we explain our own behavior situationally and others' dispositionally, but a 2006 meta-analysis by Malle found the asymmetry is small and inconsistent outside specific conditions.</p>`,
      ],
      remember: 'Perception check = Describe, Two guesses, Ask. "Don\'t Totally Assume."',
      tryIt: 'Write a perception check for this: your lab partner did not answer your last three texts.',
    },
  ],
  flashcards: [
    card('Perception', 'The process of selecting, organizing and interpreting information.'),
    card('Selection', 'Noticing some stimuli and ignoring others, based on salience and motives.'),
    card('Stereotyping', 'Applying generalizations about a group to an individual.'),
    card('Attribution', 'An explanation for why someone behaved a certain way: internal or external.'),
    card('Fundamental attribution error', 'Overestimating personality and underestimating the situation when judging others.'),
    card('Self-serving bias', 'Crediting ourselves for successes and blaming circumstances for failures.'),
    card('Halo effect', 'One positive trait makes us see a person positively overall (horns effect is the negative version).'),
    card('Perception checking', 'Describe the behavior, offer two interpretations, ask for clarification.'),
  ],
};

const unit = {
  id: 'self',
  title: 'The Self and Others',
  intro: 'How your sense of self is built through communication, how you present yourself, and how you perceive and explain other people.',
  lessons: [selfConcept, perception],
  glossary: [
    term('Self-concept', 'Your relatively stable perceptions of who you are.', 'self-concept'),
    term('Self-esteem', 'Your evaluation of your own worth.', 'self-concept'),
    term('Looking-glass self', 'Seeing yourself as you believe others see you.', 'self-concept'),
    term('Self-fulfilling prophecy', 'An expectation that brings about its own fulfillment.', 'self-concept'),
    term('Face', 'The public self-image a person wants others to accept.', 'self-concept'),
    term('Johari window', 'Model of self-knowledge with open, blind, hidden and unknown areas.', 'self-concept'),
    term('Perception', 'Selecting, organizing and interpreting information.', 'perception'),
    term('Schema', 'A mental framework used to organize information (plural: schemata).', 'perception', 'SKEE-muh'),
    term('Attribution', 'An explanation of the cause of behavior.', 'perception'),
    term('Fundamental attribution error', 'Blaming others\' behavior on personality while ignoring the situation.', 'perception'),
    term('Self-serving bias', 'Taking credit for success and blaming circumstances for failure.', 'perception'),
    term('Perception checking', 'A three-step way to check an interpretation before acting on it.', 'perception'),
  ],
  questions: [
    q('s1', 'self-concept', 1, 'Your idea of who you are is called your:', ['Self-concept', 'Channel', 'Feedback'], 0, 'Self-concept is your picture of yourself.'),
    q('s2', 'self-concept', 1, 'You act differently at a job interview than with friends. This is:', ['Normal: we show different sides in different places', 'Always dishonest', 'A sign of a weak self-concept'], 0, 'Adapting how we present ourselves is normal impression management.'),
    q('s3', 'self-concept', 2, 'How you feel about yourself (your sense of worth) is your:', ['Self-esteem', 'Self-concept', 'Self-disclosure', 'Self-monitoring'], 0, 'Self-esteem is the evaluative part of the self.'),
    q('s4', 'self-concept', 2, 'A teacher keeps telling Jada she is a strong writer, and Jada starts to see herself that way. This shows:', ['Reflected appraisal', 'Social comparison', 'Self-serving bias', 'Semantic noise'], 0, 'Reflected appraisals: we see ourselves through others\' messages.'),
    q('s5', 'self-concept', 2, 'Feeling like a bad cook after watching professional chefs on TV is an example of:', ['Social comparison', 'Reflected appraisal', 'Perception checking', 'The halo effect'], 0, 'Comparing yourself to a reference group is social comparison.'),
    q('s6', 'self-concept', 2, 'Sam is sure he will fail his speech, so he skips practicing, and then he does poorly. This is:', ['A self-fulfilling prophecy', 'The fundamental attribution error', 'Reflected appraisal', 'Impression management'], 0, 'His expectation shaped his behavior, which produced the outcome.'),
    q('s7', 'self-concept', 2, 'Dressing professionally for a clinical rotation to look competent is:', ['Impression management', 'Self-serving bias', 'Social comparison', 'Stereotyping'], 0, 'Shaping how others see you is impression management.'),
    q('s8', 'self-concept', 2, 'In the Johari window, things others know about you that you do not know are in the:', ['Blind area', 'Open area', 'Hidden area', 'Unknown area'], 0, 'The blind area is known to others but not to yourself.'),
    q('s9', 'self-concept', 3, 'Which action shrinks your hidden area in the Johari window?', ['Self-disclosure', 'Getting feedback', 'Social comparison', 'Avoiding conversation'], 0, 'Telling others about yourself moves information from hidden to open.'),
    q('s10', 'self-concept', 3, 'Which action shrinks your blind area?', ['Asking for and listening to feedback', 'Keeping secrets', 'Comparing yourself to celebrities', 'Self-fulfilling prophecy'], 0, 'Feedback reveals what others see that you do not.'),
    q('s11', 'self-concept', 3, 'Goffman\'s idea of "back stage" refers to:', ['Private settings where we relax our public performance', 'The audience at a speech', 'Gossip about someone', 'The hidden area of the Johari window'], 0, 'Front stage is public performance; back stage is private and relaxed.'),
    q('s12', 'self-concept', 3, 'Students labeled "bloomers" improved because teachers expected more of them. This illustrates:', ['A self-fulfilling prophecy imposed by others (Pygmalion effect)', 'A self-imposed prophecy', 'Social comparison', 'Self-serving bias'], 0, 'Others\' expectations changed their behavior toward the students, which changed performance.'),
    q('s13', 'self-concept', 3, 'Compared with an individualistic culture, a collectivistic culture tends to emphasize a self that is:', ['Interdependent, defined by family and group ties', 'Independent and unique', 'Fixed and unchangeable', 'Defined only by career'], 0, 'Collectivistic cultures stress the interdependent self.'),
    q('s14', 'self-concept', 3, 'Select all true statements about the self-concept.', ['It is subjective', 'It can change over time', 'It is shaped by communication', 'It always matches how others see you'], [0, 1, 2], 'Self-concept may differ from how others see you.'),
    q('s15', 'self-concept', 3, 'A friend says, "Your feedback was great, but you interrupted me twice." This threatens which kind of face (politeness theory)?', ['Positive face, the wish to be approved of', 'Negative face, the wish not to be imposed on', 'Neither', 'Front stage'], 0, 'Criticism threatens positive face; requests threaten negative face.'),
    q('s16', 'self-concept', 4, 'Baumeister\'s 2003 review of self-esteem research concluded that high self-esteem:', ['Predicts happiness and persistence but does not clearly cause better grades', 'Is the main cause of academic success', 'Has no link to happiness', 'Prevents all risky behavior'], 0, 'The review challenged programs built on boosting self-esteem to raise achievement.'),
    q('p1', 'perception', 1, 'Two friends watch the same movie and describe it very differently. Why?', ['People notice and interpret things differently', 'One of them must be lying', 'Movies have only one meaning'], 0, 'Perception differs from person to person.'),
    q('p2', 'perception', 1, 'Someone bumps into you. What is a good first step before deciding they are rude?', ['Consider they may have tripped, or ask', 'Bump them back', 'Assume they meant it'], 0, 'Checking before deciding avoids unfair conclusions.'),
    q('p3', 'perception', 2, 'What are the three stages of perception, in order?', ['Selection, organization, interpretation', 'Encoding, channel, decoding', 'Organization, selection, feedback', 'Interpretation, selection, organization'], 0, 'We notice, sort, then make meaning.'),
    q('p4', 'perception', 2, 'Hungry people notice food ads more. Which stage of perception does this show?', ['Selection', 'Organization', 'Interpretation', 'Attribution'], 0, 'Motives drive what we select.'),
    q('p5', 'perception', 2, 'Assuming an older patient cannot use a smartphone because "older people don\'t get tech" is:', ['Stereotyping', 'Perception checking', 'Self-disclosure', 'Reflected appraisal'], 0, 'Applying a group generalization to an individual is stereotyping.'),
    q('p6', 'perception', 2, 'A classmate is late and you think, "He\'s so irresponsible," without considering traffic. This is:', ['The fundamental attribution error', 'Self-serving bias', 'Perception checking', 'Recency effect'], 0, 'Blaming personality while ignoring the situation.'),
    q('p7', 'perception', 2, 'You ace a test and say "I studied hard," but fail the next and say "The questions were unfair." This is:', ['Self-serving bias', 'The halo effect', 'Social comparison', 'Stereotyping'], 0, 'Credit for success, outside blame for failure.'),
    q('p8', 'perception', 2, 'Because a new coworker is attractive, you also assume she is smart and kind. This is:', ['The halo effect', 'The horns effect', 'Self-serving bias', 'Reflected appraisal'], 0, 'One positive trait colors the whole impression.'),
    q('p9', 'perception', 3, 'Put the parts of a perception check in order.', ['Describe the behavior, offer two interpretations, ask for clarification', 'Ask, then accuse, then apologize', 'Offer one interpretation and state it as fact', 'Describe your feelings, then leave'], 0, 'Describe, two possible interpretations, request clarification.'),
    q('p10', 'perception', 3, 'Which is a well-formed perception check?', ['"You didn\'t say hi this morning. I wasn\'t sure if you were upset or just rushed. Is everything okay?"', '"Why are you mad at me?"', '"You obviously ignored me on purpose."', '"Whatever, I don\'t care."'], 0, 'It describes, gives two interpretations, and asks.'),
    q('p11', 'perception', 3, 'An external attribution for a patient missing an appointment would be:', ['"Maybe the bus didn\'t come."', '"She doesn\'t care about her health."', '"He\'s lazy."', '"She is irresponsible."'], 0, 'External attributions point to the situation.'),
    q('p12', 'perception', 3, 'A nurse notices a patient\'s pale skin that a visitor misses. Which influence on perception explains this?', ['Social role and training', 'Self-serving bias', 'The horns effect', 'Semantic noise'], 0, 'Roles and training shape what we select and how we interpret it.'),
    q('p13', 'perception', 3, 'Select all factors that make a stimulus more likely to be selected.', ['Intensity (loud, bright)', 'Contrast or change', 'Repetition', 'Relevance to our needs', 'Being completely ordinary'], [0, 1, 2, 3], 'Ordinary, unchanging stimuli tend to fade into the background.'),
    q('p14', 'perception', 3, 'You remember the first and last speakers in class best. This reflects:', ['Primacy and recency effects', 'The halo effect', 'Reflected appraisals', 'Self-serving bias'], 0, 'First and last impressions carry extra weight.'),
    q('p15', 'perception', 3, 'Mental frameworks we use to organize information about people and situations are called:', ['Schemata', 'Channels', 'Attributions', 'Appraisals'], 0, 'Schemata (schemas) organize what we perceive.'),
    q('p16', 'perception', 4, 'Cross-cultural research on the fundamental attribution error suggests it is:', ['Weaker in collectivistic cultures that attend more to context', 'Exactly the same in every culture', 'Found only in children', 'Unrelated to culture or context'], 0, 'Morris and Peng and others found cultural variation, so some call it correspondence bias.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
