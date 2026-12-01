const CACHE = 'planner-v12';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png','./img/rack.jpg','./img/db8.jpg','./img/db10.jpg','./img/plates.jpg','./img/backhoe.jpg','./img/loader.jpg','./img/buckets.jpg','./img/tools.jpg','./img/trowel.jpg','./img/coal1.jpg','./img/coal2.jpg','./img/coal3.jpg','./img/dance.jpg','./img/rig.jpg','./img/spot.jpg','./img/crowd.jpg','./img/walkers.jpg','./img/towels.jpg','./img/ld1.jpg','./img/ld2.jpg','./img/ld3.jpg','./img/ld4.jpg','./img/cl1.jpg','./img/cl2.jpg','./img/cl3.jpg','./img/cl4.jpg','./img/cl5.jpg','./img/pil1.jpg','./img/pil2.jpg','./img/pil3.jpg','./img/pil4.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
