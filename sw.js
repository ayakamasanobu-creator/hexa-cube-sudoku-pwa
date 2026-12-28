const CACHE_NAME = 'hexa-cube-sudoku-v1';
const CORE_FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/tailwind.js', './assets/three.min.js', './assets/OrbitControls.js', './assets/tween.umd.js', './assets/fonts.css',
  './assets/orbitron-500.ttf', './assets/orbitron-700.ttf', './assets/orbitron-900.ttf',
  './assets/rajdhani-500.ttf', './assets/rajdhani-600.ttf', './assets/rajdhani-700.ttf',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
