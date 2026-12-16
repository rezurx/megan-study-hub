// Unit 7: Interpersonal Connections (Bowman ch. 7).
// Why we form relationships, self-disclosure, relationship stages, dialectics and communication climate.
import { q, card, term } from './kit.js';
import * as more from './more/interpersonal.js';

const forming = {
  id: 'forming',
  title: 'Forming relationships and self-disclosure',
  summary: 'We connect with people we find attractive, similar and rewarding, and we grow closer by gradually sharing more.',
  objectives: [
    'Explain why we form relationships (attraction, needs, rewards).',
    'Describe self-disclosure and social penetration theory.',
    'Explain uncertainty reduction in new relationships.',
  ],
  sections: [
    {
      id: 'why-connect',
      title: 'Why we connect',
      levels: [
        `<p>We make friends with people we see a lot, people who are like us, and people who make us feel good. Friends help us feel like we belong.</p>`,
        `<p><b>Interpersonal communication</b> happens between two people who influence each other, usually in a relationship. We form relationships because of:</p>
         <ul><li><b>Proximity</b>: we connect with people we see often.</li>
         <li><b>Similarity</b>: we like people with similar interests and values.</li>
         <li><b>Attraction</b>: physical, social (fun to be with) or task (good to work with).</li>
         <li><b>Rewards</b>: the relationship gives us more than it costs.</li>
         <li><b>Needs</b>: we all need inclusion, control and affection.</li></ul>`,
        `<p>Why relationships form:</p>
         <ul><li><b>Proximity</b>: frequent contact (same floor, same class) increases liking (the mere exposure effect).</li>
         <li><b>Similarity</b>: shared attitudes and backgrounds predict attraction more than "opposites attract," although <b>complementarity</b> can help when needs fit (one likes to plan, the other likes to follow).</li>
         <li><b>Attraction</b>: <b>physical</b>, <b>social</b> (liking someone's personality) and <b>task</b> (respecting their competence).</li>
         <li><b>Social exchange theory</b> (Thibaut and Kelley): we weigh <b>rewards</b> against <b>costs</b>. We compare outcomes to our <b>comparison level</b> (what we expect) and to our <b>comparison level of alternatives</b> (what else is available).</li>
         <li><b>Schutz's interpersonal needs</b> (FIRO): <b>inclusion</b> (belonging), <b>control</b> (influence) and <b>affection</b> (warmth).</li></ul>
         <p><b>Uncertainty reduction theory</b> (Berger and Calabrese): when we meet someone new, we seek information to predict and explain their behavior, through <b>passive</b> (observing), <b>active</b> (asking others, checking their social media) and <b>interactive</b> (talking with them directly) strategies.</p>`,
        `<p>Social exchange theory has been criticized as too economic: people stay in costly relationships for commitment, identity and moral reasons. Rusbult's <b>investment model</b> adds investments (time, shared friends, children) to satisfaction and alternatives as predictors of commitment. Sunnafrank's <b>predicted outcome value</b> theory revises uncertainty reduction: we seek information mainly when we expect the relationship to be rewarding, not merely to reduce uncertainty.</p>`,
      ],
      remember: 'Why we connect: Proximity, Similarity, Attraction, Rewards. "People Seek Awesome Relationships."',
    },
    {
      id: 'disclosure',
      title: 'Self-disclosure and social penetration',
      levels: [
        `<p>When you meet someone, you share small things first, like your favorite food. As you trust them more, you share bigger, more private things, like your worries. That is how friends get close.</p>`,
        `<p><b>Self-disclosure</b> is sharing personal information that the other person would not know otherwise.</p>
         <ul><li>It usually happens <b>gradually</b>, from safe topics to private ones.</li>
         <li>It is often <b>reciprocal</b>: when you share, the other person tends to share back.</li>
         <li><b>Social penetration theory</b> compares people to onions: relationships go deeper (more personal) and wider (more topics) over time.</li></ul>`,
        `<p><b>Self-disclosure</b> is the intentional sharing of significant personal information. Guidelines:</p>
         <ul><li><b>Reciprocity</b>: disclosure tends to be matched.</li>
         <li><b>Gradual</b> and appropriate to the relationship's stage; too much too soon ("oversharing") pushes people away.</li>
         <li>Consider risks and benefits: disclosure builds intimacy and can relieve stress, but it can be used against you.</li>
         <li>Professional settings have limits: a nurse may share a brief, relevant experience to build rapport, but keeps the focus on the patient.</li></ul>
         <p><b>Social penetration theory</b> (Altman and Taylor) describes relationships developing along two dimensions:</p>
         <ul><li><b>Breadth</b>: the range of topics discussed.</li>
         <li><b>Depth</b>: how personal and intimate the disclosures are.</li></ul>
         <p>Picture an onion: outer layers (public: name, major) to inner layers (fears, values, self-concept). <b>Depenetration</b> happens when a relationship declines and disclosure narrows and becomes shallower.</p>`,
        `<p>Altman later added a dialectical view, noting people do not simply move toward openness; they cycle between openness and closedness. Petronio's <b>communication privacy management</b> theory treats private information as something people own and manage with <b>privacy rules</b>; once shared, the recipient becomes a co-owner, and <b>boundary turbulence</b> occurs when co-owners break expectations (for example, sharing a friend's diagnosis). CPM is widely used in health communication research on disclosure of illness.</p>`,
      ],
      remember: 'Onion: Breadth = how many slices (topics). Depth = how far in you go.',
    },
  ],
  flashcards: [
    card('Interpersonal communication', 'Communication between two interdependent people, usually in a relationship.'),
    card('Social exchange theory', 'We stay in relationships when rewards outweigh costs, compared with expectations and alternatives.'),
    card('Schutz\'s interpersonal needs', 'Inclusion, control and affection.'),
    card('Uncertainty reduction theory', 'We seek information about new people to predict and explain their behavior (Berger and Calabrese).'),
    card('Self-disclosure', 'Intentionally sharing significant personal information.'),
    card('Social penetration theory', 'Relationships grow in breadth (topics) and depth (intimacy), like peeling an onion (Altman and Taylor).'),
    card('Reciprocity of disclosure', 'When one person discloses, the other tends to match it.'),
    card('Proximity', 'Physical closeness and frequent contact increase the chance of forming a relationship.'),
  ],
};

const maintaining = {
  id: 'maintaining',
  title: 'Relationship stages, tensions and climate',
  summary: 'Relationships move through stages, balance competing needs, and thrive in supportive climates.',
  objectives: [
    'Describe Knapp\'s stages of coming together and coming apart.',
    'Explain relational dialectics.',
    'Distinguish confirming and disconfirming messages and defensive vs supportive climates.',
  ],
  sections: [
    {
      id: 'stages',
      title: 'Stages and dialectics',
      levels: [
        `<p>Friendships grow step by step: you meet, you hang out, you become close. Sometimes friendships fade step by step too. And even best friends sometimes want time together and sometimes want time alone.</p>`,
        `<p><b>Knapp's model</b> has ten stages. Coming together: <b>initiating</b> (hello), <b>experimenting</b> (small talk), <b>intensifying</b> (getting closer), <b>integrating</b> (becoming a "we"), <b>bonding</b> (a public commitment). Coming apart: <b>differentiating</b> (more "I" than "we"), <b>circumscribing</b> (avoiding topics), <b>stagnating</b> (going through the motions), <b>avoiding</b> (keeping away) and <b>terminating</b> (ending).</p>
         <p><b>Relational dialectics</b> are tensions between opposite needs, like wanting closeness and independence at the same time.</p>`,
        `<p><b>Knapp's relational stages</b>:</p>
         <table><tr><th>Coming together</th><th>Coming apart</th></tr>
         <tr><td><b>Initiating</b>: first impressions, greetings</td><td><b>Differentiating</b>: emphasizing differences, "my" vs "our"</td></tr>
         <tr><td><b>Experimenting</b>: small talk, searching for common ground</td><td><b>Circumscribing</b>: limiting topics to avoid conflict</td></tr>
         <tr><td><b>Intensifying</b>: more disclosure, nicknames, "we"</td><td><b>Stagnating</b>: little new communication, going through the motions</td></tr>
         <tr><td><b>Integrating</b>: identities merge; others see a pair</td><td><b>Avoiding</b>: physical and emotional distance</td></tr>
         <tr><td><b>Bonding</b>: public, formal commitment</td><td><b>Terminating</b>: ending the relationship</td></tr></table>
         <p>Not every relationship goes through every stage, and people can move back and forth.</p>
         <p><b>Relational dialectics theory</b> (Baxter and Montgomery): relationships contain ongoing tensions that are never fully resolved:</p>
         <ul><li><b>Connection vs autonomy</b>: togetherness vs independence.</li>
         <li><b>Openness vs closedness</b>: sharing vs privacy.</li>
         <li><b>Predictability vs novelty</b>: stability vs excitement.</li></ul>
         <p>Ways to manage them: <b>selection</b> (pick one side), <b>cyclic alternation</b> (switch over time), <b>segmentation</b> (different areas, like work vs home), and <b>reframing</b> (seeing the tension as part of the relationship).</p>`,
        `<p>Baxter's later version (relational dialectics 2.0) draws on Bakhtin's dialogism: meaning arises from the interplay of competing discourses, such as cultural discourses of individualism and of community. Researchers analyze these "utterance chains" in talk. Knapp's model is criticized as built mainly from romantic relationships and as too linear; turning point research (Baxter and Bullis) shows relationships often develop through specific events rather than smooth stages.</p>`,
      ],
      remember: 'Dialectics: Connection-Autonomy, Openness-Closedness, Predictability-Novelty. "COP" the tensions.',
    },
    {
      id: 'climate',
      title: 'Confirming messages and supportive climates',
      levels: [
        `<p>When someone ignores you, you feel invisible. When someone listens and says "I see what you mean," you feel valued. Kind words build a warm, safe "weather" between people.</p>`,
        `<ul><li><b>Communication climate</b> is the emotional "weather" of a relationship: warm and supportive or cold and defensive.</li>
         <li><b>Confirming messages</b> show that we value the other person (listening, agreeing, acknowledging feelings).</li>
         <li><b>Disconfirming messages</b> make people feel unimportant (ignoring, interrupting, changing the subject).</li></ul>`,
        `<p><b>Communication climate</b> is the overall emotional tone of a relationship.</p>
         <p><b>Confirming messages</b>, from weakest to strongest: <b>recognition</b> (acknowledging the person exists), <b>acknowledgment</b> (responding to what they said), <b>endorsement</b> (agreeing or validating feelings). Even disagreement can be confirming when it is respectful (<b>argumentativeness</b>: attacking ideas, not people).</p>
         <p><b>Disconfirming messages</b> include impervious (ignoring), interrupting, irrelevant (changing the subject), tangential (taking over a topic), impersonal, ambiguous and incongruous responses. <b>Verbal aggressiveness</b> attacks the person's self-concept.</p>
         <p>Gibb's categories of <b>defensive vs supportive</b> climates:</p>
         <table><tr><th>Defensive</th><th>Supportive</th></tr>
         <tr><td>Evaluation ("You're careless")</td><td>Description ("The chart was left open")</td></tr>
         <tr><td>Control (imposing solutions)</td><td>Problem orientation (solving together)</td></tr>
         <tr><td>Strategy (hidden agendas)</td><td>Spontaneity (honesty)</td></tr>
         <tr><td>Neutrality (indifference)</td><td>Empathy (caring)</td></tr>
         <tr><td>Superiority</td><td>Equality</td></tr>
         <tr><td>Certainty (dogmatism)</td><td>Provisionalism (openness to other ideas)</td></tr></table>`,
        `<p>Gibb's 1961 categories came from observing small groups rather than controlled experiments, but later research on psychological safety (Edmondson) in hospital teams supports the core idea: teams where members feel safe to speak up report and learn from more errors. Gottman's research on couples found contempt (a superiority-laden disconfirming message) was the strongest predictor of divorce among his "four horsemen" (criticism, contempt, defensiveness, stonewalling).</p>`,
      ],
      remember: 'Gibb\'s supportive six: Description, Problem orientation, Spontaneity, Empathy, Equality, Provisionalism.',
      tryIt: 'Turn this into a supportive message: "You never answer my texts. You obviously don\'t care."',
    },
  ],
  flashcards: [
    card('Knapp\'s coming-together stages', 'Initiating, experimenting, intensifying, integrating, bonding.'),
    card('Knapp\'s coming-apart stages', 'Differentiating, circumscribing, stagnating, avoiding, terminating.'),
    card('Relational dialectics', 'Ongoing tensions: connection vs autonomy, openness vs closedness, predictability vs novelty.'),
    card('Circumscribing', 'Coming-apart stage where partners limit topics to avoid conflict.'),
    card('Communication climate', 'The emotional tone of a relationship: supportive or defensive.'),
    card('Confirming messages', 'Messages that show we value someone: recognition, acknowledgment, endorsement.'),
    card('Disconfirming messages', 'Messages that make someone feel unvalued: ignoring, interrupting, irrelevant replies.'),
    card('Gibb\'s supportive behaviors', 'Description, problem orientation, spontaneity, empathy, equality, provisionalism.'),
  ],
};

const unit = {
  id: 'interpersonal',
  title: 'Interpersonal Connections',
  intro: 'Why relationships form, how self-disclosure brings people closer, the stages and tensions relationships go through, and how to build a supportive climate.',
  lessons: [forming, maintaining],
  glossary: [
    term('Social exchange theory', 'Relationships are evaluated by rewards and costs.', 'forming'),
    term('Uncertainty reduction', 'Seeking information to predict a new person\'s behavior.', 'forming'),
    term('Self-disclosure', 'Sharing personal information others would not otherwise know.', 'forming'),
    term('Social penetration', 'Growth of a relationship in breadth and depth.', 'forming'),
    term('Breadth', 'The range of topics in a relationship.', 'forming'),
    term('Depth', 'How personal disclosures are.', 'forming'),
    term('Relational dialectics', 'Competing needs in relationships.', 'maintaining', 'dy-uh-LEK-tiks'),
    term('Circumscribing', 'Restricting topics to avoid conflict.', 'maintaining', 'SER-kum-skry-bing'),
    term('Communication climate', 'The emotional tone of a relationship.', 'maintaining'),
    term('Confirming message', 'A message that shows the other person is valued.', 'maintaining'),
    term('Provisionalism', 'Openness to other ideas (a supportive behavior).', 'maintaining', 'pro-VIZH-un-ul-iz-um'),
  ],
  questions: [
    q('f1', 'forming', 1, 'We often become friends with people we see a lot. This is called:', ['Proximity', 'Stagnating', 'Noise'], 0, 'Being near each other often makes friendship more likely.'),
    q('f2', 'forming', 1, 'Telling a new friend your favorite food before your biggest fear shows that sharing usually:', ['Starts small and gets deeper', 'Starts with secrets', 'Never changes'], 0, 'Disclosure is gradual.'),
    q('f3', 'forming', 2, 'Sharing personal information the other person would not know otherwise is:', ['Self-disclosure', 'Circumscribing', 'Uncertainty', 'Proximity'], 0, 'That is the definition of self-disclosure.'),
    q('f4', 'forming', 2, 'When one person shares something personal, the other often shares back. This is:', ['Reciprocity', 'Stagnation', 'Selection', 'Proximity'], 0, 'Disclosure tends to be reciprocal.'),
    q('f5', 'forming', 2, 'Social penetration theory compares relationships to:', ['An onion with layers', 'A ladder', 'A thermostat', 'A window with four panes'], 0, 'Layers from public to private.'),
    q('f6', 'forming', 2, 'Which interpersonal need is about wanting to belong?', ['Inclusion', 'Control', 'Affection', 'Novelty'], 0, 'Schutz\'s three needs: inclusion, control, affection.'),
    q('f7', 'forming', 2, 'Checking a new classmate\'s social media to learn about them is which uncertainty reduction strategy?', ['Active', 'Passive', 'Interactive', 'Terminating'], 0, 'Active strategies seek information without direct interaction (asking others, looking them up).'),
    q('f8', 'forming', 2, 'Liking a lab partner because she is smart and reliable is:', ['Task attraction', 'Physical attraction', 'Social attraction', 'Proximity'], 0, 'Task attraction is respect for competence.'),
    q('f9', 'forming', 3, 'In social penetration theory, talking about more and more different topics increases:', ['Breadth', 'Depth', 'Stagnation', 'Reciprocity'], 0, 'Breadth is the range of topics.'),
    q('f10', 'forming', 3, 'Sharing your deepest fears with a partner reflects increased:', ['Depth', 'Breadth', 'Proximity', 'Circumscribing'], 0, 'Depth is intimacy of disclosure.'),
    q('f11', 'forming', 3, 'According to social exchange theory, someone might stay in an unsatisfying relationship because:', ['Their alternatives look even worse', 'Rewards always outweigh costs', 'They have high comparison level of alternatives', 'Exchange theory ignores costs'], 0, 'A low comparison level of alternatives keeps people in.'),
    q('f12', 'forming', 3, 'Watching a new coworker interact with others before talking to them is which strategy?', ['Passive', 'Active', 'Interactive', 'Bonding'], 0, 'Passive strategies observe without interacting.'),
    q('f13', 'forming', 3, 'A new acquaintance tells you intimate details about their divorce in the first five minutes. Why might this feel uncomfortable?', ['Disclosure that is too deep too soon breaks expectations of gradual sharing', 'Disclosure is always wrong', 'They used too much breadth', 'It shows reciprocity'], 0, 'Oversharing violates the usual gradual pace.'),
    q('f14', 'forming', 3, 'Select all reasons we form relationships.', ['Proximity', 'Similarity', 'Rewards', 'Circumscribing'], [0, 1, 2], 'Circumscribing is a coming-apart stage.'),
    q('f15', 'forming', 3, 'A nurse briefly mentions she also had knee surgery to reassure a patient, then returns the focus to the patient. This is:', ['Appropriate, limited professional self-disclosure', 'Oversharing', 'Circumscribing', 'Disconfirming'], 0, 'Brief, relevant disclosure can build rapport if focus stays on the patient.'),
    q('f16', 'forming', 4, 'Communication privacy management theory calls it "boundary turbulence" when:', ['A co-owner of private information breaks the expected privacy rules', 'Two people meet for the first time', 'A relationship ends', 'Someone overshares on social media'], 0, 'Petronio: once shared, information is co-owned and governed by rules.'),
    q('m1', 'maintaining', 1, 'Even best friends sometimes want time alone. This is:', ['Normal', 'A sign the friendship is over', 'Rude'], 0, 'Wanting both closeness and space is a normal tension.'),
    q('m2', 'maintaining', 1, 'Which message makes someone feel valued?', ['"I see what you mean."', 'Ignoring them', 'Changing the subject'], 0, 'Acknowledging someone is confirming.'),
    q('m3', 'maintaining', 2, 'Small talk to find common interests happens in which of Knapp\'s stages?', ['Experimenting', 'Bonding', 'Stagnating', 'Terminating'], 0, 'Experimenting is searching for common ground.'),
    q('m4', 'maintaining', 2, 'A couple gets married, a public, formal commitment. This is:', ['Bonding', 'Integrating', 'Intensifying', 'Initiating'], 0, 'Bonding is a formal, public commitment.'),
    q('m5', 'maintaining', 2, 'Partners avoid certain topics to prevent arguments. This is:', ['Circumscribing', 'Experimenting', 'Bonding', 'Integrating'], 0, 'Circumscribing limits topics.'),
    q('m6', 'maintaining', 2, 'Wanting to share everything with a partner but also wanting some privacy is which dialectic?', ['Openness vs closedness', 'Connection vs autonomy', 'Predictability vs novelty', 'Inclusion vs control'], 0, 'Sharing vs privacy.'),
    q('m7', 'maintaining', 2, 'Ignoring someone who is speaking to you is a:', ['Disconfirming message', 'Confirming message', 'Supportive climate', 'Bonding behavior'], 0, 'Impervious responses disconfirm.'),
    q('m8', 'maintaining', 2, 'The emotional "weather" of a relationship is its:', ['Communication climate', 'Dialectic', 'Breadth', 'Channel'], 0, 'Climates are supportive or defensive.'),
    q('m9', 'maintaining', 3, 'Friends start using nicknames, sharing more, and saying "we." Which stage is this?', ['Intensifying', 'Experimenting', 'Differentiating', 'Avoiding'], 0, 'Intensifying deepens the relationship.'),
    q('m10', 'maintaining', 3, 'Roommates start saying "my stuff" and "your stuff" instead of "our place." This is:', ['Differentiating', 'Integrating', 'Bonding', 'Experimenting'], 0, 'Differentiating emphasizes separate identities.'),
    q('m11', 'maintaining', 3, 'A couple keeps work life and home life separate to manage tension. Which strategy is this?', ['Segmentation', 'Selection', 'Cyclic alternation', 'Reframing'], 0, 'Segmentation handles tensions in different areas.'),
    q('m12', 'maintaining', 3, 'Which is a supportive (Gibb) statement?', ['"The med room was left unlocked. Can we figure out a reminder?"', '"You\'re so careless."', '"Just do it my way."', '"I\'m obviously right about this."'], 0, 'Description and problem orientation build support.'),
    q('m13', 'maintaining', 3, '"I\'m right and there\'s no other way to see it" shows which defensive behavior?', ['Certainty', 'Empathy', 'Provisionalism', 'Spontaneity'], 0, 'Certainty (dogmatism) triggers defensiveness.'),
    q('m14', 'maintaining', 3, 'Select all supportive behaviors in Gibb\'s list.', ['Description', 'Empathy', 'Equality', 'Superiority'], [0, 1, 2], 'Superiority is defensive.'),
    q('m15', 'maintaining', 3, 'A couple spends summers doing everything together and winters pursuing separate hobbies. This manages tension by:', ['Cyclic alternation', 'Segmentation', 'Selection', 'Reframing'], 0, 'Switching between poles over time.'),
    q('m16', 'maintaining', 4, 'Gottman found the strongest predictor of divorce among the "four horsemen" was:', ['Contempt', 'Criticism', 'Defensiveness', 'Stonewalling'], 0, 'Contempt communicates superiority and disgust.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
