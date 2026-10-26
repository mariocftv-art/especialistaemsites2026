import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, ExternalLink, Send } from "lucide-react";
import { waLink } from "@/lib/site/tipos";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

type Cfg = { ativa: boolean; titulo: string; titulo_vantagens: string; titulo_como: string; titulo_inclui: string; titulo_final: string; subtitulo: string; assinatura: string; texto_valores: string; texto_planos: string; whatsapp: string };
type Item = { id: string; site_id: string; ordem: number; estilo: string };

export const MAX_DEMO = 10;
export const MSG_LIMITE = "A demonstração aceita até 10 sites. Remova um site para adicionar outro.";
const sel = "h-11 rounded-md border bg-background px-3";

/** Single source of truth for both the Demonstração tab and the editor switch: table demonstracao_sites. */
function useItensDemo() {
  const qc = useQueryClient();
  const itens = useQuery({ queryKey: ["demo-itens"], queryFn: async () => ((await supabase.from("demonstracao_sites").select("*").order("ordem")).data ?? []) as Item[] });
  const recarregar = () => { qc.invalidateQueries({ queryKey: ["demo-itens"] }); qc.invalidateQueries({ queryKey: ["demonstracao"] }); };
  const erro = (e: { message: string } | null) => { if (e) { toast.error(e.message.includes("até 10") ? MSG_LIMITE : e.message); return true; } return false; };
  const lista = itens.data ?? [];
  const adicionar = async (site_id: string, estilo = "outro") => {
    if (lista.some((x) => x.site_id === site_id)) return;
    if (lista.length >= MAX_DEMO) { toast.error(MSG_LIMITE); return; }
    if (!erro((await supabase.from("demonstracao_sites").insert({ site_id, estilo, ordem: (lista.at(-1)?.ordem ?? 0) + 1 })).error)) recarregar();
  };
  const remover = async (site_id: string) => { if (!erro((await supabase.from("demonstracao_sites").delete().eq("site_id", site_id)).error)) recarregar(); };
  const estilo = async (id: string, v: string) => { if (!erro((await supabase.from("demonstracao_sites").update({ estilo: v }).eq("id", id)).error)) recarregar(); };
  return { lista, carregando: itens.isLoading, adicionar, remover, estilo, recarregar };
}

function SeletorEstilo({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select aria-label="Estilo" className={sel} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="feminino">Feminino</option><option value="masculino">Masculino</option><option value="outro">Outro</option>
    </select>
  );
}

/** Agency-only switch shown in the site editor's Publicação tab. */
export function ChaveDemonstracao({ siteId }: { siteId: string }) {
  const d = useItensDemo();
  const item = d.lista.find((x) => x.site_id === siteId);
  const [est, setEst] = useState("outro");
  useEffect(() => { if (item) setEst(item.estilo); }, [item?.estilo]);
  return (
    <div className="space-y-2 rounded-xl border p-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-3 text-sm font-semibold">
          <Switch aria-label="Mostrar na demonstração para cliente" disabled={d.carregando} checked={!!item} onCheckedChange={(v) => (v ? d.adicionar(siteId, est) : d.remover(siteId))} />
          Mostrar na demonstração para cliente
        </label>
        <SeletorEstilo value={est} onChange={(v) => { setEst(v); if (item) d.estilo(item.id, v); }} />
      </div>
      <p className="text-xs text-muted-foreground">{d.lista.length}/{MAX_DEMO} sites na demonstração.</p>
    </div>
  );
}

/** Agency-only tab: controls the public /demonstracao page. */
export function DemonstracaoAba() {
  const qc = useQueryClient();
  const cfg = useQuery({ queryKey: ["demo-cfg"], queryFn: async () => (await supabase.from("demonstracao").select("*").eq("id", 1).single()).data });
  const sites = useQuery({ queryKey: ["demo-sites"], queryFn: async () => (await supabase.from("sites").select("id,nome,nicho,tipo_card").order("nome")).data ?? [] });
  const d = useItensDemo();
  const conf = useQuery({ queryKey: ["demo-endereco"], queryFn: async () => (await supabase.from("configuracoes").select("endereco_publico").eq("id", 1).maybeSingle()).data });
  const base = (conf.data?.endereco_publico || "https://especialistaemsites2026.lovable.app").replace(/\/+$/, "");
  const linkDemo = `${base}/demonstracao`;
  const [f, setF] = useState<Cfg | null>(null);
  useEffect(() => { if (cfg.data) setF(cfg.data); }, [cfg.data]);

  const salvar = async () => {
    if (!f) return;
    const { error } = await supabase.from("demonstracao").update({ ...f, whatsapp: f.whatsapp.replace(/\D/g, "") }).eq("id", 1);
    if (error) toast.error(error.message); else { toast.success("Demonstração salva"); qc.invalidateQueries({ queryKey: ["demo-cfg"] }); }
  };
  const lista = d.lista;
  const mover = async (i: number, dir: -1 | 1) => {
    const a = lista[i], b = lista[i + dir]; if (!a || !b) return;
    await supabase.from("demonstracao_sites").update({ ordem: b.ordem }).eq("id", a.id);
    await supabase.from("demonstracao_sites").update({ ordem: a.ordem === b.ordem ? a.ordem + dir : a.ordem }).eq("id", b.id);
    d.recarregar();
  };
  const nome = (id: string) => sites.data?.find((s) => s.id === id);
  const fora = (sites.data ?? []).filter((s) => !lista.some((x) => x.site_id === s.id));

  if (!f) return <p className="text-muted-foreground">Carregando…</p>;
  return (
    <div className="space-y-6">
    <a href={waLink("", `Olá! Veja os sites prontos da Link MR Store e escolha o modelo que você quer para o seu negócio: ${linkDemo}`)} target="_blank" rel="noopener noreferrer"
      className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-lg font-bold text-primary-foreground"><Send size={20} />Enviar demonstração para cliente no WhatsApp</a>
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="space-y-4 rounded-2xl border bg-card p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Página pública</h2>
          <a href="/demonstracao" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm underline"><ExternalLink size={14} />Abrir /demonstracao</a>
        </div>
        <label className="flex items-center gap-3"><Switch checked={f.ativa} onCheckedChange={(v) => setF({ ...f, ativa: v })} />Demonstração ligada</label>
        <div><Label htmlFor="dt">Título</Label><Input id="dt" className="mt-1 h-11" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} /></div>
        <div><Label htmlFor="ds">Subtítulo</Label><Textarea id="ds" rows={2} className="mt-1" value={f.subtitulo} onChange={(e) => setF({ ...f, subtitulo: e.target.value })} /></div>
        <div><Label htmlFor="da">Assinatura</Label><Input id="da" className="mt-1 h-11" value={f.assinatura} onChange={(e) => setF({ ...f, assinatura: e.target.value })} /></div>
        <div className="rounded-xl border border-primary/40 p-4 space-y-3"><p className="font-bold">Valores e planos</p><p className="text-xs text-muted-foreground">Só aparecem na página quando você preencher. Nada é preenchido sozinho.</p><div><Label htmlFor="dv">Texto de valores</Label><Textarea id="dv" rows={3} className="mt-1" value={f.texto_valores} onChange={(e) => setF({ ...f, texto_valores: e.target.value })} /></div>
        <div><Label htmlFor="dp">Texto de planos</Label><Textarea id="dp" rows={3} className="mt-1" value={f.texto_planos} onChange={(e) => setF({ ...f, texto_planos: e.target.value })} /><p className="mt-1 text-xs text-muted-foreground">Vazios: a página mostra só "Consultar valores e planos", que abre o WhatsApp.</p></div></div>
        <div><Label htmlFor="dw">WhatsApp que recebe os pedidos</Label><Input id="dw" className="mt-1 h-11" value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} /></div>
        <div><Label htmlFor="t1">Título das vantagens</Label><Input id="t1" className="mt-1 h-11" value={f.titulo_vantagens} onChange={(e) => setF({ ...f, titulo_vantagens: e.target.value })} /></div>
        <div><Label htmlFor="t2">Título de como funciona</Label><Input id="t2" className="mt-1 h-11" value={f.titulo_como} onChange={(e) => setF({ ...f, titulo_como: e.target.value })} /></div>
        <div><Label htmlFor="t3">Título do que vem no site</Label><Input id="t3" className="mt-1 h-11" value={f.titulo_inclui} onChange={(e) => setF({ ...f, titulo_inclui: e.target.value })} /></div>
        <div><Label htmlFor="t4">Título do chamado final</Label><Input id="t4" className="mt-1 h-11" value={f.titulo_final} onChange={(e) => setF({ ...f, titulo_final: e.target.value })} /></div>
        <Button onClick={salvar}>Salvar textos</Button>
      </section>
      <section className="space-y-4 rounded-2xl border bg-card p-6">
        <h2 className="text-xl font-bold">Sites da demonstração ({lista.length}/{MAX_DEMO})</h2>
        <p className="text-sm text-muted-foreground">Escolha de 1 a 10 sites para a demonstração. Os outros você acrescenta conforme for criando novos sites no Especialista.</p>
        <ol className="space-y-3">
          {lista.map((it, i) => (
            <li key={it.id} className="rounded-xl border p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-6 font-bold">{i + 1}</span>
                <span className="min-w-0 flex-1 font-semibold">{nome(it.site_id)?.nome}{nome(it.site_id)?.tipo_card === "externo" ? " (externo)" : ""}</span>
                <SeletorEstilo value={it.estilo} onChange={(v) => d.estilo(it.id, v)} />
                <Button size="icon" variant="outline" aria-label="Subir" disabled={i === 0} onClick={() => mover(i, -1)}><ArrowUp /></Button>
                <Button size="icon" variant="outline" aria-label="Descer" disabled={i === lista.length - 1} onClick={() => mover(i, 1)}><ArrowDown /></Button>
                <a className="inline-flex h-10 items-center gap-1 rounded-md border px-3 text-sm font-semibold" target="_blank" rel="noopener noreferrer" href={waLink("", `Olá! Veja este modelo de site da Link MR Store: ${nome(it.site_id)?.nome ?? ""} — ${nome(it.site_id)?.tipo_card === "externo" ? linkDemo : `${linkDemo}/${it.id}`}`)}><Send size={14} />Enviar este modelo</a>
                <Button variant="outline" onClick={() => d.remover(it.site_id)}>Remover da demonstração</Button>
              </div>
              <p className="ml-8 mt-1 text-xs text-muted-foreground">{nome(it.site_id)?.nicho}</p>
            </li>
          ))}
        </ol>
        {fora.length > 0 && <h3 className="pt-2 font-bold">Outros sites</h3>}
        <ul className="space-y-2">
          {fora.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-2 rounded-xl border p-3">
              <span className="min-w-0 flex-1">{s.nome}{s.tipo_card === "externo" ? " (externo)" : ""}</span>
              <Button onClick={() => d.adicionar(s.id)}>Adicionar à demonstração</Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
    </div>
  );
}
