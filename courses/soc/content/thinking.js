// Unit 1: Thinking Like a Sociologist (Benokraitis SOC 7e ch. 1; OpenStax Intro to Sociology 3e ch. 1).
// Written fresh for this app at four depth levels. Nothing is copied from the textbook.
import { mc, sata, extend } from './helpers.js';
import more from './more/thinking.js';

const imagination = {
  id: 'imagination',
  title: 'What sociology is and the sociological imagination',
  summary: 'Sociology studies how groups, rules and social forces shape our lives, often in ways we do not notice.',
  objectives: [
    'Define sociology and explain how it differs from common sense.',
    'Explain C. Wright Mills\'s sociological imagination, including personal troubles and public issues.',
    'Describe how social structure and agency both shape what people do.',
    'Give reasons why sociology is useful in everyday life and in careers like nursing.',
  ],
  sections: [
    {
      id: 'what-is-soc',
      title: 'What sociology studies',
      levels: [
        `<p>Think about your family, your friends, your school and your town. Each one has its own rules, even if nobody wrote them down. Sociology is the study of people in groups: how we act together, why we follow the rules we follow, and how those groups change us.</p>
         <p>A sociologist is like a detective who looks for patterns. Not "why did <i>this one</i> person do that?" but "why do <i>lots</i> of people do that?"</p>`,
        `<p><b>Sociology</b> is the scientific study of social life, social interaction, groups and whole societies. It looks for <b>patterns</b>: things that happen again and again across many people.</p>
         <p>Sociology is different from <b>common sense</b>. Common sense says things like "opposites attract" or "people are poor because they don't work hard." Sociologists test ideas like these with evidence, and often find they are wrong or only part of the story. (Research shows people usually pair up with partners <i>similar</i> to them, for example.)</p>
         <p>A <b>society</b> is a group of people who share a territory and a culture and who interact with each other.</p>`,
        `<p><b>Sociology</b> is the systematic, scientific study of social behavior and human groups. Its core idea is that human behavior is shaped by <b>social forces</b> (family, social class, gender, race, religion, the economy) and not only by individual choices or biology.</p>
         <ul><li><b>Society</b>: people who share a culture and territory and interact.</li>
         <li><b>Social structure</b>: the stable, organized patterns of relationships and institutions (family, economy, education) that shape behavior.</li>
         <li><b>Agency</b>: individuals' ability to make choices and act. Sociologists study how structure and agency push on each other.</li></ul>
         <p><b>Why not just use common sense?</b> Common sense is often contradictory ("birds of a feather flock together" versus "opposites attract") and based on personal experience. Sociology uses systematic research so conclusions rest on evidence, not anecdotes.</p>
         <p>Sociology overlaps other <b>social sciences</b>: psychology (individual minds), anthropology (cultures, often small or historic), economics (production and exchange), political science (power and government), and history. Sociology's focus is the group and the patterns of social life.</p>`,
        `<p>Sociology sits in a long debate about <b>structure versus agency</b>. Anthony Giddens's structuration theory argues the two cannot be separated: structures exist only because people keep enacting them, and people act using the rules and resources structures provide. Pierre Bourdieu's <i>habitus</i> (deeply learned dispositions tied to class position) is another bridge: your choices feel free, but your sense of what is "for people like me" was shaped by where you grew up.</p>
         <p>Sociologists also debate whether the field should be a neutral science or should aim to improve society. Michael Burawoy's call for "public sociology" argues that sociologists should engage with communities and public debate, not only with other academics.</p>`,
      ],
      remember: 'Sociology asks "why do LOTS of people do this?" Psychology asks "why did THIS person do this?"',
    },
    {
      id: 'soc-imagination',
      title: 'The sociological imagination',
      levels: [
        `<p>Imagine you can't find a job. You might feel it's all your fault. But what if a big factory in town closed and thousands of people lost jobs at the same time? Then it isn't just about you. Something bigger is happening.</p>
         <p>Seeing how big things in the world touch your own small life is called the <b>sociological imagination</b>.</p>`,
        `<p>The sociologist <b>C. Wright Mills</b> (1959) said we need a <b>sociological imagination</b>: the ability to see the connection between our own lives and the larger society and history around us.</p>
         <ul><li><b>Personal troubles</b> are private problems that affect one person or a few people (one person loses a job).</li>
         <li><b>Public issues</b> are problems that affect many people and come from the way society is organized (millions lose jobs in a recession).</li></ul>
         <p>The sociological imagination lets us see when a "personal" problem is really a public issue.</p>`,
        `<p><b>C. Wright Mills</b>, <i>The Sociological Imagination</i> (1959): the ability to grasp the relationship between <b>biography</b> (individual life) and <b>history</b> (social forces), and to see the link between <b>personal troubles</b> and <b>public issues</b>.</p>
         <table><tr><th></th><th>Personal trouble</th><th>Public issue</th></tr>
         <tr><td>Scope</td><td>One person and their immediate relationships</td><td>Many people; rooted in social structure</td></tr>
         <tr><td>Example</td><td>A student drops out because she cannot afford tuition</td><td>Rising tuition and student debt push thousands out of college</td></tr>
         <tr><td>Example</td><td>A couple divorces</td><td>Divorce rates shift with laws, women's employment and economic change</td></tr></table>
         <p>Mills's classic example: if one person is unemployed, look at their skills and character. If millions are unemployed, the cause lies in the economy, not in millions of personal failings.</p>
         <p><b>Durkheim's study of suicide</b> (1897) is the classic demonstration: even the most personal act has social patterns. Rates differed by religion, marital status and economic change, which pointed to differences in <b>social integration</b>, not just individual psychology.</p>`,
        `<p>Peter Berger described sociology as "seeing the general in the particular" and "the strange in the familiar": learning to look at routines you take for granted as if you were an outsider. This is sometimes called "making the familiar strange."</p>
         <p>Critics note that the troubles/issues distinction can be overdrawn: nearly every personal trouble has structural roots, and nearly every public issue is lived as personal trouble. Contemporary work on "structural vulnerability" in health care (for example, how housing, transport and work schedules shape a patient's ability to follow a care plan) is a direct descendant of Mills's idea.</p>`,
      ],
      remember: 'Mills: Troubles are Tiny (one person), Issues are Immense (many people, social structure).',
    },
  ],
  flashcards: [
    { front: 'Sociology', back: 'The systematic, scientific study of social behavior, human groups and societies.' },
    { front: 'Sociological imagination', back: 'C. Wright Mills: the ability to see the link between your own life (biography) and larger social forces (history).' },
    { front: 'Personal trouble vs. public issue', back: 'A trouble affects one person and their circle; an issue affects many people and comes from social structure.' },
    { front: 'Social structure', back: 'Stable, organized patterns of relationships and institutions that shape behavior.' },
    { front: 'Agency', back: 'People\'s capacity to make choices and act, even within social constraints.' },
    { front: 'Why isn\'t common sense enough?', back: 'It is often contradictory and based on personal experience; sociology tests ideas with systematic evidence.' },
    { front: 'Society', back: 'A group of people who share a territory and culture and interact with each other.' },
  ],
};

const founders = {
  id: 'founders',
  title: 'The founders of sociology',
  summary: 'Sociology grew out of the upheaval of the Industrial Revolution. A handful of thinkers set its key questions.',
  objectives: [
    'Explain why sociology emerged in the 1800s.',
    'Match Comte, Martineau, Spencer, Marx, Durkheim and Weber to their key ideas.',
    'Describe the contributions of early American sociologists W. E. B. Du Bois and Jane Addams.',
  ],
  sections: [
    {
      id: 'european-founders',
      title: 'European founders',
      levels: [
        `<p>About 200 years ago, people moved from farms into big cities to work in factories. Life changed fast and was often hard. Some thinkers asked: how does a society hold together when everything is changing? Those thinkers started sociology.</p>
         <p>One of them, Karl Marx, thought rich factory owners and poor workers would always fight. Another, Émile Durkheim, wondered what glues people together.</p>`,
        `<p>Sociology began in Europe in the 1800s, during the <b>Industrial Revolution</b>, when people left farms for crowded cities and factories.</p>
         <ul><li><b>Auguste Comte</b> coined the word "sociology" and argued society should be studied scientifically (<b>positivism</b>).</li>
         <li><b>Harriet Martineau</b> translated Comte, wrote about society in the United States, and criticized slavery and the treatment of women. She is often called the first woman sociologist.</li>
         <li><b>Herbert Spencer</b> compared society to a living body and coined "survival of the fittest."</li>
         <li><b>Karl Marx</b> said history is driven by <b>class conflict</b> between owners (bourgeoisie) and workers (proletariat).</li>
         <li><b>Émile Durkheim</b> studied what holds society together (<b>social solidarity</b>) and showed suicide has social causes.</li>
         <li><b>Max Weber</b> said sociologists must understand the meanings people give their actions (<b>Verstehen</b>) and studied bureaucracy and religion.</li></ul>`,
        `<table><tr><th>Founder</th><th>Key ideas</th></tr>
         <tr><td><b>Auguste Comte</b> (1798 to 1857)</td><td>Named sociology. <b>Positivism</b>: society can be studied with scientific methods. Saw sociology as the "queen" of sciences.</td></tr>
         <tr><td><b>Harriet Martineau</b> (1802 to 1876)</td><td>Translated Comte into English. <i>Society in America</i>: compared the country's democratic ideals with slavery and women's limited rights. Wrote on research methods.</td></tr>
         <tr><td><b>Herbert Spencer</b> (1820 to 1903)</td><td>Society as an organism whose parts work together; social evolution. "Survival of the fittest" (social Darwinism), later used to justify inequality.</td></tr>
         <tr><td><b>Karl Marx</b> (1818 to 1883)</td><td>Economic system shapes society. <b>Class conflict</b> between the <b>bourgeoisie</b> (owners of the means of production) and the <b>proletariat</b> (workers). <b>Alienation</b> of workers. <b>False consciousness</b> vs. <b>class consciousness</b>. Predicted revolution.</td></tr>
         <tr><td><b>Émile Durkheim</b> (1858 to 1917)</td><td><b>Social facts</b> (forces outside the individual that shape behavior). <b>Social solidarity</b>: <b>mechanical</b> (shared beliefs, traditional societies) vs. <b>organic</b> (interdependence, modern division of labor). <b>Anomie</b>: normlessness. <i>Suicide</i> (1897).</td></tr>
         <tr><td><b>Max Weber</b> (1864 to 1920)</td><td><b>Verstehen</b> (understanding meaning). <b>Value-free</b> sociology. <b>Ideal types</b>. <b>Bureaucracy</b> and <b>rationalization</b>. <i>The Protestant Ethic and the Spirit of Capitalism</i>. Class, status and power.</td></tr></table>`,
        `<p>Durkheim's four types of suicide map onto two dimensions: <b>integration</b> (egoistic when too low, altruistic when too high) and <b>regulation</b> (anomic when too low, fatalistic when too high). Modern research still uses these ideas, for example in "deaths of despair" research on rising mortality from suicide, overdose and alcohol among less-educated Americans.</p>
         <p>Classical sociology's "canon" of three white European men (Marx, Durkheim, Weber) has been widely criticized. Scholars now emphasize Martineau, Du Bois, Ida B. Wells, Anna Julia Cooper, and non-Western thinkers such as Ibn Khaldun, whose 14th century work on group cohesion (<i>asabiyyah</i>) anticipated Durkheim.</p>`,
      ],
      remember: 'Marx = Money and conflict. Durkheim = Doing it together (solidarity). Weber = Why people do it (meaning, Verstehen).',
    },
    {
      id: 'american-founders',
      title: 'Early American sociology',
      levels: [
        `<p>In America, some early sociologists wanted to fix problems they saw right in front of them. Jane Addams opened a house in Chicago where poor families could get help and learn. W. E. B. Du Bois studied how Black Americans were treated unfairly and fought to change it.</p>`,
        `<p>American sociology grew in the late 1800s and early 1900s, especially at the University of Chicago.</p>
         <ul><li><b>W. E. B. Du Bois</b> was the first African American to earn a PhD from Harvard. His study <i>The Philadelphia Negro</i> (1899) carefully documented the lives of Black residents of one city. He described <b>double consciousness</b>: seeing yourself through your own eyes and through the eyes of a society that looks down on you. He helped found the NAACP.</li>
         <li><b>Jane Addams</b> co-founded <b>Hull House</b> in Chicago, a settlement house serving poor immigrants, and won the Nobel Peace Prize. She is an early example of applied sociology.</li></ul>`,
        `<ul><li><b>W. E. B. Du Bois</b> (1868 to 1963): <i>The Philadelphia Negro</i> (1899) was one of the first major empirical community studies in American sociology, combining surveys, interviews and maps. <b>Double consciousness</b> (<i>The Souls of Black Folk</i>, 1903). Argued racism, not inferiority, explained Black disadvantage. Co-founded the NAACP. Long excluded from mainstream sociology because of racism.</li>
         <li><b>Jane Addams</b> (1860 to 1935): Hull House (1889) offered child care, classes and services, and gathered data on immigrant neighborhoods. Pushed for child labor laws, juvenile courts and women's suffrage. First American woman to win the Nobel Peace Prize (1931).</li>
         <li><b>The Chicago School</b> (early 1900s) used the city as a laboratory: field research on neighborhoods, immigrants and crime, and the roots of symbolic interactionism (George Herbert Mead).</li></ul>
         <p><b>Basic vs. applied sociology</b>: basic (pure) sociology seeks knowledge for its own sake; applied sociology uses sociological knowledge to solve practical problems. Addams is a classic applied example.</p>`,
        `<p>Du Bois's Atlanta Sociological Laboratory (from 1897) ran annual empirical studies of Black life years before the Chicago School became famous for similar work. Aldon Morris's <i>The Scholar Denied</i> (2015) argues that Du Bois founded the first American school of scientific sociology and was written out of the discipline's history. Patricia Hill Collins and others extend Du Bois's double consciousness into the "outsider within" standpoint.</p>`,
      ],
      remember: 'Du Bois = Double consciousness. Addams = Applied (Hull House).',
    },
  ],
  flashcards: [
    { front: 'Auguste Comte', back: 'Coined "sociology"; positivism (study society with scientific methods).' },
    { front: 'Harriet Martineau', back: 'Early woman sociologist; translated Comte; wrote Society in America, criticizing slavery and women\'s treatment.' },
    { front: 'Herbert Spencer', back: 'Society as an organism; social evolution; "survival of the fittest" (social Darwinism).' },
    { front: 'Karl Marx', back: 'Class conflict between bourgeoisie (owners) and proletariat (workers); alienation; class consciousness.' },
    { front: 'Émile Durkheim', back: 'Social facts, social solidarity (mechanical vs. organic), anomie, and the social causes of suicide.' },
    { front: 'Max Weber', back: 'Verstehen (understanding meaning), value-free research, bureaucracy, the Protestant ethic.' },
    { front: 'W. E. B. Du Bois', back: 'The Philadelphia Negro; double consciousness; co-founded the NAACP.' },
    { front: 'Jane Addams', back: 'Hull House settlement in Chicago; applied sociology and social reform; Nobel Peace Prize.' },
    { front: 'Anomie', back: 'Durkheim: a state of normlessness, when rules are unclear or break down.' },
  ],
};

const perspectives = {
  id: 'perspectives',
  title: 'Theoretical perspectives',
  summary: 'Four big lenses (functionalist, conflict, feminist and symbolic interactionist) let you look at any topic from different angles.',
  objectives: [
    'Distinguish macro-level and micro-level analysis.',
    'Explain the main assumptions of functionalism, conflict theory, feminist theory and symbolic interactionism.',
    'Apply each perspective to an everyday topic.',
    'Define manifest functions, latent functions and dysfunctions.',
  ],
  sections: [
    {
      id: 'four-lenses',
      title: 'Four lenses for looking at society',
      levels: [
        `<p>Imagine four people wearing different glasses looking at the same school.</p>
         <ul><li>One says: "Look how all the parts work together, like a machine!"</li>
         <li>One says: "Look who gets the best stuff and who gets left out. That's not fair!"</li>
         <li>One says: "Look how the girls and boys are treated differently."</li>
         <li>One says: "Look at how kids talk and what their words and smiles mean."</li></ul>
         <p>Each pair of glasses shows something real. Sociologists use all four.</p>`,
        `<p>A <b>theory</b> is a set of ideas that explains how things are related. Sociologists use a few big <b>theoretical perspectives</b>:</p>
         <ul><li><b>Functionalism</b> (Durkheim, Parsons, Merton): society is like a body whose parts work together to keep it stable.</li>
         <li><b>Conflict theory</b> (Marx): society is made of groups competing for scarce resources like money and power. Inequality benefits those on top.</li>
         <li><b>Feminist theory</b>: looks at how gender shapes power and inequality, often focusing on women's experiences.</li>
         <li><b>Symbolic interactionism</b> (Mead, Blumer): society is made through everyday interaction and the meanings we give to symbols like words and gestures.</li></ul>
         <p>Functionalism, conflict and feminist theory are <b>macro-level</b> (big picture). Symbolic interactionism is <b>micro-level</b> (face to face).</p>`,
        `<table><tr><th>Perspective</th><th>Level</th><th>View of society</th><th>Key questions</th></tr>
         <tr><td><b>Functionalist</b> (Durkheim, Talcott Parsons, Robert Merton)</td><td>Macro</td><td>A system of interrelated parts that work together to maintain stability and consensus</td><td>What does this do for society? How does it contribute to stability?</td></tr>
         <tr><td><b>Conflict</b> (Marx, C. Wright Mills)</td><td>Macro</td><td>Groups compete over scarce resources; inequality is maintained by the powerful; change comes from conflict</td><td>Who benefits? Who loses? How is power used?</td></tr>
         <tr><td><b>Feminist</b> (Martineau, Dorothy Smith, Patricia Hill Collins)</td><td>Mostly macro, also micro</td><td>Gender is a central organizer of social life; patriarchy creates inequality</td><td>How does this affect women and men differently? How do gender, race and class intersect?</td></tr>
         <tr><td><b>Symbolic interactionist</b> (George Herbert Mead, Charles Horton Cooley, Herbert Blumer, Erving Goffman)</td><td>Micro</td><td>Society is created and maintained through face-to-face interaction and shared symbols</td><td>How do people define this situation? What does it mean to them?</td></tr></table>
         <p><b>Robert Merton</b> refined functionalism:</p>
         <ul><li><b>Manifest functions</b>: intended, recognized consequences (college teaches job skills).</li>
         <li><b>Latent functions</b>: unintended, often unrecognized consequences (college is where many people meet a future spouse).</li>
         <li><b>Dysfunctions</b>: consequences that disrupt the system (college debt delays home buying).</li></ul>
         <p><b>Intersectionality</b> (Kimberlé Crenshaw, Patricia Hill Collins): race, class, gender and other statuses interlock, so a Black woman's experience is not simply "women's experience" plus "Black experience."</p>`,
        `<p>Other perspectives you may meet: <b>rational choice / exchange theory</b> (people weigh costs and rewards in social interaction; George Homans, Peter Blau), <b>postmodern theory</b> (skeptical of grand explanations, focused on fragmentation and media-saturated reality; Jean Baudrillard), and <b>critical race theory</b> (racism is embedded in law and institutions, not just individual attitudes).</p>
         <p>Functionalism dominated American sociology in the 1950s but was criticized for justifying the status quo and for having trouble explaining change. Conflict theory is criticized for underplaying cooperation and stability. Interactionism is criticized for neglecting large structures. Most working sociologists combine lenses depending on the question.</p>`,
      ],
      remember: 'F-C-F-S: Functionalists see Fit, Conflict theorists see Competition, Feminists see gender, Symbolic interactionists see Symbols. Only SI is micro.',
    },
  ],
  flashcards: [
    { front: 'Functionalist perspective', back: 'Macro. Society is a system of parts working together for stability. (Durkheim, Parsons, Merton)' },
    { front: 'Conflict perspective', back: 'Macro. Groups compete for scarce resources; the powerful maintain inequality. (Marx)' },
    { front: 'Feminist perspective', back: 'Gender is a central source of inequality and power; includes intersectionality.' },
    { front: 'Symbolic interactionism', back: 'Micro. Society is built through everyday interaction and shared meanings of symbols. (Mead, Cooley, Blumer, Goffman)' },
    { front: 'Manifest vs. latent function', back: 'Manifest: intended and recognized. Latent: unintended and often unnoticed. (Merton)' },
    { front: 'Dysfunction', back: 'A consequence that disrupts or harms the social system.' },
    { front: 'Macro vs. micro level', back: 'Macro: large-scale structures and whole societies. Micro: face-to-face interaction.' },
    { front: 'Intersectionality', back: 'Race, class, gender and other statuses overlap and combine to shape experience and inequality.' },
  ],
};

const questions = [
  // imagination
  mc('i1', 'imagination', 1, 'Sociology mostly studies...', ['people in groups and the patterns in how they live together', 'how one person\'s brain works', 'rocks and minerals', 'the history of kings only'], 0, 'Sociology looks at groups, societies and the patterns of social life.'),
  mc('i2', 'imagination', 2, 'Who introduced the idea of the sociological imagination?', ['C. Wright Mills', 'Auguste Comte', 'Karl Marx', 'Jane Addams'], 0, 'C. Wright Mills described the sociological imagination in 1959.'),
  mc('i3', 'imagination', 2, 'According to Mills, a public issue is a problem that...', ['affects many people and comes from how society is organized', 'only affects one person and their family', 'is caused by bad luck', 'is always solved by the government'], 0, 'Public issues are rooted in social structure and affect large numbers of people.'),
  mc('i4', 'imagination', 3, 'One student cannot afford a textbook. Across the country, textbook prices rise 80% and many students skip buying them. Using Mills\'s terms, the nationwide pattern is best described as...', ['a public issue', 'a personal trouble', 'a latent function', 'a folkway'], 0, 'When a problem affects many people because of structural forces (prices, markets), it is a public issue.', ['apply']),
  mc('i5', 'imagination', 3, 'Which statement best shows how sociology differs from common sense?', ['Sociology tests claims with systematic evidence, while common sense relies on personal experience and can contradict itself.', 'Sociology always agrees with common sense.', 'Common sense uses research methods; sociology does not.', 'Sociology studies only unusual people.'], 0, 'Common sense ("opposites attract" vs. "birds of a feather") can be contradictory; sociology checks claims with data.'),
  mc('i6', 'imagination', 3, 'Durkheim\'s study of suicide was important because it showed that...', ['even a very personal act has social patterns tied to social integration', 'suicide is caused only by mental illness', 'suicide rates are the same in every group', 'religion has no effect on behavior'], 0, 'Durkheim found suicide rates varied by religion, marital status and economic change, pointing to social causes.'),
  mc('i7', 'imagination', 3, 'Maria blames herself for being laid off. Her sociology professor points out that her whole industry moved overseas that year. The professor is encouraging Maria to use...', ['the sociological imagination', 'ethnocentrism', 'false consciousness', 'the Thomas theorem'], 0, 'Connecting her biography (layoff) to history (industry moving overseas) is the sociological imagination.', ['apply']),
  mc('i8', 'imagination', 2, 'The stable patterns of relationships and institutions that shape our behavior are called...', ['social structure', 'agency', 'anomie', 'culture shock'], 0, 'Social structure is the organized pattern of relationships and institutions in a society.'),
  mc('i9', 'imagination', 4, 'Giddens\'s structuration theory argues that...', ['structure and agency are produced together: people use structures to act, and their actions keep the structures alive', 'structure completely determines behavior', 'individuals are fully free of social constraint', 'only economic structures matter'], 0, 'Structuration sees structure and agency as two sides of the same process.'),
  // founders
  mc('f1', 'founders', 1, 'Sociology started when lots of people moved from farms to...', ['cities and factories', 'space', 'the ocean', 'small islands'], 0, 'Sociology grew out of the Industrial Revolution and rapid urban change.'),
  mc('f2', 'founders', 2, 'Who coined the term "sociology"?', ['Auguste Comte', 'Max Weber', 'Émile Durkheim', 'W. E. B. Du Bois'], 0, 'Comte named the field and promoted positivism.'),
  mc('f3', 'founders', 2, 'Karl Marx believed history is driven mainly by...', ['conflict between social classes', 'shared religious beliefs', 'the weather', 'individual personality'], 0, 'Marx emphasized class conflict between owners (bourgeoisie) and workers (proletariat).'),
  mc('f4', 'founders', 2, 'Which sociologist used the term "double consciousness"?', ['W. E. B. Du Bois', 'Herbert Spencer', 'Harriet Martineau', 'Auguste Comte'], 0, 'Du Bois described the experience of seeing oneself through one\'s own eyes and through the eyes of a prejudiced society.'),
  mc('f5', 'founders', 3, 'Weber argued sociologists should try to understand the meanings people attach to their actions. He called this...', ['Verstehen', 'anomie', 'positivism', 'alienation'], 0, 'Verstehen is German for "understanding."'),
  mc('f6', 'founders', 3, 'Durkheim used "anomie" to describe...', ['a condition where social norms are weak or unclear', 'workers\' separation from what they produce', 'the meaning behind actions', 'a scientific approach to society'], 0, 'Anomie is normlessness, which Durkheim linked to rapid social change.'),
  mc('f7', 'founders', 3, 'In Marx\'s terms, the bourgeoisie are...', ['those who own the means of production', 'factory workers who sell their labor', 'religious leaders', 'government officials'], 0, 'The bourgeoisie own factories, land and capital; the proletariat sell their labor.'),
  mc('f8', 'founders', 3, 'A small farming village where everyone shares the same beliefs and does similar work is held together by what Durkheim called...', ['mechanical solidarity', 'organic solidarity', 'bureaucracy', 'class consciousness'], 0, 'Mechanical solidarity rests on sameness; organic solidarity rests on interdependence in a complex division of labor.', ['apply']),
  mc('f9', 'founders', 3, 'In a modern city, a nurse, a truck driver and a software engineer depend on each other\'s specialized work. Durkheim would call this...', ['organic solidarity', 'mechanical solidarity', 'anomie', 'double consciousness'], 0, 'Organic solidarity comes from interdependence among people with different specialized jobs.', ['apply']),
  mc('f10', 'founders', 2, 'Jane Addams is best known for...', ['co-founding Hull House, a settlement house serving poor immigrants in Chicago', 'writing about class conflict', 'naming the field of sociology', 'studying suicide rates in Europe'], 0, 'Addams\'s Hull House is a classic example of applied sociology and reform.'),
  mc('f11', 'founders', 3, 'Harriet Martineau is remembered for...', ['translating Comte and criticizing slavery and women\'s treatment in Society in America', 'coining "survival of the fittest"', 'the idea of Verstehen', 'the Philadelphia Negro study'], 0, 'Martineau brought Comte to English readers and studied American society critically.'),
  mc('f12', 'founders', 3, 'Who wrote The Philadelphia Negro, one of the first major community studies in American sociology?', ['W. E. B. Du Bois', 'Jane Addams', 'Max Weber', 'C. Wright Mills'], 0, 'Du Bois combined surveys, interviews and maps to document Black life in Philadelphia (1899).'),
  sata('f13', 'founders', 3, 'Which ideas are associated with Max Weber? Select all that apply.', ['Verstehen', 'bureaucracy and rationalization', 'value-free sociology', 'survival of the fittest', 'mechanical solidarity'], [0, 1, 2], 'Spencer coined "survival of the fittest"; mechanical solidarity is Durkheim\'s.'),
  mc('f14', 'founders', 4, 'Durkheim\'s "fatalistic" suicide results from...', ['excessive regulation, such as in harsh, oppressive conditions', 'too little social integration', 'too much social integration', 'sudden economic change'], 0, 'Fatalistic suicide is the high-regulation counterpart of anomic (low-regulation) suicide.'),
  // perspectives
  mc('p1', 'perspectives', 1, 'A sociologist who asks "Who gets the most, and is that fair?" is using which lens?', ['conflict', 'functionalist', 'symbolic interactionist', 'none'], 0, 'Conflict theory focuses on inequality and who benefits.'),
  mc('p2', 'perspectives', 2, 'Which perspective sees society as a system of parts that work together to keep things stable?', ['functionalist', 'conflict', 'symbolic interactionist', 'feminist'], 0, 'Functionalism compares society to a body whose parts each serve a function.'),
  mc('p3', 'perspectives', 2, 'Which perspective works mainly at the micro level?', ['symbolic interactionism', 'functionalism', 'conflict theory', 'world-systems theory'], 0, 'Symbolic interactionism studies face-to-face interaction and meaning.'),
  mc('p4', 'perspectives', 3, 'A sociologist studies how students decide whether a classmate\'s eye roll is friendly teasing or an insult. Which perspective fits best?', ['symbolic interactionist', 'functionalist', 'conflict', 'demographic transition theory'], 0, 'Interpreting the meaning of gestures in interaction is the core of symbolic interactionism.', ['apply']),
  mc('p5', 'perspectives', 3, 'A sociologist argues that standardized tests help wealthy families keep their advantage because they can pay for tutoring. This is a ___ argument.', ['conflict', 'functionalist', 'symbolic interactionist', 'positivist'], 0, 'Showing how a system benefits the powerful at others\' expense is a conflict analysis.', ['apply']),
  mc('p6', 'perspectives', 3, 'Colleges intend to teach job skills, but they also serve as places where many people meet their future spouse. Meeting a spouse is a ___ function of college.', ['latent', 'manifest', 'dysfunctional', 'mechanical'], 0, 'Latent functions are unintended and often unrecognized.', ['apply']),
  mc('p7', 'perspectives', 3, 'A sociologist notes that hospitals depend on women nurses doing emotional care work that is lower paid than doctors\' work. This analysis most directly reflects...', ['feminist theory', 'functionalism', 'symbolic interactionism', 'positivism'], 0, 'Focusing on gendered work and its unequal rewards is a feminist analysis.', ['apply']),
  mc('p8', 'perspectives', 3, 'Kimberlé Crenshaw\'s concept describing how race, class and gender combine to shape experience is...', ['intersectionality', 'double consciousness', 'anomie', 'Verstehen'], 0, 'Intersectionality looks at how multiple statuses interlock.'),
  mc('p9', 'perspectives', 2, 'A function that is intended and openly recognized is a...', ['manifest function', 'latent function', 'dysfunction', 'social fact'], 0, 'Manifest functions are the obvious, intended purposes.'),
  sata('p10', 'perspectives', 3, 'Which perspectives operate mainly at the macro level? Select all that apply.', ['functionalism', 'conflict theory', 'symbolic interactionism'], [0, 1], 'Functionalism and conflict theory study large structures; symbolic interactionism is micro.'),
  mc('p11', 'perspectives', 3, 'A common criticism of functionalism is that it...', ['tends to justify the status quo and struggles to explain social change', 'ignores large social structures', 'focuses too much on conflict', 'rejects scientific methods'], 0, 'Because it emphasizes stability, functionalism has been criticized for downplaying inequality and change.'),
  mc('p12', 'perspectives', 3, 'Student loan debt delays young adults from buying homes and starting families. For the higher education system, this is an example of a...', ['dysfunction', 'manifest function', 'latent function', 'folkway'], 0, 'A dysfunction is a consequence that disrupts the smooth operation of society.', ['apply']),
  mc('p13', 'perspectives', 4, 'Exchange theory, associated with George Homans and Peter Blau, assumes that...', ['people weigh costs and rewards in their interactions', 'society has no structure', 'all behavior is driven by class conflict', 'meanings are fixed and never negotiated'], 0, 'Exchange and rational choice theories model interaction as weighing costs and benefits.'),
  mc('p14', 'perspectives', 2, 'Which theorist is most associated with conflict theory?', ['Karl Marx', 'Talcott Parsons', 'George Herbert Mead', 'Herbert Spencer'], 0, 'Marx is the founder of the conflict tradition.'),
];

export default extend({
  id: 'thinking',
  title: 'Thinking Like a Sociologist',
  intro: 'What sociology is, how the sociological imagination connects your life to bigger forces, who founded the field, and the four lenses sociologists use.',
  lessons: [imagination, founders, perspectives],
  questions,
  glossary: [
    { term: 'sociology', say: 'soh-see-OL-uh-jee', def: 'The scientific study of social behavior and human groups.', lesson: 'imagination' },
    { term: 'sociological imagination', say: 'soh-see-uh-LOJ-ih-kul ih-maj-ih-NAY-shun', def: 'Mills: seeing the link between personal life and larger social forces.', lesson: 'imagination' },
    { term: 'anomie', say: 'AN-uh-mee', def: 'Durkheim: normlessness, when rules are weak or unclear.', lesson: 'founders' },
    { term: 'Verstehen', say: 'fair-SHTAY-en', def: 'Weber: understanding the meanings people give their actions.', lesson: 'founders' },
    { term: 'bourgeoisie', say: 'boorzh-wah-ZEE', def: 'Marx: owners of the means of production.', lesson: 'founders' },
    { term: 'proletariat', say: 'proh-luh-TAIR-ee-ut', def: 'Marx: workers who sell their labor.', lesson: 'founders' },
    { term: 'positivism', say: 'POZ-ih-tiv-iz-um', def: 'Comte: using scientific methods to study society.', lesson: 'founders' },
    { term: 'Durkheim', say: 'DERK-hime', def: 'Émile Durkheim, French founder who studied solidarity, anomie and suicide.', lesson: 'founders' },
    { term: 'Weber', say: 'VAY-ber', def: 'Max Weber, German founder known for Verstehen and bureaucracy.', lesson: 'founders' },
    { term: 'Du Bois', say: 'doo-BOYZ', def: 'W. E. B. Du Bois, pioneering Black American sociologist.', lesson: 'founders' },
    { term: 'latent function', say: 'LAY-tent FUNK-shun', def: 'An unintended, often unrecognized consequence.', lesson: 'perspectives' },
    { term: 'intersectionality', say: 'in-ter-sek-shun-AL-ih-tee', def: 'How race, class, gender and other statuses interlock.', lesson: 'perspectives' },
  ],
}, more);
