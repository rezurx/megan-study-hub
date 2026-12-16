// Offline support for the Sociology tutor: cache the app shell and content, network first so
// updates show on the next open, cache as the offline fallback.
//
// This app shares its site (rezurx.github.io) with the hub and the other course apps, and Cache
// Storage is shared too. This worker only ever deletes caches whose names start with its own prefix.
const PREFIX = 'soc-tutor-';
const VERSION = `${PREFIX}v2`;
const ASSETS = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'img/megan/wave.webp', 'img/megan/coffee.webp', 'img/megan/face.webp', 'img/megan/portrait.webp',
  'js/app.js', 'js/catalog.js', 'js/fresh.js', 'js/speech.js', 'js/store.js',
  '../../js/profiles.js', '../../js/who.js',
  'content/change.js', 'content/culture.js', 'content/deviance.js', 'content/economy.js', 'content/edurel.js',
  'content/families.js', 'content/gender.js', 'content/groups.js', 'content/health.js', 'content/helpers.js',
  'content/interaction.js', 'content/population.js', 'content/race.js', 'content/research.js',
  'content/socialization.js', 'content/stratification.js', 'content/thinking.js',
  'content/more/change.js', 'content/more/culture.js', 'content/more/deviance.js', 'content/more/economy.js', 'content/more/edurel.js', 'content/more/families.js',
  'content/more/gender.js', 'content/more/groups.js', 'content/more/health.js', 'content/more/interaction.js', 'content/more/population.js', 'content/more/race.js',
  'content/more/research.js', 'content/more/socialization.js', 'content/more/stratification.js', 'content/more/thinking.js',
];
const SCOPE = new URL('./', self.location).pathname;
const SHARED = ['../../js/profiles.js', '../../js/who.js'].map((p) => new URL(p, self.location).pathname);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (!url.pathname.startsWith(SCOPE) && !SHARED.includes(url.pathname)) return;
  // Audio episodes are large and need range requests: let the browser fetch them directly.
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) return;
  // Pictures rarely change: serve them from the cache first. Everything else goes to the network first.
  const cacheFirst = url.pathname.includes('/img/') || url.pathname.includes('/icons/');
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const network = fetch(e.request, { cache: 'no-cache' }).then((res) => {
        if (res.status === 200) cache.put(e.request, res.clone()).catch(() => {});
        return res;
      });
      if (cacheFirst) {
        const cached = await cache.match(e.request, { ignoreSearch: true });
        if (cached) { network.catch(() => {}); return cached; }
      }
      return network.catch(async () => (await cache.match(e.request, { ignoreSearch: true })) || Response.error());
    })
  );
});
