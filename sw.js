const CACHE_NAME = 'aa-snooker-v1';
const assetsToCache = [
  'index.html',
  'manifest.json',
  'icon.png'
];

// Install Service Worker and Cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(assetsToCache);
      })
  );
});

// Serve Cached files when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});


