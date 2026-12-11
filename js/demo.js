// Made-up progress for ?demo, so the page can be tried without real saved data.
// Nothing is written to real storage in demo mode.

export function demoStorage() {
  const now = Date.now();
  const H = 60 * 60 * 1000, D = 24 * H;
  const lessons = (n, start) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`l${i}`, { opened: start + i * H, completed: start + i * H + 20 * 60 * 1000 }]));
  const cards = (n, due) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`c${i}`, { box: 2, due: i < due ? now - H : now + 2 * D, seen: 3, lapses: 0 }]));
  const ymd = (days) => { const d = new Date(now + days * D); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const data = {
    'ap-tutor-v1': { settings: { name: 'Megan' }, lessons: lessons(28, now - 20 * D), cards: cards(140, 23), questions: { q1: { right: 1, wrong: 0, last: now - 2 * H, lastCorrect: true } }, quizzes: [{ at: now - 2 * H, scope: 'unit:nervous', score: 17, total: 20 }] },
    'chem-tutor-v1': { settings: { name: 'Megan' }, lessons: lessons(11, now - 9 * D), cards: cards(60, 8), questions: {}, quizzes: [{ at: now - 5 * D, scope: 'unit:atoms', score: 12, total: 15 }] },
    'study-hub-v1': { exams: { chem: [{ name: 'Test 3', date: ymd(5) }, { name: 'Test 4', date: ymd(30) }], ap: [{ name: 'Final', date: ymd(18) }] } },
  };
  const mem = new Map(Object.entries(data).map(([k, v]) => [k, JSON.stringify(v)]));
  return { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)) };
}
