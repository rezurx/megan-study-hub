// Printable study guides, one per test (plus the final). Built from the lesson content, so they
// stay in step with the app: learning goals, key terms, memory tricks, real-life examples, test
// traps and a few self-check questions per lesson with the answers tucked away.
import { TESTS, COURSE_INFO, findUnit, readyUnits } from './catalog.js';
import { EXTRAS } from '../content/extras.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = (html) => String(html).replace(/<[^>]+>/g, '');

export const guideList = () => [
  ...TESTS.map((t) => ({ id: String(t.n), title: `${t.name} study guide`, units: t.units })),
  { id: 'final', title: 'Final exam study guide', units: readyUnits().map((u) => u.id) },
];

export const extrasFor = (unitId, secId) => EXTRAS[`${unitId}/${secId}`] || null;

// Pick self-check questions that spread across levels 2 and 3 and skip "select all" for brevity.
function checkQuestions(unit, lessonId, n) {
  const pool = unit.data.questions.filter((q) => q.lesson === lessonId && q.level >= 2 && q.level <= 3 && !Array.isArray(q.answer));
  const step = Math.max(1, Math.floor(pool.length / n));
  return pool.filter((_, i) => i % step === 0).slice(0, n);
}

function lessonGuide(unit, lesson, final) {
  const terms = (unit.data.glossary || []).filter((g) => g.lesson === lesson.id);
  const tips = lesson.sections.filter((s) => s.remember);
  const extras = lesson.sections.map((s) => ({ s, x: extrasFor(unit.id, s.id) })).filter((e) => e.x);
  const qs = checkQuestions(unit, lesson.id, final ? 2 : 3);
  return `
    <div class="guide-lesson">
      <h3>${esc(lesson.title)}</h3>
      <p class="small">${esc(lesson.summary || '')}</p>
      <h4>You should be able to</h4>
      <ul>${lesson.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
      ${terms.length ? `<h4>Key terms</h4><dl class="guide-terms">${terms.map((t) => `<dt>${esc(t.term)}</dt><dd>${esc(t.def)}</dd>`).join('')}</dl>` : ''}
      ${tips.length ? `<h4>Memory tricks</h4><ul>${tips.map((s) => `<li>${esc(s.remember)}</li>`).join('')}</ul>` : ''}
      ${extras.length && !final ? `<h4>Examples and test traps</h4><ul>${extras.map(({ s, x }) => `<li><b>${esc(s.title)}.</b> ${esc(x.example)} <i>Trap:</i> ${esc(x.trap)}</li>`).join('')}</ul>` : ''}
      ${qs.length ? `<h4>Check yourself</h4><ol class="guide-qs">${qs.map((q) => `<li>${esc(strip(q.stem))}<details><summary>Answer</summary><p><b>${esc(q.choices[q.answer])}</b>. ${esc(q.explain)}</p></details></li>`).join('')}</ol>` : ''}
    </div>`;
}

export function viewGuides(main) {
  main.innerHTML = `
    <p class="crumbs"><a href="#/quiz">Quiz</a> / Study guides</p>
    <h1>📝 Study guides</h1>
    <p>One page per test with the learning goals, key terms, memory tricks, real-life examples, test traps and self-check questions for every lesson. Read it on your phone or print it.</p>
    <div class="grid">${guideList().map((g) => `
      <a class="card practice-card" href="#/guide/${g.id}"><h3>${esc(g.title)}</h3><p class="small muted">${g.units.map((id) => esc(findUnit(id)?.title || id)).join(', ')}</p></a>`).join('')}</div>
    <p class="small muted">${esc(COURSE_INFO.testNote || '')}</p>`;
}

export function viewGuide(main, id) {
  const g = guideList().find((x) => x.id === id);
  if (!g) { main.innerHTML = '<p>Guide not found. <a href="#/guides">All guides</a></p>'; return; }
  const final = id === 'final';
  const units = g.units.map(findUnit).filter((u) => u?.data);
  main.innerHTML = `
    <p class="crumbs"><a href="#/guides">Study guides</a> / ${esc(g.title)}</p>
    <h1>${esc(g.title)}</h1>
    <p class="small">${esc(COURSE_INFO.code)} · ${units.length} units · ${units.reduce((n, u) => n + u.data.lessons.length, 0)} lessons${final ? ' · condensed: examples are in the test guides' : ''}</p>
    <div class="row"><button class="btn primary" id="g-print">🖨️ Print or save as PDF</button>
      <button class="btn" id="g-open">Show all answers</button></div>
    <nav class="card guide-toc"><b>Contents</b><ol>${units.map((u) => `<li><a href="#/guide/${id}" data-jump="g-${u.id}">${esc(u.title)}</a></li>`).join('')}</ol></nav>
    ${units.map((u) => `
      <section class="card guide-unit" id="g-${u.id}">
        <h2>${esc(u.title)}</h2>
        <p class="small muted">Textbook chapter ${esc(u.chapters?.bowman || '')}. ${esc(u.data.intro || '')}</p>
        ${u.data.lessons.map((l) => lessonGuide(u, l, final)).join('')}
        <p class="small"><a href="#/unit/${u.id}">Open the unit</a></p>
      </section>`).join('')}`;
  main.querySelector('#g-print').onclick = () => { main.querySelectorAll('details').forEach((d) => (d.open = true)); window.print(); };
  main.querySelector('#g-open').onclick = (e) => {
    const all = [...main.querySelectorAll('details')];
    const open = !all.every((d) => d.open);
    all.forEach((d) => (d.open = open));
    e.target.textContent = open ? 'Hide all answers' : 'Show all answers';
  };
  main.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById(a.dataset.jump)?.scrollIntoView(); }));
}
