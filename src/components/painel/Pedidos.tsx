import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, ChevronDown, Printer } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { imprimirPedido, type PedidoImpressao } from "@/lib/imprimir";
import { semCodigo, type ModoBarras } from "@/lib/codigos";
import { faixaFiltro, type Filtro } from "@/lib/filtroPedidos";

type Linha = { id: string; codigo: string; criado_em: string; tipo: string; cliente_nome: string; cliente_telefone: string; itens: PedidoImpressao["itens"]; total: string; extra: string[]; mensagem: string; atendido: boolean; foto_url?: string | null };

const quando = (d: string) => new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
const paraImpressao = (p: Linha): PedidoImpressao => ({ codigo: p.codigo, mensagem: p.mensagem, ag: p.tipo === "agendamento", itens: p.itens, total: p.total, extra: p.extra, cliente: p.cliente_nome, telefone: p.cliente_telefone, quando: quando(p.criado_em) });

/** Orders of one site only (RLS: agency or that site's owner). New orders arrive live; auto-print when enabled. */
export function Pedidos({ siteId, nomeSite, termica, auto, codigos = false, modoBarras = "pedido", titulo = "Pedidos" }: { siteId: string; nomeSite: string; termica: boolean; auto: boolean; codigos?: boolean; modoBarras?: ModoBarras; titulo?: string }) {
  const [lista, setLista] = useState<Linha[] | null>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const [mm, setMm] = useState<58 | 80>(() => (typeof localStorage !== "undefined" && localStorage.getItem("impressora:mm") === "58" ? 58 : 80));
  const [eans, setEans] = useState<Map<string, string>>(new Map());
  useEffect(() => {
    if (modoBarras !== "produto") return;
    supabase.from("produtos").select("nome,codigo_barras").eq("site_id", siteId).not("codigo_barras", "is", null).limit(10000)
      .then(({ data }) => setEans(new Map((data ?? []).filter((x) => x.codigo_barras?.trim()).map((x) => [x.nome, x.codigo_barras!]))));
  }, [siteId, modoBarras]);
  const comEan = (p: PedidoImpressao): PedidoImpressao => ({ ...p, itens: p.itens.map((it) => ({ ...it, ean: it.ean ?? eans.get(it.nome) ?? null })) });
  const imprimir = (p: Linha, x: 58 | 80 | "a4", silencioso = false) => {
    const pi = comEan(paraImpressao(p));
    if (modoBarras === "produto" && !silencioso) { const f = semCodigo(pi); if (f.length) toast.warning(`Sem código de barras cadastrado: ${f.join(", ")}`); }
    imprimirPedido(nomeSite, pi, x, silencioso, modoBarras);
  };
  const cfg = useRef({ termica, auto, mm, nomeSite, codigos, imprimir });
  cfg.current = { termica, auto, mm, nomeSite, codigos, imprimir };

  const [filtro, setFiltro] = useState<Filtro>({ modo: "dias", dias: 10 });
  const faixa = faixaFiltro(filtro);
  const faixaRef = useRef(faixa);
  faixaRef.current = faixa;

  useEffect(() => {
    setLista(null);
    let q = supabase.from("pedidos").select("*").eq("site_id", siteId).gte("criado_em", faixa.de);
    if (faixa.ate) q = q.lt("criado_em", faixa.ate);
    q.order("criado_em", { ascending: false }).limit(1000)
      .then(({ data }) => setLista((data as unknown as Linha[]) ?? []));
  }, [siteId, faixa.de, faixa.ate]);

  useEffect(() => {
    const ch = supabase.channel(`pedidos-${siteId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "pedidos", filter: `site_id=eq.${siteId}` }, (ev) => {
        const p = ev.new as unknown as Linha;
        if (!faixaRef.current.ate) setLista((l) => (l?.some((x) => x.id === p.id) ? l : [p, ...(l ?? [])]));
        toast.success(`Novo pedido #${p.codigo} — ${p.cliente_nome}`);
        const c = cfg.current;
        if (c.termica && c.auto) c.imprimir(p, c.mm, true);
      })
      .subscribe();
    return () => { void supabase.removeChannel(ch); };
  }, [siteId]);

  const atender = async (p: Linha) => {
    const { error } = await supabase.from("pedidos").update({ atendido: !p.atendido, atendido_em: p.atendido ? null : new Date().toISOString() }).eq("id", p.id);
    if (error) { toast.error("Não foi possível atualizar"); return; }
    setLista((l) => l?.map((x) => (x.id === p.id ? { ...x, atendido: !p.atendido } : x)) ?? null);
  };

  return (
    <section className="space-y-4 rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold">{titulo}</h2>
        {termica && (
          <label className="flex items-center gap-2 text-sm">Impressora
            <select className="h-9 rounded-md border bg-background px-2" value={mm} onChange={(e) => { const v = Number(e.target.value) as 58 | 80; setMm(v); localStorage.setItem("impressora:mm", String(v)); }}>
              <option value={80}>80mm</option><option value={58}>58mm</option>
            </select>
          </label>
        )}
      </div>
      <div className="flex flex-wrap items-end gap-2 rounded-xl border p-3 text-sm">
        <span className="w-full font-semibold">Ver pedidos de</span>
        {([["Hoje", 1], ["Últimos 10 dias", 10], ["Últimos 30 dias", 30]] as const).map(([r, d]) => (
          <Button key={d} type="button" size="sm" variant={filtro.modo === "dias" && filtro.dias === d ? "default" : "outline"} onClick={() => setFiltro({ modo: "dias", dias: d })}>{r}</Button>
        ))}
        <label className="flex flex-col gap-1">Um dia
          <input type="date" className="h-9 rounded-md border bg-background px-2" value={filtro.modo === "dia" ? filtro.dia : ""} onChange={(e) => e.target.value && setFiltro({ modo: "dia", dia: e.target.value })} />
        </label>
        <label className="flex flex-col gap-1">De
          <input type="date" className="h-9 rounded-md border bg-background px-2" value={filtro.modo === "periodo" ? filtro.de : ""} onChange={(e) => e.target.value && setFiltro({ modo: "periodo", de: e.target.value, ate: filtro.modo === "periodo" && filtro.ate >= e.target.value ? filtro.ate : e.target.value })} />
        </label>
        <label className="flex flex-col gap-1">Até
          <input type="date" className="h-9 rounded-md border bg-background px-2" value={filtro.modo === "periodo" ? filtro.ate : ""} onChange={(e) => e.target.value && setFiltro({ modo: "periodo", de: filtro.modo === "periodo" && filtro.de <= e.target.value ? filtro.de : e.target.value, ate: e.target.value })} />
        </label>
        {lista && <span className="ml-auto text-muted-foreground">{lista.length} pedido(s)</span>}
      </div>
      {termica && auto && <p role="status" className="rounded-xl bg-accent/20 p-3 text-sm">Impressão automática ligada: deixe esta tela aberta no computador ou tablet do balcão, com a impressora térmica ligada. Cada pedido novo imprime sozinho. Para não aparecer a janela de impressão, configure a térmica como impressora padrão do navegador.</p>}
      {!lista ? <p className="text-sm text-muted-foreground">Carregando…</p> : !lista.length ? <p className="text-sm text-muted-foreground">Nenhum pedido ainda. Os pedidos feitos no site aparecem aqui na hora.</p> : (
        <ul className="divide-y rounded-xl border">
          {lista.map((p) => (
            <li key={p.id} className={`p-3 text-sm ${p.atendido ? "opacity-60" : ""}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold">#{p.codigo}</span>
                <span className="text-muted-foreground">{quando(p.criado_em)}</span>
                <span className="min-w-0 flex-1 truncate font-semibold">{p.cliente_nome} · {p.cliente_telefone}</span>
                <span className="font-bold">{p.total}</span>
                {p.atendido && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-bold">Atendido</span>}
              </div>
              {p.tipo === "agendamento" && (
                <div className="mt-2 flex gap-3">
                  {p.foto_url ? <a href={p.foto_url} target="_blank" rel="noreferrer"><img src={p.foto_url} alt={`Foto enviada por ${p.cliente_nome}`} className="h-20 w-20 shrink-0 rounded-lg object-cover" /></a> : <span className="grid h-20 w-20 shrink-0 place-items-center rounded-lg bg-muted text-center text-xs text-muted-foreground">Sem foto</span>}
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold">{(p.itens ?? []).map((i) => i.nome).join(", ") || "Serviço a combinar"}</p>
                    {(p.extra ?? []).map((x) => <p key={x} className="text-muted-foreground">{x}</p>)}
                  </div>
                </div>
              )}
              <div className="mt-2 flex flex-wrap gap-2">
                <Button type="button" size="sm" variant="outline" aria-expanded={aberto === p.id} onClick={() => setAberto(aberto === p.id ? null : p.id)}><ChevronDown className={aberto === p.id ? "rotate-180" : ""} />Ver detalhes</Button>
                {(termica ? ([58, 80, "a4"] as const) : (["a4"] as const)).map((x) => <Button key={x} type="button" size="sm" variant="outline" onClick={() => imprimir(p, x)}><Printer />Imprimir {x === "a4" ? "A4" : `${x}mm`}</Button>)}
                <Button type="button" size="sm" variant={p.atendido ? "ghost" : "default"} onClick={() => atender(p)}><CheckCircle2 />{p.atendido ? "Desmarcar atendido" : "Marcar como atendido"}</Button>
              </div>
              {aberto === p.id && <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap rounded-lg bg-muted p-3 font-sans text-xs">{p.mensagem}</pre>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
