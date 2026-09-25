import { img, type SiteBundle } from "./tipos";
import { fontsHref, getModelo } from "./modelos";

/** Shared head() for a client site, used by /s/:slug and by the client's own domain. */
export function headDoSite(b: SiteBundle & { origem: string }, chaveTema: string) {
  const s = b.site;
  const m = getModelo(s.modelo_visual);
  const titulo = `${s.nome} — ${s.frase_marca || s.slogan || s.nicho}`;
  const desc = (s.slogan || s.descricao || `${s.nicho} ${s.nome}`).slice(0, 160);
  const hero = s.og_image_url || b.fotos.find((f) => f.tipo === "hero")?.url;
  const imagem = hero ? (img(hero).startsWith("http") ? img(hero) : `${b.origem}${img(hero)}`) : null;
  const padrao = s.tema_padrao === "escuro" ? "escuro" : "claro";
  const script = `(function(){var d=document.documentElement;try{d.dataset.tema=localStorage.getItem(${JSON.stringify(chaveTema + ":tema")})||${JSON.stringify(padrao)}}catch(e){d.dataset.tema=${JSON.stringify(padrao)}}})();`;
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
      ...(imagem ? [{ property: "og:image", content: imagem }, { name: "twitter:image", content: imagem }] : []),
    ],
    links: [
      { rel: "manifest", href: `/api/public/manifest/${s.slug}` },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      { rel: "stylesheet", href: fontsHref(s.fonte_titulo || m.titulo, m.tituloPeso, s.fonte_texto || m.texto) },
      { rel: "apple-touch-icon", href: `/api/public/icone/${s.slug}?m=1` },
      ...(s.logo_url ? [{ rel: "icon", href: img(s.logo_url) }] : []),
    ],
    scripts: [{ children: script }],
  };
}
