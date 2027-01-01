const CACHE_NAME = 'tpd-smart-tools-v2';
const URLS_TO_CACHE = [
  './',
  './index.html',
  './logo.png',
  './all-document-crop.html',
  './passport-photoresizer.html',
  './idcardcroptool.html',
  './signatureresizer.html',
  './professional-cvmaker.html',
  './biodatamaker.html',
  './whatsappdocumentcrop.html'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        const clone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
