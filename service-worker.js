/* Birthday PWA service worker — version bump se purana cache clean hota hai. */
/* CACHE VERSION: core assets badalne par version bump karne se purana cache clean hoga. */
const VERSION = 'birthday-p1-v3';
const CORE_CACHE = `${VERSION}-core`;
const RUNTIME_CACHE = `${VERSION}-runtime`;
const CORE_ASSETS = [
  './', './index.html', './style.css', './script.js', './manifest.json',
  './offline.html', './assets/celebration-overlay.png', './birthday-card-art.png', './icons/icon-192.svg', './icons/icon-512.svg',
  './assets/hind-ke-sitara.mp3', './assets/welcome-celebration.mp3', './assets/cake-party-beat.mp3',
  './assets/applause-cheering.mp3', './assets/happy-birthday-song.mp3'
];
/* INSTALL: essential files ko core cache mein store karke worker activate hone ko ready karta hai. */
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CORE_CACHE).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});
/* ACTIVATE: previous version ke caches hata kar current tabs ko naye worker par claim karta hai. */
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => ![CORE_CACHE,RUNTIME_CACHE].includes(key)).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
/* FETCH STRATEGY: navigation offline fallback use karti hai; static assets cache-first hain. */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(response => {
      const copy = response.clone(); caches.open(RUNTIME_CACHE).then(cache => cache.put(req, copy)); return response;
    }).catch(async () => (await caches.match(req)) || (await caches.match('./index.html')) || (await caches.match('./offline.html'))));
    return;
  }
  // HTML/CSS/JS/fonts: pehle cache, phir network; successful response runtime mein save.
  if (url.origin === self.location.origin || url.hostname.includes('googleapis.com') || url.hostname.includes('gstatic.com')) {
    event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
      if (response && (response.ok || response.type === 'opaque')) caches.open(RUNTIME_CACHE).then(cache => cache.put(req, response.clone()));
      return response;
    }).catch(() => new Response('', {status: 504, statusText: 'Offline'}))));
  }
});
