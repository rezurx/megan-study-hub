// Pure functions that turn a course app's saved progress into what the hub shows.
// No DOM and no localStorage here, so the tests can run them in Node.

export const DAY = 24 * 60 * 60 * 1000;

// Readers for each saved-progress format. Each returns the same summary shape:
// { started, lessonsDone, cardsStudied, cardsDue, questionsAnswered, lastQuiz, recentQuizAvg, lastActive, name }
export const READERS = {
  // A&P and Chem tutors: { settings, cards: {id: {box, due}}, questions: {id: {last, lastCorrect}},
  // lessons: {id: {opened, completed}}, quizzes: [{at, scope, score, total}] }
  'tutor-v1': (s, now) => {
    const lessons = Object.values(obj(s.lessons));
    const cards = Object.values(obj(s.cards));
    const questions = Object.values(obj(s.questions));
    const quizzes = Array.isArray(s.quizzes) ? s.quizzes.filter((q) => q && q.total > 0) : [];
    const recent = quizzes.slice(-5);
    const stamps = [
      ...lessons.flatMap((l) => [l.opened, l.completed]),
      ...questions.map((q) => q.last),
      ...quizzes.map((q) => q.at),
    ].filter((t) => typeof t === 'number' && t <= now + DAY);
    return {
      started: lessons.length + cards.length + questions.length + quizzes.length > 0,
      lessonsDone: lessons.filter((l) => l.completed).length,
      cardsStudied: cards.length,
      cardsDue: cards.filter((c) => typeof c.due === 'number' && c.due <= now).length,
      questionsAnswered: questions.length,
      lastQuiz: quizzes.length ? pct(quizzes[quizzes.length - 1]) : null,
      recentQuizAvg: recent.length ? Math.round(recent.reduce((a, q) => a + pct(q), 0) / recent.length) : null,
      lastActive: stamps.length ? Math.max(...stamps) : null,
      name: s.settings && typeof s.settings.name === 'string' ? s.settings.name : null,
    };
  },
};

const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const pct = (q) => Math.round((100 * q.score) / q.total);

export const EMPTY = Object.freeze({
  started: false, lessonsDone: 0, cardsStudied: 0, cardsDue: 0, questionsAnswered: 0,
  lastQuiz: null, recentQuizAvg: null, lastActive: null, name: null,
});

// raw: the string from localStorage (or null). Never throws.
export function summarize(course, raw, now = Date.now()) {
  const read = READERS[course.format];
  if (!read || !raw) return { ...EMPTY };
  try {
    const s = JSON.parse(raw);
    if (!s || typeof s !== 'object') return { ...EMPTY };
    return read(s, now);
  } catch {
    return { ...EMPTY };
  }
}

// Exam dates are 'YYYY-MM-DD' in her local time. An exam stays "upcoming" through its whole day.
export function parseDate(ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getMonth() === +m[2] - 1 ? d : null;
}

export function daysUntil(ymd, now = Date.now()) {
  const d = parseDate(ymd);
  if (!d) return null;
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return Math.round((d - today) / DAY);
}

export function nextExam(exams, now = Date.now()) {
  return (exams || [])
    .map((e) => ({ ...e, days: daysUntil(e.date, now) }))
    .filter((e) => e.days !== null && e.days >= 0)
    .sort((a, b) => a.days - b.days)[0] || null;
}

export function whenText(days) {
  if (days === 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days < 14) return `in ${days} days`;
  return `in ${Math.round(days / 7)} weeks`;
}

export function agoText(t, now = Date.now()) {
  if (!t) return 'not started yet';
  const mins = Math.floor((now - t) / 60000);
  if (mins < 2) return 'just now';
  if (mins < 60) return `${mins} minutes ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs === 1 ? '1 hour ago' : `${hrs} hours ago`;
  const days = Math.floor(hrs / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}

// What to do today, across every live course. Each item: { courseId, kind, text, weight }.
// Higher weight goes first. An exam within a week outranks a pile of due cards.
export function studyToday(rows, now = Date.now()) {
  const items = [];
  for (const { course, summary, exam } of rows) {
    if (course.status !== 'live') continue;
    if (exam && exam.days <= 7) {
      items.push({ courseId: course.id, kind: 'exam', text: `${exam.name || 'Exam'} ${whenText(exam.days)}: take a practice exam`, weight: 100 - exam.days, href: course.links && course.links.exams });
    }
    if (summary.cardsDue > 0) {
      items.push({ courseId: course.id, kind: 'review', text: `Review ${summary.cardsDue} flashcard${summary.cardsDue === 1 ? '' : 's'}`, weight: 50 + Math.min(summary.cardsDue, 40), href: course.links && course.links.review });
    }
    if (!summary.started) {
      items.push({ courseId: course.id, kind: 'start', text: 'Open your first lesson', weight: 10, href: '' });
    } else if (summary.lastActive && now - summary.lastActive > 3 * DAY) {
      items.push({ courseId: course.id, kind: 'nudge', text: `Pick up where you left off (${agoText(summary.lastActive, now)})`, weight: 20, href: '' });
    }
  }
  return items.sort((a, b) => b.weight - a.weight);
}
