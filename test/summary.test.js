import assert from 'node:assert/strict';
import { summarize, nextExam, daysUntil, studyToday, whenText, agoText, DAY } from '../js/summary.js';

const course = { id: 'chem', status: 'live', format: 'tutor-v1', links: { review: '#/review', exams: '#/exams' } };
const now = new Date(2026, 11, 11, 12, 0).getTime();
let n = 0;
const t = (name, fn) => { fn(); n++; };

t('empty or broken storage gives an empty summary', () => {
  for (const raw of [null, '', 'not json', 'null', '42', '[]']) {
    const s = summarize(course, raw, now);
    assert.equal(s.started, false);
    assert.equal(s.cardsDue, 0);
  }
  assert.equal(summarize({ ...course, format: 'nope' }, '{}', now).started, false);
});

t('reads the tutor-v1 shape used by A&P and Chem', () => {
  const state = {
    settings: { name: 'Megan' },
    lessons: { a: { opened: now - 3 * DAY, completed: now - 3 * DAY }, b: { opened: now - DAY } },
    cards: { c1: { box: 1, due: now - 1000 }, c2: { box: 3, due: now + DAY }, c3: { box: 0, due: now } },
    questions: { q1: { right: 1, wrong: 0, last: now - 2 * DAY, lastCorrect: true } },
    quizzes: [{ at: now - 5 * DAY, score: 5, total: 10 }, { at: now - DAY / 2, score: 9, total: 10 }, { at: now, score: 0, total: 0 }],
  };
  const s = summarize(course, JSON.stringify(state), now);
  assert.equal(s.started, true);
  assert.equal(s.lessonsDone, 1);
  assert.equal(s.cardsStudied, 3);
  assert.equal(s.cardsDue, 2);
  assert.equal(s.questionsAnswered, 1);
  assert.equal(s.lastQuiz, 90);
  assert.equal(s.recentQuizAvg, 70);
  assert.equal(s.lastActive, now - DAY / 2);
  assert.equal(s.name, 'Megan');
});

t('tolerates missing or odd fields', () => {
  const s = summarize(course, JSON.stringify({ cards: [], lessons: null, quizzes: 'x' }), now);
  assert.equal(s.started, false);
  assert.equal(s.lastQuiz, null);
});

t('exam dates', () => {
  assert.equal(daysUntil('2026-12-11', now), 0);
  assert.equal(daysUntil('2026-12-12', now), 1);
  assert.equal(daysUntil('2026-02-30', now), null);
  assert.equal(daysUntil('soon', now), null);
  const e = nextExam([{ name: 'Old', date: '2026-12-01' }, { name: 'Final', date: '2026-12-20' }, { name: 'Test 4', date: '2026-12-15' }], now);
  assert.equal(e.name, 'Test 4');
  assert.equal(e.days, 4);
  assert.equal(nextExam([], now), null);
  assert.equal(whenText(0), 'today');
  assert.equal(whenText(1), 'tomorrow');
  assert.equal(whenText(21), 'in 3 weeks');
});

t('agoText', () => {
  assert.equal(agoText(null, now), 'not started yet');
  assert.equal(agoText(now - 30 * 60000, now), '30 minutes ago');
  assert.equal(agoText(now - DAY - 1000, now), 'yesterday');
});

t('study today puts a close exam first, then due cards, skips planned courses', () => {
  const base = { started: true, cardsDue: 0, lastActive: now };
  const rows = [
    { course: { ...course, id: 'ap' }, summary: { ...base, cardsDue: 30 }, exam: null },
    { course, summary: base, exam: { name: 'Test 3', days: 2 } },
    { course: { id: 'soc', status: 'planned' }, summary: null, exam: { name: 'X', days: 0 } },
    { course: { ...course, id: 'new' }, summary: { ...base, started: false, lastActive: null }, exam: null },
    { course: { ...course, id: 'idle' }, summary: { ...base, lastActive: now - 5 * DAY }, exam: null },
  ];
  const items = studyToday(rows, now);
  assert.deepEqual(items.map((i) => `${i.courseId}:${i.kind}`), ['chem:exam', 'ap:review', 'idle:nudge', 'new:start']);
  assert.equal(items[0].href, '#/exams');
});

console.log(`OK: ${n} summary tests`);
