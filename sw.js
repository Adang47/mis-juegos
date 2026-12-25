// Al agregar un juego, pon su carpeta en esta lista
const PAGINAS = ['./', 'rally/', 'net/'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open('mis-juegos').then(c => c.addAll(PAGINAS.map(p => new Request(p, {cache: 'reload'})))));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  // Con internet usa la versión nueva; sin internet, la guardada
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open('mis-juegos').then(c => c.put(e.request, copia)); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
