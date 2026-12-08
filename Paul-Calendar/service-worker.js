// Paulmanac moved to /Paulmanac/. This replaces the old /Paul-Calendar/ service
// worker: it clears the old caches and unregisters itself, so old installs
// always reach the redirect to the new address.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: "window" });
    clients.forEach(c => {
      try {
        const u = new URL(c.url);
        if (u.pathname.startsWith("/Paul-Calendar")) {
          c.navigate(u.href.replace("/Paul-Calendar", "/Paulmanac"));
        }
      } catch (e) {}
    });
  })());
});
