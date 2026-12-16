// Unit 7, lesson 3: maintaining relationships and the dark side.
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'maintenance',
  title: 'Keeping relationships healthy',
  summary: 'Relationships need upkeep. Maintenance behaviors keep them strong; aggression, deception and hurtful messages wear them down.',
  objectives: [
    'Name the main relational maintenance strategies.',
    'Distinguish passive, aggressive, passive-aggressive and assertive communication.',
    'Explain how hurtful messages, deception and jealousy affect relationships, and how apologies repair them.',
  ],
  sections: [
    {
      id: 'upkeep',
      title: 'Relational maintenance strategies',
      levels: [
        `<p>Friendships are like plants. If you never water them, they wilt. Saying hi, helping out and being kind keeps them growing.</p>`,
        `<p><b>Relational maintenance</b> is what people do to keep a relationship going and satisfying. Common strategies:</p>
         <ul><li><b>Positivity</b>: being cheerful and pleasant.</li>
         <li><b>Openness</b>: talking about the relationship and your feelings.</li>
         <li><b>Assurances</b>: showing commitment ("I'm here for you").</li>
         <li><b>Social networks</b>: spending time with each other's friends and family.</li>
         <li><b>Sharing tasks</b>: doing your fair share of chores and responsibilities.</li></ul>`,
        `<p>Stafford and Canary identified five core <b>relational maintenance behaviors</b>:</p>
         <table><tr><th>Strategy</th><th>Example</th></tr>
         <tr><td>Positivity</td><td>Being upbeat, not complaining constantly</td></tr>
         <tr><td>Openness</td><td>Talking about how things are going between you</td></tr>
         <tr><td>Assurances</td><td>Expressing love, commitment, a future together</td></tr>
         <tr><td>Social networks</td><td>Relying on and including mutual friends and family</td></tr>
         <tr><td>Sharing tasks</td><td>Splitting chores, planning dates fairly</td></tr></table>
         <p>Later research added <b>advice</b>, <b>conflict management</b> and <b>mediated contact</b> (texting, social media) as maintenance. Small, routine acts matter as much as big gestures. Assurances are among the strongest predictors of commitment.</p>
         <p><b>Equity theory</b> says people are most satisfied when what they give and get feels fair. Under-benefited partners feel angry; over-benefited ones may feel guilty.</p>`,
        `<p>Maintenance research distinguishes strategic (intentional) from routine maintenance; much of the effect comes from routine, everyday behaviors. Longitudinal studies show maintenance predicts satisfaction, but satisfaction also predicts maintenance: a reciprocal cycle.</p>
         <p>Gottman's observational research identified the "Four Horsemen" (criticism, contempt, defensiveness, stonewalling) as predictors of breakup, with contempt the strongest. He found stable couples keep roughly a 5:1 ratio of positive to negative interactions during conflict.</p>`,
      ],
      remember: 'Stafford and Canary\'s "POSSA": Positivity, Openness, Social networks, Sharing tasks, Assurances.',
    },
    {
      id: 'dark-side',
      title: 'Assertiveness, hurtful messages and repair',
      levels: [
        `<p>Being bossy or mean hurts friends. Being too quiet means nobody knows what you need. The best way is to say what you want calmly and kindly.</p>
         <p>When you hurt someone, a real "I'm sorry" helps fix it.</p>`,
        `<ul><li><b>Passive</b>: not saying what you want or need, going along to avoid trouble.</li>
         <li><b>Aggressive</b>: getting your way by attacking, blaming or yelling.</li>
         <li><b>Passive-aggressive</b>: showing anger indirectly, like the silent treatment or sarcasm.</li>
         <li><b>Assertive</b>: clearly and respectfully saying what you think and need. This is the healthiest style.</li></ul>
         <p><b>Hurtful messages</b> (insults, cruel teasing) can damage a relationship for a long time. A good apology helps: admit what you did, say you are sorry, and promise to do better.</p>`,
        `<p><b>Communication styles</b>: passive (your needs disappear), aggressive (others' needs disappear), passive-aggressive (indirect hostility), and <b>assertive</b> (both people's needs count). Assertive messages often use the I-statement format from Unit 4.</p>
         <p><b>The dark side of relationships</b>:</p>
         <ul><li><b>Hurtful messages</b>: evaluations, accusations, and jokes at someone's expense hurt most when they seem intentional and come from someone close.</li>
         <li><b>Deception</b>: includes outright lies, exaggeration, and equivocation (being vague on purpose). Discovered deception damages trust, especially about important issues.</li>
         <li><b>Jealousy</b>: a reaction to a perceived threat to a relationship; expressing it through calm talk works better than surveillance or accusations.</li>
         <li><b>Verbal aggression</b>: attacking someone's self-concept instead of the issue.</li></ul>
         <p><b>Repair</b>: an effective apology includes acknowledging responsibility, expressing regret, offering to repair, and committing to change. <b>Forgiveness</b> is a choice to let go of resentment; it does not require forgetting.</p>`,
        `<p>Infante's argumentativeness vs verbal aggressiveness distinction is central: arguing about positions is constructive; attacking the person is destructive and predicts relational violence. Training in argumentation can reduce aggression by giving people better tools.</p>
         <p>Research on apologies (Lewicki and colleagues) ranks acknowledgment of responsibility as the single most important element. Relational transgressions research shows explicit forgiveness talk, not just behavior, predicts relationship recovery.</p>`,
      ],
      remember: 'Passive: "You win." Aggressive: "I win." Assertive: "We both count."',
      tryIt: 'Your lab partner keeps showing up late. Write a passive, an aggressive and an assertive response, then pick the one you would use.',
    },
  ],
  flashcards: [
    card('Relational maintenance', 'Behaviors that keep a relationship going and satisfying.'),
    card('Stafford and Canary\'s five strategies', 'Positivity, openness, assurances, social networks, sharing tasks.'),
    card('Assurances', 'Messages that show commitment and a future together.'),
    card('Equity theory', 'People are most satisfied when the give and take in a relationship feels fair.'),
    card('Gottman\'s Four Horsemen', 'Criticism, contempt, defensiveness, stonewalling; contempt is the strongest predictor of breakup.'),
    card('Assertive communication', 'Clearly and respectfully expressing your needs while respecting others.'),
    card('Passive-aggressive', 'Expressing hostility indirectly, such as sarcasm or the silent treatment.'),
    card('Verbal aggression', 'Attacking a person\'s self-concept instead of their position.'),
    card('Elements of an effective apology', 'Acknowledge responsibility, express regret, offer repair, commit to change.'),
  ],
};

export const glossary = [
  term('Relational maintenance', 'Communication that keeps a relationship healthy.', 'maintenance'),
  term('Assertiveness', 'Expressing needs directly and respectfully.', 'maintenance'),
  term('Equity theory', 'Satisfaction depends on a fair balance of give and take.', 'maintenance'),
  term('Verbal aggression', 'Attacking a person rather than their argument.', 'maintenance'),
];

export const questions = [
  q('mt1', 'maintenance', 1, 'What helps keep a friendship strong?', ['Saying hi and helping out', 'Never talking', 'Only texting on birthdays'], 0, 'Small, regular acts keep relationships healthy.'),
  q('mt2', 'maintenance', 2, 'Saying "I\'m here for you, no matter what" is which maintenance strategy?', ['Assurances', 'Social networks', 'Sharing tasks', 'Positivity'], 0, 'Assurances show commitment.'),
  q('mt3', 'maintenance', 2, 'Splitting the chores fairly with a roommate is:', ['Sharing tasks', 'Openness', 'Assurances', 'Stonewalling'], 0, 'Sharing tasks is a maintenance behavior.'),
  q('mt4', 'maintenance', 2, 'Giving someone the silent treatment because you are angry is:', ['Passive-aggressive', 'Assertive', 'Passive', 'Openness'], 0, 'Indirect hostility is passive-aggressive.'),
  q('mt5', 'maintenance', 2, '"I need you to text me if you will be late, because I worry." This is:', ['Assertive', 'Aggressive', 'Passive', 'Passive-aggressive'], 0, 'It states a need clearly and respectfully.'),
  q('mt6', 'maintenance', 2, 'Going along with plans you hate so you do not have to speak up is:', ['Passive', 'Assertive', 'Aggressive', 'Equity'], 0, 'Passive communication hides your needs.'),
  q('mt7', 'maintenance', 3, 'Equity theory predicts that a partner who does far more than their share will most likely feel:', ['Resentful or angry', 'Guilty', 'Perfectly satisfied', 'Nothing'], 0, 'Under-benefited partners feel anger; over-benefited feel guilt.'),
  q('mt8', 'maintenance', 3, 'Which of Gottman\'s Four Horsemen is the strongest predictor of breakup?', ['Contempt', 'Criticism', 'Defensiveness', 'Stonewalling'], 0, 'Contempt communicates disgust and superiority.'),
  q('mt9', 'maintenance', 3, 'Which is verbal aggression rather than argumentativeness?', ['"You\'re too stupid to understand this."', '"I disagree because the data shows otherwise."', '"Can you explain your reasoning?"', '"Here is another option."'], 0, 'Attacking the person is verbal aggression.'),
  q('mt10', 'maintenance', 3, 'Select all elements of an effective apology.', ['Acknowledge responsibility', 'Express regret', 'Offer to repair', 'Explain why it was really their fault'], [0, 1, 2], 'Shifting blame undermines an apology.'),
  q('mt11', 'maintenance', 3, 'Being deliberately vague to avoid telling the full truth is called:', ['Equivocation', 'Assurance', 'Positivity', 'Self-monitoring'], 0, 'Equivocation is a form of deception.'),
  q('mt12', 'maintenance', 3, 'Which statement about forgiveness is accurate?', ['It means letting go of resentment, not necessarily forgetting', 'It requires forgetting the event', 'It means the behavior was fine', 'It only works in romantic relationships'], 0, 'Forgiveness and forgetting are different.'),
  q('mt13', 'maintenance', 4, 'Gottman found stable couples keep roughly what ratio of positive to negative interactions during conflict?', ['5 to 1', '1 to 1', '2 to 1', '10 to 1'], 0, 'The "magic ratio" is about 5:1.'),
];
