import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { ExternalLink, FileUp, FolderDown, Inbox, Loader2, LogOut, Pencil, LayoutDashboard, Palette, LayoutTemplate, Globe, PlusCircle, Users, Presentation, Send, Settings, History, KeyRound, PanelLeftOpen, PanelLeftClose, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { ImportarCsv, type NovoProdutoCsv, type ProdutoExistente } from "@/components/painel/ImportarCsv";
import { conferirNoBanco } from "@/lib/importacao";
import { baixarBlob, gerarPastaSite } from "@/lib/exportar";
import { supabase } from "@/integrations/supabase/client";
import { Shell } from "@/components/painel/Comum";
import { NovoSite } from "@/components/painel/NovoSite";
import { AvisoEndereco, MeusSites, SitesProntos } from "@/components/painel/Listas";
import { Configuracoes } from "@/components/painel/Configuracoes";
import { DemonstracaoAba } from "@/components/painel/Demonstracao";
import { EnviarSite } from "@/components/painel/EnviarSite";
import { MinhaSenha } from "@/components/painel/Donos";
import { MapaSistema } from "@/components/painel/MapaSistema";
import { Solicitacoes, type Solicitacao } from "@/components/painel/Solicitacoes";

const abas = ["visao", "mapa", "aparencia", "modelos", "sites", "novo", "solicitacoes", "donos", "demo", "enviar", "config", "historico", "senha"] as const;
type Aba = (typeof abas)[number];
const ICONES: Record<Aba, LucideIcon> = { mapa: Globe, visao: LayoutDashboard, aparencia: Palette, modelos: LayoutTemplate, sites: Globe, novo: PlusCircle, solicitacoes: Inbox, donos: Users, demo: Presentation, enviar: Send, config: Settings, historico: History, senha: KeyRound };
const NOMES: Record<Aba, string> = { mapa: "Mapa do sistema", visao: "Visão geral", aparencia: "Aparência do Especialista", modelos: "Modelos", sites: "Sites", novo: "Novo site", solicitacoes: "Solicitações", donos: "Donos", demo: "Demonstração", enviar: "Enviar site", config: "Configurações", historico: "Histórico", senha: "Minha senha" };

export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: (s) => z.object({ aba: z.enum(abas).optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Admin — Especialista em Sites" },
      { name: "description", content: "Administrador principal do Especialista em Sites, dono de todos os sites." },
      { property: "og:title", content: "Admin — Especialista em Sites" },
      { property: "og:description", content: "Administrador principal do Especialista em Sites." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

type SiteLinha = { id: string; nome: string; slug: string; status: string; gestao: string; dono_nome: string | null };

function useSites() {
  const [sites, setSites] = useState<SiteLinha[] | null>(null);
  useEffect(() => { supabase.from("sites").select("id, nome, slug, status, gestao, dono_nome").order("nome").then(({ data }) => setSites((data as SiteLinha[]) ?? [])); }, []);
  return sites;
}

function VisaoGeral() {
  const sites = useSites();
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-5">
      <h2 className="font-display text-lg font-bold">Visão geral</h2>
      <p className="text-sm text-muted-foreground">Você é o administrador principal: entra em qualquer site, com controle total, sem depender do login do cliente.</p>
      <ul className="grid gap-2 text-sm sm:grid-cols-3">
        <li className="rounded-xl border p-3"><b>{sites?.length ?? "…"}</b> sites</li>
        <li className="rounded-xl border p-3"><b>{sites?.filter((s) => s.gestao === "cliente").length ?? "…"}</b> com cliente administrando</li>
        <li className="rounded-xl border p-3"><b>{sites?.filter((s) => s.status === "fechado").length ?? "…"}</b> clientes fechados</li>
      </ul>
      <ListaSites />
    </section>
  );
}

function BaixarPasta({ id }: { id: string }) {
  const [gerando, setGerando] = useState(false);
  const [pronto, setPronto] = useState<{ blob: Blob; nome: string } | null>(null);
  if (pronto) return <button type="button" className="inline-flex h-9 items-center gap-1 rounded-md bg-accent px-3 font-semibold text-accent-foreground" onClick={() => { baixarBlob(pronto.blob, pronto.nome); setPronto(null); }}><FolderDown size={14} />Salvar {pronto.nome}</button>;
  return (
    <button type="button" disabled={gerando} className="inline-flex h-9 items-center gap-1 rounded-md border px-3 font-semibold hover:bg-muted disabled:opacity-60" onClick={async () => {
      setGerando(true);
      try { const r = await gerarPastaSite(id); setPronto(r); toast.success(`Pasta pronta: ${r.resumo.produtos} produtos, ${r.resumo.imagens} imagens${r.resumo.falhas ? `, ${r.resumo.falhas} imagem(ns) não baixada(s)` : ""}`); }
      catch { toast.error("Não foi possível gerar a pasta"); } finally { setGerando(false); }
    }}>{gerando ? <Loader2 size={14} className="animate-spin" /> : <FolderDown size={14} />}Baixar pasta do site</button>
  );
}

function ImportarNoSite({ id }: { id: string }) {
  const [nomes, setNomes] = useState<ProdutoExistente[] | null>(null);
  useEffect(() => { supabase.from("produtos").select("nome, descricao, categoria, subcategoria").eq("site_id", id).order("ordem").then(({ data }) => setNomes(data ?? [])); }, [id]);
  if (!nomes) return <p className="text-sm text-muted-foreground">Carregando…</p>;
  const recarregar = async () => { const { data } = await supabase.from("produtos").select("nome, descricao, categoria, subcategoria").eq("site_id", id).order("ordem"); setNomes(data ?? []); };
  const salvar = async (rows: NovoProdutoCsv[]) => {
    const antes = new Set(nomes.map((p) => p.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()));
    const { count } = await supabase.from("produtos").select("id", { count: "exact", head: true }).eq("site_id", id);
    const { error } = await supabase.from("produtos").insert(rows.map((r, k) => ({ site_id: id, nome: r.nome, descricao: r.descricao, preco: r.preco, preco_promocional: r.preco_promocional, unidade: r.unidade, categoria: r.categoria, subcategoria: r.subcategoria, foto_url: r.imagem, ordem: (count ?? 0) + k })));
    if (error) throw new Error(/row-level security|permission/i.test(error.message) ? "Sem permissão para gravar produtos neste site. Entre com a conta da agência ou do dono liberado." : `O banco recusou os produtos: ${error.message}`);
    const r = await conferirNoBanco(id, rows, antes);
    await recarregar();
    return r;
  };
  return <ImportarCsv existentes={nomes} onConfirmar={salvar} siteId={id} onDepois={recarregar} />;
}

function ListaSites({ donos = false }: { donos?: boolean }) {
  const sites = useSites();
  const [csv, setCsv] = useState<string | null>(null);
  if (!sites) return <p className="text-sm text-muted-foreground">Carregando…</p>;
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {sites.map((s) => (
        <li key={s.id} className="flex flex-wrap items-center gap-2 p-3 text-sm">
          <span className="min-w-0 flex-1 truncate font-semibold">{s.nome}</span>
          {donos && <span className="text-muted-foreground">{s.gestao === "cliente" ? `Cliente administra${s.dono_nome ? ` · ${s.dono_nome}` : ""}` : "Agência administra"}</span>}
          <Link to="/painel/site/$id" params={{ id: s.id }} className="inline-flex h-9 items-center gap-1 rounded-md border px-3 font-semibold hover:bg-muted"><Pencil size={14} />{donos ? "Logins" : "Entrar no admin"}</Link>
          <a href={`/s/${s.slug}`} className="inline-flex h-9 items-center gap-1 rounded-md px-3 hover:bg-muted"><ExternalLink size={14} />Ver</a>
          {!donos && <><button type="button" aria-expanded={csv === s.id} className="inline-flex h-9 items-center gap-1 rounded-md border px-3 font-semibold hover:bg-muted" onClick={() => setCsv(csv === s.id ? null : s.id)}><FileUp size={14} />Importar CSV</button><BaixarPasta id={s.id} /></>}
          {csv === s.id && <div className="basis-full"><ImportarNoSite id={s.id} /></div>}
        </li>
      ))}
    </ul>
  );
}

function HistoricoGeral() {
  const [linhas, setLinhas] = useState<{ id: number; quando: string; area: string; acao: string; rotulo: string | null; sites: { nome: string } | null }[] | null>(null);
  useEffect(() => { supabase.from("historico").select("id, quando, area, acao, rotulo, sites(nome)").order("quando", { ascending: false }).limit(200).then(({ data }) => setLinhas((data as never) ?? [])); }, []);
  return (
    <section className="space-y-3 rounded-2xl border bg-card p-5">
      <h2 className="font-display text-lg font-bold">Histórico de todos os sites</h2>
      {!linhas ? <p className="text-sm text-muted-foreground">Carregando…</p> : !linhas.length ? <p className="text-sm text-muted-foreground">Nenhuma alteração registrada ainda.</p> : (
        <ul className="divide-y text-sm">{linhas.map((l) => (
          <li key={l.id} className="flex flex-wrap gap-x-3 py-2">
            <span className="text-muted-foreground">{new Date(l.quando).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}</span>
            <span className="font-semibold">{l.sites?.nome ?? "—"}</span><span>{l.area} {l.acao}</span>{l.rotulo && <span className="min-w-0 truncate text-muted-foreground">{l.rotulo}</span>}
          </li>))}</ul>
      )}
    </section>
  );
}

function Admin() {
  const { aba = "visao" } = Route.useSearch();
  const nav = useNavigate({ from: "/admin" });
  // Sidebar do admin principal: sempre visível, recolhida em ícones; um clique abre com os nomes.
  const [aberta, setAberta] = useState(false);
  const [paraCriar, setParaCriar] = useState<Solicitacao | null>(null);
  const item = `flex w-full items-center gap-3 whitespace-nowrap rounded-lg py-2.5 text-left text-sm font-semibold ${aberta ? "px-3" : "justify-center px-0"}`;
  const Rot = ({ t }: { t: string }) => aberta ? <span>{t}</span> : <span className="sr-only">{t}</span>;
  return (
    <Shell trilha={[{ rotulo: `Admin · ${NOMES[aba]}` }]}>
      <main className="mx-auto max-w-7xl px-3 py-6 sm:px-4">
        <AvisoEndereco />
        <div className={`grid gap-3 md:gap-6 ${aberta ? "grid-cols-[minmax(0,1fr)] md:grid-cols-[230px_minmax(0,1fr)]" : "grid-cols-[52px_minmax(0,1fr)]"}`}>
          <nav aria-label="Admin do Especialista" data-aberta={aberta ? "sim" : "nao"} className={aberta ? "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:w-64 max-md:overflow-y-auto max-md:bg-card max-md:p-3 max-md:shadow-2xl" : ""}>
            <ul className="sticky top-20 flex flex-col gap-1">
              <li><button type="button" aria-expanded={aberta} title={aberta ? "Recolher menu" : "Abrir menu"} onClick={() => setAberta(!aberta)} className={`${item} bg-sidebar text-sidebar-foreground`}>{aberta ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}<Rot t={aberta ? "Admin" : "Abrir menu"} /></button></li>
              {abas.map((v) => { const I = ICONES[v]; return (
                <li key={v}><button type="button" title={NOMES[v]} aria-current={aba === v ? "page" : undefined} onClick={() => { nav({ search: { aba: v } }); if (typeof window !== "undefined" && window.innerWidth < 768) setAberta(false); }} className={`${item} ${aba === v ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}><I size={18} className="shrink-0" /><Rot t={NOMES[v]} /></button></li>
              ); })}
              <li><a href="/demonstracao" title="Ver o site" className={`${item} hover:bg-muted`}><ExternalLink size={18} className="shrink-0" /><Rot t="Ver o site" /></a></li>
              <li><button type="button" title="Sair" className={`${item} hover:bg-muted`} onClick={async () => { await supabase.auth.signOut(); location.replace("/login"); }}><LogOut size={18} className="shrink-0" /><Rot t="Sair" /></button></li>
            </ul>
          </nav>
          {aberta && <button type="button" aria-label="Fechar menu" className="fixed inset-0 z-30 bg-foreground/30 md:hidden" onClick={() => setAberta(false)} />}
          <div className="min-w-0 space-y-4">
            {aba === "visao" && <VisaoGeral />}
            {aba === "mapa" && <MapaSistema />}
            {aba === "aparencia" && <><p className="text-sm text-muted-foreground">Cor do painel e modelo inicial dos novos sites ficam no fim do formulário. Nenhum site já criado muda.</p><Configuracoes /></>}
            {aba === "modelos" && <SitesProntos />}
            {aba === "sites" && <MeusSites />}
            {aba === "novo" && <NovoSite inicial={paraCriar} />}
            {aba === "solicitacoes" && <Solicitacoes onCriar={(s) => { setParaCriar(s); nav({ search: { aba: "novo" } }); }} />}
            {aba === "donos" && <><p className="text-sm text-muted-foreground">Quem administra cada site. Clique em Logins para trocar o e-mail e a senha do cliente.</p><ListaSites donos /></>}
            {aba === "demo" && <DemonstracaoAba />}
            {aba === "enviar" && <EnviarSite />}
            {aba === "config" && <Configuracoes />}
            {aba === "historico" && <HistoricoGeral />}
            {aba === "senha" && <MinhaSenha />}
          </div>
        </div>
      </main>
    </Shell>
  );
}
