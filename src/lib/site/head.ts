import { img, type SiteBundle } from "./tipos";
import { fontsHref, getModelo } from "./modelos";

/** One key for every site of the project: the visitor's choice follows them across sites. */
export const CHAVE_TEMA = "especialista:tema";
/** Saved choice > device theme > night (19h–7h) dark. */
export function temaInicial(): "claro" | "escuro" {
  try { const v = localStorage.getItem(CHAVE_TEMA); if (v === "claro" || v === "escuro") return v; } catch { /* ignore */ }
  try {
    if (matchMedia("(prefers-color-scheme: dark)").matches) return "escuro";
    if (matchMedia("(prefers-color-scheme: light)").matches) return "claro";
  } catch { /* ignore */ }
  const h = new Date().getHours();
  return h >= 19 || h < 7 ? "escuro" : "claro";
}
export const SCRIPT_TEMA = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("especialista:tema")}catch(e){}if(t!=="claro"&&t!=="escuro"&&(location.pathname==="/painel"||location.pathname==="/painel/"||location.pathname.indexOf("/demonstracao")===0))t="escuro";if(t!=="claro"&&t!=="escuro"){try{if(matchMedia("(prefers-color-scheme: dark)").matches)t="escuro";else if(matchMedia("(prefers-color-scheme: light)").matches)t="claro"}catch(e){}}if(!t){var h=new Date().getHours();t=h>=19||h<7?"escuro":"claro"}d.dataset.tema=t})();`;

/** Shared head() for a client site, used by /s/:slug and by the client's own domain. */
export function headDoSite(b: SiteBundle & { origem: string }, chaveTema: string) {
  const s = b.site;
  const m = getModelo(s.modelo_visual);
  const sub = s.frase_marca || (s.slogan && s.slogan.length <= 60 ? s.slogan : null) || s.nicho;
  const titulo = s.nome.slice(0, 70);
  void sub;
  const desc = (s.descricao || s.slogan || `${s.nicho} ${s.nome}`).slice(0, 160);
  const hero = s.og_image_url || b.fotos.find((f) => f.tipo === "hero")?.url;
  const imagem = hero ? (img(hero).startsWith("http") ? img(hero) : `${b.origem}${img(hero)}`) : null;
  void chaveTema;
  const script = SCRIPT_TEMA;
  return {
    meta: [
      { title: titulo },
      { name: "description", content: desc },
      { property: "og:title", content: titulo },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: s.cor_fundo_escuro ?? "#111" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: s.nome.slice(0, 24) },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      ...(imagem ? [{ property: "og:image", content: imagem }, { property: "og:image:secure_url", content: imagem }, ...(/\.jpe?g($|\?)/i.test(imagem) ? [{ property: "og:image:type", content: "image/jpeg" }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }] : []), { property: "og:image:alt", content: s.nome }, { name: "twitter:image", content: imagem }] : []),
    ],
    links: [
      { rel: "manifest", href: `/api/public/manifest/${s.slug}` },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      { rel: "stylesheet", href: fontsHref(s.fonte_titulo || m.titulo, m.tituloPeso, s.fonte_texto || m.texto) },
      { rel: "apple-touch-icon", href: s.slug === "rosa-de-saron" ? "/icons/rosa-de-saron-192.png" : `/api/public/icone/${s.slug}?m=1` },
      ...(s.logo_url ? [{ rel: "icon", href: img(s.logo_url) }] : []),
    ],
    scripts: [{ children: script }],
  };
}

/** Meta das páginas internas (serviços, orçamento, rastrear...). */
export function metaInterna(slug: string, titulo: string, descricao: string) {
  const nome = slug.replace(/-/g, " ");
  const t = `${titulo} — ${nome}`;
  return { meta: [{ title: t }, { name: "description", content: descricao }, { property: "og:title", content: t }, { property: "og:description", content: descricao }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
}
