// Validates every Comm Tutor unit: structure, four depth levels, question answers, ids, pool sizes,
// style rules, speech lab config, and that the service worker precaches every app file.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { EXTRAS } from '../content/extras.js';
import { COURSES, LEVELS, TESTS, TEXTBOOKS, COURSE_INFO, SPEECH_PRESETS, AUDIO_REVIEWS } from '../js/catalog.js';

let errors = 0;
const fail = (msg) => { errors++; console.error('✘ ' + msg); };
const EM_DASH = /\u2014/; // project style: no em dashes

function checkText(where, s) {
  if (typeof s !== 'string' || !s.trim()) fail(`${where}: empty text`);
  else if (EM_DASH.test(s)) fail(`${where}: contains an em dash`);
}

const MIN_EXAM_POOL = 25; // questions at High school or College level per unit, so quizzes do not repeat
let units = 0, sections = 0, cards = 0, questions = 0, terms = 0;
const unitIds = new Set();
for (const course of COURSES) {
  for (const unit of course.units) {
    unitIds.add(unit.id);
    for (const b of TEXTBOOKS) if (!unit.chapters?.[b.id]) fail(`${unit.id}: no chapter for textbook ${b.id}`);
    const d = unit.data;
    if (!d) { fail(`${unit.id}: no content`); continue; }
    units++;
    checkText(`${unit.id} intro`, d.intro);
    const lessonIds = new Set();
    const sectionIds = new Set();
    if (d.lessons.length < 2) fail(`${unit.id}: needs at least 2 lessons`);
    for (const l of d.lessons) {
      if (lessonIds.has(l.id)) fail(`${unit.id}: duplicate lesson id ${l.id}`);
      lessonIds.add(l.id);
      checkText(`${l.id} title`, l.title);
      checkText(`${l.id} summary`, l.summary);
      if (!l.objectives?.length) fail(`${l.id}: no objectives`);
      l.objectives?.forEach((o) => checkText(`${l.id} objective`, o));
      if (!l.sections?.length) fail(`${l.id}: no sections`);
      for (const s of l.sections) {
        sections++;
        if (sectionIds.has(s.id)) fail(`${unit.id}: duplicate section id ${s.id}`);
        sectionIds.add(s.id);
        checkText(`${l.id}/${s.id} title`, s.title);
        if (!Array.isArray(s.levels) || s.levels.length !== LEVELS.length) fail(`${l.id}/${s.id}: needs exactly ${LEVELS.length} levels`);
        s.levels?.forEach((t, i) => checkText(`${l.id}/${s.id} level ${i + 1}`, t));
        if (s.remember) checkText(`${s.id} remember`, s.remember);
        if (s.tryIt) checkText(`${s.id} tryIt`, s.tryIt);
      }
      if ((l.flashcards || []).length < 5) fail(`${l.id}: needs at least 5 flashcards`);
      for (const c of l.flashcards || []) {
        cards++;
        checkText(`${l.id} card front`, c.front);
        checkText(`${l.id} card back`, c.back);
      }
    }
    const qids = new Set();
    for (const q of d.questions || []) {
      questions++;
      const w = `${unit.id}/${q.id}`;
      if (qids.has(q.id)) fail(`${w}: duplicate question id`);
      qids.add(q.id);
      if (!lessonIds.has(q.lesson)) fail(`${w}: unknown lesson ${q.lesson}`);
      if (!(q.level >= 1 && q.level <= LEVELS.length)) fail(`${w}: bad level`);
      if (!['mc', 'sata'].includes(q.type)) fail(`${w}: type must be mc or sata`);
      if (!Array.isArray(q.tags)) fail(`${w}: tags must be an array`);
      checkText(`${w} stem`, q.stem);
      checkText(`${w} explain`, q.explain);
      if (!Array.isArray(q.choices) || q.choices.length < 3) { fail(`${w}: needs 3+ choices`); continue; }
      q.choices.forEach((c) => checkText(`${w} choice`, c));
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      if (q.type === 'mc' && Array.isArray(q.answer)) fail(`${w}: mc must have a single answer`);
      if (q.type === 'sata' && (!Array.isArray(q.answer) || q.answer.length < 2)) fail(`${w}: sata needs 2+ answers`);
      if (!ans.every((a) => Number.isInteger(a) && a >= 0 && a < q.choices.length)) fail(`${w}: answer index out of range`);
      if (new Set(ans).size !== ans.length) fail(`${w}: repeated answer index`);
      if (new Set(q.choices).size !== q.choices.length) fail(`${w}: duplicate choices`);
      if (q.choices.some((c) => /all of the above|none of the above|both a and b/i.test(c))) fail(`${w}: choices are shuffled, so avoid "all/none of the above"`);
    }
    for (const g of d.glossary || []) {
      terms++;
      if (!lessonIds.has(g.lesson)) fail(`glossary ${g.term}: unknown lesson ${g.lesson}`);
      checkText(`glossary ${g.term} term`, g.term);
      checkText(`glossary ${g.term} def`, g.def);
      if (g.say !== undefined) checkText(`glossary ${g.term} say`, g.say);
    }
    for (const [k, v] of Object.entries(d.spicy || {})) {
      if (!sectionIds.has(k)) fail(`spicy: unknown section ${k}`);
      checkText(`spicy ${k}`, v);
    }
    for (const l of d.lessons) {
      const levels = new Set(d.questions.filter((q) => q.lesson === l.id).map((q) => q.level));
      if (levels.size < 3) fail(`${l.id}: questions cover only levels ${[...levels].join(',')}`);
    }
    const examPool = d.questions.filter((q) => q.level >= 2 && q.level <= 3).length;
    if (examPool < MIN_EXAM_POOL) fail(`${unit.id}: only ${examPool} questions at levels 2 to 3 (need ${MIN_EXAM_POOL}+)`);
  }
}
for (const t of TESTS) for (const u of t.units) if (!unitIds.has(u)) fail(`${t.name}: unknown unit ${u}`);
const tested = new Set(TESTS.flatMap((t) => t.units));
for (const u of unitIds) if (!tested.has(u)) fail(`unit ${u} is not in any test`);
for (const [k, v] of Object.entries(COURSE_INFO)) checkText(`COURSE_INFO.${k}`, v);
// The hub's progress bar uses lessonCount from js/courses.js; keep it in step with the content.
{
  const { COURSES: HUB } = await import('../../../js/courses.js');
  const entry = HUB.find((c) => c.storageKey === 'comm-tutor-v1');
  const lessons = COURSES.flatMap((c) => c.units).reduce((n, u) => n + (u.data?.lessons.length || 0), 0);
  if (!entry) fail('hub js/courses.js has no entry with storageKey comm-tutor-v1');
  else if (entry.lessonCount !== lessons) fail(`hub lessonCount for comm is ${entry.lessonCount}, content has ${lessons} lessons`);
}
for (const p of SPEECH_PRESETS) if (!(p.min >= 0 && p.max > p.min)) fail(`speech preset ${p.id}: bad min/max`);

// Outline builder output
const { outlineText } = await import('../js/speechlab.js').catch(() => ({}));
if (outlineText) {
  const t = outlineText({ topic: 'Sleep', thesis: 'T', attention: 'A', mp1: 'One', mp1sub: 'a\nb', t1: 'next', mp2: 'Two', close: 'Bye', sources: 'S1' });
  if (!/I\. One/.test(t) || !/B\. b/.test(t) || !/Transition: next/.test(t) || !/REFERENCES/.test(t)) fail('outlineText: unexpected output');
}

console.log(`Checked ${units} unit(s), ${sections} sections x ${LEVELS.length} levels, ${cards} flashcards, ${questions} questions, ${terms} glossary terms.`);

// Every app file must be precached by the service worker so the app works offline.
const here = (p) => new URL(p, import.meta.url);
const sw = readFileSync(here('../sw.js'), 'utf8');
const walk = (dir) => readdirSync(here(dir)).flatMap((f) => {
  const rel = `${dir}${f}`;
  return statSync(here(rel)).isDirectory() ? walk(rel + '/') : [rel];
});
const missing = [...walk('../js/'), ...walk('../content/'), ...walk('../img/')].map((p) => p.replace('../', '')).filter((p) => !sw.includes(`'${p}'`));
if (missing.length) fail('Not in sw.js ASSETS: ' + missing.join(', '));
for (const m of sw.matchAll(/'((?:\.\.\/)*[\w./-]+\.(?:js|css|webp|png|html|webmanifest))'/g)) if (!existsSync(here(`../${m[1]}`))) fail(`sw.js lists a missing file: ${m[1]}`);
// The shared profile code is imported from the hub, not copied.
const app = readFileSync(here('../js/app.js'), 'utf8');
if (!app.includes("'../../../js/profiles.js'") || !existsSync(here('../../../js/profiles.js'))) fail('app.js must import the hub\'s js/profiles.js');
if (/\u2014/.test(app + readFileSync(here('../js/speechlab.js'), 'utf8'))) fail('em dash in app code');
// Every section has a real-life example and a test trap, and every EXTRAS key names a real section.
{
  const keys = new Set();
  for (const u of COURSES.flatMap((c) => c.units)) for (const l of u.data?.lessons || []) for (const sec of l.sections) {
    const k = `${u.id}/${sec.id}`; keys.add(k);
    const x = EXTRAS[k];
    if (!x || !x.example || !x.trap) fail(`missing example or trap for ${k}`);
    else if (/\u2014/.test(x.example + x.trap)) fail(`em dash in extras ${k}`);
  }
  for (const k of Object.keys(EXTRAS)) if (!keys.has(k)) fail(`extras key ${k} matches no section`);
}
// Audio reviews: every listed MP3 and script must exist, and scripts follow the no em dash rule.
for (const a of AUDIO_REVIEWS) {
  if (!existsSync(here(`../${a.file}`))) fail(`audio review missing: ${a.file}`);
  if (!existsSync(here(`../${a.script}`))) fail(`audio script missing: ${a.script}`);
  else if (/\u2014/.test(readFileSync(here(`../${a.script}`), 'utf8'))) fail(`em dash in ${a.script}`);
}

if (errors) { console.error(`${errors} problem(s) found.`); process.exit(1); }
console.log('✔ Content OK');
console.log('✔ Service worker precaches all app files');
