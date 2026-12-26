// Fa funzionare il gioco anche senza internet.
// Con internet prende sempre la versione nuova; senza, usa quella salvata.
const CACHE = 'turno-di-notte-v1';
const FILES = ['./', 'index.html', 'three.min.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      if (r.ok) e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia)));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || Response.error()))
  );
});
