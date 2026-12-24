// Κρατά όλη την εφαρμογή στο κινητό ώστε να ανοίγει χωρίς σήμα. Άλλαξε το V σε κάθε νέα έκδοση.
const V = 'monopatia-2', F = ['./', 'index.html', 'app.js', 'data/cha01.js', 'data/crete.js', 'data/photos.js', 'img/crete_relief.webp', 'img/crete_rocks.webp',
  ...['stavros', 'kath_a', 'pashley', 'kath_d', 'bear', 'bear2', 'gouv', 'dracunculus', 'petromarula', 'ebenus', 'thymbra', 'podarcis', 'hipparchia'].map(x => `img/${x}.webp`), 'img/relief.webp', 'img/icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
