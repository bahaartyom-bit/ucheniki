// сначала сеть (всегда свежая версия), без сети — из кэша
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
    const c = r.clone(); caches.open('app').then(x => x.put(e.request, c)); return r;
  }).catch(() => caches.match(e.request)));
});
