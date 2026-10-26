// Public sites: instant second open + offline menu/hours. Never caches the admin panel.
// When the background refresh brings different content, clients are told to show "Atualizar".
const CACHE = "vitrine-v3";
const FONTES = "vitrine-fontes-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter((k) => k.startsWith("vitrine-") && k !== CACHE && k !== FONTES).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("message", (e) => { if (e.data === "pular") self.skipWaiting(); });
const guardar = (nome, req, r) => { if (r && (r.ok || r.type === "opaque")) { const cp = r.clone(); caches.open(nome).then((c) => c.put(req, cp)); } return r; };
const avisar = async () => { for (const c of await self.clients.matchAll({ type: "window" })) c.postMessage({ tipo: "conteudo-novo" }); };
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => guardar(FONTES, req, r))));
    return;
  }
  if (url.origin !== location.origin) return;
  const p = url.pathname;
  if (p.startsWith("/~oauth") || p.startsWith("/painel") || p.startsWith("/login") || p.startsWith("/api/public/manifest") || p.includes("/painel")) return;
  if (p.startsWith("/api/public/img/") || p.startsWith("/api/public/icone/") || p.startsWith("/seed/") || p.startsWith("/assets/")) {
    e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => guardar(CACHE, req, r))));
    return;
  }
  if (req.mode === "navigate" || p.startsWith("/_serverFn")) {
    e.respondWith(caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((m) => {
      const rede = fetch(req).then(async (r) => {
        if (m && r.ok && p.startsWith("/_serverFn")) {
          try { const [a, b] = await Promise.all([m.clone().text(), r.clone().text()]); if (a !== b) avisar(); } catch { /* ignore */ }
        }
        return guardar(CACHE, req, r);
      });
      if (m) { e.waitUntil(rede.catch(() => {})); return m; }
      return rede.catch(() => caches.match(req, { ignoreSearch: true }));
    }));
  }
});
