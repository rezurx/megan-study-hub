// Unit 10: Race and Ethnicity (Benokraitis SOC 7e ch. 10; OpenStax 3e ch. 11).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/race.js';

const concepts = {
  id: 'concepts',
  title: 'Race, ethnicity, prejudice and discrimination',
  summary: 'Race is a social construct with very real consequences. Prejudice is an attitude; discrimination is an action.',
  objectives: [
    'Distinguish race and ethnicity and explain race as a social construction.',
    'Define minority group and dominant group.',
    'Distinguish stereotypes, prejudice and discrimination.',
    'Use Merton\'s typology of prejudice and discrimination.',
    'Distinguish individual and institutional discrimination, and explain racism.',
  ],
  sections: [
    {
      id: 'race-ethnicity',
      title: 'Race, ethnicity and minority groups',
      levels: [
        `<p>People look different: skin color, hair, eyes. Long ago, people decided some of these differences put people in different "races" and treated them better or worse. Scientists now know these groups aren't really separate in our genes, but how people treat each other because of them is very real.</p>`,
        `<ul><li><b>Race</b>: a group of people treated as distinct because of physical traits like skin color. Race is a <b>social construct</b>: the categories are created by society, not by biology, and they change over time and place.</li>
         <li><b>Ethnicity</b>: shared cultural heritage, such as language, religion, ancestry, food and traditions.</li>
         <li><b>Minority group</b>: a group that has less power and is treated unequally, regardless of its size.</li>
         <li><b>Dominant group</b>: the group with the most power and privilege (not always the largest).</li></ul>`,
        `<ul><li><b>Race</b>: a socially constructed category based on perceived physical differences. Humans share about 99.9% of their DNA, and there is more genetic variation <i>within</i> so-called races than between them. Yet race shapes life chances, so it is "real in its consequences" (Thomas theorem).</li>
         <li>Racial categories change: the U.S. Census has changed its categories nearly every decade; Irish and Italian immigrants were not always considered "white." The <b>one-drop rule</b> historically classified anyone with any Black ancestry as Black.</li>
         <li><b>Ethnicity</b>: shared culture, ancestry, language or religion. Ethnicity is often more chosen and fluid; <b>symbolic ethnicity</b> (Herbert Gans) describes later generations celebrating heritage occasionally (St. Patrick's Day) without it shaping daily life.</li>
         <li><b>Minority group</b> (Louis Wirth): distinctive traits, unequal treatment, group solidarity, ascribed membership, and usually endogamy. Women can be considered a minority group in this sense despite being half the population.</li>
         <li><b>Racial formation</b> (Michael Omi and Howard Winant): the process by which racial categories are created, transformed and destroyed through politics and institutions.</li>
         <li><b>Panethnicity</b>: grouping many ethnic groups under one label (Asian American, Hispanic or Latino).</li></ul>`,
        `<p>In medicine, race has often been used as a stand-in for genetics or social exposure, with harmful results: for example, race-based kidney function (eGFR) equations delayed transplant listing for Black patients until they were revised in 2021. Researchers now argue for measuring racism and social conditions directly instead of treating race as biology.</p>`,
      ],
      remember: 'Race = how society LABELS bodies. Ethnicity = the CULTURE you share.',
    },
    {
      id: 'prejudice',
      title: 'Prejudice, discrimination and racism',
      levels: [
        `<p>Prejudice is a mean thought or feeling about a whole group, like "those people are lazy." Discrimination is when you act on it, like not hiring someone because of their group. You can have one without the other.</p>`,
        `<ul><li><b>Stereotype</b>: an oversimplified, rigid generalization about a group.</li>
         <li><b>Prejudice</b>: a negative <b>attitude</b> toward a whole group.</li>
         <li><b>Discrimination</b>: unequal <b>treatment</b> (action) of people because of their group.</li>
         <li><b>Racism</b>: the belief that one race is superior to another, plus the practices that create racial inequality.</li>
         <li><b>Individual discrimination</b>: harmful actions by individuals.</li>
         <li><b>Institutional discrimination</b>: unequal treatment built into the normal practices of institutions like banks, schools, health care and the justice system, even when no one intends it.</li></ul>`,
        `<p><b>Merton's typology</b> (1949): prejudice (attitude) and discrimination (behavior) do not always go together.</p>
         <table><tr><th>Type</th><th>Prejudiced?</th><th>Discriminates?</th><th>Example</th></tr>
         <tr><td><b>Unprejudiced nondiscriminator</b> (all-weather liberal)</td><td>No</td><td>No</td><td>Believes in and practices equality</td></tr>
         <tr><td><b>Unprejudiced discriminator</b> (fair-weather liberal)</td><td>No</td><td>Yes</td><td>Goes along with a biased policy to fit in or keep a job</td></tr>
         <tr><td><b>Prejudiced nondiscriminator</b> (timid bigot)</td><td>Yes</td><td>No</td><td>Holds biased views but follows anti-discrimination law</td></tr>
         <tr><td><b>Prejudiced discriminator</b> (active bigot)</td><td>Yes</td><td>Yes</td><td>Acts openly on bias</td></tr></table>
         <ul><li><b>Institutional discrimination</b> examples: <b>redlining</b> (banks denying loans in Black neighborhoods), school funding tied to local property taxes, sentencing disparities, unequal pain treatment in emergency departments.</li>
         <li><b>Color-blind racism</b> (Eduardo Bonilla-Silva): claiming not to see race while supporting practices that maintain inequality.</li>
         <li><b>Implicit bias</b>: unconscious associations that can affect decisions.</li>
         <li><b>White privilege</b> (Peggy McIntosh): unearned advantages that come with being white.</li>
         <li><b>Hate crimes</b> and <b>microaggressions</b>: overt and subtle expressions of prejudice.</li></ul>
         <p><b>Explanations of prejudice</b>: <b>scapegoat theory</b> (frustrated people blame a weaker group), <b>authoritarian personality</b> (Theodor Adorno), <b>contact hypothesis</b> (Gordon Allport: equal-status contact in pursuit of common goals reduces prejudice), and conflict theory's <b>split labor market</b> (Edna Bonacich: employers pit groups of workers against each other).</p>`,
        `<p>Studies of implicit bias tests (IAT) find they predict behavior only weakly, and short trainings change test scores more than behavior; structural interventions (standardized protocols, auditing outcomes by race) tend to reduce disparities more reliably. In health care, standardized pain-management protocols have narrowed racial gaps in analgesic prescribing in some studies.</p>`,
      ],
      remember: 'Prejudice = in the Head (attitude). Discrimination = in the Hands (action).',
    },
  ],
  flashcards: [
    { front: 'Race', back: 'A socially constructed category based on perceived physical differences.' },
    { front: 'Ethnicity', back: 'Shared cultural heritage: language, religion, ancestry, traditions.' },
    { front: 'Minority group', back: 'A group with less power that faces unequal treatment, regardless of size.' },
    { front: 'Stereotype', back: 'An oversimplified, rigid generalization about a group.' },
    { front: 'Prejudice vs. discrimination', back: 'Prejudice: a negative attitude. Discrimination: unequal treatment (action).' },
    { front: 'Institutional discrimination', back: 'Unequal treatment built into the normal practices of institutions.' },
    { front: 'Merton\'s typology', back: 'Four combinations of prejudice and discrimination, e.g., the unprejudiced discriminator (fair-weather liberal).' },
    { front: 'Contact hypothesis', back: 'Allport: equal-status contact toward shared goals reduces prejudice.' },
    { front: 'Scapegoat theory', back: 'Frustrated people displace blame onto a less powerful group.' },
    { front: 'Redlining', back: 'Banks denying loans in minority neighborhoods; a form of institutional discrimination.' },
    { front: 'Symbolic ethnicity', back: 'Gans: occasional celebration of ethnic heritage without it shaping daily life.' },
  ],
};

const relations = {
  id: 'relations',
  title: 'Patterns of intergroup relations',
  summary: 'Relations between groups range from genocide to pluralism. U.S. racial and ethnic groups have different histories and outcomes.',
  objectives: [
    'Describe genocide, population transfer, internal colonialism, segregation, assimilation, amalgamation and pluralism.',
    'Summarize key historical experiences of major U.S. racial and ethnic groups.',
    'Apply functionalist, conflict and interactionist views to race and ethnicity.',
  ],
  sections: [
    {
      id: 'patterns',
      title: 'From genocide to pluralism',
      levels: [
        `<p>When groups live together, things can go very badly or pretty well. The worst is when one group tries to wipe out another. Better is when groups keep their own ways but live side by side with equal rights.</p>`,
        `<p>Patterns of intergroup relations, from most to least harmful:</p>
         <ul><li><b>Genocide</b>: the deliberate attempt to destroy a group (the Holocaust; Rwanda, 1994).</li>
         <li><b>Population transfer</b> (expulsion): forcing a group to leave (the Trail of Tears).</li>
         <li><b>Segregation</b>: physical and social separation of groups (Jim Crow laws).</li>
         <li><b>Assimilation</b>: a minority group gives up its culture and is absorbed into the dominant culture.</li>
         <li><b>Amalgamation</b> ("melting pot"): groups blend to form a new culture.</li>
         <li><b>Pluralism</b> ("salad bowl"): groups keep their distinct cultures while living together with equal rights.</li></ul>`,
        `<ul><li><b>Genocide</b>: Holocaust (about 6 million Jews and millions of others), Armenian genocide, Cambodia, Rwanda; the destruction of Native American populations through war, disease and policy is often discussed as genocidal.</li>
         <li><b>Population transfer</b>: <b>direct</b> (forced removal, such as the Indian Removal Act of 1830 and the Trail of Tears) or <b>indirect</b> (making life so hard people leave).</li>
         <li><b>Internal colonialism</b>: a dominant group exploits a minority within the same country (reservations; Jim Crow sharecropping).</li>
         <li><b>Segregation</b>: <b>de jure</b> (by law, as under Jim Crow until <i>Brown v. Board of Education</i>, 1954, and the Civil Rights Act, 1964) vs. <b>de facto</b> (in practice, as in today's residential segregation).</li>
         <li><b>Assimilation</b>: <b>cultural</b> (adopting language and customs) and <b>structural</b> (entering institutions, neighborhoods, intermarriage). Formula: A + B + C = A.</li>
         <li><b>Amalgamation</b> (melting pot): A + B + C = D.</li>
         <li><b>Pluralism</b> (multiculturalism): A + B + C = A + B + C. Switzerland is often cited.</li></ul>
         <p><b>U.S. groups, briefly</b>: <b>Native Americans</b> (conquest, broken treaties, boarding schools, reservations; high poverty, but growing sovereignty); <b>African Americans</b> (slavery, Jim Crow, the Great Migration, the civil rights movement; persistent wealth gaps); <b>Latinos</b> (the largest U.S. minority; diverse national origins); <b>Asian Americans</b> (Chinese Exclusion Act of 1882, Japanese American internment during World War II, the misleading <b>model minority</b> stereotype); <b>white ethnics</b> (Irish, Italian, Polish and other immigrants who faced discrimination before being absorbed into "whiteness"); <b>Middle Eastern and North African Americans</b> (increased discrimination after 9/11).</p>
         <p><b>Perspectives</b>: functionalists note that prejudice can strengthen in-group solidarity but is dysfunctional overall; conflict theorists stress economic exploitation and the split labor market; interactionists study how racial meanings are created in everyday interaction and the contact hypothesis.</p>`,
        `<p>The "model minority" stereotype hides large differences among Asian American groups (for example, high poverty among some Southeast Asian refugee communities) and has been used to dismiss other groups' claims about discrimination. Demographers project the U.S. will become "majority-minority" in the 2040s, but sociologists like Richard Alba caution that rising intermarriage and mixed-race identification make such projections depend heavily on how categories are drawn.</p>`,
      ],
      remember: 'Assimilation A+B+C=A. Melting pot A+B+C=D. Pluralism (salad bowl) A+B+C=A+B+C.',
    },
  ],
  flashcards: [
    { front: 'Genocide', back: 'The deliberate attempt to destroy a racial, ethnic, national or religious group.' },
    { front: 'Population transfer', back: 'Forcing a minority group to leave an area (e.g., the Trail of Tears).' },
    { front: 'De jure vs. de facto segregation', back: 'De jure: required by law. De facto: exists in practice without law.' },
    { front: 'Assimilation', back: 'A minority group gives up its culture and is absorbed into the dominant one (A+B+C=A).' },
    { front: 'Amalgamation', back: 'Groups blend into a new culture, the "melting pot" (A+B+C=D).' },
    { front: 'Pluralism', back: 'Groups keep distinct cultures with equal rights, the "salad bowl" (A+B+C=A+B+C).' },
    { front: 'Internal colonialism', back: 'A dominant group exploits a minority within the same society.' },
    { front: 'Model minority stereotype', back: 'Portraying Asian Americans as uniformly successful, hiding real disadvantages.' },
    { front: 'Split labor market', back: 'Bonacich: employers pit groups of workers against each other, fueling prejudice.' },
  ],
};

const questions = [
  // concepts
  mc('c1', 'concepts', 1, 'Scientists say that "races" are...', ['ideas people created, though they have real effects', 'completely separate in our genes', 'the same as nationality', 'set by blood type'], 0, 'Race is a social construct with real consequences.'),
  mc('c2', 'concepts', 2, 'Shared cultural heritage such as language, religion and traditions is...', ['ethnicity', 'race', 'class', 'gender'], 0, 'Ethnicity is cultural; race is based on perceived physical traits.'),
  mc('c3', 'concepts', 2, 'A negative attitude toward an entire group is...', ['prejudice', 'discrimination', 'assimilation', 'pluralism'], 0, 'Prejudice is an attitude; discrimination is an action.'),
  mc('c4', 'concepts', 2, 'In sociology, a minority group is defined mainly by...', ['having less power and facing unequal treatment', 'being smaller in number', 'being recent immigrants', 'speaking another language'], 0, 'Power, not size, defines minority status.'),
  mc('c5', 'concepts', 3, 'A landlord refuses to rent to a qualified family because they are Hispanic. This is...', ['discrimination', 'prejudice only', 'pluralism', 'symbolic ethnicity'], 0, 'Refusing to rent is an action, so it is discrimination.', ['apply']),
  mc('c6', 'concepts', 3, 'A manager personally believes in equality but goes along with his company\'s unwritten rule not to promote Black employees, to keep his job. In Merton\'s typology he is an...', ['unprejudiced discriminator (fair-weather liberal)', 'prejudiced nondiscriminator (timid bigot)', 'all-weather liberal', 'active bigot'], 0, 'No prejudice, but discriminatory behavior.', ['apply']),
  mc('c7', 'concepts', 3, 'A person privately holds negative views about immigrants but follows the law and treats immigrant customers fairly. Merton calls this a...', ['prejudiced nondiscriminator (timid bigot)', 'unprejudiced discriminator', 'all-weather liberal', 'active bigot'], 0, 'Prejudice without discriminatory action.', ['apply']),
  mc('c8', 'concepts', 3, 'For decades, banks refused mortgages in mostly Black neighborhoods regardless of applicants\' credit. This practice, called redlining, is an example of...', ['institutional discrimination', 'individual prejudice only', 'pluralism', 'amalgamation'], 0, 'Discrimination built into institutional practices.', ['apply']),
  mc('c9', 'concepts', 3, 'Schools funded by local property taxes give students in poor, mostly minority neighborhoods fewer resources, even though no one intends to discriminate. This is...', ['institutional discrimination', 'scapegoating', 'symbolic ethnicity', 'assimilation'], 0, 'Institutional discrimination can occur without intent.', ['apply']),
  mc('c10', 'concepts', 3, 'After a factory closes, laid-off workers blame immigrants for "taking jobs." This fits...', ['scapegoat theory', 'the contact hypothesis', 'pluralism', 'symbolic ethnicity'], 0, 'Frustration is displaced onto a less powerful group.', ['apply']),
  mc('c11', 'concepts', 3, 'Allport\'s contact hypothesis says prejudice is reduced when groups...', ['interact as equals while working toward shared goals', 'are kept apart', 'compete for scarce jobs', 'learn about each other only from media'], 0, 'Equal status and common goals are key conditions.'),
  mc('c12', 'concepts', 3, 'A fourth-generation Irish American celebrates St. Patrick\'s Day but otherwise has little connection to Irish culture. Gans would call this...', ['symbolic ethnicity', 'assimilation reversed', 'internal colonialism', 'panethnicity'], 0, 'Symbolic ethnicity is occasional, voluntary heritage.', ['apply']),
  sata('c13', 'concepts', 3, 'Which statements about race are supported by sociological and genetic research? Select all that apply.', ['there is more genetic variation within racial groups than between them', 'racial categories change over time', 'race affects life chances', 'races are distinct biological species'], [0, 1, 2], 'Race is socially constructed but consequential.'),
  mc('c14', 'concepts', 2, 'Unearned advantages that come with being white are called...', ['white privilege', 'symbolic ethnicity', 'pluralism', 'the model minority'], 0, 'Peggy McIntosh popularized the term.'),
  mc('c15', 'concepts', 4, 'Race-based kidney function equations were revised in 2021 because...', ['they treated race as biology and delayed care for Black patients', 'they were too expensive', 'they were never used', 'they overestimated disease in white patients'], 0, 'Using race as a biological variable produced harmful disparities.'),
  // relations
  mc('r1', 'relations', 1, 'Groups keeping their own cultures while living side by side with equal rights is...', ['pluralism', 'genocide', 'segregation', 'expulsion'], 0, 'Pluralism is the "salad bowl."'),
  mc('r2', 'relations', 2, 'The deliberate attempt to destroy an entire group is...', ['genocide', 'segregation', 'assimilation', 'amalgamation'], 0, 'Genocide is the most extreme pattern.'),
  mc('r3', 'relations', 2, 'The forced removal of the Cherokee on the Trail of Tears is an example of...', ['population transfer', 'pluralism', 'amalgamation', 'symbolic ethnicity'], 0, 'Population transfer forces a group to leave.'),
  mc('r4', 'relations', 3, 'Jim Crow laws requiring separate schools and water fountains were...', ['de jure segregation', 'de facto segregation', 'amalgamation', 'pluralism'], 0, 'De jure means by law.'),
  mc('r5', 'relations', 3, 'Today, many neighborhoods remain largely racially separate even though no law requires it. This is...', ['de facto segregation', 'de jure segregation', 'genocide', 'pluralism'], 0, 'De facto segregation exists in practice.', ['apply']),
  mc('r6', 'relations', 3, 'An immigrant family stops speaking their native language at home, changes their names and adopts American customs completely. This is...', ['assimilation', 'pluralism', 'amalgamation', 'segregation'], 0, 'Assimilation means being absorbed into the dominant culture.', ['apply']),
  mc('r7', 'relations', 3, 'Which formula describes the "melting pot" (amalgamation)?', ['A + B + C = D', 'A + B + C = A', 'A + B + C = A + B + C', 'A - B = C'], 0, 'Amalgamation blends groups into something new.'),
  mc('r8', 'relations', 3, 'A city where Chinese, Mexican and Somali communities keep their own languages, festivals and schools while sharing equal rights reflects...', ['pluralism', 'assimilation', 'segregation', 'internal colonialism'], 0, 'Pluralism keeps distinct cultures with equal standing.', ['apply']),
  mc('r9', 'relations', 3, 'During World War II, the U.S. government forced about 120,000 people of Japanese ancestry into camps. This was...', ['internment, a form of population transfer and segregation', 'pluralism', 'amalgamation', 'symbolic ethnicity'], 0, 'Japanese Americans were forcibly removed and confined.'),
  mc('r10', 'relations', 3, 'The Supreme Court decision that ruled school segregation unconstitutional was...', ['Brown v. Board of Education (1954)', 'Plessy v. Ferguson (1896)', 'Obergefell v. Hodges (2015)', 'Lawrence v. Texas (2003)'], 0, 'Brown overturned "separate but equal" in schools.'),
  mc('r11', 'relations', 3, 'Employers hire immigrant workers at lower wages, and native-born workers blame the immigrants rather than the employers. Bonacich would call this...', ['a split labor market', 'the contact hypothesis', 'symbolic ethnicity', 'pluralism'], 0, 'Conflict theory: employers benefit from dividing workers.', ['apply']),
  mc('r12', 'relations', 3, 'The "model minority" stereotype is criticized because it...', ['hides real disadvantages within Asian American groups and is used to dismiss discrimination', 'is always accurate', 'only applies to European immigrants', 'reduces discrimination'], 0, 'It masks diversity and inequality within Asian American communities.'),
  mc('r13', 'relations', 2, 'The largest minority group in the U.S. today is...', ['Latinos (Hispanics)', 'Asian Americans', 'Native Americans', 'Arab Americans'], 0, 'Latinos are the largest U.S. minority group.'),
  mc('r14', 'relations', 4, 'Richard Alba cautions that "majority-minority" projections for the U.S. depend heavily on...', ['how mixed-race people and intermarriage are categorized', 'birth rates only', 'immigration law only', 'the economy'], 0, 'Category boundaries shape the projections.'),
  mc('r15', 'relations', 1, 'Making a group live in separate neighborhoods and go to separate schools is...', ['segregation', 'pluralism', 'friendship', 'amalgamation'], 0, 'Segregation separates groups.'),
];

export default extend({
  id: 'race',
  title: 'Race and Ethnicity',
  intro: 'Why race is a social construct with real effects, how prejudice and discrimination differ, the patterns of relations between groups, and the histories of major U.S. groups.',
  lessons: [concepts, relations],
  questions,
  glossary: [
    { term: 'ethnicity', say: 'eth-NIS-ih-tee', def: 'Shared cultural heritage.', lesson: 'concepts' },
    { term: 'prejudice', say: 'PREJ-uh-dis', def: 'A negative attitude toward a group.', lesson: 'concepts' },
    { term: 'discrimination', say: 'dih-skrim-ih-NAY-shun', def: 'Unequal treatment of a group.', lesson: 'concepts' },
    { term: 'stereotype', say: 'STAIR-ee-oh-type', def: 'An oversimplified generalization about a group.', lesson: 'concepts' },
    { term: 'Bonilla-Silva', say: 'boh-NEE-yuh SIL-vuh', def: 'Eduardo Bonilla-Silva, who described color-blind racism.', lesson: 'concepts' },
    { term: 'genocide', say: 'JEN-uh-side', def: 'Deliberate destruction of a group.', lesson: 'relations' },
    { term: 'assimilation', say: 'uh-sim-uh-LAY-shun', def: 'Absorption into the dominant culture.', lesson: 'relations' },
    { term: 'amalgamation', say: 'uh-mal-guh-MAY-shun', def: 'Blending of groups into a new culture.', lesson: 'relations' },
    { term: 'pluralism', say: 'PLOOR-uh-liz-um', def: 'Distinct groups coexisting with equal rights.', lesson: 'relations' },
    { term: 'de jure', say: 'dee JOOR-ee', def: 'By law.', lesson: 'relations' },
    { term: 'de facto', say: 'dee FAK-toh', def: 'In practice, not by law.', lesson: 'relations' },
  ],
}, more);
