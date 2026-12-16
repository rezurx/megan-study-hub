// Build-out for Unit 4: Socialization. Written fresh for this app; nothing copied from the textbook.
import { mc, sata } from '../helpers.js';

const classCulture = {
  id: 'class-culture-soc',
  title: 'Socialization by class, culture and race',
  levels: [
    `<p>Families teach different lessons. Some teach kids mostly to follow rules. Others teach kids to ask questions and speak up. Some families also have to teach their kids how to stay safe when people treat them unfairly.</p>`,
    `<ul><li><b>Melvin Kohn</b>: working-class parents tend to stress <b>conformity</b> (obedience, neatness), while middle-class parents stress <b>self-direction</b> (curiosity, independence), mirroring the kinds of jobs each class holds.</li>
     <li><b>Individualistic cultures</b> (like the U.S.) teach independence and personal achievement. <b>Collectivist cultures</b> (like many in East Asia and Latin America) teach loyalty and duty to the group and family.</li>
     <li><b>Racial-ethnic socialization</b>: parents of color often teach children about their heritage and how to deal with discrimination.</li></ul>`,
    `<ul><li>Kohn argued that parents prepare children for the work they expect them to do: closely supervised jobs reward obedience, while professional jobs reward independent judgment. This links to Lareau\'s <b>concerted cultivation</b> vs. <b>natural growth</b>.</li>
     <li>Many Black parents give their children "<b>the talk</b>" about how to stay safe in encounters with police, an example of preparation for bias.</li>
     <li>Children of immigrants often act as <b>language and culture brokers</b>, translating for parents at banks, schools and doctors\' offices, which can speed their maturity but add stress.</li>
     <li><b>Social media</b> is now a major agent of socialization for teens, shaping identity, body image and peer norms; research links heavy use to sleep loss and, for some, higher anxiety.</li></ul>`,
    `<p>Health behaviors are socialized too: children learn diet, exercise, smoking and help-seeking habits largely from family and peers. Professional socialization in nursing school (clinicals, mentors, the white coat or pinning ceremony) is a form of anticipatory socialization into a professional identity.</p>`,
  ],
  remember: 'Kohn: working class teaches OBEY; middle class teaches THINK FOR YOURSELF.',
};

export default {
  sections: { agents: [classCulture] },
  flashcards: {
    agents: [
      { front: 'Kohn on class and socialization', back: 'Working-class parents stress conformity; middle-class parents stress self-direction.' },
      { front: 'Individualistic vs. collectivist culture', back: 'Stress personal independence vs. loyalty and duty to the group.' },
      { front: 'Racial-ethnic socialization', back: 'Teaching children about heritage and how to handle discrimination.' },
      { front: 'Language brokering', back: 'Children of immigrants translating language and culture for their parents.' },
    ],
  },
  questions: [
    mc('k1', 'agents', 2, 'Melvin Kohn found that working-class parents tend to value ___ in children, while middle-class parents value ___.', ['conformity; self-direction', 'self-direction; conformity', 'creativity; obedience', 'wealth; status'], 0, 'Parents prepare children for the jobs they expect them to hold.'),
    mc('k2', 'agents', 3, 'A factory worker insists his son be neat, polite and obey teachers without question. Kohn would say this reflects...', ['values shaped by closely supervised work', 'concerted cultivation', 'collectivist culture only', 'the generalized other'], 0, 'Work conditions shape parenting values.', ['apply']),
    mc('k3', 'agents', 3, 'A family teaches children that their main duty is to support their parents and extended family, even over personal goals. This reflects a...', ['collectivist culture', 'individualistic culture', 'counterculture', 'total institution'], 0, 'Collectivism emphasizes group obligations.', ['apply']),
    mc('k4', 'agents', 3, 'Twelve-year-old Mateo translates for his mother at her doctor\'s appointments. This is called...', ['language brokering', 'anticipatory socialization', 'resocialization', 'role exit'], 0, 'Children of immigrants often broker language and culture.', ['apply']),
    mc('k5', 'agents', 3, 'Parents teach their Black teenage son how to respond calmly if stopped by police. This is an example of...', ['racial-ethnic socialization', 'a degradation ceremony', 'resocialization', 'the hidden curriculum'], 0, 'Preparation for bias is part of racial socialization.', ['apply']),
    mc('k6', 'agents', 3, 'Nursing students take part in clinicals, mentoring and a pinning ceremony. Sociologists call this process...', ['professional (anticipatory) socialization', 'resocialization in a total institution', 'primary socialization', 'deviance'], 0, 'Learning a future professional role.', ['apply']),
    sata('k7', 'agents', 3, 'Which are agents of socialization? Select all that apply.', ['family', 'peers', 'social media', 'the Gini coefficient'], [0, 1, 2], 'The Gini coefficient measures inequality.'),
  ],
  who: [
    ['Charles Horton Cooley', 'the looking-glass self', 'theories'],
    ['George Herbert Mead', 'the self develops through play, game and the generalized other', 'theories'],
    ['Sigmund Freud', 'id, ego and superego', 'theories'],
    ['Jean Piaget', 'four stages of cognitive development', 'theories'],
    ['Lawrence Kohlberg', 'stages of moral development', 'theories'],
    ['Carol Gilligan', 'an ethic of care in moral reasoning', 'theories'],
    ['Erik Erikson', 'eight psychosocial stages across the life course', 'theories'],
    ['Erving Goffman', 'total institutions', 'agents'],
    ['Melvin Kohn', 'class differences in parents\' values (conformity vs. self-direction)', 'agents'],
    ['Harry and Margaret Harlow', 'monkey studies on contact comfort', 'nature'],
    ['Kingsley Davis', 'studies of extremely isolated children (Anna)', 'nature'],
  ],
};
