// Build-out for Unit 6: Groups, Organizations, and Institutions. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const dynamics = {
  id: 'dynamics',
  title: 'Networks, leadership styles and classic group studies',
  summary: 'Who you know shapes what you can do, and group situations can push ordinary people to act in surprising ways.',
  objectives: [
    'Define social networks, social capital and the small-world idea.',
    'Compare authoritarian, democratic and laissez-faire leadership.',
    'Describe the Stanford prison experiment and the bystander effect.',
    'Explain social loafing and why group size matters.',
  ],
  sections: [
    {
      id: 'networks',
      title: 'Social networks and social capital',
      levels: [
        `<p>Think of all the people you know, and all the people they know. That big web is your network. Sometimes a friend of a friend helps you get a job.</p>`,
        `<ul><li><b>Social network</b>: the web of ties connecting a person to others, including people they know only indirectly.</li>
         <li><b>Small-world idea</b>: Stanley Milgram\'s letter studies suggested any two Americans are linked by about six steps ("six degrees of separation").</li>
         <li><b>Social capital</b>: the benefits that come from your relationships, such as information, support and opportunities.</li></ul>`,
        `<ul><li><b>Robert Putnam</b>, <i>Bowling Alone</i> (2000): Americans joined fewer clubs, leagues and civic groups in the late 1900s, weakening community social capital.</li>
         <li><b>Bonding social capital</b> (ties within a similar group, like family) gives support; <b>bridging social capital</b> (ties across different groups) gives access to new information and opportunities.</li>
         <li>Networks are unequal: people from wealthier families tend to have networks that lead to better jobs. Granovetter\'s <b>strength of weak ties</b> explains why acquaintances often pass on job leads that close friends don\'t have.</li>
         <li>Online networks are large but may hold many weak ties; research is mixed on whether they replace or add to face-to-face community.</li></ul>`,
        `<p>Network studies (Christakis and Fowler) found that obesity, smoking cessation and even happiness cluster in social networks, spreading up to about three degrees of separation. Critics note the difficulty of separating influence from people simply choosing similar friends (homophily).</p>`,
      ],
      remember: 'Bonding capital = Bonds within your group (support). Bridging capital = Bridges to new groups (opportunity).',
    },
    {
      id: 'classic-studies',
      title: 'Leadership styles and what happens in groups',
      levels: [
        `<p>Leaders can be bossy, can let everyone vote, or can let everyone do their own thing. And in a big crowd, people sometimes don\'t help someone in trouble because they think somebody else will.</p>`,
        `<ul><li><b>Leadership styles</b>: <b>authoritarian</b> (leader decides and gives orders), <b>democratic</b> (leader involves the group in decisions), <b>laissez-faire</b> (leader mostly lets the group run itself).</li>
         <li><b>Stanford prison experiment</b> (Philip Zimbardo, 1971): college students assigned to be "guards" and "prisoners" fell into their roles so intensely that the study was stopped after six days.</li>
         <li><b>Bystander effect</b>: the more people who witness an emergency, the less likely any one person is to help.</li></ul>`,
        `<ul><li>Authoritarian leadership works well in emergencies but can lower morale; democratic leadership boosts commitment and creativity but is slower; laissez-faire works only with highly skilled, motivated groups.</li>
         <li>The bystander effect (John Darley and Bibb Latane) is explained by <b>diffusion of responsibility</b>: each person feels less personally responsible. It was inspired by the 1964 Kitty Genovese case, though later reporting found early accounts exaggerated how many people did nothing.</li>
         <li><b>Social loafing</b>: people put in less effort in groups than alone, especially when individual work is not measured.</li>
         <li>The Stanford prison experiment is now criticized for poor controls and for guards being coached, but it remains a classic example of how roles and situations shape behavior. It also raises serious research ethics questions.</li></ul>`,
        `<p>In hospital rapid-response situations, the bystander effect is countered by assigning specific roles (team leader, compressions, airway, recorder) and using closed-loop communication, so no task depends on someone assuming another person has it covered.</p>`,
      ],
      remember: 'More bystanders, LESS help: responsibility gets spread thin.',
    },
  ],
  flashcards: [
    { front: 'Social network', back: 'The web of direct and indirect ties connecting a person to others.' },
    { front: 'Six degrees of separation', back: 'Milgram\'s small-world finding that people are linked by about six steps.' },
    { front: 'Social capital', back: 'Benefits that come from relationships: information, support, opportunity.' },
    { front: 'Bowling Alone', back: 'Putnam: declining civic participation and community social capital in the U.S.' },
    { front: 'Bonding vs. bridging social capital', back: 'Ties within similar groups (support) vs. ties across groups (new opportunities).' },
    { front: 'Authoritarian, democratic, laissez-faire', back: 'Leader decides; group decides together; leader lets group run itself.' },
    { front: 'Stanford prison experiment', back: 'Zimbardo, 1971: students assigned guard and prisoner roles acted them out so intensely the study was stopped.' },
    { front: 'Bystander effect', back: 'More witnesses means each is less likely to help (diffusion of responsibility).' },
    { front: 'Social loafing', back: 'People put in less effort in groups than when working alone.' },
  ],
};

export default {
  lessons: [dynamics],
  questions: [
    mc('k1', 'dynamics', 2, 'The benefits that come from your relationships, like job leads and support, are called...', ['social capital', 'cultural lag', 'role strain', 'oligarchy'], 0, 'Social capital comes from networks.'),
    mc('k2', 'dynamics', 3, 'Putnam\'s Bowling Alone argued that Americans...', ['have joined fewer civic groups, weakening community ties', 'spend more time in clubs than ever', 'prefer bureaucracies', 'only bowl in leagues'], 0, 'Declining civic participation.'),
    mc('k3', 'dynamics', 3, 'Diego gets a job interview through his cousin\'s coworker, someone Diego barely knows. This best illustrates...', ['bridging social capital and the strength of weak ties', 'bonding social capital', 'groupthink', 'social loafing'], 0, 'Weak, bridging ties bring new opportunities.', ['apply']),
    mc('k4', 'dynamics', 3, 'During a code blue, the charge nurse gives each person a specific task and expects quick confirmation. Which leadership style fits?', ['authoritarian', 'democratic', 'laissez-faire', 'charismatic'], 0, 'Directive leadership works well in emergencies.', ['apply']),
    mc('k5', 'dynamics', 3, 'A team leader lets highly experienced researchers set their own goals and schedules with little direction. This is...', ['laissez-faire leadership', 'authoritarian leadership', 'bureaucratic ritualism', 'groupthink'], 0, 'Hands-off leadership.', ['apply']),
    mc('k6', 'dynamics', 3, 'A man collapses on a busy sidewalk and dozens walk past, each assuming someone else will call 911. This is...', ['the bystander effect (diffusion of responsibility)', 'groupthink', 'the iron law of oligarchy', 'role exit'], 0, 'More witnesses, less individual responsibility.', ['apply']),
    mc('k7', 'dynamics', 3, 'In a group project where only one grade is given, two members do almost nothing. This is...', ['social loafing', 'the Peter principle', 'bureaucratic ritualism', 'the Hawthorne effect'], 0, 'Effort drops when individual work is not measured.', ['apply']),
    mc('k8', 'dynamics', 2, 'In Zimbardo\'s Stanford prison experiment, students assigned to be guards...', ['became abusive, and the study was stopped early', 'refused to take part', 'treated prisoners as friends', 'were actual prison guards'], 0, 'Roles and situations shaped behavior.'),
    mc('k9', 'dynamics', 3, 'Which is a major criticism of the Stanford prison experiment today?', ['weak scientific controls and possible coaching of guards', 'it had too many participants', 'it lasted too long', 'it used real prisoners'], 0, 'Methodological and ethical concerns.'),
    mc('k10', 'dynamics', 2, '"Six degrees of separation" comes from...', ['Milgram\'s small-world letter studies', 'Asch\'s line experiment', 'Weber\'s bureaucracy', 'Putnam\'s Bowling Alone'], 0, 'Milgram also did the obedience studies.'),
    sata('k11', 'dynamics', 3, 'Which are examples of bonding social capital? Select all that apply.', ['your family lending you money', 'close friends helping you move', 'your church group bringing meals after surgery', 'a stranger at a conference telling you about a job in another field'], [0, 1, 2], 'The stranger is a bridging tie.'),
    mc('k12', 'dynamics', 4, 'Christakis and Fowler\'s finding that obesity clusters in networks is hard to interpret because of...', ['homophily: people choose friends similar to themselves', 'small sample sizes only', 'the Hawthorne effect only', 'lack of any data'], 0, 'Selection vs. influence is a central debate.'),
  ],
  who: [
    ['Charles Horton Cooley', 'primary groups (and the looking-glass self)', 'groups'],
    ['Georg Simmel', 'how group size changes interaction (dyads and triads)', 'groups'],
    ['Solomon Asch', 'conformity experiments judging line lengths', 'groups'],
    ['Stanley Milgram', 'obedience to authority experiments', 'groups'],
    ['Irving Janis', 'groupthink', 'groups'],
    ['Mark Granovetter', 'the strength of weak ties', 'groups'],
    ['Max Weber', 'the ideal type of bureaucracy', 'orgs'],
    ['George Ritzer', 'McDonaldization of society', 'orgs'],
    ['Robert Michels', 'the iron law of oligarchy', 'orgs'],
    ['Robert Putnam', 'Bowling Alone and declining social capital', 'dynamics'],
    ['Philip Zimbardo', 'the Stanford prison experiment', 'dynamics'],
  ],
};
