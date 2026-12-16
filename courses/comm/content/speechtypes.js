// Unit 14: Public Expression: Speech Types and Contexts (Bowman ch. 14).
// Informative, persuasive and special occasion speeches; ethos, pathos, logos; reasoning and fallacies.
import { q, card, term } from './kit.js';
import * as more from './more/speechtypes.js';

const informing = {
  id: 'informing',
  title: 'Informative and special occasion speeches',
  summary: 'Informative speeches teach; special occasion speeches celebrate, honor or mark a moment.',
  objectives: [
    'Identify types of informative speeches and strategies for clarity and interest.',
    'Avoid persuading when the goal is to inform.',
    'Describe common special occasion speeches.',
  ],
  sections: [
    {
      id: 'informative',
      title: 'Informative speaking',
      levels: [
        `<p>An informative speech teaches people something new, like how bees make honey. You are not trying to change their minds, just help them learn.</p>`,
        `<p>An <b>informative speech</b> shares knowledge to increase the audience's understanding. Types of topics:</p>
         <ul><li><b>Objects</b> (things, places, people): the human heart, Nashville.</li>
         <li><b>Processes</b> (how something works or is done): how vaccines train the immune system.</li>
         <li><b>Events</b>: the 1918 flu pandemic.</li>
         <li><b>Concepts</b> (ideas, theories): emotional intelligence.</li></ul>
         <p>Good informative speeches are clear, accurate, organized and interesting.</p>`,
        `<p>The goal of an <b>informative speech</b> is to increase understanding, not to change attitudes or actions. Common types: speeches about <b>objects</b>, <b>processes</b>, <b>events</b> and <b>concepts</b>. (Some textbooks add <b>descriptions</b>, <b>demonstrations</b>, <b>definitions</b> and <b>explanations</b>.)</p>
         <p>Strategies:</p>
         <ul><li><b>Know your audience's starting point</b>: don't over- or under-explain.</li>
         <li><b>Avoid information overload</b>: two to four main points; define jargon.</li>
         <li><b>Connect new to known</b> with analogies ("Your kidneys work like a coffee filter...").</li>
         <li><b>Be concrete</b>: specific examples, stories and statistics in context.</li>
         <li><b>Make it relevant</b> and <b>personal</b>: show why it matters to them.</li>
         <li><b>Use presentation aids</b> for processes and data.</li>
         <li><b>Repeat key ideas</b> (preview, transitions, review).</li>
         <li><b>Stay objective</b>: present information without arguing for a position. A "speech about the benefits of keto" that urges people to try it has crossed into persuasion.</li></ul>`,
        `<p>Rowan's typology of explanatory discourse distinguishes <b>elucidating</b> explanations (clarifying the meaning of a concept with examples and nonexamples), <b>quasi-scientific</b> explanations (models and analogies for complex structures) and <b>transformative</b> explanations (addressing a common misconception directly, then showing why the scientific view is better). Research shows transformative explanations are especially effective in health education, where audiences hold intuitive but wrong theories (for example, that antibiotics cure colds).</p>`,
      ],
      remember: 'Inform types: Objects, Processes, Events, Concepts. "Our Puppy Eats Carrots."',
    },
    {
      id: 'special',
      title: 'Special occasion speeches',
      levels: [
        `<p>Some speeches are for special times, like a birthday toast, thanking someone for an award, or saying nice things about someone who has died. They are usually short and come from the heart.</p>`,
        `<p><b>Special occasion speeches</b> mark events and celebrate people. Common types:</p>
         <ul><li><b>Speech of introduction</b>: introducing a speaker.</li>
         <li><b>Speech of presentation</b>: giving an award.</li>
         <li><b>Acceptance speech</b>: receiving an award.</li>
         <li><b>Toast</b>: celebrating at weddings and parties.</li>
         <li><b>Eulogy</b>: honoring someone who has died.</li>
         <li><b>Commencement</b> speech: at graduation.</li></ul>`,
        `<p><b>Special occasion</b> (ceremonial or <b>epideictic</b>) speeches praise, blame, celebrate or commemorate. They rely on style, emotion and shared values more than evidence.</p>
         <table><tr><th>Type</th><th>Purpose</th><th>Tips</th></tr>
         <tr><td><b>Introduction</b></td><td>Prepare the audience for a speaker</td><td>Brief; build the speaker's credibility; pronounce the name correctly</td></tr>
         <tr><td><b>Presentation</b></td><td>Give an award or honor</td><td>Explain the award and why the recipient earned it</td></tr>
         <tr><td><b>Acceptance</b></td><td>Receive an honor</td><td>Thank specific people; be humble and brief</td></tr>
         <tr><td><b>Toast</b></td><td>Celebrate a person or event</td><td>Short, warm, appropriate humor; end by raising a glass</td></tr>
         <tr><td><b>Eulogy</b></td><td>Honor someone who died</td><td>Personal stories, celebrate their life, offer comfort</td></tr>
         <tr><td><b>Commencement</b></td><td>Inspire graduates</td><td>Reflect on the past, look to the future</td></tr>
         <tr><td><b>After-dinner</b></td><td>Entertain with a point</td><td>Humor with a light underlying message</td></tr></table>
         <p>Keep them <b>audience- and occasion-centered</b>: it is about the honoree or event, not the speaker.</p>`,
        `<p>Aristotle divided rhetoric into three genres by time and purpose: <b>forensic</b> (judicial, about the past: guilt or innocence), <b>deliberative</b> (political, about the future: what to do) and <b>epideictic</b> (ceremonial, about the present: praise or blame). Scholars like Perelman argued epideictic speech is not mere decoration but reinforces the shared values that make deliberation possible, which is why eulogies and commencement addresses often carry implicit civic arguments.</p>`,
      ],
      remember: 'Special occasion speeches are about THEM, not you.',
      tryIt: 'Write a 30-second speech introducing a classmate. Include their name, one credential and one fun fact.',
    },
  ],
  flashcards: [
    card('Informative speech', 'A speech that increases audience understanding without trying to change attitudes or actions.'),
    card('Types of informative speeches', 'Objects, processes, events, concepts.'),
    card('Information overload', 'Giving more information than the audience can absorb; limit main points and define terms.'),
    card('Speech of introduction', 'A brief speech that prepares the audience for another speaker.'),
    card('Acceptance speech', 'Receiving an honor: thank specific people, be humble and brief.'),
    card('Eulogy', 'A speech honoring someone who has died.'),
    card('Toast', 'A short, warm speech celebrating a person or event.'),
    card('Epideictic speech', 'Ceremonial speech of praise or blame (Aristotle\'s third genre).'),
  ],
};

const persuading = {
  id: 'persuading',
  title: 'Persuasive speaking, reasoning and fallacies',
  summary: 'Persuade with credibility, emotion and logic, organize with proven patterns, and avoid faulty reasoning.',
  objectives: [
    'Distinguish questions of fact, value and policy.',
    'Use ethos, pathos and logos, and Monroe\'s motivated sequence.',
    'Identify types of reasoning and common fallacies.',
  ],
  sections: [
    {
      id: 'appeals',
      title: 'Persuasion: claims, appeals and patterns',
      levels: [
        `<p>A persuasive speech tries to change what people think or do, like convincing your family to get a dog. You can use good reasons, make them feel something, and show you know what you are talking about.</p>`,
        `<p>A <b>persuasive speech</b> tries to change or strengthen the audience's beliefs, attitudes or actions.</p>
         <p>Aristotle's three <b>appeals</b>:</p>
         <ul><li><b>Ethos</b>: the speaker's credibility (expertise, trustworthiness).</li>
         <li><b>Pathos</b>: emotional appeals (stories, vivid images).</li>
         <li><b>Logos</b>: logical appeals (evidence, reasoning).</li></ul>
         <p>Persuasive speeches argue one of three kinds of questions: <b>fact</b> (is it true?), <b>value</b> (is it good or bad?), or <b>policy</b> (what should we do?).</p>`,
        `<p><b>Persuasion</b> is the process of influencing attitudes, beliefs, values or behaviors. Persuasive claims address:</p>
         <ul><li><b>Questions of fact</b>: whether something is true or false ("Sleep deprivation increases medication errors").</li>
         <li><b>Questions of value</b>: whether something is good, bad, right or wrong ("Mandatory overtime for nurses is unethical").</li>
         <li><b>Questions of policy</b>: what action should be taken ("Tennessee should limit nurse shifts to 12 hours"). Policy speeches seek <b>passive agreement</b> or <b>immediate action</b> and must show <b>need</b>, <b>plan</b> and <b>practicality</b>.</li></ul>
         <p><b>Aristotle's appeals</b>: <b>ethos</b> (credibility: competence, character, goodwill; built through initial, derived and terminal credibility), <b>pathos</b> (emotion, used ethically and supported by evidence) and <b>logos</b> (evidence and reasoning).</p>
         <p><b>Monroe's motivated sequence</b>, a five-step pattern for policy speeches:</p>
         <ol><li><b>Attention</b>: grab interest.</li>
         <li><b>Need</b>: show a problem that affects the audience.</li>
         <li><b>Satisfaction</b>: present your solution.</li>
         <li><b>Visualization</b>: help them picture the results (positive or negative).</li>
         <li><b>Action</b>: tell them exactly what to do.</li></ol>
         <p>Other patterns: <b>problem-solution</b>, <b>problem-cause-solution</b> and <b>comparative advantages</b>. Know your audience's position: with an opposed audience, set modest goals and build common ground first.</p>`,
        `<p>The <b>elaboration likelihood model</b> (Petty and Cacioppo) describes two routes: the <b>central route</b> (careful evaluation of argument quality when audiences are motivated and able) produces lasting change; the <b>peripheral route</b> (cues like attractiveness, number of arguments or credibility) produces weaker, temporary change. <b>Social judgment theory</b> (Sherif) holds that each listener has latitudes of acceptance, noncommitment and rejection; messages in the latitude of rejection can produce a <b>boomerang effect</b>, which is why incremental goals work better with hostile audiences. <b>Inoculation theory</b> (McGuire) suggests presenting and refuting counterarguments builds resistance to opposing persuasion.</p>`,
      ],
      remember: 'Monroe: Attention, Need, Satisfaction, Visualization, Action. "All Nurses Sometimes Visit Africa."',
    },
    {
      id: 'reasoning',
      title: 'Reasoning and fallacies',
      levels: [
        `<p>Good reasons make sense. Bad reasons sound convincing but are not fair, like "Everybody is doing it, so you should too!" That is a trick, not a reason.</p>`,
        `<p><b>Reasoning</b> means drawing conclusions from evidence.</p>
         <ul><li><b>Inductive</b>: from specific examples to a general conclusion.</li>
         <li><b>Deductive</b>: from a general rule to a specific conclusion.</li></ul>
         <p><b>Fallacies</b> are errors in reasoning:</p>
         <ul><li><b>Ad hominem</b>: attacking the person instead of the argument.</li>
         <li><b>Bandwagon</b>: "Everyone's doing it."</li>
         <li><b>Slippery slope</b>: one step will lead to disaster.</li>
         <li><b>Hasty generalization</b>: a conclusion from too few examples.</li>
         <li><b>Either-or</b>: pretending there are only two choices.</li></ul>`,
        `<p>Types of reasoning:</p>
         <ul><li><b>Inductive</b> (specific instances to a general conclusion): "Three hospitals that added hourly rounding cut falls, so hourly rounding reduces falls."</li>
         <li><b>Deductive</b> (general premise to specific conclusion, often a <b>syllogism</b>): "All patients on warfarin need INR monitoring. Mr. Lee takes warfarin. So Mr. Lee needs INR monitoring."</li>
         <li><b>Causal</b>: one thing causes another (watch out: correlation is not causation).</li>
         <li><b>Analogical</b>: what worked in one case will work in a similar one.</li></ul>
         <p><b>Common fallacies</b>:</p>
         <table><tr><th>Fallacy</th><th>Error</th><th>Example</th></tr>
         <tr><td><b>Ad hominem</b></td><td>Attacks the person, not the argument</td><td>"Don't listen to her plan, she's just a student."</td></tr>
         <tr><td><b>Bandwagon</b></td><td>Popularity as proof</td><td>"Millions use this cleanse, so it works."</td></tr>
         <tr><td><b>Slippery slope</b></td><td>One step inevitably leads to disaster</td><td>"If we allow phones on breaks, soon no one will work."</td></tr>
         <tr><td><b>Hasty generalization</b></td><td>Too few cases</td><td>"My two patients hated it, so everyone will."</td></tr>
         <tr><td><b>False dilemma</b> (either-or)</td><td>Only two options offered</td><td>"Either we cut staff or close the unit."</td></tr>
         <tr><td><b>False cause</b> (post hoc)</td><td>Assumes that because B followed A, A caused B</td><td>"I wore my lucky socks and passed, so the socks work."</td></tr>
         <tr><td><b>Red herring</b></td><td>Distracts with an irrelevant issue</td><td>Changing the subject when challenged</td></tr>
         <tr><td><b>Straw man</b></td><td>Misrepresents an argument to attack it easily</td><td>"They want safe staffing ratios, so they want hospitals to go broke."</td></tr>
         <tr><td><b>Appeal to tradition</b></td><td>"We've always done it this way."</td><td>Resisting evidence-based change</td></tr>
         <tr><td><b>Appeal to false authority</b></td><td>Expert in the wrong field</td><td>A celebrity endorsing a medication</td></tr></table>`,
        `<p>The <b>Toulmin model</b> breaks arguments into <b>claim</b>, <b>data</b> (grounds), <b>warrant</b> (the reasoning link), <b>backing</b> (support for the warrant), <b>qualifier</b> ("probably") and <b>rebuttal</b> (exceptions). Many fallacies are failures of the warrant. Informal logic scholars (Walton) note that some "fallacies" are reasonable in context: an appeal to expert opinion is legitimate when the expert is relevant and in consensus with peers; slippery slope arguments are sound when each causal step is supported.</p>`,
      ],
      remember: 'Spot the trick: attack the person (ad hominem), follow the crowd (bandwagon), slide to doom (slippery slope).',
      tryIt: 'Find one ad and name the appeal it uses most (ethos, pathos or logos) and any fallacy you spot.',
    },
  ],
  flashcards: [
    card('Questions of fact, value, policy', 'Fact: is it true? Value: is it good or bad? Policy: what should be done?'),
    card('Ethos', 'Appeal based on the speaker\'s credibility: competence, character, goodwill.'),
    card('Pathos', 'Appeal to the audience\'s emotions.'),
    card('Logos', 'Appeal to logic: evidence and reasoning.'),
    card('Monroe\'s motivated sequence', 'Attention, need, satisfaction, visualization, action.'),
    card('Inductive vs deductive reasoning', 'Inductive: specific examples to general conclusion. Deductive: general premise to specific conclusion.'),
    card('Ad hominem', 'Fallacy of attacking the person instead of the argument.'),
    card('Slippery slope', 'Fallacy claiming one step will inevitably lead to a chain of bad outcomes.'),
    card('Straw man', 'Fallacy of misrepresenting an argument to make it easier to attack.'),
    card('False dilemma', 'Fallacy of presenting only two options when more exist.'),
  ],
};

const unit = {
  id: 'speechtypes',
  title: 'Speech Types and Contexts',
  intro: 'How to inform clearly, mark special occasions well, persuade ethically with ethos, pathos and logos, and reason soundly without fallacies.',
  lessons: [informing, persuading],
  glossary: [
    term('Informative speech', 'A speech to increase understanding.', 'informing'),
    term('Epideictic', 'Ceremonial speech of praise or blame.', 'informing', 'ep-ih-DIKE-tik'),
    term('Eulogy', 'A speech honoring someone who has died.', 'informing', 'YOO-luh-jee'),
    term('Information overload', 'More information than an audience can process.', 'informing'),
    term('Ethos', 'Speaker credibility.', 'persuading', 'EE-thos'),
    term('Pathos', 'Emotional appeal.', 'persuading', 'PAY-thos'),
    term('Logos', 'Logical appeal.', 'persuading', 'LOH-gos'),
    term('Motivated sequence', 'Monroe\'s five-step persuasive pattern.', 'persuading'),
    term('Syllogism', 'A deductive argument with a major premise, minor premise and conclusion.', 'persuading', 'SIL-uh-jiz-um'),
    term('Ad hominem', 'Attacking the person instead of the argument.', 'persuading', 'ad HOM-ih-nem'),
    term('Fallacy', 'An error in reasoning.', 'persuading', 'FAL-uh-see'),
    term('Post hoc', 'Assuming that because one event followed another, it was caused by it.', 'persuading', 'post HOK'),
  ],
  questions: [
    q('i1', 'informing', 1, 'A speech that teaches people how bees make honey is:', ['Informative', 'Persuasive', 'A eulogy'], 0, 'It teaches without trying to change minds.'),
    q('i2', 'informing', 1, 'A short, warm speech at a wedding is a:', ['Toast', 'Persuasive speech', 'Lecture'], 0, 'Toasts celebrate people.'),
    q('i3', 'informing', 2, 'A speech explaining how vaccines train the immune system is about a:', ['Process', 'Object', 'Event', 'Value'], 0, 'How something works is a process.'),
    q('i4', 'informing', 2, 'A speech about the 1918 flu pandemic is about an:', ['Event', 'Object', 'Concept', 'Policy'], 0, 'Something that happened is an event.'),
    q('i5', 'informing', 2, 'A speech explaining emotional intelligence is about a:', ['Concept', 'Process', 'Object', 'Event'], 0, 'Ideas and theories are concepts.'),
    q('i6', 'informing', 2, 'A speech honoring someone who has died is a:', ['Eulogy', 'Toast', 'Acceptance speech', 'Commencement speech'], 0, 'Eulogies celebrate a life.'),
    q('i7', 'informing', 2, 'When accepting an award, you should:', ['Thank specific people and be brief', 'Talk mostly about yourself for 20 minutes', 'Criticize the other nominees', 'Read a long list of statistics'], 0, 'Humility and gratitude.'),
    q('i8', 'informing', 2, 'Which strategy helps avoid information overload?', ['Limit to two to four main points and define jargon', 'Include every fact you found', 'Speak faster', 'Skip transitions'], 0, 'Less is more for understanding.'),
    q('i9', 'informing', 3, '"Your kidneys work like a coffee filter" helps an informative speech by:', ['Connecting the new idea to something familiar', 'Persuading the audience', 'Adding a fallacy', 'Creating information overload'], 0, 'Analogies link new to known.'),
    q('i10', 'informing', 3, 'An "informative" speech on a diet that ends with "So you should all start it tomorrow" has become:', ['Persuasive', 'Ceremonial', 'Impromptu', 'Epideictic'], 0, 'Calls to action signal persuasion.'),
    q('i11', 'informing', 3, 'Which is the main job of a speech of introduction?', ['Build the speaker\'s credibility and prepare the audience', 'Give the speaker\'s whole speech for them', 'Tell long personal stories about yourself', 'Persuade the audience to leave'], 0, 'Keep it brief and focused on the speaker.'),
    q('i12', 'informing', 3, 'Aristotle\'s ceremonial genre of speech, focused on praise or blame, is:', ['Epideictic', 'Forensic', 'Deliberative', 'Impromptu'], 0, 'Special occasion speeches are epideictic.'),
    q('i13', 'informing', 3, 'Select all special occasion speeches.', ['Eulogy', 'Toast', 'Acceptance speech', 'Policy speech'], [0, 1, 2], 'A policy speech is persuasive.'),
    q('i14', 'informing', 3, 'Why should an informative speaker stay objective?', ['The goal is understanding, not advocating a position', 'Objectivity is boring', 'Opinions are not allowed in any speech', 'It makes the speech shorter'], 0, 'Advocacy turns it into persuasion.'),
    q('i15', 'informing', 3, 'A speech explaining how the heart pumps blood would best use which presentation aid?', ['A labeled diagram or model of the heart', 'A slide full of paragraphs', 'No aid at all', 'A photo of the speaker'], 0, 'Visual aids clarify processes and structures.'),
    q('i16', 'informing', 4, 'Rowan\'s "transformative explanation" is designed to:', ['Overcome a common misconception directly', 'Entertain an audience', 'Define a simple word', 'Introduce a speaker'], 0, 'State the misconception, show why it fails, explain the better view.'),
    q('p1', 'persuading', 1, 'A speech trying to convince your family to get a dog is:', ['Persuasive', 'Informative', 'A eulogy'], 0, 'It tries to change what they think or do.'),
    q('p2', 'persuading', 1, '"Everybody is doing it, so you should too" is:', ['A trick, not a good reason', 'A strong argument', 'A fact'], 0, 'That is the bandwagon fallacy.'),
    q('p3', 'persuading', 2, 'An appeal based on the speaker\'s credibility is:', ['Ethos', 'Pathos', 'Logos', 'Kairos'], 0, 'Ethos is credibility.'),
    q('p4', 'persuading', 2, 'Telling a moving story about a patient to stir the audience\'s feelings is:', ['Pathos', 'Ethos', 'Logos', 'A fallacy always'], 0, 'Pathos is emotional appeal.'),
    q('p5', 'persuading', 2, 'Citing statistics and research studies is:', ['Logos', 'Pathos', 'Ethos', 'Bandwagon'], 0, 'Logos is logic and evidence.'),
    q('p6', 'persuading', 2, '"Tennessee should require recess in all elementary schools" is a question of:', ['Policy', 'Fact', 'Value', 'Definition'], 0, '"Should" plus action = policy.'),
    q('p7', 'persuading', 2, '"Attacking the person instead of the argument" is:', ['Ad hominem', 'Straw man', 'Red herring', 'Slippery slope'], 0, 'Ad hominem = to the person.'),
    q('p8', 'persuading', 2, 'Reasoning from specific examples to a general conclusion is:', ['Inductive', 'Deductive', 'Causal', 'Fallacious always'], 0, 'Inductive goes specific to general.'),
    q('p9', 'persuading', 3, 'What is the correct order of Monroe\'s motivated sequence?', ['Attention, need, satisfaction, visualization, action', 'Need, attention, action, satisfaction, visualization', 'Attention, satisfaction, need, action, visualization', 'Visualization, need, attention, satisfaction, action'], 0, 'All Nurses Sometimes Visit Africa.'),
    q('p10', 'persuading', 3, 'In the motivated sequence, "Picture your family safe because you installed smoke detectors" is the:', ['Visualization step', 'Need step', 'Attention step', 'Satisfaction step'], 0, 'Help them picture the results.'),
    q('p11', 'persuading', 3, '"Mandatory overtime for nurses is unethical" is a question of:', ['Value', 'Fact', 'Policy', 'Process'], 0, 'Judging right or wrong is a value claim.'),
    q('p12', 'persuading', 3, '"If we let students retake one quiz, soon they\'ll demand to retake every exam and grades will mean nothing." This is:', ['Slippery slope', 'Ad hominem', 'Hasty generalization', 'Bandwagon'], 0, 'One step to inevitable disaster.'),
    q('p13', 'persuading', 3, '"I got sick after the flu shot, so the shot gave me the flu" commits which fallacy?', ['False cause (post hoc)', 'Straw man', 'Bandwagon', 'Appeal to tradition'], 0, 'Following is not the same as causing.'),
    q('p14', 'persuading', 3, '"Either we cut staff or close the unit" when other options exist is a:', ['False dilemma', 'Red herring', 'Syllogism', 'Valid deduction'], 0, 'Only two options offered.'),
    q('p15', 'persuading', 3, 'Select all parts of Aristotle\'s three appeals.', ['Ethos', 'Pathos', 'Logos', 'Mythos'], [0, 1, 2], 'Mythos is not one of the three.'),
    q('p16', 'persuading', 4, 'In the elaboration likelihood model, lasting attitude change is most likely through the:', ['Central route, when the audience is motivated and able to think carefully', 'Peripheral route, using attractive speakers', 'Bandwagon route', 'Visualization step only'], 0, 'Careful processing produces durable change.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
