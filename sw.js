const CACHE = 'eglise-v1', FICHIERS = ['./', 'index.html', 'app.js', 'eglise.glb'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true }))));
