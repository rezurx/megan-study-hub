// Unit 14: Health and Medicine (Benokraitis SOC 7e ch. 14; OpenStax 3e ch. 19).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/health.js';

const social = {
  id: 'social',
  title: 'The social side of health and illness',
  summary: 'Health is shaped by income, race, gender and place, not only by germs and genes. Sociologists also study how illness is defined.',
  objectives: [
    'Define health (WHO), social epidemiology and the social determinants of health.',
    'Describe health disparities by social class, race and ethnicity, and gender.',
    'Explain Parsons\'s sick role.',
    'Explain medicalization and demedicalization, and the role of stigma in illness.',
    'Apply the four perspectives to health and medicine.',
  ],
  sections: [
    {
      id: 'determinants',
      title: 'Social epidemiology and health disparities',
      levels: [
        `<p>Whether you stay healthy depends on more than eating vegetables. It also depends on whether you have money for a doctor, a safe place to live, clean air and water, and time to rest. People with less money usually get sick more often and die younger.</p>`,
        `<p>The <b>World Health Organization</b> defines <b>health</b> as a state of complete physical, mental and social well-being, not just the absence of disease.</p>
         <p><b>Social epidemiology</b> studies how health and disease are distributed across groups in a population.</p>
         <ul><li><b>Social determinants of health</b>: conditions where people are born, live, work and age (income, education, housing, neighborhood, access to care) that shape health.</li>
         <li><b>Social class</b>: lower income is linked to more chronic disease and shorter life.</li>
         <li><b>Race and ethnicity</b>: Black and Native Americans have shorter life expectancy and higher rates of many diseases, largely because of inequality and discrimination.</li>
         <li><b>Gender</b>: women live longer than men, but report more illness and use more health care.</li></ul>`,
        `<ul><li><b>Social epidemiology</b>: patterns of disease by social factors. Key measures: <b>incidence</b> (new cases in a period) and <b>prevalence</b> (all existing cases at a time).</li>
         <li><b>Social determinants of health</b> (WHO, Healthy People 2030): economic stability, education access, health care access, neighborhood and built environment, and social and community context.</li>
         <li><b>Socioeconomic gradient</b>: health improves at every step up the income ladder, not just between poor and non-poor (the Whitehall studies of British civil servants found lower-ranked workers had higher mortality even with universal health care). Life expectancy for the richest 1% of U.S. men is roughly 15 years longer than for the poorest 1%.</li>
         <li><b>Race</b>: higher infant and maternal mortality among Black Americans persists even among college-educated Black women, pointing to <b>racism</b> and <b>weathering</b> (Arline Geronimus: chronic stress from discrimination ages the body early).</li>
         <li><b>Gender</b>: the <b>gender paradox</b>: women live longer (about five years) but report more illness; men take more risks and seek care less often.</li>
         <li><b>Fundamental cause theory</b> (Link and Phelan): because resources like money, knowledge and power help people avoid whatever the current health risks are, SES stays linked to health even as specific diseases change.</li>
         <li><b>Rural health</b>: hospital closures and provider shortages in rural areas, including much of Tennessee.</li></ul>`,
        `<p>"Deaths of despair" (Anne Case and Angus Deaton) describe rising mortality from drug overdose, suicide and alcohol among middle-aged white Americans without college degrees, which they tie to the loss of stable work and community. The COVID-19 pandemic made disparities visible: essential workers, crowded housing and pre-existing conditions concentrated deaths among low-income and minority communities.</p>`,
      ],
      remember: 'Your ZIP code can predict your health better than your genetic code.',
    },
    {
      id: 'sick-role',
      title: 'The sick role, medicalization and perspectives',
      levels: [
        `<p>When you're sick, people expect you to rest and try to get better, and they let you skip school or work. Over time, doctors have also started treating some things as illnesses that used to be seen as just bad behavior or normal life.</p>`,
        `<ul><li><b>Sick role</b> (Talcott Parsons): society's expectations of sick people. A sick person is excused from normal duties and isn't blamed for being sick, but must want to get well and must seek competent medical help.</li>
         <li><b>Medicalization</b>: defining and treating a behavior or condition as a medical problem (ADHD, alcoholism, menopause, childbirth).</li>
         <li><b>Demedicalization</b>: removing a condition from medical control (homosexuality was removed from the psychiatric manual in 1973; home births with midwives).</li>
         <li><b>Stigma</b> can make some illnesses (HIV, mental illness, addiction) harder to live with and treat.</li></ul>`,
        `<p><b>Parsons's sick role</b> (1951, functionalist)</p>
         <ol><li><b>Rights</b>: exempt from normal responsibilities; not held responsible for the illness.</li>
         <li><b>Obligations</b>: must want to get well; must seek and cooperate with competent medical help.</li></ol>
         <p>Critiques: fits acute illness better than <b>chronic illness</b> (people with diabetes cannot simply "get well"); some illnesses are blamed on patients (lung cancer in smokers, obesity); assumes everyone can afford care and time off.</p>
         <p><b>Perspectives on health</b></p>
         <ul><li><b>Functionalist</b>: health is necessary for society to function; the sick role controls illness as a form of deviance.</li>
         <li><b>Conflict</b>: unequal access to care; the profit motive in medicine (insurers, pharmaceutical companies); <b>medicalization</b> expands medical control and markets.</li>
         <li><b>Feminist</b>: medical research historically excluded women; women's symptoms (heart attack, pain) are more often dismissed; childbirth and menopause have been medicalized.</li>
         <li><b>Symbolic interactionist</b>: illness is socially defined and labeled; the meaning of a diagnosis shapes identity; the doctor-patient (and nurse-patient) interaction.</li></ul>
         <p><b>Medicalization</b> (Peter Conrad): driven by physicians, patient advocates, the pharmaceutical industry and insurers. <b>Demedicalization</b> also happens. <b>Biomedical model</b> (disease as biological malfunction) vs. <b>biopsychosocial model</b> (biology, psychology and social context together).</p>`,
        `<p>Eliot Freidson's work on the "profession of medicine" described how physicians gained control over defining illness. Nursing scholars and sociologists examine "boundary work" between professions as nurse practitioners gain authority. Patient-advocacy movements (AIDS activism in the 1980s, chronic illness communities online) have challenged medical authority and reshaped research, showing patients as active agents rather than passive sick-role occupants.</p>`,
      ],
      remember: 'Sick role = 2 rights (excused, not blamed) + 2 duties (want to get well, see a doctor).',
    },
  ],
  flashcards: [
    { front: 'Health (WHO definition)', back: 'Complete physical, mental and social well-being, not just the absence of disease.' },
    { front: 'Social epidemiology', back: 'The study of how health and disease are distributed across social groups.' },
    { front: 'Social determinants of health', back: 'Conditions where people live, work and age (income, housing, education, access to care) that shape health.' },
    { front: 'Incidence vs. prevalence', back: 'Incidence: new cases in a period. Prevalence: all existing cases at a point in time.' },
    { front: 'Sick role', back: 'Parsons: the sick are excused from duties and not blamed, but must want to get well and seek care.' },
    { front: 'Medicalization', back: 'Defining a behavior or condition as a medical problem requiring medical treatment.' },
    { front: 'Demedicalization', back: 'Removing a condition from medical definition and control.' },
    { front: 'Weathering', back: 'Geronimus: chronic stress from discrimination causes early health deterioration.' },
    { front: 'Fundamental cause theory', back: 'Link and Phelan: SES stays linked to health because resources help people avoid whatever risks exist.' },
    { front: 'Biopsychosocial model', back: 'Health results from biological, psychological and social factors together.' },
  ],
};

const care = {
  id: 'care',
  title: 'Health care systems',
  summary: 'The U.S. spends more on health care than any other nation but has worse outcomes than many. Systems differ in who pays and who is covered.',
  objectives: [
    'Describe the U.S. health care system: private insurance, Medicare, Medicaid, the uninsured and the Affordable Care Act.',
    'Compare the U.S. with single-payer and national health systems.',
    'Describe global health patterns and the epidemiological transition.',
  ],
  sections: [
    {
      id: 'systems',
      title: 'Paying for care in the U.S. and elsewhere',
      levels: [
        `<p>In some countries, the government helps pay for everyone's doctor visits. In the U.S., many people get insurance through their jobs, older people get help from the government, and some people have no insurance at all.</p>`,
        `<ul><li><b>Private insurance</b>: most Americans get coverage through an employer.</li>
         <li><b>Medicare</b>: federal insurance for people 65 and older and some people with disabilities.</li>
         <li><b>Medicaid</b>: joint federal-state insurance for low-income people. (In Tennessee, it is called TennCare.)</li>
         <li><b>Affordable Care Act (ACA, 2010)</b>: expanded coverage through insurance marketplaces and Medicaid expansion, and banned denying coverage for pre-existing conditions.</li>
         <li><b>Uninsured</b>: millions of Americans still lack coverage.</li></ul>
         <p>Other countries use <b>single-payer</b> systems (Canada: one public insurer pays for care) or <b>national health services</b> (the United Kingdom: the government runs hospitals and employs doctors).</p>`,
        `<ul><li><b>U.S. system</b>: a mix of employer-based private insurance, public programs (Medicare, Medicaid, CHIP for children, the VA), and out-of-pocket payment. Spending is about 17% of GDP, the highest in the world, yet life expectancy, infant mortality and maternal mortality are worse than in most peer nations.</li>
         <li><b>ACA</b>: marketplaces with subsidies, Medicaid expansion (adopted by most but not all states; Tennessee has not expanded), dependent coverage to age 26, protections for pre-existing conditions. The uninsured rate fell to historic lows, around 8%.</li>
         <li><b>Why U.S. costs are high</b>: higher prices for services and drugs, administrative complexity, specialist-heavy care, fee-for-service incentives, and less primary care.</li>
         <li><b>Comparisons</b>: <b>single-payer national health insurance</b> (Canada), <b>national health service</b> (UK), <b>social insurance</b> with regulated private insurers (Germany, the Bismarck model), and <b>out-of-pocket</b> systems in many low-income countries.</li>
         <li><b>Health care workforce</b>: nursing shortages, burnout, and the growing role of nurse practitioners.</li>
         <li><b>Conflict view</b>: coverage tied to employment ties health to class; profit motives shape care. <b>Functionalist view</b>: the system provides jobs and innovation but has dysfunctions (cost, gaps).</li></ul>`,
        `<p>"Bismarck," "Beveridge" and "national health insurance" are the classic system typologies (T. R. Reid, <i>The Healing of America</i>). Research on Medicaid expansion using differences between states found reductions in mortality and medical debt in expansion states, a natural experiment directly relevant to non-expansion states like Tennessee.</p>`,
      ],
      remember: 'MediCARE = Care for the elderly (65+). MediCAID = Aid for low income.',
    },
    {
      id: 'global-health',
      title: 'Global health',
      levels: [
        `<p>In poorer countries, more children die from germs, bad water and not enough food. In richer countries, more people die later in life from things like heart disease and cancer.</p>`,
        `<ul><li><b>Life expectancy</b> and <b>infant mortality</b> vary hugely between rich and poor nations.</li>
         <li>In low-income countries, <b>infectious diseases</b> (malaria, tuberculosis, diarrheal disease), malnutrition and unsafe water are major killers.</li>
         <li>In high-income countries, <b>chronic diseases</b> (heart disease, cancer, diabetes) are the leading causes of death.</li>
         <li>The <b>epidemiological transition</b> is the shift from infectious to chronic disease as societies develop.</li></ul>`,
        `<ul><li><b>Epidemiological transition</b> (Abdel Omran): as nations develop (clean water, sanitation, vaccines, nutrition), leading causes of death shift from infectious diseases to chronic, degenerative diseases, and life expectancy rises.</li>
         <li>Many middle-income countries now face a <b>double burden</b>: ongoing infectious disease plus rising chronic disease.</li>
         <li>Global health inequality: life expectancy ranges from the 50s in some sub-Saharan African countries to the mid-80s in Japan.</li>
         <li><b>Emerging infectious diseases</b> and pandemics (HIV/AIDS, COVID-19) spread through globalization.</li>
         <li><b>Brain drain</b> of health workers: nurses and doctors migrate from poorer to richer countries.</li>
         <li>World-systems and dependency perspectives link global health gaps to economic inequality between nations.</li></ul>`,
        `<p>Paul Farmer's work (Partners in Health) on "structural violence" argued that poverty, racism and global inequality are embedded causes of disease, and that treating multidrug-resistant tuberculosis and HIV in poor countries was both possible and a moral obligation. The WHO's Commission on Social Determinants of Health (2008) concluded that "social injustice is killing people on a grand scale."</p>`,
      ],
      remember: 'Epidemiological transition: Germs in poor nations to Gradual diseases (chronic) in rich ones.',
    },
  ],
  flashcards: [
    { front: 'Medicare', back: 'Federal health insurance for people 65+ and some people with disabilities.' },
    { front: 'Medicaid', back: 'Federal-state health insurance for low-income people (TennCare in Tennessee).' },
    { front: 'Affordable Care Act (ACA)', back: '2010 law expanding coverage through marketplaces and Medicaid, banning denial for pre-existing conditions.' },
    { front: 'Single-payer system', back: 'One public insurer pays for everyone\'s care (Canada).' },
    { front: 'National health service', back: 'Government owns hospitals and employs providers (United Kingdom).' },
    { front: 'Epidemiological transition', back: 'Shift from infectious to chronic diseases as leading causes of death as societies develop.' },
    { front: 'Double burden of disease', back: 'Facing both infectious and chronic disease at the same time.' },
    { front: 'U.S. health spending paradox', back: 'Highest spending in the world but worse outcomes than many peer nations.' },
  ],
};

const questions = [
  // social
  mc('h1', 'social', 1, 'People with less money usually...', ['get sick more often and die younger', 'never get sick', 'live the longest', 'have the same health as everyone'], 0, 'Lower income is linked to poorer health.'),
  mc('h2', 'social', 2, 'The WHO defines health as...', ['complete physical, mental and social well-being, not just absence of disease', 'not having any germs', 'being able to work', 'having health insurance'], 0, 'The WHO definition is broad.'),
  mc('h3', 'social', 2, 'The study of how health and disease are distributed across social groups is...', ['social epidemiology', 'gerontology', 'demography', 'ethnomethodology'], 0, 'Social epidemiology looks at social patterns of disease.'),
  mc('h4', 'social', 2, 'Who described the sick role?', ['Talcott Parsons', 'Peter Conrad', 'Robert Merton', 'Erving Goffman'], 0, 'Parsons described the sick role in 1951.'),
  mc('h5', 'social', 3, 'A patient with the flu stays home from work, but keeps refusing to see a doctor or take medicine. According to Parsons, she is failing the sick role obligation to...', ['seek competent help and try to get well', 'be excused from work', 'avoid blame', 'stay in bed'], 0, 'Sick role obligations include wanting to recover and seeking care.', ['apply']),
  mc('h6', 'social', 3, 'A man with type 2 diabetes is told by his boss to "just get better already." This shows a major criticism of the sick role, that it...', ['fits acute illness better than chronic illness', 'only applies to women', 'ignores doctors', 'is too focused on social class'], 0, 'Chronic illness cannot simply be recovered from.', ['apply']),
  mc('h7', 'social', 3, 'Restlessness and inattention in children, once seen as misbehavior, are now often diagnosed and treated with medication. This is...', ['medicalization', 'demedicalization', 'the sick role', 'the epidemiological transition'], 0, 'Medicalization redefines behavior as a medical condition.', ['apply']),
  mc('h8', 'social', 3, 'In 1973, homosexuality was removed from the American Psychiatric Association\'s list of disorders. This is an example of...', ['demedicalization', 'medicalization', 'the sick role', 'weathering'], 0, 'Demedicalization removes a condition from medical control.'),
  mc('h9', 'social', 3, 'Black women with college degrees still have higher rates of maternal death than white women without degrees. Researchers point to chronic stress from racism aging the body early, called...', ['weathering', 'the sick role', 'demedicalization', 'the double burden'], 0, 'Geronimus\'s weathering hypothesis.', ['apply']),
  mc('h10', 'social', 3, 'British civil servants all had access to national health care, yet lower-ranked workers died earlier than higher-ranked ones. This shows...', ['a socioeconomic gradient in health', 'that health care access is the only factor', 'that rank has no effect', 'medicalization'], 0, 'The Whitehall studies found a step-by-step gradient.'),
  mc('h11', 'social', 3, 'Which perspective emphasizes that profit motives in insurance and pharmaceuticals shape who gets care?', ['conflict', 'functionalist', 'symbolic interactionist', 'disengagement'], 0, 'Conflict theory focuses on power and profit.'),
  mc('h12', 'social', 3, 'A sociologist studies how receiving an HIV diagnosis changes how a person sees himself and how others treat him. This is a ___ approach.', ['symbolic interactionist', 'functionalist', 'world-systems', 'demographic'], 0, 'Interactionists study meanings, labels and identity.', ['apply']),
  mc('h13', 'social', 3, 'The number of new cases of a disease in a population during a year is its...', ['incidence', 'prevalence', 'mortality rate', 'fertility rate'], 0, 'Incidence counts new cases; prevalence counts all existing cases.'),
  sata('h14', 'social', 3, 'Which are social determinants of health? Select all that apply.', ['income', 'housing and neighborhood', 'education', 'access to health care', 'blood type'], [0, 1, 2, 3], 'Blood type is biological, not a social determinant.'),
  mc('h15', 'social', 3, 'Research shows women\'s heart attack symptoms are more often dismissed and that clinical trials historically excluded women. This is a ___ critique of medicine.', ['feminist', 'functionalist', 'disengagement', 'modernization'], 0, 'Feminist perspectives highlight gender bias in medicine.'),
  mc('h16', 'social', 4, 'Link and Phelan\'s fundamental cause theory explains that socioeconomic status stays linked to health because...', ['money, knowledge and power help people avoid whatever health risks exist at the time', 'poor people have worse genes', 'diseases never change', 'only health insurance matters'], 0, 'SES is a "fundamental" cause because it works through changing mechanisms.'),
  // care
  mc('c1', 'care', 1, 'Most working Americans get health insurance through...', ['their employer', 'the military only', 'their school', 'nobody'], 0, 'Employer-based insurance is the most common source.'),
  mc('c2', 'care', 2, 'Medicare mainly covers...', ['people 65 and older', 'low-income children only', 'everyone in the U.S.', 'veterans only'], 0, 'MediCARE covers older adults; MediCAID covers low-income people.'),
  mc('c3', 'care', 2, 'In Tennessee, the state Medicaid program is called...', ['TennCare', 'Obamacare', 'MediTenn', 'CHIPcare'], 0, 'TennCare is Tennessee\'s Medicaid program.'),
  mc('c4', 'care', 3, 'A 30-year-old single mother working part-time with low income would most likely qualify for...', ['Medicaid', 'Medicare', 'the VA', 'employer insurance'], 0, 'Medicaid covers low-income people (eligibility varies by state).', ['apply']),
  mc('c5', 'care', 3, 'Which statement about U.S. health care is accurate?', ['The U.S. spends more per person than any other nation but has worse outcomes than many peers.', 'The U.S. spends the least and has the best outcomes.', 'Everyone in the U.S. has the same coverage.', 'The U.S. has a single-payer system.'], 0, 'High spending, middling outcomes.'),
  mc('c6', 'care', 3, 'In Canada, one public insurer pays for everyone\'s medically necessary care, while doctors are mostly private. This is a...', ['single-payer system', 'national health service', 'pure out-of-pocket system', 'employer-based system'], 0, 'Single-payer means one public payer.'),
  mc('c7', 'care', 3, 'In the United Kingdom, the government owns most hospitals and employs many doctors and nurses. This is a...', ['national health service', 'single-payer insurance with private hospitals', 'private insurance system', 'out-of-pocket system'], 0, 'The UK\'s NHS is government-run.'),
  mc('c8', 'care', 3, 'Which was a key provision of the Affordable Care Act?', ['insurers can no longer deny coverage for pre-existing conditions', 'everyone must buy insurance from the government', 'Medicare was eliminated', 'hospitals became government-owned'], 0, 'The ACA banned denying coverage for pre-existing conditions.'),
  mc('c9', 'care', 3, 'As a country gets clean water, vaccines and better nutrition, its leading causes of death shift from infections to heart disease and cancer. This is the...', ['epidemiological transition', 'demographic transition', 'medicalization', 'sick role'], 0, 'Omran described the epidemiological transition.', ['apply']),
  mc('c10', 'care', 3, 'A middle-income country is still fighting tuberculosis while diabetes and heart disease are rising fast. It faces a...', ['double burden of disease', 'single-payer crisis', 'demedicalization', 'sick role conflict'], 0, 'Both infectious and chronic disease at once.', ['apply']),
  mc('c11', 'care', 3, 'Nurses trained in the Philippines moving to work in U.S. hospitals is an example of...', ['health worker brain drain (migration from poorer to richer nations)', 'medicalization', 'the sick role', 'Medicaid expansion'], 0, 'Health workers often migrate toward wealthier countries.', ['apply']),
  mc('c12', 'care', 2, 'In high-income countries, the leading causes of death are mostly...', ['chronic diseases like heart disease and cancer', 'malaria and cholera', 'malnutrition', 'diarrheal disease'], 0, 'Chronic diseases dominate in rich countries.'),
  mc('c13', 'care', 4, 'Paul Farmer used the term "structural violence" to describe...', ['harm caused by poverty, racism and global inequality embedded in social structures', 'violence in hospitals', 'war injuries', 'medical errors'], 0, 'Structural violence names social causes of disease and death.'),
  mc('c14', 'care', 1, 'In poorer countries, more young children die from...', ['germs, unsafe water and not enough food', 'old age', 'too much exercise', 'heart disease'], 0, 'Infectious disease and malnutrition hit children hardest.'),
];

export default extend({
  id: 'health',
  title: 'Health and Medicine',
  intro: 'Why health follows income, race, gender and place, Parsons\'s sick role, how conditions become medical, and how health care is paid for in the U.S. and around the world.',
  lessons: [social, care],
  questions,
  glossary: [
    { term: 'epidemiology', say: 'ep-ih-dee-mee-OL-uh-jee', def: 'Study of disease distribution in populations.', lesson: 'social' },
    { term: 'incidence', say: 'IN-sih-dens', def: 'New cases in a period.', lesson: 'social' },
    { term: 'prevalence', say: 'PREV-uh-lens', def: 'All existing cases at a time.', lesson: 'social' },
    { term: 'medicalization', say: 'med-ih-kul-ih-ZAY-shun', def: 'Defining a condition as medical.', lesson: 'social' },
    { term: 'Parsons', say: 'PAR-sunz', def: 'Talcott Parsons, who described the sick role.', lesson: 'social' },
    { term: 'Geronimus', say: 'juh-RON-ih-mus', def: 'Arline Geronimus, who described weathering.', lesson: 'social' },
    { term: 'Medicaid', say: 'MED-ih-kayd', def: 'Health insurance for low-income people.', lesson: 'care' },
    { term: 'Medicare', say: 'MED-ih-kair', def: 'Health insurance for people 65+.', lesson: 'care' },
    { term: 'epidemiological transition', say: 'ep-ih-dee-mee-uh-LOJ-ih-kul tran-ZISH-un', def: 'Shift from infectious to chronic disease.', lesson: 'care' },
  ],
}, more);
