/* Alfa SSC — Lightweight Offline-First PWA Service Worker */
const CACHE_NAME = 'alfa-ssc-v3';
const CORE_ASSETS = [
  './',
  './index.html',
  './tests.html',
  './test1.html',
  './questions.js',
  './brahmastra-index.js',
  './brahmastra-bank.js',
  './firebase-config.js',
  './firebase-cloud.js',
  './generator.html',
  './calculator.html',
  './analysis.html',
  './history.html',
  './saved.html',
  './profile.html',
  './partner.html',
  './privacy.html',
  './terms.html',
  './refund.html',
  './manifest.json',
  './logo.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // Network-first for HTML/JS so updates appear immediately, falling back to cache offline
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
