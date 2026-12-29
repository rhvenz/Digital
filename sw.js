const CACHE = 'resumi-tools-cyber-v44';
const APP_SHELL = ['./', './index.html', './styles.css?v=skyice43', './cyber-theme.css?v=cyber44', './cyber-theme.js?v=cyber44', './i18n.js?v=skyice43', './app.js?v=skyice43', './lirik.js?v=skyice43', './manifest.webmanifest', './icon.svg?v=3'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => (key.startsWith('zhenzhub-tools-') || key.startsWith('resumi-tools-')) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/.netlify/') || url.pathname === '/media') return;

  // Keep navigations fresh after deploy while retaining an offline app-shell fallback.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && /(\/|\/index\.html)$/.test(url.pathname) && (response.headers.get('content-type') || '').includes('text/html')) {
          const cache = await caches.open(CACHE);
          await cache.put('./index.html', response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match('./index.html')) || (await caches.match('./'));
      }
    })());
    return;
  }

  // Static assets use stale-while-revalidate for fast repeat visits and updates.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    const update = fetch(request).then(async response => {
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    });
    if (cached) {
      event.waitUntil(update.catch(() => undefined));
      return cached;
    }
    try { return await update; }
    catch (_) { return Response.error(); }
  })());
});
