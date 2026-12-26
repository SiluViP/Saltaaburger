/* Salta Burger - offline support.
   Bump VERSION on every deploy so old caches are removed and visitors get the new menu. */
const VERSION = 'salta-v59-2026-12-26';
const CACHE = VERSION;

/* Everything the site needs is served from this origin: no CDN dependencies. */
const ASSETS = [
  './',
  'manifest.webmanifest',
  'css/app.css',
  'js/app.js',
  'js/offers-config.js',
  'fonts/cairo-ar.woff2',
  'fonts/cairo-la.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-192-maskable.png',
  'icons/icon-512-maskable.png',
  'icons/apple-touch-icon-180.png',
  'img/logo.png',
  'img/hero-w.webp',
  'img/og-card.jpg',
  'img/offer-seas.webp',
  'img/offer-qursan.webp',
  'img/madam-lg-w.webp',
  'img/madam-w.webp',
  'img/mr-salta-lg-w.webp',
  'img/mr-salta-w.webp',
  'img/saree3-lg-w.webp',
  'img/saree3-w.webp',
  'img/shafiq-lg-w.webp',
  'img/shafiq-w.webp',
  'img/shamshon-lg-w.webp',
  'img/shamshon-w.webp',
  'img/spongebob-lg-w.webp',
  'img/spongebob-w.webp'
];

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(function (url) {
      return cache.add(new Request(url, { cache: 'reload' }));
    }));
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

/* Pages: network first, so a visitor with a connection always sees the current menu. */
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = new Request(request.url, {
      cache: 'reload',
      credentials: 'same-origin',
      headers: request.headers,
      mode: 'same-origin',
      redirect: 'follow'
    });
    const response = await fetch(fresh);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const fallback = await cache.match('./');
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
  const sameOrigin = url.origin === self.location.origin;
  if (request.mode === 'navigate') {
    // wa.me, Instagram and the portfolio link stay untouched: nothing outside this site is cached.
    if (!sameOrigin) return;
    event.respondWith(networkFirst(request));
    return;
  }
  if (sameOrigin) event.respondWith(cacheFirst(request));
});
