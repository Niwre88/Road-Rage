// Offline support: the game shell is fetched network-first (so updates arrive at once),
// hashed build files are cache-first (they never change). Everything stays playable offline
// after the first visit, except online races.
const CACHE = 'road-rage-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// keep old hashed builds from piling up
async function trim(cache, max = 80) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

// the page sends the files it loaded before this worker took over, so the very first visit is enough
self.addEventListener('message', (e) => {
  const urls = (e.data && e.data.cache) || [];
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    for (const u of urls) {
      if (new URL(u).origin !== location.origin || await c.match(u)) continue;
      try { const res = await fetch(u); if (res.ok) await c.put(u, res); } catch { /* offline right now */ }
    }
  }));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const hashed = /\/assets\//.test(url.pathname);
  if (hashed) {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) { c.put(req, res.clone()); trim(c); }
      return res;
    }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (c) => {
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && await c.match('./index.html'));
      if (hit) return hit;
      throw err;
    }
  }));
});
