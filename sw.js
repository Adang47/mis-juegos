// No necesitas editar este archivo: la lista sale de juegos.js
importScripts('juegos.js');
const CACHE = 'mis-juegos';
const ARCHIVOS = ['./', 'juegos.js', 'comun.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png',
  ...JUEGOS.flatMap(j => [j.id + '/', ...(j.archivos || []).map(a => j.id + '/' + a)])];
self.addEventListener('install', e => {
  self.skipWaiting();
  // allSettled: si una carpeta falta, las demás se guardan igual
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(
    ARCHIVOS.map(a => c.add(new Request(a, { cache: 'reload' }))))));
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  // Con internet usa la versión nueva; sin internet, la guardada
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
