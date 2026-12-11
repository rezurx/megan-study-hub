// Offline support for the hub page only. Network first, so new course entries show up right away,
// with the cached copy as a fallback when offline.
//
// The hub shares its site (rezurx.github.io) with the course apps, and the Cache Storage is shared
// too. This worker only ever deletes caches whose names start with its own prefix.
const PREFIX = 'study-hub-';
const VERSION = `${PREFIX}v2`;
const ASSETS = [
  './', 'index.html', 'css/hub.css', 'manifest.webmanifest',
  'js/app.js', 'js/courses.js', 'js/summary.js', 'js/demo.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'img/megan/welcome.webp', 'img/megan/caught-up.webp', 'img/megan/thumbs-up.webp',
  'img/courses/ap.webp', 'img/courses/chem.webp', 'img/courses/soc.webp', 'img/courses/comm.webp',
  'img/avatars/nursing.webp', 'img/avatars/chem.webp', 'img/avatars/soc.webp', 'img/avatars/comm.webp',
];
const SCOPE = new URL('./', self.location).pathname;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(SCOPE)) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.status === 200) caches.open(VERSION).then((c) => c.put(e.request, res.clone())).catch(() => {});
      return res;
    }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error())
  );
});
