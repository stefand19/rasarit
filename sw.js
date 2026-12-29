// Ține aplicația disponibilă fără internet. Nu atinge datele tale.
const C = 'tracker-obiceiuri-7';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// La o versiune nouă, șterge doar copiile vechi ale aplicației. Datele tale stau în altă parte și nu sunt atinse.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tracker-obiceiuri-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Întâi versiunea nouă de pe net, iar fără net cea salvată.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
