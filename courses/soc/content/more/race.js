// Build-out for Unit 10: Race and Ethnicity. Written fresh for this app; nothing copied from the textbook.
import { mc, sata } from '../helpers.js';

const theories = {
  id: 'race-theories',
  title: 'Theories of race and ethnicity',
  levels: [
    `<p>Sociologists ask why groups get treated unfairly. Some say unfairness keeps a few people on top. Some look at how everyday words and labels make people seem "different." Both help explain what we see.</p>`,
    `<ul><li><b>Functionalism</b>: shared culture and assimilation help society run smoothly; discrimination is <b>dysfunctional</b> because it wastes talent and causes conflict.</li>
     <li><b>Conflict theory</b>: dominant groups benefit from racial inequality (cheaper labor, better jobs, more wealth), so they keep it in place.</li>
     <li><b>Symbolic interactionism</b>: race is created and kept alive in everyday interaction, through labels, stereotypes and the way people define situations.</li>
     <li><b>Critical race theory</b>: racism is built into laws and institutions, not just individual attitudes.</li></ul>`,
    `<table><tr><th>Perspective</th><th>Key question</th><th>Example</th></tr>
     <tr><td><b>Functionalist</b></td><td>How does racial inequality help or hurt the social system?</td><td>Discrimination is dysfunctional: it limits the labor pool and fuels unrest. Ethnic communities can be functional, giving newcomers jobs and support.</td></tr>
     <tr><td><b>Conflict</b></td><td>Who benefits?</td><td>Split labor market (Bonacich); internal colonialism; wealth gaps passed down through generations.</td></tr>
     <tr><td><b>Symbolic interactionist</b></td><td>How is race given meaning?</td><td>The <b>contact hypothesis</b>; labeling; the Thomas theorem; "doing" race in daily interaction.</td></tr>
     <tr><td><b>Feminist / intersectional</b></td><td>How do race, class and gender combine?</td><td><b>Intersectionality</b> (Kimberle Crenshaw): Black women face discrimination that is not simply the sum of racism and sexism.</td></tr></table>
     <p><b>W. E. B. Du Bois</b> described <b>double consciousness</b>: the sense of seeing yourself through the eyes of a society that looks down on you. <b>Critical race theory</b> (Derrick Bell and others) argues that racism is ordinary and embedded in law and policy.</p>`,
    `<p>The racial wealth gap is a strong test case for these theories. Median white household wealth is several times median Black household wealth, a gap far larger than the income gap. Conflict and critical race scholars trace it to policies such as redlining, unequal access to the GI Bill and exclusion from early Social Security, which blocked home ownership, the main source of middle-class wealth, for generations.</p>`,
  ],
  remember: 'Functionalist: does it WORK? Conflict: who WINS? Interactionist: what does it MEAN?',
};

const groupsUS = {
  id: 'groups-us',
  title: 'Racial and ethnic groups in the United States',
  summary: 'Each major group has a distinct history of immigration, conquest or enslavement that still shapes its life chances today.',
  objectives: [
    'Describe key events in the histories of Native Americans and African Americans.',
    'Describe the diversity within Latino and Asian American populations.',
    'Explain the experiences of Middle Eastern Americans and white ethnics.',
    'Describe major U.S. immigration laws and current immigration patterns.',
  ],
  sections: [
    {
      id: 'native-black',
      title: 'Native Americans and African Americans',
      levels: [
        `<p>Native Americans lived here first, and they lost most of their land when Europeans came. African Americans were brought here as slaves. Even after slavery ended, unfair laws kept them apart from white Americans for about 100 more years.</p>`,
        `<ul><li><b>Native Americans</b>: hundreds of distinct nations. Lost land and lives through war, disease and forced removal, such as the <b>Trail of Tears</b> (1830s). Many live on reservations with high poverty, but tribal sovereignty and cultural revival are growing.</li>
         <li><b>African Americans</b>: brought by force through the slave trade. After emancipation (1863) and the end of the Civil War, <b>Jim Crow laws</b> enforced segregation in the South. The <b>civil rights movement</b> of the 1950s and 1960s won the Civil Rights Act (1964) and Voting Rights Act (1965).</li></ul>`,
        `<ul><li><b>Native Americans</b>: the Indian Removal Act (1830) forced eastern nations west. Boarding schools in the late 1800s and 1900s tried to erase Native languages and cultures ("kill the Indian, save the man"), a form of forced assimilation. Native Americans became citizens only in 1924. Today they face high rates of poverty, diabetes and unemployment, yet many nations run their own governments, schools and businesses.</li>
         <li><b>African Americans</b>: about 400,000 enslaved Africans were brought directly to what became the U.S. <i>Plessy v. Ferguson</i> (1896) allowed "separate but equal"; <i>Brown v. Board of Education</i> (1954) struck it down in schools. The <b>Great Migration</b> moved millions from the rural South to northern and western cities between about 1910 and 1970. Gaps in wealth, incarceration and health persist.</li></ul>`,
        `<p>Black-white differences in life expectancy and infant mortality persist even after controlling for income and education; for example, college-educated Black women have higher infant mortality than white women without a high school diploma in several studies. Researchers point to chronic stress from discrimination ("weathering," Arline Geronimus) and to residential segregation that concentrates environmental hazards.</p>`,
      ],
      remember: 'Native Americans: conquered and removed. African Americans: enslaved, then segregated by law (Jim Crow).',
    },
    {
      id: 'latino-asian',
      title: 'Latinos, Asian Americans, Middle Eastern Americans and white ethnics',
      levels: [
        `<p>Latinos and Asian Americans come from many different countries, each with its own language, food and history. Lumping them all together hides how different they are.</p>`,
        `<ul><li><b>Latinos (Hispanics)</b>: the largest U.S. minority, about one in five Americans. Largest groups: Mexican Americans, Puerto Ricans (U.S. citizens since 1917), Cubans and Salvadorans. "Hispanic" is an ethnicity; Latinos can be of any race.</li>
         <li><b>Asian Americans</b>: the fastest-growing group. Chinese, Indian, Filipino, Vietnamese, Korean and Japanese Americans differ widely in income and education.</li>
         <li><b>Middle Eastern and North African (MENA) Americans</b>: often faced suspicion and hate crimes after 9/11.</li>
         <li><b>White ethnics</b>: descendants of Irish, Italian, Polish and other European immigrants who once faced discrimination but were later accepted as "white."</li></ul>`,
        `<ul><li><b>Latinos</b>: Mexican Americans include families who lived in the Southwest before it became U.S. territory in 1848. Cuban Americans who arrived after 1959 were often middle class and settled in Miami, giving them higher average incomes than other Latino groups.</li>
         <li><b>Asian Americans</b>: the <b>Chinese Exclusion Act (1882)</b> was the first U.S. law to ban immigration by nationality. Japanese Americans were interned in World War II. Averages hide big gaps: Indian Americans have very high median incomes, while Hmong and Burmese Americans have high poverty rates.</li>
         <li><b>MENA Americans</b>: officially classified as "white" on the census for decades, which made their disadvantages hard to measure. A separate MENA category was approved for federal forms in 2024.</li>
         <li><b>White ethnics</b>: the Irish faced "No Irish Need Apply" signs; Italians were stereotyped as criminals. Over generations they assimilated, an example of how the boundaries of "whiteness" move.</li></ul>`,
        `<p>Pan-ethnic labels such as "Asian American" and "Latino" became political tools: groups with different languages and histories organized together to gain representation (Yen Le Espiritu). At the same time, disaggregated data show that combined averages can hide groups with serious health and economic needs.</p>`,
      ],
      remember: 'Big labels hide big differences. "Latino" and "Asian American" each cover dozens of national groups.',
    },
    {
      id: 'immigration',
      title: 'Immigration to the United States',
      levels: [
        `<p>People move to the U.S. to find work, be safe or join family. The rules about who can come in have changed a lot over the years.</p>`,
        `<ul><li><b>Push factors</b> drive people out of a country (war, poverty). <b>Pull factors</b> draw them in (jobs, family, freedom).</li>
         <li>Early laws favored Northern and Western Europeans. The <b>Immigration Act of 1924</b> set national quotas that sharply limited Southern and Eastern Europeans and banned most Asians.</li>
         <li>The <b>Immigration and Nationality Act of 1965</b> ended national quotas and favored family reunification and skills. Since then most immigrants have come from Latin America and Asia.</li></ul>`,
        `<ul><li>About 14% of U.S. residents today were born in another country, close to the record share of the early 1900s.</li>
         <li><b>Assimilation</b> research: classic theory expected steady assimilation across generations. <b>Segmented assimilation</b> (Alejandro Portes and Min Zhou) finds paths differ: some second-generation youth move up, some move into poverty, and some keep strong ethnic ties that help them succeed.</li>
         <li><b>Transnationalism</b>: immigrants keep active ties to their home countries through money sent home (<b>remittances</b>), travel and social media.</li>
         <li><b>Undocumented immigrants</b> (roughly 11 million or more) face limited rights; DACA (2012) protected some who arrived as children.</li></ul>`,
        `<p>Research on immigration and crime consistently finds immigrants, including undocumented immigrants, have lower incarceration rates than native-born Americans. Economists debate wage effects: most studies find small effects on average native wages, with possible short-term costs for workers without a high school diploma and gains for the economy overall.</p>`,
      ],
      remember: '1924 = quotas that favored Europe. 1965 = quotas ended, opening the door to Latin America and Asia.',
    },
  ],
  flashcards: [
    { front: 'Trail of Tears', back: 'Forced removal of the Cherokee and other nations west in the 1830s.' },
    { front: 'Jim Crow laws', back: 'Southern laws that enforced racial segregation after Reconstruction.' },
    { front: 'Plessy v. Ferguson (1896)', back: 'Supreme Court ruling that allowed "separate but equal."' },
    { front: 'Great Migration', back: 'Movement of millions of Black Americans from the rural South to northern and western cities, about 1910 to 1970.' },
    { front: 'Chinese Exclusion Act (1882)', back: 'First U.S. law to ban immigration by a specific nationality.' },
    { front: 'Immigration and Nationality Act of 1965', back: 'Ended national-origin quotas; favored family reunification and skills.' },
    { front: 'Segmented assimilation', back: 'Portes and Zhou: children of immigrants follow different paths: upward, downward, or upward while keeping ethnic ties.' },
    { front: 'Push and pull factors', back: 'Push: reasons to leave a country. Pull: reasons to move to a new one.' },
    { front: 'Remittances', back: 'Money immigrants send to family in their home country.' },
    { front: 'White ethnics', back: 'Descendants of European immigrants (Irish, Italian, Polish) once treated as outsiders, later accepted as white.' },
  ],
};

export default {
  sections: { relations: [theories] },
  flashcards: {
    relations: [
      { front: 'Intersectionality', back: 'Crenshaw: race, class and gender combine to create distinct experiences of disadvantage.' },
      { front: 'Double consciousness', back: 'Du Bois: seeing yourself through the eyes of a society that looks down on you.' },
      { front: 'Critical race theory', back: 'Racism is ordinary and built into laws and institutions, not just individual attitudes.' },
    ],
  },
  lessons: [groupsUS],
  questions: [
    mc('k1', 'relations', 2, 'Which perspective asks "who benefits?" from racial inequality?', ['conflict theory', 'functionalism', 'symbolic interactionism', 'exchange theory'], 0, 'Conflict theory focuses on power and who gains.'),
    mc('k2', 'relations', 3, 'A functionalist would argue that racial discrimination is...', ['dysfunctional, because it wastes talent and creates conflict', 'necessary for social order', 'only a matter of individual meanings', 'caused by capitalists alone'], 0, 'Functionalists note discrimination\'s costs to the whole system.'),
    mc('k3', 'relations', 3, 'A Black woman is passed over for jobs that hire white women and Black men. Her experience is best captured by...', ['intersectionality', 'symbolic ethnicity', 'amalgamation', 'the contact hypothesis'], 0, 'Crenshaw: overlapping identities produce distinct discrimination.', ['apply']),
    mc('k4', 'relations', 3, 'Du Bois\'s idea of "double consciousness" refers to...', ['seeing yourself through the eyes of a society that devalues you', 'speaking two languages', 'holding two jobs', 'belonging to two religions'], 0, 'Du Bois described this in The Souls of Black Folk.'),
    mc('k5', 'groups-us', 2, 'Laws in the South that enforced segregation after Reconstruction were called...', ['Jim Crow laws', 'Black Codes of 1964', 'the Voting Rights Act', 'the Dawes Act'], 0, 'Jim Crow laws lasted until the civil rights era.'),
    mc('k6', 'groups-us', 2, 'The first U.S. law to ban immigration by a specific nationality was the...', ['Chinese Exclusion Act (1882)', 'Immigration Act of 1965', 'DREAM Act', 'Civil Rights Act'], 0, 'It targeted Chinese laborers.'),
    mc('k7', 'groups-us', 3, 'The Immigration and Nationality Act of 1965...', ['ended national-origin quotas and favored family reunification', 'set strict quotas favoring Northern Europe', 'banned all Asian immigration', 'created the Trail of Tears'], 0, 'It shifted immigration toward Latin America and Asia.'),
    mc('k8', 'groups-us', 3, 'Native American children were sent to boarding schools where they were forbidden to speak their languages. This was an example of...', ['forced assimilation', 'pluralism', 'amalgamation', 'symbolic ethnicity'], 0, 'The goal was to erase Native cultures.', ['apply']),
    mc('k9', 'groups-us', 3, 'A family leaves El Salvador because of gang violence and moves to Houston where cousins can help them find work. The violence and the cousins are, in order...', ['a push factor and a pull factor', 'a pull factor and a push factor', 'two push factors', 'two pull factors'], 0, 'Push factors drive people out; pull factors draw them in.', ['apply']),
    mc('k10', 'groups-us', 3, 'Two daughters of Vietnamese immigrants grow up in the same city. One stays close to her ethnic community and earns a pharmacy degree; the other drops out and struggles. Portes and Zhou would call this...', ['segmented assimilation', 'amalgamation', 'internal colonialism', 'de jure segregation'], 0, 'The second generation can follow different paths.', ['apply']),
    mc('k11', 'groups-us', 3, 'Why do Cuban Americans have higher average incomes than many other Latino groups?', ['many early arrivals after 1959 were middle class and professionals', 'they arrived before 1848', 'they are not U.S. citizens', 'they were exempt from all discrimination'], 0, 'Class background at arrival shaped their outcomes.'),
    mc('k12', 'groups-us', 2, 'Puerto Ricans are...', ['U.S. citizens by birth since 1917', 'undocumented immigrants', 'a racial category', 'not counted as Latino'], 0, 'Puerto Rico is a U.S. territory.'),
    mc('k13', 'groups-us', 3, 'Over generations, Irish and Italian Americans went from facing discrimination to being considered "white." This shows that...', ['racial boundaries are socially constructed and change', 'race is biological', 'discrimination never affected Europeans', 'assimilation is impossible'], 0, 'The boundaries of whiteness have shifted.'),
    mc('k14', 'groups-us', 3, 'A Filipino immigrant nurse sends part of every paycheck to her parents in Manila and video-calls them daily. This illustrates...', ['transnationalism and remittances', 'segmented assimilation downward', 'amalgamation', 'expulsion'], 0, 'Transnational ties keep immigrants connected to home.', ['apply']),
    sata('k15', 'groups-us', 3, 'Which statements about Asian Americans are accurate? Select all that apply.', ['they include many national groups with very different incomes', 'Japanese Americans were interned during World War II', 'some groups, such as Hmong Americans, have high poverty rates', 'they all share one language'], [0, 1, 2], 'Averages hide wide differences.'),
    mc('k16', 'groups-us', 4, 'Geronimus\'s "weathering" hypothesis explains Black-white health gaps through...', ['cumulative stress from discrimination wearing down the body', 'genetic differences', 'diet alone', 'lack of health insurance alone'], 0, 'Chronic stress has measurable biological effects.'),
    mc('k17', 'groups-us', 1, 'Who lived in North America before Europeans arrived?', ['Native Americans', 'Irish immigrants', 'Cuban Americans', 'Chinese railroad workers'], 0, 'Native nations were here first.'),
  ],
  glossary: [
    { term: 'intersectionality', say: 'in-ter-sek-shuh-NAL-ih-tee', def: 'Overlapping identities that combine to shape disadvantage.', lesson: 'relations' },
    { term: 'Crenshaw', say: 'KREN-shaw', def: 'Kimberle Crenshaw, who coined intersectionality.', lesson: 'relations' },
    { term: 'remittances', say: 'rih-MIT-un-siz', def: 'Money sent home by immigrants.', lesson: 'groups-us' },
    { term: 'transnationalism', say: 'trans-NASH-uh-nul-iz-um', def: 'Keeping active ties to more than one country.', lesson: 'groups-us' },
  ],
  who: [
    ['W. E. B. Du Bois', 'double consciousness among Black Americans', 'relations'],
    ['Kimberle Crenshaw', 'intersectionality', 'relations'],
    ['Edna Bonacich', 'the split labor market theory of prejudice', 'concepts'],
    ['Gordon Allport', 'the contact hypothesis', 'concepts'],
    ['Robert Merton', 'a typology of prejudice and discrimination (the fair-weather liberal)', 'concepts'],
    ['Eduardo Bonilla-Silva', 'color-blind racism', 'concepts'],
    ['Peggy McIntosh', 'white privilege as an "invisible knapsack" of unearned advantages', 'concepts'],
    ['Herbert Gans', 'symbolic ethnicity', 'concepts'],
    ['Alejandro Portes and Min Zhou', 'segmented assimilation', 'groups-us'],
  ],
};
