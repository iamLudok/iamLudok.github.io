/* =============================================
   iamLudok Portfolio - service worker removal
   The site used to register a cache-first service
   worker. Browsers that still have it will fetch
   this file, which clears every cache, unregisters
   itself and reloads open tabs so they get the
   live site. Safe to delete once old visitors are
   gone (a few months).
   ============================================= */

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(client => client.navigate(client.url));
  })());
});
