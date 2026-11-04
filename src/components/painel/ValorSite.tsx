import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { formatarValor, lerValor, textoValor, type ValorSite } from "@/lib/site/valorSite";

type Linha = ValorSite & { site_id: string; mostrar_publico: boolean };

export function useValores() {
  return useQuery({
    queryKey: ["site_valores"],
    queryFn: async () => {
      const { data } = await supabase.from("site_valores").select("*");
      return Object.fromEntries((data ?? []).map((v) => [v.site_id, v as Linha])) as Record<string, Linha>;
    },
  });
}

/** Price line for a card. `escuro` = demo theme colours. Renders nothing without a value. */
export function SeloValor({ v, escuro = false }: { v: ValorSite | null | undefined; escuro?: boolean }) {
  const t = textoValor(v);
  if (!t) return null;
  return (
    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm">
      {t.de && <span className={`line-through ${escuro ? "text-demo-soft" : "text-muted-foreground"}`}>De {t.de}</span>}
      <b className={escuro ? "text-demo-gold" : "text-primary"}>{t.de ? `por ${t.por}` : t.por}</b>
      {t.promocional && <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${escuro ? "bg-demo-gold text-demo-bg" : "bg-primary text-primary-foreground"}`}>PROMOCIONAL</span>}
    </p>
  );
}

/** Agency-only editor section "Valor do site". Saves on its own button. */
export function EditorValor({ siteId }: { siteId: string }) {
  const qc = useQueryClient();
  const { data } = useValores();
  const atual = data?.[siteId];
  const [real, setReal] = useState(""), [promo, setPromo] = useState(""), [aPartir, setAPartir] = useState(false), [publico, setPublico] = useState(false);
  const [salvo, setSalvo] = useState(true);
  useEffect(() => { if (!data) return; setReal(formatarValor(atual?.valor_real)); setPromo(formatarValor(atual?.valor_promocional)); setAPartir(!!atual?.a_partir_de); setPublico(!!atual?.mostrar_publico); setSalvo(true); }, [data, siteId]); // eslint-disable-line react-hooks/exhaustive-deps
  const mudou = <T,>(f: (v: T) => void) => (v: T) => { f(v); setSalvo(false); };
  const salvar = async () => {
    const r = lerValor(real), p = lerValor(promo);
    if (p && (!r || p >= r)) { toast.error("O promocional precisa ser menor que o valor real."); return; }
    const { error } = await supabase.from("site_valores").upsert({ site_id: siteId, valor_real: r, valor_promocional: p, a_partir_de: aPartir, mostrar_publico: publico, atualizado_em: new Date().toISOString() });
    if (error) { toast.error("Não foi possível salvar o valor"); return; }
    setReal(formatarValor(r)); setPromo(formatarValor(p)); setSalvo(true);
    toast.success("Valor do site salvo"); qc.invalidateQueries({ queryKey: ["site_valores"] }); qc.invalidateQueries({ queryKey: ["demonstracao"] });
  };
  return (
    <div className="space-y-3 rounded-2xl border p-4">
      <h3 className="font-bold">Valor do site</h3>
      <p className="text-sm text-muted-foreground">Valor para vender este site. Não muda preço de produto, serviço nem orçamento. Só a agência vê.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label htmlFor="valor-real">Valor real (R$)</Label><Input id="valor-real" inputMode="decimal" placeholder="Ex.: 1.300,00" value={real} onChange={(e) => mudou(setReal)(e.target.value)} /></div>
        <div><Label htmlFor="valor-promo">Valor promocional (R$, opcional)</Label><Input id="valor-promo" inputMode="decimal" placeholder="Deixe vazio se não tiver" value={promo} onChange={(e) => mudou(setPromo)(e.target.value)} /></div>
      </div>
      <label className="flex items-center gap-3 text-sm"><Switch checked={aPartir} onCheckedChange={mudou(setAPartir)} />Escrever "A partir de" antes do valor (sem promocional)</label>
      <label className="flex items-center gap-3 text-sm"><Switch checked={publico} onCheckedChange={mudou(setPublico)} />Mostrar valor do site no site público</label>
      <SeloValor v={{ valor_real: lerValor(real), valor_promocional: lerValor(promo), a_partir_de: aPartir }} />
      <div className="flex items-center gap-3"><Button type="button" onClick={salvar}>Salvar valor</Button><span className="text-sm text-muted-foreground">{salvo ? "Tudo salvo" : "Alterações não salvas"}</span></div>
    </div>
  );
}
