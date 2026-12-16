// Build-out for Unit 5: Social Interaction in Everyday Life. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const social = {
  id: 'exchange-emotion',
  title: 'Exchange, emotions and interaction online',
  summary: 'People weigh costs and rewards in relationships, manage their feelings to fit social rules, and present themselves online much as they do face to face.',
  objectives: [
    'Explain social exchange theory and rational choice theory.',
    'Define emotion work and feeling rules.',
    'Apply dramaturgy and impression management to online life.',
    'Describe how social structure shapes face-to-face and online interaction.',
  ],
  sections: [
    {
      id: 'exchange',
      title: 'Social exchange and rational choice',
      levels: [
        `<p>When you do something nice for a friend, you kind of expect them to be nice back. If a friendship feels like all give and no take, it usually doesn't last. That idea is called exchange.</p>`,
        `<ul><li><b>Social exchange theory</b> (George Homans, Peter Blau): people stay in interactions and relationships when the rewards (love, approval, money, help) outweigh the costs (time, effort, stress).</li>
         <li><b>Reciprocity</b>: the norm that we should return favors.</li>
         <li><b>Rational choice theory</b>: people make choices by weighing costs and benefits to get the best outcome for themselves.</li></ul>`,
        `<ul><li>Blau noted that exchange creates <b>power</b>: whoever depends less on the relationship has more power (the <b>principle of least interest</b>).</li>
         <li>Exchange can explain why people leave unrewarding jobs, friendships and marriages, and why <b>reciprocity</b> builds trust in groups.</li>
         <li>Critics say exchange and rational choice theories underestimate emotions, habits, altruism and cultural norms; people do not always calculate.</li></ul>`,
        `<p>Patient adherence is often studied with cost-benefit models: when a medication's costs (price, side effects, hassle) feel higher than its visible benefits, people skip doses. Interventions that lower costs (cheaper refills, simpler schedules) improve adherence more than education alone.</p>`,
      ],
      remember: 'Exchange theory: Relationships last when Rewards beat Costs.',
    },
    {
      id: 'emotion-online',
      title: 'Emotion work and the self online',
      levels: [
        `<p>Sometimes you smile at work even when you're tired, because that's what's expected. And online, people usually post their best moments, not their bad days. Both are ways we manage how others see us.</p>`,
        `<ul><li><b>Feeling rules</b>: social norms about what emotions are right to feel and show in a situation (sad at a funeral, happy at a wedding).</li>
         <li><b>Emotion work</b> (Arlie Hochschild): managing your feelings to fit those rules.</li>
         <li><b>Emotional labor</b>: emotion work that a job requires and that employers control, like a flight attendant's constant friendliness.</li>
         <li>Online, people use profiles and posts for <b>impression management</b>, showing a carefully edited "front stage."</li></ul>`,
        `<ul><li>Hochschild's <i>The Managed Heart</i> (1983) studied flight attendants and found that constant required cheerfulness could leave workers feeling cut off from their real feelings.</li>
         <li><b>Surface acting</b> (faking an emotion) vs. <b>deep acting</b> (trying to actually feel it).</li>
         <li>Online interaction lacks many nonverbal cues, so people use emojis, GIFs and punctuation to signal tone. Misunderstandings are common.</li>
         <li><b>Context collapse</b>: social media merges audiences (family, coworkers, friends) that would normally see different "fronts," making impression management harder.</li>
         <li>Research links heavy passive scrolling (comparing yourself to others\' highlight reels) with lower well-being, while active connection with friends tends to help.</li></ul>`,
        `<p>Nursing involves heavy emotional labor: staying calm and caring with frightened, angry or grieving patients. Studies link sustained surface acting to burnout, while deep acting and team support are associated with better job satisfaction.</p>`,
      ],
      remember: 'Emotion WORK = managing your own feelings. Emotional LABOR = doing it because your JOB requires it.',
    },
  ],
  flashcards: [
    { front: 'Social exchange theory', back: 'Homans, Blau: relationships continue when rewards outweigh costs.' },
    { front: 'Reciprocity', back: 'The norm that favors and help should be returned.' },
    { front: 'Rational choice theory', back: 'People make choices by weighing costs and benefits.' },
    { front: 'Principle of least interest', back: 'The person who cares less about a relationship has more power in it.' },
    { front: 'Feeling rules', back: 'Norms about which emotions are appropriate in a situation.' },
    { front: 'Emotion work vs. emotional labor', back: 'Managing feelings to fit norms vs. doing so as a paid job requirement (Hochschild).' },
    { front: 'Surface vs. deep acting', back: 'Faking an emotion vs. working to actually feel it.' },
    { front: 'Context collapse', back: 'Social media merges audiences who normally see different sides of you.' },
  ],
};

export default {
  lessons: [social],
  questions: [
    mc('k1', 'exchange-emotion', 2, 'The theory that relationships continue when rewards outweigh costs is...', ['social exchange theory', 'dramaturgy', 'ethnomethodology', 'labeling theory'], 0, 'Homans and Blau.'),
    mc('k2', 'exchange-emotion', 3, 'Jess always drives her roommate to work, but the roommate never helps with anything. Jess starts looking for a new roommate. Which theory best explains her choice?', ['social exchange theory', 'the Thomas theorem', 'dramaturgy', 'role exit theory'], 0, 'Costs outweigh rewards.', ['apply']),
    mc('k3', 'exchange-emotion', 3, 'In a dating relationship, Sam cares much less than Alex does, so Sam usually gets his way. This illustrates...', ['the principle of least interest', 'role strain', 'master status', 'a breaching experiment'], 0, 'Less dependence means more power.', ['apply']),
    mc('k4', 'exchange-emotion', 2, 'Norms about what emotions are appropriate in a situation are called...', ['feeling rules', 'folkways', 'sanctions', 'scripts of deviance'], 0, 'Hochschild\'s term.'),
    mc('k5', 'exchange-emotion', 3, 'A restaurant requires servers to smile and act cheerful no matter how customers treat them. Hochschild would call this...', ['emotional labor', 'role exit', 'status inconsistency', 'ethnomethodology'], 0, 'Emotion management required and controlled by an employer.', ['apply']),
    mc('k6', 'exchange-emotion', 3, 'A nurse feels frustrated but forces a calm smile for a demanding patient without changing how she feels inside. This is...', ['surface acting', 'deep acting', 'role conflict', 'a degradation ceremony'], 0, 'Surface acting fakes the display.', ['apply']),
    mc('k7', 'exchange-emotion', 3, 'Maria\'s boss, grandmother and college friends all see her posts, so she struggles to decide what to share. This is...', ['context collapse', 'cultural lag', 'role exit', 'the Hawthorne effect'], 0, 'Social media merges audiences.', ['apply']),
    mc('k8', 'exchange-emotion', 3, 'Posting only vacation photos and achievements while hiding bad days is an example of...', ['impression management online', 'a breaching experiment', 'ascribed status', 'role strain'], 0, 'Goffman\'s ideas apply online.', ['apply']),
    mc('k9', 'exchange-emotion', 3, 'A common criticism of exchange and rational choice theories is that they...', ['underestimate emotion, habit and altruism', 'focus too much on emotion', 'ignore costs entirely', 'only study large institutions'], 0, 'People do not always calculate.'),
    mc('k10', 'exchange-emotion', 2, 'The norm that we should return favors is...', ['reciprocity', 'anomie', 'endogamy', 'stigma'], 0, 'Reciprocity builds trust.'),
    sata('k11', 'exchange-emotion', 3, 'Which are examples of emotion work? Select all that apply.', ['trying to feel happy at a friend\'s wedding when you are sad', 'hiding anger at a rude customer', 'acting calm during a job interview', 'paying a bill online'], [0, 1, 2], 'All three manage feelings to fit norms.'),
    mc('k12', 'exchange-emotion', 1, 'If a friend always takes and never gives, the friendship often...', ['ends, because it costs more than it gives', 'gets stronger', 'never changes', 'becomes a job'], 0, 'Exchange theory in simple terms.'),
  ],
  who: [
    ['Erving Goffman', 'dramaturgy and impression management', 'everyday'],
    ['Harold Garfinkel', 'ethnomethodology and breaching experiments', 'everyday'],
    ['W. I. Thomas', 'the Thomas theorem: situations defined as real are real in their consequences', 'everyday'],
    ['Peter Berger and Thomas Luckmann', 'the social construction of reality', 'everyday'],
    ['Edward Hall', 'four zones of personal space', 'everyday'],
    ['Arlie Hochschild', 'emotional labor and feeling rules', 'exchange-emotion'],
    ['George Homans and Peter Blau', 'social exchange theory', 'exchange-emotion'],
  ],
};
