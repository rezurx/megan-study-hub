// Build-out for Unit 2: Examining Our Social World. Written fresh for this app.
import { mc, sata } from '../helpers.js';

const readingData = {
  id: 'reading-data',
  title: 'Samples, averages and reading research results',
  levels: [
    `<p>Scientists can\'t ask everyone a question, so they ask a smaller group that looks like everyone. Then they use simple math, like averages, to see the pattern.</p>`,
    `<ul><li><b>Population</b>: the whole group you want to learn about. <b>Sample</b>: the part you actually study.</li>
     <li><b>Random sample</b>: everyone in the population has an equal chance of being chosen, so results can be generalized.</li>
     <li><b>Mean</b>: the average (add up and divide). <b>Median</b>: the middle value. <b>Mode</b>: the most common value.</li>
     <li><b>Margin of error</b>: how far a sample result may be from the true population value, for example plus or minus 3 percentage points.</li></ul>`,
    `<ul><li>Sample types: <b>simple random</b>; <b>stratified random</b> (random picks within groups such as age or race, to make sure each is represented); <b>convenience</b> (whoever is easy to reach, not generalizable); <b>snowball</b> (participants recruit others, useful for hidden groups such as undocumented workers).</li>
     <li>The <b>median</b> is better than the mean for skewed data such as income: a few billionaires pull the mean up, but barely move the median. That is why researchers report "median household income."</li>
     <li><b>Rates</b> let you compare groups of different sizes: a rate per 100,000 people, not a raw count.</li>
     <li>Reading a table: check the title, the units (percent, rate, dollars), the source and year, and what is being compared before drawing conclusions.</li>
     <li>A larger random sample shrinks the margin of error; a biased sample stays biased no matter how big it is.</li></ul>`,
    `<p>The 1936 Literary Digest poll surveyed over two million people and predicted the wrong presidential winner, because its sample came from phone books and car registrations, which overrepresented wealthier voters. Gallup, with a far smaller but more representative sample, called it correctly.</p>`,
  ],
  remember: 'Income? Use the MEDIAN. A few rich people drag the mean up.',
};

export default {
  sections: { methods: [readingData] },
  flashcards: {
    methods: [
      { front: 'Population vs. sample', back: 'The whole group of interest vs. the part actually studied.' },
      { front: 'Mean, median, mode', back: 'Average; middle value; most common value.' },
      { front: 'Margin of error', back: 'How far a sample estimate may be from the true population value.' },
      { front: 'Stratified random sample', back: 'Random selection within subgroups so each group is represented.' },
      { front: 'Snowball sample', back: 'Participants recruit others; used for hard-to-reach groups.' },
      { front: 'Rate', back: 'A count adjusted for population size, such as per 100,000 people.' },
    ],
  },
  questions: [
    mc('k1', 'methods', 2, 'The middle value in a set of numbers arranged in order is the...', ['median', 'mean', 'mode', 'range'], 0, 'Median = middle.'),
    mc('k2', 'methods', 3, 'Why do researchers usually report median household income instead of mean income?', ['a few very high incomes pull the mean up', 'the median is always larger', 'the mean cannot be calculated', 'the median includes more people'], 0, 'The median resists skew.'),
    mc('k3', 'methods', 3, 'Five nurses earn $60k, $62k, $65k, $70k and $300k. Which number best represents a typical salary?', ['the median, $65k', 'the mean, about $111k', 'the mode', 'the highest value'], 0, 'One outlier skews the mean.', ['apply']),
    mc('k4', 'methods', 3, 'A researcher studying undocumented farmworkers asks each participant to refer friends. This is a...', ['snowball sample', 'simple random sample', 'stratified random sample', 'census'], 0, 'Good for hidden populations.', ['apply']),
    mc('k5', 'methods', 3, 'A pollster randomly selects voters within each age group in proportion to the population. This is a...', ['stratified random sample', 'convenience sample', 'snowball sample', 'case study'], 0, 'Random selection within strata.', ['apply']),
    mc('k6', 'methods', 3, 'A student surveys only friends in her dorm about campus life. Her results...', ['cannot be generalized to all students (convenience sample)', 'represent the whole campus', 'are a random sample', 'have no bias'], 0, 'Convenience samples are biased.', ['apply']),
    mc('k7', 'methods', 3, 'County A has 500 overdose deaths and County B has 100. To compare risk fairly, you should use...', ['rates per 100,000 people', 'only the raw counts', 'the mode', 'a snowball sample'], 0, 'Rates adjust for population size.', ['apply']),
    mc('k8', 'methods', 3, 'A poll reports 52% support with a margin of error of plus or minus 3 points. The true support is most likely between...', ['49% and 55%', '52% and 55%', '50% and 52%', '3% and 52%'], 0, '52 minus 3 to 52 plus 3.', ['apply']),
    mc('k9', 'methods', 4, 'The 1936 Literary Digest poll failed despite over two million responses because...', ['its sample overrepresented wealthier voters', 'the sample was too small', 'it used random sampling', 'nobody answered'], 0, 'A biased sample stays biased at any size.'),
    sata('k10', 'methods', 3, 'Which statements about samples are true? Select all that apply.', ['a random sample gives everyone an equal chance of selection', 'larger random samples shrink the margin of error', 'a huge biased sample is still biased', 'convenience samples are easy to generalize'], [0, 1, 2], 'Convenience samples are not generalizable.'),
  ],
  who: [
    ['Laud Humphreys', 'Tearoom Trade, a study criticized for deception', 'ethics'],
    ['Elton Mayo', 'the Hawthorne studies (the Hawthorne effect)', 'methods'],
  ],
};
