import { useEffect, useState, type ReactNode } from "react";
import { ChevronRight, FolderTree, Globe, FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { buscarTodos } from "@/lib/site/paginar";
import { categoriasComEstrutura, lerEstrutura, subcategoriasComEstrutura } from "@/lib/site/ordem";
import { pacote } from "@/lib/site/profissao";
import type { Site } from "@/lib/site/tipos";

type P = { categoria: string; subcategoria: string | null };
function Nivel({ nome, children, aberto = false }: { nome: string; children: ReactNode; aberto?: boolean }) {
  return <details open={aberto || undefined} className="group/nivel py-1"><summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-2 font-semibold hover:bg-muted"><ChevronRight size={16} className="shrink-0 transition-transform group-open/nivel:rotate-90" /><span className="break-words">{nome}</span></summary><div className="ml-4 border-l border-border pl-3">{children}</div></details>;
}
function CategoriasSite({ site }: { site: Site }) {
  const [produtos, setProdutos] = useState<P[] | null>(null);
  const [erro, setErro] = useState(false);
  useEffect(() => {
    let ativo = true;
    void buscarTodos<P>((de, ate) => supabase.from("produtos").select("categoria,subcategoria").eq("site_id", site.id).order("ordem").order("id").range(de, ate)).then((p) => { if (ativo) setProdutos(p); }).catch(() => { if (ativo) setErro(true); });
    return () => { ativo = false; };
  }, [site.id]);
  if (erro) return <p role="alert" className="py-2 text-sm text-destructive">Não foi possível carregar as categorias.</p>;
  if (!produtos) return <p className="py-2 text-sm text-muted-foreground">Carregando categorias…</p>;
  const estrutura = lerEstrutura(site.estrutura_categorias);
  const cats = categoriasComEstrutura(produtos, estrutura);
  return <>{cats.length ? cats.map((c) => <Nivel key={c} nome={c}>{subcategoriasComEstrutura(produtos, estrutura, c).map((sub) => <p key={sub} className="px-2 py-2 text-sm text-muted-foreground">{sub}</p>)}</Nivel>) : <p className="py-2 text-sm text-muted-foreground">Nenhuma categoria cadastrada.</p>}</>;
}
function SiteNo({ site }: { site: Site }) {
  const [aberto, setAberto] = useState(false);
  const base = `/s/${site.slug}`;
  const paginas = [{ nome: "Início", url: base }, { nome: site.tipo === "agendamento" ? "Agendamento" : "Pedido", url: `${base}/encomenda` }, ...(pacote(site).id === "seguranca" ? ["servicos", "orcamento", "rastrear", "privacidade", "termos"].map((p) => ({ nome: ({ servicos: "Serviços", orcamento: "Orçamento", rastrear: "Rastrear pedido", privacidade: "Privacidade", termos: "Termos" } as Record<string, string>)[p], url: `${base}/${p}` })) : [])];
  return <details className="group/site border-b border-border py-2" onToggle={(e) => setAberto(e.currentTarget.open)}><summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-2 hover:bg-muted"><ChevronRight size={18} className="shrink-0 transition-transform group-open/site:rotate-90" /><Globe size={18} className="shrink-0 text-primary" /><span className="min-w-0 break-words font-semibold">{site.nome}</span></summary>{aberto && <div className="ml-4 border-l border-border pl-3 text-sm"><Nivel nome="Páginas" aberto>{paginas.map((p) => <p key={p.url} className="flex flex-wrap items-center gap-2 px-2 py-2"><FileText size={14} className="shrink-0 text-muted-foreground" /><span>{p.nome}</span><span className="break-all text-xs text-muted-foreground">{p.url}</span></p>)}<p className="break-all px-2 py-2 text-muted-foreground">Administrador · {base}/admin</p><p className="break-all px-2 py-2 text-muted-foreground">Painel do dono · {base}/painel</p></Nivel><Nivel nome="Categorias"><CategoriasSite site={site} /></Nivel></div>}</details>;
}
export function MapaSistema() {
  const [sites, setSites] = useState<Site[] | null>(null);
  const [erro, setErro] = useState(false);
  useEffect(() => { let ativo = true; void buscarTodos<Site>((de, ate) => supabase.from("sites").select("*").order("nome").order("id").range(de, ate)).then((s) => { if (ativo) setSites(s); }).catch(() => { if (ativo) setErro(true); }); return () => { ativo = false; }; }, []);
  return <section><h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold"><FolderTree className="text-primary" />Mapa do sistema</h2>{erro ? <p role="alert" className="text-destructive">Não foi possível carregar os sites.</p> : <Nivel nome="Especialista em Sites" aberto><Nivel nome="Páginas do Especialista"><p className="px-2 py-2 text-sm">Demonstração · /demonstracao</p><p className="px-2 py-2 text-sm">Painel · /painel</p><p className="px-2 py-2 text-sm">Administrador · /admin</p></Nivel><p className="px-2 py-3 text-sm text-muted-foreground">{sites ? `${sites.length} sites` : "Carregando sites…"}</p>{sites?.map((s) => <SiteNo key={s.id} site={s} />)}</Nivel>}</section>;
}