// Unit 13, lesson 3: rehearsal, online presenting and Q and A.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'rehearsal',
  title: 'Rehearsing, presenting online and handling questions',
  summary: 'Smart rehearsal builds confidence, online presentations need their own techniques, and a calm Q and A finishes strong.',
  objectives: [
    'Follow an effective rehearsal process from outline to dress rehearsal.',
    'Adapt delivery for recorded and live online presentations.',
    'Handle audience questions, including hostile or off-topic ones.',
  ],
  sections: [
    {
      id: 'practice',
      title: 'An effective rehearsal process',
      levels: [
        `<p>Practicing a speech out loud is like practicing a dance. You do it again and again until it feels natural. Saying it in your head is not enough!</p>`,
        `<p>Steps for good practice:</p>
         <ol><li>Practice <b>out loud</b> from your outline, not silently.</li>
         <li>Make <b>speaking notes</b> with key words, not full sentences.</li>
         <li>Practice with your <b>presentation aids</b> (slides, objects).</li>
         <li><b>Time</b> yourself and cut or add material.</li>
         <li>Practice in front of a friend or record yourself.</li>
         <li>Do a <b>dress rehearsal</b> in conditions like the real thing.</li></ol>
         <p>Start practicing several days before, not the night before.</p>`,
        `<ul><li><b>Rehearse aloud and standing</b>: mental run-throughs skip transitions and hide timing problems.</li>
         <li><b>Speaking outline / notes</b>: brief keywords, cues ("SLOW DOWN," "show slide 3"), and full text only for quotes and statistics you must read exactly.</li>
         <li><b>Spaced practice</b>: several shorter sessions over days beat one long cram (the spacing effect).</li>
         <li><b>Record yourself</b> to spot vocal fillers ("um," "like"), pacing issues and distracting gestures.</li>
         <li><b>Mock audience</b>: practicing in front of others reduces anxiety through <b>systematic desensitization</b> and gives feedback.</li>
         <li><b>Dress rehearsal</b>: same clothes, room or setup, technology and time limit.</li>
         <li>For <b>extemporaneous</b> delivery, do not memorize word for word; vary wording each run so it stays conversational.</li></ul>
         <p>Use the Speech Lab timer in this app to rehearse with time cards.</p>`,
        `<p>The spacing and retrieval-practice effects from cognitive psychology apply directly: rehearsing without notes (retrieval) and spreading sessions (spacing) both improve recall under stress. Research on speech anxiety (Bodie's review) shows skills training and exposure combined reduce anxiety more than either alone.</p>
         <p>Video self-observation improves delivery but can briefly raise self-focus and anxiety; pairing it with specific goals (for example, count fillers) keeps it productive.</p>`,
      ],
      remember: 'Out loud, on your feet, more than once, before the night before.',
    },
    {
      id: 'online-qa',
      title: 'Online presentations and Q and A',
      levels: [
        `<p>When you give a speech on a video call, look at the camera like it is a person's eyes. After a speech, people might ask questions. Listen to the whole question, then answer calmly.</p>`,
        `<p><b>Online presentations</b>:</p>
         <ul><li>Look at the <b>camera</b>, not the screen, to make "eye contact."</li>
         <li>Light your face from the front, use a plain background, and test your mic.</li>
         <li>Keep more energy in your voice and face because the camera flattens you.</li></ul>
         <p><b>Q and A</b> tips: listen to the full question, repeat or rephrase it, answer briefly, and it is OK to say "I don't know, but I'll find out."</p>`,
        `<p><b>Mediated presentations</b>:</p>
         <ul><li><b>Synchronous</b> (live, like Zoom) vs <b>asynchronous</b> (recorded, watched later). Recorded talks allow retakes but lose live feedback.</li>
         <li>Frame head and shoulders, camera at eye level, light in front, minimal background distractions.</li>
         <li>Look into the lens during key points; glance at notes placed near the camera.</li>
         <li>Increase vocal variety and facial expressiveness; shorten segments and add interaction (polls, chat questions) to hold attention.</li>
         <li>Have a backup plan for technology failure (slides shared in advance, phone hotspot).</li></ul>
         <p><b>Handling questions</b>:</p>
         <ul><li><b>Anticipate</b> likely questions while preparing.</li>
         <li><b>Listen</b> fully, <b>repeat or paraphrase</b> so everyone hears, then answer to the whole audience.</li>
         <li><b>Hostile questions</b>: stay calm, find the legitimate concern, reframe neutrally, and do not get defensive.</li>
         <li><b>Off-topic</b> questions: acknowledge and offer to talk afterward.</li>
         <li><b>Don't know</b>: admit it and offer to follow up. Bluffing damages credibility (ethos).</li></ul>`,
        `<p>Research on video-mediated communication finds eye-gaze misalignment (looking at the screen, not the lens) lowers perceived engagement and trust. "Zoom fatigue" (Bailenson) stems from excessive close-up eye gaze, self-view and reduced mobility; turning off self-view and allowing camera-off breaks help presenters and audiences.</p>
         <p>Credibility research shows how speakers handle challenges in Q and A shapes ratings of competence and character as much as the speech itself, which is why composure under questioning is part of ethos.</p>`,
      ],
      remember: 'Q and A in four: Listen, Repeat, Answer, Check ("Does that answer it?").',
      tryIt: 'Write the three hardest questions someone could ask about your next speech, and a short answer to each.',
    },
  ],
  flashcards: [
    card('Rehearse aloud', 'Practice out loud and standing; silent run-throughs hide timing and transition problems.'),
    card('Speaking notes', 'Brief keyword notes with delivery cues; full text only for exact quotes and statistics.'),
    card('Spaced practice', 'Several short practice sessions over days beat one long cram.'),
    card('Dress rehearsal', 'A final practice under real conditions: clothes, room, technology, time limit.'),
    card('Systematic desensitization', 'Reducing anxiety through gradual, repeated exposure.'),
    card('Online eye contact', 'Look into the camera lens, not at the faces on the screen.'),
    card('Synchronous vs asynchronous presentation', 'Synchronous: live. Asynchronous: recorded and viewed later.'),
    card('Handling a hostile question', 'Stay calm, find the real concern, reframe neutrally, answer without defensiveness.'),
    card('"I don\'t know" in Q and A', 'Admit it and offer to follow up; bluffing hurts credibility.'),
  ],
};

export const glossary = [
  term('Speaking notes', 'Brief keyword notes used while delivering a speech.', 'rehearsal'),
  term('Dress rehearsal', 'Final practice that mirrors real speaking conditions.', 'rehearsal'),
  term('Asynchronous presentation', 'A recorded presentation viewed later.', 'rehearsal'),
  term('Zoom fatigue', 'Tiredness from heavy video-call use.', 'rehearsal'),
];

export const questions = [
  q('r1', 'rehearsal', 1, 'What is the best way to practice a speech?', ['Out loud, many times', 'Only in your head', 'Not at all'], 0, 'Saying it out loud builds real fluency.'),
  q('r2', 'rehearsal', 2, 'Where should you look to make "eye contact" in an online presentation?', ['Into the camera lens', 'At your own video', 'At the keyboard', 'At the ceiling'], 0, 'The lens is the audience\'s eyes.'),
  q('r3', 'rehearsal', 2, 'Practicing in the actual room with your slides and time limit is a:', ['Dress rehearsal', 'Mental rehearsal', 'Forum', 'Panel'], 0, 'Dress rehearsals mirror real conditions.'),
  q('r4', 'rehearsal', 2, 'Good speaking notes for an extemporaneous speech contain:', ['Key words and delivery cues', 'Every word of the speech', 'Nothing at all', 'Only the title'], 0, 'Brief notes keep delivery conversational.'),
  q('r5', 'rehearsal', 2, 'During Q and A you get a question you cannot answer. What should you do?', ['Admit it and offer to follow up', 'Make up an answer', 'Ignore the question', 'End the speech'], 0, 'Honesty protects credibility.'),
  q('r6', 'rehearsal', 2, 'A recorded presentation that viewers watch later is:', ['Asynchronous', 'Synchronous', 'Impromptu', 'Manuscript'], 0, 'Asynchronous means not live.'),
  q('r7', 'rehearsal', 3, 'Why practice several short times over a few days instead of once the night before?', ['Spaced practice improves recall under stress', 'It takes less total effort', 'It allows memorizing word for word', 'Instructors require it'], 0, 'The spacing effect improves memory.'),
  q('r8', 'rehearsal', 3, 'Why should you repeat or paraphrase an audience member\'s question?', ['So everyone hears it and you confirm you understood', 'To waste time', 'To embarrass the asker', 'Because it is required by law'], 0, 'It helps the whole audience and checks understanding.'),
  q('r9', 'rehearsal', 3, 'Recording a practice run is especially useful for spotting:', ['Vocal fillers and distracting gestures', 'Source credibility', 'Organizational patterns only', 'Plagiarism'], 0, 'Video reveals delivery habits.'),
  q('r10', 'rehearsal', 3, 'Select all good habits for live online presentations.', ['Camera at eye level', 'Light in front of your face', 'Test your mic beforehand', 'Sit with a bright window behind you'], [0, 1, 2], 'Backlighting turns you into a silhouette.'),
  q('r11', 'rehearsal', 3, 'An audience member asks an angry, loaded question. The best approach is to:', ['Stay calm, find the real concern and answer it neutrally', 'Argue back with equal emotion', 'Refuse all questions', 'Make a joke about them'], 0, 'Composure under pressure builds ethos.'),
  q('r12', 'rehearsal', 3, 'Practicing in front of friends to gradually reduce nervousness uses:', ['Systematic desensitization', 'Groupthink', 'Cognitive dissonance', 'Social loafing'], 0, 'Repeated exposure lowers anxiety.'),
  q('r13', 'rehearsal', 4, 'Bailenson attributes "Zoom fatigue" partly to:', ['Excessive close-up eye gaze and constant self-view', 'Too much physical movement', 'Low screen resolution only', 'Speaking too slowly'], 0, 'Turning off self-view can help.'),
];
