# Plan: a shared core for all of Megan's course tutors

Status: proposal. Phase 1 (this repo as a thin hub) is built. Nothing below has been done yet.

## Where things stand

| Piece | Today |
|---|---|
| A&P tutor | Own repo (`rezurx/Anatomy-Physiology`), own copy of the engine, saves to `localStorage['ap-tutor-v1']` |
| Chem tutor | Own repo (`rezurx/chemistry`), a near copy of the A&P engine, saves to `localStorage['chem-tutor-v1']` |
| Study Hub | This repo. Reads both keys and shows progress. Course list is `js/courses.js` |

All three are served from `https://rezurx.github.io/`, so they share one browser storage. That is what lets the hub read progress today, and it is also what makes a safe migration possible later.

The two tutors already share almost everything except content: `store.js` (progress, spaced review, backup) is the same file with a different key, and `app.js`, `speech.js`, `sw.js`, the CSS and the validator differ mostly in names, colors and course specific tools (molecule lookup and problem generators in Chem, lab practical pins in A&P).

## Goal

A new course should be **content plus one config file**. Building Sociology or Communication should take days, not a rebuild, and a quiz fix should land in every course at once.

The next courses are likely to come from her program list (Vol State Nursing A.A.S.): Statistics, Psychology, Microbiology, Nutrition, Fundamentals of Communication, then the NRSG courses. That is a mix of science, math, social science, speaking and writing, and clinical courses, so the core cannot assume formulas or diagrams.

Vol State comes first, but this may later extend to MTSU or to nursing students in general. So nothing school specific (school name, course codes, instructors, textbooks, exam groupings, unit order) is hardcoded in the core: it all lives in course config, and the hub's own school and student details live in `SITE` in `js/courses.js`. A course built for one school's syllabus can be copied and re-pointed at another school's by changing config and unit order, while sharing most content.

## What goes in the core and what stays per course

**Core (every course gets it):**
- Depth levels (the five level slider, "Explain simpler" and "Go deeper"). Level names and descriptions come from course config, so a speech class can describe level 3 differently from chemistry.
- Lessons with sections, key terms, pronunciation, mnemonics, read aloud.
- Flashcards with spaced repetition, the Review tab and due badge.
- Quizzes, redo missed, weak area tracking, timed mock exams grouped by test.
- Progress store, backup and restore, settings, dark mode, text size.
- Megan as guide (avatars, greetings, breaks, milestones). Milestone text comes from config.
- Offline support and install as an app.
- The content validator (`npm test`), including the no em dash rule.

**Course plugins (only the courses that need them):**
- Chemistry: periodic table, molar mass, compound lookup, math problem generators.
- A&P: lab practical pins on diagrams, clinical cases.
- Statistics: problem generators (shares the generator plugin with Chem).
- Communication: speech outline builder, practice timer, peer feedback rubric.
- Sociology and Psychology: "apply the theory" scenario questions, short answer practice with a model answer to compare against.
- Nursing courses: case studies, NCLEX style questions (shares the case plugin with A&P).

A plugin is a module that registers extra tabs, routes, question types or lesson blocks. The core never imports course code directly.

## Question types

The core needs a few more question types so non-science courses work well:
- multiple choice and select all that apply (exist today)
- matching (term to definition, theorist to theory)
- ordering (steps of a process, parts of a speech)
- short answer with a model answer and a self check ("I got it / partly / missed it"), which feeds spaced review the same way flashcards do

Short answer stays self graded at first. Graded feedback on essays or speeches would need a server and an AI call, which is a separate decision.

## Repo layout

Recommended: **one repo, many courses** (a monorepo), served as one site.

```
megan-study-hub/
  index.html            the hub (this page)
  core/                 shared engine: store, router, views, speech, sw, css
  plugins/              chem-tools, practical, cases, generators, speech-coach ...
  courses/
    ap/   course.js     config: name, codes, colors, levels, tests, plugins
          content/      lessons, cards, questions
    chem/ course.js + content/
    soc/  course.js + content/
  test/validate.js      validates core and every course
```

Each course page is `courses/<id>/index.html`, a tiny file that loads the core with that course's config.

Why one repo: one fix reaches every course in one pull request, the hub can import each course's config directly (real lesson counts, test names and exam groupings, no hand kept numbers), and there is one deploy. The tradeoff is one bigger repo, which is fine at this size.

The alternative is keeping a repo per course and publishing the core as a shared folder copied in (or a git submodule). That keeps repos small but brings back the "fixed in one place, forgotten in another" problem this plan exists to solve.

## Keeping her saved progress

Progress lives in her browser under each app's key, on each device she uses. Rules for every migration:

1. **Keep the storage key.** A&P keeps `ap-tutor-v1`, Chem keeps `chem-tutor-v1`. The core store takes the key from course config. Same key, same data, nothing to move.
2. **Keep every card, question, lesson and unit id.** Progress is keyed by these ids. The validator gets a check that compares ids against a saved list (`test/ids/<course>.json`) and fails if any id disappears, so a rename cannot slip through by accident.
3. **Stay on the same site** (`rezurx.github.io`). Storage is per site. Moving to a custom domain later would need a one time export and import (the backup feature already does this).
4. **Redirect the old address.** When A&P moves from `/Anatomy-Physiology/` to `/megan-study-hub/courses/ap/`, the old repo is replaced with a small page that redirects there, so bookmarks and installed home screen icons still work. Because both paths are on the same site, the data comes along.
5. **Schema changes get a version and a migration.** If the saved shape ever has to change, the store reads `-v1`, writes `-v2`, and keeps `-v1` untouched for a while as a fallback.
6. **Tell her to back up first.** Before each move, she uses Backup under Me. Cheap insurance.

## Order of work

1. **Hub shell** (done): links to A&P and Chem, shows progress, exam dates, Study today.
2. **Extract the core inside this repo** from the Chem code (the newer of the two), with course config and plugin hooks. No live course uses it yet.
3. **Build Sociology (or Communication) on the core.** First course made only from config and content. This tests the template on a non-science subject before touching the two that work.
4. **Move Chem onto the core.** Keep its key and ids. Redirect the old URL. Check her progress on her real devices after the switch.
5. **Move A&P onto the core**, same steps.
6. **Hub upgrades** that become easy once everything is in one repo: real progress per test from course config, one combined review session across courses, a finals week planner.

Each step ships on its own and leaves everything working.

## Known issues to fix along the way

- **Shared offline cache.** The A&P and Chem service workers delete every cache on the site that is not their own when they update. Since the hub and both apps share a site, an update to either app wipes the others' offline copies (they re-download, so nothing is lost, but offline can break until then). The hub's worker only touches caches starting with `study-hub-`. A two line fix in each app (only delete caches with its own prefix) is worth doing soon, separately from the migration.
- **iPhone home screen apps.** On iOS, an app added to the home screen gets its own storage, separate from Safari. If she installed Chem or A&P to her home screen, the hub cannot see that progress. Once everything lives in one repo, she installs only the hub, and every course opens inside it with one shared storage.
- **Lesson counts in `js/courses.js`** are typed by hand (63 for A&P, 42 for Chem as of Dec 2026). They go away in step 6.
