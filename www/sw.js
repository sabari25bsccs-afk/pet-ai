// Pet & Animal Care — Offline-First Service Worker
const CACHE_NAME = 'pet-animal-care-v1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './js/illustrations.js',
  './js/data.js',
  './js/app.js',
  './assets/icon-512.png',
  './assets/choking.jpg',
  './assets/snake-bite.jpg',
  './assets/heat-stroke.svg',
  './assets/poisoning.jpg',
  './assets/wounds.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never intercept downloads or live external API calls (Overpass / Maps)
  if (url.pathname.startsWith('/download/') || url.pathname.startsWith('/api/')) {
    return;
  }

  // Only handle same-origin offline-first caching
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => caches.match('./index.html'));
      })
    );
  }
});
