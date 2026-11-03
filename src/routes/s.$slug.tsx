import { useEffect } from "react";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { siteQuery } from "@/lib/site/site.functions";
import { SiteView } from "@/components/site/SiteView";
import { headDoSite } from "@/lib/site/head";
import { BarraAdmin } from "@/components/site/BarraAdmin";
import { VoltarPainel } from "@/components/VoltarPainel";
import { getModelo, MODELOS } from "@/lib/site/modelos";
import { aplicarExemplo, EXEMPLO_DO_MODELO } from "@/lib/site/exemplos";

export const Route = createFileRoute("/s/$slug")({
  validateSearch: (s: Record<string, unknown>): { modelo?: string; de?: "painel" } => ({ de: s.de === "painel" ? "painel" : undefined, modelo: typeof s.modelo === "string" && MODELOS.some((m) => m.id === s.modelo) ? s.modelo : undefined }),
  loader: ({ context, params }) => context.queryClient.ensureQueryData(siteQuery(params.slug)),
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Site não encontrado" }, { name: "robots", content: "noindex" }] };
    return headDoSite(loaderData, params.slug);
  },
  component: SiteLayout,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div><h1 className="font-display text-4xl font-black">Site não encontrado</h1><p className="mt-2 text-muted-foreground">Confira o endereço e tente de novo.</p><Link to="/" className="mt-6 inline-block underline">Voltar</Link></div>
    </div>
  ),
  errorComponent: ErroSite,
});

/** A new publish renames the page files; an old open tab then fails to load them. Reload once to get the new ones. */
function ErroSite({ error }: { error: unknown }) {
  const versaoVelha = error instanceof Error && /dynamically imported module|Importing a module script failed|error loading dynamically/i.test(error.message);
  useEffect(() => {
    if (!versaoVelha) return;
    const k = "recarregou-versao";
    if (sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, "1");
    location.reload();
  }, [versaoVelha]);
  if (versaoVelha) return <div className="grid min-h-screen place-items-center p-6 text-center"><p className="text-muted-foreground">Carregando a versão nova do site…</p></div>;
  return (
    <div className="grid min-h-screen place-items-center p-6 text-center"><div><h1 className="text-2xl font-bold">Não foi possível abrir este site</h1><p className="mt-2 text-muted-foreground">{error instanceof Error ? error.message : "Erro inesperado."}</p></div></div>
  );
}

function SiteLayout() {
  const { slug } = Route.useParams();
  const { modelo, de } = Route.useSearch();
  const { data: base } = useSuspenseQuery(siteQuery(slug));
  const m = modelo ? getModelo(modelo) : null;
  const pintado = m ? { ...base, site: { ...base.site, modelo_visual: m.id, cor_principal: m.c1, cor_destaque: m.c3, cor_fundo_escuro: m.c2, tema_padrao: m.tema, fonte_titulo: null, fonte_texto: null } } : base;
  const exemplo = m ? EXEMPLO_DO_MODELO[m.id] : undefined;
  const data = exemplo ? aplicarExemplo(pintado, exemplo) : pintado;
  return <><BarraAdmin site={data.site} />{de && <FaixaVoltar />}{m && <div role="status" className="sticky top-0 z-[96] bg-foreground py-2 text-center text-sm font-semibold text-background">Prévia do modelo {m.nome} usando o site de exemplo</div>}<SiteView key={m?.id ?? "base"} bundle={data}><Outlet /></SiteView></>;
}

function FaixaVoltar() {
  // The site's fixed header moves below this strip.
  useEffect(() => { const d = document.documentElement; d.style.setProperty("--admin-h", "56px"); return () => { d.style.removeProperty("--admin-h"); }; }, []);
  return <div className="fixed inset-x-0 top-0 z-[120] flex h-14 items-center border-b border-demo-gold/30 bg-demo-bg px-3"><VoltarPainel /></div>;
}
