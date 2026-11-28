// Promille-Planer: offline support. Pages always try the network first (fresh version, countable visits)
// and fall back to the saved copy when there is no connection. Fonts and icons come from the cache.
const CACHE = 'promille-v2';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './impressum.html', './datenschutz.html',
  './fonts/figtree-400.woff2', './fonts/figtree-500.woff2', './fonts/figtree-600.woff2', './fonts/figtree-700.woff2',
  './fonts/outfit-500.woff2', './fonts/outfit-600.woff2', './fonts/outfit-700.woff2',
  './fonts/barlow-condensed-600.woff2', './fonts/barlow-condensed-700.woff2', './fonts/permanent-marker-400.woff2',
  './fonts/fredoka-500.woff2', './fonts/fredoka-600.woff2', './fonts/fredoka-700.woff2',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(m => m || fetch(req).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
    return res;
  })));
});
