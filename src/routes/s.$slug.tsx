import { useEffect, useState } from "react";
import { ERRO_VERSAO, recuperarVersao } from "@/lib/versao";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { siteQuery } from "@/lib/site/site.functions";
import { SiteView } from "@/components/site/SiteView";
import { headDoSite } from "@/lib/site/head";
import { supabase } from "@/integrations/supabase/client";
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

/** A new publish renames the page files; an old copy then fails to load them. Clear the old copy and reload (limited retries). */
function ErroSite({ error }: { error: unknown }) {
  const versaoVelha = error instanceof Error && ERRO_VERSAO.test(error.message);
  const [esgotou, setEsgotou] = useState(false);
  useEffect(() => { if (versaoVelha && !recuperarVersao()) setEsgotou(true); }, [versaoVelha]);
  if (versaoVelha && !esgotou) return <div className="grid min-h-screen place-items-center p-6 text-center"><p className="text-muted-foreground">Abrindo a versão nova do site…</p></div>;
  return (
    <div className="grid min-h-screen place-items-center p-6 text-center"><div><h1 className="text-2xl font-bold">Não foi possível abrir este site</h1><p className="mt-2 text-muted-foreground">{versaoVelha ? "Confira sua internet e tente de novo." : error instanceof Error ? error.message : "Erro inesperado."}</p><button className="mt-6 rounded-lg border px-4 py-2 font-semibold" onClick={() => recuperarVersao(true)}>Tentar de novo</button></div></div>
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
  return <>{de && <FaixaVoltar />}{m && <div role="status" className="sticky top-0 z-[96] bg-foreground py-2 text-center text-sm font-semibold text-background">Prévia do modelo {m.nome} usando o site de exemplo</div>}<SiteView key={m?.id ?? "base"} bundle={data}><Outlet /></SiteView></>;
}

function FaixaVoltar() {
  // Only a signed-in agency admin ever sees this strip; visitors with ?de=painel see the clean site.
  const [admin, setAdmin] = useState(false);
  useEffect(() => { let vivo = true; supabase.auth.getSession().then(async ({ data }) => { const uid = data.session?.user.id; if (!uid) return; const { data: ok } = await supabase.rpc("has_role", { _user_id: uid, _role: "admin" }); if (vivo && ok) setAdmin(true); }); return () => { vivo = false; }; }, []);
  return admin ? <FaixaVoltarAdmin /> : null;
}

function FaixaVoltarAdmin() {
  // The site's fixed header moves below this strip.
  useEffect(() => { const d = document.documentElement; d.style.setProperty("--admin-h", "56px"); return () => { d.style.removeProperty("--admin-h"); }; }, []);
  return <div className="fixed inset-x-0 top-0 z-[120] flex h-14 items-center border-b border-demo-gold/30 bg-demo-bg px-3"><VoltarPainel /></div>;
}
