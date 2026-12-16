// Unit 12: New Media (Bowman ch. 12; Appendix A, media processes and effects, folded in).
// Mediated and computer-mediated communication, online identity and relationships, media effects and literacy.
import { q, card, term } from './kit.js';
import * as more from './more/media.js';

const online = {
  id: 'online',
  title: 'Communicating through new media',
  summary: 'Digital media change how we present ourselves, build relationships and share information.',
  objectives: [
    'Define new media and computer-mediated communication (CMC).',
    'Describe how online self-presentation and relationships differ from face to face.',
    'Explain the digital divide, context collapse and digital etiquette.',
  ],
  sections: [
    {
      id: 'cmc',
      title: 'New media and computer-mediated communication',
      levels: [
        `<p>New media are things like texting, apps, video calls and social media. They let us talk to people far away anytime. But it is easier to misunderstand someone when you can't see their face.</p>`,
        `<p><b>New media</b> are digital, interactive technologies like social media, texting, video calls and apps. <b>Computer-mediated communication</b> (CMC) is any communication through these devices.</p>
         <ul><li>New media are <b>interactive</b>: users create content, not just consume it.</li>
         <li>They can be <b>synchronous</b> (a video call) or <b>asynchronous</b> (a comment).</li>
         <li>Messages can be <b>permanent</b>, <b>searchable</b> and <b>shared</b> far beyond the original audience.</li>
         <li>Fewer nonverbal cues means more misunderstandings, so people use emojis and GIFs to add tone.</li></ul>`,
        `<p><b>New media</b> are digital, networked and interactive; audiences are also producers (<b>user-generated content</b>), and content can be remixed and shared instantly. <b>CMC</b> covers email, texting, social networking, video conferencing, online forums and more.</p>
         <p>Key properties of networked communication (boyd): <b>persistence</b> (posts last), <b>visibility</b> (large potential audience), <b>spreadability</b> (easily shared) and <b>searchability</b>.</p>
         <ul><li><b>Cues-filtered-out</b> theories argued CMC lacks nonverbal cues and so is less personal.</li>
         <li><b>Social information processing theory</b> (Walther): people adapt and build relationships online, using cues like timing, word choice and emojis; it just takes longer.</li>
         <li>The <b>hyperpersonal model</b> (Walther): CMC can become even more intimate than face to face because senders <b>selectively present</b> themselves, receivers <b>idealize</b> them, and asynchronous channels allow careful editing.</li></ul>
         <p><b>Emoticons and emojis</b> act as nonverbal substitutes, clarifying tone (sarcasm, warmth).</p>`,
        `<p>The <b>online disinhibition effect</b> (Suler, 2004) describes how anonymity, invisibility and asynchronicity loosen restraint, producing both benign disinhibition (sharing personal struggles) and toxic disinhibition (harassment). Research on social media and well-being is mixed: large studies (Orben and Przybylski, 2019) found small average associations between screen time and adolescent well-being, while experiments limiting use (Hunt and colleagues, 2018) found modest drops in loneliness and depression. Effects depend heavily on how media are used (active connection vs passive scrolling and comparison).</p>`,
      ],
      remember: 'Online posts are PVSS: Persistent, Visible, Spreadable, Searchable.',
    },
    {
      id: 'identity-online',
      title: 'Online identity, context collapse and digital etiquette',
      levels: [
        `<p>Online, people show their best photos and happy moments. That is not the whole story of their lives. Also, what you post can be seen by lots of people, even your future boss, so think before you post.</p>`,
        `<ul><li><b>Online identity</b>: people choose what to show, often their best side.</li>
         <li><b>Context collapse</b>: one post reaches many different groups at once (family, friends, coworkers), so it is hard to fit them all.</li>
         <li>The <b>digital divide</b>: not everyone has equal access to the internet and devices.</li>
         <li><b>Netiquette</b>: good manners online: be respectful, don't post private info, think before you share.</li></ul>`,
        `<p><b>Selective self-presentation</b> online can lift self-esteem when you view your own profile, but <b>upward social comparison</b> with others' curated highlights can lower it (Unit 2).</p>
         <p><b>Context collapse</b> (Marwick and boyd): social media flatten separate audiences into one, so messages written for friends are read by employers, patients or family. Professionals manage this through privacy settings, separate accounts, or posting only what fits every audience.</p>
         <p>The <b>digital divide</b> is unequal access to technology and the skills to use it, linked to income, age, rural location and disability. It matters in health care as patient portals and telehealth grow.</p>
         <p><b>Professional social media guidelines</b> (for example, from the National Council of State Boards of Nursing): never post patient information or photos, even without names; do not "friend" patients; remember that employers and boards can see posts; report breaches. Violations can lead to discipline or loss of a license.</p>
         <p><b>Digital etiquette</b>: match the channel to the message (Unit 1), avoid ALL CAPS (reads as shouting), respond in a reasonable time, and be careful with humor and sarcasm, which lose tone in text.</p>`,
        `<p>Research on the <b>second-level digital divide</b> (Hargittai) shows that once access is widespread, inequalities persist in skills and uses, and a "third-level" divide appears in outcomes (who benefits from being online). Studies of health portal use find older, lower-income and less educated patients use them less, which can widen health disparities unless systems design for accessibility and support.</p>`,
      ],
      remember: 'Before posting, ask: would I be fine with my patient, my boss and my grandma all reading this?',
      tryIt: 'Look at your last social media post. Which audiences could see it, and would it fit all of them?',
    },
  ],
  flashcards: [
    card('New media', 'Digital, networked, interactive technologies where users also create content.'),
    card('Computer-mediated communication (CMC)', 'Communication through digital devices: email, texting, social media, video calls.'),
    card('Social information processing theory', 'People build relationships online using available cues; it just takes longer (Walther).'),
    card('Hyperpersonal model', 'CMC can be more intimate than face to face due to selective self-presentation and idealization (Walther).'),
    card('Context collapse', 'One post reaches multiple distinct audiences at once.'),
    card('Digital divide', 'Unequal access to technology and digital skills.'),
    card('Persistence and searchability', 'Online content lasts and can be found later.'),
    card('Nursing social media rule', 'Never post patient information or photos, even without names.'),
  ],
};

const effects = {
  id: 'effects',
  title: 'Media effects and media literacy',
  summary: 'Theories explain how media shape what we think about and how we see the world. Media literacy helps you evaluate what you see.',
  objectives: [
    'Describe agenda setting, framing, cultivation, and uses and gratifications.',
    'Distinguish misinformation and disinformation.',
    'Apply media literacy steps to evaluate online information, including health claims.',
  ],
  sections: [
    {
      id: 'theories',
      title: 'Media effects theories',
      levels: [
        `<p>What we see on TV and phones can change what we think is important and what the world is like. If the news shows lots of crime, people might think the world is scarier than it is.</p>`,
        `<ul><li><b>Agenda setting</b>: media tell us what to think <b>about</b> by choosing which stories to cover.</li>
         <li><b>Framing</b>: how a story is told shapes how we understand it.</li>
         <li><b>Cultivation theory</b>: watching lots of TV makes people see the real world as more like TV (for example, more violent).</li>
         <li><b>Uses and gratifications</b>: people actively choose media to meet needs, like information, entertainment or connection.</li></ul>`,
        `<table><tr><th>Theory</th><th>Main claim</th><th>Example</th></tr>
         <tr><td><b>Agenda setting</b> (McCombs and Shaw, 1972)</td><td>Media don\'t tell us what to think, but what to think about; heavy coverage makes an issue seem important</td><td>Constant coverage of a rare illness makes people rate it a top health threat</td></tr>
         <tr><td><b>Framing</b></td><td>Emphasizing some aspects shapes interpretation</td><td>"90% survival rate" vs "10% mortality rate" for the same surgery</td></tr>
         <tr><td><b>Cultivation</b> (Gerbner)</td><td>Heavy TV viewing shapes beliefs about social reality; the <b>mean world syndrome</b></td><td>Heavy viewers overestimate crime rates</td></tr>
         <tr><td><b>Uses and gratifications</b> (Katz, Blumler)</td><td>Audiences are active and choose media to satisfy needs</td><td>Scrolling to relax or to stay connected</td></tr>
         <tr><td><b>Social learning / cognitive theory</b> (Bandura)</td><td>We learn behaviors by watching models, especially rewarded ones</td><td>Imitating behaviors seen in videos</td></tr></table>
         <p>Online, <b>algorithms</b> choose what you see based on past behavior, which can create <b>filter bubbles</b> and <b>echo chambers</b> where you mostly see views you already hold.</p>`,
        `<p>Early "magic bullet" (hypodermic needle) models assumed powerful, direct effects; the <b>two-step flow</b> (Lazarsfeld and Katz) found influence often passes through opinion leaders; later theories settled on <b>limited, conditional effects</b>. Evidence for strong filter bubbles is weaker than popular accounts suggest: studies (for example, Guess and colleagues, 2023, on Facebook during the 2020 election) found algorithmic feeds shape exposure, but changing them for months produced little measurable shift in political attitudes. Tversky and Kahneman's framing experiments (the "Asian disease problem") showed that gain vs loss frames reverse risk preferences.</p>`,
      ],
      remember: 'Agenda setting = WHAT to think about. Framing = HOW to think about it.',
    },
    {
      id: 'literacy',
      title: 'Media literacy and misinformation',
      levels: [
        `<p>Not everything online is true. Before you believe or share something, ask: Who made this? Why? Can I find it somewhere trustworthy?</p>`,
        `<ul><li><b>Media literacy</b> is the ability to find, understand, evaluate and create media wisely.</li>
         <li><b>Misinformation</b> is false information shared by mistake. <b>Disinformation</b> is false information spread on purpose to trick people.</li>
         <li>Check: who is the author, what is the evidence, when was it posted, and do trusted sources agree?</li></ul>`,
        `<p><b>Media literacy</b> is the ability to access, analyze, evaluate, create and act using all forms of communication. Key questions: Who created this message and why? What techniques grab attention? How might different people interpret it? What is left out? (Adapted from the Center for Media Literacy.)</p>
         <ul><li><b>Misinformation</b>: false or misleading information shared without intent to deceive.</li>
         <li><b>Disinformation</b>: false information created and spread deliberately.</li>
         <li><b>Malinformation</b>: true information shared to cause harm (for example, leaking private medical details).</li></ul>
         <p>The <b>SIFT</b> method (Caulfield) for checking claims quickly:</p>
         <ol><li><b>S</b>top: pause before reacting or sharing.</li>
         <li><b>I</b>nvestigate the source: who is behind it?</li>
         <li><b>F</b>ind better coverage: what do trusted sources say?</li>
         <li><b>T</b>race claims to the original context.</li></ol>
         <p>For health claims, prefer sources like the CDC, NIH (MedlinePlus), professional associations and peer-reviewed research, and be wary of sites selling the product they praise. Professional fact-checkers use <b>lateral reading</b>: opening new tabs to see what others say about a source, rather than judging it by its own looks.</p>`,
        `<p>Wineburg and McGrew's research (Stanford History Education Group) found professional fact-checkers outperformed historians and students at evaluating websites because they read laterally. <b>Inoculation</b> or <b>prebunking</b> research (van der Linden, Roozenbeek) shows that warning people about manipulation techniques in advance (like games that teach fake-news tactics) builds resistance, while corrections after exposure (debunking) work but can fade, and the "backfire effect" of corrections appears rarer than once feared.</p>`,
      ],
      remember: 'SIFT before you share: Stop, Investigate, Find better coverage, Trace.',
      tryIt: 'Find a health claim on social media. Use SIFT on it and decide whether it holds up.',
    },
  ],
  flashcards: [
    card('Agenda setting', 'Media influence what issues we think about and see as important (McCombs and Shaw).'),
    card('Framing', 'How a message is presented shapes how it is interpreted.'),
    card('Cultivation theory', 'Heavy TV viewing shapes beliefs about reality; mean world syndrome (Gerbner).'),
    card('Uses and gratifications', 'Audiences actively choose media to meet needs (information, entertainment, connection).'),
    card('Filter bubble', 'Algorithm-selected content that shows mainly what you already agree with.'),
    card('Misinformation vs disinformation', 'Misinformation: false, shared by mistake. Disinformation: false, spread on purpose.'),
    card('Media literacy', 'The ability to access, analyze, evaluate, create and act using media.'),
    card('SIFT', 'Stop, Investigate the source, Find better coverage, Trace claims to the original.'),
    card('Lateral reading', 'Checking what other sources say about a source instead of judging it by its own site.'),
  ],
};

const unit = {
  id: 'media',
  title: 'New Media',
  intro: 'How digital media change communication, identity and relationships, what media effects research says, and how to be media literate.',
  lessons: [online, effects],
  glossary: [
    term('CMC', 'Computer-mediated communication.', 'online'),
    term('Hyperpersonal', 'Online communication that becomes more intimate than face to face.', 'online'),
    term('Context collapse', 'Multiple audiences merged into one online.', 'online'),
    term('Digital divide', 'Unequal access to technology and digital skills.', 'online'),
    term('Netiquette', 'Etiquette for online communication.', 'online', 'NET-ih-ket'),
    term('Online disinhibition', 'Reduced restraint in online communication.', 'online'),
    term('Agenda setting', 'Media shaping which issues seem important.', 'effects'),
    term('Framing', 'Shaping interpretation through emphasis and presentation.', 'effects'),
    term('Cultivation theory', 'Long-term TV exposure shapes views of reality.', 'effects'),
    term('Echo chamber', 'An environment where people mainly encounter views like their own.', 'effects'),
    term('Disinformation', 'Deliberately false information.', 'effects'),
    term('Media literacy', 'Ability to access, analyze, evaluate and create media.', 'effects'),
  ],
  questions: [
    q('m1', 'online', 1, 'Why is it easier to misunderstand a text than a face-to-face talk?', ['You can\'t see faces or hear tone', 'Texts are always rude', 'Phones change the words'], 0, 'Fewer nonverbal cues means more guessing.'),
    q('m2', 'online', 1, 'Before posting something online, it is smart to:', ['Think about who might see it', 'Post it as fast as possible', 'Share private information'], 0, 'Posts can reach many people.'),
    q('m3', 'online', 2, 'Communication through digital devices like texting and social media is called:', ['Computer-mediated communication', 'Intrapersonal communication', 'Proxemics', 'Public speaking'], 0, 'CMC.'),
    q('m4', 'online', 2, 'People adding emojis to texts are trying to replace missing:', ['Nonverbal cues', 'Words', 'Channels', 'Audiences'], 0, 'Emojis act as nonverbal substitutes.'),
    q('m5', 'online', 2, 'A post meant for friends is also seen by your boss and grandmother. This is:', ['Context collapse', 'The digital divide', 'Agenda setting', 'Cultivation'], 0, 'Separate audiences collapse into one.'),
    q('m6', 'online', 2, 'Unequal access to the internet and devices is the:', ['Digital divide', 'Filter bubble', 'Hyperpersonal model', 'Context collapse'], 0, 'Linked to income, age, location and disability.'),
    q('m7', 'online', 2, 'Which is a professional social media rule for nurses?', ['Never post patient information or photos, even without names', 'Friend your patients so they can reach you', 'Post about interesting cases if you change names', 'Share coworkers\' mistakes to teach others'], 0, 'Patient privacy is protected even if names are removed.'),
    q('m8', 'online', 2, 'Typing a message in ALL CAPS usually reads as:', ['Shouting', 'Polite emphasis', 'Formal writing', 'A whisper'], 0, 'A basic netiquette rule.'),
    q('m9', 'online', 3, 'Social information processing theory says online relationships:', ['Can develop fully, but take more time', 'Can never become close', 'Are always more intimate than face to face', 'Require video to work'], 0, 'People adapt to available cues over time.'),
    q('m10', 'online', 3, 'The hyperpersonal model explains why online relationships can feel unusually intimate because of:', ['Selective self-presentation and idealization', 'More nonverbal cues', 'Synchronous channels only', 'The digital divide'], 0, 'Senders edit; receivers fill gaps positively.'),
    q('m11', 'online', 3, 'Which property of networked media means old posts can be found years later?', ['Persistence and searchability', 'Synchronicity', 'Richness', 'Proximity'], 0, 'Posts last and can be searched.'),
    q('m12', 'online', 3, 'Why does the digital divide matter in health care?', ['Patients without access or skills may miss portals and telehealth', 'Every patient uses portals equally', 'It only affects teenagers', 'It improves equality automatically'], 0, 'Unequal access can widen health disparities.'),
    q('m13', 'online', 3, 'Feeling worse about your life after scrolling through friends\' vacation photos reflects:', ['Upward social comparison', 'Agenda setting', 'Uses and gratifications', 'The hyperpersonal model'], 0, 'Comparing to curated highlights lowers self-esteem.'),
    q('m14', 'online', 3, 'Select all key properties of networked communication (boyd).', ['Persistence', 'Visibility', 'Spreadability', 'Searchability', 'Invisibility'], [0, 1, 2, 3], 'Online content tends to be highly visible, not invisible.'),
    q('m15', 'online', 3, 'People saying cruel things online they would never say face to face shows:', ['Toxic online disinhibition', 'Media literacy', 'Agenda setting', 'Framing'], 0, 'Anonymity and distance loosen restraint.'),
    q('m16', 'online', 4, 'Hargittai\'s "second-level digital divide" refers to differences in:', ['Online skills and uses once access is available', 'Internet speed only', 'Number of devices owned', 'Social media followers'], 0, 'Access alone does not end inequality.'),
    q('e1', 'effects', 1, 'Is everything you see online true?', ['No, check before you believe it', 'Yes, always', 'Only if it has a picture'], 0, 'Always check sources.'),
    q('e2', 'effects', 1, 'Watching lots of scary crime shows might make someone think the world is:', ['More dangerous than it really is', 'Safer than it is', 'Exactly like TV'], 0, 'That is cultivation theory\'s mean world idea.'),
    q('e3', 'effects', 2, 'The idea that media tell us what to think about, not what to think, is:', ['Agenda setting', 'Cultivation', 'Uses and gratifications', 'Social learning'], 0, 'McCombs and Shaw.'),
    q('e4', 'effects', 2, 'Describing a surgery as having a "90% survival rate" rather than a "10% death rate" is:', ['Framing', 'Agenda setting', 'Cultivation', 'Context collapse'], 0, 'Same facts, different frame.'),
    q('e5', 'effects', 2, 'The theory that audiences actively choose media to meet their needs is:', ['Uses and gratifications', 'Cultivation', 'Magic bullet', 'Agenda setting'], 0, 'Audiences are active.'),
    q('e6', 'effects', 2, 'False information shared by mistake is:', ['Misinformation', 'Disinformation', 'Malinformation', 'Framing'], 0, 'No intent to deceive.'),
    q('e7', 'effects', 2, 'False information spread on purpose to deceive is:', ['Disinformation', 'Misinformation', 'Agenda setting', 'Media literacy'], 0, 'Deliberate deception.'),
    q('e8', 'effects', 2, 'Algorithms showing you mostly content you already agree with create a:', ['Filter bubble', 'Digital divide', 'Context collapse', 'Hyperpersonal effect'], 0, 'Personalized feeds narrow exposure.'),
    q('e9', 'effects', 3, 'What does SIFT stand for?', ['Stop, Investigate the source, Find better coverage, Trace claims', 'Search, Identify, Filter, Trust', 'Share, Inform, Follow, Tag', 'Scan, Ignore, Forward, Tell'], 0, 'Caulfield\'s quick checking method.'),
    q('e10', 'effects', 3, 'Opening new tabs to see what other sources say about a website is called:', ['Lateral reading', 'Vertical reading', 'Framing', 'Agenda setting'], 0, 'Fact-checkers read laterally.'),
    q('e11', 'effects', 3, 'Gerbner\'s "mean world syndrome" is associated with:', ['Cultivation theory', 'Uses and gratifications', 'Agenda setting', 'Framing'], 0, 'Heavy viewers see the world as more dangerous.'),
    q('e12', 'effects', 3, 'Leaking someone\'s true medical diagnosis to embarrass them is:', ['Malinformation', 'Misinformation', 'Disinformation', 'Framing'], 0, 'True information shared to cause harm.'),
    q('e13', 'effects', 3, 'Which source is most trustworthy for a health claim?', ['MedlinePlus from the National Institutes of Health', 'A site selling the supplement it praises', 'An anonymous viral post', 'A celebrity\'s video'], 0, 'Government and peer-reviewed sources without a sales motive.'),
    q('e14', 'effects', 3, 'Select all media literacy questions to ask about a message.', ['Who created it and why?', 'What is left out?', 'How might others interpret it?', 'How many likes does it have?'], [0, 1, 2], 'Popularity does not equal accuracy.'),
    q('e15', 'effects', 3, 'People imitate a behavior they saw rewarded in a video. Which theory explains this?', ['Social learning (cognitive) theory', 'Agenda setting', 'Uses and gratifications', 'Framing'], 0, 'Bandura: we learn from observed models.'),
    q('e16', 'effects', 4, 'Inoculation (prebunking) research suggests resistance to misinformation is built by:', ['Warning people about manipulation techniques in advance', 'Never discussing misinformation', 'Only correcting after exposure', 'Banning all social media'], 0, 'Pre-exposure to weakened tactics builds resistance.'),
  ],
};

// Lesson 3 lives in content/more/ to keep this file a manageable size.
unit.lessons.push(more.lesson);
unit.glossary.push(...more.glossary);
unit.questions.push(...more.questions);

export default unit;
