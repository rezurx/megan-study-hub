// Validates every content unit: structure, four depth levels, question answers, ids, and style rules.
// Run from anywhere: node courses/soc/test/validate.js
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { COURSES, LEVELS, TESTS } from '../js/catalog.js';

let errors = 0;
const fail = (msg) => { errors++; console.error('✘ ' + msg); };
const EM_DASH = /\u2014/; // project style: no em dashes
const MIN_EXAM_QS = 25;   // per unit, at levels 2 and 3 (what mock tests draw from)
const MIN_APPLY = 6;      // per unit, scenario questions for the "Apply it" quiz

function checkText(where, s) {
  if (typeof s !== 'string' || !s.trim()) fail(`${where}: empty text`);
  else if (EM_DASH.test(s)) fail(`${where}: contains an em dash`);
}

let units = 0, sections = 0, cards = 0, questions = 0, terms = 0, apply = 0, whoCount = 0;
const unitIds = new Set();
for (const course of COURSES) {
  for (const unit of course.units) {
    unitIds.add(unit.id);
    const d = unit.data;
    if (!d) continue;
    units++;
    if (d.id !== unit.id) fail(`${unit.id}: content file id is ${d.id}`);
    checkText(`${unit.id} intro`, d.intro);
    const lessonIds = new Set();
    const sectionIds = new Set();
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
        else s.levels.forEach((t, i) => checkText(`${l.id}/${s.id} level ${i + 1}`, t));
        if (s.remember) checkText(`${s.id} remember`, s.remember);
      }
      if ((l.flashcards || []).length < 4) fail(`${l.id}: needs at least 4 flashcards`);
      for (const c of l.flashcards || []) {
        cards++;
        checkText(`${l.id} card front`, c.front);
        checkText(`${l.id} card back`, c.back);
      }
    }
    const qids = new Set();
    let examQs = 0, unitApply = 0;
    for (const q of d.questions || []) {
      questions++;
      const w = `${unit.id}/${q.id}`;
      if (qids.has(q.id)) fail(`${w}: duplicate question id`);
      qids.add(q.id);
      if (!lessonIds.has(q.lesson)) fail(`${w}: unknown lesson ${q.lesson}`);
      if (!(q.level >= 1 && q.level <= LEVELS.length)) fail(`${w}: bad level`);
      if (!['mc', 'sata'].includes(q.type)) fail(`${w}: type must be mc or sata`);
      if (!Array.isArray(q.tags)) fail(`${w}: tags must be a list`);
      if (q.tags?.includes('apply')) { apply++; unitApply++; }
      if (q.level >= 2 && q.level <= 3) examQs++;
      checkText(`${w} stem`, q.stem);
      checkText(`${w} explain`, q.explain);
      if (!Array.isArray(q.choices) || q.choices.length < 2) { fail(`${w}: needs 2+ choices`); continue; }
      q.choices.forEach((c) => checkText(`${w} choice`, c));
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      if (q.type === 'mc' && Array.isArray(q.answer)) fail(`${w}: mc must have a single answer`);
      if (q.type === 'sata' && (!Array.isArray(q.answer) || q.answer.length < 2)) fail(`${w}: sata needs 2+ answers`);
      if (!ans.every((a) => Number.isInteger(a) && a >= 0 && a < q.choices.length)) fail(`${w}: answer index out of range`);
      if (new Set(ans).size !== ans.length) fail(`${w}: repeated answer index`);
      if (new Set(q.choices).size !== q.choices.length) fail(`${w}: duplicate choices`);
      // Choices are shuffled when shown, so "all of the above" style answers make no sense.
      if (q.choices.some((c) => /\b(all|none|both) of the above\b/i.test(c))) fail(`${w}: "of the above" choices break when shuffled`);
    }
    if (examQs < MIN_EXAM_QS) fail(`${unit.id}: only ${examQs} questions at levels 2-3 (need ${MIN_EXAM_QS}+ so mock tests do not repeat)`);
    if (unitApply < MIN_APPLY) fail(`${unit.id}: only ${unitApply} "apply" scenario questions (need ${MIN_APPLY}+)`);
    for (const g of d.glossary || []) {
      terms++;
      if (!lessonIds.has(g.lesson)) fail(`glossary ${g.term}: unknown lesson ${g.lesson}`);
      checkText(`glossary ${g.term} term`, g.term);
      checkText(`glossary ${g.term} say`, g.say);
      checkText(`glossary ${g.term} def`, g.def);
    }
    for (const [k, v] of Object.entries(d.spicy || {})) {
      if (!sectionIds.has(k)) fail(`spicy: unknown section ${k}`);
      checkText(`spicy ${k}`, v);
    }
    // "Who said it?" entries: [name, idea, lessonId]
    for (const w of d.who || []) {
      if (!Array.isArray(w) || w.length !== 3) { fail(`${unit.id}: who entry must be [name, idea, lesson]`); continue; }
      checkText(`${unit.id} who name`, w[0]);
      checkText(`${unit.id} who idea`, w[1]);
      if (!lessonIds.has(w[2])) fail(`${unit.id}: who entry ${w[0]} has unknown lesson ${w[2]}`);
      whoCount++;
    }
    // Every lesson should have questions at several levels.
    for (const l of d.lessons) {
      const levels = new Set(d.questions.filter((q) => q.lesson === l.id).map((q) => q.level));
      if (levels.size < 3) fail(`${l.id}: questions cover only levels ${[...levels].join(',')}`);
    }
  }
}
for (const t of TESTS) for (const u of t.units) if (!unitIds.has(u)) fail(`${t.name}: unknown unit ${u}`);

console.log(`Checked ${units} unit(s), ${sections} sections x ${LEVELS.length} levels, ${cards} flashcards, ${questions} questions (${apply} scenario), ${terms} glossary terms, ${whoCount} theorist entries.`);
if (errors) { console.error(`${errors} problem(s) found.`); process.exit(1); }
console.log('✔ Content OK');

// Every app file must be precached by the service worker so the app works offline, and every
// precached file must exist (or the install fails).
const here = (p) => new URL(p, import.meta.url);
const sw = readFileSync(here('../sw.js'), 'utf8');
const walk = (dir) => readdirSync(here(dir)).flatMap((f) => {
  const rel = `${dir}${f}`;
  return statSync(here(rel)).isDirectory() ? walk(rel + '/') : [rel];
});
const missing = [...walk('../js/'), ...walk('../content/')].map((p) => p.replace('../', '')).filter((p) => !sw.includes(`'${p}'`));
if (missing.length) { console.error('✘ Not in sw.js ASSETS: ' + missing.join(', ')); process.exit(1); }
const assets = [...sw.match(/const ASSETS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((a) => a !== './');
const gone = assets.filter((a) => !existsSync(here('../' + a)));
if (gone.length) { console.error('✘ sw.js precaches missing files: ' + gone.join(', ')); process.exit(1); }
console.log('✔ Service worker precaches all app files');

// The hub shows a lesson count for this course; keep it in step with the content.
const { COURSES: HUB } = await import('../../../js/courses.js');
const hubEntry = HUB.find((c) => c.storageKey === 'soc-tutor-v1');
const lessons = COURSES.flatMap((c) => c.units).reduce((n, u) => n + (u.data ? u.data.lessons.length : 0), 0);
if (!hubEntry) { console.error('✘ js/courses.js has no course with storageKey soc-tutor-v1'); process.exit(1); }
if (hubEntry.lessonCount !== lessons) { console.error(`✘ js/courses.js lessonCount for soc is ${hubEntry.lessonCount}, but the app has ${lessons} lessons`); process.exit(1); }
console.log(`✔ Hub lesson count matches (${lessons})`);

// Generated "Who said it?" questions: unique ids, answer at index 0, four distinct choices.
{
  const { allUnits, whoQuestions } = await import('../js/catalog.js');
  let whoErr = 0;
  for (const u of allUnits().filter((x) => x.data)) {
    const ids = new Set((u.data.questions || []).map((q) => q.id));
    for (const q of whoQuestions(u)) {
      if (ids.has(q.id)) { whoErr++; console.error(`✘ ${u.id}/${q.id}: duplicate who question id`); }
      ids.add(q.id);
      if (new Set(q.choices).size !== 4) { whoErr++; console.error(`✘ ${u.id}/${q.id}: needs 4 distinct choices`); }
    }
  }
  if (whoErr) process.exit(1);
  console.log('✔ Who said it? questions OK');
}

// Audio review episodes listed in catalog AUDIO must exist.
{
  const { AUDIO } = await import('../js/catalog.js');
  const { existsSync: ex } = await import('node:fs');
  const missing = AUDIO.flatMap((a) => [a.file, a.script]).filter((f) => !ex(new URL('../' + f, import.meta.url)));
  if (missing.length) { console.error('✘ Missing audio files: ' + missing.join(', ')); process.exit(1); }
  console.log(`✔ ${AUDIO.length} audio episodes present`);
}
