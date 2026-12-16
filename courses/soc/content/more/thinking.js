// Build-out for Unit 1: Thinking Like a Sociologist. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const applying = {
  id: 'applying-lenses',
  title: 'Putting the perspectives to work on one topic',
  levels: [
    `<p>Let\'s look at one thing, like college sports, through different "glasses." One pair shows how it helps the school. Another shows who gets rich and who doesn\'t. Another shows what being a fan means to people.</p>`,
    `<p>Take <b>college sports</b> as an example:</p>
     <ul><li><b>Functionalist</b>: sports build school spirit, bring in money and alumni support, and teach teamwork (manifest functions); they also give communities shared identity (a latent function). Dysfunction: injuries and academic shortcuts.</li>
     <li><b>Conflict</b>: universities and coaches earn millions while most athletes, many of them Black and from low-income families, were long unpaid.</li>
     <li><b>Feminist</b>: men\'s sports get more money and media coverage; Title IX changed this partly.</li>
     <li><b>Symbolic interactionist</b>: what does it mean to be a "student-athlete"? How do fans build identity through team symbols?</li></ul>`,
    `<ul><li>Each perspective asks different questions, so each sees different things. Most sociologists combine them.</li>
     <li><b>Macro</b> perspectives (functionalist, conflict) look at large structures; <b>micro</b> (symbolic interactionism) looks at face-to-face interaction. Feminist theory works at both levels.</li>
     <li>Evaluating theories: functionalism is criticized for justifying the status quo; conflict theory for downplaying cooperation and stability; symbolic interactionism for ignoring large structures and power.</li>
     <li>Exam tip: look for key words. <b>"Function," "stability," "purpose"</b> point to functionalism. <b>"Power," "inequality," "who benefits"</b> point to conflict. <b>"Meaning," "symbols," "interaction," "labels"</b> point to symbolic interactionism. <b>"Gender," "patriarchy"</b> point to feminist theory.</li></ul>`,
    `<p>Applied to health care: functionalists see hospitals restoring people to their roles; conflict theorists highlight unequal access and profit; feminists note the gendered division between medicine and nursing; interactionists study how doctors and patients negotiate the meaning of symptoms.</p>`,
  ],
  remember: 'Function/stability = functionalist. Power/who benefits = conflict. Meaning/symbols = interactionist. Gender = feminist.',
};

const laterVoices = {
  id: 'later-voices',
  title: 'Later voices who shaped modern sociology',
  levels: [
    `<p>After the first sociologists, many others added new ideas: some about how society fits together, some about how everyday life works, and some about how race and gender shape our lives.</p>`,
    `<ul><li><b>Talcott Parsons</b>: built functionalism into the dominant American theory in the 1950s.</li>
     <li><b>Robert Merton</b>: manifest and latent functions, dysfunctions, and strain theory.</li>
     <li><b>C. Wright Mills</b>: the sociological imagination and the power elite.</li>
     <li><b>Erving Goffman</b>: dramaturgy, stigma and total institutions.</li>
     <li><b>Patricia Hill Collins</b>: Black feminist thought and the "matrix of domination."</li>
     <li><b>Pierre Bourdieu</b>: cultural capital.</li></ul>`,
    `<ul><li><b>Herbert Blumer</b> coined the term <b>symbolic interactionism</b> in 1937, building on George Herbert Mead.</li>
     <li><b>Ida B. Wells-Barnett</b> used data to document lynching in the 1890s, early public sociology.</li>
     <li><b>Dorothy Smith</b> developed <b>standpoint theory</b>: knowledge depends on social position, so women\'s everyday experience reveals things mainstream sociology missed.</li>
     <li><b>Patricia Hill Collins</b> extended intersectionality with the <b>matrix of domination</b>: race, class, gender and sexuality interlock as systems of power.</li>
     <li><b>Randall Collins</b> and <b>Lewis Coser</b> developed conflict theory beyond Marx, noting conflict can also unite groups.</li></ul>`,
    `<p>Public sociology (Michael Burawoy, 2004 ASA address) calls on sociologists to engage audiences beyond academia, a tradition that runs from Addams and Du Bois to today\'s research on health equity and policy.</p>`,
  ],
  remember: 'Parsons built functionalism. Blumer named symbolic interactionism. Collins (Patricia Hill) built Black feminist thought.',
};

export default {
  sections: { perspectives: [applying], founders: [laterVoices] },
  flashcards: {
    perspectives: [
      { front: 'Key words: functionalism', back: 'Function, stability, purpose, order, interdependence.' },
      { front: 'Key words: conflict theory', back: 'Power, inequality, competition, who benefits, exploitation.' },
      { front: 'Key words: symbolic interactionism', back: 'Meaning, symbols, interaction, labels, definitions of the situation.' },
    ],
    founders: [
      { front: 'Talcott Parsons', back: 'Made functionalism the leading American theory in the mid-1900s.' },
      { front: 'Herbert Blumer', back: 'Coined the term symbolic interactionism (1937).' },
      { front: 'Ida B. Wells-Barnett', back: 'Journalist and researcher who documented lynching with data.' },
      { front: 'Standpoint theory', back: 'Dorothy Smith: knowledge depends on social position; women\'s experience reveals hidden patterns.' },
      { front: 'Matrix of domination', back: 'Patricia Hill Collins: race, class, gender and sexuality as interlocking systems of power.' },
    ],
  },
  questions: [
    mc('k1', 'perspectives', 3, 'A sociologist argues college football brings in money, builds school spirit and connects alumni. This is a ___ analysis.', ['functionalist', 'conflict', 'symbolic interactionist', 'feminist'], 0, 'Focus on functions and stability.', ['apply']),
    mc('k2', 'perspectives', 3, 'A sociologist points out that universities earned billions from athletes who were long unpaid. This is a ___ analysis.', ['conflict', 'functionalist', 'symbolic interactionist', 'exchange'], 0, 'Who benefits? Conflict theory.', ['apply']),
    mc('k3', 'perspectives', 3, 'A researcher interviews fans about what wearing team colors means to their identity. This is a ___ analysis.', ['symbolic interactionist', 'functionalist', 'conflict', 'macro-level'], 0, 'Meanings and symbols.', ['apply']),
    mc('k4', 'perspectives', 3, 'A study finds women\'s teams get a small share of sports media coverage. Which perspective is most directly at work?', ['feminist', 'functionalist', 'symbolic interactionist only', 'rational choice'], 0, 'Gender inequality is the focus.', ['apply']),
    mc('k5', 'perspectives', 3, 'A common criticism of functionalism is that it...', ['tends to justify the status quo', 'ignores social structure', 'focuses only on micro interaction', 'overemphasizes conflict'], 0, 'If it exists, it must serve a function?'),
    mc('k6', 'perspectives', 3, 'A common criticism of symbolic interactionism is that it...', ['overlooks large-scale structures and power', 'ignores meaning', 'only studies economics', 'assumes society is always stable'], 0, 'It is a micro perspective.'),
    mc('k7', 'founders', 2, 'Who coined the term "symbolic interactionism"?', ['Herbert Blumer', 'Talcott Parsons', 'Karl Marx', 'Auguste Comte'], 0, 'Blumer built on Mead\'s ideas.'),
    mc('k8', 'founders', 3, 'Patricia Hill Collins\'s "matrix of domination" describes...', ['race, class, gender and sexuality as interlocking systems of power', 'the stages of moral development', 'bureaucratic rules', 'the demographic transition'], 0, 'An intersectional framework.'),
    mc('k9', 'founders', 3, 'Dorothy Smith\'s standpoint theory argues that...', ['knowledge depends on social position, and women\'s experiences reveal what was missed', 'society is held together by shared values', 'all knowledge is value-free', 'class is the only important division'], 0, 'Standpoint matters for what we see.'),
    mc('k10', 'founders', 2, 'Which scholar used statistics to document lynching in the 1890s?', ['Ida B. Wells-Barnett', 'Harriet Martineau', 'Herbert Spencer', 'Talcott Parsons'], 0, 'Early data-driven public sociology.'),
    sata('k11', 'perspectives', 3, 'Which are macro-level perspectives? Select all that apply.', ['functionalism', 'conflict theory', 'symbolic interactionism', 'dramaturgy'], [0, 1], 'Symbolic interactionism and dramaturgy are micro.'),
  ],
  who: [
    ['Auguste Comte', 'coining the word "sociology" and positivism', 'founders'],
    ['Harriet Martineau', 'translating Comte and studying society in America', 'founders'],
    ['Herbert Spencer', 'social Darwinism ("survival of the fittest")', 'founders'],
    ['Emile Durkheim', 'social facts and the study of suicide rates', 'founders'],
    ['Max Weber', 'Verstehen (understanding) and value-free sociology', 'founders'],
    ['Jane Addams', 'Hull House and applied sociology', 'founders'],
    ['C. Wright Mills', 'the sociological imagination', 'imagination'],
    ['Robert Merton', 'manifest and latent functions', 'perspectives'],
    ['Herbert Blumer', 'coining the term symbolic interactionism', 'founders'],
    ['Patricia Hill Collins', 'the matrix of domination and Black feminist thought', 'founders'],
    ['Dorothy Smith', 'standpoint theory', 'founders'],
    ['Ida B. Wells-Barnett', 'data documenting lynching', 'founders'],
  ],
};
