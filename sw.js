/* Salta Burger - offline support.
   Bump VERSION on every deploy so old caches are removed and visitors get the new menu. */
const VERSION = 'salta-v7-2026-12-13';
const CACHE = VERSION;

const PAGES = ['./', 'index.html', 'menu.html'];
const LOCAL_ASSETS = [
  'images/logo.webp',
  'images/hero.jpg',
  'images/contact-card.jpg',
  'images/menu-burgers.jpg',
  'images/menu-meals.jpg'
];
/* Scripts and stylesheets the pages load from CDNs. */
const CDN_ASSETS = [
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];
/* Stylesheets whose url(...) files (webfonts) are cached too. */
const CSS_ASSETS = [
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;900&display=swap',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;900&display=swap'
];
const CDN_HOSTS = ['cdn.tailwindcss.com', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

async function putNoCors(cache, url) {
  const response = await fetch(new Request(url, { mode: 'no-cors', cache: 'reload' }));
  if (response) await cache.put(new Request(url, { mode: 'no-cors' }), response);
}

/* Cache a stylesheet and every font or image file it points at. */
async function putCss(cache, url) {
  let response;
  try {
    response = await fetch(new Request(url, { cache: 'reload' }));
  } catch (error) {
    await putNoCors(cache, url);
    return;
  }
  if (!response || !response.ok) {
    await putNoCors(cache, url);
    return;
  }
  await cache.put(new Request(url), response.clone());
  let text = '';
  try {
    text = await response.text();
  } catch (error) {
    return;
  }
  const files = [];
  const pattern = /url\((['"]?)([^'")]+)\1\)/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    try {
      const resolved = new URL(match[2], url).href;
      if (resolved.indexOf('https://') === 0) files.push(resolved);
    } catch (error) { /* ignore malformed url() */ }
  }
  await Promise.allSettled(files.map(function (file) { return putNoCors(cache, file); }));
}

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE);
    const jobs = []
      .concat(PAGES.map(function (url) { return cache.add(new Request(url, { cache: 'reload' })); }))
      .concat(LOCAL_ASSETS.map(function (url) { return cache.add(new Request(url, { cache: 'reload' })); }))
      .concat(CDN_ASSETS.map(function (url) { return putNoCors(cache, url); }))
      .concat(CSS_ASSETS.map(function (url) { return putCss(cache, url); }));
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
    // A fresh Request with cache: 'reload' bypasses the browser HTTP cache, so GitHub Pages'
    // 10 minute max-age cannot hand a visitor an old menu.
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
  const sameOrigin = url.origin === self.location.origin;
  if (request.mode === 'navigate') {
    // wa.me, Instagram and the portfolio link stay untouched: nothing outside this site is cached.
    if (!sameOrigin) return;
    event.respondWith(networkFirst(request));
    return;
  }
  if (sameOrigin || CDN_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(cacheFirst(request));
  }
});
