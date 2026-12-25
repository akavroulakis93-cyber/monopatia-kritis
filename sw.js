// Κρατά την εφαρμογή στο κινητό ώστε να ανοίγει χωρίς σήμα. Άλλαξε το V σε κάθε νέα έκδοση, και το T (εδώ και στο app.js) όταν αλλάζουν οι διαδρομές.
const V = 'monopatia-6c', T = 'monopatia-trails-6', F = ['./', 'index.html', 'app.js', 'day.js', 'community.js', 'data/server.js', 'data/places.js', 'data/crete.js', 'data/photos.js', 'data/species.js', 'data/cells.js', 'img/crete_relief.webp', 'img/crete_rocks.webp', 'img/hero_s.webp', 'img/icon.png', 'font/commissioner-greek-400.woff2', 'font/commissioner-greek-600.woff2', 'font/commissioner-greek-800.woff2', 'font/commissioner-latin-400.woff2', 'font/commissioner-latin-600.woff2', 'font/commissioner-latin-800.woff2', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== T).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  const trail = /\/(data\/[tn]|img)\//.test(u.pathname);
  e.respondWith(caches.match(q).then(r => r || fetch(q).then(a => { if (a.ok && trail) { const c = a.clone(); e.waitUntil(caches.open(T).then(x => x.put(q, c))); } return a; })));
});
