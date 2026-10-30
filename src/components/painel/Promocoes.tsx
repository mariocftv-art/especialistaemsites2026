import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { brl, img, type Produto } from "@/lib/site/tipos";
import { diferenca, hojeSP, norm, promoVale, type Promocao } from "@/lib/site/promocoes";

const MENSAGENS = ["Só hoje!", "Oferta do dia!", "Promoção relâmpago!", "Aproveite!"];

/** "Promoções do Dia" tab: saved straight to the database; the product's real price is never touched. */
export function Promocoes({ siteId, produtos }: { siteId: string; produtos: Produto[] }) {
  const [lista, setLista] = useState<Promocao[] | null>(null);
  const [busca, setBusca] = useState("");
  const [escolhido, setEscolhido] = useState<Produto | null>(null);
  const [valor, setValor] = useState("");
  const [msg, setMsg] = useState("Só hoje!");
  const hoje = hojeSP();
  const [inicio, setInicio] = useState(hoje);
  const [fim, setFim] = useState(hoje);
  const [salvando, setSalvando] = useState(false);

  const carregar = async () => {
    const { data, error } = await supabase.from("promocoes").select("*").eq("site_id", siteId).order("criado_em", { ascending: false });
    if (error) toast.error("Não foi possível carregar as promoções"); else setLista(data.map((x) => ({ ...x, preco_promo: Number(x.preco_promo) })));
  };
  useEffect(() => { carregar(); }, [siteId]); // eslint-disable-line react-hooks/exhaustive-deps

  const achados = useMemo(() => {
    const t = norm(busca); if (t.length < 2) return [];
    return produtos.filter((p) => norm(p.nome).includes(t)).slice(0, 8);
  }, [busca, produtos]);
  const porNome = useMemo(() => new Map(produtos.map((p) => [norm(p.nome), p])), [produtos]);
  const v = Number(valor.replace(",", "."));
  const real = escolhido ? Number(escolhido.preco) : 0;
  const valido = !!escolhido && v > 0 && v < real && inicio <= fim;

  const criar = async () => {
    if (!escolhido || !valido) return;
    setSalvando(true);
    const { error } = await supabase.from("promocoes").insert({ site_id: siteId, produto_nome: escolhido.nome, preco_promo: v, mensagem: msg.trim(), inicio, fim, ativa: true });
    setSalvando(false);
    if (error) { toast.error("Não foi possível salvar a promoção"); return; }
    toast.success("Promoção salva"); setEscolhido(null); setBusca(""); setValor(""); carregar();
  };
  const alternar = async (pr: Promocao, ativa: boolean) => {
    const { error } = await supabase.from("promocoes").update({ ativa }).eq("id", pr.id);
    if (error) toast.error("Não foi possível mudar"); else carregar();
  };
  const tirar = async (pr: Promocao) => {
    if (!confirm(`Tirar a promoção de "${pr.produto_nome}"? O produto continua na loja com o valor real.`)) return;
    const { error } = await supabase.from("promocoes").delete().eq("id", pr.id);
    if (error) toast.error("Não foi possível tirar"); else { toast.success("Promoção tirada"); carregar(); }
  };

  return (
    <div className="space-y-4">
      <section className="space-y-3 rounded-2xl border bg-card p-5">
        <h2 className="font-display text-lg font-bold">Nova promoção</h2>
        <p className="text-sm text-muted-foreground">O valor real do produto não muda. A promoção aparece no carrossel do site só nas datas escolhidas e some sozinha quando acaba.</p>
        <div><Label htmlFor="promo-busca">1. Digite o nome do produto</Label>
          <Input id="promo-busca" className="mt-1" placeholder="Ex.: Alcatra" value={busca} onChange={(e) => { setBusca(e.target.value); setEscolhido(null); }} /></div>
        {!escolhido && achados.length > 0 && (
          <ul className="divide-y rounded-xl border">
            {achados.map((p) => (
              <li key={p.id}><button type="button" className="flex w-full items-center gap-3 p-2 text-left hover:bg-muted" onClick={() => { setEscolhido(p); setBusca(p.nome); }}>
                <span className="h-10 w-10 shrink-0 overflow-hidden rounded bg-white">{p.foto_url && <img src={img(p.foto_url)} alt="" className="h-full w-full object-contain" />}</span>
                <span className="min-w-0 flex-1 truncate text-sm">{p.nome}<span className="block text-xs text-muted-foreground">{p.categoria}</span></span>
                <b className="text-sm">{brl(Number(p.preco))}</b></button></li>
            ))}
          </ul>
        )}
        {escolhido && (<>
          <div className="flex items-center gap-3 rounded-xl border p-3">
            <span className="h-16 w-16 shrink-0 overflow-hidden rounded bg-white">{escolhido.foto_url && <img src={img(escolhido.foto_url)} alt="" className="h-full w-full object-contain" />}</span>
            <div className="min-w-0 text-sm"><b className="block">{escolhido.nome}</b>{escolhido.categoria}{escolhido.subcategoria ? ` · ${escolhido.subcategoria}` : ""}<span className="block">Valor real: <b>{brl(real)}</b></span></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><Label htmlFor="promo-valor">2. Valor de promoção (R$)</Label><Input id="promo-valor" inputMode="decimal" className="mt-1" placeholder="Ex.: 49,90" value={valor} onChange={(e) => setValor(e.target.value)} />
              {v > 0 && (v < real ? <p className="mt-1 text-sm">Diferença: <b>{brl(diferenca(real, v).valor)}</b> ({diferenca(real, v).pct}% menos)</p> : <p className="mt-1 text-sm text-destructive">O valor de promoção precisa ser menor que o valor real.</p>)}</div>
            <div><Label htmlFor="promo-msg">3. Mensagem da promoção</Label><Input id="promo-msg" className="mt-1" maxLength={60} value={msg} onChange={(e) => setMsg(e.target.value)} />
              <div className="mt-1 flex flex-wrap gap-1">{MENSAGENS.map((m) => <button key={m} type="button" onClick={() => setMsg(m)} className="rounded-full border px-2 py-0.5 text-xs hover:bg-muted">{m}</button>)}</div></div>
            <div><Label htmlFor="promo-ini">4. Começa em</Label><Input id="promo-ini" type="date" className="mt-1" value={inicio} onChange={(e) => setInicio(e.target.value)} /></div>
            <div><Label htmlFor="promo-fim">Termina em</Label><Input id="promo-fim" type="date" className="mt-1" value={fim} onChange={(e) => setFim(e.target.value)} />
              {inicio > fim && <p className="mt-1 text-sm text-destructive">A data final precisa ser igual ou depois da inicial.</p>}</div>
          </div>
          <Button type="button" onClick={criar} disabled={!valido || salvando} className="bg-accent text-accent-foreground hover:bg-accent/90">{salvando ? <Loader2 className="animate-spin" /> : <Plus />}Salvar promoção</Button>
        </>)}
      </section>
      <section className="space-y-2 rounded-2xl border bg-card p-5">
        <h2 className="font-display text-lg font-bold">Promoções cadastradas</h2>
        {!lista ? <p className="text-sm text-muted-foreground">Carregando…</p> : !lista.length ? <p className="text-sm text-muted-foreground">Nenhuma promoção ainda.</p> : lista.map((pr) => {
          const p = porNome.get(norm(pr.produto_nome));
          const noAr = p ? promoVale(pr, Number(p.preco), hoje) : false;
          const status = !p ? "Produto não encontrado" : !pr.ativa ? "Desligada" : hoje > pr.fim ? "Encerrada" : hoje < pr.inicio ? "Agendada" : noAr ? "No ar hoje" : "Valor maior que o real";
          return (
            <div key={pr.id} className="flex flex-wrap items-center gap-3 rounded-xl border p-3 text-sm">
              <div className="min-w-0 flex-1"><b>{pr.produto_nome}</b> — {p && <span className="line-through opacity-70">{brl(Number(p.preco))}</span>} <b>{brl(pr.preco_promo)}</b>
                <span className="block text-xs text-muted-foreground">"{pr.mensagem}" · {pr.inicio.split("-").reverse().join("/")} a {pr.fim.split("-").reverse().join("/")} · <b>{status}</b></span></div>
              <label className="flex items-center gap-2"><Switch checked={pr.ativa} onCheckedChange={(x) => alternar(pr, x)} aria-label="Ligar ou desligar promoção" />Ligada</label>
              <Button type="button" size="icon" variant="ghost" aria-label={`Tirar promoção de ${pr.produto_nome}`} onClick={() => tirar(pr)}><Trash2 /></Button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
