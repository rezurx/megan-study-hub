// Unit 2: Examining Our Social World, sociological research (Benokraitis SOC 7e ch. 2; OpenStax 3e ch. 2).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/research.js';

const science = {
  id: 'science',
  title: 'Sociology as a science',
  summary: 'Sociologists follow the scientific method: ask a question, form a hypothesis, measure variables, and test it.',
  objectives: [
    'List the steps of the scientific method as sociologists use it.',
    'Distinguish independent, dependent and control variables.',
    'Explain correlation, causation and spurious correlation.',
    'Define operational definition, reliability and validity.',
    'Compare quantitative and qualitative research and deductive vs. inductive reasoning.',
  ],
  sections: [
    {
      id: 'scientific-method',
      title: 'The research process',
      levels: [
        `<p>Scientists don't just guess. They ask a question, make a smart guess, then check it by collecting facts. Sociologists do the same with people.</p>
         <p>Say you wonder: "Do kids who eat breakfast do better in school?" You'd guess yes, then you'd check lots of kids to see if it's true.</p>`,
        `<p>Sociologists use the <b>scientific method</b>:</p>
         <ol><li>Choose a topic and ask a research question.</li>
         <li>Review what other researchers already found (the <b>literature review</b>).</li>
         <li>Form a <b>hypothesis</b>: a testable statement about how two or more things are related.</li>
         <li>Choose a research method and collect <b>data</b>.</li>
         <li>Analyze the data and draw conclusions.</li>
         <li>Share the results so others can check them.</li></ol>
         <p><b>Quantitative</b> research uses numbers (surveys, statistics). <b>Qualitative</b> research uses words, observations and meanings (interviews, field notes).</p>`,
        `<p>The research cycle: <b>select a topic → review the literature → form a hypothesis or research question → choose a design → collect data → analyze → report and share</b>. Findings feed back into new questions.</p>
         <ul><li><b>Deductive reasoning</b>: start with a theory, derive a hypothesis, test it with data (typical of quantitative research).</li>
         <li><b>Inductive reasoning</b>: start with observations, look for patterns, build a theory (typical of qualitative field research, including <b>grounded theory</b>).</li>
         <li><b>Quantitative research</b>: numerical data, statistical analysis, large samples, goal of generalizing.</li>
         <li><b>Qualitative research</b>: words, images, observation; smaller groups; goal of in-depth understanding of meaning.</li></ul>
         <p><b>Sampling</b>: a <b>population</b> is the whole group you want to know about; a <b>sample</b> is the part you actually study. In a <b>random sample</b> every member of the population has an equal chance of being chosen, which lets results be <b>generalized</b>. A <b>convenience sample</b> (whoever is handy) cannot be generalized.</p>`,
        `<p>Philosopher Karl Popper argued that a scientific hypothesis must be <b>falsifiable</b>: there must be some possible evidence that could prove it wrong. Thomas Kuhn showed that science moves through <b>paradigms</b> that shape which questions get asked. Sociology is sometimes called "multi-paradigmatic" because functionalist, conflict and interactionist paradigms coexist.</p>
         <p>Modern sociology increasingly uses <b>mixed methods</b> and "big data" (social media traces, administrative records), which raise new questions about sampling bias (who is online?) and consent.</p>`,
      ],
      remember: 'Deductive goes DOWN from theory to data. Inductive goes UP from data to theory.',
    },
    {
      id: 'variables',
      title: 'Variables, correlation and causation',
      levels: [
        `<p>When ice cream sales go up, so do sunburns. Does ice cream cause sunburn? No! Hot sunny weather causes both. Just because two things happen together doesn't mean one causes the other.</p>`,
        `<p>A <b>variable</b> is anything that can change or vary, like income, age or grades.</p>
         <ul><li>The <b>independent variable</b> is the cause (what you think makes a difference).</li>
         <li>The <b>dependent variable</b> is the effect (what changes in response).</li></ul>
         <p>Example: "More hours of study lead to higher grades." Hours of study = independent; grades = dependent.</p>
         <p>A <b>correlation</b> means two variables change together. <b>Correlation is not causation</b>: two things can move together without one causing the other.</p>`,
        `<ul><li><b>Independent variable (IV)</b>: the presumed cause. <b>Dependent variable (DV)</b>: the presumed effect, which "depends" on the IV.</li>
         <li><b>Control variable</b>: a factor held constant to test whether it explains the relationship.</li>
         <li><b>Operational definition</b>: exactly how a concept will be measured (for example, "social class" measured as household income plus years of education).</li>
         <li><b>Positive correlation</b>: both variables move the same direction. <b>Negative (inverse) correlation</b>: one goes up as the other goes down.</li>
         <li><b>Spurious correlation</b>: an apparent relationship that is actually caused by a third variable (ice cream and drowning both rise with summer heat).</li></ul>
         <p>To show <b>causation</b> you need: (1) correlation, (2) the cause comes before the effect (time order), and (3) no third variable explains it away (non-spuriousness).</p>
         <p><b>Reliability</b>: the measure gives consistent results each time. <b>Validity</b>: the measure actually measures what it claims to. A bathroom scale that always reads 5 pounds light is reliable but not valid.</p>`,
        `<p>Even with controls, observational studies can suffer from <b>omitted variable bias</b> and <b>reverse causation</b>. Sociologists use longitudinal panel data, natural experiments (a policy that applies in one state but not its neighbor), regression discontinuity and instrumental variables to get closer to causal claims. The "replication crisis" in social psychology pushed many fields toward preregistering hypotheses and sharing data.</p>`,
      ],
      remember: 'IV = I change it (cause). DV = it Depends (effect). Reliable = Repeatable; Valid = on the Very target.',
    },
  ],
  flashcards: [
    { front: 'Hypothesis', back: 'A testable statement about the relationship between two or more variables.' },
    { front: 'Independent vs. dependent variable', back: 'Independent: the presumed cause. Dependent: the presumed effect.' },
    { front: 'Correlation', back: 'A relationship in which two variables change together; does not prove causation.' },
    { front: 'Spurious correlation', back: 'An apparent link between two variables that is really caused by a third variable.' },
    { front: 'Operational definition', back: 'A precise description of how a concept will be measured.' },
    { front: 'Reliability vs. validity', back: 'Reliability: consistent results. Validity: actually measures what it is supposed to.' },
    { front: 'Quantitative vs. qualitative research', back: 'Quantitative: numbers and statistics. Qualitative: words, observation and meaning.' },
    { front: 'Random sample', back: 'Every member of the population has an equal chance of being selected; allows generalization.' },
    { front: 'Deductive vs. inductive reasoning', back: 'Deductive: theory to hypothesis to data. Inductive: observations to patterns to theory.' },
  ],
};

const methods = {
  id: 'methods',
  title: 'Research methods',
  summary: 'Surveys, field research, experiments and secondary analysis each have strengths and weaknesses.',
  objectives: [
    'Describe surveys (questionnaires and interviews) and their strengths and weaknesses.',
    'Describe field research, including participant observation and ethnography.',
    'Explain experiments, including experimental and control groups and the Hawthorne effect.',
    'Describe secondary analysis and content analysis, and evaluation research.',
    'Choose an appropriate method for a research question.',
  ],
  sections: [
    {
      id: 'surveys-field',
      title: 'Surveys and field research',
      levels: [
        `<p>Want to know what lots of people think? You can ask them questions, on paper or face to face. That's a <b>survey</b>.</p>
         <p>Want to really understand how a group lives? You can go spend time with them and watch. That's <b>field research</b>.</p>`,
        `<p>A <b>survey</b> asks people questions. It can be a <b>questionnaire</b> people fill out themselves, or an <b>interview</b> where a researcher asks the questions. Surveys can reach many people quickly and cheaply, but people may not answer honestly.</p>
         <p><b>Field research</b> studies people in their natural setting. In <b>participant observation</b> the researcher joins the group (for example, working in a fast-food restaurant to study workers). <b>Ethnography</b> is a detailed description of a group's way of life. Field research gives deep understanding but is hard to generalize.</p>`,
        `<p><b>Surveys</b></p>
         <ul><li><b>Questionnaires</b> (paper or online): cheap, fast, large samples, anonymous. Weak on depth; low response rates; people may misread questions.</li>
         <li><b>Interviews</b>: <b>structured</b> (fixed questions) or <b>unstructured / in-depth</b> (open conversation). Higher response and richer data, but costly and open to <b>interviewer effects</b>.</li>
         <li><b>Closed-ended</b> questions give fixed choices; <b>open-ended</b> questions let people answer in their own words.</li>
         <li>Risks: <b>social desirability bias</b> (answering how you "should"), poorly worded or leading questions, unrepresentative samples.</li></ul>
         <p><b>Field research</b></p>
         <ul><li><b>Participant observation</b>: the researcher takes part in the group. May be <b>overt</b> (group knows) or <b>covert</b> (group does not know, which raises ethical issues).</li>
         <li><b>Ethnography</b>: extended, detailed study of a group's culture, often months or years.</li>
         <li><b>Case study</b>: in-depth look at one person, group, event or organization.</li>
         <li>Strengths: depth, natural setting, discovers what you did not know to ask. Weaknesses: time-consuming, small samples, hard to replicate, the researcher may lose objectivity ("going native").</li></ul>`,
        `<p>Classic field studies include William Foote Whyte's <i>Street Corner Society</i> (1943), Elliot Liebow's <i>Tally's Corner</i>, and Laud Humphreys's <i>Tearoom Trade</i> (1970), whose covert methods and tracing of participants to their homes are now taught as a major ethics violation. Survey science now relies heavily on weighting to correct for nonresponse, since response rates for phone polls have fallen into the single digits.</p>`,
      ],
      remember: 'Surveys go WIDE (many people). Field research goes DEEP (one group, lots of detail).',
    },
    {
      id: 'experiments-secondary',
      title: 'Experiments, secondary analysis and evaluation research',
      levels: [
        `<p>In an experiment, you change one thing for one group and not the other, then see what's different. Like giving one plant extra water and one plant regular water, and seeing which grows taller.</p>
         <p>Sometimes researchers don't collect new facts at all. They study facts that someone else already collected.</p>`,
        `<p>An <b>experiment</b> tests cause and effect. The <b>experimental group</b> gets the treatment (the independent variable). The <b>control group</b> does not. Then researchers compare the two.</p>
         <p>The <b>Hawthorne effect</b>: people change their behavior because they know they are being studied.</p>
         <p><b>Secondary analysis</b> uses data someone else already collected, like census data or crime reports. <b>Content analysis</b> counts and studies themes in documents, ads, TV shows or social media posts.</p>`,
        `<p><b>Experiments</b></p>
         <ul><li><b>Experimental group</b> is exposed to the independent variable; <b>control group</b> is not. Participants are ideally <b>randomly assigned</b>.</li>
         <li><b>Pretest</b> and <b>posttest</b> measure the dependent variable before and after.</li>
         <li><b>Laboratory experiments</b> give high control but artificial settings. <b>Field experiments</b> happen in real settings (for example, sending identical résumés with different names to employers to measure discrimination).</li>
         <li>Best method for showing causation. Limits: artificial, small samples, many social questions cannot ethically be tested.</li>
         <li><b>Hawthorne effect</b>: from studies at Western Electric's Hawthorne plant (1920s to 1930s), where workers\' productivity rose partly because they knew they were being observed.</li></ul>
         <p><b>Secondary analysis</b>: analyzing existing data (U.S. Census, General Social Survey, hospital records). Cheap and allows study of large populations and trends over time, but the data may not measure exactly what you need.</p>
         <p><b>Content analysis</b>: systematic coding of the content of communication (how women are portrayed in ads, words used in news coverage of protests). Unobtrusive (no Hawthorne effect).</p>
         <p><b>Evaluation research</b>: assesses whether a program or policy works (does a hospital smoking-cessation program reduce smoking?).</p>`,
        `<p>Field experiments on discrimination ("audit studies") are among the most cited sociology. Devah Pager's work found that a white applicant with a criminal record received callbacks about as often as a Black applicant without one. Randomized controlled trials are now used to evaluate social programs (for example, the Moving to Opportunity housing voucher experiment, which found large long-run benefits for children who moved young).</p>`,
      ],
      remember: 'Hawthorne effect = "Hey, they\'re watching!" so people behave differently.',
    },
  ],
  flashcards: [
    { front: 'Survey', back: 'A method that asks people questions through questionnaires or interviews.' },
    { front: 'Participant observation', back: 'Field research in which the researcher joins the group being studied.' },
    { front: 'Ethnography', back: 'A detailed, in-depth description of a group\'s way of life, based on extended field research.' },
    { front: 'Experimental vs. control group', back: 'Experimental group gets the independent variable (treatment); control group does not.' },
    { front: 'Hawthorne effect', back: 'People change their behavior because they know they are being studied.' },
    { front: 'Secondary analysis', back: 'Analyzing data already collected by others, such as census or crime data.' },
    { front: 'Content analysis', back: 'Systematically studying the content of documents or media, such as ads or news stories.' },
    { front: 'Evaluation research', back: 'Research that tests whether a program or policy achieves its goals.' },
    { front: 'Social desirability bias', back: 'Survey respondents answer the way they think they should, not truthfully.' },
  ],
};

const ethics = {
  id: 'ethics',
  title: 'Research ethics and objectivity',
  summary: 'Researchers must protect the people they study. Several infamous studies show why the rules exist.',
  objectives: [
    'Describe the main ethical rules: informed consent, no harm, confidentiality.',
    'Explain the role of an institutional review board (IRB).',
    'Describe why the Tuskegee study, Milgram\'s research and Tearoom Trade raised ethical concerns.',
    'Explain Weber\'s idea of value-free sociology.',
  ],
  sections: [
    {
      id: 'ethics-rules',
      title: 'Protecting the people we study',
      levels: [
        `<p>When you study people, you have to be kind and honest with them. You ask first if they want to be part of it, you don't hurt them, and you keep their secrets.</p>`,
        `<p>Researchers follow a <b>code of ethics</b> (the American Sociological Association has one). Main rules:</p>
         <ul><li><b>Informed consent</b>: people agree to take part after being told what the study involves and its risks.</li>
         <li><b>Do no harm</b>: protect people from physical, emotional or social harm.</li>
         <li><b>Confidentiality</b>: keep people's identities and answers private. <b>Anonymity</b> means even the researcher doesn't know who said what.</li>
         <li>People can quit at any time.</li></ul>
         <p>Colleges have an <b>Institutional Review Board (IRB)</b> that must approve research with human subjects before it starts.</p>`,
        `<ul><li><b>Informed consent</b>, <b>voluntary participation</b> and the right to withdraw.</li>
         <li><b>No harm</b> and minimizing risk.</li>
         <li><b>Confidentiality</b> (researcher knows identities but protects them) vs. <b>anonymity</b> (no one, including the researcher, can link data to a person).</li>
         <li><b>Deception</b> must be justified and followed by <b>debriefing</b>.</li>
         <li>Disclosure of funding sources and conflicts of interest.</li>
         <li><b>IRBs</b> review proposals to protect human subjects, created after federal rules in the 1970s.</li></ul>
         <p><b>Cases that changed the rules</b></p>
         <ul><li><b>Tuskegee syphilis study</b> (1932 to 1972): the U.S. Public Health Service followed about 600 Black men, roughly two-thirds with syphilis, without telling them their diagnosis and withheld penicillin even after it became the standard cure. Led to the 1979 Belmont Report (respect for persons, beneficence, justice).</li>
         <li><b>Milgram's obedience experiments</b> (1960s): participants thought they were shocking a learner; many suffered stress.</li>
         <li><b>Humphreys's Tearoom Trade</b>: covert observation and tracking of men to their homes without consent.</li>
         <li><b>Zimbardo's Stanford Prison Experiment</b> (1971): role-play of guards and prisoners stopped early because of abuse.</li></ul>
         <p><b>Value-free sociology</b> (Weber): researchers should keep personal values from biasing how they collect and interpret data, even though values shape which topics they choose.</p>`,
        `<p>The Henrietta Lacks case (cells taken without consent in 1951 and used for decades of research) and controversies over genetic data from Indigenous communities (the Havasupai case) extended ethics debates to biological samples and group-level harm. Feminist and community-based participatory research argue that objectivity is better served by making researchers\' standpoints explicit and involving communities as partners, rather than claiming a "view from nowhere."</p>`,
      ],
      remember: 'Ethics in 3 Cs: Consent, Care (no harm), Confidentiality. The IRB checks all three.',
    },
  ],
  flashcards: [
    { front: 'Informed consent', back: 'Participants agree to take part after learning what the study involves and its risks.' },
    { front: 'Confidentiality vs. anonymity', back: 'Confidential: researcher knows identities but protects them. Anonymous: no one can link answers to a person.' },
    { front: 'Institutional Review Board (IRB)', back: 'A committee that reviews research with human subjects to protect participants.' },
    { front: 'Tuskegee syphilis study', back: '1932 to 1972 study that withheld diagnosis and treatment from Black men with syphilis; led to modern research protections.' },
    { front: 'Value-free sociology', back: 'Weber: researchers should keep personal values from biasing their research.' },
    { front: 'Debriefing', back: 'Explaining the true purpose of a study to participants afterward, especially if deception was used.' },
  ],
};

const questions = [
  // science
  mc('s1', 'science', 1, 'Ice cream sales and sunburns both go up in summer. What really causes both?', ['hot, sunny weather', 'ice cream', 'sunburn', 'nothing causes them'], 0, 'A third factor (summer weather) drives both. This is a spurious correlation.'),
  mc('s2', 'science', 2, 'A testable statement about how two variables are related is a...', ['hypothesis', 'theory', 'sample', 'paradigm'], 0, 'A hypothesis predicts a relationship that research can test.'),
  mc('s3', 'science', 2, 'In the hypothesis "More years of education lead to higher income," income is the...', ['dependent variable', 'independent variable', 'control variable', 'sample'], 0, 'Income depends on education, so it is the dependent variable.', ['apply']),
  mc('s4', 'science', 2, 'Research that relies mainly on numbers and statistics is called...', ['quantitative', 'qualitative', 'ethnographic', 'inductive'], 0, 'Quantitative research uses numerical data.'),
  mc('s5', 'science', 3, 'A researcher finds that cities with more firefighters have more fire damage. The real cause is that bigger fires bring more firefighters. The firefighter-damage link is...', ['a spurious correlation', 'proof of causation', 'a negative correlation', 'an operational definition'], 0, 'A third variable (fire size) explains both, so the link is spurious.', ['apply']),
  mc('s6', 'science', 3, 'A researcher defines "civic engagement" as the number of times a person voted, volunteered or attended a public meeting in the past year. This is an example of...', ['an operational definition', 'a spurious correlation', 'the Hawthorne effect', 'a control variable'], 0, 'An operational definition states exactly how a concept will be measured.', ['apply']),
  mc('s7', 'science', 3, 'A blood pressure cuff gives the same reading three times in a row but is 15 points too high every time. The cuff is...', ['reliable but not valid', 'valid but not reliable', 'both reliable and valid', 'neither reliable nor valid'], 0, 'Consistent results = reliable; wrong results = not valid.', ['apply']),
  mc('s8', 'science', 3, 'As the number of hours students work at jobs goes up, their GPAs tend to go down. This is a...', ['negative correlation', 'positive correlation', 'spurious correlation', 'zero correlation'], 0, 'One variable rises while the other falls: a negative (inverse) correlation.', ['apply']),
  sata('s9', 'science', 3, 'Which conditions are needed to claim that X causes Y? Select all that apply.', ['X and Y are correlated', 'X happens before Y', 'no third variable explains the relationship', 'the sample is small', 'the researcher expected the result'], [0, 1, 2], 'Causation requires correlation, time order and non-spuriousness.'),
  mc('s10', 'science', 3, 'A researcher spends a year observing a neighborhood and then develops a theory from the patterns she saw. She used...', ['inductive reasoning', 'deductive reasoning', 'secondary analysis', 'an experiment'], 0, 'Moving from observations to theory is inductive.', ['apply']),
  mc('s11', 'science', 2, 'Why is a random sample valuable?', ['Every member of the population has an equal chance of being chosen, so results can be generalized.', 'It only includes people who volunteer.', 'It is always the cheapest method.', 'It guarantees people will answer honestly.'], 0, 'Random selection makes the sample representative of the population.'),
  mc('s12', 'science', 4, 'According to Karl Popper, a scientific hypothesis must be...', ['falsifiable', 'already proven', 'based on a random sample', 'qualitative'], 0, 'If no possible evidence could prove a claim wrong, Popper said it is not scientific.'),
  // methods
  mc('m1', 'methods', 1, 'Asking lots of people the same questions on a form is a...', ['survey', 'experiment', 'content analysis', 'case study'], 0, 'A survey asks people questions.'),
  mc('m2', 'methods', 2, 'A sociologist takes a job at a fast-food restaurant to study how workers cope with stress. This method is...', ['participant observation', 'secondary analysis', 'content analysis', 'a laboratory experiment'], 0, 'Joining the group being studied is participant observation.', ['apply']),
  mc('m3', 'methods', 2, 'Workers become more productive simply because they know researchers are watching them. This is the...', ['Hawthorne effect', 'Thomas theorem', 'placebo effect', 'Peter principle'], 0, 'The Hawthorne effect is a change in behavior caused by being observed.'),
  mc('m4', 'methods', 2, 'In an experiment, the group that does NOT receive the treatment is the...', ['control group', 'experimental group', 'sample frame', 'reference group'], 0, 'The control group is the comparison group.'),
  mc('m5', 'methods', 3, 'A researcher counts how often women in TV commercials are shown in the kitchen versus at work. This is...', ['content analysis', 'participant observation', 'an experiment', 'a structured interview'], 0, 'Systematically coding media content is content analysis.', ['apply']),
  mc('m6', 'methods', 3, 'A student wants to know whether poverty rates by county changed from 2010 to 2020 and uses U.S. Census data. This is...', ['secondary analysis', 'ethnography', 'a field experiment', 'participant observation'], 0, 'Using data collected by someone else is secondary analysis.', ['apply']),
  mc('m7', 'methods', 3, 'Which method is best for testing cause and effect?', ['an experiment', 'an ethnography', 'a case study', 'content analysis'], 0, 'Experiments control the independent variable and compare groups.'),
  mc('m8', 'methods', 3, 'Survey respondents underreport how much alcohol they drink because they want to look good. This is...', ['social desirability bias', 'the Hawthorne effect', 'a spurious correlation', 'cultural relativism'], 0, 'Answering in socially approved ways distorts self-reports.'),
  mc('m9', 'methods', 3, 'A hospital wants to know whether its new fall-prevention program actually reduced patient falls. It needs...', ['evaluation research', 'content analysis', 'ethnography', 'a literature review only'], 0, 'Evaluation research tests whether a program meets its goals.', ['apply']),
  sata('m10', 'methods', 3, 'Which are typical weaknesses of field research? Select all that apply.', ['it is time-consuming', 'results are hard to generalize', 'the researcher may lose objectivity', 'it cannot capture meaning', 'it always requires a control group'], [0, 1, 2], 'Field research is rich in meaning but slow, small-scale and vulnerable to researcher bias.'),
  mc('m11', 'methods', 3, 'Researchers send employers identical résumés that differ only in whether the name sounds white or Black, then count callbacks. This is a...', ['field experiment', 'laboratory experiment', 'secondary analysis', 'case study'], 0, 'A field experiment manipulates a variable in a real-world setting.', ['apply']),
  mc('m12', 'methods', 2, 'An interview with a fixed list of questions asked in the same order is...', ['structured', 'unstructured', 'covert', 'ethnographic'], 0, 'Structured interviews use the same questions for everyone.'),
  mc('m13', 'methods', 4, 'Devah Pager\'s audit studies found that...', ['white applicants with a criminal record got callbacks about as often as Black applicants without one', 'race had no effect on callbacks', 'criminal records helped applicants', 'employers rarely read résumés'], 0, 'Pager\'s field experiments showed how strongly race shapes hiring.'),
  // ethics
  mc('e1', 'ethics', 1, 'Before you study people, you should...', ['ask if they agree to be part of it', 'hide what you are doing', 'promise them money', 'only study your friends'], 0, 'Informed consent means people agree after learning what the study involves.'),
  mc('e2', 'ethics', 2, 'The committee at a college that reviews research involving people is the...', ['Institutional Review Board (IRB)', 'Board of Regents', 'American Medical Association', 'Census Bureau'], 0, 'IRBs protect human subjects.'),
  mc('e3', 'ethics', 2, 'Telling participants what a study involves and its risks before they agree is called...', ['informed consent', 'debriefing', 'anonymity', 'random assignment'], 0, 'Informed consent comes before participation.'),
  mc('e4', 'ethics', 3, 'In the Tuskegee study, researchers...', ['withheld diagnosis and treatment for syphilis from Black men for decades', 'gave everyone penicillin immediately', 'studied workers at an electric plant', 'observed men in public restrooms'], 0, 'Tuskegee ran from 1932 to 1972 and denied the men effective treatment.'),
  mc('e5', 'ethics', 3, 'A researcher collects surveys with no names or identifying information at all, so even she cannot tell who wrote which answer. The data are...', ['anonymous', 'confidential but not anonymous', 'covert', 'spurious'], 0, 'Anonymity means no one, including the researcher, can link responses to a person.', ['apply']),
  mc('e6', 'ethics', 3, 'Weber\'s idea of value-free sociology means...', ['researchers should keep personal values from biasing their research', 'sociologists should have no values', 'research should not cost money', 'only numbers count as data'], 0, 'Weber accepted that values guide topic choice but argued analysis should be objective.'),
  mc('e7', 'ethics', 3, 'After an experiment that used deception, researchers explain the true purpose to participants. This is...', ['debriefing', 'informed consent', 'replication', 'secondary analysis'], 0, 'Debriefing follows deception to restore trust and reduce harm.'),
  mc('e8', 'ethics', 4, 'The 1979 Belmont Report, written after Tuskegee, set out which three principles?', ['respect for persons, beneficence and justice', 'reliability, validity and generalizability', 'profit, efficiency and speed', 'anonymity, secrecy and deception'], 0, 'Belmont\'s principles still guide IRBs.'),
  mc('e9', 'ethics', 2, 'Which study is famous for ethics problems because the researcher secretly observed men and tracked them to their homes?', ['Humphreys\'s Tearoom Trade', 'Du Bois\'s Philadelphia Negro', 'the Hawthorne studies', 'the U.S. Census'], 0, 'Tearoom Trade used covert observation and tracing without consent.'),
];

export default extend({
  id: 'research',
  title: 'Examining Our Social World',
  intro: 'How sociologists know what they know: the scientific method, variables and causation, the main research methods, and the ethics of studying people.',
  lessons: [science, methods, ethics],
  questions,
  glossary: [
    { term: 'hypothesis', say: 'hy-POTH-uh-sis', def: 'A testable statement about how variables are related.', lesson: 'science' },
    { term: 'variable', say: 'VAIR-ee-uh-bul', def: 'Anything that can change or vary.', lesson: 'science' },
    { term: 'correlation', say: 'kor-uh-LAY-shun', def: 'When two variables change together.', lesson: 'science' },
    { term: 'spurious', say: 'SPYOOR-ee-us', def: 'False; a correlation caused by a third variable.', lesson: 'science' },
    { term: 'validity', say: 'vuh-LID-ih-tee', def: 'Measuring what you mean to measure.', lesson: 'science' },
    { term: 'reliability', say: 'rih-ly-uh-BIL-ih-tee', def: 'Getting consistent results.', lesson: 'science' },
    { term: 'ethnography', say: 'eth-NOG-ruh-fee', def: 'Detailed study of a group\'s way of life.', lesson: 'methods' },
    { term: 'Hawthorne effect', say: 'HAW-thorn ih-FEKT', def: 'Behavior changes because people know they are studied.', lesson: 'methods' },
    { term: 'informed consent', say: 'in-FORMD kun-SENT', def: 'Agreeing to take part after learning the risks.', lesson: 'ethics' },
    { term: 'Tuskegee', say: 'tus-KEE-gee', def: 'Site of the 1932 to 1972 syphilis study that violated research ethics.', lesson: 'ethics' },
  ],
}, more);
