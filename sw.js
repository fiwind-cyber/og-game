const CACHE_NAME = 'my-og-game';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './input.js',
  './game.js',
  './render.js'
];

// Save files to cache when installed
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

// Serve files from cache when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
