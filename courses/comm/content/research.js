// Unit 15: Public Expression: Researching and Organizing Speeches (Bowman ch. 15).
// Topic and purpose, finding and citing sources, supporting material, organizational patterns, outlines and transitions.
import { q, card, term } from './kit.js';
import * as more from './more/research.js';

const researching = {
  id: 'researching',
  title: 'Topic, purpose and research',
  summary: 'Pick a focused topic, write a specific purpose and thesis, find credible sources, and cite them out loud.',
  objectives: [
    'Narrow a topic and write general purpose, specific purpose and thesis statements.',
    'Find and evaluate credible sources.',
    'Use types of supporting material and cite sources orally.',
  ],
  sections: [
    {
      id: 'purpose',
      title: 'From topic to thesis',
      levels: [
        `<p>First, pick something to talk about. Then decide what you want your audience to get from it. Then write one sentence that says your main idea. That sentence is your thesis.</p>`,
        `<ul><li><b>Topic</b>: what you will talk about. Narrow it to fit your time.</li>
         <li><b>General purpose</b>: to inform, to persuade, or to entertain or celebrate.</li>
         <li><b>Specific purpose</b>: exactly what you want the audience to know or do: "To inform my audience about three ways to sleep better."</li>
         <li><b>Thesis</b> (central idea): one sentence that sums up your speech: "Keeping a schedule, limiting screens and cutting caffeine can improve your sleep."</li></ul>`,
        `<p><b>Choosing a topic</b>: brainstorm from your interests, experiences and the audience's needs; use <b>mind mapping</b> or clustering. Then <b>narrow</b> to what you can cover well in the time limit ("health" → "sleep" → "sleep tips for college students").</p>
         <p><b>General purpose</b>: to inform, to persuade, or to entertain or commemorate.</p>
         <p><b>Specific purpose statement</b>: an infinitive phrase stating audience, and the goal. Guidelines: one idea only, written as a statement (not a question), not too vague, not too technical. Example: "To persuade my audience to get the annual flu vaccine."</p>
         <p><b>Thesis statement</b> (central idea): a single, declarative sentence that captures the whole speech and usually previews the main points. Example: "Annual flu vaccines protect you, your patients and your family, and they are safe, cheap and easy to get."</p>
         <p>Test it: can your audience leave able to restate your thesis in one breath? If not, it is too broad.</p>`,
        `<p>The canon of <b>invention</b> (inventio) in classical rhetoric covered finding the available arguments, often through <b>topoi</b> (commonplaces like definition, comparison, cause and effect). Modern research on message clarity finds that an explicit preview and restated thesis significantly improve audience recall, especially for listeners with low prior knowledge (Lorch's work on signaling devices in text and speech).</p>`,
      ],
      remember: 'Specific purpose = what you want them to know or do. Thesis = the whole speech in one sentence.',
    },
    {
      id: 'sources',
      title: 'Finding, evaluating and citing sources',
      levels: [
        `<p>To make your speech strong, find facts from people who really know the topic, like doctors, scientists or good websites. Then tell your audience where your facts came from.</p>`,
        `<p>Where to find information: library databases, books, reputable websites (.gov, .edu, major news), interviews with experts, and your own experience.</p>
         <p>Check sources with these questions:</p>
         <ul><li>Who wrote it, and are they an expert?</li>
         <li>Is it current?</li>
         <li>Is it accurate and supported by evidence?</li>
         <li>Is it fair, or trying to sell something?</li></ul>
         <p>Always say where facts come from in your speech: <b>oral citations</b>. Using someone's work without credit is <b>plagiarism</b>.</p>`,
        `<p>Sources: <b>library databases</b> (Academic Search Complete, CINAHL for nursing), <b>scholarly journals</b> (peer reviewed), <b>government sources</b> (CDC, Census Bureau), <b>books</b>, <b>reputable news</b>, and <b>interviews</b>. Use Wikipedia only to get started and follow its references.</p>
         <p>Evaluate with <b>CRAAP</b>: <b>C</b>urrency (how recent), <b>R</b>elevance, <b>A</b>uthority (author's expertise), <b>A</b>ccuracy (supported, verifiable), <b>P</b>urpose (inform vs sell or persuade). Combine with lateral reading (Unit 12).</p>
         <p><b>Types of supporting material</b>:</p>
         <ul><li><b>Examples</b>: <b>brief</b>, <b>extended</b> (stories) or <b>hypothetical</b> ("Imagine you...").</li>
         <li><b>Statistics</b>: round complex numbers, explain what they mean, use them sparingly, cite the source.</li>
         <li><b>Testimony</b>: <b>expert</b> (authorities) or <b>peer</b> (ordinary people with firsthand experience).</li>
         <li><b>Definitions</b>, <b>comparisons</b> and <b>analogies</b>.</li></ul>
         <p><b>Oral citations</b> tell listeners who, what and when: "According to a 2024 report from the Centers for Disease Control and Prevention..." Include the source's credentials when they are not obvious. Your written outline lists full references in the style your instructor wants (APA or MLA).</p>
         <p><b>Plagiarism</b> forms: <b>global</b> (taking a whole speech), <b>patchwork</b> (stitching together copied pieces), <b>incremental</b> (failing to cite quotations or paraphrases). Paraphrased ideas need citations too.</p>`,
        `<p>The CRAAP test (Blakeslee, 2004) has been criticized for encouraging "vertical reading" of a site's own claims; information literacy researchers (Wineburg, Caulfield) recommend lateral reading as more effective against sophisticated misinformation. Research on <b>source credibility</b> (Hovland's Yale studies) found high-credibility sources produce more immediate attitude change, but the <b>sleeper effect</b> shows messages from low-credibility sources can gain influence over time as people forget the source, one reason oral citations matter.</p>`,
      ],
      remember: 'CRAAP check: Currency, Relevance, Authority, Accuracy, Purpose.',
      tryIt: 'Write an oral citation for a statistic you found, including who, what and when.',
    },
  ],
  flashcards: [
    card('General purpose', 'The broad goal of a speech: to inform, persuade, or entertain/commemorate.'),
    card('Specific purpose', 'A single statement of exactly what you want the audience to know or do.'),
    card('Thesis statement', 'One declarative sentence that sums up the whole speech and previews main points.'),
    card('CRAAP test', 'Currency, Relevance, Authority, Accuracy, Purpose.'),
    card('Types of supporting material', 'Examples, statistics, testimony, definitions, comparisons and analogies.'),
    card('Expert vs peer testimony', 'Expert: authority in the field. Peer: ordinary person with firsthand experience.'),
    card('Oral citation', 'Naming a source aloud in a speech: who, what, when, and credentials.'),
    card('Patchwork plagiarism', 'Stitching together copied pieces from several sources without credit.'),
  ],
};

const organizing = {
  id: 'organizing',
  title: 'Organizing and outlining your speech',
  summary: 'Choose a pattern, build a strong introduction and conclusion, connect ideas with transitions, and outline properly.',
  objectives: [
    'Choose an organizational pattern for main points.',
    'Build introductions and conclusions with all their parts.',
    'Write preparation and speaking outlines with correct format and transitions.',
  ],
  sections: [
    {
      id: 'patterns',
      title: 'Main points and organizational patterns',
      levels: [
        `<p>A speech has a beginning, a middle and an end. In the middle, you put your two or three big ideas in an order that makes sense, like first, next and last.</p>`,
        `<p>Most speeches have <b>two to five main points</b>. Ways to order them:</p>
         <ul><li><b>Chronological</b>: in time order.</li>
         <li><b>Spatial</b>: by location or direction (top to bottom, east to west).</li>
         <li><b>Topical</b>: by subtopics or categories.</li>
         <li><b>Cause and effect</b>: what causes something and what results.</li>
         <li><b>Problem-solution</b>: a problem, then how to fix it.</li></ul>`,
        `<p><b>Main points</b> should be <b>distinct</b> (no overlap), <b>balanced</b> (similar time on each), and written in <b>parallel</b> wording. Two to five is typical; three is common.</p>
         <table><tr><th>Pattern</th><th>Use when</th><th>Example main points</th></tr>
         <tr><td><b>Chronological</b></td><td>History, step-by-step processes</td><td>Before surgery, day of surgery, recovery</td></tr>
         <tr><td><b>Spatial</b></td><td>Physical layout or geography</td><td>Upper, middle and lower respiratory tract</td></tr>
         <tr><td><b>Topical</b></td><td>Subtopics or categories (most common)</td><td>Physical, mental and financial benefits of exercise</td></tr>
         <tr><td><b>Causal</b> (cause-effect)</td><td>Explaining why something happens</td><td>Causes of nurse burnout; effects on patient care</td></tr>
         <tr><td><b>Problem-solution</b></td><td>Persuasive policy speeches</td><td>Problem: medication errors; solution: barcode scanning</td></tr>
         <tr><td><b>Monroe's motivated sequence</b></td><td>Persuasion calling for action</td><td>Attention, need, satisfaction, visualization, action (Unit 14)</td></tr></table>
         <p><b>Connectives</b> tie it together: <b>transitions</b> (full sentences moving between points: "Now that we've seen the causes, let's look at the effects"), <b>internal previews</b>, <b>internal summaries</b> and <b>signposts</b> ("First," "Most important," "Finally").</p>`,
        `<p>The classical canon of <b>arrangement</b> (dispositio) prescribed a six-part oration: exordium (introduction), narratio (background), partitio (preview), confirmatio (proof), refutatio (answering objections) and peroratio (conclusion). Research on recall shows organized speeches are better understood and the speaker is rated more credible (Thompson; Baker), and that disorganization lowers perceived competence even when content is identical.</p>`,
      ],
      remember: 'Patterns: Chronological, Spatial, Topical, Causal, Problem-solution. "Cats Sleep Through Cold Problems."',
    },
    {
      id: 'outline',
      title: 'Introductions, conclusions and outlines',
      levels: [
        `<p>Start your speech with something fun or surprising so people want to listen. End by reminding them of your big ideas and saying something they will remember.</p>`,
        `<p><b>Introduction</b> (about 10 to 15% of the speech):</p>
         <ul><li><b>Attention getter</b>: a question, story, quote or surprising fact.</li>
         <li><b>Relevance</b>: why the audience should care.</li>
         <li><b>Credibility</b>: why you can speak on this.</li>
         <li><b>Thesis and preview</b> of your main points.</li></ul>
         <p><b>Conclusion</b> (about 5 to 10%): signal the end, review your main points, and finish with a memorable closing.</p>
         <p>An <b>outline</b> uses Roman numerals for main points and letters for supporting points.</p>`,
        `<p><b>Introduction</b>: (1) <b>attention getter</b> (rhetorical question, startling statistic, story, quotation, reference to the occasion); (2) <b>relevance</b> to the audience; (3) <b>credibility</b> statement; (4) <b>thesis</b> and <b>preview</b>.</p>
         <p><b>Conclusion</b>: (1) <b>signal the end</b> ("In conclusion"); (2) <b>review</b> the thesis and main points; (3) <b>memorable close</b> (a <b>clincher</b>): refer back to the attention getter (a "bookend"), a quotation, a call to action or a dramatic statement. Never introduce new main points in the conclusion.</p>
         <p><b>Two outlines</b>:</p>
         <ul><li><b>Preparation (full-sentence) outline</b>: detailed, in full sentences, with specific purpose, thesis, labeled introduction, body and conclusion, transitions, and a reference list. Usually turned in.</li>
         <li><b>Speaking outline</b>: brief key words and phrases on cards, plus delivery cues and source citations you will say aloud.</li></ul>
         <p><b>Outline rules</b>: consistent symbols (I, A, 1, a), proper indentation, one idea per point, and <b>subordination</b> (subpoints support the point above). The <b>rule of division</b>: if you have an A, you need a B.</p>
         <p>Use the Speech lab's <a href="#/speech/outline">outline builder</a> to draft yours in this format.</p>`,
        `<p>Primacy and recency effects (Unit 2) explain why introductions and conclusions carry extra weight: audiences remember beginnings and endings best. Studies of public speaking courses show that students who outline more completely and rehearse aloud with their speaking notes receive higher delivery and organization scores (Menzel and Carrell found total preparation time and rehearsal before an audience predicted grades).</p>`,
      ],
      remember: 'Intro: Attention, Relevance, Credibility, Preview. Conclusion: Signal, Review, Clincher.',
      tryIt: 'Open the outline builder in the Speech lab and fill in a thesis and three main points for any topic you like.',
    },
  ],
  flashcards: [
    card('Chronological pattern', 'Main points in time order.'),
    card('Spatial pattern', 'Main points by location or direction.'),
    card('Topical pattern', 'Main points as subtopics or categories (the most common).'),
    card('Causal pattern', 'Main points showing cause and effect.'),
    card('Problem-solution pattern', 'A problem, then a solution; common for persuasive policy speeches.'),
    card('Transitions and signposts', 'Transitions: sentences moving between points. Signposts: words like "first" and "finally."'),
    card('Parts of an introduction', 'Attention getter, relevance, credibility, thesis and preview.'),
    card('Parts of a conclusion', 'Signal the end, review main points, memorable closing (clincher).'),
    card('Preparation vs speaking outline', 'Preparation: full sentences, detailed, with references. Speaking: brief key words and delivery cues.'),
  ],
};

const unit = {
  id: 'research',
  title: 'Researching and Organizing Speeches',
  intro: 'How to go from topic to thesis, find and cite credible sources, choose an organizational pattern, and build introductions, conclusions and outlines.',
  lessons: [researching, organizing],
  glossary: [
    term('Specific purpose', 'A statement of exactly what you want the audience to know or do.', 'researching'),
    term('Thesis', 'The central idea of a speech in one sentence.', 'researching', 'THEE-sis'),
    term('Peer review', 'Evaluation of research by experts before publication.', 'researching'),
    term('Testimony', 'Quoting or paraphrasing experts or people with firsthand experience.', 'researching'),
    term('Oral citation', 'Naming a source aloud during a speech.', 'researching'),
    term('Plagiarism', 'Using others\' words or ideas without credit.', 'researching', 'PLAY-juh-riz-um'),
    term('Topical pattern', 'Organizing by subtopics.', 'organizing'),
    term('Signpost', 'A word or phrase marking where you are in a speech.', 'organizing'),
    term('Transition', 'A statement moving from one point to the next.', 'organizing'),
    term('Preview', 'A statement in the introduction listing the main points.', 'organizing'),
    term('Clincher', 'A memorable closing line.', 'organizing'),
    term('Subordination', 'Arranging supporting points under the points they support.', 'organizing'),
  ],
  questions: [
    q('r1', 'researching', 1, 'One sentence that says the main idea of your whole speech is the:', ['Thesis', 'Attention getter', 'Reference list'], 0, 'The thesis is your central idea.'),
    q('r2', 'researching', 1, 'Where should facts in your speech come from?', ['People and sources who really know the topic', 'Anyone online', 'Made up to sound good'], 0, 'Credible sources make strong speeches.'),
    q('r3', 'researching', 2, '"To inform my audience about three ways to sleep better" is a:', ['Specific purpose', 'Thesis', 'General purpose', 'Attention getter'], 0, 'It states exactly what the audience should learn.'),
    q('r4', 'researching', 2, '"To persuade" is an example of a:', ['General purpose', 'Specific purpose', 'Thesis', 'Main point'], 0, 'Inform, persuade, or entertain/commemorate.'),
    q('r5', 'researching', 2, 'Saying "According to a 2024 CDC report..." during a speech is an:', ['Oral citation', 'Attention getter', 'Internal summary', 'Example of plagiarism'], 0, 'Credit sources out loud.'),
    q('r6', 'researching', 2, 'Quoting a cardiologist about heart disease is:', ['Expert testimony', 'Peer testimony', 'A hypothetical example', 'A statistic'], 0, 'Authorities in the field give expert testimony.'),
    q('r7', 'researching', 2, '"Imagine you wake up and can\'t move your left arm..." is a:', ['Hypothetical example', 'Statistic', 'Expert testimony', 'Citation'], 0, 'Hypothetical examples ask the audience to imagine.'),
    q('r8', 'researching', 2, 'Which nursing research database is commonly used in college libraries?', ['CINAHL', 'Instagram', 'Wikipedia', 'A personal blog'], 0, 'CINAHL indexes nursing and allied health journals.'),
    q('r9', 'researching', 3, 'Which is the strongest thesis statement?', ['"Annual flu vaccines protect you, your patients and your family, and they are safe and easy to get."', '"Flu shots."', '"Are flu shots good?"', '"I will talk about some things about the flu."'], 0, 'A full declarative sentence that previews points.'),
    q('r10', 'researching', 3, 'What does the "P" in CRAAP stand for?', ['Purpose', 'Popularity', 'Publication', 'Plagiarism'], 0, 'Is it meant to inform, sell or persuade?'),
    q('r11', 'researching', 3, 'Copying sentences from three websites and stitching them together without credit is:', ['Patchwork plagiarism', 'Global plagiarism', 'Paraphrasing', 'Peer testimony'], 0, 'Pieces from several sources, uncited.'),
    q('r12', 'researching', 3, 'Do you need to cite a source you paraphrased rather than quoted?', ['Yes, ideas need credit too', 'No, only exact quotes', 'Only if it is a statistic', 'Only in written work'], 0, 'Failing to cite paraphrases is incremental plagiarism.'),
    q('r13', 'researching', 3, 'Select all good practices for using statistics in a speech.', ['Round complex numbers', 'Explain what the numbers mean', 'Cite the source', 'Use as many as possible'], [0, 1, 2], 'Use statistics sparingly.'),
    q('r14', 'researching', 3, 'A website selling a supplement says research proves it works. Which CRAAP element is most concerning?', ['Purpose', 'Currency', 'Relevance', 'Length'], 0, 'A sales motive is a red flag.'),
    q('r15', 'researching', 3, 'A specific purpose statement should:', ['Focus on one idea and be written as a statement', 'Be a question', 'Cover several unrelated goals', 'Be as vague as possible'], 0, 'One clear idea, declarative.'),
    q('r16', 'researching', 4, 'The "sleeper effect" suggests that a message from a low-credibility source:', ['Can gain influence over time as the source is forgotten', 'Always loses influence over time', 'Never has any influence', 'Is more persuasive immediately'], 0, 'Hovland\'s research on source credibility.'),
    q('o1', 'organizing', 1, 'A speech has a beginning, a middle and an:', ['End', 'Intermission', 'Encore'], 0, 'Introduction, body, conclusion.'),
    q('o2', 'organizing', 1, 'Starting your speech with a surprising fact helps you:', ['Get the audience\'s attention', 'End the speech', 'Skip the middle'], 0, 'That is an attention getter.'),
    q('o3', 'organizing', 2, 'Organizing a speech on the history of nursing from Florence Nightingale to today is:', ['Chronological', 'Spatial', 'Topical', 'Problem-solution'], 0, 'Time order.'),
    q('o4', 'organizing', 2, 'Organizing a speech about the respiratory tract from top to bottom is:', ['Spatial', 'Chronological', 'Causal', 'Topical'], 0, 'By location.'),
    q('o5', 'organizing', 2, 'Main points on the physical, mental and financial benefits of exercise use which pattern?', ['Topical', 'Chronological', 'Spatial', 'Causal'], 0, 'Categories or subtopics.'),
    q('o6', 'organizing', 2, 'A speech describing medication errors and then barcode scanning as the fix uses:', ['Problem-solution', 'Spatial', 'Chronological', 'Topical'], 0, 'Problem, then solution.'),
    q('o7', 'organizing', 2, 'Words like "first," "next" and "finally" are:', ['Signposts', 'Citations', 'Thesis statements', 'Clinchers'], 0, 'Signposts mark your place.'),
    q('o8', 'organizing', 2, 'Which is NOT one of the usual parts of an introduction?', ['A brand-new main point not in the body', 'Attention getter', 'Credibility statement', 'Preview of main points'], 0, 'Main points belong in the body.'),
    q('o9', 'organizing', 3, '"Now that we\'ve seen what causes burnout, let\'s look at how it affects patients" is a:', ['Transition', 'Thesis', 'Clincher', 'Credibility statement'], 0, 'It moves from one point to the next.'),
    q('o10', 'organizing', 3, 'Which outline is written in full sentences and usually turned in?', ['Preparation outline', 'Speaking outline', 'Key-word outline', 'Visual aid'], 0, 'Speaking outlines are brief key words.'),
    q('o11', 'organizing', 3, 'In outline format, if you have a subpoint A, you need at least a:', ['Subpoint B', 'Main point IV', 'Second thesis', 'Reference list only'], 0, 'The rule of division.'),
    q('o12', 'organizing', 3, 'Ending a speech by returning to the story you opened with is a:', ['Bookend clincher', 'Signpost', 'Transition', 'Preview'], 0, 'Referring back to the attention getter.'),
    q('o13', 'organizing', 3, 'Select all parts of a strong conclusion.', ['Signal the end', 'Review the main points', 'Memorable closing', 'Introduce a new main point'], [0, 1, 2], 'Never add new main points in the conclusion.'),
    q('o14', 'organizing', 3, 'Main points should be:', ['Distinct, balanced and parallel in wording', 'Overlapping', 'As many as possible', 'Unrelated to the thesis'], 0, 'Clear, even and consistent.'),
    q('o15', 'organizing', 3, 'A speech explaining the causes of type 2 diabetes and then its effects on the body uses:', ['Causal (cause-effect) pattern', 'Spatial pattern', 'Chronological pattern', 'Monroe\'s sequence'], 0, 'Causes, then effects.'),
    q('o16', 'organizing', 4, 'In classical arrangement, the part of the speech that answers opposing arguments is the:', ['Refutatio', 'Exordium', 'Narratio', 'Peroratio'], 0, 'Exordium opens; peroratio closes; refutatio refutes.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
