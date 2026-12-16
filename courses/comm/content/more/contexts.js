// Unit 3, lesson 3: social identities and communicating across them.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'identities',
  title: 'Social identities and communication',
  summary: 'We each hold many social identities at once. How they combine shapes how we communicate and how others hear us.',
  objectives: [
    'Distinguish personal and social identities and explain intersectionality.',
    'Describe how identities like gender, race, age, class and ability show up in communication.',
    'Recognize microaggressions and respond in ways that keep conversation open.',
  ],
  sections: [
    {
      id: 'social-identity',
      title: 'Personal and social identities',
      levels: [
        `<p>You are many things at once. You might be a sister, a student, a Tennessean and a soccer fan, all at the same time.</p>
         <p>Each of those parts can change how you talk and how people talk to you.</p>`,
        `<p><b>Personal identity</b> is what makes you unique: your personality, likes and experiences. <b>Social identities</b> are the groups you belong to, like gender, race, ethnicity, age, religion, social class, ability, and where you are from.</p>
         <p>We do not have just one identity. <b>Intersectionality</b> means our identities overlap and work together. A young Black woman and an older white man may have very different experiences in the same hospital or classroom.</p>`,
        `<ul><li><b>Personal identity</b>: traits and experiences unique to you.</li>
         <li><b>Social identity</b> (Tajfel and Turner's social identity theory): the part of your self-concept that comes from group memberships. We sort people into <b>in-groups</b> ("us") and <b>out-groups</b> ("them") and tend to favor our in-groups.</li>
         <li><b>Avowed vs ascribed identity</b>: avowed is how you see and present yourself; ascribed is how others label you. Conflict often happens when they do not match.</li>
         <li><b>Intersectionality</b> (Kimberle Crenshaw): identities such as race, gender and class combine, so privilege and disadvantage are not simply added up but interact.</li>
         <li>Identities are <b>dynamic</b> (they change across life) and <b>salient</b> in some settings more than others. Being the only woman in a meeting makes gender more salient.</li></ul>`,
        `<p>Communication theory of identity (Hecht) locates identity in four "frames": personal, enacted (in communication), relational and communal. <b>Identity gaps</b> between frames, such as feeling one way but being treated another, predict lower satisfaction and more strained conversations.</p>
         <p>Social identity theory's minimal group studies showed in-group favoritism even when groups were assigned by coin flip, which helps explain how quickly "us vs them" framing takes hold in groups and online spaces.</p>`,
      ],
      remember: 'Avowed = what I Announce about me. Ascribed = what others Assign to me.',
    },
    {
      id: 'across-identities',
      title: 'Communicating across identities: microaggressions and allyship',
      levels: [
        `<p>Sometimes people say things that seem small but hurt, like asking someone "Where are you really from?" over and over.</p>
         <p>Good friends listen when someone says a comment hurt, and they try to do better.</p>`,
        `<p><b>Microaggressions</b> are everyday comments or actions, often unintentional, that send a negative message about someone's group. Example: telling an Asian American classmate "Your English is so good."</p>
         <p>Ways to communicate well across identities:</p>
         <ul><li>Use the names and terms people use for themselves.</li>
         <li>Listen to understand, not to defend yourself.</li>
         <li>If you hurt someone, apologize for the impact even if you did not mean it.</li>
         <li><b>Allies</b> speak up when others are treated unfairly.</li></ul>`,
        `<p><b>Microaggressions</b> (Sue and colleagues) come in three forms:</p>
         <table><tr><th>Type</th><th>Meaning</th><th>Example</th></tr>
         <tr><td>Microassault</td><td>Deliberate, often explicit</td><td>Using a slur "as a joke"</td></tr>
         <tr><td>Microinsult</td><td>Subtle put-down, often unaware</td><td>"You are so articulate" said with surprise</td></tr>
         <tr><td>Microinvalidation</td><td>Denies someone's experience</td><td>"I don't see color" or "You are being too sensitive"</td></tr></table>
         <p><b>Intent vs impact</b>: a comment can hurt even when the speaker meant well. Focusing on impact keeps the conversation productive.</p>
         <p>Responding: ask a clarifying question ("What did you mean by that?"), share impact with an I-statement, or redirect. <b>Allyship</b> means using your voice or position to support people in groups you do not belong to, such as interrupting a biased joke in a group chat.</p>
         <p>In health care, respecting <b>patient identity</b> (correct name and pronouns, interpreter use, cultural preferences) builds trust and improves outcomes.</p>`,
        `<p>Research on microaggressions is debated: critics (Lilienfeld, 2017) question how consistently people agree on what counts and how strong the causal evidence for harm is, while supporters point to links with stress and lower belonging. For communication, the practical point stands: perception matters, and perception checking plus repair keeps relationships intact.</p>
         <p>Communication accommodation theory (Unit 9) adds that over-accommodation, such as speaking loudly and slowly to an older adult, can itself feel patronizing, an identity-based misstep.</p>`,
      ],
      remember: 'Intent is what you meant; impact is what they felt. Repair focuses on impact.',
      tryIt: 'Someone says to you, "You don\'t act like a typical nursing student." Write one calm, curious reply.',
    },
  ],
  flashcards: [
    card('Personal vs social identity', 'Personal: what makes you unique. Social: the groups you belong to.'),
    card('Intersectionality', 'Identities like race, gender and class overlap and interact, shaping privilege and disadvantage (Crenshaw).'),
    card('Avowed vs ascribed identity', 'Avowed: how you see and present yourself. Ascribed: how others label you.'),
    card('In-group vs out-group', 'In-group: groups you belong to ("us"). Out-group: groups you do not ("them").'),
    card('Social identity theory', 'Tajfel and Turner: we draw part of our self-concept from group membership and favor in-groups.'),
    card('Microaggression', 'An everyday comment or action that sends a negative message about someone\'s group, often unintentionally.'),
    card('Microinvalidation', 'A microaggression that denies or dismisses someone\'s experience.'),
    card('Intent vs impact', 'What the speaker meant vs how the message affected the listener.'),
    card('Allyship', 'Using your voice or position to support people in groups you do not belong to.'),
  ],
};

export const glossary = [
  term('Intersectionality', 'How overlapping identities combine to shape experience.', 'identities'),
  term('Avowed identity', 'How you see and present yourself.', 'identities'),
  term('Ascribed identity', 'How others label or see you.', 'identities'),
  term('Microaggression', 'Everyday slight that communicates bias toward a group.', 'identities'),
];

export const questions = [
  q('i1', 'identities', 1, 'Can a person belong to many groups at once?', ['Yes, like being a student, a sister and a fan', 'No, only one group', 'Only adults can'], 0, 'We all hold many identities at once.'),
  q('i2', 'identities', 2, 'Your gender, age and religion are examples of:', ['Social identities', 'Personal quirks only', 'Channels', 'Noise'], 0, 'Social identities come from group memberships.'),
  q('i3', 'identities', 2, 'The idea that race, gender and class overlap and interact is called:', ['Intersectionality', 'Ethnocentrism', 'Polarization', 'Abstraction'], 0, 'Crenshaw coined intersectionality.'),
  q('i4', 'identities', 2, 'You see yourself as a future nurse, but a patient assumes you are a housekeeper. The patient is assigning a(n):', ['Ascribed identity', 'Avowed identity', 'Display rule', 'Feedback loop'], 0, 'Ascribed identity is what others assign to you.'),
  q('i5', 'identities', 2, 'Saying "Wow, you speak English really well" to a U.S.-born classmate of Asian descent is an example of:', ['A microaggression', 'Perception checking', 'An I-statement', 'Active listening'], 0, 'It implies they are foreign, a common microinsult.'),
  q('i6', 'identities', 2, 'Groups you belong to are your:', ['In-groups', 'Out-groups', 'Co-workers only', 'Channels'], 0, 'In-groups are "us."'),
  q('i7', 'identities', 3, '"I don\'t see color" is often classified as which type of microaggression?', ['Microinvalidation', 'Microassault', 'Microinsult', 'Not a microaggression ever'], 0, 'It dismisses the person\'s racial experience.'),
  q('i8', 'identities', 3, 'A coworker says, "I was just joking, you\'re too sensitive." What is the problem with this reply?', ['It focuses on intent and dismisses impact', 'It is a perfect apology', 'It is an I-statement', 'It shows high self-monitoring'], 0, 'Repair should address the impact on the listener.'),
  q('i9', 'identities', 3, 'Being the only man in a nursing clinical group makes his gender more:', ['Salient', 'Arbitrary', 'Ascribed only', 'Invisible'], 0, 'Salience is how noticeable an identity is in a setting.'),
  q('i10', 'identities', 3, 'Select all good ways to respond to a microaggression you witness.', ['Ask a clarifying question', 'Share the impact with an I-statement', 'Redirect the conversation', 'Respond with an insult'], [0, 1, 2], 'Insults escalate; the others keep dialogue open.'),
  q('i11', 'identities', 3, 'Social identity theory predicts that people tend to:', ['Favor their in-groups', 'Treat all groups the same', 'Prefer out-groups', 'Have only one identity'], 0, 'In-group favoritism is a core finding.'),
  q('i12', 'identities', 3, 'Which is an example of allyship?', ['Speaking up when a classmate is mocked for their accent', 'Laughing along to fit in', 'Staying silent to avoid conflict', 'Changing the subject to yourself'], 0, 'Allies use their voice to support others.'),
  q('i13', 'identities', 4, 'Hecht\'s communication theory of identity places identity in which four frames?', ['Personal, enacted, relational, communal', 'Linear, interactive, transactional, constitutive', 'Physical, social, psychological, cultural', 'Forming, storming, norming, performing'], 0, 'Identity gaps between these frames predict strain.'),
];
