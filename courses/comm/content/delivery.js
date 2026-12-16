// Unit 13: Public Expression: Audience Analysis and Speech Delivery (Bowman ch. 13).
// Audience analysis, speaking anxiety, methods of delivery, voice and body, and visual aids.
import { q, card, term } from './kit.js';
import * as more from './more/delivery.js';

const audience = {
  id: 'audience',
  title: 'Audience analysis and speaking anxiety',
  summary: 'Know who you are talking to, adapt to them, and turn nerves into energy.',
  objectives: [
    'Conduct demographic, psychographic and situational audience analysis.',
    'Explain communication apprehension and its causes.',
    'Use proven strategies to manage speaking anxiety.',
  ],
  sections: [
    {
      id: 'analysis',
      title: 'Analyzing your audience',
      levels: [
        `<p>Before you give a talk, think about who will listen. You would talk about dinosaurs differently to kindergartners than to grown-up scientists.</p>`,
        `<p><b>Audience analysis</b> means learning about your listeners so you can fit your speech to them. Good speeches are <b>audience-centered</b>.</p>
         <ul><li><b>Demographic</b> analysis: age, gender, culture, religion, education, job.</li>
         <li><b>Psychographic</b> analysis: their attitudes, beliefs and values about your topic.</li>
         <li><b>Situational</b> analysis: the size of the audience, the room, the time, and why they are there.</li></ul>`,
        `<p><b>Audience-centeredness</b> means keeping the audience in mind at every step: topic, purpose, examples, language and delivery. Ask: What do they already know? What do they care about? What might they resist?</p>
         <ul><li><b>Demographic analysis</b>: age, gender identity, cultural and ethnic background, religion, education, occupation, group memberships. Use it to choose examples, but avoid stereotyping.</li>
         <li><b>Psychographic analysis</b>: <b>attitudes</b> (likes and dislikes), <b>beliefs</b> (what they think is true), <b>values</b> (deep ideals). Especially important for persuasion: is the audience favorable, neutral or opposed?</li>
         <li><b>Situational analysis</b>: audience size, physical setting, time of day and time limit, occasion, and whether they are a <b>captive</b> audience (required to attend) or <b>voluntary</b>.</li></ul>
         <p>Methods: observation, interviews, and audience <b>surveys</b> with fixed-alternative questions (yes/no), scale questions (strongly agree to strongly disagree) and open-ended questions.</p>
         <p>Keep adapting during the speech: watch faces and posture, and adjust (slow down, add an example, skip a section) when the audience seems lost or tired.</p>`,
        `<p>Aristotle's <b>Rhetoric</b> already centered the audience: persuasion depends on knowing the hearers' emotions and character. Perelman and Olbrechts-Tyteca's <b>universal audience</b> describes an imagined reasonable audience speakers address to argue beyond a particular crowd. Research on <b>audience adaptation</b> shows tailoring examples to listeners' identities increases attention and recall, but heavy demographic targeting can backfire when audiences detect pandering.</p>`,
      ],
      remember: 'Three lenses: Demographic (who they are), Psychographic (what they think), Situational (where and when).',
      tryIt: 'Think of your class as the audience for your next speech. Write one demographic, one psychographic and one situational fact about them.',
    },
    {
      id: 'anxiety',
      title: 'Managing speaking anxiety',
      levels: [
        `<p>Lots of people feel butterflies before speaking in front of others. That is normal! Practicing a lot and taking slow, deep breaths helps the butterflies fly in formation.</p>`,
        `<ul><li><b>Communication apprehension</b> is fear or anxiety about communicating, especially public speaking.</li>
         <li>It is very common, even for experienced speakers.</li>
         <li>Some nervousness helps: it gives you energy.</li></ul>
         <p>Ways to cope: prepare and practice a lot, breathe deeply, picture yourself succeeding, focus on your message instead of yourself, and remember the audience usually cannot see how nervous you feel.</p>`,
        `<p><b>Communication apprehension</b> (CA; McCroskey) is fear or anxiety associated with real or anticipated communication. <b>Trait</b> CA is a general tendency across situations; <b>state</b> (situational) CA is tied to a specific event. Public speaking anxiety is among the most commonly reported fears.</p>
         <p>Causes: lack of experience, fear of evaluation, feeling different from the audience, being the center of attention, and <b>negative self-talk</b>.</p>
         <p>Strategies backed by research:</p>
         <ul><li><b>Preparation and practice</b>: rehearse out loud, standing, several times, ideally with a practice audience.</li>
         <li><b>Systematic desensitization</b>: relaxation paired with gradually imagining or facing speaking situations.</li>
         <li><b>Cognitive restructuring</b>: replace irrational thoughts ("Everyone will laugh at me") with realistic ones ("The audience wants me to succeed").</li>
         <li><b>Visualization</b>: picture the speech going well from start to finish.</li>
         <li><b>Breathing and physical release</b>: slow diaphragmatic breaths; release tension before you speak.</li>
         <li><b>Reframe arousal</b> as excitement and focus on communicating with the audience, not on performing perfectly.</li></ul>
         <p>The <b>illusion of transparency</b>: speakers overestimate how much nervousness the audience can see.</p>`,
        `<p>Savitsky and Gilovich (2003) showed that simply telling speakers about the illusion of transparency reduced their anxiety and improved ratings of their speeches. Brooks (2014) found that saying "I am excited" before a speech led to better performance than "I am calm," supporting <b>anxiety reappraisal</b>. Behnke and Sawyer mapped physiological arousal patterns, finding anxiety typically peaks in the moment just before speaking begins (anticipation) and then declines, a pattern called <b>habituation</b>.</p>`,
      ],
      remember: 'Say "I\'m excited," not "I\'m calm." Nerves are energy waiting for a direction.',
    },
  ],
  flashcards: [
    card('Audience-centered', 'Keeping the audience in mind at every step of preparing and delivering a speech.'),
    card('Demographic analysis', 'Analyzing audience traits like age, culture, education and occupation.'),
    card('Psychographic analysis', 'Analyzing audience attitudes, beliefs and values.'),
    card('Situational analysis', 'Analyzing size, setting, time, occasion and whether the audience is captive or voluntary.'),
    card('Attitudes, beliefs, values', 'Attitudes: likes and dislikes. Beliefs: what is true. Values: deep ideals.'),
    card('Communication apprehension', 'Fear or anxiety about real or anticipated communication (McCroskey).'),
    card('Cognitive restructuring', 'Replacing irrational, negative thoughts about speaking with realistic ones.'),
    card('Illusion of transparency', 'Speakers overestimate how visible their nervousness is.'),
  ],
};

const delivering = {
  id: 'delivering',
  title: 'Delivery: methods, voice, body and visual aids',
  summary: 'Speak extemporaneously, use your voice and body with purpose, and design visual aids that help rather than distract.',
  objectives: [
    'Compare the four methods of delivery.',
    'Use vocal and physical delivery effectively.',
    'Design and use presentation aids well.',
  ],
  sections: [
    {
      id: 'methods',
      title: 'Methods of delivery',
      levels: [
        `<p>There are four ways to give a speech: read it from paper, memorize it, make it up on the spot, or practice it a lot and use a few notes. The last way usually works best for class.</p>`,
        `<ul><li><b>Manuscript</b>: reading word for word from a script.</li>
         <li><b>Memorized</b>: saying it from memory.</li>
         <li><b>Impromptu</b>: speaking with little or no preparation.</li>
         <li><b>Extemporaneous</b>: carefully prepared and practiced, but delivered from brief notes so it sounds natural. This is what most instructors want.</li></ul>`,
        `<table><tr><th>Method</th><th>Strengths</th><th>Weaknesses</th><th>Best for</th></tr>
         <tr><td><b>Manuscript</b></td><td>Exact wording, precise timing</td><td>Little eye contact, can sound flat</td><td>Official statements, broadcasts</td></tr>
         <tr><td><b>Memorized</b></td><td>Full eye contact, polished</td><td>Risk of forgetting, can sound recited</td><td>Short toasts, introductions</td></tr>
         <tr><td><b>Impromptu</b></td><td>Spontaneous, conversational</td><td>Little organization or evidence</td><td>Answering questions, meetings</td></tr>
         <tr><td><b>Extemporaneous</b></td><td>Prepared yet conversational, adaptable, good eye contact</td><td>Takes practice; wording varies</td><td>Most class and professional speeches</td></tr></table>
         <p>For extemporaneous speaking, prepare a full-sentence <b>preparation outline</b> (Unit 15), then a brief <b>speaking outline</b> or note cards with key words, cited sources and delivery cues ("PAUSE," "SLOW").</p>
         <p>Impromptu tip: use a quick structure such as <b>PREP</b>: <b>P</b>oint, <b>R</b>eason, <b>E</b>xample, <b>P</b>oint again.</p>`,
        `<p>Classical rhetoric listed delivery (<b>actio</b> or pronuntiatio) as the fifth canon after invention, arrangement, style and memory; Demosthenes reportedly called it the first, second and third most important part of oratory. Contemporary research on online video lectures (Guo and colleagues, 2014) found engagement was higher for conversational, enthusiastic delivery and shorter segments, echoing the advantages of extemporaneous style.</p>`,
      ],
      remember: 'EXTEMP = EXTra practice, EMPty of scripts: prepared, practiced, brief notes.',
    },
    {
      id: 'voice-body-aids',
      title: 'Voice, body and presentation aids',
      levels: [
        `<p>When you speak, talk loud enough for everyone, not too fast, and look at people. Stand tall. If you use slides, keep them simple with big pictures and few words.</p>`,
        `<p><b>Vocal delivery</b>: <b>volume</b> (loud enough), <b>rate</b> (not too fast), <b>pitch</b> (vary it so you don't sound flat), <b>pauses</b> (for emphasis), and clear <b>articulation</b>. Avoid fillers like "um" and "like."</p>
         <p><b>Physical delivery</b>: eye contact with the whole room, good posture, natural gestures, and purposeful movement.</p>
         <p><b>Presentation aids</b> (slides, objects, charts, videos) should be simple, easy to see and support your points, not replace you.</p>`,
        `<p><b>Vocal delivery</b>:</p>
         <ul><li><b>Volume</b>: project to the back row. <b>Rate</b>: about 120 to 160 words per minute is typical; nerves speed you up. <b>Pitch</b> and <b>inflection</b>: vary to avoid a <b>monotone</b>. <b>Pauses</b>: silence before a key point adds emphasis.</li>
         <li><b>Articulation</b> (forming sounds clearly: "going to," not "gonna") vs <b>pronunciation</b> (saying words correctly). <b>Vocalized pauses</b> ("um," "uh," "like," "you know") hurt credibility; replace them with a silent pause.</li></ul>
         <p><b>Physical delivery</b>: <b>eye contact</b> with all sections of the room (hold each person a few seconds); <b>facial expressions</b> that match your message; <b>gestures</b> above the waist that are natural, not repetitive; <b>posture</b> that is upright and open; <b>movement</b> with purpose, like stepping forward at a transition. <b>Appearance</b> slightly more formal than the audience.</p>
         <p><b>Presentation aids</b>: types include objects and models, charts and graphs, photos, video and audio, and slides.</p>
         <ul><li>Design: one idea per slide, large fonts (24 pt or more), high contrast, few words (avoid the wall of text), images that add meaning, credited sources.</li>
         <li>Use: practice with them, face the audience (not the screen), show an aid only when you discuss it, and have a backup plan if technology fails.</li>
         <li>Never read your slides to the audience; the slides support the speaker, not the other way around.</li></ul>`,
        `<p>Mayer's <b>cognitive theory of multimedia learning</b> supports slide design rules: the <b>redundancy principle</b> (people learn less when on-screen text duplicates narration), the <b>coherence principle</b> (extra decorative material hurts learning) and the <b>signaling principle</b> (highlighting key information helps). Tufte's critique of PowerPoint's "cognitive style," including his analysis of the Columbia shuttle briefing slides, argued bullet hierarchies can bury critical information. Research on vocal variety finds moderate rate and pitch variation increase perceived competence and persuasiveness.</p>`,
      ],
      remember: 'Slides: one idea, big font, few words, face the audience.',
      tryIt: 'Time yourself reading one paragraph aloud. Count the words and calculate your rate per minute.',
    },
  ],
  flashcards: [
    card('Manuscript delivery', 'Reading a speech word for word; precise but often flat.'),
    card('Memorized delivery', 'Delivering a speech from memory; polished but risky.'),
    card('Impromptu delivery', 'Speaking with little or no preparation.'),
    card('Extemporaneous delivery', 'Carefully prepared and practiced, delivered from brief notes; the classroom standard.'),
    card('Vocalized pauses', 'Fillers like "um," "uh," "like" that hurt credibility.'),
    card('Articulation vs pronunciation', 'Articulation: forming sounds clearly. Pronunciation: saying words correctly.'),
    card('Presentation aid design', 'One idea per slide, large font, high contrast, few words, credit sources.'),
    card('PREP for impromptu', 'Point, Reason, Example, Point again.'),
  ],
};

const unit = {
  id: 'delivery',
  title: 'Audience Analysis and Delivery',
  intro: 'How to analyze and adapt to your audience, manage speaking anxiety, choose a delivery method, and use your voice, body and visual aids effectively.',
  lessons: [audience, delivering],
  glossary: [
    term('Audience analysis', 'Learning about listeners to adapt a speech.', 'audience'),
    term('Demographics', 'Audience traits like age, culture and education.', 'audience', 'dem-oh-GRAF-iks'),
    term('Psychographics', 'Audience attitudes, beliefs and values.', 'audience', 'sy-koh-GRAF-iks'),
    term('Captive audience', 'An audience required to attend.', 'audience'),
    term('Communication apprehension', 'Fear or anxiety about communicating.', 'audience', 'ap-rih-HEN-shun'),
    term('Systematic desensitization', 'Gradual exposure combined with relaxation to reduce anxiety.', 'audience'),
    term('Extemporaneous', 'Prepared and practiced, delivered from brief notes.', 'delivering', 'ek-stem-puh-RAY-nee-us'),
    term('Impromptu', 'Delivered with little or no preparation.', 'delivering', 'im-PROMP-too'),
    term('Articulation', 'Forming speech sounds clearly.', 'delivering', 'ar-tik-yuh-LAY-shun'),
    term('Monotone', 'Speaking with little pitch variation.', 'delivering'),
    term('Speaking outline', 'Brief notes with key words and delivery cues used while speaking.', 'delivering'),
  ],
  questions: [
    q('a1', 'audience', 1, 'Would you talk about dinosaurs the same way to kindergartners and to scientists?', ['No, you change it for your audience', 'Yes, exactly the same', 'You would not talk to either'], 0, 'Good speakers adapt to the audience.'),
    q('a2', 'audience', 1, 'Feeling butterflies before a speech is:', ['Normal', 'A sign you will fail', 'Very rare'], 0, 'Most speakers feel some nerves.'),
    q('a3', 'audience', 2, 'Looking at your audience\'s age, education and cultural background is:', ['Demographic analysis', 'Psychographic analysis', 'Situational analysis', 'Lateral reading'], 0, 'Demographics describe who they are.'),
    q('a4', 'audience', 2, 'Finding out how your audience feels about vaccines before a persuasive speech is:', ['Psychographic analysis', 'Demographic analysis', 'Situational analysis', 'Delivery practice'], 0, 'Attitudes, beliefs and values are psychographic.'),
    q('a5', 'audience', 2, 'Learning that your speech is at 8 a.m. in a small room with 20 people is:', ['Situational analysis', 'Demographic analysis', 'Psychographic analysis', 'Framing'], 0, 'Setting, time and size are situational.'),
    q('a6', 'audience', 2, 'Fear or anxiety about speaking is called:', ['Communication apprehension', 'Ethnocentrism', 'Cognitive dissonance', 'Groupthink'], 0, 'McCroskey\'s term.'),
    q('a7', 'audience', 2, 'Which is a helpful way to reduce speaking anxiety?', ['Practice out loud several times', 'Skip practice to stay fresh', 'Memorize every word and never look up', 'Think about everything that could go wrong'], 0, 'Preparation is the strongest antidote.'),
    q('a8', 'audience', 2, 'An audience required to attend, like students in a required class, is a:', ['Captive audience', 'Voluntary audience', 'Mass audience', 'Hostile audience'], 0, 'They did not choose to be there.'),
    q('a9', 'audience', 3, 'A person who feels nervous only before job interviews but not in other situations has:', ['State (situational) apprehension', 'Trait apprehension', 'No apprehension', 'Groupthink'], 0, 'State CA is tied to a specific situation.'),
    q('a10', 'audience', 3, 'Replacing "Everyone will think I\'m stupid" with "The audience wants me to do well" is:', ['Cognitive restructuring', 'Systematic desensitization', 'Visualization', 'Demographic analysis'], 0, 'Changing irrational thoughts.'),
    q('a11', 'audience', 3, 'Pairing relaxation with gradually facing speaking situations is:', ['Systematic desensitization', 'Cognitive restructuring', 'Impromptu speaking', 'Audience analysis'], 0, 'Step-by-step exposure plus relaxation.'),
    q('a12', 'audience', 3, 'The illusion of transparency means speakers:', ['Overestimate how visible their nervousness is', 'Are completely calm', 'Can read the audience\'s minds', 'Should use transparent slides'], 0, 'The audience sees far less than you feel.'),
    q('a13', 'audience', 3, 'Select all parts of situational audience analysis.', ['Audience size', 'Time of day', 'Physical setting', 'Religious beliefs'], [0, 1, 2], 'Religious beliefs are demographic or psychographic.'),
    q('a14', 'audience', 3, 'During your speech, several listeners look confused. An audience-centered speaker would:', ['Slow down and add a clearer example', 'Speed up to finish', 'Ignore them', 'Read the slides word for word'], 0, 'Adapt in the moment based on feedback.'),
    q('a15', 'audience', 3, 'Why should you be careful with demographic information?', ['Using it to stereotype can offend or misjudge listeners', 'It is never useful', 'It replaces psychographic analysis', 'It is illegal to consider'], 0, 'Use it to inform choices, not to assume.'),
    q('a16', 'audience', 4, 'Brooks (2014) found that before a speech, saying "I am excited" rather than "I am calm":', ['Improved performance (anxiety reappraisal)', 'Made speakers more nervous', 'Had no effect', 'Lowered audience ratings'], 0, 'Reappraising arousal as excitement helps.'),
    q('d1', 'delivering', 1, 'Which helps everyone hear your speech?', ['Speaking loud enough and clearly', 'Whispering', 'Talking very fast'], 0, 'Volume and clarity matter.'),
    q('d2', 'delivering', 1, 'Good slides have:', ['Few words and big pictures', 'Tiny words everywhere', 'No connection to the speech'], 0, 'Keep slides simple.'),
    q('d3', 'delivering', 2, 'A speech carefully prepared and practiced but delivered from brief notes is:', ['Extemporaneous', 'Impromptu', 'Manuscript', 'Memorized'], 0, 'The classroom standard.'),
    q('d4', 'delivering', 2, 'Being asked to "say a few words" with no warning is:', ['Impromptu speaking', 'Extemporaneous speaking', 'Manuscript speaking', 'Memorized speaking'], 0, 'Little or no preparation.'),
    q('d5', 'delivering', 2, 'A president reading a speech from a teleprompter uses:', ['Manuscript delivery', 'Impromptu delivery', 'Extemporaneous delivery', 'Memorized delivery'], 0, 'Word-for-word reading.'),
    q('d6', 'delivering', 2, '"Um," "uh" and "like" are:', ['Vocalized pauses (fillers)', 'Articulation', 'Gestures', 'Presentation aids'], 0, 'Replace them with a silent pause.'),
    q('d7', 'delivering', 2, 'Speaking with almost no change in pitch is called a:', ['Monotone', 'Pause', 'Gesture', 'Rate'], 0, 'Vary pitch to keep attention.'),
    q('d8', 'delivering', 2, 'Which is the best slide design?', ['One main idea, large font, an image that supports it', 'Full paragraphs in 12-point font', 'Ten bullet points per slide', 'Bright red text on orange'], 0, 'Simple, readable, high contrast.'),
    q('d9', 'delivering', 3, 'Why do most instructors prefer extemporaneous delivery?', ['It is prepared yet conversational and allows eye contact and adaptation', 'It requires no practice', 'It guarantees exact wording', 'It is the shortest'], 0, 'Best balance of preparation and naturalness.'),
    q('d10', 'delivering', 3, 'Saying "gonna" instead of "going to" is a problem of:', ['Articulation', 'Pronunciation', 'Volume', 'Rate'], 0, 'Articulation is forming sounds clearly.'),
    q('d11', 'delivering', 3, 'Which is a weakness of memorized delivery?', ['You might forget and it can sound recited', 'It allows no eye contact', 'It has no organization', 'It takes no preparation'], 0, 'Losing your place can derail the speech.'),
    q('d12', 'delivering', 3, 'What is the best way to use a presentation aid?', ['Show it only when you discuss it and face the audience', 'Leave it up the whole time and face the screen', 'Pass it around during your speech', 'Read every word on it'], 0, 'Aids support you, not replace you.'),
    q('d13', 'delivering', 3, 'Select all strong physical delivery behaviors.', ['Eye contact with all parts of the room', 'Natural gestures above the waist', 'Moving with purpose at transitions', 'Swaying and jingling keys'], [0, 1, 2], 'Swaying and fidgeting are distracting adaptors.'),
    q('d14', 'delivering', 3, 'A typical conversational speaking rate is about:', ['120 to 160 words per minute', '20 to 40 words per minute', '300 to 400 words per minute', '500 words per minute'], 0, 'Nerves tend to push it faster.'),
    q('d15', 'delivering', 3, 'For an impromptu answer, PREP stands for:', ['Point, Reason, Example, Point', 'Prepare, Rehearse, Edit, Present', 'Pause, Relax, Explain, Pause', 'Problem, Result, Effect, Plan'], 0, 'A quick structure for on-the-spot speaking.'),
    q('d16', 'delivering', 4, 'Mayer\'s redundancy principle suggests that slides:', ['Should not duplicate what the speaker says word for word', 'Should contain every word of the speech', 'Should have no images', 'Should always be read aloud'], 0, 'Duplicate text and narration reduce learning.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
