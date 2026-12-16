// Build-out for Unit 7: Deviance, Crime, and Social Control. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const today = {
  id: 'crime-today',
  title: 'More theories, and inequality in criminal justice',
  summary: 'Where crime happens, how neighborhoods and opportunities shape it, and why a criminal record and the justice system weigh unevenly on different groups.',
  objectives: [
    'Explain social disorganization, subcultural, routine activity and broken windows theories.',
    'Describe Rosenhan\'s study and what it shows about labeling.',
    'Describe racial and class disparities in arrests, sentencing and incarceration.',
    'Explain the collateral consequences of a criminal record.',
  ],
  sections: [
    {
      id: 'place-opportunity',
      title: 'Neighborhoods, opportunities and labels',
      levels: [
        `<p>Crime happens more in some places than others. It helps to have someone with a reason to do wrong, something easy to take, and nobody watching. Fix those, and crime goes down.</p>`,
        `<ul><li><b>Social disorganization theory</b> (Chicago School: Clifford Shaw and Henry McKay): crime is high in neighborhoods with poverty, frequent moving and weak community ties, no matter which group lives there.</li>
         <li><b>Subcultural theory</b> (Albert Cohen): youth blocked from status in mainstream society may create subcultures with their own values, such as gangs.</li>
         <li><b>Routine activity theory</b> (Lawrence Cohen and Marcus Felson): crime happens when a <b>motivated offender</b>, a <b>suitable target</b> and the <b>absence of a capable guardian</b> come together.</li>
         <li><b>Broken windows theory</b> (James Q. Wilson and George Kelling): visible disorder, like graffiti and broken windows, signals that no one cares and invites more serious crime.</li></ul>`,
        `<ul><li>Shaw and McKay found that Chicago\'s high-crime neighborhoods stayed high-crime even as different immigrant groups moved through them, pointing to place rather than group traits. Robert Sampson later emphasized <b>collective efficacy</b>: neighbors\' willingness to step in for the common good.</li>
         <li><b>Walter Miller</b>: lower-class "focal concerns" (toughness, trouble, excitement) can encourage deviance.</li>
         <li>Broken windows policing led to aggressive enforcement of minor offenses (such as stop-and-frisk in New York). Critics say it targeted Black and Latino residents and that crime fell just as much in cities without it.</li>
         <li><b>David Rosenhan</b> ("On Being Sane in Insane Places," 1973): healthy volunteers who faked one symptom were admitted to psychiatric hospitals and, once labeled, staff interpreted their normal behavior as signs of illness. A classic illustration of <b>labeling theory</b>, though its methods have been questioned since.</li></ul>`,
        `<p>Hospitals use routine activity logic for drug diversion and workplace violence prevention: secure medication cabinets reduce suitable targets, while staffing, cameras and alarm systems add capable guardians.</p>`,
      ],
      remember: 'Routine activity: Offender + Target + No Guardian = crime.',
    },
    {
      id: 'justice-inequality',
      title: 'Race, class and the justice system',
      levels: [
        `<p>The U.S. puts more people in prison than almost any other country. Poor people and people of color are much more likely to end up there. And after prison, it can be really hard to get a job or a home.</p>`,
        `<ul><li>The U.S. has one of the highest incarceration rates in the world, with roughly 1.9 million people in prisons and jails.</li>
         <li>The <b>War on Drugs</b> (from the 1970s and 1980s) brought long mandatory sentences for drug crimes and sharply increased the prison population.</li>
         <li>Black Americans are incarcerated at several times the rate of white Americans, though drug use rates are similar across races.</li>
         <li><b>Collateral consequences</b>: after release, a criminal record can block jobs, housing, student aid and, in some states, voting.</li></ul>`,
        `<ul><li>The 1986 federal law punished crack cocaine 100 times more harshly than powder cocaine, a gap that fell mostly on Black defendants. The Fair Sentencing Act (2010) reduced it to 18 to 1.</li>
         <li><b>Michelle Alexander</b>, <i>The New Jim Crow</i> (2010): mass incarceration functions as a system of racial control by stripping rights from people with felony records.</li>
         <li><b>Devah Pager</b>\'s audit study, "The Mark of a Criminal Record": white applicants with a record got callbacks at about the same rate as Black applicants without one, showing how race and records combine.</li>
         <li>Most criminal cases end in <b>plea bargains</b>, not trials. People who cannot afford bail may stay in jail before trial even when not convicted, which pressures them to plead guilty.</li>
         <li>The <b>school-to-prison pipeline</b>: harsh school discipline and police in schools push some students, disproportionately students of color and students with disabilities, toward the justice system.</li></ul>`,
        `<p>Incarceration is a health issue: people in prison have high rates of chronic illness, mental illness and substance use disorders, and the first two weeks after release carry a sharply higher risk of fatal overdose. Jails are among the largest mental health care providers in the country.</p>`,
      ],
      remember: 'A record follows you: jobs, housing, aid and votes are the collateral consequences.',
    },
  ],
  flashcards: [
    { front: 'Social disorganization theory', back: 'Shaw and McKay: crime is high where poverty, residential turnover and weak ties weaken community control.' },
    { front: 'Collective efficacy', back: 'Sampson: neighbors\' willingness to act together for the common good, which lowers crime.' },
    { front: 'Subcultural theory', back: 'Cohen: youth blocked from mainstream status form subcultures with their own values.' },
    { front: 'Routine activity theory', back: 'Crime needs a motivated offender, a suitable target and no capable guardian.' },
    { front: 'Broken windows theory', back: 'Visible disorder invites more serious crime (Wilson and Kelling).' },
    { front: 'Rosenhan study', back: 'Healthy volunteers admitted to psychiatric hospitals were seen as ill once labeled.' },
    { front: 'The New Jim Crow', back: 'Michelle Alexander: mass incarceration as a system of racial control.' },
    { front: 'Collateral consequences', back: 'Barriers after a conviction: jobs, housing, aid, voting.' },
    { front: 'Plea bargain', back: 'A defendant pleads guilty in exchange for a lesser charge or sentence; how most cases end.' },
    { front: 'School-to-prison pipeline', back: 'School discipline practices that push students into the justice system.' },
  ],
};

export default {
  lessons: [today],
  questions: [
    mc('k1', 'crime-today', 2, 'According to routine activity theory, crime requires a motivated offender, a suitable target and...', ['the absence of a capable guardian', 'a broken home', 'a criminal subculture', 'a label'], 0, 'Cohen and Felson.'),
    mc('k2', 'crime-today', 3, 'Car break-ins drop after a parking garage adds lighting, cameras and a security guard. Which theory best explains this?', ['routine activity theory', 'strain theory', 'differential association', 'subcultural theory'], 0, 'Capable guardians were added.', ['apply']),
    mc('k3', 'crime-today', 3, 'Shaw and McKay found that certain Chicago neighborhoods stayed high in crime even as different ethnic groups moved in and out. This suggests crime is linked to...', ['neighborhood conditions, not group traits', 'biological traits', 'specific ethnic cultures', 'individual personality only'], 0, 'Social disorganization theory.'),
    mc('k4', 'crime-today', 3, 'A city cracks down on graffiti, litter and fare-jumping, believing this will prevent serious crime. This policy is based on...', ['broken windows theory', 'labeling theory', 'conflict theory', 'routine activity theory'], 0, 'Wilson and Kelling.', ['apply']),
    mc('k5', 'crime-today', 3, 'In Rosenhan\'s study, once pseudo-patients were admitted, staff saw their note-taking as "writing behavior," a symptom. This illustrates...', ['labeling theory', 'strain theory', 'routine activity theory', 'collective efficacy'], 0, 'The label changed how normal behavior was interpreted.', ['apply']),
    mc('k6', 'crime-today', 3, 'Neighbors in one area regularly watch each other\'s kids and call out trouble on their block. Sampson would say this neighborhood has high...', ['collective efficacy', 'anomie', 'secondary deviance', 'relative deprivation'], 0, 'Collective efficacy lowers crime.', ['apply']),
    mc('k7', 'crime-today', 3, 'Teens in a poor neighborhood who cannot earn status at school form a group that rewards toughness and defiance. This fits...', ['subcultural theory (Cohen)', 'control theory', 'broken windows theory', 'deterrence theory'], 0, 'Blocked status leads to alternative subcultures.', ['apply']),
    mc('k8', 'crime-today', 2, 'Most criminal cases in the U.S. end with...', ['a plea bargain', 'a jury trial', 'a death sentence', 'a mistrial'], 0, 'Plea bargains resolve most cases.'),
    mc('k9', 'crime-today', 3, 'Pager\'s audit study found that white applicants with a criminal record received callbacks about as often as...', ['Black applicants with no record', 'white applicants with no record', 'Black applicants with a record', 'no one'], 0, 'Race and records combine to shape hiring.'),
    mc('k10', 'crime-today', 3, 'Michelle Alexander argues mass incarceration is "the new Jim Crow" because...', ['felony records strip rights in ways that fall heavily on Black Americans', 'prisons are segregated by law', 'crime rates are rising', 'it was designed by functionalists'], 0, 'Records limit voting, jobs and housing.'),
    mc('k11', 'crime-today', 3, 'After serving his sentence, Marcus is turned down for apartments and cannot get federal student aid. These are...', ['collateral consequences of a conviction', 'primary deviance', 'restorative justice', 'retribution'], 0, 'Barriers continue after release.', ['apply']),
    mc('k12', 'crime-today', 3, 'A middle schooler is arrested by a school resource officer for a hallway fight that once would have meant detention. Critics would point to this as part of the...', ['school-to-prison pipeline', 'glass escalator', 'contact hypothesis', 'Hawthorne effect'], 0, 'School discipline feeding the justice system.', ['apply']),
    sata('k13', 'crime-today', 3, 'Which statements about the War on Drugs are accurate? Select all that apply.', ['it brought long mandatory sentences', 'crack was punished far more harshly than powder cocaine', 'it increased the prison population', 'it ended incarceration for drug crimes'], [0, 1, 2], 'It greatly expanded incarceration.'),
    mc('k14', 'crime-today', 4, 'The period right after release from prison carries a sharply higher risk of...', ['fatal overdose', 'winning the lottery', 'heart transplants', 'lower blood pressure'], 0, 'Lowered tolerance plus stress and lost support.'),
  ],
  who: [
    ['Emile Durkheim', 'deviance as functional: it clarifies norms and unites people', 'theories'],
    ['Robert Merton', 'strain theory: conformity, innovation, ritualism, retreatism, rebellion', 'theories'],
    ['Edwin Sutherland', 'differential association (and the term white-collar crime)', 'theories'],
    ['Howard Becker', 'labeling theory: deviance is behavior people so label', 'theories'],
    ['Edwin Lemert', 'primary and secondary deviance', 'theories'],
    ['Travis Hirschi', 'control (social bond) theory', 'theories'],
    ['Clifford Shaw and Henry McKay', 'social disorganization theory', 'crime-today'],
    ['Lawrence Cohen and Marcus Felson', 'routine activity theory', 'crime-today'],
    ['James Q. Wilson and George Kelling', 'broken windows theory', 'crime-today'],
    ['David Rosenhan', '"On Being Sane in Insane Places"', 'crime-today'],
    ['Michelle Alexander', 'The New Jim Crow', 'crime-today'],
  ],
};
