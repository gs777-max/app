// GOAT V_3 service worker: cache-first for hashed/immutable assets,
// network-first for HTML and JSON.
// Phase 44 perf: the asset cache name no longer changes per phase.
// Before, every phase bumped the cache name and activate deleted the
// previous cache, so a returning player re-downloaded ~28.5MB
// (measured) on the first load after each update even though the
// hashed chunks and textures were byte-identical. Assets now live in
// a persistent cache; main.js is versioned by its ?v=NN query and
// hashed chunks by filename, so updates still fetch fresh code.
// On activate, entries from legacy per-phase caches are migrated into
// the asset cache before deletion, and stale hashed JS chunks that
// are no longer in the prefetch manifest are pruned.
// Phase 295 fix: chunk filenames were kept stable across phases
// while their contents changed, and this worker served JS
// cache-first, so a returning device could run old chunks with a
// new main.js and never start. New cache name + no JS migration
// below forces fresh code; hashed chunk names now change with
// content again. Textures/models still migrate (no re-download).
const ASSET_CACHE = "goatv3-assets-v4"; // phase298: bumped so stale JS from phase<=297 is never served
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(ASSET_CACHE);
    const keys = await caches.keys();
    for (const k of keys) {
      if (k === ASSET_CACHE) continue;
      // Migrate still-valid assets from legacy per-phase caches so the
      // phase43 -> phase44 update itself does not re-download them.
      try {
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          const u = new URL(req.url);
          if (u.pathname.endsWith("/") || u.pathname.endsWith(".html")) continue;
          if (u.pathname.endsWith(".js") || u.searchParams.has("v")) continue;
          if (!(await cache.match(req))) {
            const res = await old.match(req);
            if (res) await cache.put(req, res);
          }
        }
      } catch { /* migration is best-effort */ }
      await caches.delete(k);
    }
    // Phase 53 perf: the manifest URL and keep-version below were
    // stale (?v=51 / keep "50" while the shell used ?v=52), so the
    // manifest was fetched twice on first load (2 x 7,035 bytes,
    // server-measured) and pruning used the previous phase's
    // keep-set. Bump both with the phase version.
    // Prune stale hashed JS chunks (previous phases) using the
    // current prefetch manifest as the keep-set. Best-effort: if the
    // manifest cannot be fetched, nothing is pruned.
    try {
      // Phase 46 perf: the manifest is versioned (?v=132, immutable
      // per phase) and shared with the boot shell through the asset
      // cache. Before, activate fetched it no-store and the shell
      // fetched it again network-first: 2 x 5,900 bytes on first
      // load (server-measured). Check the cache first; on a miss
      // fetch once and store it for the shell.
      const manUrl = new URL("assets/prefetch-manifest.json?v=161", self.registration.scope).href;
      let manRes = await cache.match(manUrl);
      if (!manRes) {
        manRes = await fetch(manUrl);
        if (manRes.ok) await cache.put(manUrl, manRes.clone());
      }
      const man = await manRes.json();
      // Phase 129 perf: keep current lazy chunks too (see vite
      // config); pruning them forced re-download after each update.
      const keep = new Set([...(man.chunks || []), ...(man.webgpu || []), ...(man.webgl || []), ...(man.lazy || [])]
        .map((p) => new URL(p, self.registration.scope).href));
      // Phase 128 perf: prune every hashed JS chunk not in the
      // current manifest keep-set (lazy/corelazy/post/particle/
      // shadow/splat/openpbr chunks were never pruned, so every
      // phase left its obsolete lazy chunks in the asset cache).
      const stale = /\/assets\/[^/]+-[^/]+\.js$/;
      for (const req of await cache.keys()) {
        const u = new URL(req.url);
        // Phase 48 perf: versioned URLs (?v=NN) from older phases were
        // never pruned except main.js, so every update left the old
        // v2-data.json (~279KB) and manifest in the asset cache
        // forever (server/cache-measured: ?v=40 entries survived an
        // activate). Prune any ?v= entry that is not the current
        // version; current-version entries are re-fetched on demand
        // if missing, so nothing playable is lost.
        const ver = u.searchParams.get("v");
        if ((stale.test(u.pathname) || /\/assets\/main\.js$/.test(u.pathname))
          && !keep.has(req.url)) await cache.delete(req);
        // Phase 128 perf: keep-version was stale at "66", so
        // activate deleted the CURRENT versioned entries
        // (main.js?v=NN, v2-data, manifest) it had just stored,
        // forcing re-download on the next visit. Keep current.
        else if (ver !== null && ver !== "161" && ver !== "301") await cache.delete(req);
      }
    } catch { /* prune is best-effort */ }
    await self.clients.claim();
  })());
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
  // Phase 259 V10: trailer mp4 streams natively (Range); SW bypass
  // avoids a 16MB cache entry and range mishandling. Lazy on tap.
  if (url.pathname.endsWith(".mp4")) return;
  const isHtml = url.pathname.endsWith("/") || url.pathname.endsWith(".html");
  if (isHtml) {
    e.respondWith(fetch(e.request.url, { cache: "no-store" }).catch(() => caches.match(e.request))); // phase298: HTML never from HTTP cache
    return;
  }
  // JSON (prefetch manifest) changes between phases at the same URL:
  // network-first, cache only as offline fallback.
  // Phase 45 perf: versioned JSON (?v=NN, e.g. v2-data.json?v=45) is
  // immutable per version, so it falls through to cache-first below.
  // Measured before: the 278,914-byte v2-data.json was re-downloaded
  // from the network on every repeat visit.
  if (url.pathname.endsWith(".json") && !url.searchParams.has("v")) {
    e.respondWith((async () => {
      const cache = await caches.open(ASSET_CACHE);
      try {
        const res = await fetch(e.request);
        // Phase 47 perf: await the cache store (see below).
        if (res.ok) await cache.put(e.request, res.clone());
        return res;
      } catch {
        const hit = await cache.match(e.request);
        if (hit) return hit;
        throw new Error("offline and not cached: " + e.request.url);
      }
    })());
    return;
  }
  e.respondWith(caches.open(ASSET_CACHE).then(async (cache) => {
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const key = e.request.url;
    let pending = inflight.get(key);
    if (!pending) {
      // Phase 47 perf: await cache.put before resolving. Before, the
      // store raced the next fetch for the same URL (prefetch ->
      // import/texture), which could miss the cache and re-download
      // over the network (transcoder.js fetched twice, server-
      // measured). Same bytes/quality; only the race is removed.
      // Phase 136 fix: fetch by URL, not e.request. On reload the
      // module-script request can carry cache mode only-if-cached;
      // after cache eviction the SW fetch then fails with
      // ERR_CACHE_MISS (probe-measured, checks otherwise 155/155).
      pending = fetch(e.request.url).then(async (res) => {
        // Phase 119 fix: a cache-store failure must not fail the
        // asset load itself (env fetch ERR_FAILED in probe while
        // the file existed and later loaded). Best-effort store.
        if (res.ok) { try { await cache.put(e.request, res.clone()); } catch { /* ignore */ } }
        return res;
      }).finally(() => { inflight.delete(key); });
      inflight.set(key, pending);
    }
    const res = await pending;
    return res.clone();
  }));
});
