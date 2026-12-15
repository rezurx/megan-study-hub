// Speech lab: tools for the speaking side of COMM 2025.
//   #/speech          overview
//   #/speech/timer    practice timer with green / yellow / red time cards
//   #/speech/outline  full-sentence outline builder (saved on this device, copy or download)
//   #/speech/rubric   self-check rubric to score a practice run
// Plain functions that render into the main element. Saved data goes through store.js, so each
// person on a shared device has their own outline and timer history.
import * as store from './store.js';
import { SPEECH_PRESETS } from './catalog.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mmss = (secs) => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`;

export const isSpeechRoute = (h) => h.startsWith('#/speech/timer') || h.startsWith('#/speech/outline') || h.startsWith('#/speech/rubric');

// ---------- Overview ----------
export function viewSpeechLab(main) {
  const runs = store.speechHistory().slice(-5).reverse();
  main.innerHTML = `
    <p class="crumbs"><a href="#/quiz">Quiz</a> / Speech lab</p>
    <h1>🎤 Speech lab</h1>
    <div class="card meg-row"><img class="meg meg-coffee-sm" src="img/megan/presenter.webp" alt="Megan presenting with a microphone" loading="lazy">
      <div><p><b>Speeches are won in practice.</b> Build your outline, rehearse out loud with the timer at least three times, then score yourself with the rubric. Practice standing up, the way you will give it.</p></div></div>
    <div class="grid practice-grid">
      <a class="card practice-card" href="#/speech/outline"><span class="pc-icon">📝</span><h3>Outline builder</h3><p class="small muted">Fill in the blanks and get a full-sentence outline in the standard format.</p></a>
      <a class="card practice-card" href="#/speech/timer"><span class="pc-icon">⏱️</span><h3>Practice timer</h3><p class="small muted">Green, yellow and red time cards, like a classroom timekeeper.</p></a>
      <a class="card practice-card" href="#/speech/rubric"><span class="pc-icon">✅</span><h3>Self-check rubric</h3><p class="small muted">Score a practice run on content, organization and delivery.</p></a>
    </div>
    ${runs.length ? `<div class="card"><h3>Recent practice runs</h3><ul>${runs.map((r) => `<li>${new Date(r.at).toLocaleDateString()}: ${esc(r.type)}, ${mmss(r.secs)} ${r.target ? `<span class="small muted">(target ${esc(r.target)})</span>` : ''}</li>`).join('')}</ul></div>` : ''}
    <p class="small muted">Lesson help: <a href="#/unit/research">Researching and organizing speeches</a> · <a href="#/unit/delivery">Audience analysis and delivery</a> · <a href="#/unit/speechtypes">Speech types</a></p>`;
}

// ---------- Timer ----------
const timer = { preset: SPEECH_PRESETS[1].id, min: SPEECH_PRESETS[1].min, max: SPEECH_PRESETS[1].max, startedAt: 0, elapsed: 0, running: false, tick: null };
const elapsedSecs = () => (timer.running ? timer.elapsed + (Date.now() - timer.startedAt) / 1000 : timer.elapsed);
function cardFor(secs) {
  if (secs >= timer.max * 60) return 'red';
  if (secs >= (timer.max - 1) * 60) return 'yellow';
  if (secs >= timer.min * 60) return 'green';
  return '';
}

export function viewTimer(main) {
  const opts = [...SPEECH_PRESETS, { id: 'custom', name: 'Custom time' }];
  main.innerHTML = `
    <p class="crumbs"><a href="#/speech">Speech lab</a> / Timer</p>
    <h1>⏱️ Practice timer</h1>
    <div class="card">
      <div class="field"><label for="t-preset">Speech</label><select id="t-preset">${opts.map((p) => `<option value="${p.id}" ${timer.preset === p.id ? 'selected' : ''}>${esc(p.name)}${p.min ? ` (${p.min} to ${p.max} min)` : ''}</option>`).join('')}</select></div>
      <div class="row" ${timer.preset === 'custom' ? '' : 'hidden'} id="t-custom">
        <div class="field"><label for="t-min">Minimum (min)</label><input id="t-min" type="number" min="0" max="60" step="0.5" value="${timer.min}"></div>
        <div class="field"><label for="t-max">Maximum (min)</label><input id="t-max" type="number" min="1" max="60" step="0.5" value="${timer.max}"></div>
      </div>
      <div id="t-face" class="timer-face" aria-live="off">0:00</div>
      <div class="timer-cards" aria-hidden="true"><span class="g"></span><span class="y"></span><span class="r"></span></div>
      <p class="small muted" id="t-hint" style="text-align:center"></p>
      <div class="row" style="justify-content:center">
        <button class="btn primary" id="t-go"></button>
        <button class="btn" id="t-reset">Reset</button>
        <button class="btn" id="t-save">Save this run</button>
      </div>
    </div>
    <div class="card small"><h3>How the cards work</h3>
      <p><b>Green</b>: you reached the minimum time. <b>Yellow</b>: one minute left. <b>Red</b>: time is up, wrap up with one sentence. Many instructors take points off for going under or over, so aim for the middle of the range. Your assignment sheet has the real limits.</p></div>`;
  const paint = () => {
    const secs = elapsedSecs();
    const face = $('#t-face');
    if (!face) return;
    face.textContent = mmss(secs);
    const c = cardFor(secs);
    face.className = `timer-face ${c}`;
    document.querySelectorAll('.timer-cards span').forEach((s) => s.classList.toggle('on', s.classList.contains(c[0])));
    $('#t-go').textContent = timer.running ? 'Pause' : secs ? 'Resume' : 'Start';
    $('#t-hint').textContent = c === 'red' ? 'Time! Finish your sentence and close.' : c === 'yellow' ? 'One minute left: move to your conclusion.' : c === 'green' ? 'Minimum reached. You are in the zone.' : `Target: ${timer.min} to ${timer.max} minutes.`;
  };
  const setPreset = (id) => {
    timer.preset = id;
    const p = SPEECH_PRESETS.find((x) => x.id === id);
    if (p) { timer.min = p.min; timer.max = p.max; }
    viewTimer(main);
  };
  $('#t-preset').onchange = (e) => setPreset(e.target.value);
  const custom = () => {
    const mn = Number($('#t-min').value), mx = Number($('#t-max').value);
    if (mx > 0 && mn >= 0 && mn < mx) { timer.min = mn; timer.max = mx; }
    paint();
  };
  $('#t-min').onchange = custom;
  $('#t-max').onchange = custom;
  $('#t-go').onclick = () => {
    if (timer.running) { timer.elapsed = elapsedSecs(); timer.running = false; }
    else { timer.startedAt = Date.now(); timer.running = true; }
    paint();
  };
  $('#t-reset').onclick = () => { timer.running = false; timer.elapsed = 0; paint(); };
  $('#t-save').onclick = () => {
    const secs = Math.round(elapsedSecs());
    if (secs < 5) return;
    const p = SPEECH_PRESETS.find((x) => x.id === timer.preset);
    store.recordSpeech(p ? p.name : 'Custom', secs, `${timer.min} to ${timer.max} min`);
    timer.running = false; timer.elapsed = 0;
    location.hash = '#/speech';
  };
  clearInterval(timer.tick);
  timer.tick = setInterval(() => { if (location.hash !== '#/speech/timer') { clearInterval(timer.tick); return; } paint(); }, 250);
  paint();
}

// ---------- Outline builder ----------
const OUTLINE_FIELDS = [
  ['topic', 'Topic', 'What is the speech about, in a few words?'],
  ['purpose', 'General purpose', 'To inform, to persuade, or to entertain or celebrate.'],
  ['specific', 'Specific purpose', 'To [inform / persuade] my audience [what, exactly]. Example: To inform my audience about three ways to sleep better before exams.'],
  ['thesis', 'Thesis (central idea)', 'One sentence that sums up the whole speech and previews the main points.'],
  ['attention', 'Intro: attention getter', 'A question, story, startling fact or quotation.'],
  ['relevance', 'Intro: why it matters to this audience', 'Connect the topic to their lives.'],
  ['credibility', 'Intro: why you can speak on it', 'Your experience or research.'],
  ['preview', 'Intro: preview of main points', 'Today I will cover first..., second..., and finally....'],
  ['mp1', 'Main point I', 'A full sentence.'],
  ['mp1sub', 'Support for point I', 'One item per line: facts, examples, statistics, testimony. Add the source in parentheses.'],
  ['t1', 'Transition to point II', 'Now that we have looked at..., let us turn to....'],
  ['mp2', 'Main point II', 'A full sentence.'],
  ['mp2sub', 'Support for point II', 'One item per line.'],
  ['t2', 'Transition to point III', ''],
  ['mp3', 'Main point III (optional)', 'A full sentence.'],
  ['mp3sub', 'Support for point III', 'One item per line.'],
  ['signal', 'Conclusion: signal the end', 'In conclusion... or To wrap up....'],
  ['review', 'Conclusion: review the main points', 'Restate the thesis and the main points.'],
  ['close', 'Conclusion: memorable closing', 'Tie back to the attention getter, or end with a call to action.'],
  ['sources', 'References', 'One source per line, in the citation style your instructor asks for.'],
];
const ROMAN = ['I', 'II', 'III', 'IV'];
const lines = (t) => String(t || '').split('\n').map((x) => x.trim()).filter(Boolean);

export function outlineText(o) {
  const out = [];
  const add = (s = '') => out.push(s);
  if (o.topic) add(`Topic: ${o.topic}`);
  if (o.purpose) add(`General purpose: ${o.purpose}`);
  if (o.specific) add(`Specific purpose: ${o.specific}`);
  if (o.thesis) add(`Thesis: ${o.thesis}`);
  add(); add('INTRODUCTION');
  [['attention', 'Attention getter'], ['relevance', 'Relevance'], ['credibility', 'Credibility'], ['preview', 'Preview']]
    .filter(([k]) => o[k]).forEach(([k, label], i) => add(`  ${ROMAN[i]}. ${label}: ${o[k]}`));
  add(); add('BODY');
  const mains = ['mp1', 'mp2', 'mp3'].filter((k) => o[k]);
  mains.forEach((k, i) => {
    add(`  ${ROMAN[i]}. ${o[k]}`);
    lines(o[`${k}sub`]).forEach((s, j) => add(`      ${String.fromCharCode(65 + j)}. ${s}`));
    const t = o[`t${Number(k[2])}`];
    if (t && i < mains.length - 1) add(`  (Transition: ${t})`);
  });
  add(); add('CONCLUSION');
  [['signal', 'Signal'], ['review', 'Review'], ['close', 'Closing']].filter(([k]) => o[k]).forEach(([k, label], i) => add(`  ${ROMAN[i]}. ${label}: ${o[k]}`));
  const refs = lines(o.sources);
  if (refs.length) { add(); add('REFERENCES'); refs.forEach((r) => add(`  ${r}`)); }
  return out.join('\n');
}

export function viewOutline(main) {
  const o = store.getSettings().outline || {};
  main.innerHTML = `
    <p class="crumbs"><a href="#/speech">Speech lab</a> / Outline builder</p>
    <h1>📝 Outline builder</h1>
    <p class="small muted">Saved on this device as you type. Your instructor's template wins if it differs; this follows the common intro, body, conclusion format with full sentences.</p>
    <form class="card" id="o-form">
      ${OUTLINE_FIELDS.map(([k, label, hint]) => `<div class="field outline-field"><label for="o-${k}">${esc(label)}</label>
        ${hint ? `<p class="small muted" style="margin:.1rem 0 .3rem">${esc(hint)}</p>` : ''}
        <textarea id="o-${k}" data-k="${k}" rows="${/sub|sources/.test(k) ? 3 : 2}">${esc(o[k] || '')}</textarea></div>`).join('')}
    </form>
    <div class="card"><h3>Preview</h3><div class="outline-preview" id="o-out"></div>
      <div class="row" style="margin-top:10px"><button class="btn primary" id="o-copy">Copy outline</button><button class="btn" id="o-dl">Download .txt</button><button class="btn" id="o-clear">Start over</button></div></div>`;
  const read = () => Object.fromEntries([...document.querySelectorAll('#o-form textarea')].map((t) => [t.dataset.k, t.value]));
  const show = () => { $('#o-out').textContent = outlineText(read()); };
  $('#o-form').oninput = () => { store.setSetting('outline', read()); show(); };
  $('#o-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(outlineText(read())); $('#o-copy').textContent = 'Copied!'; } catch { $('#o-copy').textContent = 'Copy failed: use Download'; }
  };
  $('#o-dl').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([outlineText(read())], { type: 'text/plain' }));
    a.download = `speech-outline-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#o-clear').onclick = (e) => {
    if (!e.target.dataset.confirm) { e.target.dataset.confirm = '1'; e.target.textContent = 'Tap again to clear'; return; }
    store.setSetting('outline', {});
    viewOutline(main);
  };
  show();
}

// ---------- Self-check rubric ----------
export const RUBRIC = [
  ['Content', [
    'Topic fits the assignment and the audience',
    'Clear thesis that previews the main points',
    'Main points are supported with evidence (facts, examples, statistics, testimony)',
    'Sources are credible and cited out loud',
  ]],
  ['Organization', [
    'Introduction grabs attention, shows relevance and credibility, and previews',
    'Main points are distinct and follow a clear pattern',
    'Transitions connect every main point',
    'Conclusion signals the end, reviews, and closes memorably',
  ]],
  ['Delivery', [
    'Eye contact with the whole room (mostly not reading)',
    'Voice: loud enough, varied, few filler words',
    'Posture, gestures and movement look natural and purposeful',
    'Visual aids (if used) are clear and do not compete with you',
    'Within the time limit',
  ]],
];
const SCALE = [[4, 'Excellent'], [3, 'Good'], [2, 'Needs work'], [1, 'Missing']];

export function viewRubric(main) {
  main.innerHTML = `
    <p class="crumbs"><a href="#/speech">Speech lab</a> / Rubric</p>
    <h1>✅ Self-check rubric</h1>
    <p class="small muted">Record a practice run on your phone, watch it back, then score it honestly. Or hand this to a friend. Your instructor's rubric is the one that counts; this covers what most speech rubrics look for.</p>
    <form id="r-form">${RUBRIC.map(([group, items], gi) => `<div class="card"><h3>${group}</h3><table class="rubric">${items.map((it, ii) => `<tr><td>${esc(it)}</td><td><select data-g="${gi}" aria-label="${esc(it)}"><option value="">Score</option>${SCALE.map(([v, t]) => `<option value="${v}">${v}: ${t}</option>`).join('')}</select></td></tr>`).join('')}</table></div>`).join('')}</form>
    <div class="card" id="r-total"></div>`;
  const total = () => {
    const sel = [...document.querySelectorAll('#r-form select')];
    const done = sel.filter((s) => s.value);
    const pts = done.reduce((t, s) => t + Number(s.value), 0);
    const max = sel.length * 4;
    const low = sel.filter((s) => s.value && Number(s.value) <= 2).map((s) => s.getAttribute('aria-label'));
    $('#r-total').innerHTML = done.length < sel.length
      ? `<p>${done.length} of ${sel.length} scored.</p>`
      : `<h3>Score: ${pts} / ${max} (${Math.round((pts / max) * 100)}%)</h3>${low.length ? `<p><b>Work on next:</b></p><ul>${low.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : '<p>Strong across the board. Practice once more and you are ready.</p>'}`;
  };
  $('#r-form').onchange = total;
  total();
}
