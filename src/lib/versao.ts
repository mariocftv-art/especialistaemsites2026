// A new publish renames the page files (e.g. s_slug-XXXX.js). A browser that still has the old page
// (open tab, or the old app cache) then asks for a file that no longer exists. Recovery: drop the app
// cache and its service worker, then reload from the network. Shared by the inline head script
// (runs even when the page code cannot load) and the route error screens.

export const ERRO_VERSAO = /dynamically imported module|Importing a module script failed|error loading dynamically|Failed to load module script|Unable to preload CSS/i;

/** Max automatic reloads inside the window below, so a real outage never loops forever. */
export const MAX_TENTATIVAS = 2;
export const JANELA_MS = 60_000;
const CHAVE = "versao-recarga";

/** Pure rule: may we reload again, given previous attempt timestamps? */
export function podeRecarregar(tentativas: number[], agora: number): boolean {
  return tentativas.filter((t) => agora - t < JANELA_MS).length < MAX_TENTATIVAS;
}

function lerTentativas(): number[] {
  try { const v = JSON.parse(localStorage.getItem(CHAVE) || "[]"); return Array.isArray(v) ? v.filter((n) => typeof n === "number") : []; } catch { return []; }
}

/** Clears the app cache + service worker and reloads. Returns false when the retry budget is spent. */
export function recuperarVersao(forcar = false): boolean {
  if (typeof window === "undefined") return false;
  const agora = Date.now();
  const ts = lerTentativas();
  if (!forcar && !podeRecarregar(ts, agora)) return false;
  try { localStorage.setItem(CHAVE, JSON.stringify([...ts.filter((t) => agora - t < JANELA_MS), agora])); } catch { /* ignore */ }
  const limpar = async () => {
    try { if ("serviceWorker" in navigator) await Promise.all((await navigator.serviceWorker.getRegistrations()).map((r) => r.unregister())); } catch { /* ignore */ }
    try { if ("caches" in window) await Promise.all((await caches.keys()).map((k) => caches.delete(k))); } catch { /* ignore */ }
  };
  Promise.race([limpar(), new Promise((r) => setTimeout(r, 1500))]).finally(() => location.reload());
  return true;
}

/** Same recovery as an inline script in <head>: catches the failure before any page code runs. */
export const SCRIPT_VERSAO = `(function(){var R=${ERRO_VERSAO.toString()},K="${CHAVE}",M=${MAX_TENTATIVAS},J=${JANELA_MS},feito=false;
function go(){if(feito)return;var n=Date.now(),t=[];try{t=JSON.parse(localStorage.getItem(K)||"[]")}catch(e){}t=t.filter(function(x){return n-x<J});if(t.length>=M)return;feito=true;t.push(n);try{localStorage.setItem(K,JSON.stringify(t))}catch(e){}
var p=[];try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}))}catch(e){}
try{if(window.caches)p.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}))}catch(e){}
Promise.race([Promise.all(p),new Promise(function(r){setTimeout(r,1500)})]).then(function(){location.reload()},function(){location.reload()})}
window.addEventListener("vite:preloadError",function(e){e.preventDefault();go()});
window.addEventListener("unhandledrejection",function(e){var m=e.reason&&(e.reason.message||String(e.reason));if(m&&R.test(m))go()});
window.addEventListener("error",function(e){var s=e.target;if(s&&s.tagName==="SCRIPT"&&s.type==="module"&&/\\/assets\\//.test(s.src||""))go();else if(e.message&&R.test(e.message))go()},true);
})();`;
