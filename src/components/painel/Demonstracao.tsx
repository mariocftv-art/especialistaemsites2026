import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, ExternalLink, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

type Cfg = { ativa: boolean; titulo: string; subtitulo: string; assinatura: string; texto_valores: string; texto_planos: string; whatsapp: string };

/** Agency-only tab: controls the public /demonstracao page. */
export function DemonstracaoAba() {
  const qc = useQueryClient();
  const cfg = useQuery({ queryKey: ["demo-cfg"], queryFn: async () => (await supabase.from("demonstracao").select("*").eq("id", 1).single()).data });
  const itens = useQuery({ queryKey: ["demo-itens"], queryFn: async () => (await supabase.from("demonstracao_sites").select("*").order("ordem")).data ?? [] });
  const sites = useQuery({ queryKey: ["demo-sites"], queryFn: async () => (await supabase.from("sites").select("id,nome,nicho,tipo_card").order("nome")).data ?? [] });
  const [f, setF] = useState<Cfg | null>(null);
  const [novo, setNovo] = useState("");
  useEffect(() => { if (cfg.data) setF(cfg.data); }, [cfg.data]);
  const recarregar = () => { qc.invalidateQueries({ queryKey: ["demo-itens"] }); qc.invalidateQueries({ queryKey: ["demonstracao"] }); };
  const erro = (e: { message: string } | null) => { if (e) { toast.error(e.message); return true; } return false; };

  const salvar = async () => {
    if (!f) return;
    const { error } = await supabase.from("demonstracao").update({ ...f, whatsapp: f.whatsapp.replace(/\D/g, "") }).eq("id", 1);
    if (!erro(error)) { toast.success("Demonstração salva"); qc.invalidateQueries({ queryKey: ["demo-cfg"] }); }
  };
  const lista = itens.data ?? [];
  const adicionar = async () => {
    if (!novo) return;
    const { error } = await supabase.from("demonstracao_sites").insert({ site_id: novo, ordem: (lista.at(-1)?.ordem ?? 0) + 1 });
    if (!erro(error)) { setNovo(""); recarregar(); }
  };
  const trocar = async (id: string, site_id: string) => { if (!erro((await supabase.from("demonstracao_sites").update({ site_id }).eq("id", id)).error)) recarregar(); };
  const estilo = async (id: string, v: string) => { if (!erro((await supabase.from("demonstracao_sites").update({ estilo: v }).eq("id", id)).error)) recarregar(); };
  const remover = async (id: string) => { if (!erro((await supabase.from("demonstracao_sites").delete().eq("id", id)).error)) recarregar(); };
  const mover = async (i: number, d: -1 | 1) => {
    const a = lista[i], b = lista[i + d]; if (!a || !b) return;
    await supabase.from("demonstracao_sites").update({ ordem: b.ordem }).eq("id", a.id);
    await supabase.from("demonstracao_sites").update({ ordem: a.ordem === b.ordem ? a.ordem + d : a.ordem }).eq("id", b.id);
    recarregar();
  };
  const usados = new Set(lista.map((x) => x.site_id));
  const nome = (id: string) => sites.data?.find((s) => s.id === id);
  const sel = "h-11 rounded-md border bg-background px-3";

  if (!f) return <p className="text-muted-foreground">Carregando…</p>;
  return (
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
        <div><Label htmlFor="dv">Texto de valores</Label><Textarea id="dv" rows={3} className="mt-1" value={f.texto_valores} onChange={(e) => setF({ ...f, texto_valores: e.target.value })} /></div>
        <div><Label htmlFor="dp">Texto de planos</Label><Textarea id="dp" rows={3} className="mt-1" value={f.texto_planos} onChange={(e) => setF({ ...f, texto_planos: e.target.value })} /><p className="mt-1 text-xs text-muted-foreground">Vazios: a página mostra "Consultar valores e planos".</p></div>
        <div><Label htmlFor="dw">WhatsApp que recebe os pedidos</Label><Input id="dw" className="mt-1 h-11" value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} /></div>
        <Button onClick={salvar}>Salvar textos</Button>
      </section>
      <section className="space-y-4 rounded-2xl border bg-card p-6">
        <h2 className="text-xl font-bold">Sites da demonstração ({lista.length}/6)</h2>
        <ol className="space-y-3">
          {lista.map((it, i) => (
            <li key={it.id} className="rounded-xl border p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-6 font-bold">{i + 1}</span>
                <select aria-label="Site" className={`${sel} min-w-0 flex-1`} value={it.site_id} onChange={(e) => trocar(it.id, e.target.value)}>
                  {(sites.data ?? []).filter((s) => s.id === it.site_id || !usados.has(s.id)).map((s) => <option key={s.id} value={s.id}>{s.nome}{s.tipo_card === "externo" ? " (externo)" : ""}</option>)}
                </select>
                <select aria-label="Estilo" className={sel} value={it.estilo} onChange={(e) => estilo(it.id, e.target.value)}>
                  <option value="feminino">Feminino</option><option value="masculino">Masculino</option><option value="outro">Outro</option>
                </select>
                <Button size="icon" variant="outline" aria-label="Subir" disabled={i === 0} onClick={() => mover(i, -1)}><ArrowUp /></Button>
                <Button size="icon" variant="outline" aria-label="Descer" disabled={i === lista.length - 1} onClick={() => mover(i, 1)}><ArrowDown /></Button>
                <Button size="icon" variant="outline" aria-label="Tirar da demonstração" onClick={() => remover(it.id)}><Trash2 /></Button>
              </div>
              <p className="ml-8 mt-1 text-xs text-muted-foreground">{nome(it.site_id)?.nicho}</p>
            </li>
          ))}
        </ol>
        {lista.length < 6 && (
          <div className="flex gap-2">
            <select aria-label="Adicionar site" className={`${sel} min-w-0 flex-1`} value={novo} onChange={(e) => setNovo(e.target.value)}>
              <option value="">Escolher site…</option>
              {(sites.data ?? []).filter((s) => !usados.has(s.id)).map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}
            </select>
            <Button onClick={adicionar} disabled={!novo}>Adicionar</Button>
          </div>
        )}
      </section>
    </div>
  );
}
