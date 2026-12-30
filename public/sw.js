const CACHE='especialista-em-sites-v3';
const ESSENCIAIS=['./','./index.html','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/loja-completa.css','./assets/loja-completa.js'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ESSENCIAIS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(chaves=>Promise.all(chaves.filter(chave=>chave!==CACHE).map(chave=>caches.delete(chave)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith(fetch(req).then(resposta=>{if(resposta&&resposta.ok){const copia=resposta.clone();caches.open(CACHE).then(cache=>cache.put(req,copia));}return resposta;}).catch(()=>caches.match(req).then(cache=>cache||caches.match('./index.html'))));});
