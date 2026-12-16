// Build-out for Unit 14: Health and Medicine. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const mindBody = {
  id: 'mental-disability',
  title: 'Mental health and disability',
  summary: 'Mental illness and disability are shaped by social definitions, stigma and access to care, not only by bodies and brains.',
  objectives: [
    'Explain sociological views of mental illness, including labeling and medicalization.',
    'Describe deinstitutionalization and its consequences.',
    'Contrast the medical and social models of disability.',
    'Explain the ADA and the concept of ableism.',
  ],
  sections: [
    {
      id: 'mental-health',
      title: 'Mental illness in social context',
      levels: [
        `<p>Some sickness is in the mind, like deep sadness that won\'t go away. People sometimes treat those who have it unfairly, which can keep them from getting help.</p>`,
        `<ul><li>About one in five U.S. adults experiences a mental illness in a given year.</li>
         <li><b>Stigma</b> around mental illness keeps many people from seeking treatment.</li>
         <li>The <b>DSM</b> (Diagnostic and Statistical Manual of Mental Disorders) defines mental disorders, and its categories have changed over time; homosexuality was removed as a disorder in 1973.</li>
         <li><b>Deinstitutionalization</b>: from the 1950s on, large state psychiatric hospitals were closed, and patients were supposed to be treated in their communities.</li></ul>`,
        `<ul><li><b>Labeling view</b>: Thomas Szasz argued "mental illness" is often a label for behavior that breaks norms. Most sociologists accept that mental illnesses are real but stress that definitions and responses are social.</li>
         <li><b>Medicalization</b>: conditions such as ADHD, shyness or grief can be redefined as medical problems, expanding treatment but also drug company influence.</li>
         <li><b>Class</b>: rates of serious mental illness are higher among the poor, both because poverty causes stress (social causation) and because illness can push people into poverty (social drift).</li>
         <li><b>Gender</b>: women are diagnosed more often with depression and anxiety; men more often with substance use disorders and die by suicide at higher rates.</li>
         <li>Community care was never fully funded after deinstitutionalization, so many people with serious mental illness ended up homeless or in jails.</li></ul>`,
        `<p>The 988 Suicide and Crisis Lifeline (2022) and mobile crisis teams aim to send mental health responders, not only police, to psychiatric emergencies. Early evaluations suggest these approaches reduce arrests and emergency room use, though staffing shortages limit coverage, especially in rural areas.</p>`,
      ],
      remember: 'Social causation: poverty CAUSES illness. Social drift: illness DRIFTS people into poverty.',
    },
    {
      id: 'disability',
      title: 'Disability and ableism',
      levels: [
        `<p>Some people use wheelchairs or can\'t see or hear. A lot of what makes life hard for them is stairs, missing ramps or people\'s attitudes. Fixing the world can make a big difference.</p>`,
        `<ul><li>About one in four U.S. adults has some type of disability.</li>
         <li><b>Medical model</b>: disability is a problem in the individual\'s body that should be treated or cured.</li>
         <li><b>Social model</b>: people are disabled mainly by barriers in society (stairs, inaccessible websites, attitudes), not just by their impairments.</li>
         <li><b>Americans with Disabilities Act (ADA, 1990)</b>: banned discrimination and required reasonable accommodations and accessible public spaces.</li>
         <li><b>Ableism</b>: discrimination and prejudice against people with disabilities.</li></ul>`,
        `<ul><li>Disability can become a <b>master status</b> that overshadows a person\'s other identities, and Goffman\'s concept of <b>stigma</b> describes how people with visible differences manage a "spoiled identity."</li>
         <li><b>Disability rights movement</b>: "Nothing about us without us." The 1977 Section 504 sit-ins and the 1990 "Capitol Crawl" helped pass key laws.</li>
         <li>People with disabilities face higher poverty and unemployment rates and often receive lower-quality health care, such as inaccessible exam tables and communication barriers.</li>
         <li><b>Universal design</b>: building spaces and products usable by everyone (curb cuts help wheelchairs, strollers and delivery carts).</li></ul>`,
        `<p>Diagnostic overshadowing happens when clinicians attribute new symptoms to a person\'s known disability or mental illness rather than investigating them, leading to missed diagnoses. Using person-first or identity-first language as the patient prefers, and asking about needed accommodations, are part of accessible care.</p>`,
      ],
      remember: 'Medical model: fix the PERSON. Social model: fix the WORLD.',
    },
  ],
  flashcards: [
    { front: 'DSM', back: 'Diagnostic and Statistical Manual of Mental Disorders; its categories change over time.' },
    { front: 'Deinstitutionalization', back: 'Closing large psychiatric hospitals to treat patients in communities, from the 1950s on.' },
    { front: 'Szasz on mental illness', back: 'Argued "mental illness" is often a label for norm-breaking behavior.' },
    { front: 'Social causation vs. social drift', back: 'Poverty causes illness vs. illness pushes people into poverty.' },
    { front: 'Medical vs. social model of disability', back: 'Problem in the body to fix vs. barriers in society to remove.' },
    { front: 'ADA (1990)', back: 'Americans with Disabilities Act: bans disability discrimination and requires accommodations.' },
    { front: 'Ableism', back: 'Prejudice and discrimination against people with disabilities.' },
    { front: 'Universal design', back: 'Designing spaces and products usable by everyone, like curb cuts.' },
  ],
};

export default {
  lessons: [mindBody],
  questions: [
    mc('k1', 'mental-disability', 2, 'The closing of large state psychiatric hospitals starting in the 1950s is called...', ['deinstitutionalization', 'medicalization', 'resocialization', 'secularization'], 0, 'Patients were to be treated in communities.'),
    mc('k2', 'mental-disability', 3, 'A major unintended consequence of deinstitutionalization was that...', ['many people with serious mental illness ended up homeless or in jail', 'mental illness disappeared', 'hospitals became more crowded', 'insurance costs fell to zero'], 0, 'Community care was underfunded.'),
    mc('k3', 'mental-disability', 3, 'A researcher argues that the stress of poverty raises the risk of depression. This is the...', ['social causation explanation', 'social drift explanation', 'medical model', 'sick role'], 0, 'Poverty causes illness.', ['apply']),
    mc('k4', 'mental-disability', 3, 'After developing schizophrenia, a young engineer loses his job and slides into poverty. This illustrates...', ['social drift', 'social causation', 'universal design', 'demedicalization'], 0, 'Illness pushes people down the class ladder.', ['apply']),
    mc('k5', 'mental-disability', 3, 'Homosexuality was removed from the DSM in 1973. Sociologists use this to show that...', ['definitions of mental illness are shaped by social values', 'the DSM never changes', 'mental illness is not real', 'only biology defines disorders'], 0, 'Diagnostic categories are socially influenced.'),
    mc('k6', 'mental-disability', 2, 'The social model of disability says people are disabled mainly by...', ['barriers in society', 'their bodies alone', 'bad luck', 'their personalities'], 0, 'Remove barriers, reduce disability.'),
    mc('k7', 'mental-disability', 3, 'A college adds ramps, captioned videos and screen-reader friendly websites so that disabled students can participate fully. This reflects...', ['the social model of disability', 'the medical model', 'the sick role', 'ableism'], 0, 'Changing the environment, not the person.', ['apply']),
    mc('k8', 'mental-disability', 2, 'The 1990 law that bans discrimination against people with disabilities is the...', ['Americans with Disabilities Act', 'Affordable Care Act', 'Civil Rights Act of 1964', 'Title IX'], 0, 'The ADA requires reasonable accommodations.'),
    mc('k9', 'mental-disability', 3, 'An employer assumes a qualified applicant who uses a wheelchair "couldn\'t handle the job" and does not hire her. This is...', ['ableism', 'social drift', 'universal design', 'medicalization'], 0, 'Prejudice and discrimination based on disability.', ['apply']),
    mc('k10', 'mental-disability', 3, 'Curb cuts made for wheelchairs also help parents with strollers and travelers with suitcases. This is an example of...', ['universal design', 'deinstitutionalization', 'the medical model', 'stigma'], 0, 'Designed for everyone.', ['apply']),
    mc('k11', 'mental-disability', 3, 'People only ever introduce Sam as "the blind guy," and other parts of his identity are ignored. His disability has become a...', ['master status', 'role exit', 'achieved status', 'reference group'], 0, 'One status overshadows the rest.', ['apply']),
    sata('k12', 'mental-disability', 3, 'Which are gender patterns in mental health in the U.S.? Select all that apply.', ['women are diagnosed more often with depression', 'men die by suicide at higher rates', 'men are diagnosed more often with substance use disorders', 'there are no gender differences'], [0, 1, 2], 'Patterns differ by gender.'),
    mc('k13', 'mental-disability', 4, 'A clinician assumes a patient\'s new pain is "just part of" his intellectual disability and does not investigate. This is called...', ['diagnostic overshadowing', 'universal design', 'social drift', 'demedicalization'], 0, 'It leads to missed diagnoses.'),
  ],
  who: [
    ['Talcott Parsons', 'the sick role', 'social'],
    ['Bruce Link and Jo Phelan', 'fundamental cause theory of health inequality', 'social'],
    ['Thomas Szasz', 'the "myth" of mental illness as a label for norm-breaking', 'mental-disability'],
    ['Erving Goffman', 'stigma and the spoiled identity (and total institutions)', 'mental-disability'],
  ],
};
