// Build-out for Unit 3: Culture. Written fresh for this app; nothing copied from the textbook.
import { mc, sata } from '../helpers.js';

const mediaIdentity = {
  id: 'media-identity',
  title: 'Media, cultural identity and appropriation',
  summary: 'Mass media shape what we think about and what seems normal, and cultural borrowing raises questions of respect and power.',
  objectives: [
    'Explain gatekeeping, agenda setting and cultivation theory.',
    'Describe how media representation affects groups.',
    'Distinguish cultural appreciation from cultural appropriation.',
    'Explain language debates and cultural competence.',
  ],
  sections: [
    {
      id: 'media-power',
      title: 'How media shape culture',
      levels: [
        `<p>TV shows, movies, video games and social media show us what people "should" look like and care about. If you watch a lot of scary news, the world can seem more dangerous than it really is.</p>`,
        `<ul><li><b>Mass media</b>: forms of communication that reach large audiences (TV, film, radio, newspapers, the internet, social media).</li>
         <li><b>Gatekeeping</b>: editors, producers and now algorithms decide which stories and images reach the public.</li>
         <li><b>Agenda setting</b>: media influence what issues people think are important.</li>
         <li><b>Cultivation theory</b> (George Gerbner): heavy TV viewers come to see the real world as more like TV, for example as more violent ("mean world syndrome").</li></ul>`,
        `<ul><li><b>Functionalist view</b>: media inform, entertain, socialize and bind people together through shared events.</li>
         <li><b>Conflict view</b>: a few huge corporations own most media, so content serves profits and powerful interests. The Frankfurt School (Theodor Adorno and Max Horkheimer) called popular entertainment a <b>culture industry</b> that keeps people passive.</li>
         <li><b>Feminist view</b>: media often present women narrowly and sexualize them; the <b>Bechdel test</b> asks whether a film has two women who talk to each other about something besides a man.</li>
         <li><b>Interactionist view</b>: audiences actively interpret media and use it to build identities.</li>
         <li><b>Representation</b> matters: groups shown rarely or only in stereotypes are harmed; <b>symbolic annihilation</b> (Gaye Tuchman) describes the absence of a group from media.</li>
         <li>Social media <b>algorithms</b> can create <b>filter bubbles</b> that show people mostly what they already agree with.</li></ul>`,
        `<p>Direct-to-consumer drug advertising is legal in only a few countries, including the U.S. and New Zealand. Studies find these ads increase patient requests for specific brand-name drugs, a link between media, consumer culture and medicalization.</p>`,
      ],
      remember: 'Agenda setting: media tell us what to think ABOUT. Cultivation: heavy viewing shapes what we think the world IS.',
    },
    {
      id: 'identity-borrowing',
      title: 'Cultural identity, appropriation and language',
      levels: [
        `<p>Sharing food, music and holidays from other cultures can be wonderful. But taking something sacred from another group as a costume, without respect or understanding, can hurt people.</p>`,
        `<ul><li><b>Cultural appropriation</b>: taking elements of a less powerful group\'s culture, often without understanding, credit or respect, especially for profit or fashion.</li>
         <li><b>Cultural appreciation</b>: learning about and honoring another culture, with permission, credit and respect.</li>
         <li><b>Bilingualism</b>: using two languages. About one in five U.S. residents speaks a language other than English at home.</li>
         <li><b>Cultural competence</b>: the ability to work respectfully and effectively with people from different cultures.</li></ul>`,
        `<ul><li>Appropriation debates center on <b>power</b>: a dominant group can profit from or play with a minority group\'s symbols (such as sacred headdresses as festival costumes) while that group faced punishment for the same practices.</li>
         <li><b>Language debates</b>: "English-only" laws versus bilingual education. Supporters of English-only say a shared language unifies; critics say it excludes and that bilingualism is an asset.</li>
         <li>Language is tied to identity and power: dialects such as African American English are rule-governed systems, yet speakers often face stigma.</li>
         <li><b>Code-switching</b>: shifting language, accent or behavior depending on the setting, often to fit dominant norms at school or work.</li></ul>`,
        `<p>Patients with limited English proficiency have higher rates of adverse events in hospitals. Federal civil rights rules require professional medical interpreters in facilities that receive federal funds; using family members, especially children, as interpreters raises accuracy and confidentiality problems.</p>`,
      ],
      remember: 'Appreciation asks, credits and respects. Appropriation takes.',
    },
  ],
  flashcards: [
    { front: 'Gatekeeping', back: 'Decisions by editors, producers or algorithms about what reaches the public.' },
    { front: 'Agenda setting', back: 'Media influence which issues people think are important.' },
    { front: 'Cultivation theory', back: 'Gerbner: heavy TV viewing makes the real world seem like TV, such as more violent.' },
    { front: 'Culture industry', back: 'Frankfurt School: mass entertainment as a product that keeps people passive.' },
    { front: 'Symbolic annihilation', back: 'Tuchman: a group\'s absence or trivialization in media.' },
    { front: 'Filter bubble', back: 'Algorithms showing people mostly content they already agree with.' },
    { front: 'Cultural appropriation', back: 'Taking a less powerful group\'s cultural elements without understanding, credit or respect.' },
    { front: 'Code-switching', back: 'Shifting language or behavior to fit different settings.' },
    { front: 'Cultural competence', back: 'Working respectfully and effectively with people from different cultures.' },
  ],
};

export default {
  lessons: [mediaIdentity],
  questions: [
    mc('k1', 'media-identity', 2, 'The idea that media tell us what issues to think about is...', ['agenda setting', 'cultivation theory', 'cultural lag', 'diffusion'], 0, 'Agenda setting shapes priorities.'),
    mc('k2', 'media-identity', 3, 'Grandpa watches crime shows and cable news all day and is convinced his safe suburb is dangerous. Gerbner would explain this with...', ['cultivation theory', 'agenda setting only', 'the Sapir-Whorf hypothesis', 'cultural relativism'], 0, '"Mean world syndrome."', ['apply']),
    mc('k3', 'media-identity', 3, 'A social media feed shows Jordan only political posts he already agrees with. This is a...', ['filter bubble', 'counterculture', 'folkway', 'cultural universal'], 0, 'Algorithms narrow what we see.', ['apply']),
    mc('k4', 'media-identity', 3, 'A conflict theorist analyzing media would most likely emphasize...', ['corporate ownership and profit shaping content', 'how media bind society together', 'how viewers interpret shows', 'shared national rituals'], 0, 'Conflict theory focuses on power and ownership.'),
    mc('k5', 'media-identity', 3, 'For decades, Asian American characters rarely appeared on TV, and when they did, it was mostly as stereotypes. Tuchman would call this...', ['symbolic annihilation', 'cultural leveling', 'diffusion', 'xenocentrism'], 0, 'Absence and trivialization in media.', ['apply']),
    mc('k6', 'media-identity', 3, 'A fashion brand sells sacred Native American headdresses as party costumes without permission. Critics would call this...', ['cultural appropriation', 'cultural relativism', 'diffusion only', 'multiculturalism'], 0, 'Taking sacred items without respect or credit.', ['apply']),
    mc('k7', 'media-identity', 3, 'Aaliyah speaks one way with her family and switches to a more formal style at her job interview. This is...', ['code-switching', 'culture shock', 'ethnocentrism', 'a counterculture'], 0, 'Adjusting language to the setting.', ['apply']),
    mc('k8', 'media-identity', 3, 'The Frankfurt School described mass entertainment as a "culture industry" that...', ['produces standardized products that keep people passive', 'unites people in shared values', 'is created entirely by audiences', 'has no effect on society'], 0, 'A critical (conflict) view of popular culture.'),
    mc('k9', 'media-identity', 3, 'A hospital uses a trained medical interpreter instead of a patient\'s 10-year-old son to explain a diagnosis. This reflects...', ['cultural competence and language access', 'ethnocentrism', 'cultural lag', 'the culture industry'], 0, 'Professional interpreters improve accuracy and privacy.', ['apply']),
    mc('k11', 'media-identity', 1, 'TV, movies and social media that reach lots of people are called...', ['mass media', 'folkways', 'mores', 'subcultures'], 0, 'Mass media reach large audiences.'),
    mc('k12', 'media-identity', 4, 'Direct-to-consumer drug ads are legal in only a few countries, including the U.S. Studies find they...', ['increase patient requests for specific brand-name drugs', 'have no effect on patients', 'reduce prescriptions', 'are banned in the U.S.'], 0, 'Media and consumer culture feed medicalization.'),
    sata('k10', 'media-identity', 3, 'Which are examples of gatekeeping? Select all that apply.', ['a news editor choosing the front-page story', 'a platform algorithm ranking videos', 'a producer deciding which pilot becomes a series', 'a viewer laughing at a sitcom'], [0, 1, 2], 'Gatekeepers control what reaches the public.'),
  ],
  who: [
    ['Edward Sapir and Benjamin Whorf', 'the idea that language shapes how we see reality', 'elements'],
    ['William Ogburn', 'cultural lag between material and nonmaterial culture', 'diversity'],
    ['William Graham Sumner', 'folkways, mores and ethnocentrism', 'elements'],
    ['George Gerbner', 'cultivation theory ("mean world syndrome")', 'media-identity'],
    ['Theodor Adorno and Max Horkheimer', 'the culture industry', 'media-identity'],
  ],
};
