// BICHITO v0.86 — static app shell, safe for GitHub Pages project paths.
const PREFIX = 'bichito-pwa:' + self.registration.scope + ':';
const CACHE = PREFIX + '0.86';
const INDEX = new URL('./index.html', self.registration.scope).href;
const ASSETS = ['./index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'].map(p => new URL(p, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate' && (url.pathname === new URL(self.registration.scope).pathname || url.pathname === new URL(INDEX).pathname)) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req, {cache:'no-cache'});
        if (res.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(INDEX, res.clone());
          return res;
        }
        // Do not cache hosting error pages.
        const cached = await (await caches.open(CACHE)).match(INDEX);
        return cached || res;
      } catch {
        return (await (await caches.open(CACHE)).match(INDEX)) || Response.error();
      }
    })());
    return;
  }
  if (ASSETS.includes(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(req)) || fetch(req)));
  }
});
