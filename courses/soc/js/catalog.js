// Course map for SOCI 1010 (Introduction to Sociology) at Volunteer State Community College.
// Units follow the 16 chapters of her textbook: Benokraitis, SOC, 7th ed. (Cengage).
// Her syllabus (Spring 2027, instructor Jamie Fuston) is not in yet. When it is, update TESTS and
// TESTS_NOTE below to match the instructor's real test groupings, and reorder units if needed.
//
// Lesson text is written fresh for this app. Nothing is copied from the textbook. Ideas and
// examples also draw on open sources such as OpenStax Introduction to Sociology 3e.
// `chapters` maps a unit to chapter numbers in each book in TEXTBOOKS; the unit page shows the
// chapter for whichever book is picked under Me.
//
// School, course, instructor and textbook details live here (and in the hub's js/courses.js),
// not in the page code, so the app can be re-pointed at another school's syllabus.

import thinking from '../content/thinking.js';
import research from '../content/research.js';
import culture from '../content/culture.js';
import socialization from '../content/socialization.js';
import interaction from '../content/interaction.js';
import groups from '../content/groups.js';
import deviance from '../content/deviance.js';
import stratification from '../content/stratification.js';
import gender from '../content/gender.js';
import race from '../content/race.js';
import economy from '../content/economy.js';
import families from '../content/families.js';
import eduRel from '../content/edurel.js';
import health from '../content/health.js';
import population from '../content/population.js';
import change from '../content/change.js';

export const APP_NAME = 'Soc Tutor';

export const SCHOOL = {
  name: 'Volunteer State Community College',
  term: 'Spring 2027',
  instructor: 'Jamie Fuston',
  section: '005',
};

export const ABOUT = `Built for SOCI 1010 at ${SCHOOL.name} (${SCHOOL.term}). Units follow the chapter order of Benokraitis, <i>SOC</i>, 7th ed. (Cengage). Lesson text and questions were written for this app; nothing is copied from the textbook. Examples also draw on open sources such as OpenStax <i>Introduction to Sociology</i>.`;

export const LEVELS = [
  { n: 1, name: 'Like I\'m 5', short: 'Age 5', desc: 'Everyday words, stories and comparisons. No jargon.' },
  { n: 2, name: 'High school', short: 'High school', desc: 'The key terms in plain language, with simple examples.' },
  { n: 3, name: 'College', short: 'College', desc: 'Your textbook\'s level, and what SOCI 1010 expects on tests: the right terms, theorists, theories and how to apply them.' },
  { n: 4, name: 'Expert', short: 'Expert', desc: 'Optional extra depth beyond the course: debates, research findings, critiques and connections. Not on your tests.' },
];

export const TEXTBOOKS = [
  { id: 'soc7', name: 'Benokraitis, SOC 7e (her course book, digital)', url: '' },
  { id: 'openstax', name: 'OpenStax, Introduction to Sociology 3e (free)', url: 'https://openstax.org/details/books/introduction-sociology-3e' },
];
export const DEFAULT_BOOK = 'soc7';

// Placeholder groupings (four tests of four chapters) until the syllabus arrives.
export const TESTS = [
  { n: 1, name: 'Test 1', units: ['thinking', 'research', 'culture', 'socialization'] },
  { n: 2, name: 'Test 2', units: ['interaction', 'groups', 'deviance', 'stratification'] },
  { n: 3, name: 'Test 3', units: ['gender', 'race', 'economy', 'families'] },
  { n: 4, name: 'Test 4', units: ['edurel', 'health', 'population', 'change'] },
];
export const TESTS_NOTE = 'Test groupings are a best guess (four chapters each) until the syllabus is posted. Check your syllabus and eLearn for the real test dates and chapters.';

export const COURSES = [
  {
    id: 'soci1010',
    code: 'SOCI 1010',
    name: 'Introduction to Sociology',
    note: 'Units follow the chapters of your textbook. Your instructor may skip or reorder some.',
    units: [
      { id: 'thinking', title: '1. Thinking Like a Sociologist', blurb: 'The sociological imagination, sociology\'s founders, and the major theoretical perspectives.', chapters: { soc7: '1', openstax: '1' }, data: thinking },
      { id: 'research', title: '2. Examining Our Social World', blurb: 'The scientific method, variables, research methods and research ethics.', chapters: { soc7: '2', openstax: '2' }, data: research },
      { id: 'culture', title: '3. Culture', blurb: 'Symbols, language, values and norms; subcultures, ethnocentrism and cultural change.', chapters: { soc7: '3', openstax: '3' }, data: culture },
      { id: 'socialization', title: '4. Socialization', blurb: 'Nature and nurture, theories of the self, agents of socialization and the life course.', chapters: { soc7: '4', openstax: '5' }, data: socialization },
      { id: 'interaction', title: '5. Social Interaction in Everyday Life', blurb: 'Statuses and roles, the social construction of reality, dramaturgy and nonverbal communication.', chapters: { soc7: '5', openstax: '4' }, data: interaction },
      { id: 'groups', title: '6. Groups, Organizations, and Institutions', blurb: 'Primary and secondary groups, conformity, formal organizations and bureaucracy.', chapters: { soc7: '6', openstax: '6' }, data: groups },
      { id: 'deviance', title: '7. Deviance, Crime, and Social Control', blurb: 'Theories of deviance, types of crime, crime statistics and the justice system.', chapters: { soc7: '7', openstax: '7' }, data: deviance },
      { id: 'stratification', title: '8. Social Stratification: United States and Global', blurb: 'Stratification systems, class, wealth and poverty, mobility, and global inequality.', chapters: { soc7: '8', openstax: '9, 10' }, data: stratification },
      { id: 'gender', title: '9. Gender and Sexuality', blurb: 'Sex and gender, gender inequality at work and home, and sexuality.', chapters: { soc7: '9', openstax: '12' }, data: gender },
      { id: 'race', title: '10. Race and Ethnicity', blurb: 'Race as a social construct, prejudice and discrimination, intergroup relations.', chapters: { soc7: '10', openstax: '11' }, data: race },
      { id: 'economy', title: '11. The Economy and Politics', blurb: 'Economic systems, work, power and authority, and who rules.', chapters: { soc7: '11', openstax: '17, 18' }, data: economy },
      { id: 'families', title: '12. Families and Aging', blurb: 'Family forms and trends, theories of the family, and growing older.', chapters: { soc7: '12', openstax: '13, 14' }, data: families },
      { id: 'edurel', title: '13. Education and Religion', blurb: 'What schools really teach, educational inequality, and religion in society.', chapters: { soc7: '13', openstax: '15, 16' }, data: eduRel },
      { id: 'health', title: '14. Health and Medicine', blurb: 'Social causes of illness, the sick role, medicalization and health care systems.', chapters: { soc7: '14', openstax: '19' }, data: health },
      { id: 'population', title: '15. Population, Urbanization, and the Environment', blurb: 'Demography, the demographic transition, cities, and environmental justice.', chapters: { soc7: '15', openstax: '20' }, data: population },
      { id: 'change', title: '16. Social Change: Collective Behavior, Social Movements, and Technology', blurb: 'Crowds and fads, social movements, and how technology changes society.', chapters: { soc7: '16', openstax: '8, 21' }, data: change },
    ],
  },
];

export const allUnits = () => COURSES.flatMap((c) => c.units.map((u) => ({ ...u, course: c })));
export const findUnit = (id) => allUnits().find((u) => u.id === id);
export const readyUnits = () => allUnits().filter((u) => u.data);

export function findLesson(unitId, lessonId) {
  const unit = findUnit(unitId);
  if (!unit || !unit.data) return {};
  const idx = unit.data.lessons.findIndex((l) => l.id === lessonId);
  return { unit, lesson: unit.data.lessons[idx], index: idx };
}

// Stable, globally unique ids for SRS records.
export const cardId = (unitId, lessonId, i) => `${unitId}/${lessonId}/c${i}`;
export const questionKey = (unitId, q) => `${unitId}/${q.id}`;

export function unitCards(unit) {
  if (!unit.data) return [];
  return unit.data.lessons.flatMap((l) => (l.flashcards || []).map((c, i) => ({ ...c, id: cardId(unit.id, l.id, i), lesson: l, unit })));
}
export function unitQuestions(unit) {
  if (!unit.data) return [];
  return (unit.data.questions || []).map((q) => ({ ...q, key: questionKey(unit.id, q), unit }));
}
export const everyCard = () => readyUnits().flatMap(unitCards);
export const everyQuestion = () => readyUnits().flatMap(unitQuestions);
