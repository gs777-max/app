// Offline support (v1.3.12, 2026-12-28): network-first HTML so updates
// always win online; cache-first static assets; stale-while-revalidate
// for CDN/fonts. Old caches with this game's prefix are deleted on
// activate. Range requests (audio streaming) bypass the cache.
const CACHE = 'sports-v4-tn-1';
const PREFIX = 'sports-v4-tn-';
const PRECACHE = ['./', './index.html', './manifest.json', './v2-visual.css', './v2-visual.js', './v2-ultra.js', './v3-visual.js', './assets3/tex_acrylic_blue.webp', './assets3/tex_wood.webp', './assets3/tex_grass.webp', './assets3/tex_stone.webp', './v3-tailwind.css',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js',
  'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(PRECACHE.map((u) => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((k) => (k.startsWith(PREFIX) && k !== CACHE))
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function putCache(req, res) {
  if (res && (res.status === 200 || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
  }
  return res;
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  const isHTML = req.mode === 'navigate' ||
    (url.origin === self.location.origin && /\.html?$/.test(url.pathname)) ||
    (url.origin === self.location.origin && url.pathname.endsWith('/'));
  if (isHTML) {
    e.respondWith(fetch(req).then((res) => putCache(req, res))
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || caches.match('./index.html'))));
    return;
  }
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true })
      .then((hit) => hit || fetch(req).then((res) => putCache(req, res))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => {
    const net = fetch(req).then((res) => putCache(req, res)).catch(() => hit);
    return hit || net;
  }));
});

// daily1231: page sends URLs it already loaded; store them in the current
// cache so the first visit also works offline next time.
self.addEventListener('message', (e) => {
  const d = e.data;
  if (!d || d.type !== 'warm-cache' || !Array.isArray(d.urls)) return;
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(
    d.urls.slice(0, 80).map((u) => c.match(u)
      .then((hit) => hit || c.add(new Request(u, { mode: 'cors' })))
      .catch(() => {})))));
});
