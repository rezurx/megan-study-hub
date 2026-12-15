// Runs the tests of every course app that lives in this repo (courses/<id>/test/*.js).
// Each course keeps its own validator next to its content; this runner finds them all,
// so adding a course never needs a change here or in package.json.
import { readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'courses');
const courses = existsSync(dir) ? readdirSync(dir).filter((c) => statSync(join(dir, c)).isDirectory()).sort() : [];
let failed = 0, ran = 0;
for (const c of courses) {
  const tdir = join(dir, c, 'test');
  if (!existsSync(tdir)) continue;
  for (const f of readdirSync(tdir).filter((n) => n.endsWith('.js')).sort()) {
    ran++;
    console.log(`\n== courses/${c}/test/${f}`);
    const r = spawnSync(process.execPath, [join(tdir, f)], { stdio: 'inherit', cwd: join(dir, c) });
    if (r.status !== 0) { failed++; console.error(`FAIL courses/${c}/test/${f}`); }
  }
}
console.log(`\nCourse tests: ${ran} file(s) in ${courses.length} course folder(s), ${failed} failed.`);
if (failed) process.exit(1);
