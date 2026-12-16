// Unit 7: Deviance, Crime, and Social Control (Benokraitis SOC 7e ch. 7; OpenStax 3e ch. 7).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/deviance.js';

const theories = {
  id: 'theories',
  title: 'What deviance is and why it happens',
  summary: 'Deviance is relative: it depends on time, place and who is judging. Four families of theory explain it.',
  objectives: [
    'Define deviance, stigma and social control.',
    'Explain why deviance is relative.',
    'Describe Durkheim\'s functions of deviance and Merton\'s strain theory with its five modes of adaptation.',
    'Explain differential association, labeling theory (primary and secondary deviance) and control theory.',
    'Describe the conflict and feminist views of deviance.',
  ],
  sections: [
    {
      id: 'what-deviance',
      title: 'Deviance, stigma and social control',
      levels: [
        `<p>Deviance means breaking the group's rules. But what counts as breaking the rules changes from place to place and time to time. Getting a tattoo used to shock people. Now lots of people have one!</p>`,
        `<p><b>Deviance</b> is any behavior, belief or condition that violates social norms. Deviance is <b>relative</b>: it depends on the time, place, situation and audience. Not all deviance is crime, and not all deviance is bad (whistleblowers and civil rights activists were deviant in their time).</p>
         <p><b>Stigma</b> (Erving Goffman) is a mark of disgrace that spoils a person's identity (a criminal record, mental illness, obesity).</p>
         <p><b>Social control</b> is the ways a society encourages conformity. <b>Informal</b> control comes from family and friends (a frown, gossip). <b>Formal</b> control comes from official agents (police, courts, schools).</p>`,
        `<ul><li><b>Deviance</b>: a violation of norms, defined by audiences. Can be behavior (cheating), belief (extreme political views) or condition (visible disability, being very short or tall).</li>
         <li><b>Relativity of deviance</b>: varies by <b>time</b> (smoking indoors was normal in the 1970s), <b>place</b> (alcohol legal in the U.S., banned in some countries), <b>situation</b> (killing in war vs. at home) and <b>group</b>.</li>
         <li><b>Stigma</b> (Goffman, 1963): an attribute that is deeply discrediting and reduces a person "from a whole and usual person to a tainted, discounted one."</li>
         <li><b>Social control</b>: <b>informal</b> (peers, family) and <b>formal</b> (police, courts, laws). <b>Internal</b> control: conscience and self-restraint.</li>
         <li><b>Medicalization of deviance</b>: redefining behavior once seen as sinful or criminal as illness (alcoholism, ADHD, opioid use disorder), which shifts control from police to doctors.</li></ul>`,
        `<p>Erikson's <i>Wayward Puritans</i> (1966) argued that communities need a steady supply of deviants to mark moral boundaries; Puritan "crime waves" appeared when group identity was uncertain. Research on health stigma (HIV, mental illness, substance use) shows stigma acts as a "fundamental cause" (Link and Phelan) that reduces access to care, which is why public health campaigns target stigma directly.</p>`,
      ],
      remember: 'Deviance is RELATIVE: Time, Place, Situation, Audience.',
    },
    {
      id: 'deviance-theories',
      title: 'Theories of deviance',
      levels: [
        `<p>Why do people break rules? Some scientists say it's because they want things they can't get the normal way. Others say people learn rule-breaking from friends. Others say that once people call you a "troublemaker," you start acting like one.</p>`,
        `<ul><li><b>Durkheim (functionalist)</b>: deviance is normal and even useful. It clarifies the rules, unites people against the rule-breaker, and can lead to change.</li>
         <li><b>Merton's strain theory</b>: deviance happens when society pushes everyone toward the same goals (like wealth) but not everyone has legal ways to reach them.</li>
         <li><b>Differential association</b> (Edwin Sutherland): deviance is learned from the people around us.</li>
         <li><b>Labeling theory</b>: deviance is whatever gets labeled deviant. Once labeled, people may accept the label and act on it.</li>
         <li><b>Control theory</b> (Travis Hirschi): strong bonds to family, school and community keep people from breaking rules.</li>
         <li><b>Conflict theory</b>: the powerful make the laws, so the behavior of poor and minority groups is more likely to be labeled criminal.</li></ul>`,
        `<p><b>Functionalist</b></p>
         <ul><li><b>Durkheim</b>: deviance (1) affirms values and norms, (2) clarifies moral boundaries, (3) promotes social unity, (4) encourages social change.</li>
         <li><b>Merton's strain theory</b>: strain between culturally approved <b>goals</b> and legitimate <b>means</b>.</li></ul>
         <table><tr><th>Mode</th><th>Goals</th><th>Means</th><th>Example</th></tr>
         <tr><td><b>Conformity</b></td><td>Accept</td><td>Accept</td><td>Studying for a nursing degree to get a good job</td></tr>
         <tr><td><b>Innovation</b></td><td>Accept</td><td>Reject</td><td>Selling drugs or embezzling to get rich</td></tr>
         <tr><td><b>Ritualism</b></td><td>Reject</td><td>Accept</td><td>A worker who follows every rule but has given up on advancing</td></tr>
         <tr><td><b>Retreatism</b></td><td>Reject</td><td>Reject</td><td>Dropping out of society through addiction or homelessness</td></tr>
         <tr><td><b>Rebellion</b></td><td>Reject and replace</td><td>Reject and replace</td><td>Revolutionaries, radical activists</td></tr></table>
         <p><b>Symbolic interactionist</b></p>
         <ul><li><b>Differential association</b> (Sutherland): criminal behavior is learned in intimate groups, including techniques, motives and attitudes; deviance results when definitions favorable to breaking the law outweigh unfavorable ones.</li>
         <li><b>Labeling theory</b> (Howard Becker, Edwin Lemert): <b>primary deviance</b> is the initial rule-breaking, often minor and unlabeled; <b>secondary deviance</b> follows when a person accepts the deviant label and organizes identity around it. Becker: "deviant behavior is behavior that people so label."</li>
         <li><b>Control theory</b> (Hirschi): four social bonds prevent deviance: <b>attachment</b>, <b>commitment</b>, <b>involvement</b> and <b>belief</b>.</li></ul>
         <p><b>Conflict</b>: laws reflect elite interests; <b>white-collar crime</b> is punished lightly compared with street crime. Richard Quinney: the criminal justice system protects the capitalist class.</p>
         <p><b>Feminist</b>: early theories ignored women; women's crimes are often tied to poverty and victimization; gendered double standards in how deviance is labeled.</p>`,
        `<p>Chambliss's "The Saints and the Roughnecks" (1973) followed two groups of teen delinquents: middle-class "Saints" committed as much deviance as working-class "Roughnecks," but only the Roughnecks were labeled and arrested, and their later lives followed the label. Broken windows theory (Wilson and Kelling) argued policing minor disorder prevents serious crime; evidence is mixed and critics link it to discriminatory stop-and-frisk policing.</p>`,
      ],
      remember: 'Merton\'s modes, C-I-R-R-R: Conformist, Innovator (new MEANS), Ritualist (lost GOALS), Retreatist (drops both), Rebel (replaces both).',
    },
  ],
  flashcards: [
    { front: 'Deviance', back: 'Any behavior, belief or condition that violates social norms.' },
    { front: 'Stigma', back: 'Goffman: a discrediting mark that spoils a person\'s identity.' },
    { front: 'Social control', back: 'Formal and informal ways a society encourages conformity.' },
    { front: 'Durkheim\'s functions of deviance', back: 'Affirms norms, clarifies boundaries, unites the group, encourages change.' },
    { front: 'Merton\'s strain theory', back: 'Deviance results when people accept cultural goals but lack legitimate means to reach them.' },
    { front: 'Innovation (Merton)', back: 'Accepts goals, rejects legitimate means (e.g., theft to get rich).' },
    { front: 'Ritualism (Merton)', back: 'Rejects goals, but keeps following the rules (means).' },
    { front: 'Retreatism (Merton)', back: 'Rejects both goals and means; drops out.' },
    { front: 'Differential association', back: 'Sutherland: deviance is learned from intimate groups.' },
    { front: 'Labeling theory', back: 'Deviance is behavior people label as deviant; labels can produce secondary deviance.' },
    { front: 'Primary vs. secondary deviance', back: 'Primary: initial, unlabeled rule-breaking. Secondary: deviance after accepting a deviant label.' },
    { front: 'Control theory (Hirschi)', back: 'Bonds of attachment, commitment, involvement and belief prevent deviance.' },
  ],
};

const crime = {
  id: 'crime',
  title: 'Crime and the criminal justice system',
  summary: 'Crime is deviance that breaks a law. Who gets counted, arrested and imprisoned reveals a lot about society.',
  objectives: [
    'Distinguish street crime, white-collar crime, corporate crime, organized crime, victimless crime, hate crime and cybercrime.',
    'Compare the UCR/NIBRS and the National Crime Victimization Survey.',
    'Describe the main goals of punishment: retribution, deterrence, incapacitation and rehabilitation.',
    'Explain recidivism and patterns in U.S. incarceration.',
  ],
  sections: [
    {
      id: 'crime-types',
      title: 'Types of crime and how crime is measured',
      levels: [
        `<p>A crime is breaking a law. Some crimes happen on the street, like stealing a car. Some happen in offices, like a boss cheating customers out of money. Both hurt people, but office crimes often get less punishment.</p>`,
        `<p><b>Crime</b> is deviance that violates a law.</p>
         <ul><li><b>Street crime</b>: violent crimes (murder, assault, robbery) and property crimes (burglary, theft, arson).</li>
         <li><b>White-collar crime</b> (Edwin Sutherland): crimes committed by respectable, high-status people in their jobs (fraud, embezzlement, insider trading).</li>
         <li><b>Corporate crime</b>: illegal acts by companies (selling unsafe products, polluting, price-fixing).</li>
         <li><b>Organized crime</b>: businesses that supply illegal goods and services (drug trafficking, human trafficking).</li>
         <li><b>Victimless crimes</b>: crimes where the people involved are willing participants (gambling, drug use, sex work), though critics say harm still occurs.</li>
         <li><b>Hate crimes</b>: crimes motivated by bias against race, religion, sexual orientation, disability and so on.</li>
         <li><b>Cybercrime</b>: crimes using computers or the internet (identity theft, hacking).</li></ul>
         <p>Crime is measured by police reports (the FBI's <b>Uniform Crime Reports</b>, now NIBRS) and by victim surveys (the <b>National Crime Victimization Survey</b>).</p>`,
        `<ul><li><b>Street crime</b>: the FBI's Part I index offenses: violent (murder, rape, robbery, aggravated assault) and property (burglary, larceny-theft, motor vehicle theft, arson).</li>
         <li><b>White-collar and corporate crime</b>: often cost far more than street crime (healthcare fraud alone costs tens of billions a year) but are less often prosecuted and more often punished with fines. Conflict theorists see this as evidence of class bias.</li>
         <li><b>Organized crime</b>, <b>victimless crime</b>, <b>hate crime</b> (adds penalties for bias motivation), <b>cybercrime</b>.</li></ul>
         <p><b>Measuring crime</b></p>
         <ul><li><b>UCR / NIBRS</b>: crimes reported to and recorded by police. Misses unreported crime (the "dark figure of crime").</li>
         <li><b>National Crime Victimization Survey (NCVS)</b>: asks a national sample of households about victimization, including crimes never reported to police. Misses crimes without a living or willing victim (murder, drug use) and depends on memory.</li>
         <li><b>Self-report surveys</b>: ask people about crimes they committed.</li></ul>
         <p><b>Patterns</b>: arrests are highest among young people and men; most violent crime is committed by someone the victim knows; U.S. violent crime fell sharply from the early 1990s to the 2010s.</p>`,
        `<p>The shift from the summary UCR to the incident-based NIBRS in 2021 caused a data gap because many large agencies were not yet reporting, a reminder that crime statistics are produced by organizations and shaped by reporting practices. Research on "crime drop" explanations (more police, incarceration, lead abatement, the end of the crack epidemic, economic growth) shows no single cause; lead exposure research is notable for public health readers.</p>`,
      ],
      remember: 'UCR = what police Record. NCVS = what Victims Say, including what police never heard.',
    },
    {
      id: 'justice',
      title: 'The criminal justice system and punishment',
      levels: [
        `<p>When someone breaks a law, police, courts and prisons decide what happens next. Punishment can be meant to pay someone back, to scare others from doing it, to keep the person away from others, or to help the person change.</p>`,
        `<p>The <b>criminal justice system</b> is made up of police, courts and corrections (prisons, jails, probation, parole).</p>
         <p>Goals of punishment:</p>
         <ul><li><b>Retribution</b>: making the offender pay; "an eye for an eye."</li>
         <li><b>Deterrence</b>: discouraging the offender (specific) and others (general) from committing crimes.</li>
         <li><b>Incapacitation</b>: removing the offender so they cannot commit more crimes.</li>
         <li><b>Rehabilitation</b>: changing the offender through education, treatment or job training.</li></ul>
         <p><b>Recidivism</b> is when a released offender commits another crime. The U.S. has one of the highest incarceration rates in the world.</p>`,
        `<ul><li><b>Retribution</b>: moral vengeance proportional to the crime.</li>
         <li><b>Deterrence</b>: <b>specific</b> (deters the punished person) and <b>general</b> (deters others). Research suggests the certainty of punishment deters more than its severity.</li>
         <li><b>Incapacitation</b>: imprisonment, house arrest, and at the extreme the death penalty.</li>
         <li><b>Rehabilitation</b>: education, drug treatment, therapy, job training; aims to reduce recidivism.</li>
         <li><b>Restorative justice</b>: brings offenders, victims and communities together to repair harm.</li></ul>
         <p><b>Recidivism</b>: a large share of released prisoners are rearrested within several years, which conflict and labeling theorists link to stigma, lack of jobs and housing, and loss of voting rights.</p>
         <p><b>Mass incarceration</b>: U.S. incarceration grew roughly fivefold from the 1970s to 2008, driven by drug laws, mandatory minimums and "three strikes" laws. Black Americans are imprisoned at several times the rate of white Americans. Jails and prisons are also now among the largest providers of mental health care in the country.</p>
         <p><b>Capital punishment</b>: used by the federal government and a number of states; debated for cost, wrongful convictions (many exonerations through DNA evidence) and racial disparities.</p>`,
        `<p>Michelle Alexander's <i>The New Jim Crow</i> (2010) argued mass incarceration functions as a racial caste system; critics such as James Forman Jr. note that Black political leaders also supported tough-on-crime policies, and that violent offenses, not only drug offenses, drive most imprisonment. Health researchers document incarceration's effects on families and communities, including higher rates of chronic disease and infectious disease transmission.</p>`,
      ],
      remember: 'Goals of punishment: R-D-I-R: Revenge (retribution), Discourage (deterrence), Isolate (incapacitation), Reform (rehabilitation).',
    },
  ],
  flashcards: [
    { front: 'Crime', back: 'Deviance that violates a formal law.' },
    { front: 'White-collar crime', back: 'Sutherland: crime committed by high-status people in the course of their jobs.' },
    { front: 'Corporate crime', back: 'Illegal acts committed by companies, such as fraud, price-fixing or unsafe products.' },
    { front: 'Victimless crime', back: 'Crime among willing participants, such as gambling or drug use.' },
    { front: 'Hate crime', back: 'A crime motivated by bias against a group (race, religion, sexual orientation, disability).' },
    { front: 'UCR / NIBRS vs. NCVS', back: 'UCR/NIBRS: crimes reported to police. NCVS: national victim survey that captures unreported crime.' },
    { front: 'Four goals of punishment', back: 'Retribution, deterrence, incapacitation, rehabilitation.' },
    { front: 'Recidivism', back: 'Committing another crime after being released from punishment.' },
    { front: 'Restorative justice', back: 'Repairing harm by bringing offenders, victims and communities together.' },
  ],
};

const questions = [
  // theories
  mc('t1', 'theories', 1, 'Getting a tattoo used to shock people, but now it is common. This shows that what counts as rule-breaking...', ['changes over time', 'never changes', 'is set by biology', 'is the same everywhere'], 0, 'Deviance is relative to time and place.'),
  mc('t2', 'theories', 2, 'Deviance is...', ['any behavior, belief or condition that violates social norms', 'only behavior that breaks a law', 'always harmful', 'the same in every culture'], 0, 'Not all deviance is crime, and it varies by context.'),
  mc('t3', 'theories', 2, 'Who developed strain theory?', ['Robert Merton', 'Émile Durkheim', 'Edwin Sutherland', 'Travis Hirschi'], 0, 'Merton linked deviance to the gap between goals and means.'),
  mc('t4', 'theories', 2, 'According to Durkheim, deviance is functional because it...', ['clarifies moral boundaries and unites people', 'is always harmful to society', 'has no effect on norms', 'only exists in large cities'], 0, 'Responding to deviance reaffirms shared norms.'),
  mc('t5', 'theories', 3, 'A man who wants wealth but cannot find a good job starts dealing drugs. In Merton\'s typology he is an...', ['innovator', 'ritualist', 'retreatist', 'rebel'], 0, 'Innovators accept the goal but use illegitimate means.', ['apply']),
  mc('t6', 'theories', 3, 'A hospital clerk has given up on promotion but follows every rule exactly, every day. Merton would call this...', ['ritualism', 'innovation', 'retreatism', 'conformity'], 0, 'Ritualists abandon goals but cling to the means.', ['apply']),
  mc('t7', 'theories', 3, 'A person rejects both the goal of success and the legitimate means, withdrawing from society through heavy drug use. Merton calls this...', ['retreatism', 'rebellion', 'innovation', 'ritualism'], 0, 'Retreatists reject both goals and means.', ['apply']),
  mc('t8', 'theories', 3, 'Activists who reject capitalism and work to replace it with a new economic system are, in Merton\'s terms...', ['rebels', 'innovators', 'ritualists', 'conformists'], 0, 'Rebellion rejects and replaces both goals and means.', ['apply']),
  mc('t9', 'theories', 3, 'A teen starts shoplifting after spending time with friends who teach him how and say it is no big deal. This best fits...', ['differential association theory', 'control theory', 'strain theory', 'the iron law of oligarchy'], 0, 'Sutherland: deviance is learned in intimate groups.', ['apply']),
  mc('t10', 'theories', 3, 'After being called a "delinquent" by teachers and police, a boy begins to see himself that way and commits more serious offenses. Labeling theorists call his later behavior...', ['secondary deviance', 'primary deviance', 'innovation', 'conformity'], 0, 'Secondary deviance follows accepting a deviant label.', ['apply']),
  mc('t11', 'theories', 3, 'A teen who is close to her parents, active in sports and planning for college is unlikely to break the law. Which theory explains this?', ['control theory', 'labeling theory', 'strain theory', 'differential association'], 0, 'Hirschi: attachment, commitment, involvement and belief prevent deviance.', ['apply']),
  mc('t12', 'theories', 3, 'Which perspective argues that laws mainly reflect the interests of the powerful, so poor people\'s acts are more often defined as crimes?', ['conflict', 'functionalist', 'control theory', 'differential association'], 0, 'Conflict theory focuses on power in defining and punishing crime.'),
  mc('t13', 'theories', 3, 'Alcoholism was once treated as a moral failing but is now seen as a disease treated by doctors. This is an example of...', ['the medicalization of deviance', 'primary deviance', 'retreatism', 'differential association'], 0, 'Medicalization moves control from law and religion to medicine.', ['apply']),
  mc('t14', 'theories', 2, 'A mark of disgrace that spoils a person\'s identity, such as a criminal record, is a...', ['stigma', 'status symbol', 'folkway', 'sanction'], 0, 'Goffman described stigma as a spoiled identity.'),
  sata('t15', 'theories', 3, 'Which are Hirschi\'s four social bonds? Select all that apply.', ['attachment', 'commitment', 'involvement', 'belief', 'innovation'], [0, 1, 2, 3], 'Innovation is one of Merton\'s modes, not a Hirschi bond.'),
  mc('t16', 'theories', 4, 'In Chambliss\'s "The Saints and the Roughnecks," the middle-class Saints...', ['committed as much deviance as the Roughnecks but were rarely labeled or arrested', 'committed no deviance at all', 'were arrested more often', 'became career criminals'], 0, 'The study illustrates how class shapes labeling.'),
  // crime
  mc('c1', 'crime', 1, 'Which is a crime done in an office, often by a well-paid person?', ['cheating customers out of money through fraud', 'stealing a car from the street', 'breaking a window', 'a bar fight'], 0, 'Fraud by professionals is white-collar crime.'),
  mc('c2', 'crime', 2, 'A bank executive who embezzles money from clients has committed...', ['white-collar crime', 'street crime', 'a hate crime', 'a victimless crime'], 0, 'White-collar crime is committed by high-status people in their jobs.', ['apply']),
  mc('c3', 'crime', 2, 'Which survey asks households about crimes they experienced, including ones never reported to police?', ['National Crime Victimization Survey', 'Uniform Crime Reports', 'U.S. Census', 'General Social Survey'], 0, 'The NCVS captures the "dark figure" of unreported crime.'),
  mc('c4', 'crime', 2, 'Gambling and illegal drug use, where participants are willing, are often called...', ['victimless crimes', 'corporate crimes', 'hate crimes', 'white-collar crimes'], 0, 'Victimless crimes involve willing participants, though some argue harm still occurs.'),
  mc('c5', 'crime', 3, 'A company knowingly sells a medical device that it knows is defective. This is...', ['corporate crime', 'street crime', 'organized crime', 'a victimless crime'], 0, 'Corporate crime is illegal action by a business.', ['apply']),
  mc('c6', 'crime', 3, 'A man spray-paints a slur on a synagogue and attacks a worshiper because of their religion. This is a...', ['hate crime', 'victimless crime', 'white-collar crime', 'corporate crime'], 0, 'Hate crimes are motivated by bias against a group.', ['apply']),
  mc('c7', 'crime', 3, 'Which is a major weakness of police-reported crime data (UCR/NIBRS)?', ['it misses crimes never reported to police', 'it includes too many unreported crimes', 'it only counts white-collar crime', 'it is based on interviews with offenders'], 0, 'Unreported crime is invisible in police data.'),
  mc('c8', 'crime', 3, 'A judge gives a harsh sentence partly to send a message to anyone else thinking of committing the same crime. This goal is...', ['general deterrence', 'specific deterrence', 'rehabilitation', 'restorative justice'], 0, 'General deterrence aims to discourage others.', ['apply']),
  mc('c9', 'crime', 3, 'A prison offers GED classes, addiction treatment and job training. The main goal is...', ['rehabilitation', 'retribution', 'incapacitation', 'general deterrence'], 0, 'Rehabilitation aims to reform offenders.', ['apply']),
  mc('c10', 'crime', 3, 'Recidivism refers to...', ['a released offender committing another crime', 'the first offense a person commits', 'a crime with no victim', 'police failing to record a crime'], 0, 'High recidivism suggests punishment is not reforming offenders.'),
  mc('c11', 'crime', 3, 'Research suggests that what deters crime most is...', ['the certainty of being caught', 'the severity of the punishment alone', 'the death penalty', 'longer prison sentences for all crimes'], 0, 'Certainty matters more than severity.'),
  mc('c12', 'crime', 3, 'A program brings a teen who vandalized a school together with the principal and students to agree on how he will repair the damage. This is...', ['restorative justice', 'incapacitation', 'retribution', 'general deterrence'], 0, 'Restorative justice focuses on repairing harm.', ['apply']),
  sata('c13', 'crime', 3, 'Which are goals of punishment? Select all that apply.', ['retribution', 'deterrence', 'incapacitation', 'rehabilitation', 'anomie'], [0, 1, 2, 3], 'Anomie is Durkheim\'s term for normlessness, not a goal of punishment.'),
  mc('c14', 'crime', 2, 'Who coined the term white-collar crime?', ['Edwin Sutherland', 'Robert Merton', 'Howard Becker', 'Travis Hirschi'], 0, 'Sutherland introduced the term in 1939.'),
  mc('c15', 'crime', 4, 'Michelle Alexander\'s The New Jim Crow argues that...', ['mass incarceration functions as a system of racial control', 'crime rates are rising sharply', 'prisons have reduced inequality', 'white-collar crime is punished too harshly'], 0, 'Alexander links drug war incarceration to racial caste.'),
  mc('c16', 'crime', 1, 'Putting someone in prison so they cannot hurt others while they are there is called...', ['incapacitation', 'rehabilitation', 'a reward', 'a folkway'], 0, 'Incapacitation removes the ability to offend.'),
];

export default extend({
  id: 'deviance',
  title: 'Deviance, Crime, and Social Control',
  intro: 'Why what counts as deviant changes, the major theories of why people break rules, the kinds of crime and how they are counted, and what punishment is for.',
  lessons: [theories, crime],
  questions,
  glossary: [
    { term: 'deviance', say: 'DEE-vee-uns', def: 'Violation of social norms.', lesson: 'theories' },
    { term: 'stigma', say: 'STIG-muh', def: 'A discrediting mark that spoils identity.', lesson: 'theories' },
    { term: 'retreatism', say: 'rih-TREE-tiz-um', def: 'Merton: rejecting both goals and means.', lesson: 'theories' },
    { term: 'ritualism', say: 'RICH-oo-uh-liz-um', def: 'Merton: abandoning goals but following the rules.', lesson: 'theories' },
    { term: 'differential association', say: 'dif-uh-REN-shul uh-soh-see-AY-shun', def: 'Sutherland: deviance is learned.', lesson: 'theories' },
    { term: 'Hirschi', say: 'HER-shee', def: 'Travis Hirschi, who developed control theory.', lesson: 'theories' },
    { term: 'medicalization', say: 'med-ih-kul-ih-ZAY-shun', def: 'Redefining a problem as a medical issue.', lesson: 'theories' },
    { term: 'recidivism', say: 'rih-SID-ih-viz-um', def: 'Reoffending after release.', lesson: 'crime' },
    { term: 'incapacitation', say: 'in-kuh-pas-ih-TAY-shun', def: 'Punishment that removes the ability to offend.', lesson: 'crime' },
    { term: 'retribution', say: 'ret-ruh-BYOO-shun', def: 'Punishment as deserved payback.', lesson: 'crime' },
  ],
}, more);
