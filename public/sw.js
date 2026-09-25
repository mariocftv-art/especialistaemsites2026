// Public sites: instant second open + offline menu/hours. Never caches the admin panel.
const CACHE = "vitrine-v2";
const FONTES = "vitrine-fontes-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter((k) => k.startsWith("vitrine-") && k !== CACHE && k !== FONTES).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
const guardar = (nome, req, r) => { if (r && (r.ok || r.type === "opaque")) { const cp = r.clone(); caches.open(nome).then((c) => c.put(req, cp)); } return r; };
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Google Fonts: cache first
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => guardar(FONTES, req, r))));
    return;
  }
  if (url.origin !== location.origin) return;
  const p = url.pathname;
  if (p.startsWith("/~oauth") || p.startsWith("/painel") || p.startsWith("/login") || p.startsWith("/api/public/manifest")) return;
  // Images and hashed build files: cache first
  if (p.startsWith("/api/public/img/") || p.startsWith("/api/public/icone/") || p.startsWith("/seed/") || p.startsWith("/assets/")) {
    e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => guardar(CACHE, req, r))));
    return;
  }
  // Pages (site HTML + data): show cached copy instantly, refresh in background; fall back offline
  if (req.mode === "navigate" || p.startsWith("/_serverFn")) {
    const rede = fetch(req).then((r) => guardar(CACHE, req, r));
    e.respondWith(caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((m) => {
      if (m) { e.waitUntil(rede.catch(() => {})); return m; }
      return rede.catch(() => caches.match(req, { ignoreSearch: true }));
    }));
  }
});
