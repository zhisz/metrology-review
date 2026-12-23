const prefix = 'metrology-review-shell-';
const version = prefix + '2';
const files = ['./', './index.html', './gauge.svg', './app.js?v=2', './app.css?v=2', './bank.json'];
const urls = new Set(files.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(files.map(file => new Request(file, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== version);
    await Promise.all(previous.map(key => caches.delete(key)));
    await self.clients.claim();
    // The original offline shell did not listen for updates. Replace its open pages once.
    if (previous.includes(prefix + '1')) {
      const windows = await self.clients.matchAll({type: 'window'});
      // Navigation needs this worker's fetch handler, which waits for activation to finish.
      for (const client of windows) {
        if (urls.has(client.url)) client.navigate(client.url);
      }
    }
  })());
});
self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !urls.has(request.url)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(request)) || fetch(request)));
});
