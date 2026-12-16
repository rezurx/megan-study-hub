import { APP_NAME, ABOUT, TESTS_NOTE, AUDIO, AUDIO_VERSION, LEVELS, COURSES, TEXTBOOKS, DEFAULT_BOOK, TESTS, allUnits, findUnit, findLesson, readyUnits, unitCards, unitQuestions, everyCard, everyQuestion, everyTheorist } from './catalog.js';
import * as store from './store.js';
// Profiles come straight from the hub (same site, shared storage), so there is no copy to drift.
import * as profiles from '../../../js/profiles.js';
import { renderWho } from '../../../js/who.js';
import * as speech from './speech.js';
import { pickFresh, spreadFresh } from './fresh.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const main = $('#main');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const levelName = (n) => LEVELS[n - 1].name;
const pct = (x) => Math.round(x * 100);
const seenState = (q) => store.questionState(q.key);
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Per-section depth overrides ("explain simpler" / "go deeper"). Cleared when the global depth changes.
let overrides = {};

// ---------- Settings application ----------
function applySettings() {
  const s = store.getSettings();
  document.documentElement.dataset.theme = s.theme === 'auto' ? '' : s.theme;
  if (s.theme === 'auto') delete document.documentElement.dataset.theme;
  document.documentElement.style.setProperty('--font-scale', s.fontScale);
  $('#depth-range').value = s.depth;
  $('#depth-name').textContent = levelName(s.depth);
  speech.configure({ rate: s.rate, voice: s.voice });
}

$('#depth-range').addEventListener('input', (e) => {
  store.setSetting('depth', Number(e.target.value));
  overrides = {};
  applySettings();
  if (!location.hash.startsWith('#/search')) render();
});

// ---------- Glossary helpers ----------
function allGlossary() {
  return readyUnits().flatMap((u) => (u.data.glossary || []).map((g) => ({ ...g, unit: u })));
}
function glossaryLookup(term) {
  const t = term.toLowerCase().replace(/[^a-z ]/g, '').trim();
  return allGlossary().find((g) => g.term.toLowerCase() === t || g.term.toLowerCase().replace(/s$/, '') === t.replace(/s$/, ''));
}
function speakTerm(term) {
  // Speak the word twice: once at normal speed, once slowly.
  if (!speech.supported) { toast(NO_AUDIO); return; }
  const rate = store.getSettings().rate;
  speech.speak([{ id: 'term', label: term, text: `${term}.`, rate }, { id: 'term', label: term, text: `${term}.`, rate: Math.max(0.5, rate * 0.7) }]);
}
function sayTerm(term) { speakTerm(term); }
const NO_AUDIO = 'No audio on this browser. Try Safari or Chrome, and check that your volume is up.';
const sayBtn = (term) => `<button class="btn small say" data-say="${esc(term)}" aria-label="Hear ${esc(term)}">🔊</button>`;

// ---------- Player ----------
const player = $('#player');
speech.setHooks({
  onFail(reason) {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    toast(reason === 'not-allowed' ? 'Your browser blocked audio. Tap the button again.'
      : ios ? 'No sound? Flip the ring/silent switch on the side of your iPhone off silent and turn the volume up, then try again.'
        : 'No sound? Turn your volume up. If it still fails, open Me → Voice and pick a different voice, then try again.');
  },
  onStart() { player.hidden = false; $('#player-toggle').textContent = '⏸'; $('#player-toggle').setAttribute('aria-label', 'Pause'); },
  onEnd() { player.hidden = true; $$('.section.reading').forEach((n) => n.classList.remove('reading')); },
  onItem(item) {
    $('#player-label').textContent = item.label;
    $$('.section.reading').forEach((n) => n.classList.remove('reading'));
    const el = document.getElementById('sec-' + item.id);
    if (el) { el.classList.add('reading'); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  },
});
$('#player-toggle').addEventListener('click', () => {
  const paused = speech.togglePause();
  $('#player-toggle').textContent = paused ? '▶' : '⏸';
  $('#player-toggle').setAttribute('aria-label', paused ? 'Resume' : 'Pause');
});
$('#player-stop').addEventListener('click', () => speech.stop());

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'card';
  t.setAttribute('role', 'status');
  t.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--tabbar-h) + 20px);z-index:40;max-width:90vw';
  t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.remove(), 2500);
}

// ---------- Megan, the app's guide ----------
// Megan is the student this app was built for. Her avatars play "Future Nurse Megan",
// the version of her who already passed this class and is cheering present-day her on.
const MEGAN = { wave: 'img/megan/wave.webp', coffee: 'img/megan/coffee.webp', face: 'img/megan/face.webp', portrait: 'img/megan/portrait.webp' };
const megImg = (key, cls = '', alt = '') => `<img class="meg ${cls}" src="${MEGAN[key]}" alt="${esc(alt)}" ${alt ? '' : 'aria-hidden="true"'} loading="lazy" decoding="async">`;
const studentName = () => (store.getSettings().name || '').trim();
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function greeting() {
  const h = new Date().getHours();
  const n = studentName();
  const hi = h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return n ? `${hi}, ${esc(n)}!` : `${hi}!`;
}

// Road to RN: milestones from lessons completed and mastery.
function roadToRN() {
  const all = readyUnits();
  const unitDone = (id) => { const u = findUnit(id); return !!u?.data && u.data.lessons.every((l) => store.lessonState(`${u.id}/${l.id}`).completed); };
  const lessonsDone = (ids) => { let d = 0, t = 0; for (const id of ids) { const u = findUnit(id); if (u?.data) for (const l of u.data.lessons) { t++; if (store.lessonState(`${u.id}/${l.id}`).completed) d++; } } return [d, t]; };
  const mast = all.length ? all.reduce((t, u) => t + unitMastery(u), 0) / all.length : 0;
  const anyOpened = all.some((u) => u.data.lessons.some((l) => store.lessonState(`${u.id}/${l.id}`).opened));
  const icons = ['🔍', '🤝', '⚖️', '🌎'];
  const steps = [
    { icon: '🎒', name: 'Pre-nursing', hint: 'Open your first lesson', ok: anyOpened },
    ...TESTS.map((t, i) => { const [d, n] = lessonsDone(t.units); return { icon: icons[i], name: `Ready for ${t.name}`, hint: `${d} of ${n} lessons done`, ok: n && t.units.every(unitDone) }; }),
    { icon: '🩺', name: 'Final exam ready', hint: `${pct(mast)}% mastered overall (goal: 80%)`, ok: all.length && all.every((u) => unitDone(u.id)) && mast >= 0.8 },
  ];
  let reached = 0;
  for (const st of steps) { if (st.ok) reached++; else break; }
  return { steps, reached, mast };
}

function audioHTML() {
  if (!AUDIO.length) return '';
  const v = `?v=${AUDIO_VERSION}`;
  return `<section class="card">
      <h2>🚗 Drive-time audio review</h2>
      <p class="small">About 11 minutes each, four chapters per episode. Questions with a pause to answer out loud, then the answer. Safe to play while driving.</p>
      ${AUDIO.map((a) => `<details class="audio-ep"><summary><b>Episode ${a.n}: ${esc(a.title)}</b> <span class="small muted">${esc(a.blurb)}</span></summary>
        <audio controls preload="none" src="${a.file}${v}" style="width:100%"></audio>
        <p class="small"><a href="${a.file}${v}" download>Download MP3</a> · <a href="${a.script}" target="_blank" rel="noopener">Read the script</a></p>
      </details>`).join('')}
    </section>`;
}

function roadHTML() {
  const { steps, reached } = roadToRN();
  const n = studentName();
  return `<div class="card road"><div class="road-head">${megImg('portrait', 'meg-portrait', 'Megan')}
      <div><h3>Road to RN${n ? `: ${esc(n)}` : ''}</h3>
      <p class="small muted">${reached >= steps.length ? 'Every milestone reached. Go get that pin!' : `Next stop: <b>${esc(steps[reached].name)}</b>. ${esc(steps[reached].hint)}.`}</p></div></div>
    <ol class="road-steps">${steps.map((st, i) => `<li class="${i < reached ? 'done' : i === reached ? 'now' : ''}"><span class="road-dot">${i < reached ? '✓' : st.icon}</span><span>${esc(st.name)}</span></li>`).join('')}</ol>
  </div>`;
}

// Study-break nudge: after 25 minutes of active study, Megan brings coffee.
const BREAK_MIN = 25;
let studySecs = Number(sessionStorage.getItem('soc-study-secs') || 0);
setInterval(() => {
  if (document.hidden || !store.getSettings().breaks) return;
  const h = location.hash;
  if (!(h.startsWith('#/lesson') || h.startsWith('#/cards') || h.startsWith('#/review/cards') || h.startsWith('#/quiz/run'))) return;
  studySecs += 15;
  sessionStorage.setItem('soc-study-secs', studySecs);
  if (studySecs >= BREAK_MIN * 60 && !document.querySelector('.break-card')) { studySecs = 0; sessionStorage.setItem('soc-study-secs', 0); showBreak(); }
}, 15000);

function showBreak() {
  const tips = [
    'Your brain locks in memories while you rest. Five minutes off now makes the last 25 stick.',
    'Stand up, stretch, refill your water. Even a coffee break is a social ritual with its own norms.',
    'Look at something far away for 20 seconds. Your eyes have been working overtime.',
    'Quick walk? Notice the people around you: who talks to whom, who holds the door. That is sociology in the wild.',
  ];
  const d = document.createElement('div');
  d.className = 'card break-card';
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-label', 'Study break');
  d.innerHTML = `${megImg('coffee', 'meg-coffee', 'Megan with a coffee')}
    <div><h3>Coffee break! ☕</h3><p>${BREAK_MIN} minutes of solid studying. ${pick(tips)}</p>
    <div class="row"><button class="btn primary" id="break-ok">Taking 5</button><button class="btn" id="break-skip">Keep going</button></div></div>`;
  document.body.append(d);
  const close = () => d.remove();
  d.querySelector('#break-ok').onclick = () => { close(); toast('Enjoy it. See you in 5!'); };
  d.querySelector('#break-skip').onclick = close;
}

// ---------- Global click handling ----------
document.addEventListener('click', (e) => {
  const say = e.target.closest('[data-say]');
  if (say) { e.preventDefault(); e.stopPropagation(); sayTerm(say.dataset.say); }
});

// ---------- Router ----------
const routes = [
  [/^#?\/?$/, viewHome],
  [/^#\/unit\/([\w-]+)$/, viewUnit],
  [/^#\/lesson\/([\w-]+)\/([\w-]+)$/, viewLesson],
  [/^#\/cards\/([\w-]+)(?:\/([\w-]+))?$/, viewCards],
  [/^#\/review$/, viewReview],
  [/^#\/review\/cards$/, () => viewCards('all')],
  [/^#\/quiz$/, viewQuizSetup],
  [/^#\/quiz\/run$/, viewQuizRun],
  [/^#\/search$/, viewSearch],
  [/^#\/glossary\/([\w-]+)$/, viewGlossary],
  [/^#\/theorists(?:\/([\w-]+))?$/, viewTheorists],
  [/^#\/exams$/, viewExams],
  [/^#\/exam\/run$/, viewExamRun],
  [/^#\/settings$/, viewSettings],
  [/^#\/levels$/, viewLevels],
];

function render() {
  if (!signedIn) return;
  const hash = location.hash || '#/';
  for (const [re, fn] of routes) {
    const m = hash.match(re);
    if (m) {
      fn(...m.slice(1));
      highlightTab(hash);
      updateBadge();
      return;
    }
  }
  main.innerHTML = '<h1>Not found</h1><p><a href="#/">Go home</a></p>';
}

function highlightTab(hash) {
  const tab = hash.startsWith('#/review') || hash.startsWith('#/cards') ? 'review'
    : hash.startsWith('#/quiz') || hash.startsWith('#/exam') ? 'quiz'
    : hash.startsWith('#/search') || hash.startsWith('#/glossary') ? 'search'
    : hash.startsWith('#/settings') || hash.startsWith('#/levels') ? 'settings' : 'home';
  $$('.tabbar a').forEach((a) => (a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
}

function updateBadge() {
  const n = store.dueCards(everyCard().map((c) => c.id)).length;
  const b = $('#due-badge');
  b.hidden = n === 0;
  b.textContent = n > 99 ? '99+' : n;
}

window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#/lesson')) speech.stop(true), (player.hidden = true);
  render();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

// ---------- Views ----------
function unitMastery(u) {
  return store.mastery(unitQuestions(u).map((q) => q.key), unitCards(u).map((c) => c.id));
}

function viewHome() {
  const s = store.getSettings();
  const due = store.dueCards(everyCard().map((c) => c.id)).length;
  const missed = store.missedQuestionIds(everyQuestion().map((q) => q.key)).length;
  const next = nextLesson();
  main.innerHTML = `
    <section class="card hero">
      <div class="hero-meg">${megImg('wave', 'meg-wave', 'Megan waving')}
        <div><h1>${greeting()}</h1>
        <p class="hero-sub">${esc(pick(next && next.started ? HOME_LINES.back : HOME_LINES.fresh))}</p></div></div>
      <p>Set the <b>Depth</b> slider at the top to any level, from <b>Like I'm 5</b> to <b>Expert</b>. Every lesson rewrites itself. Tap 🔊 to listen. The <b>Apply it</b> quizzes turn every theory into real-life scenarios, the way sociology tests like to ask.</p>
      <div class="row">
        ${next ? `<a class="btn" href="#/lesson/${next.unit.id}/${next.lesson.id}">${next.started ? 'Continue' : 'Start'}: ${esc(next.lesson.title)}</a>` : ''}
        ${due ? `<a class="btn" href="#/review">Review ${due} due card${due > 1 ? 's' : ''}</a>` : ''}
        ${missed ? `<a class="btn" href="#/review">Redo ${missed} missed question${missed > 1 ? 's' : ''}</a>` : ''}
      </div>
      <p class="small">Current depth: <b>${levelName(s.depth)}</b>. <a href="#/levels">What do the levels mean?</a></p>
    </section>
    ${audioHTML()}
    ${roadHTML()}
    <h2>Practice like it's exam day</h2>
    ${practiceLinksHTML()}
    ${COURSES.map((c) => `
      <h2>${c.code}: ${c.name}</h2>
      ${c.note ? `<p class="small muted">${esc(c.note)}</p>` : ''}
      <div class="grid">
        ${c.units.map((u) => {
          const ready = !!u.data;
          const m = ready ? unitMastery({ ...u, course: c }) : 0;
          return `<a class="card unit-card ${ready ? '' : 'locked'}" href="${ready ? `#/unit/${u.id}` : '#/'}" ${ready ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <h3>${esc(u.title)}</h3>
            <p class="small muted">${esc(u.blurb)}</p>
            ${ready ? `<span class="pill ready">Ready</span> <span class="small muted">${pct(m)}% mastered</span><div class="meter"><i style="width:${pct(m)}%"></i></div>` : '<span class="pill">Coming soon</span>'}
          </a>`;
        }).join('')}
      </div>`).join('')}
  `;
}

const HOME_LINES = {
  fresh: ['Future Nurse Megan here. Let\'s learn sociology your way.', 'One lesson at a time. You\'ve got this.', 'Sociology is about people, and nurses care for people. This one pays off.'],
  back: ['Welcome back! Pick up where you left off.', 'Back for more? Your sociological imagination is warming up.', 'Future Nurse Megan is proud of you. Keep going!'],
};

function nextLesson() {
  for (const u of readyUnits()) {
    for (const l of u.data.lessons) {
      const st = store.lessonState(`${u.id}/${l.id}`);
      if (!st.completed) return { unit: u, lesson: l, started: !!st.opened };
    }
  }
  return null;
}

function viewUnit(id) {
  const u = findUnit(id);
  if (!u || !u.data) return (main.innerHTML = '<p>This unit is coming soon. <a href="#/">Back</a></p>');
  const book = TEXTBOOKS.find((b) => b.id === (store.getSettings().textbook || DEFAULT_BOOK)) || TEXTBOOKS[0];
  const ch = u.chapters && u.chapters[book.id];
  main.innerHTML = `
    <p class="crumbs"><a href="#/">Home</a> / ${u.course.code}</p>
    <h1>${esc(u.title)}</h1>
    <p>${esc(u.data.intro)}</p>
    ${ch ? `<p class="small muted">Textbook: ${esc(book.name)}, ${/^\d/.test(ch) ? 'chapter' : ''} ${esc(ch)}.${book.url ? ` <a href="${book.url}" target="_blank" rel="noopener">Open book</a>` : ''}</p>` : ''}
    <div class="row">
      <a class="btn primary" href="#/cards/${u.id}">🃏 Flashcards</a>
      <a class="btn" href="#/quiz?unit=${u.id}" data-quiz-unit="${u.id}">✅ Unit quiz</a>
      <a class="btn" href="#/glossary/${u.id}">🔊 Terms &amp; pronunciation</a>
      ${(u.data.who || []).length ? `<a class="btn" href="#/theorists/${u.id}">📇 Theorists</a>` : ''}
    </div>
    <h2>Lessons</h2>
    <ol class="lesson-list">
      ${u.data.lessons.map((l, i) => {
        const st = store.lessonState(`${u.id}/${l.id}`);
        const m = store.mastery(unitQuestions(u).filter((q) => q.lesson === l.id).map((q) => q.key), unitCards(u).filter((c) => c.lesson.id === l.id).map((c) => c.id));
        return `<li><a href="#/lesson/${u.id}/${l.id}"><span><b>${i + 1}. ${esc(l.title)}</b><br><span class="small muted">${esc(l.summary)}</span></span>
          <span class="small">${st.completed ? '✔︎' : ''} ${pct(m)}%</span></a></li>`;
      }).join('')}
    </ol>`;
  $('[data-quiz-unit]').addEventListener('click', (e) => { e.preventDefault(); quizSetup = { ...quizSetup, scope: `unit:${u.id}` }; location.hash = '#/quiz'; });
}

function sectionLevel(sec) {
  return overrides[sec.id] || store.getSettings().depth;
}

function sectionHTML(unit, lesson, sec) {
  const lvl = sectionLevel(sec);
  const s = store.getSettings();
  const spicy = s.spicy && unit.data.spicy && unit.data.spicy[sec.id];
  return `
    <section class="card section" id="sec-${sec.id}" data-sec="${sec.id}">
      <div class="section-head">
        <h2>${esc(sec.title)}</h2>
        <button class="btn icon small" data-listen="${sec.id}" aria-label="Listen to this section">🔊</button>
      </div>
      <div class="level-tag">Explained at: <b>${levelName(lvl)}</b> level</div>
      <div class="section-body">${sec.levels[lvl - 1]}</div>
      ${sec.remember ? `<div class="box meg-tip">${megImg('face', 'meg-face')}<div><h4>💡 Megan's memory trick</h4><p>${esc(sec.remember)}</p></div></div>` : ''}
      ${spicy ? `<div class="box"><h4>🌶️ Spicy mnemonic</h4><p>${esc(spicy)}</p></div>` : ''}
      <div class="section-tools">
        <button class="btn small" data-simpler="${sec.id}" ${lvl <= 1 ? 'disabled' : ''}>⬇ Explain simpler</button>
        <button class="btn small" data-deeper="${sec.id}" ${lvl >= LEVELS.length ? 'disabled' : ''}>⬆ Go deeper</button>
      </div>
    </section>`;
}

function sectionSpeech(unit, sec) {
  const lvl = sectionLevel(sec);
  const s = store.getSettings();
  let html = `<h2>${sec.title}</h2>${sec.levels[lvl - 1]}`;
  if (sec.remember) html += `<p>Remember it. ${esc(sec.remember)}</p>`;
  if (s.spicy && unit.data.spicy && unit.data.spicy[sec.id]) html += `<p>Spicy mnemonic. ${esc(unit.data.spicy[sec.id])}</p>`;
  return { id: sec.id, label: sec.title, text: speech.htmlToSpeech(html) };
}

function viewLesson(unitId, lessonId) {
  const { unit, lesson, index } = findLesson(unitId, lessonId);
  if (!lesson) return (main.innerHTML = '<p>Lesson not found. <a href="#/">Home</a></p>');
  store.markLesson(`${unit.id}/${lesson.id}`, 'opened');
  const lessons = unit.data.lessons;
  const prev = lessons[index - 1], next = lessons[index + 1];
  const terms = (unit.data.glossary || []).filter((g) => g.lesson === lesson.id);
  const done = store.lessonState(`${unit.id}/${lesson.id}`).completed;
  main.innerHTML = `
    <p class="crumbs"><a href="#/">Home</a> / <a href="#/unit/${unit.id}">${esc(unit.title)}</a> / Lesson ${index + 1}</p>
    <h1>${esc(lesson.title)}</h1>
    <div class="row">
      <button class="btn primary" id="listen-all">🎧 Listen to the whole lesson</button>
      <a class="btn" href="#/cards/${unit.id}/${lesson.id}">🃏 Flashcards</a>
      <button class="btn" id="lesson-quiz">✅ Practice quiz</button>
    </div>
    <details class="card"><summary><b>Learning goals</b></summary><ul>${lesson.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></details>
    ${terms.length ? `<details class="card"><summary><b>Key terms and how to say them</b> (${terms.length})</summary>
      <table><tr><th>Term</th><th>Say it</th><th></th></tr>
      ${terms.map((g) => `<tr><td><b>${esc(g.term)}</b><br><span class="small muted">${esc(g.def)}</span></td><td>${esc(g.say)}${g.parts ? `<br><span class="small muted">${esc(g.parts)}</span>` : ''}</td><td>${sayBtn(g.term)}</td></tr>`).join('')}
      </table></details>` : ''}
    <div id="sections">${lesson.sections.map((s) => sectionHTML(unit, lesson, s)).join('')}</div>
    <div class="card">
      <div class="row">
        <button class="btn ${done ? '' : 'primary'}" id="mark-done">${done ? '✔︎ Completed' : 'Mark lesson complete'}</button>
        ${prev ? `<a class="btn" href="#/lesson/${unit.id}/${prev.id}">← ${esc(prev.title)}</a>` : ''}
        ${next ? `<a class="btn" href="#/lesson/${unit.id}/${next.id}">${esc(next.title)} →</a>` : `<a class="btn" href="#/unit/${unit.id}">Back to unit</a>`}
      </div>
    </div>`;

  const rerenderSection = (id) => {
    const sec = lesson.sections.find((s) => s.id === id);
    const el = document.getElementById('sec-' + id);
    el.outerHTML = sectionHTML(unit, lesson, sec);
  };
  $('#sections').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.simpler || b.dataset.deeper) {
      const id = b.dataset.simpler || b.dataset.deeper;
      const sec = lesson.sections.find((s) => s.id === id);
      const lvl = sectionLevel(sec) + (b.dataset.simpler ? -1 : 1);
      overrides[id] = Math.min(LEVELS.length, Math.max(1, lvl));
      rerenderSection(id);
    } else if (b.dataset.listen) {
      const sec = lesson.sections.find((s) => s.id === b.dataset.listen);
      if (!speech.speak([sectionSpeech(unit, sec)])) toast(NO_AUDIO);
    }
  });
  $('#listen-all').addEventListener('click', () => {
    const items = [{ id: 'title', label: lesson.title, text: lesson.title + '.' }, ...lesson.sections.map((s) => sectionSpeech(unit, s))];
    if (!speech.speak(items)) toast(NO_AUDIO);
  });
  $('#mark-done').addEventListener('click', () => { store.markLesson(`${unit.id}/${lesson.id}`, 'completed'); render(); });
  $('#lesson-quiz').addEventListener('click', () => { quizSetup = { ...quizSetup, scope: `lesson:${unit.id}/${lesson.id}` }; location.hash = '#/quiz'; });
}

// ---------- Flashcards ----------
let cardSession = null;

function buildCardDeck(unitId, lessonId) {
  let cards = unitId === 'all' ? everyCard() : unitCards(findUnit(unitId));
  if (lessonId) cards = cards.filter((c) => c.lesson.id === lessonId);
  const ids = cards.map((c) => c.id);
  const due = new Set(store.dueCards(ids));
  const fresh = new Set(store.newCards(ids).slice(0, 20));
  let deck = cards.filter((c) => due.has(c.id) || fresh.has(c.id));
  const practice = deck.length === 0;
  if (practice) deck = cards; // nothing due: free practice of the whole deck
  return { deck: shuffle(deck), i: 0, flipped: false, practice, done: 0, again: 0 };
}

function viewCards(unitId, lessonId) {
  if (unitId !== 'all' && !findUnit(unitId)?.data) return (main.innerHTML = '<p>Not found.</p>');
  const key = `${unitId}/${lessonId || ''}`;
  if (!cardSession || cardSession.key !== key) cardSession = { key, ...buildCardDeck(unitId, lessonId) };
  const s = cardSession;
  const title = unitId === 'all' ? 'Review: due cards' : lessonId ? findLesson(unitId, lessonId).lesson.title : findUnit(unitId).title;
  if (s.i >= s.deck.length) {
    main.innerHTML = `<h1>🃏 Done!</h1><div class="card"><p>You reviewed <b>${s.done}</b> card${s.done === 1 ? '' : 's'}.</p>
      <p class="muted">Cards you knew well will come back in a few days; cards you missed come back sooner. That spacing is what makes it stick.</p>
      <div class="row"><button class="btn primary" id="again">Practice again</button><a class="btn" href="#/">Home</a></div></div>`;
    $('#again').onclick = () => { cardSession = null; render(); };
    return;
  }
  const c = s.deck[s.i];
  const g = glossaryLookup(c.front);
  main.innerHTML = `
    <p class="crumbs">${esc(title)} · card ${s.i + 1} of ${s.deck.length}${s.practice ? ' · practice mode (nothing due)' : ''}</p>
    <div class="card flash" id="flash" role="button" tabindex="0" aria-label="Flip card">
      <div class="front">${esc(c.front)}</div>
      ${g ? `<div class="small muted">${esc(g.say)}</div>` : ''}
      ${s.flipped ? `<div class="back">${esc(c.back)}</div>` : '<div class="small muted" style="margin-top:12px">Tap to flip</div>'}
    </div>
    <div class="row" style="justify-content:center;margin-bottom:10px">
      <button class="btn small" id="speak-card">🔊 Read card</button>
      ${g ? sayBtn(g.term) : ''}
    </div>
    ${s.flipped ? `<div class="grade">
      <button class="btn" data-grade="0">Again<small>soon</small></button>
      <button class="btn" data-grade="1">Hard<small>1 day</small></button>
      <button class="btn primary" data-grade="2">Good<small>later</small></button>
      <button class="btn" data-grade="3">Easy<small>much later</small></button>
    </div>` : `<button class="btn primary" style="width:100%" id="flip">Show answer</button>`}
  `;
  const flip = () => { s.flipped = true; viewCards(unitId, lessonId); };
  $('#flash').onclick = flip;
  $('#flash').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
  if ($('#flip')) $('#flip').onclick = flip;
  $('#speak-card').onclick = () => speech.speak([{ id: 'card', label: c.front, text: speech.tidy(s.flipped ? `${c.front}. ${c.back}` : c.front) }]);
  $$('[data-grade]').forEach((b) => (b.onclick = () => {
    const grade = Number(b.dataset.grade);
    if (!s.practice) store.gradeCard(c.id, grade);
    s.done++;
    if (grade === 0) s.deck.push(c); // see it again this session
    s.i++;
    s.flipped = false;
    viewCards(unitId, lessonId);
    updateBadge();
  }));
}

function viewReview() {
  cardSession = null;
  const cards = everyCard();
  const due = store.dueCards(cards.map((c) => c.id));
  const qs = everyQuestion();
  const missed = store.missedQuestionIds(qs.map((q) => q.key));
  const fresh = store.newCards(cards.map((c) => c.id)).length;
  main.innerHTML = `
    <h1>🔁 Review</h1>
    <p class="muted">Short daily reviews beat cramming. Aim for 10 to 15 minutes a day.</p>
    ${!due.length && !missed.length ? `<div class="card meg-row">${megImg('coffee', 'meg-coffee-sm', 'Megan with a coffee')}<div><h3>All caught up! ☕</h3><p class="small">Nothing due right now. Grab a coffee, or start a new lesson to keep the streak going.</p></div></div>` : ''}
    <div class="card"><h3>Flashcards due today: ${due.length}</h3>
      <p class="small muted">${fresh} cards not started yet.</p>
      <a class="btn primary" href="#/review/cards">${due.length ? 'Start review' : 'Practice anyway'}</a></div>
    <div class="card"><h3>Questions you missed last time: ${missed.length}</h3>
      <button class="btn ${missed.length ? 'primary' : ''}" id="redo" ${missed.length ? '' : 'disabled'}>Redo missed questions</button></div>
    ${weakAreasHTML()}`;
  $('#redo').onclick = () => { quizSetup = { ...quizSetup, scope: 'all', only: 'missed' }; startQuiz(); };
}

function weakAreasHTML() {
  const rows = [];
  for (const u of readyUnits()) {
    for (const l of u.data.lessons) {
      const qs = unitQuestions(u).filter((q) => q.lesson === l.id);
      let right = 0, total = 0;
      for (const q of qs) { const st = store.questionState(q.key); if (st) { total++; if (st.lastCorrect) right++; } }
      if (total >= 2) rows.push({ u, l, score: right / total, total });
    }
  }
  if (!rows.length) return '<div class="card"><h3>Weak areas</h3><p class="small muted">Take a few quizzes and your weakest topics will show up here.</p></div>';
  rows.sort((a, b) => a.score - b.score);
  return `<div class="card"><h3>Weak areas</h3><p class="small muted">Based on your most recent answer to each question.</p>
    <ul class="lesson-list">${rows.slice(0, 5).map((r) => `<li><a href="#/lesson/${r.u.id}/${r.l.id}"><span>${esc(r.l.title)}</span><span class="${r.score < 0.7 ? 'result-bad' : 'result-good'}">${pct(r.score)}%</span></a></li>`).join('')}</ul></div>`;
}

// ---------- Quiz ----------
let quizSetup = { scope: 'all', count: 10, mode: 'mine', only: 'any' };
let quiz = null;

function quizPool() {
  let qs = everyQuestion();
  const [kind, val] = quizSetup.scope.split(':');
  if (kind === 'unit') qs = qs.filter((q) => q.unit.id === val);
  if (kind === 'lesson') { const [u, l] = val.split('/'); qs = qs.filter((q) => q.unit.id === u && q.lesson === l); }
  const depth = store.getSettings().depth;
  if (quizSetup.mode === 'mine') qs = qs.filter((q) => q.level <= depth && q.level >= Math.max(1, depth - 2));
  if (quizSetup.only === 'missed') qs = qs.filter((q) => store.questionState(q.key)?.lastCorrect === false);
  if (quizSetup.only === 'apply') qs = qs.filter((q) => q.tags.includes('apply'));
  if (quizSetup.only === 'who') qs = qs.filter((q) => q.tags.includes('who'));
  return qs;
}

function viewQuizSetup() {
  const units = readyUnits();
  const scopeOpts = [['all', 'Everything available'], ...units.flatMap((u) => [[`unit:${u.id}`, `Unit: ${u.title}`], ...u.data.lessons.map((l) => [`lesson:${u.id}/${l.id}`, `   Lesson: ${l.title}`])])];
  const n = quizPool().length;
  main.innerHTML = `
    <h1>✅ Quiz</h1>
    ${practiceLinksHTML()}
    <h2>Quick quiz</h2>
    <div class="card">
      <div class="field"><label for="q-scope">Topic</label>
        <select id="q-scope">${scopeOpts.map(([v, t]) => `<option value="${v}" ${quizSetup.scope === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
      <div class="field"><label for="q-mode">Difficulty</label>
        <select id="q-mode">
          <option value="mine" ${quizSetup.mode === 'mine' ? 'selected' : ''}>Match my depth (${levelName(store.getSettings().depth)})</option>
          <option value="all" ${quizSetup.mode === 'all' ? 'selected' : ''}>All levels mixed</option>
        </select></div>
      <div class="field"><label for="q-only">Question style</label>
        <select id="q-only">
          <option value="any" ${quizSetup.only === 'any' ? 'selected' : ''}>Any</option>
          <option value="apply" ${quizSetup.only === 'apply' ? 'selected' : ''}>Apply it: real-life scenarios</option>
          <option value="who" ${quizSetup.only === 'who' ? 'selected' : ''}>Who said it? Theorists and their ideas</option>
          <option value="missed" ${quizSetup.only === 'missed' ? 'selected' : ''}>Only ones I missed</option>
        </select></div>
      <div class="field"><label for="q-count">Number of questions</label>
        <select id="q-count">${[5, 10, 20, 50].map((c) => `<option ${quizSetup.count === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <p class="small muted">${n} question${n === 1 ? '' : 's'} match these settings.</p>
      <button class="btn primary" id="q-start" ${n ? '' : 'disabled'}>Start quiz</button>
    </div>
    ${quizHistoryHTML()}`;
  const upd = () => {
    quizSetup = { scope: $('#q-scope').value, mode: $('#q-mode').value, only: $('#q-only').value, count: Number($('#q-count').value) };
    viewQuizSetup();
  };
  ['#q-scope', '#q-mode', '#q-only', '#q-count'].forEach((s) => ($(s).onchange = upd));
  $('#q-start').onclick = startQuiz;
}

function quizHistoryHTML() {
  const h = store.quizHistory().slice(-5).reverse();
  if (!h.length) return '';
  return `<div class="card"><h3>Recent quizzes</h3><ul>${h.map((q) => `<li>${new Date(q.at).toLocaleDateString()}: ${q.score}/${q.total} (${pct(q.score / q.total)}%)</li>`).join('')}</ul></div>`;
}

function startQuiz() {
  // Never-seen and longest-ago questions first, plus a few missed ones for review (js/fresh.js).
  const pool = pickFresh(quizPool(), quizSetup.count, seenState);
  quiz = { qs: pool.map((q) => ({ ...q, order: shuffle(q.choices.map((_, i) => i)) })), i: 0, picked: new Set(), checked: false, score: 0, results: [] };
  if (location.hash === '#/quiz/run') render(); else location.hash = '#/quiz/run';
}

function viewQuizRun() {
  if (!quiz) { location.hash = '#/quiz'; return; }
  if (quiz.i >= quiz.qs.length) return viewQuizResults();
  const q = quiz.qs[quiz.i];
  const correct = new Set(Array.isArray(q.answer) ? q.answer : [q.answer]);
  const letters = 'ABCDEFG';
  main.innerHTML = `
    <p class="crumbs">Question ${quiz.i + 1} of ${quiz.qs.length} · Score ${quiz.score}</p>
    <div class="card">
      <p class="q-tag muted">${q.type === 'sata' ? '<b>Select all that apply</b> · ' : ''}Level: ${levelName(q.level)}</p>
      <p class="q-stem">${esc(q.stem)}</p>
      <ul class="choices">
        ${q.order.map((ci, k) => {
          let cls = '';
          if (quiz.checked) cls = correct.has(ci) ? 'correct' : quiz.picked.has(ci) ? 'wrong' : '';
          return `<li><button class="choice ${cls}" data-ci="${ci}" aria-pressed="${quiz.picked.has(ci)}" ${quiz.checked ? 'disabled' : ''}><span class="key">${letters[k]}</span><span>${esc(q.choices[ci])}</span></button></li>`;
        }).join('')}
      </ul>
      ${quiz.checked ? `<p class="${quiz.results[quiz.i] ? 'result-good' : 'result-bad'}">${quiz.results[quiz.i] ? '✔︎ Correct' : '✘ Not quite'}</p><div class="explain">${esc(q.explain)}</div>` : ''}
      <div class="row" style="margin-top:12px">
        ${quiz.checked
          ? `<button class="btn primary" id="q-next">${quiz.i + 1 < quiz.qs.length ? 'Next question' : 'See results'}</button>
             <button class="btn small" id="q-read">🔊 Read explanation</button>
             <a class="btn small" href="#/lesson/${q.unit.id}/${q.lesson}">Review this lesson</a>`
          : `<button class="btn primary" id="q-check" ${quiz.picked.size ? '' : 'disabled'}>Check answer</button>
             <button class="btn small" id="q-read">🔊 Read question</button>`}
      </div>
    </div>`;
  $$('.choice').forEach((b) => (b.onclick = () => {
    const ci = Number(b.dataset.ci);
    if (q.type === 'sata') quiz.picked.has(ci) ? quiz.picked.delete(ci) : quiz.picked.add(ci);
    else quiz.picked = new Set([ci]);
    viewQuizRun();
  }));
  if ($('#q-check')) $('#q-check').onclick = () => {
    const ok = quiz.picked.size === correct.size && [...quiz.picked].every((c) => correct.has(c));
    quiz.checked = true;
    quiz.results[quiz.i] = ok;
    if (ok) quiz.score++;
    store.recordAnswer(q.key, ok);
    viewQuizRun();
  };
  if ($('#q-next')) $('#q-next').onclick = () => { quiz.i++; quiz.picked = new Set(); quiz.checked = false; speech.stop(true); viewQuizRun(); window.scrollTo(0, 0); };
  $('#q-read').onclick = () => {
    const text = quiz.checked ? q.explain : `${q.stem} ${q.order.map((ci, k) => `${letters[k]}. ${q.choices[ci]}.`).join(' ')}`;
    speech.speak([{ id: 'q', label: 'Question', text: speech.tidy(text) }]);
  };
}

const CHEERS = {
  top: ['Look at you! Future Nurse Megan approves.', 'Crushed it! That is test-ready sociology.', 'Wow. Brag to John about this one.'],
  good: ['Nice work! You are so close.', 'Solid score. A little review and it\'s yours.'],
  ok: ['Not bad! Every miss is a lesson.', 'You are on your way. Let\'s tighten it up.'],
  low: ['Hey, everyone starts somewhere. I believe in you.', 'Rough one? That\'s how learning feels. Try again soon.'],
};

function viewQuizResults() {
  const total = quiz.qs.length;
  store.recordQuiz(quizSetup.scope, quiz.score, total);
  const missed = quiz.qs.filter((_, i) => !quiz.results[i]);
  const p = pct(quiz.score / total);
  const msg = p >= 90 ? 'Excellent! Try the next depth level up.' : p >= 75 ? 'Solid. Review the ones you missed and you are there.' : p >= 60 ? 'Getting there. Nursing prereqs need a C or better, so let\'s push this up.' : 'Let\'s revisit the lessons. Try dropping the depth one level, then come back.';
  main.innerHTML = `
    <h1>Results: ${quiz.score} / ${total} (${p}%)</h1>
    <div class="card meg-row">${megImg(p >= 90 ? 'wave' : 'face', 'meg-cheer', 'Megan')}<div><p><b>${esc(pick(p >= 90 ? CHEERS.top : p >= 75 ? CHEERS.good : p >= 60 ? CHEERS.ok : CHEERS.low))}</b></p><p>${msg}</p></div></div>
    <div class="card">
      <div class="row"><button class="btn primary" id="q-again">New quiz</button>${missed.length ? '<button class="btn" id="q-missed">Retry missed</button>' : ''}</div></div>
    ${missed.length ? `<h2>Review what you missed</h2>${missed.map((q) => `<div class="card"><p class="q-stem">${esc(q.stem)}</p>
      <p class="result-good">Answer: ${esc((Array.isArray(q.answer) ? q.answer : [q.answer]).map((i) => q.choices[i]).join('; '))}</p>
      <div class="explain">${esc(q.explain)}</div>
      <p><a href="#/lesson/${q.unit.id}/${q.lesson}">Go to lesson</a></p></div>`).join('')}` : ''}`;
  quiz = null; // results are recorded once; a re-render goes back to quiz setup
  $('#q-again').onclick = () => { location.hash = '#/quiz'; };
  if ($('#q-missed')) $('#q-missed').onclick = () => {
    quiz = { qs: shuffle(missed).map((q) => ({ ...q, order: shuffle(q.choices.map((_, i) => i)) })), i: 0, picked: new Set(), checked: false, score: 0, results: [] };
    render();
  };
}

// ---------- Practice hub: mock exams and scenario quizzes ----------
function practiceLinksHTML() {
  const apply = everyQuestion().filter((q) => q.tags.includes('apply')).length;
  const theorists = new Set(everyTheorist().map((t) => t.name)).size;
  return `<div class="grid practice-grid">
    <a class="card practice-card" href="#/exams"><span class="pc-icon">⏱️</span><h3>Mock tests</h3><p class="small muted">Timed practice tests, a final and chapter exams.</p></a>
    <a class="card practice-card" href="#/quiz" data-apply><span class="pc-icon">🎯</span><h3>Apply it</h3><p class="small muted">${apply} real-life scenarios: which theory, concept or method fits?</p></a>
    <a class="card practice-card" href="#/quiz" data-who><span class="pc-icon">🗣️</span><h3>Who said it?</h3><p class="small muted">Match ${theorists} theorists to their big ideas. Tests love these.</p></a>
    <a class="card practice-card" href="#/theorists"><span class="pc-icon">📇</span><h3>Theorist cheat sheet</h3><p class="small muted">Every name and idea, chapter by chapter, on one page.</p></a>
  </div>`;
}
document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-apply], [data-who]');
  if (!card) return;
  e.preventDefault();
  const unit = card.dataset.who;
  quizSetup = { ...quizSetup, scope: unit ? `unit:${unit}` : 'all', mode: 'all', only: card.hasAttribute('data-who') ? 'who' : 'apply' };
  startQuiz();
});

// ---------- Theorist cheat sheet ----------
function viewTheorists(unitId) {
  const units = readyUnits().filter((u) => (u.data.who || []).length && (!unitId || u.id === unitId));
  const lessonTitle = (u, id) => u.data.lessons.find((l) => l.id === id)?.title || '';
  main.innerHTML = `
    ${unitId && units[0] ? `<p class="crumbs"><a href="#/unit/${units[0].id}">${esc(units[0].title)}</a> / Theorists</p>` : ''}
    <h1>📇 Theorist cheat sheet</h1>
    <p class="small muted">Sociology tests often name a theorist and ask for the idea, or describe the idea and ask who said it. ${unitId ? '<a href="#/theorists">See every chapter</a>.' : ''}</p>
    <div class="row"><a class="btn" href="#/quiz" data-who="${unitId || ''}">🗣️ Quiz me: Who said it?</a></div>
    ${units.map((u) => `
      <h2>${esc(u.title)}</h2>
      <table class="who-table"><tr><th>Who</th><th>Known for</th></tr>
      ${u.data.who.map(([name, idea, lesson]) => `<tr><td><b>${esc(name)}</b></td><td>${esc(idea)}<br><a class="small muted" href="#/lesson/${u.id}/${lesson}">${esc(lessonTitle(u, lesson))}</a></td></tr>`).join('')}
      </table>`).join('')}`;
}

function examBlueprints() {
  const list = TESTS.map((t) => {
    const us = t.units.map(findUnit).filter((u) => u?.data);
    return { id: `test${t.n}`, group: COURSES[0].code, title: `${t.name} practice`, desc: us.map((u) => u.title.replace(/^\d+\. /, '')).join(', '), units: us.map((u) => u.id), n: 40, mins: 60 };
  });
  const us = readyUnits();
  list.push({ id: 'final', group: COURSES[0].code, title: 'Comprehensive final', desc: `All ${us.length} units`, units: us.map((u) => u.id), n: 80, mins: 110 });
  return list;
}


function buildExam(bp) {
  // Mock tests stay at the textbook's level: High school and College questions, no Expert extras.
  // Levels 2-3 only; of the generated theorist questions, mocks use just the "Who is known for...?" form.
  const examLevel = (q) => q.level >= 2 && q.level <= 3 && !(q.tags.includes('who') && q.level === 3);
  const groups = bp.units.map((id) => unitQuestions(findUnit(id)).filter(examLevel).map((q) => ({ ...q, section: id })));
  const qs = shuffle(spreadFresh(groups, bp.n, seenState));
  return { bp, qs: qs.map((q) => ({ ...q, order: shuffle(q.choices.map((_, i) => i)) })), ans: qs.map(() => new Set()), flags: new Set(), i: 0, endAt: Date.now() + bp.mins * 60000, done: false };
}

let exam = null, examTick = null;
function viewExams() {
  const bps = examBlueprints();
  const hist = store.quizHistory().filter((h) => h.scope.startsWith('exam:')).slice(-5).reverse();
  main.innerHTML = `
    <p class="crumbs"><a href="#/quiz">Quiz</a> / Mock tests</p>
    <h1>⏱️ Mock tests</h1>
    <div class="card meg-row">${megImg('coffee', 'meg-coffee-sm', 'Megan with a coffee')}<div><p><b>Exam mode:</b> a timer runs, there is no feedback until you submit, and you can flag questions to come back to. Find a quiet spot, grab your coffee, and treat it like the real thing.</p></div></div>
    ${exam && !exam.done ? `<div class="card"><h3>Exam in progress: ${esc(exam.bp.title)}</h3><a class="btn primary" href="#/exam/run">Resume</a></div>` : ''}
    ${[COURSES[0].code].map((g) => `<h2>${g} tests</h2><div class="grid">${bps.filter((b) => b.group === g).map((b) => `
      <div class="card"><h3>${esc(b.title)}</h3><p class="small muted">${esc(b.desc)}</p><p class="small">${b.n} questions · ${b.mins} minutes</p><button class="btn primary" data-exam="${b.id}">Start</button></div>`).join('')}</div>`).join('')}
    <h2>Unit exams</h2>
    <div class="card"><div class="field"><label for="x-unit">Unit</label><select id="x-unit">${readyUnits().map((u) => `<option value="${u.id}">${esc(u.title)}</option>`).join('')}</select></div>
      <p class="small muted">50 questions (or every question if the unit has fewer) · 60 minutes</p><button class="btn primary" id="x-unit-go">Start unit exam</button></div>
    ${hist.length ? `<div class="card"><h3>Recent exams</h3>${hist.map((h) => `<p class="small">${new Date(h.at).toLocaleDateString()} · ${esc(h.scope.slice(5))}: <b>${h.score}/${h.total}</b> (${pct(h.score / h.total)}%)</p>`).join('')}</div>` : ''}
    <p class="small muted">${esc(TESTS_NOTE)}</p>`;
  const start = (bp) => {
    exam = buildExam(bp);
    location.hash = '#/exam/run';
  };
  $$('[data-exam]').forEach((b) => (b.onclick = () => start(bps.find((x) => x.id === b.dataset.exam))));
  $('#x-unit-go').onclick = () => {
    const u = findUnit($('#x-unit').value);
    start({ id: `unit-${u.id}`, group: 'unit', title: `${u.title} unit exam`, units: [u.id], n: 50, mins: 60 });
  };
}

const fmtTime = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function viewExamRun() {
  if (!exam) { location.hash = '#/exams'; return; }
  if (exam.done) return viewExamResults();
  const q = exam.qs[exam.i], picked = exam.ans[exam.i];
  const letters = 'ABCDEFG';
  const answered = exam.ans.filter((s) => s.size).length;
  main.innerHTML = `
    <div class="exam-bar"><span><b>${esc(exam.bp.title)}</b></span><span id="x-timer" class="exam-timer" aria-live="off">${fmtTime(exam.endAt - Date.now())}</span></div>
    <p class="crumbs">Question ${exam.i + 1} of ${exam.qs.length} · ${answered} answered${exam.flags.size ? ` · ${exam.flags.size} flagged` : ''}</p>
    <div class="card">
      ${q.type === 'sata' ? '<p class="q-tag"><b>Select all that apply</b></p>' : ''}
      <p class="q-stem">${esc(q.stem)}</p>
      <ul class="choices">${q.order.map((ci, k) => `<li><button class="choice" data-ci="${ci}" aria-pressed="${picked.has(ci)}"><span class="key">${letters[k]}</span><span>${esc(q.choices[ci])}</span></button></li>`).join('')}</ul>
      <div class="row" style="margin-top:12px">
        <button class="btn" id="x-prev" ${exam.i ? '' : 'disabled'}>← Back</button>
        <button class="btn primary" id="x-next">${exam.i + 1 < exam.qs.length ? 'Next →' : 'Review and submit'}</button>
        <button class="btn small" id="x-flag" aria-pressed="${exam.flags.has(exam.i)}">${exam.flags.has(exam.i) ? '🚩 Flagged' : '🏳️ Flag'}</button>
      </div>
    </div>
    <details class="card"><summary>All questions</summary>
      <div class="exam-grid">${exam.qs.map((_, i) => `<button class="exam-cell ${exam.ans[i].size ? 'ans' : ''} ${exam.flags.has(i) ? 'flag' : ''} ${i === exam.i ? 'cur' : ''}" data-go="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</div>
      <button class="btn" id="x-submit">Submit exam</button></details>`;
  $$('.choice').forEach((b) => (b.onclick = () => {
    const ci = Number(b.dataset.ci);
    if (q.type === 'sata') picked.has(ci) ? picked.delete(ci) : picked.add(ci);
    else { picked.clear(); picked.add(ci); }
    viewExamRun();
  }));
  $('#x-prev').onclick = () => { exam.i--; viewExamRun(); window.scrollTo(0, 0); };
  $('#x-next').onclick = () => { if (exam.i + 1 < exam.qs.length) { exam.i++; viewExamRun(); window.scrollTo(0, 0); } else submitExam(); };
  $('#x-flag').onclick = () => { exam.flags.has(exam.i) ? exam.flags.delete(exam.i) : exam.flags.add(exam.i); viewExamRun(); };
  $$('[data-go]').forEach((b) => (b.onclick = () => { exam.i = Number(b.dataset.go); viewExamRun(); window.scrollTo(0, 0); }));
  $('#x-submit').onclick = submitExam;
  clearInterval(examTick);
  examTick = setInterval(() => {
    if (!exam || exam.done || location.hash !== '#/exam/run') { clearInterval(examTick); return; }
    const left = exam.endAt - Date.now();
    const t = $('#x-timer');
    if (t) { t.textContent = fmtTime(left); t.classList.toggle('low', left < 5 * 60000); }
    if (left <= 0) { clearInterval(examTick); finishExam(); toast('Time is up! Your exam was submitted.'); }
  }, 1000);
}

function submitExam() {
  const blank = exam.ans.filter((s) => !s.size).length;
  const msg = blank ? `${blank} question${blank > 1 ? 's are' : ' is'} unanswered. Submit anyway?` : exam.flags.size ? `You still have ${exam.flags.size} flagged. Submit anyway?` : 'Submit your exam?';
  const bar = document.createElement('div');
  bar.className = 'card confirm-card';
  bar.setAttribute('role', 'dialog');
  bar.innerHTML = `<p>${msg}</p><div class="row"><button class="btn primary" id="x-yes">Submit</button><button class="btn" id="x-no">Keep working</button></div>`;
  main.prepend(bar);
  window.scrollTo(0, 0);
  $('#x-yes').onclick = finishExam;
  $('#x-no').onclick = () => bar.remove();
}

function finishExam() {
  clearInterval(examTick);
  exam.done = true;
  exam.usedMs = Math.min(exam.bp.mins * 60000, exam.bp.mins * 60000 - (exam.endAt - Date.now()));
  exam.correct = exam.qs.map((q, i) => {
    const want = new Set(Array.isArray(q.answer) ? q.answer : [q.answer]);
    const got = exam.ans[i];
    const ok = got.size === want.size && [...got].every((c) => want.has(c));
    if (got.size) store.recordAnswer(q.key, ok);
    return ok;
  });
  exam.score = exam.correct.filter(Boolean).length;
  store.recordQuiz(`exam:${exam.bp.title}`, exam.score, exam.qs.length);
  if (location.hash === '#/exam/run') render(); else location.hash = '#/exam/run';
}

function viewExamResults() {
  const total = exam.qs.length, p = pct(exam.score / total);
  const secs = {};
  exam.qs.forEach((q, i) => { const s = (secs[q.section] ||= { right: 0, total: 0 }); s.total++; if (exam.correct[i]) s.right++; });
  const secName = (k) => findUnit(k)?.title || k;
  const grade = p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F';
  const missed = exam.qs.map((q, i) => ({ q, i })).filter(({ i }) => !exam.correct[i]);
  main.innerHTML = `
    <h1>${esc(exam.bp.title)}: ${exam.score} / ${total} (${p}%)</h1>
    <div class="card meg-row">${megImg(p >= 90 ? 'wave' : p >= 70 ? 'portrait' : 'face', 'meg-cheer', 'Megan')}<div>
      <p><b>${esc(pick(p >= 90 ? CHEERS.top : p >= 75 ? CHEERS.good : p >= 60 ? CHEERS.ok : CHEERS.low))}</b></p>
      <p>That would be about a <b>${grade}</b> on a 90/80/70/60 scale. Time used: ${fmtTime(exam.usedMs)}.</p></div></div>
    <div class="card"><h3>By section</h3>${Object.entries(secs).map(([k, s]) => `<p><b>${esc(secName(k))}</b>: ${s.right}/${s.total} (${pct(s.right / s.total)}%)<div class="meter"><i style="width:${pct(s.right / s.total)}%"></i></div></p>`).join('')}</div>
    <div class="row"><a class="btn primary" href="#/exams">Back to exams</a></div>
    ${missed.length ? `<h2>Review what you missed (${missed.length})</h2>${missed.map(({ q, i }) => `<div class="card"><p class="small muted">Question ${i + 1} · ${esc(secName(q.section))}${exam.ans[i].size ? '' : ' · left blank'}</p><p class="q-stem">${esc(q.stem)}</p>
      ${exam.ans[i].size ? `<p class="result-bad">Your answer: ${esc([...exam.ans[i]].map((c) => q.choices[c]).join('; '))}</p>` : ''}
      <p class="result-good">Answer: ${esc((Array.isArray(q.answer) ? q.answer : [q.answer]).map((c) => q.choices[c]).join('; '))}</p>
      <div class="explain">${esc(q.explain)}</div>${q.unit ? `<p><a href="#/lesson/${q.unit.id}/${q.lesson}">Go to lesson</a></p>` : ''}</div>`).join('')}` : ''}`;
}

// ---------- Search & glossary ----------
function viewSearch() {
  main.innerHTML = `
    <h1>🔎 Search</h1>
    <input type="search" id="q" placeholder="Search terms, topics, flashcards (e.g. norms)" autocomplete="off" aria-label="Search">
    <div id="results"></div>
    <h2>Glossaries</h2>
    <ul class="lesson-list">${readyUnits().map((u) => `<li><a href="#/glossary/${u.id}"><span>${esc(u.title)}: terms &amp; pronunciation</span><span>→</span></a></li>`).join('')}</ul>`;
  const q = $('#q');
  q.oninput = () => searchResults(q.value);
  q.focus();
}

function searchResults(text) {
  const t = text.trim().toLowerCase();
  const out = $('#results');
  if (t.length < 2) { out.innerHTML = ''; return; }
  const terms = allGlossary().filter((g) => g.term.toLowerCase().includes(t) || g.def.toLowerCase().includes(t)).slice(0, 15);
  const secs = [];
  for (const u of readyUnits()) for (const l of u.data.lessons) for (const s of l.sections) {
    const body = (s.title + ' ' + s.levels[2]).toLowerCase();
    if (body.includes(t)) secs.push({ u, l, s });
  }
  const cards = everyCard().filter((c) => (c.front + ' ' + c.back).toLowerCase().includes(t)).slice(0, 10);
  out.innerHTML = `
    ${terms.length ? `<h2>Terms</h2>${terms.map((g) => glossaryRow(g)).join('')}` : ''}
    ${secs.length ? `<h2>In lessons</h2><ul class="lesson-list">${secs.slice(0, 12).map(({ u, l, s }) => `<li><a href="#/lesson/${u.id}/${l.id}"><span><b>${esc(s.title)}</b><br><span class="small muted">${esc(l.title)}</span></span><span>→</span></a></li>`).join('')}</ul>` : ''}
    ${cards.length ? `<h2>Flashcards</h2>${cards.map((c) => `<div class="card"><b>${esc(c.front)}</b><br>${esc(c.back)}</div>`).join('')}` : ''}
    ${!terms.length && !secs.length && !cards.length ? '<p class="muted">No matches yet. More units are coming.</p>' : ''}`;
}

function glossaryRow(g) {
  return `<div class="card"><div class="row" style="justify-content:space-between"><div><b>${esc(g.term)}</b> <span class="muted">(${esc(g.say)})</span></div>${sayBtn(g.term)}</div>
    <div>${esc(g.def)}</div>${g.parts ? `<div class="small muted">Word parts: ${esc(g.parts)}</div>` : ''}
    <div class="small"><a href="#/lesson/${g.unit.id}/${g.lesson}">Go to lesson</a></div></div>`;
}

function viewGlossary(unitId) {
  const u = findUnit(unitId);
  if (!u?.data) return (main.innerHTML = '<p>Not found.</p>');
  const list = [...u.data.glossary].sort((a, b) => a.term.localeCompare(b.term)).map((g) => ({ ...g, unit: u }));
  main.innerHTML = `<p class="crumbs"><a href="#/unit/${u.id}">${esc(u.title)}</a> / Terms</p>
    <h1>Terms &amp; pronunciation</h1>
    <p class="small muted">CAPITAL letters mark the stressed syllable. Tap 🔊 to hear it.</p>
    ${list.map(glossaryRow).join('')}`;
}

// ---------- Levels ----------
function viewLevels() {
  main.innerHTML = `<h1>Depth levels</h1>
    <p>Every lesson is written four times, once for each level. Use the slider at the top, or the "Explain simpler" and "Go deeper" buttons on any section.</p>
    <ul class="levels-legend">${LEVELS.map((l) => `<li><b>${l.n}. ${l.name}</b>: ${l.desc}</li>`).join('')}</ul>
    <p class="muted small">Tip: when something doesn't click, drop down a level, read it, then come back up. For ${esc(COURSES[0].code)} tests, make sure you can handle the <b>College</b> level, which matches your textbook. <b>Expert</b> is optional extra depth and is not on your tests.</p>`;
}

// ---------- Settings / progress ----------
function viewSettings() {
  const s = store.getSettings();
  const voices = speech.voices();
  const units = readyUnits();
  main.innerHTML = `
    <h1>⚙️ Me</h1>
    ${whoCardHTML()}
    ${roadHTML()}
    <div class="card"><h3>My progress</h3>
      ${units.map((u) => `<p><b>${esc(u.title)}</b>: ${pct(unitMastery(u))}% mastered<div class="meter"><i style="width:${pct(unitMastery(u))}%"></i></div></p>`).join('')}
      <p class="small muted">Progress is saved on this device. Use Backup below to move it to another device.</p></div>
    ${weakAreasHTML()}
    <div class="card"><h3>About me</h3>
      <div class="field"><label for="s-name">My name (for greetings)</label><input type="text" id="s-name" maxlength="30" value="${esc(s.name || '')}" autocomplete="given-name"></div>
      <div class="field"><label><input type="checkbox" id="s-breaks" ${s.breaks !== false ? 'checked' : ''}> ☕ Study-break reminders every ${BREAK_MIN} minutes</label></div>
    </div>
    <div class="card"><h3>Reading</h3>
      <div class="field"><label for="s-theme">Theme</label><select id="s-theme">
        ${['auto', 'light', 'dark'].map((t) => `<option value="${t}" ${s.theme === t ? 'selected' : ''}>${t === 'auto' ? 'Match my device' : t[0].toUpperCase() + t.slice(1)}</option>`).join('')}</select></div>
      <div class="field"><label for="s-font">Text size</label><select id="s-font">
        ${[[0.9, 'Small'], [1, 'Normal'], [1.15, 'Large'], [1.3, 'Extra large']].map(([v, t]) => `<option value="${v}" ${s.fontScale === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
      <div class="field"><label><input type="checkbox" id="s-spicy" ${s.spicy ? 'checked' : ''}> 🌶️ Spicy mnemonics (crude humor, adults only)</label>
        <p class="small muted">Adds irreverent memory tricks in the style of med school lore. Off by default.</p></div>
      <div class="field"><label for="s-book">My textbook</label><select id="s-book">
        ${TEXTBOOKS.map((b) => `<option value="${b.id}" ${(s.textbook || DEFAULT_BOOK) === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select>
        <p class="small muted">Each unit shows the matching chapter in the book you pick. The free book is handy when the eLearn copy is not.</p></div>
    </div>
    <div class="card"><h3>Listening</h3>
      ${speech.supported ? `
      <div class="field"><label for="s-voice">Voice</label><select id="s-voice"><option value="">Device default</option>
        ${voices.map((v) => `<option ${s.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="s-rate">Speed: <span id="rate-val">${s.rate}x</span></label>
        <input type="range" id="s-rate" min="0.6" max="1.8" step="0.1" value="${s.rate}" style="width:100%"></div>
      <button class="btn" id="s-test">🔊 Test voice</button>` : '<p>Your browser does not support read-aloud. Try Chrome, Edge or Safari.</p>'}
    </div>
    <div class="card"><h3>Backup and devices</h3>
      <p class="small muted">Save a backup file, then open it on your phone, tablet or other computer to continue where you left off.</p>
      <div class="row"><button class="btn" id="s-export">⬇ Save backup</button>
      <label class="btn">⬆ Load backup<input type="file" id="s-import" accept="application/json,.json" hidden></label>
      <button class="btn" id="s-reset">Reset progress</button></div>
    </div>
    <div class="card small muted"><h3>About</h3>
      <p>${ABOUT}</p>
      <p>Install it: in Safari tap Share, then "Add to Home Screen". In Chrome or Edge use "Install app" in the menu.</p></div>`;
  $('#s-theme').onchange = (e) => { store.setSetting('theme', e.target.value); applySettings(); };
  $('#s-font').onchange = (e) => { store.setSetting('fontScale', Number(e.target.value)); applySettings(); };
  $('#s-name').onchange = (e) => {
    const n = e.target.value.trim();
    store.setSetting('name', n);
    if (n && signedIn) { try { profiles.renameUser(localStorage, signedIn.id, n); signedIn.name = profiles.cleanName(n); } catch (err) { toast(err.message); } }
  };
  $('#s-switch').onclick = () => { profiles.signOut(localStorage); showWho(); };
  $('#s-pin').onclick = () => {
    const f = $('#s-pin-form');
    f.hidden = !f.hidden;
    if (!f.hidden) $('#s-pin-new').focus();
  };
  $('#s-pin-form').onsubmit = (e) => {
    e.preventDefault();
    const pin = $('#s-pin-new').value.trim();
    try { profiles.setPin(localStorage, signedIn.id, pin); toast(pin ? 'PIN saved.' : 'PIN removed.'); render(); }
    catch (err) { toast(err.message); }
  };
  $('#s-breaks').onchange = (e) => store.setSetting('breaks', e.target.checked);
  $('#s-spicy').onchange = (e) => store.setSetting('spicy', e.target.checked);
  $('#s-book').onchange = (e) => store.setSetting('textbook', e.target.value);
  if (speech.supported) {
    $('#s-voice').onchange = (e) => { store.setSetting('voice', e.target.value); applySettings(); };
    $('#s-rate').oninput = (e) => { store.setSetting('rate', Number(e.target.value)); $('#rate-val').textContent = e.target.value + 'x'; applySettings(); };
    $('#s-test').onclick = () => speech.speak([{ id: 't', label: 'Test', text: 'The sociological imagination links personal troubles to public issues.' }]);
  }
  $('#s-export').onclick = () => {
    const blob = new Blob([store.exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `soc-tutor-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#s-import').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { store.importData(await f.text()); applySettings(); toast('Backup loaded.'); render(); }
    catch (err) { toast(err.message || 'Could not read that file.'); }
  };
  $('#s-reset').onclick = () => {
    const b = $('#s-reset');
    if (b.dataset.confirm) { store.resetAll(); toast('Progress reset.'); render(); }
    else { b.dataset.confirm = '1'; b.textContent = 'Tap again to confirm reset'; }
  };
}

// Voices load asynchronously in some browsers.
if (speech.supported && 'onvoiceschanged' in speechSynthesis) {
  speechSynthesis.onvoiceschanged = () => { if (location.hash === '#/settings') render(); };
}

// ---------- Who's studying ----------
// Several people can share one device. Each person's progress lives under their own key (see
// js/profiles.js). Whoever used the app before profiles existed keeps the original key and data.
let signedIn = null;

function whoCardHTML() {
  const p = profiles.loadProfiles(localStorage);
  const me = profiles.currentUser(p) || signedIn;
  return `<div class="card"><h3>Who's studying</h3>
    <p>Signed in as <b>${esc(me ? me.name : '')}</b>${p.users.length > 1 ? ` · ${p.users.length} people use this device` : ''}.</p>
    <div class="row"><button class="btn" id="s-switch">👥 Switch person</button>
      <button class="btn" id="s-pin">🔒 ${profiles.needsPin(me) ? 'Change or remove PIN' : 'Add a PIN'}</button></div>
    <form id="s-pin-form" hidden class="field"><label for="s-pin-new">New 4-digit PIN (leave blank to remove it)</label>
      <div class="row"><input id="s-pin-new" inputmode="numeric" pattern="[0-9]*" maxlength="4" type="password" autocomplete="off">
      <button class="btn primary" type="submit">Save PIN</button></div></form>
  </div>`;
}

function startAs(user) {
  const had = store.useKey(profiles.userKey(store.BASE_KEY, user));
  if (!had) store.setSetting('name', user.name);
  signedIn = user;
  document.body.classList.remove('who-mode');
  applySettings();
  render();
}

function showWho() {
  signedIn = null;
  speech.stop(true);
  player.hidden = true;
  document.body.classList.add('who-mode');
  renderWho(main, { storage: localStorage, title: `${APP_NAME}.`, onDone: (u) => { main.onclick = main.onsubmit = null; startAs(u); } });
}

// ---------- Boot ----------
{
  const p = profiles.ensureProfiles(localStorage, [store.BASE_KEY], store.getSettings().name);
  const me = profiles.currentUser(p);
  if (me) startAs(me); else showWho();
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => reg.update()).catch(() => {});
  // When a new version takes over, reload once so the update shows right away.
  if (navigator.serviceWorker.controller) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
  }
}
