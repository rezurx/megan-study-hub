// Course map for COMM 2025 (Fundamentals of Communication).
//
// Everything specific to one school, section, instructor or book lives in COURSE_INFO, TEXTBOOKS
// and TESTS below, never in the page code, so this tutor can be re-pointed at another school's
// COMM course by editing this file.
//
// Units follow the 15 chapters of the assigned textbook: Bowman, Communication in Action (Sage,
// 1st ed., 2025). The syllabus was not available when this was built, so the test groupings are a
// best guess: update TESTS once the instructor's schedule is known.
//
// Lesson text is written fresh for this app from general communication studies knowledge and open
// textbooks. Nothing is copied from the course textbook.

import channels from '../content/channels.js';
import self from '../content/self.js';
import contexts from '../content/contexts.js';
import verbal from '../content/verbal.js';
import nonverbal from '../content/nonverbal.js';
import listening from '../content/listening.js';
import interpersonal from '../content/interpersonal.js';
import groups from '../content/groups.js';
import intercultural from '../content/intercultural.js';
import organizational from '../content/organizational.js';
import conflict from '../content/conflict.js';
import media from '../content/media.js';
import delivery from '../content/delivery.js';
import speechtypes from '../content/speechtypes.js';
import research from '../content/research.js';

export const COURSE_INFO = {
  code: 'COMM 2025',
  name: 'Fundamentals of Communication',
  school: 'Volunteer State Community College',
  term: 'Spring 2027',
  section: 'C11',
  instructor: 'Stephen Alexander',
  appName: 'Comm Tutor',
  testNote: 'The syllabus was not out yet when this was built, so these test groupings are a best guess by chapter. Check your course page for the real schedule, and the groupings here can be updated to match.',
  about: 'Built for COMM 2025 (Fundamentals of Communication) at Volunteer State Community College. Units follow the 15 chapters of Bowman, Communication in Action (Sage, 2025). Lessons, questions and activities were written for this app with help from open textbooks; nothing is copied from the course textbook.',
};

export const LEVELS = [
  { n: 1, name: 'Like I\'m 5', short: 'Age 5', desc: 'Everyday words, stories and comparisons. No jargon.' },
  { n: 2, name: 'High school', short: 'High school', desc: 'The key terms in plain language, with simple examples from daily life.' },
  { n: 3, name: 'College', short: 'College', desc: 'What COMM 2025 expects on tests: correct terms, models and theories, and how to apply them.' },
  { n: 4, name: 'Expert', short: 'Expert', desc: 'Upper-level depth: the research behind the ideas, critiques and open debates.' },
];

export const TEXTBOOKS = [
  { id: 'bowman', name: 'Bowman, Communication in Action (her course book)', url: '' },
  { id: 'crw', name: 'Communication in the Real World (free, open textbook)', url: 'https://openoregon.pressbooks.pub/commrealworld/' },
];
export const DEFAULT_BOOK = 'bowman';

export const TESTS = [
  { n: 1, name: 'Test 1', units: ['channels', 'self', 'contexts', 'verbal', 'nonverbal'] },
  { n: 2, name: 'Test 2', units: ['listening', 'interpersonal', 'groups', 'intercultural', 'organizational'] },
  { n: 3, name: 'Test 3', units: ['conflict', 'media', 'delivery', 'speechtypes', 'research'] },
];

// Drive-time audio reviews (ElevenLabs voice "Bella"). Bump v when a file is re-recorded.
// Unit groupings follow TESTS, so re-record if the syllabus changes the test coverage.
export const AUDIO_REVIEWS = [
  { title: 'Test 1 review', covers: 'Units 1 to 5: messages, the self, contexts and identity, verbal and nonverbal.', file: 'audio/test1-review.mp3', script: 'audio/test1-review-script.md', v: 1 },
  { title: 'Test 2 review', covers: 'Units 6 to 10: listening, relationships, groups, culture and organizations.', file: 'audio/test2-review.mp3', script: 'audio/test2-review-script.md', v: 1 },
  { title: 'Test 3 review', covers: 'Units 11 to 15: conflict, new media, delivery, persuasion, research and style.', file: 'audio/test3-review.mp3', script: 'audio/test3-review-script.md', v: 1 },
];

export const COURSES = [
  {
    id: 'comm2025',
    code: COURSE_INFO.code,
    name: COURSE_INFO.name,
    note: 'Units follow the chapter order of your textbook. Test groupings are a guess until the syllabus is out.',
    units: [
      { id: 'channels', title: '1. Messages and Channels', blurb: 'What communication is, the models of how it works, channels, noise and competence.', chapters: { bowman: '1', crw: '1' }, data: channels },
      { id: 'self', title: '2. The Self and Others', blurb: 'Self-concept, self-esteem, perception, attribution and how we present ourselves.', chapters: { bowman: '2', crw: '2' }, data: self },
      { id: 'contexts', title: '3. Communities and Contexts', blurb: 'The contexts of communication, communities, identity, ethics and power.', chapters: { bowman: '3', crw: '1, 8' }, data: contexts },
      { id: 'verbal', title: '4. Verbal Messaging', blurb: 'How language works: symbols, meaning, rules, and words that help or hurt.', chapters: { bowman: '4', crw: '3' }, data: verbal },
      { id: 'nonverbal', title: '5. Nonverbal Messaging', blurb: 'Body, face, voice, space, touch, time and how they work with words.', chapters: { bowman: '5', crw: '4' }, data: nonverbal },
      { id: 'listening', title: '6. Listening', blurb: 'Hearing vs listening, the listening process, barriers and active listening.', chapters: { bowman: '6', crw: '5' }, data: listening },
      { id: 'interpersonal', title: '7. Interpersonal Connections', blurb: 'Self-disclosure, relationship stages, dialectics and supportive climates.', chapters: { bowman: '7', crw: '6, 7' }, data: interpersonal },
      { id: 'groups', title: '8. Group Connections', blurb: 'Small groups and teams, roles, norms, groupthink and problem solving.', chapters: { bowman: '8', crw: '13, 14' }, data: groups },
      { id: 'intercultural', title: '9. Intercultural Connections', blurb: 'Culture, cultural dimensions, ethnocentrism and intercultural competence.', chapters: { bowman: '9', crw: '8' }, data: intercultural },
      { id: 'organizational', title: '10. Organizational Connections', blurb: 'How messages move at work, leadership, organizational culture and teamwork.', chapters: { bowman: '10', crw: '14' }, data: organizational },
      { id: 'conflict', title: '11. Conflict and Justice', blurb: 'Conflict styles, managing conflict well, power and speaking up for fairness.', chapters: { bowman: '11', crw: '6' }, data: conflict },
      { id: 'media', title: '12. New Media', blurb: 'Social media, mediated communication, online identity and media literacy.', chapters: { bowman: '12', crw: '15, 16' }, data: media },
      { id: 'delivery', title: '13. Audience Analysis and Delivery', blurb: 'Knowing your audience, speaking anxiety, delivery methods, voice, body and visual aids.', chapters: { bowman: '13', crw: '9, 10' }, data: delivery },
      { id: 'speechtypes', title: '14. Speech Types and Contexts', blurb: 'Informative, persuasive and special occasion speeches; persuasion and reasoning.', chapters: { bowman: '14', crw: '11, 12' }, data: speechtypes },
      { id: 'research', title: '15. Researching and Organizing Speeches', blurb: 'Topic and purpose, finding and citing sources, patterns, outlines and transitions.', chapters: { bowman: '15', crw: '9' }, data: research },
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

// Speech timer presets. Typical lengths for an intro speech course; the real limits come from each
// assignment sheet, so she can also set her own. Time cards follow the common classroom habit:
// green when the minimum time is reached, yellow one minute before the maximum, red at the maximum.
export const SPEECH_PRESETS = [
  { id: 'intro', name: 'Self-introduction or speech of introduction', min: 2, max: 3 },
  { id: 'informative', name: 'Informative speech', min: 5, max: 7 },
  { id: 'persuasive', name: 'Persuasive speech', min: 6, max: 8 },
  { id: 'special', name: 'Special occasion speech (toast, tribute)', min: 2, max: 4 },
  { id: 'group', name: 'Group presentation (your part)', min: 3, max: 5 },
];
