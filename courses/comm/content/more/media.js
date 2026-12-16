// Unit 12, lesson 3: social media in everyday life (well-being, privacy, AI).
import { q, card, term } from '../kit.js';

export const lesson = {
  id: 'digital-life',
  title: 'Social media, privacy and AI in everyday life',
  summary: 'Social media can connect or drain us depending on how we use it. Privacy, digital footprints and AI-made content call for new skills.',
  objectives: [
    'Explain how active vs passive social media use relates to well-being.',
    'Describe digital footprints, privacy management and professional online presence.',
    'Recognize AI-generated content and deepfakes and evaluate them critically.',
  ],
  sections: [
    {
      id: 'wellbeing',
      title: 'Social media, relationships and well-being',
      levels: [
        `<p>Scrolling for hours and comparing yourself to others can make you feel bad. Chatting with friends online can make you feel good. It depends on how you use it.</p>`,
        `<ul><li><b>Passive use</b>: scrolling and looking at other people's posts without interacting.</li>
         <li><b>Active use</b>: messaging, commenting and sharing with people you know.</li></ul>
         <p>Research suggests passive scrolling is more linked to envy and lower mood, while active use with real friends can help people feel connected.</p>
         <p><b>Social comparison</b> means judging yourself against others. Social media shows other people's "highlight reels," so comparisons can feel unfair.</p>`,
        `<ul><li><b>Social comparison theory</b> (Festinger): we evaluate ourselves by comparing to others. <b>Upward comparison</b> (to people who seem better off) can lower self-esteem; online, curated posts make upward comparison constant.</li>
         <li><b>Active vs passive use</b>: studies (for example, Verduyn and colleagues) link passive consumption to envy and declines in well-being, while active, reciprocal interaction is neutral or positive.</li>
         <li><b>FOMO</b> (fear of missing out) drives compulsive checking.</li>
         <li><b>Uses and gratifications theory</b>: people actively choose media to meet needs like information, entertainment, social connection and identity. Whether media helps depends partly on what need it meets.</li>
         <li><b>Relationships online</b>: social media helps maintain long-distance ties (mediated maintenance from Unit 7), but public posts can spark jealousy or conflict.</li></ul>`,
        `<p>The causal link between social media and adolescent mental health is actively debated. Twenge and Haidt argue for substantial harm; Orben and Przybylski's specification-curve analyses found average associations with well-being to be very small. Most researchers agree effects vary by person and type of use, with heavy use, sleep disruption and cyberbullying as clearer risk paths.</p>
         <p>The "displacement hypothesis" (time online replaces face-to-face time) has mixed support; for many users online and offline socializing rise together.</p>`,
      ],
      remember: 'Scrolling alone = Sinking. Chatting with friends = Connecting.',
    },
    {
      id: 'privacy-ai',
      title: 'Digital footprints, privacy and AI-made content',
      levels: [
        `<p>Everything you post online leaves footprints that can stay forever. Before you post, ask: "Would I be OK if my teacher or future boss saw this?"</p>
         <p>Some pictures and videos online are made by computers and are fake.</p>`,
        `<ul><li>Your <b>digital footprint</b> is the trail of information you leave online: posts, photos, comments and likes.</li>
         <li>Employers and schools often look up applicants online.</li>
         <li>Use <b>privacy settings</b>, think before posting, and keep a professional profile (like LinkedIn) for work.</li>
         <li><b>Deepfakes</b> are fake videos or audio made with artificial intelligence (AI) to look real. Check the source before believing or sharing shocking content.</li></ul>`,
        `<ul><li><b>Digital footprint</b>: <b>active</b> (things you post) and <b>passive</b> (data collected about you, like location and browsing). Content is <b>persistent</b>, <b>searchable</b>, <b>replicable</b> and can reach <b>invisible audiences</b> (boyd), which is why context collapse (Unit 12) happens.</li>
         <li><b>Communication privacy management theory</b> (Petronio): people treat private information as something they own and set <b>privacy rules</b> and <b>boundaries</b>. When someone shares your information against your rules, it causes <b>boundary turbulence</b>.</li>
         <li><b>Professional presence</b>: in health care, posting anything about patients, even without names, can violate <b>HIPAA</b> and professional standards. Nursing students have been dismissed for this.</li>
         <li><b>AI-generated content</b>: chatbots can produce fluent text with errors ("hallucinations"); deepfakes can fake voices and faces. Media literacy steps: check the original source, look for corroboration from trusted outlets, use reverse image search, and be extra careful with content designed to make you angry.</li></ul>`,
        `<p>Petronio's CPM theory describes co-ownership: once you share private information, the recipient becomes a co-owner bound by negotiated rules. Social media breaks these rules at scale because platform defaults rarely match user expectations.</p>
         <p>Research on deepfake detection shows humans perform near chance on high-quality fakes, so provenance tools (content credentials, watermarking) and lateral reading (leaving the page to check other sources, per Wineburg's Stanford studies) matter more than visual inspection.</p>`,
      ],
      remember: 'Before you post: would you be OK with your grandma, your boss and your patient seeing it?',
      tryIt: 'Search your own name online. What would an employer see first?',
    },
  ],
  flashcards: [
    card('Passive vs active social media use', 'Passive: scrolling without interacting. Active: messaging and engaging with people.'),
    card('Social comparison theory', 'We judge ourselves by comparing to others (Festinger).'),
    card('Upward comparison', 'Comparing yourself to people who seem better off; can lower self-esteem.'),
    card('FOMO', 'Fear of missing out; drives compulsive checking.'),
    card('Uses and gratifications theory', 'People actively choose media to meet needs like information, entertainment and connection.'),
    card('Digital footprint', 'The trail of data you leave online, both active (posts) and passive (tracking).'),
    card('Communication privacy management theory', 'People own private information and set boundary rules for sharing it (Petronio).'),
    card('Boundary turbulence', 'Conflict when private information is shared against the owner\'s rules.'),
    card('Deepfake', 'AI-generated fake video or audio that looks real.'),
    card('Lateral reading', 'Checking a claim by leaving the page and seeing what other trusted sources say.'),
  ],
};

export const glossary = [
  term('Social comparison', 'Evaluating yourself by comparing to others.', 'digital-life'),
  term('Digital footprint', 'The record of your online activity.', 'digital-life'),
  term('Communication privacy management', 'Theory of how people manage ownership and boundaries of private information.', 'digital-life'),
  term('Deepfake', 'Realistic fake audio or video made with AI.', 'digital-life'),
];

export const questions = [
  q('dl1', 'digital-life', 1, 'Before you post something online, what should you ask?', ['Would I be OK if my teacher or boss saw this?', 'Will this get the most likes?', 'Nothing, just post it'], 0, 'Posts can last forever.'),
  q('dl2', 'digital-life', 2, 'Scrolling through posts without commenting or messaging is:', ['Passive use', 'Active use', 'Mediation', 'Convergence'], 0, 'Passive use is consuming without interacting.'),
  q('dl3', 'digital-life', 2, 'Feeling bad after seeing a friend\'s vacation photos is linked to:', ['Upward social comparison', 'Downward comparison', 'Active listening', 'Integration'], 0, 'Comparing to someone who seems better off is upward comparison.'),
  q('dl4', 'digital-life', 2, 'The trail of posts, photos and likes you leave online is your:', ['Digital footprint', 'BATNA', 'Display rule', 'Field of experience'], 0, 'Your digital footprint can be found by others.'),
  q('dl5', 'digital-life', 2, 'A realistic fake video made with artificial intelligence is a:', ['Deepfake', 'Meme', 'Emblem', 'Podcast'], 0, 'Deepfakes use AI to fake faces and voices.'),
  q('dl6', 'digital-life', 2, 'Constantly checking your phone so you do not miss anything is driven by:', ['FOMO', 'Equity', 'Groupthink', 'Leakage'], 0, 'Fear of missing out.'),
  q('dl7', 'digital-life', 3, 'A nursing student posts "Crazy night on the unit!" with a photo where a patient\'s chart is visible. What is the main problem?', ['It may violate patient privacy (HIPAA)', 'The photo quality is low', 'It is passive use', 'It shows convergence'], 0, 'Any identifiable patient information is a privacy violation.'),
  q('dl8', 'digital-life', 3, 'Your friend shares your private health news without permission. Petronio would call this:', ['Boundary turbulence', 'Self-disclosure', 'Social comparison', 'Facework'], 0, 'Sharing against privacy rules creates turbulence.'),
  q('dl9', 'digital-life', 3, 'Which kind of social media use is generally linked to better well-being?', ['Active use with people you know', 'Passive scrolling for hours', 'Only using it late at night', 'Comparing yourself to influencers'], 0, 'Active, reciprocal interaction tends to help.'),
  q('dl10', 'digital-life', 3, 'Select all good ways to check a shocking video before sharing it.', ['Find the original source', 'See if trusted outlets report it', 'Use reverse image search', 'Share it first and check later'], [0, 1, 2], 'Sharing before checking spreads misinformation.'),
  q('dl11', 'digital-life', 3, 'Uses and gratifications theory says audiences:', ['Actively choose media to meet their needs', 'Are passive and controlled by media', 'Never choose what to watch', 'Only use media for news'], 0, 'Audiences are active choosers.'),
  q('dl12', 'digital-life', 3, 'Location data and browsing history collected about you are part of your:', ['Passive digital footprint', 'Active digital footprint', 'Avowed identity', 'Display rules'], 0, 'Passive footprints are collected, not posted.'),
  q('dl13', 'digital-life', 4, 'Lateral reading, a strategy from Stanford studies of fact checkers, means:', ['Leaving a page to see what other sources say about it', 'Reading a page slowly top to bottom', 'Reading only headlines', 'Reading comments first'], 0, 'Professional fact checkers verify by opening new tabs.'),
];
