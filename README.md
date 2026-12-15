# Megan's Study Hub

One home page for all of Megan's class tutors. Each class gets a card with her progress, flashcards due, last quiz score and next exam, plus a **Study today** list across every class. Tap a card to open that class's tutor.

Live (after the first deploy): https://rezurx.github.io/megan-study-hub/
Try it with made-up progress: https://rezurx.github.io/megan-study-hub/?demo

## Classes

| Class | App | Status |
|---|---|---|
| Anatomy & Physiology (BIOL 2010 / 2020) | [rezurx/Anatomy-Physiology](https://github.com/rezurx/Anatomy-Physiology) | Live |
| Chemistry (CHEM 1030) | [rezurx/chemistry](https://github.com/rezurx/chemistry) | Live |
| Sociology (SOCI 1010) | [courses/soc](courses/soc) in this repo | Live |
| Fundamentals of Communication (COMM 2025) | [courses/comm](courses/comm) in this repo | Live |

## How it gets her progress

The hub and every class app are served from the same site (`rezurx.github.io`), so they share the browser's storage. The hub reads each app's saved progress (for example `localStorage['chem-tutor-v1']`) and never writes to it. Exam dates she enters on the hub are saved under the hub's own key, `study-hub-v1`.

Two limits:
- Progress is per device and per browser, same as the class apps. Backup under **Me** in each app moves it.
- On an iPhone, a class app added to the home screen keeps its own separate storage, so its progress will not show on the hub. Opening classes from the hub avoids this.

## Adding a class

Add one entry to [`js/courses.js`](js/courses.js). A class without an app yet uses `status: 'planned'` and shows as "Coming soon". When its app is live, set `status: 'live'`, its `url` (must be on `https://rezurx.github.io/`), `storageKey` and `format`. Then run `npm test`.

## Run and test

No build step and no dependencies.

```
npm start        # http://localhost:8080 (add ?demo to see sample progress)
npm test         # checks courses.js, files, the no em dash rule, and the progress math
```

## Deploy

GitHub Actions runs the tests on every pull request and deploys to GitHub Pages on every push to `main`. One time setup: repo **Settings > Pages > Source: GitHub Actions**.

## What's next

See [docs/SHARED_CORE_PLAN.md](docs/SHARED_CORE_PLAN.md) for the plan to move all classes onto one shared engine, so a new class is mostly content plus a config file, without losing saved progress.

## Several people on one device

The first screen asks "Who's studying?". Each person gets their own progress, with an optional
4-digit PIN so nobody opens someone else's by mistake (it is not real security). Everything still
stays on the device; there is no server or account.

- `js/profiles.js` and `js/who.js` are shared word for word by the Study Hub and every course app.
  Change them in one repo, copy them to the others. All apps are on the same site, so picking a
  person in one app carries over to the rest.
- Progress keys: whoever used the apps before profiles existed keeps the original keys
  (`chem-tutor-v1`, `ap-tutor-v1`, `study-hub-v1`, `soc-tutor-v1`, `comm-tutor-v1`), so their saved progress is untouched. Everyone
  else gets `<key>@<id>`, for example `chem-tutor-v1@u2`.
- A new course app should call `ensureProfiles` on start, then save under `userKey(BASE_KEY, person)`,
  and its key should be added to `APP_KEYS` in `js/profiles.js`.
