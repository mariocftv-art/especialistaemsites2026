import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { siteQuery } from "@/lib/site/site.functions";
import { SiteView } from "@/components/site/SiteView";
import { img } from "@/lib/site/tipos";
import { fontsHref, getModelo } from "@/lib/site/modelos";

export const Route = createFileRoute("/s/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(siteQuery(params.slug)),
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Site não encontrado" }, { name: "robots", content: "noindex" }] };
    const s = loaderData.site;
    const m = getModelo(s.modelo_visual);
    const titulo = `${s.nome} — ${s.frase_marca || s.slogan || s.nicho}`;
    const desc = (s.slogan || s.descricao || `${s.nicho} ${s.nome}`).slice(0, 160);
    const hero = s.og_image_url || loaderData.fotos.find((f) => f.tipo === "hero")?.url;
    const imagem = hero ? (img(hero).startsWith("http") ? img(hero) : `${loaderData.origem}${img(hero)}`) : null;
    const padrao = s.tema_padrao === "escuro" ? "escuro" : "claro";
    const script = `(function(){var d=document.documentElement;try{d.dataset.tema=localStorage.getItem(${JSON.stringify(params.slug + ":tema")})||${JSON.stringify(padrao)}}catch(e){d.dataset.tema=${JSON.stringify(padrao)}}})();`;
    return {
      meta: [
        { title: titulo },
        { name: "description", content: desc },
        { property: "og:title", content: titulo },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "theme-color", content: s.cor_principal ?? "#c0261e" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        ...(imagem ? [{ property: "og:image", content: imagem }, { name: "twitter:image", content: imagem }] : []),
      ],
      links: [
        { rel: "manifest", href: `/api/public/manifest/${params.slug}` },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: fontsHref(s.fonte_titulo || m.titulo, m.tituloPeso, s.fonte_texto || m.texto) },
        ...(s.logo_url ? [{ rel: "apple-touch-icon", href: img(s.logo_url) }] : []),
      ],
      scripts: [{ children: script }],
    };
  },
  component: SiteLayout,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div><h1 className="font-display text-4xl font-black">Site não encontrado</h1><p className="mt-2 text-muted-foreground">Confira o endereço e tente de novo.</p><Link to="/" className="mt-6 inline-block underline">Voltar</Link></div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="grid min-h-screen place-items-center p-6 text-center"><div><h1 className="text-2xl font-bold">Não foi possível abrir este site</h1><p className="mt-2 text-muted-foreground">{error.message}</p></div></div>
  ),
});

function SiteLayout() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(siteQuery(slug));
  return <SiteView bundle={data}><Outlet /></SiteView>;
}
