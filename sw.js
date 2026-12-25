// Offline-tuki: sovelluksen tiedostot välimuistiin, fontit tallennetaan ensimmäisellä käytöllä.
const CACHE = 'smoothiet-v2';
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'art.js', 'data.js', 'manifest.webmanifest', 'icons/logo.png', 'icons/favicon.png','icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Verkko ensin omille tiedostoille, jotta päivitykset näkyvät; välimuisti kun ei verkkoa.
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
