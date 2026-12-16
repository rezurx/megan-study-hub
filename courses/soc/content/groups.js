// Unit 6: Groups, Organizations, and Institutions (Benokraitis SOC 7e ch. 6; OpenStax 3e ch. 6).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/groups.js';

const groupsLesson = {
  id: 'groups',
  title: 'Social groups and conformity',
  summary: 'Groups range from close families to huge networks. They shape who we are and can pressure us to conform.',
  objectives: [
    'Distinguish a group from an aggregate and a category.',
    'Compare primary and secondary groups, in-groups and out-groups, and reference groups.',
    'Explain how group size (dyads and triads) affects interaction.',
    'Describe social networks and the strength of weak ties.',
    'Summarize the Asch, Milgram and Zimbardo studies and the concept of groupthink.',
    'Compare instrumental and expressive leadership, and authoritarian, democratic and laissez-faire styles.',
  ],
  sections: [
    {
      id: 'group-types',
      title: 'Types of groups',
      levels: [
        `<p>Your family and best friends are a close, warm group. You care about them for who they are. Your class at school or your coworkers are a different kind of group: you are together to get something done.</p>
         <p>We also feel like "us" with our own group and sometimes see other groups as "them."</p>`,
        `<p>A <b>social group</b> is two or more people who interact and feel they belong together. Not every crowd is a group:</p>
         <ul><li>An <b>aggregate</b> is people in the same place at the same time who don't interact (people waiting at a bus stop).</li>
         <li>A <b>category</b> is people who share a trait but don't interact (all left-handed people).</li></ul>
         <p><b>Primary groups</b> (Charles Horton Cooley) are small, close and long-lasting (family, close friends). <b>Secondary groups</b> are larger, impersonal and goal-oriented (a class, a work team).</p>
         <p>An <b>in-group</b> is a group you belong to and feel loyal to ("us"). An <b>out-group</b> is a group you don't belong to and may feel competition with ("them"). A <b>reference group</b> is a group you compare yourself to or use as a standard.</p>`,
        `<table><tr><th></th><th>Primary group</th><th>Secondary group</th></tr>
         <tr><td>Size</td><td>Small</td><td>Small or large</td></tr>
         <tr><td>Relationships</td><td>Personal, emotional, lasting</td><td>Impersonal, limited, often temporary</td></tr>
         <tr><td>Purpose</td><td>Ends in themselves (expressive)</td><td>Means to an end (instrumental)</td></tr>
         <tr><td>Examples</td><td>Family, close friends</td><td>Coworkers, classmates, a union</td></tr></table>
         <ul><li><b>In-groups and out-groups</b> (William Graham Sumner): loyalty to the in-group can fuel hostility toward out-groups.</li>
         <li><b>Reference group</b> (Herbert Hyman, Merton): a group used to evaluate yourself; can be one you hope to join (new nursing students using experienced nurses as a reference group).</li>
         <li><b>Group size</b> (Georg Simmel): a <b>dyad</b> (two people) is intimate but fragile; if one leaves, the group ends. A <b>triad</b> (three) is more stable but allows coalitions and "two against one." As groups grow, they become more formal.</li>
         <li><b>Social networks</b>: webs of ties linking people. Mark Granovetter's <b>strength of weak ties</b>: acquaintances often help more with finding jobs than close friends, because they connect you to new information.</li></ul>`,
        `<p>Network research shows <b>homophily</b> (people connect with similar others) and that health behaviors spread through networks: Christakis and Fowler found obesity and smoking cessation clustered within friendship networks up to three degrees apart, though critics question how much is causal. Social capital (Robert Putnam's <i>Bowling Alone</i>) distinguishes <b>bonding</b> ties within groups from <b>bridging</b> ties across groups.</p>`,
      ],
      remember: 'PRIMARY = Personal, Permanent. SECONDARY = Specific goal, Short-term.',
    },
    {
      id: 'conformity',
      title: 'Conformity, obedience and leadership',
      levels: [
        `<p>Sometimes people go along with a group even when they know the group is wrong, just to fit in. Scientists showed this with simple tests about the lengths of lines. Other tests showed people would do things they felt were wrong just because someone in charge told them to.</p>`,
        `<ul><li><b>Solomon Asch</b> (1950s): people judged which line matched another line. When the rest of the group (secretly working for Asch) gave an obviously wrong answer, many participants went along at least once. Shows <b>conformity</b> to group pressure.</li>
         <li><b>Stanley Milgram</b> (1960s): participants were told to give what they thought were painful electric shocks to a "learner." About two-thirds went all the way to the highest level because an authority figure told them to. Shows <b>obedience</b> to authority.</li>
         <li><b>Philip Zimbardo</b> (1971, Stanford Prison Experiment): college students playing guards became abusive; stopped after six days.</li>
         <li><b>Groupthink</b> (Irving Janis): a group is so focused on agreement that members ignore problems and alternatives, leading to bad decisions.</li></ul>
         <p><b>Leaders</b> can be <b>instrumental</b> (focused on getting the task done) or <b>expressive</b> (focused on morale and harmony).</p>`,
        `<ul><li><b>Conformity</b> (Asch): about one-third of answers conformed to the wrong majority; about three-quarters of participants conformed at least once. Having even one ally who dissented sharply reduced conformity.</li>
         <li><b>Obedience</b> (Milgram): 65% of participants delivered the maximum 450-volt "shock" when an experimenter in a lab coat insisted. Obedience dropped when the authority was absent or the victim was closer.</li>
         <li><b>Stanford Prison Experiment</b> (Zimbardo): role and situation powerfully shape behavior (though later critics found guards were coached).</li>
         <li><b>Groupthink</b> (Janis): symptoms include illusion of invulnerability, pressure on dissenters, self-censorship and illusion of unanimity. Classic cases: Bay of Pigs invasion, Challenger shuttle launch. Remedies: a "devil's advocate," outside experts, encouraging dissent.</li></ul>
         <p><b>Leadership functions</b>: <b>instrumental</b> (task-oriented) vs. <b>expressive</b> (emotional, group-oriented).</p>
         <p><b>Leadership styles</b> (Kurt Lewin):</p>
         <ul><li><b>Authoritarian</b>: leader makes decisions alone; effective in emergencies (a code team leader).</li>
         <li><b>Democratic</b>: leader involves members in decisions; builds commitment.</li>
         <li><b>Laissez-faire</b>: leader gives members wide freedom; works with highly skilled, motivated members.</li></ul>`,
        `<p>Replications of Milgram (Jerry Burger, 2009, stopping at 150 volts for ethics) found obedience rates similar to the original. Gina Perry's archival work suggests Milgram's experimenters deviated from scripts and many participants doubted the shocks were real. Health care safety culture borrows from aviation's "crew resource management" to counter steep authority gradients, encouraging any team member to speak up (the "two-challenge rule").</p>`,
      ],
      remember: 'Asch = Agreeing with peers. Milgram = obeying the Man in charge. Janis = groupthink (Just agree, no dissent).',
    },
  ],
  flashcards: [
    { front: 'Social group', back: 'Two or more people who interact and share a sense of belonging.' },
    { front: 'Aggregate vs. category', back: 'Aggregate: people in the same place who don\'t interact. Category: people sharing a trait who don\'t interact.' },
    { front: 'Primary vs. secondary group', back: 'Primary: small, personal, lasting. Secondary: larger, impersonal, goal-oriented.' },
    { front: 'In-group vs. out-group', back: 'In-group: "us," a group you belong to. Out-group: "them," a group you don\'t.' },
    { front: 'Reference group', back: 'A group used as a standard to evaluate yourself.' },
    { front: 'Dyad vs. triad', back: 'Dyad: two people, intimate but fragile. Triad: three people, more stable, allows coalitions. (Simmel)' },
    { front: 'Strength of weak ties', back: 'Granovetter: acquaintances often provide new information, such as job leads.' },
    { front: 'Asch\'s experiment', back: 'People conformed to an obviously wrong group answer about line lengths.' },
    { front: 'Milgram\'s experiment', back: 'About 65% obeyed an authority figure and gave the maximum "shock."' },
    { front: 'Groupthink', back: 'Janis: pressure for agreement leads groups to ignore alternatives and make poor decisions.' },
    { front: 'Instrumental vs. expressive leader', back: 'Instrumental: focused on tasks. Expressive: focused on morale and harmony.' },
  ],
};

const orgs = {
  id: 'orgs',
  title: 'Formal organizations and bureaucracy',
  summary: 'Much of modern life runs through large, rule-bound organizations. Weber described the ideal bureaucracy; others described its problems.',
  objectives: [
    'Describe normative, coercive and utilitarian organizations.',
    'List the characteristics of Weber\'s ideal bureaucracy.',
    'Explain bureaucratic problems: alienation, ritualism, red tape, the Peter principle, Parkinson\'s law and the iron law of oligarchy.',
    'Explain McDonaldization and its four dimensions.',
    'Define social institutions.',
  ],
  sections: [
    {
      id: 'bureaucracy',
      title: 'Organizations and Weber\'s bureaucracy',
      levels: [
        `<p>Big places like hospitals, schools and the DMV run on lots of rules, job titles and paperwork. That helps them handle lots of people. But sometimes the rules get so important that people forget what the rules were for.</p>`,
        `<p>A <b>formal organization</b> is a large group set up to reach specific goals efficiently (a hospital, a university, a corporation).</p>
         <p>Amitai Etzioni described three types:</p>
         <ul><li><b>Normative</b> (voluntary): people join because they believe in the goal (a church, a volunteer group).</li>
         <li><b>Coercive</b>: people are forced to join (a prison, a locked psychiatric unit).</li>
         <li><b>Utilitarian</b>: people join for a practical reward, like pay or a degree (a job, a college).</li></ul>
         <p><b>Max Weber</b> said modern organizations become <b>bureaucracies</b> with a division of labor, a chain of command, written rules, impersonality, and hiring based on qualifications.</p>`,
        `<p><b>Etzioni's types of formal organizations</b>: normative (shared values, unpaid; the Red Cross), coercive (involuntary; prisons), utilitarian (material reward; employers, colleges).</p>
         <p><b>Weber's ideal-type bureaucracy</b> (an "ideal type" is a model of essential traits, not a judgment that it is good):</p>
         <ol><li><b>Division of labor</b> (specialization).</li>
         <li><b>Hierarchy of authority</b> (chain of command).</li>
         <li><b>Written rules and regulations</b>.</li>
         <li><b>Impersonality</b> (treat cases by rules, not personal feelings).</li>
         <li><b>Employment based on technical qualifications</b> (merit, credentials).</li>
         <li><b>Written records</b> (files, documentation).</li></ol>
         <p>Weber worried about rationalization creating an <b>iron cage</b>: efficient but dehumanizing.</p>
         <p><b>Bureaucratic problems</b></p>
         <ul><li><b>Bureaucratic alienation</b>: workers feel like cogs; clients feel like numbers.</li>
         <li><b>Goal displacement</b> and <b>bureaucratic ritualism</b> (Merton): following rules becomes more important than the goals they serve.</li>
         <li><b>Red tape</b>: excessive paperwork and procedures.</li>
         <li><b>Peter principle</b>: people are promoted until they reach their level of incompetence.</li>
         <li><b>Parkinson's law</b>: work expands to fill the time available.</li>
         <li><b>Iron law of oligarchy</b> (Robert Michels): even democratic organizations tend to end up ruled by a small elite.</li></ul>
         <p><b>Informal structure</b>: the unofficial networks, shortcuts and norms that develop inside organizations (the "grapevine").</p>`,
        `<p>Modern alternatives include flatter, team-based organizations and the Japanese model emphasizing lifetime employment and quality circles. In health care, "Lean" and "high-reliability organization" approaches try to keep bureaucratic standardization (checklists cut surgical deaths) while reducing goal displacement. Electronic health records illustrate both sides: better records, but documentation burden that can crowd out patient time.</p>`,
      ],
      remember: 'Etzioni\'s types are N-C-U: Normative (believe), Coercive (forced), Utilitarian (paid).',
    },
    {
      id: 'mcdonaldization',
      title: 'McDonaldization and social institutions',
      levels: [
        `<p>A fast-food burger tastes the same in every city, comes out fast, and costs about the same everywhere. Lots of other places now work the same way: fast, the same every time, and run by rules and machines.</p>`,
        `<p>George Ritzer's <b>McDonaldization</b> describes how the principles of fast-food restaurants spread to the rest of society:</p>
         <ul><li><b>Efficiency</b>: the fastest way to get things done.</li>
         <li><b>Calculability</b>: focus on numbers and quantity (how fast, how many) over quality.</li>
         <li><b>Predictability</b>: the same product and experience every time.</li>
         <li><b>Control</b>: through rules and technology that replace human judgment.</li></ul>
         <p><b>Social institutions</b> are the lasting structures that meet basic needs of society: family, education, religion, economy, government, health care, and the media.</p>`,
        `<p><b>McDonaldization</b> (Ritzer): an extension of Weber's rationalization. Examples beyond fast food: drive-through clinics, online degrees with standardized modules, chain retail, and timed patient visits.</p>
         <ul><li><b>Efficiency</b>: self-checkout, drive-throughs.</li>
         <li><b>Calculability</b>: emphasis on quantity (patients seen per hour, test scores).</li>
         <li><b>Predictability</b>: standardized products, scripts and procedures.</li>
         <li><b>Control through nonhuman technology</b>: automated systems, algorithms, scripted interactions.</li></ul>
         <p>Ritzer's <b>irrationality of rationality</b>: rational systems produce irrational outcomes (long lines at "fast" food; dehumanized service; customers doing unpaid work like busing tables).</p>
         <p><b>Social institutions</b>: established, enduring patterns that meet basic social needs. Functionalists see them meeting functional prerequisites (replacing members, teaching new members, producing goods, keeping order, providing purpose). Conflict theorists stress how institutions protect the advantages of powerful groups.</p>`,
        `<p>Critics say McDonaldization overlooks how workers and customers resist and personalize rationalized settings, and that standardization can be a benefit (safety protocols). Digital platforms extend the model: algorithmic management of gig workers, from route assignment to automated deactivation, is control through nonhuman technology at a new scale.</p>`,
      ],
      remember: 'McDonaldization = E-C-P-C: Efficiency, Calculability, Predictability, Control. "Every Customer Prefers Consistency."',
    },
  ],
  flashcards: [
    { front: 'Formal organization', back: 'A large secondary group organized to achieve specific goals efficiently.' },
    { front: 'Normative, coercive, utilitarian organizations', back: 'Etzioni: joined for shared values, by force, or for practical reward.' },
    { front: 'Weber\'s ideal bureaucracy', back: 'Division of labor, hierarchy, written rules, impersonality, qualification-based hiring, records.' },
    { front: 'Bureaucratic ritualism', back: 'Following rules becomes more important than the goals they serve (goal displacement).' },
    { front: 'Peter principle', back: 'People are promoted until they reach their level of incompetence.' },
    { front: 'Iron law of oligarchy', back: 'Michels: organizations tend to be ruled by a small elite.' },
    { front: 'McDonaldization', back: 'Ritzer: efficiency, calculability, predictability and control spreading through society.' },
    { front: 'Social institution', back: 'An enduring structure that meets basic social needs (family, education, religion, economy, government, health care).' },
    { front: 'Parkinson\'s law', back: 'Work expands to fill the time available for its completion.' },
  ],
};

const questions = [
  // groups
  mc('g1', 'groups', 1, 'Which is the best example of a close, caring group?', ['your family', 'strangers on a bus', 'everyone born in May', 'people in line at a store'], 0, 'Families are primary groups.'),
  mc('g2', 'groups', 2, 'People waiting at a bus stop who do not interact are an...', ['aggregate', 'primary group', 'in-group', 'organization'], 0, 'An aggregate shares a place but not interaction.'),
  mc('g3', 'groups', 2, 'Who coined the term primary group?', ['Charles Horton Cooley', 'Georg Simmel', 'Max Weber', 'Amitai Etzioni'], 0, 'Cooley called these groups "primary" because they are fundamental in forming the self.'),
  mc('g4', 'groups', 3, 'A nursing student wants to be like the experienced ICU nurses and judges her own skills by their standards. The ICU nurses are her...', ['reference group', 'out-group', 'primary group', 'aggregate'], 0, 'A reference group is a standard for self-evaluation.', ['apply']),
  mc('g5', 'groups', 3, 'Two roommates share an apartment. When a third roommate moves in, two of them start siding against the other. Simmel would say this shows that a triad...', ['allows coalitions to form', 'is less stable than a dyad', 'cannot have conflict', 'is a secondary group by definition'], 0, 'Triads permit two-against-one coalitions.', ['apply']),
  mc('g6', 'groups', 3, 'Marcus finds his new job through someone he met once at a conference, not through his close friends. This illustrates...', ['the strength of weak ties', 'groupthink', 'the iron law of oligarchy', 'role strain'], 0, 'Granovetter found acquaintances often bring new information.', ['apply']),
  mc('g7', 'groups', 2, 'In Asch\'s experiment, participants were asked to...', ['judge which of three lines matched a standard line', 'give electric shocks to a learner', 'play prison guards', 'fill out a survey about politics'], 0, 'Asch studied conformity using line judgments.'),
  mc('g8', 'groups', 3, 'About what percentage of Milgram\'s participants went all the way to the maximum shock?', ['about 65%', 'about 5%', 'about 25%', '100%'], 0, 'About two-thirds obeyed fully in the original study.'),
  mc('g9', 'groups', 3, 'A hospital committee is so eager to agree that no one mentions obvious safety concerns about a new policy, and it fails. This is...', ['groupthink', 'the strength of weak ties', 'bureaucratic alienation', 'a dyad'], 0, 'Janis described groupthink as harmful pressure toward consensus.', ['apply']),
  mc('g10', 'groups', 3, 'In Asch\'s studies, what most reduced conformity?', ['having just one other person who also dissented', 'making the group larger', 'paying participants more', 'using longer lines'], 0, 'One ally breaks the unanimous pressure.'),
  mc('g11', 'groups', 3, 'During a cardiac arrest, the code leader gives direct orders and makes quick decisions alone. This is ___ leadership, which fits emergencies.', ['authoritarian', 'democratic', 'laissez-faire', 'expressive'], 0, 'Authoritarian leaders decide alone; this can work in crises.', ['apply']),
  mc('g12', 'groups', 3, 'A team member focused on keeping morale up and smoothing conflicts is providing ___ leadership.', ['expressive', 'instrumental', 'authoritarian', 'coercive'], 0, 'Expressive leadership attends to emotions and group harmony.', ['apply']),
  sata('g13', 'groups', 3, 'Which are characteristics of primary groups? Select all that apply.', ['small size', 'personal, emotional ties', 'long-lasting relationships', 'focused on a specific task only', 'impersonal interaction'], [0, 1, 2], 'Primary groups are small, personal and enduring.'),
  mc('g14', 'groups', 2, 'Fans of one football team seeing fans of the rival team as "them" shows...', ['in-groups and out-groups', 'aggregates', 'a dyad', 'the Peter principle'], 0, 'Us versus them is the in-group/out-group distinction.'),
  mc('g15', 'groups', 4, 'Christakis and Fowler\'s network research suggested that...', ['behaviors such as smoking cessation and weight gain cluster in social networks', 'networks have no effect on health', 'only family ties matter', 'weak ties are useless'], 0, 'Health behaviors appear to spread through networks, though causation is debated.'),
  // orgs
  mc('o1', 'orgs', 1, 'Big places like hospitals run on lots of written...', ['rules', 'songs', 'jokes', 'secrets'], 0, 'Bureaucracies rely on written rules.'),
  mc('o2', 'orgs', 2, 'According to Etzioni, a prison is a ___ organization.', ['coercive', 'normative', 'utilitarian', 'voluntary'], 0, 'People do not join prisons voluntarily.'),
  mc('o3', 'orgs', 2, 'A person who volunteers at an animal shelter because she loves animals belongs to a ___ organization.', ['normative', 'coercive', 'utilitarian', 'total'], 0, 'Normative organizations are joined for shared values.', ['apply']),
  mc('o4', 'orgs', 3, 'Which is NOT one of Weber\'s characteristics of bureaucracy?', ['decisions based on personal friendship', 'division of labor', 'hierarchy of authority', 'written rules'], 0, 'Weber\'s bureaucracy is impersonal; favoritism violates it.'),
  mc('o5', 'orgs', 3, 'A clerk refuses to help a patient\'s family because one form is filled out in blue ink instead of black, even though the information is correct. This is...', ['bureaucratic ritualism', 'the Peter principle', 'groupthink', 'the strength of weak ties'], 0, 'Rules have become more important than their purpose.', ['apply']),
  mc('o6', 'orgs', 3, 'An excellent bedside nurse is promoted to manager, then to director, where she struggles badly. This illustrates...', ['the Peter principle', 'Parkinson\'s law', 'the iron law of oligarchy', 'McDonaldization'], 0, 'People rise until they reach a level where they are incompetent.', ['apply']),
  mc('o7', 'orgs', 3, 'A union founded to give workers a voice ends up run for decades by the same small group of officers. This is the...', ['iron law of oligarchy', 'Peter principle', 'Thomas theorem', 'Hawthorne effect'], 0, 'Michels argued organizations drift toward rule by a few.', ['apply']),
  mc('o8', 'orgs', 2, 'Who developed the concept of McDonaldization?', ['George Ritzer', 'Max Weber', 'Robert Michels', 'Amitai Etzioni'], 0, 'Ritzer extended Weber\'s rationalization to modern consumer society.'),
  mc('o9', 'orgs', 3, 'A clinic judges doctors mainly by how many patients they see per hour. This reflects which dimension of McDonaldization?', ['calculability', 'predictability', 'efficiency', 'control'], 0, 'Calculability emphasizes quantity over quality.', ['apply']),
  mc('o10', 'orgs', 3, 'Self-checkout lanes and automated phone menus replace human workers and judgment. This reflects which dimension of McDonaldization?', ['control through nonhuman technology', 'calculability', 'predictability', 'the iron law of oligarchy'], 0, 'Control means replacing human judgment with technology and rules.', ['apply']),
  mc('o11', 'orgs', 3, 'Weber feared that rationalization would trap people in an...', ['iron cage', 'iron law', 'iron fist', 'open system'], 0, 'The "iron cage" is efficient but dehumanizing.'),
  mc('o12', 'orgs', 2, 'Family, education, religion, the economy and government are examples of...', ['social institutions', 'aggregates', 'countercultures', 'dyads'], 0, 'Institutions are enduring structures meeting basic needs.'),
  sata('o13', 'orgs', 3, 'Which are the four dimensions of McDonaldization? Select all that apply.', ['efficiency', 'calculability', 'predictability', 'control', 'creativity'], [0, 1, 2, 3], 'Creativity is not part of Ritzer\'s model.'),
  mc('o14', 'orgs', 3, 'A college student working part-time for a paycheck and enrolled for a degree belongs to ___ organizations.', ['utilitarian', 'coercive', 'normative', 'total'], 0, 'Utilitarian organizations offer material rewards.', ['apply']),
  mc('o15', 'orgs', 4, 'Ritzer\'s "irrationality of rationality" means that...', ['rational systems can produce irrational, dehumanizing outcomes', 'bureaucracies are always efficient', 'people never follow rules', 'fast food is always healthy'], 0, 'Long "fast" food lines and dehumanized service are examples.'),
];

export default extend({
  id: 'groups',
  title: 'Groups, Organizations, and Institutions',
  intro: 'The groups that shape us, why people conform and obey, how leaders lead, and how large organizations and bureaucracies work, and fail.',
  lessons: [groupsLesson, orgs],
  questions,
  glossary: [
    { term: 'aggregate', say: 'AG-rih-gut', def: 'People in one place who do not interact.', lesson: 'groups' },
    { term: 'dyad', say: 'DY-ad', def: 'A two-person group.', lesson: 'groups' },
    { term: 'triad', say: 'TRY-ad', def: 'A three-person group.', lesson: 'groups' },
    { term: 'Simmel', say: 'ZIM-ul', def: 'Georg Simmel, who studied group size.', lesson: 'groups' },
    { term: 'Milgram', say: 'MIL-grum', def: 'Stanley Milgram, who studied obedience.', lesson: 'groups' },
    { term: 'groupthink', say: 'GROOP-think', def: 'Harmful pressure toward agreement.', lesson: 'groups' },
    { term: 'bureaucracy', say: 'byoo-ROK-ruh-see', def: 'A rule-bound, hierarchical organization.', lesson: 'orgs' },
    { term: 'oligarchy', say: 'OL-ih-gar-kee', def: 'Rule by a small elite.', lesson: 'orgs' },
    { term: 'Etzioni', say: 'et-zee-OH-nee', def: 'Amitai Etzioni, who classified formal organizations.', lesson: 'orgs' },
    { term: 'McDonaldization', say: 'mik-DON-ul-dih-ZAY-shun', def: 'Ritzer: fast-food principles spreading through society.', lesson: 'orgs' },
  ],
}, more);
