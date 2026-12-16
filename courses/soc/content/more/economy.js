// Build-out for Unit 11: The Economy and Politics. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const workLife = {
  id: 'work-global',
  title: 'The experience of work and the global economy',
  summary: 'How work feels (alienating or satisfying), what makes a profession, why unions rose and fell, and how globalization reshapes jobs everywhere.',
  objectives: [
    'Explain alienation and what affects job satisfaction.',
    'Define a profession and contrast it with other occupations.',
    'Describe the rise and decline of labor unions and types of unemployment.',
    'Explain globalization and the role of multinational corporations, with the three perspectives on the economy.',
  ],
  sections: [
    {
      id: 'work-experience',
      title: 'Alienation, professions, unions and unemployment',
      levels: [
        `<p>Some jobs feel like you\'re just a cog in a machine. Others feel meaningful because you use your skills and have a say. Workers sometimes team up in unions to ask for better pay and safer conditions.</p>`,
        `<ul><li><b>Alienation</b> (Karl Marx): workers feel cut off from the products they make, the work process, other workers and their own potential, because they have no control.</li>
         <li><b>Professions</b>: occupations requiring long specialized training, a body of theory, self-regulation and a code of ethics, such as medicine, law and nursing.</li>
         <li><b>Labor unions</b>: organized workers who bargain together (<b>collective bargaining</b>) for wages, benefits and safety.</li>
         <li>Types of <b>unemployment</b>: <b>frictional</b> (between jobs), <b>structural</b> (skills no longer match available jobs), <b>cyclical</b> (recessions).</li></ul>`,
        `<ul><li>Robert Blauner found alienation varied by technology: craft workers felt the least, assembly-line workers the most. <b>Harry Braverman</b> argued that management <b>deskills</b> jobs to gain control and cut costs.</li>
         <li>Job satisfaction rises with autonomy, variety, meaningful tasks and good relationships, not just pay.</li>
         <li>Union membership peaked at about one third of U.S. workers in the 1950s and is now about one in ten, lower in the private sector. Causes: deindustrialization, globalization, anti-union laws and employer opposition. Unionized workers still earn more on average.</li>
         <li>Professions gain status through <b>professionalization</b>: licensing, degrees and professional associations. Nursing\'s move toward the BSN and licensure (NCLEX) is an example.</li></ul>`,
        `<p>Nurse unions have pushed for safe staffing ratios. California\'s mandated nurse-to-patient ratios (since 2004) have been linked in studies to lower patient mortality and less nurse burnout, though hospitals argue ratios raise costs and limit flexibility.</p>`,
      ],
      remember: 'Frictional = between jobs. Structural = skills mismatch. Cyclical = recession.',
    },
    {
      id: 'global-economy',
      title: 'Globalization and perspectives on the economy',
      levels: [
        `<p>Your phone might be designed in California, built in China, and sold all over the world. Big companies now work across many countries. That helps some people and hurts others.</p>`,
        `<ul><li><b>Globalization</b>: the growing flow of goods, money, people, information and culture across national borders.</li>
         <li><b>Multinational (transnational) corporations</b>: large companies that operate in many countries.</li>
         <li><b>Offshoring</b>: moving jobs to other countries where labor is cheaper.</li>
         <li><b>Automation</b> and artificial intelligence replace some tasks and create new ones.</li></ul>`,
        `<table><tr><th>Perspective</th><th>View of the economy</th></tr>
         <tr><td><b>Functionalist</b></td><td>The economy provides goods, services and jobs; the division of labor creates interdependence (Durkheim).</td></tr>
         <tr><td><b>Conflict</b></td><td>Owners profit from workers\' labor; globalization lets corporations pay low wages and avoid regulations (race to the bottom).</td></tr>
         <tr><td><b>Feminist</b></td><td>Women\'s unpaid care work keeps the economy running but is not counted in GDP; women are concentrated in lower-paid jobs.</td></tr>
         <tr><td><b>Symbolic interactionist</b></td><td>Work shapes identity and how people see themselves; studies how workers find meaning or cope.</td></tr></table>
         <ul><li><b>Sweatshops</b>: factories with low pay, long hours and unsafe conditions. The 2013 Rana Plaza collapse in Bangladesh killed over 1,100 garment workers.</li>
         <li>Supporters of globalization point to cheaper goods and rising incomes in countries such as China and India; critics point to lost manufacturing jobs in wealthy nations and exploitation in poor ones.</li></ul>`,
        `<p>Health care is globalized too: wealthy nations recruit nurses and doctors from lower-income countries such as the Philippines and Nigeria. This "brain drain" helps fill shortages abroad but can weaken health systems at home, prompting the WHO\'s global code on ethical recruitment.</p>`,
      ],
      remember: 'Globalization: goods, money, people and ideas crossing borders faster than ever.',
    },
  ],
  flashcards: [
    { front: 'Alienation', back: 'Marx: workers feel separated from their products, the work process, others and themselves.' },
    { front: 'Profession', back: 'An occupation with specialized training, theory, self-regulation and an ethics code.' },
    { front: 'Collective bargaining', back: 'Negotiation between a union and an employer over pay and conditions.' },
    { front: 'Frictional, structural, cyclical unemployment', back: 'Between jobs; skills mismatch; caused by recession.' },
    { front: 'Deskilling', back: 'Braverman: breaking jobs into simple tasks so management gains control.' },
    { front: 'Globalization', back: 'Growing flow of goods, money, people and ideas across borders.' },
    { front: 'Multinational corporation', back: 'A large company that operates in many countries.' },
    { front: 'Offshoring', back: 'Moving jobs to countries with cheaper labor.' },
    { front: 'Sweatshop', back: 'A workplace with very low pay, long hours and unsafe conditions.' },
  ],
};

export default {
  lessons: [workLife],
  questions: [
    mc('k1', 'work-global', 2, 'Marx\'s term for workers feeling cut off from their work and its products is...', ['alienation', 'anomie', 'false consciousness', 'credentialism'], 0, 'Lack of control produces alienation.'),
    mc('k2', 'work-global', 3, 'An assembly-line worker attaches the same part 600 times a day, has no say in how the work is done and never sees the finished car. Marx would say he experiences...', ['alienation', 'role exit', 'status inconsistency', 'the Peter principle'], 0, 'No control, repetitive tasks.', ['apply']),
    mc('k3', 'work-global', 3, 'Which feature most clearly makes nursing a profession?', ['licensing, specialized education and a code of ethics', 'wearing a uniform', 'working shifts', 'being paid hourly'], 0, 'Professions self-regulate and require specialized knowledge.'),
    mc('k4', 'work-global', 3, 'A coal miner loses his job as the region shifts to natural gas and his skills no longer match local jobs. This is...', ['structural unemployment', 'frictional unemployment', 'cyclical unemployment', 'underemployment'], 0, 'Skills mismatch with the economy.', ['apply']),
    mc('k5', 'work-global', 3, 'A recent graduate spends two months searching for her first job. This is...', ['frictional unemployment', 'structural unemployment', 'cyclical unemployment', 'deindustrialization'], 0, 'Short-term, between jobs.', ['apply']),
    mc('k6', 'work-global', 3, 'Thousands of workers are laid off during a recession. This is...', ['cyclical unemployment', 'frictional unemployment', 'structural unemployment', 'alienation'], 0, 'Tied to the business cycle.', ['apply']),
    mc('k7', 'work-global', 2, 'Union membership in the U.S. today is...', ['about one in ten workers, much lower than in the 1950s', 'higher than ever', 'about half of workers', 'illegal'], 0, 'Membership has declined sharply.'),
    mc('k8', 'work-global', 3, 'A company breaks skilled machinist work into simple steps that any new hire can learn in a day. Braverman called this...', ['deskilling', 'professionalization', 'credentialism', 'routinization of charisma'], 0, 'Deskilling increases management control.', ['apply']),
    mc('k9', 'work-global', 3, 'A clothing company moves production from North Carolina to Vietnam to cut labor costs. This is...', ['offshoring', 'deskilling', 'collective bargaining', 'the gig economy'], 0, 'Jobs move overseas.', ['apply']),
    mc('k10', 'work-global', 3, 'A conflict theorist would describe globalization mainly as...', ['a way for corporations to lower wages and avoid regulations', 'a source of interdependence and stability', 'a matter of personal identity', 'a cultural fad'], 0, 'Conflict theory emphasizes exploitation.'),
    mc('k11', 'work-global', 3, 'A feminist critique of how we measure the economy points out that...', ['unpaid care work is not counted in GDP', 'women do no work', 'all work is equally paid', 'GDP overcounts housework'], 0, 'Care work is invisible in official statistics.'),
    sata('k12', 'work-global', 3, 'Which helped cause the decline of U.S. labor unions? Select all that apply.', ['deindustrialization', 'globalization and offshoring', 'employer opposition and anti-union laws', 'a big rise in factory jobs'], [0, 1, 2], 'Factory jobs declined, not rose.'),
    mc('k13', 'work-global', 4, 'Recruiting nurses from the Philippines to fill U.S. shortages raises concerns about...', ['brain drain from the origin country\'s health system', 'too many nurses in the Philippines', 'a decline in global trade', 'cultural lag'], 0, 'Ethical recruitment codes address this.'),
  ],
  who: [
    ['Max Weber', 'three types of authority: traditional, charismatic, rational-legal', 'politics'],
    ['C. Wright Mills', 'the power elite (and the sociological imagination)', 'politics'],
    ['Robert Dahl', 'the pluralist model of power', 'politics'],
    ['G. William Domhoff', 'a ruling class that dominates politics (who rules America?)', 'politics'],
    ['Harry Braverman', 'deskilling of work under capitalism', 'work-global'],
    ['Robert Blauner', 'how alienation varies with workplace technology', 'work-global'],
  ],
};
