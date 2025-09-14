self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('kids-bjj-v1').then(cache => cache.addAll([
      './',
      './index.html',
      './manifest.webmanifest',
      './icons/apple-touch-icon.png'
    ]))
  );
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});