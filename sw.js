/* Salta Burger - offline support.
   Bump VERSION on every deploy so old caches are removed and visitors get the new menu. */
const VERSION = 'salta-v1-2026-12-13';
const CACHE = VERSION;

const PAGES = ['./', 'index.html', 'menu.html'];
const LOCAL_ASSETS = [
  'images/logo.webp',
  'images/hero.jpg',
  'images/contact-card.jpg',
  'images/menu-burgers.jpg',
  'images/menu-meals.jpg'
];
const CDN_ASSETS = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;900&display=swap',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;900&display=swap'
];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE);
    const jobs = []
      .concat(PAGES.map(function (url) { return cache.add(new Request(url, { cache: 'reload' })); }))
      .concat(LOCAL_ASSETS.map(function (url) { return cache.add(new Request(url, { cache: 'reload' })); }))
      .concat(CDN_ASSETS.map(function (url) { return cache.add(new Request(url, { mode: 'no-cors', cache: 'reload' })); }));
    // One unreachable CDN must not stop the install, the rest of the menu still works offline.
    await Promise.allSettled(jobs);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(function (key) { return key.indexOf('salta-') === 0 && key !== CACHE; })
      .map(function (key) { return caches.delete(key); }));
    await self.clients.claim();
  })());
});

/* Pages: always try the network first so a visitor with a connection sees the current menu. */
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const fallback = (await cache.match('menu.html')) || (await cache.match('index.html'));
    if (fallback) return fallback;
    return new Response('', { status: 504, statusText: 'offline' });
  }
}

/* Styles, fonts, scripts and images: cache first, refreshed by the next VERSION bump. */
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone());
    return response;
  } catch (error) {
    return new Response('', { status: 504, statusText: 'offline' });
  }
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  // Anything that writes, including the order flow, is never intercepted or cached.
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }
  if (url.origin === self.location.origin || CDN_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(cacheFirst(request));
  }
});
