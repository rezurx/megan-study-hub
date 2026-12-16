// Unit 10, lesson 3: interviewing and workplace challenges.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'careers',
  title: 'Interviews and workplace challenges',
  summary: 'Interviews are structured conversations you can prepare for. Workplaces also bring challenges like harassment, burnout and work-life balance.',
  objectives: [
    'Identify types of interview questions and answer behavioral questions with the STAR method.',
    'Prepare for an interview from research to follow-up.',
    'Describe workplace communication challenges: harassment, burnout, emotional labor and work-life balance.',
  ],
  sections: [
    {
      id: 'interviews',
      title: 'Interviewing: questions, STAR and preparation',
      levels: [
        `<p>A job interview is a conversation where someone asks you questions to see if you are a good fit. If you practice your answers, you will feel much calmer.</p>`,
        `<p>An <b>interview</b> is a planned conversation with a purpose, usually made of questions and answers. Types of questions:</p>
         <ul><li><b>Open</b>: "Tell me about yourself." (invites a long answer)</li>
         <li><b>Closed</b>: "Do you have a CNA license?" (short answer)</li>
         <li><b>Behavioral</b>: "Tell me about a time you handled a conflict." (asks about past actions)</li>
         <li><b>Hypothetical</b>: "What would you do if a patient refused medication?" (asks about a made-up situation)</li></ul>
         <p>For behavioral questions, use <b>STAR</b>: <b>S</b>ituation, <b>T</b>ask, <b>A</b>ction, <b>R</b>esult.</p>`,
        `<p><b>Question types</b>:</p>
         <table><tr><th>Type</th><th>Purpose</th><th>Example</th></tr>
         <tr><td>Open</td><td>Broad, lets you elaborate</td><td>"Why do you want to work here?"</td></tr>
         <tr><td>Closed</td><td>Specific facts</td><td>"Are you available weekends?"</td></tr>
         <tr><td>Probing (follow-up)</td><td>Digs deeper into an answer</td><td>"What happened next?"</td></tr>
         <tr><td>Behavioral</td><td>Past behavior predicts future behavior</td><td>"Describe a time you made a mistake."</td></tr>
         <tr><td>Hypothetical (situational)</td><td>Tests reasoning</td><td>"What would you do if...?"</td></tr>
         <tr><td>Illegal</td><td>Asks about protected traits</td><td>Age, religion, marital status, pregnancy, national origin</td></tr></table>
         <p><b>STAR</b> answers: <b>Situation</b> (set the scene briefly), <b>Task</b> (your responsibility), <b>Action</b> (what <i>you</i> did, in detail), <b>Result</b> (outcome and what you learned). Most of your time goes to Action.</p>
         <p><b>Preparation</b>: research the organization, review the job posting, prepare stories for common questions, prepare your own questions to ask, plan professional dress, arrive early (or test technology for video interviews), and send a <b>thank-you</b> message within 24 hours.</p>
         <p>If asked an illegal question, you can answer, redirect to the job requirement ("I can meet the schedule this role needs"), or decline politely.</p>`,
        `<p>Structured interviews (same questions, scoring rubric) predict job performance far better than unstructured ones, per Schmidt and Hunter's meta-analytic work; that is why many health systems use behavioral, rubric-scored interviews. Interviewer first impressions form within minutes and bias later questioning (confirmation bias), so a strong opening answer matters.</p>
         <p>Video interviews remove many nonverbal cues; research suggests candidates are rated slightly lower on video than in person, so lighting, framing and eye contact with the camera help close the gap.</p>`,
      ],
      remember: 'STAR: Situation, Task, Action, Result. Spend most of your time on the A.',
      tryIt: 'Write a STAR answer to "Tell me about a time you worked with someone difficult."',
    },
    {
      id: 'challenges',
      title: 'Workplace challenges: harassment, burnout and balance',
      levels: [
        `<p>Work can be stressful. Sometimes people are treated unfairly or get too tired. Good workplaces help people speak up and take care of themselves.</p>`,
        `<ul><li><b>Sexual harassment</b> is unwelcome sexual behavior at work. It is illegal. It can be <b>quid pro quo</b> ("do this or lose your job") or a <b>hostile work environment</b> (repeated behavior that makes work intimidating).</li>
         <li><b>Burnout</b> is long-term exhaustion from job stress. It is common in health care.</li>
         <li><b>Work-life balance</b> means keeping enough time and energy for life outside work.</li>
         <li><b>Bullying</b> at work includes repeated insults, exclusion or sabotage.</li></ul>`,
        `<ul><li><b>Sexual harassment</b> (U.S. law, Title VII): <b>quid pro quo</b> (job benefits traded for sexual favors) and <b>hostile work environment</b> (severe or pervasive unwelcome conduct). Responses: tell the person to stop if safe, document dates and details, report through official channels, and seek support.</li>
         <li><b>Workplace bullying and incivility</b>: repeated mistreatment. In nursing, "nurses eating their young" describes bullying of new nurses; clear policies and assertive communication help.</li>
         <li><b>Burnout</b> (Maslach): <b>emotional exhaustion</b>, <b>depersonalization</b> (cynicism toward clients or patients), and <b>reduced personal accomplishment</b>. Emotional labor (Unit 2) contributes.</li>
         <li><b>Work-life balance</b>: technology blurs boundaries (after-hours texts and emails). Setting expectations about availability is a communication skill.</li>
         <li><b>Diversity and inclusion</b>: inclusive workplaces invite all voices, which links back to psychological safety in Unit 8.</li></ul>`,
        `<p>Maslach Burnout Inventory research shows nurses and physicians report high rates of emotional exhaustion; supportive supervisor communication and peer debriefing are protective. The Job Demands-Resources model frames burnout as demands outpacing resources such as autonomy and social support.</p>
         <p>Bystander intervention research in harassment training emphasizes the "5 Ds" (direct, distract, delegate, delay, document), shifting focus from individual targets to workplace culture.</p>`,
      ],
      remember: 'Burnout\'s three Ds: Drained (exhaustion), Detached (depersonalization), Doubting (reduced accomplishment).',
    },
  ],
  flashcards: [
    card('Open vs closed question', 'Open: invites elaboration. Closed: asks for a short, specific answer.'),
    card('Behavioral question', 'Asks about past actions ("Tell me about a time..."), since past behavior predicts future behavior.'),
    card('Hypothetical question', 'Asks how you would handle an imagined situation.'),
    card('STAR method', 'Situation, Task, Action, Result: a structure for behavioral answers.'),
    card('Illegal interview topics', 'Age, religion, marital status, pregnancy, national origin, disability unrelated to the job.'),
    card('Quid pro quo harassment', 'Job benefits or threats tied to sexual favors.'),
    card('Hostile work environment', 'Severe or pervasive unwelcome conduct that makes work intimidating.'),
    card('Burnout (Maslach)', 'Emotional exhaustion, depersonalization, reduced personal accomplishment.'),
    card('Thank-you note', 'Send within 24 hours of an interview to show interest and professionalism.'),
  ],
};

export const glossary = [
  term('STAR method', 'Situation, Task, Action, Result structure for answering behavioral questions.', 'careers'),
  term('Behavioral interview question', 'A question about how you acted in a past situation.', 'careers'),
  term('Burnout', 'Exhaustion, cynicism and reduced accomplishment from long-term job stress.', 'careers'),
  term('Hostile work environment', 'Pervasive unwelcome conduct that makes a workplace intimidating.', 'careers'),
];

export const questions = [
  q('cr1', 'careers', 1, 'What helps you feel calm before a job interview?', ['Practicing your answers', 'Not thinking about it', 'Arriving late'], 0, 'Practice builds confidence.'),
  q('cr2', 'careers', 2, '"Tell me about a time you handled a stressful situation" is a(n):', ['Behavioral question', 'Closed question', 'Illegal question', 'Hypothetical question'], 0, 'It asks about past behavior.'),
  q('cr3', 'careers', 2, '"Do you have a current CPR card?" is a(n):', ['Closed question', 'Open question', 'Behavioral question', 'Probing question'], 0, 'It calls for a short yes or no.'),
  q('cr4', 'careers', 2, 'In the STAR method, the "A" stands for:', ['Action', 'Answer', 'Attitude', 'Audience'], 0, 'Situation, Task, Action, Result.'),
  q('cr5', 'careers', 2, '"What would you do if a coworker was rude to a patient?" is a:', ['Hypothetical question', 'Closed question', 'Illegal question', 'Behavioral question'], 0, 'It poses an imagined situation.'),
  q('cr6', 'careers', 2, 'Long-term job stress that leaves you exhausted and cynical is:', ['Burnout', 'Social loafing', 'Culture shock', 'Groupthink'], 0, 'Burnout includes exhaustion and depersonalization.'),
  q('cr7', 'careers', 3, 'An interviewer asks, "Are you planning to have kids soon?" What is true?', ['It is an illegal question you may redirect or decline', 'You must answer fully', 'It is a behavioral question', 'It is a probing question'], 0, 'Family plans are a protected topic.'),
  q('cr8', 'careers', 3, 'In a STAR answer, which part should take the most time?', ['Action', 'Situation', 'Task', 'Result'], 0, 'Interviewers want to know what you did.'),
  q('cr9', 'careers', 3, 'A supervisor hints that your schedule will improve if you go on a date with them. This is:', ['Quid pro quo harassment', 'A hostile work environment only', 'Assertive communication', 'Legal mentoring'], 0, 'Trading job benefits for sexual favors is quid pro quo.'),
  q('cr10', 'careers', 3, 'Select all the parts of burnout in Maslach\'s model.', ['Emotional exhaustion', 'Depersonalization', 'Reduced personal accomplishment', 'Increased motivation'], [0, 1, 2], 'Burnout lowers motivation.'),
  q('cr11', 'careers', 3, 'When should you send a thank-you message after an interview?', ['Within 24 hours', 'After one month', 'Only if you get the job', 'Never'], 0, 'Prompt thanks shows professionalism.'),
  q('cr12', 'careers', 3, 'A nurse begins treating patients as cases instead of people because of stress. This is:', ['Depersonalization', 'Emotional contagion', 'Convergence', 'Equity'], 0, 'Depersonalization is a burnout sign.'),
  q('cr13', 'careers', 3, 'Which is the best response if you face harassment at work?', ['Document details and report through official channels', 'Ignore it and hope it stops', 'Post about it anonymously online only', 'Quit immediately without telling anyone'], 0, 'Documentation and reporting create a record and get support.'),
  q('cr14', 'careers', 4, 'Research comparing interview formats finds that the best predictor of job performance is:', ['Structured interviews with consistent questions and scoring', 'Unstructured casual chats', 'Handshake strength', 'Interview length'], 0, 'Structured interviews have much higher validity.'),
];
