// Offline support for the Comm Tutor: cache the app shell and content, network first for code and
// lessons (so updates show on the next open), cache first for pictures.
// Scoped to this folder. Cache names start with 'comm-tutor-' and only those are ever deleted, so
// the hub and the other course apps on this site keep their own caches.
const VERSION = 'comm-tutor-v3';
const PREFIX = 'comm-tutor-';
const ASSETS = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.webp', 'icons/icon-192.png', 'icons/icon-512.png',
  'img/megan/wave.webp', 'img/megan/coffee.webp', 'img/megan/face.webp', 'img/megan/portrait.webp',
  'img/megan/presenter.webp', 'img/megan/thumbs-up.webp', 'img/megan/caught-up.webp',
  'content/kit.js', 'content/extras.js', 'content/channels.js', 'content/conflict.js', 'content/contexts.js', 'content/delivery.js', 'content/groups.js',
  'content/intercultural.js', 'content/interpersonal.js', 'content/listening.js', 'content/media.js',
  'content/nonverbal.js', 'content/organizational.js', 'content/research.js', 'content/self.js',
  'content/speechtypes.js', 'content/verbal.js',
  'content/more/channels.js', 'content/more/conflict.js', 'content/more/contexts.js', 'content/more/delivery.js', 'content/more/groups.js', 'content/more/intercultural.js', 'content/more/interpersonal.js', 'content/more/listening.js', 'content/more/media.js', 'content/more/nonverbal.js', 'content/more/organizational.js', 'content/more/research.js', 'content/more/self.js', 'content/more/speechtypes.js', 'content/more/verbal.js',
  'js/app.js', 'js/catalog.js', 'js/guide.js', 'js/fresh.js', 'js/speech.js', 'js/speechlab.js', 'js/store.js',
  '../../js/profiles.js', '../../js/who.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION && k !== AUDIO_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const url = new URL(e.request.url);
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) { e.respondWith(audio(e.request, url)); return; }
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

// Audio reviews: cache whole files on first play (kept across app updates), and answer Safari's
// byte-range requests with a 206 so the reviews play offline on iPhone.
const AUDIO_CACHE = 'comm-tutor-audio';
async function audio(request, url) {
  const cache = await caches.open(AUDIO_CACHE);
  const key = url.origin + url.pathname + url.search;
  let res = await cache.match(key);
  if (!res) {
    try {
      res = await fetch(key);
    } catch (err) { return Response.error(); }
    if (res.status !== 200) return res;
    await cache.put(key, res.clone()).catch(() => {});
  }
  const range = request.headers.get('range');
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? Number(m[1]) : 0;
  const end = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' },
  });
}
