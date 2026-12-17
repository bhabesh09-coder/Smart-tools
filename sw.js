const CACHE_NAME = 'tpd-smart-tools-v1';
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
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
