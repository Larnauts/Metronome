// Tiny offline cache for the metronome app
const CACHE = 'metronome-v1';
const ASSETS = [
  './',
  'index.html',
  'app-compiled.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  // network-first for HTML, cache-first for everything else
  const req = e.request;
  if (req.mode === 'navigate' || (req.method === 'GET' && req.headers.get('accept')?.includes('text/html'))) {
    e.respondWith(fetch(req).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(
    caches.match(req).then(c => c || fetch(req).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match('index.html')))
  );
});
