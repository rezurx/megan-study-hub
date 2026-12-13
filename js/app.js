// Study Hub: one home page for all of Megan's course tutors.
// Reads each course app's saved progress straight from localStorage. That works because the hub
// and the course apps are served from the same site (rezurx.github.io), which shares one storage.

import { COURSES, SITE } from './courses.js';
import { summarize, nextExam, whenText, agoText, studyToday } from './summary.js';
import { demoStorage } from './demo.js';
import * as profiles from './profiles.js';
import { renderWho } from './who.js';

const HUB_KEY = 'study-hub-v1';
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ?demo shows made-up progress, for trying the page on a computer without real data.
const demo = new URLSearchParams(location.search).has('demo');
const storage = demo ? demoStorage() : window.localStorage;

function readRaw(key) {
  try { return storage.getItem(key); } catch { return null; }
}

// Who's studying. Several people can share a device; each has their own progress in every app
// (see js/profiles.js). Demo mode skips this and shows the made-up data as one person.
let me = null;
const keyFor = (base) => (demo ? base : profiles.userKey(base, me));

function loadHub() {
  try { return { exams: {}, ...(JSON.parse(readRaw(keyFor(HUB_KEY))) || {}) }; } catch { return { exams: {} }; }
}
let hub = { exams: {} };
function saveHub() {
  try { storage.setItem(keyFor(HUB_KEY), JSON.stringify(hub)); } catch { /* storage blocked */ }
}

const examsFor = (course) => hub.exams[course.id] || course.exams || [];
const courseById = (id) => COURSES.find((c) => c.id === id);
const linkTo = (course, href) => course.url + (href || '');

function rows(now) {
  return COURSES.map((course) => {
    const summary = course.status === 'live' ? summarize(course, readRaw(keyFor(course.storageKey)), now) : null;
    return { course, summary, exam: nextExam(examsFor(course), now) };
  });
}

function greeting(now) {
  const h = new Date(now).getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

function render() {
  if (!me && !demo) return;
  document.title = SITE.title;
  const now = Date.now();
  const data = rows(now);
  const name = (me && me.name) || data.map((r) => r.summary && r.summary.name).find(Boolean) || SITE.student;
  const others = demo ? 0 : profiles.loadProfiles(storage).users.length - 1;
  const today = studyToday(data, now);
  const totalDue = data.reduce((a, r) => a + (r.summary ? r.summary.cardsDue : 0), 0);

  $('#main').innerHTML = `
    ${demo ? '<p class="demo-note">Demo mode: this is made-up progress. <a href="./">Show real progress</a></p>' : ''}
    <section class="hello">
      <img class="hello-img" src="img/megan/wave.webp" alt="" width="96" height="96">
      <div>
        <h1>${greeting(now)}, ${esc(name)}!</h1>
        ${demo ? '' : `<p class="small"><button class="link-btn" id="switch-person">${others > 0 ? 'Not you? Switch person' : '+ Add another person'}</button></p>`}
        <p class="muted">${esc(SITE.school)} · ${new Date(now).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}${totalDue ? ` · ${totalDue} card${totalDue === 1 ? '' : 's'} due across your classes` : ''}</p>
      </div>
    </section>

    <section class="panel today" aria-labelledby="today-h">
      <h2 id="today-h">Study today</h2>
      ${today.length ? `<ol class="today-list">
        ${today.slice(0, 6).map((it) => {
          const c = courseById(it.courseId);
          return `<li><a href="${esc(linkTo(c, it.href))}" style="--c:${c.color}">
            <span class="today-emoji" aria-hidden="true">${c.emoji}</span>
            <span><b>${esc(c.name)}</b><br><span class="muted">${esc(it.text)}</span></span>
            <span class="go" aria-hidden="true">›</span></a></li>`;
        }).join('')}
      </ol>` : `<div class="all-done"><img src="img/megan/coffee.webp" alt="" width="72" height="72"><p>You're all caught up. Nothing is due right now. Nice work!</p></div>`}
    </section>

    <h2 class="section-h">Your classes</h2>
    <section class="grid">
      ${data.map(courseCard).join('')}
    </section>

    <p class="footnote muted">Progress is saved on this device by each class app, separately for each person. To move it to a new phone or laptop,
    use Backup under <b>Me</b> in each app. If you added a class app to your home screen on an iPhone, its progress
    may not show here; open the class from this page instead.</p>
  `;

  $('#switch-person')?.addEventListener('click', () => { profiles.signOut(storage); showWho(); });
  for (const b of document.querySelectorAll('[data-edit-exams]')) b.addEventListener('click', () => openExamEditor(b.dataset.editExams));
}

function courseCard({ course, summary, exam }) {
  const codes = (course.codes || []).join(' / ');
  if (course.status !== 'live') {
    return `<article class="course planned" style="--c:${course.color}">
      <header><span class="emoji" aria-hidden="true">${course.emoji}</span><div><h3>${esc(course.name)}</h3><p class="muted">${esc(codes)}</p></div></header>
      <p class="soon">Coming soon</p>
    </article>`;
  }
  const s = summary;
  const when = s.lastActive ? `last studied ${agoText(s.lastActive)}` : 'not started yet';
  const pct = course.lessonCount ? Math.min(100, Math.round((100 * s.lessonsDone) / course.lessonCount)) : null;
  return `<article class="course" style="--c:${course.color}">
    <a class="course-main" href="${esc(course.url)}">
      <header><span class="emoji" aria-hidden="true">${course.emoji}</span><div><h3>${esc(course.name)}</h3><p class="muted">${esc(codes)}</p></div></header>
      ${pct !== null ? `<div class="bar" role="img" aria-label="${s.lessonsDone} of ${course.lessonCount} lessons done"><span style="width:${pct}%"></span></div>
      <p class="muted small">${s.lessonsDone} of ${course.lessonCount} lessons done · ${when}</p>`
        : `<p class="muted small">${s.lessonsDone} lessons done · ${when}</p>`}
      <dl class="stats">
        <div><dt>Due now</dt><dd>${s.cardsDue}</dd></div>
        <div><dt>Cards learned</dt><dd>${s.cardsStudied}</dd></div>
        <div><dt>Last quiz</dt><dd>${s.lastQuiz === null ? '-' : `${s.lastQuiz}%`}</dd></div>
      </dl>
    </a>
    <div class="exam-row">
      <span>${exam ? `📅 <b>${esc(exam.name || 'Exam')}</b> ${whenText(exam.days)}` : '<span class="muted">No exam dates yet</span>'}</span>
      <button class="link-btn" data-edit-exams="${course.id}">${exam ? 'Edit dates' : 'Add dates'}</button>
    </div>
    <nav class="quick">
      <a href="${esc(linkTo(course, course.links.review))}">Review${s.cardsDue ? ` (${s.cardsDue})` : ''}</a>
      <a href="${esc(linkTo(course, course.links.quiz))}">Quiz</a>
      <a href="${esc(linkTo(course, course.links.exams))}">Mock exams</a>
    </nav>
  </article>`;
}

// ---- Exam date editor ----
function openExamEditor(id) {
  const course = courseById(id);
  const dlg = $('#exam-dialog');
  const list = examsFor(course).map((e) => ({ ...e }));
  const draw = () => {
    $('#exam-title').textContent = `${course.name} exam dates`;
    $('#exam-rows').innerHTML = list.map((e, i) => `
      <div class="exam-edit">
        <input aria-label="Exam name" data-i="${i}" data-f="name" value="${esc(e.name || '')}" placeholder="Test ${i + 1}">
        <input aria-label="Exam date" type="date" data-i="${i}" data-f="date" value="${esc(e.date || '')}">
        <button type="button" class="link-btn" data-del="${i}" aria-label="Remove">✕</button>
      </div>`).join('') || '<p class="muted">No dates yet. Add one from your syllabus.</p>';
  };
  draw();
  $('#exam-rows').oninput = (ev) => { const t = ev.target; if (t.dataset.i) list[+t.dataset.i][t.dataset.f] = t.value; };
  $('#exam-rows').onclick = (ev) => { const d = ev.target.dataset.del; if (d !== undefined) { list.splice(+d, 1); draw(); } };
  $('#exam-add').onclick = () => { list.push({ name: `Test ${list.length + 1}`, date: '' }); draw(); };
  $('#exam-save').onclick = () => {
    hub.exams[id] = list.filter((e) => e.date).map((e) => ({ name: e.name.trim() || 'Exam', date: e.date }));
    saveHub();
    dlg.close();
    render();
  };
  dlg.showModal();
}

function showWho() {
  me = null;
  const main = $('#main');
  renderWho(main, {
    storage,
    title: `${SITE.title}.`,
    onDone: (u) => { main.onclick = main.onsubmit = null; me = u; hub = loadHub(); render(); },
  });
}

// Someone may have switched person in a class app or another tab.
function syncPerson() {
  if (demo) return;
  const cur = profiles.currentUser(profiles.loadProfiles(storage));
  if (!cur) { if (me) showWho(); return; }
  if (!me || me.id !== cur.id || me.name !== cur.name) { me = cur; }
  hub = loadHub();
  render();
}

if (demo) { hub = loadHub(); render(); }
else {
  const p = profiles.ensureProfiles(storage, [HUB_KEY, ...COURSES.filter((c) => c.storageKey).map((c) => c.storageKey)], SITE.student);
  me = profiles.currentUser(p);
  if (me) { hub = loadHub(); render(); } else showWho();
}
// Refresh when she comes back to this tab after studying in a course app.
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncPerson(); });
window.addEventListener('storage', syncPerson);

if ('serviceWorker' in navigator && !demo && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
