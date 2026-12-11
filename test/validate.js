// Checks the course list and the repo files. Run with: npm test
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { COURSES } from '../js/courses.js';
import { READERS } from '../js/summary.js';

const root = new URL('..', import.meta.url).pathname;
let errors = 0;
const fail = (msg) => { errors++; console.error(`FAIL ${msg}`); };
const EM_DASH = /\u2014/; // project style: no em dashes

// Service worker precache list (checked further down).
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
const assets = JSON.parse(sw.match(/const ASSETS = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"').replace(/,\s*\]/, ']'));

// ---- Course list ----
const ids = new Set();
const keys = new Set();
for (const [i, c] of COURSES.entries()) {
  const where = `course ${c.id || `#${i}`}`;
  if (!/^[a-z0-9-]+$/.test(c.id || '')) fail(`${where}: id must be lowercase letters, digits or dashes`);
  if (ids.has(c.id)) fail(`${where}: duplicate id`);
  ids.add(c.id);
  for (const f of ['name', 'emoji']) if (typeof c[f] !== 'string' || !c[f]) fail(`${where}: missing ${f}`);
  if (!Array.isArray(c.codes)) fail(`${where}: codes must be a list`);
  if (!/^#[0-9a-f]{6}$/i.test(c.color || '')) fail(`${where}: color must be a hex like #0f766e`);
  if (!['live', 'planned'].includes(c.status)) fail(`${where}: status must be live or planned`);
  if (!Array.isArray(c.exams)) fail(`${where}: exams must be a list (can be empty)`);
  for (const e of c.exams || []) if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) fail(`${where}: exam date ${e.date} is not YYYY-MM-DD`);
  for (const f of ['icon', 'avatar']) {
    if (c[f] === undefined) continue;
    if (!existsSync(join(root, c[f]))) fail(`${where}: ${f} file ${c[f]} not found`);
    else if (!assets.includes(c[f])) fail(`${where}: ${f} ${c[f]} is not in the sw.js ASSETS list`);
  }
  if (c.status === 'live') {
    // Same site as the hub, or the hub cannot read saved progress.
    if (!/^https:\/\/rezurx\.github\.io\/[\w.-]+\/$/.test(c.url || '')) fail(`${where}: url must be https://rezurx.github.io/<repo>/ (same site as the hub)`);
    if (!c.storageKey) fail(`${where}: live course needs storageKey`);
    if (keys.has(c.storageKey)) fail(`${where}: storageKey already used by another course`);
    keys.add(c.storageKey);
    if (c.storageKey === 'study-hub-v1') fail(`${where}: storageKey clashes with the hub's own key`);
    if (!READERS[c.format]) fail(`${where}: unknown format ${c.format}`);
    if (c.lessonCount !== undefined && !(Number.isInteger(c.lessonCount) && c.lessonCount > 0)) fail(`${where}: lessonCount must be a positive whole number`);
    for (const l of ['review', 'quiz', 'exams']) if (typeof c.links?.[l] !== 'string') fail(`${where}: links.${l} missing`);
  }
}

// ---- Files ----
const skip = new Set(['.git', 'node_modules']);
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    if (skip.has(n)) return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const text = new Set(['.js', '.html', '.css', '.md', '.json', '.webmanifest', '.yml', '.svg']);
for (const f of walk(root)) {
  if (!text.has(extname(f))) continue;
  if (EM_DASH.test(readFileSync(f, 'utf8'))) fail(`${f.slice(root.length)}: contains an em dash`);
}

// Everything the service worker precaches must exist, or install fails.
for (const a of assets) if (a !== './' && !existsSync(join(root, a))) fail(`sw.js precaches missing file ${a}`);
for (const f of readdirSync(join(root, 'js'))) if (!assets.includes(`js/${f}`)) fail(`sw.js does not precache js/${f}`);

// Manifest icons exist.
const manifest = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
for (const i of manifest.icons) if (!existsSync(join(root, i.src))) fail(`manifest icon missing: ${i.src}`);

if (errors) { console.error(`\n${errors} problem(s)`); process.exit(1); }
console.log(`OK: ${COURSES.length} courses (${COURSES.filter((c) => c.status === 'live').length} live), files checked`);
