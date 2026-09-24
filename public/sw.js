const CACHE = "vitrine-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.startsWith("/~oauth") || url.pathname.startsWith("/painel") || url.pathname.startsWith("/login")) return;
  const isImg = url.pathname.startsWith("/api/public/img/") || url.pathname.startsWith("/seed/");
  if (isImg) {
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })));
    return;
  }
  if (url.pathname.startsWith("/s/") || url.pathname.startsWith("/assets/")) {
    e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); if (r.ok) caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
  }
});
