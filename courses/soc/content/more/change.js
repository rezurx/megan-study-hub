// Build-out for Unit 16: Social Change. Written fresh for this app; nothing copied from the textbook.
import { mc, sata } from '../helpers.js';

const mass = {
  id: 'mass-behavior',
  title: 'Mass behavior: rumors online, public opinion and propaganda',
  levels: [
    `<p>Sometimes lots of people who never meet start believing or doing the same thing, like sharing a scary story online. That is mass behavior.</p>`,
    `<ul><li><b>Mass behavior</b>: collective behavior among people who are spread out, not gathered in one place.</li>
     <li><b>Urban legend</b>: a story that spreads as if true, with a warning or moral ("a friend of a friend...").</li>
     <li><b>Mass hysteria</b>: widespread fear or anxiety, often based on false information.</li>
     <li><b>Public opinion</b>: the attitudes people hold on an issue. <b>Propaganda</b> is information designed to shape opinion, often by distorting facts.</li></ul>`,
    `<ul><li><b>Rumors</b> spread fastest when a topic is important and information is unclear or scarce. Social media speeds this up; false news often spreads faster and farther than true news online.</li>
     <li><b>Disaster behavior</b>: research finds panic is rarer than movies suggest. People usually help each other, and new groups form to deal with the crisis (emergent norms).</li>
     <li><b>Agenda setting</b>: the media shape what people think about, even if not what they think.</li>
     <li>Classic case: the 1938 "War of the Worlds" radio broadcast is often said to have caused mass panic, but later research suggests the panic was greatly exaggerated by newspapers.</li></ul>`,
    `<p>Health misinformation is a public health problem: false claims about vaccines spread through networks of trust, and corrections work best when they come from trusted messengers and explain why the myth is wrong rather than simply repeating it.</p>`,
  ],
  remember: 'Crowd = same place. Mass = spread out (online rumors, fads, public opinion).',
};

const newMovements = {
  id: 'new-movements',
  title: 'New social movements and online activism',
  levels: [
    `<p>Some groups work together to change things, like protecting the planet or getting fair treatment. Today, a lot of that starts on phones and social media.</p>`,
    `<ul><li><b>New social movements</b> (since the 1960s) focus on identity, quality of life and values, such as environmentalism, LGBTQ rights and animal rights, rather than just jobs and wages.</li>
     <li>Social media lets movements organize quickly (#BlackLivesMatter, #MeToo, climate strikes).</li>
     <li><b>Countermovements</b> form to oppose a movement's goals.</li></ul>`,
    `<ul><li><b>Political process theory</b> (Doug McAdam): movements succeed when <b>political opportunities</b> open, organizations exist and people feel change is possible (cognitive liberation).</li>
     <li><b>Hashtag activism</b>: critics call some of it "slacktivism," low-effort support that may not lead to change. Supporters note that online attention can lead to real-world organizing and policy change.</li>
     <li>Zeynep Tufekci argues online movements grow fast but can lack the organizational strength built by slower, older methods.</li>
     <li>The <b>civil rights movement</b> shows classic resource mobilization: Black churches, colleges and the NAACP supplied leaders, meeting spaces and money.</li></ul>`,
    `<p>Health movements, such as AIDS activism in the 1980s (ACT UP), changed how drugs are tested and approved by pushing for faster access to experimental treatments and patient voices in research.</p>`,
  ],
  remember: 'Old movements: jobs and wages. New social movements: identity, values, quality of life.',
};

const modernity = {
  id: 'modernity',
  title: 'Modernization and its critics',
  levels: [
    `<p>Long ago, most people lived in small villages where everyone knew each other. Now many of us live in big, busy places full of strangers and technology. Sociologists study what we gained and what we lost.</p>`,
    `<ul><li><b>Modernization</b>: the change from traditional, rural, small-scale life to industrial, urban, large-scale society.</li>
     <li><b>Ferdinand Tonnies</b>: from <b>Gemeinschaft</b> (close community) to <b>Gesellschaft</b> (impersonal society).</li>
     <li><b>Emile Durkheim</b>: from <b>mechanical solidarity</b> (unity from sameness) to <b>organic solidarity</b> (unity from depending on each other's different jobs).</li>
     <li><b>Max Weber</b>: modern life is increasingly <b>rationalized</b>, run by efficiency and rules.</li>
     <li><b>Karl Marx</b>: modern capitalism creates class conflict and <b>alienation</b>.</li></ul>`,
    `<ul><li><b>Mass society theory</b>: modernization weakens traditional ties and makes people feel powerless and isolated (functionalist roots).</li>
     <li><b>Class society theory</b>: modern problems come mainly from capitalism\'s inequality (conflict roots).</li>
     <li><b>Postmodernity</b>: some argue society has moved past modern faith in progress and science toward fragmented identities and constant information.</li>
     <li><b>Artificial intelligence and automation</b> raise questions about job loss, surveillance and bias built into algorithms, which Ruha Benjamin calls the "New Jim Code."</li></ul>`,
    `<p>Telehealth, electronic health records and AI-based diagnosis show both sides of modernization in medicine: they expand access and speed, yet algorithms trained on unrepresentative data have produced biased predictions, such as a widely used risk tool that underestimated Black patients\' needs because it used past spending as a proxy for illness.</p>`,
  ],
  remember: 'Durkheim: Mechanical = Matching (sameness). Organic = Organs (different parts working together).',
};

export default {
  sections: { collective: [mass], movements: [newMovements], tech: [modernity] },
  flashcards: {
    collective: [
      { front: 'Mass behavior', back: 'Collective behavior among people who are geographically spread out.' },
      { front: 'Urban legend', back: 'A false story passed on as true, often with a warning or moral.' },
      { front: 'Propaganda', back: 'Information designed to shape public opinion, often by distorting facts.' },
    ],
    movements: [
      { front: 'New social movements', back: 'Post-1960s movements focused on identity, values and quality of life.' },
      { front: 'Political process theory', back: 'McAdam: movements succeed when political opportunities open and people believe change is possible.' },
      { front: 'Countermovement', back: 'A movement organized to oppose another movement.' },
    ],
    tech: [
      { front: 'Modernization', back: 'Change from traditional, rural, small-scale life to industrial, urban society.' },
      { front: 'Mechanical vs. organic solidarity', back: 'Durkheim: unity from sameness vs. unity from interdependence of different roles.' },
      { front: 'Mass society vs. class society theory', back: 'Mass: modern life isolates people. Class: modern problems come from capitalist inequality.' },
      { front: 'Rationalization', back: 'Weber: modern life increasingly organized around efficiency, calculation and rules.' },
    ],
  },
  questions: [
    mc('k1', 'collective', 2, 'Collective behavior among people spread out in many places, such as a rumor going viral, is...', ['mass behavior', 'a crowd', 'a riot', 'a mob'], 0, 'Mass behavior does not require physical gathering.'),
    mc('k2', 'collective', 3, 'A story about a kidney theft ring spreads for years, always told about "a friend of a friend." This is an...', ['urban legend', 'fashion', 'riot', 'social movement'], 0, 'Urban legends spread as if true and carry a warning.', ['apply']),
    mc('k3', 'collective', 3, 'Research on how people actually behave in disasters finds that...', ['panic is rare and people usually help one another', 'mass panic is the normal response', 'people always flee alone', 'emergent norms never form'], 0, 'Cooperation is the common response.'),
    mc('k4', 'collective', 3, 'During a disease outbreak, a false claim about a cure spreads quickly online while official information is confusing. Rumor research predicts this because...', ['the topic is important and clear information is scarce', 'people never believe rumors', 'rumors only spread face to face', 'the claim is true'], 0, 'Importance plus ambiguity fuels rumors.', ['apply']),
    mc('k5', 'movements', 2, 'Movements since the 1960s that focus on identity and quality of life are called...', ['new social movements', 'redemptive movements', 'resistance movements', 'mass hysteria'], 0, 'Examples include environmental and LGBTQ rights movements.'),
    mc('k6', 'movements', 3, 'A group forms specifically to oppose a same-sex marriage movement. It is a...', ['countermovement', 'fad', 'revolutionary movement', 'riot'], 0, 'Countermovements oppose another movement.', ['apply']),
    mc('k7', 'movements', 3, 'McAdam\'s political process theory says movements grow when...', ['political opportunities open and people believe change is possible', 'people feel deprived, nothing else needed', 'a crowd panics', 'technology alone changes'], 0, 'Opportunity plus organization plus cognitive liberation.'),
    mc('k8', 'movements', 3, 'Black churches supplied meeting places, leaders and money to the civil rights movement. Which theory does this best illustrate?', ['resource mobilization theory', 'relative deprivation theory', 'contagion theory', 'mass society theory'], 0, 'Resources make movements possible.', ['apply']),
    mc('k9', 'movements', 3, 'A critic says liking and sharing a protest post without doing anything else is "slacktivism." The critic is questioning...', ['whether online activism leads to real change', 'resource mobilization', 'emergent norms', 'cultural lag'], 0, 'Low-effort online support may not translate to action.', ['apply']),
    mc('k10', 'tech', 2, 'Durkheim said traditional societies are held together by ___ solidarity, based on sameness.', ['mechanical', 'organic', 'rational', 'expressive'], 0, 'Modern societies have organic solidarity.'),
    mc('k11', 'tech', 3, 'In a modern hospital, surgeons, nurses, techs and billing staff depend on each other\'s different jobs. Durkheim would call this...', ['organic solidarity', 'mechanical solidarity', 'anomie', 'Gemeinschaft'], 0, 'Interdependence of specialized roles.', ['apply']),
    mc('k12', 'tech', 3, 'Which theory says modernization leaves people isolated and powerless as traditional ties weaken?', ['mass society theory', 'class society theory', 'political process theory', 'ecological modernization'], 0, 'Mass society theory has functionalist roots.'),
    mc('k13', 'tech', 3, 'An algorithm used to decide who gets extra care predicted lower need for Black patients because it used past spending as a stand-in for illness. This shows...', ['bias can be built into technology', 'technology is always neutral', 'mechanical solidarity', 'cultural relativism'], 0, 'Benjamin calls this the "New Jim Code."', ['apply']),
    sata('k14', 'tech', 3, 'Match the theorist to a description of modernization. Which pairs are correct? Select all that apply.', ['Tonnies: Gemeinschaft to Gesellschaft', 'Weber: rationalization', 'Marx: alienation under capitalism', 'Durkheim: the growth machine'], [0, 1, 2], 'The growth machine belongs to Logan and Molotch.'),
  ],
  who: [
    ['Neil Smelser', 'value-added theory of collective behavior', 'collective'],
    ['Herbert Blumer', 'four types of crowds (casual, conventional, expressive, acting)', 'collective'],
    ['Ralph Turner and Lewis Killian', 'emergent-norm theory', 'collective'],
    ['Gustave Le Bon', 'contagion theory of crowds', 'collective'],
    ['Doug McAdam', 'political process theory of social movements', 'movements'],
    ['William Ogburn', 'cultural lag', 'tech'],
    ['Ulrich Beck', 'the risk society', 'tech'],
    ['Ruha Benjamin', 'the "New Jim Code" of biased technology', 'tech'],
  ],
};
