// GOAT V_3 service worker: cache-first for hashed assets, network-first for HTML.
const CACHE = "goatv3-phase43-v1";
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Phase 43 perf: coalesce concurrent cache-miss fetches for the same
// URL. Measured before: the KTX2 decoder js/wasm were fetched twice
// over the network (~545KB) because two decoder workers requested
// them simultaneously and both missed the cache. One network fetch
// now serves every waiter (cloned responses); bytes/quality identical.
const inflight = new Map();
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  const isHtml = url.pathname.endsWith("/") || url.pathname.endsWith(".html");
  if (isHtml) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const key = e.request.url;
    let pending = inflight.get(key);
    if (!pending) {
      pending = fetch(e.request).then((res) => {
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      }).finally(() => { inflight.delete(key); });
      inflight.set(key, pending);
    }
    const res = await pending;
    return res.clone();
  }));
});
