const C='bj7';
self.addEventListener('install',s=>s.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.png']))));
self.addEventListener('fetch',s=>s.respondWith(caches.match(s.request).then(r=>r||fetch(s.request))));
