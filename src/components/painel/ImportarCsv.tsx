import { useState } from "react";
import { toast } from "sonner";
import { Download, FileUp, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { COLUNAS, MODELO_CSV, ROTULOS, lerCsv, mapaInicial, montarPrevia, type Coluna, type LinhaPrevia } from "@/lib/csv";
import { baixarBlob } from "@/lib/exportar";

export type NovoProdutoCsv = Omit<LinhaPrevia, "n" | "erros" | "repetido" | "origem">;
export type ProdutoExistente = { nome: string; descricao?: string | null; categoria: string; subcategoria?: string | null };

/** CSV / pasted-list product import with column map, line-by-line preview and explicit confirm. Never deletes existing products. */
export function ImportarCsv({ existentes, onConfirmar }: { existentes: ProdutoExistente[]; onConfirmar: (linhas: NovoProdutoCsv[]) => Promise<void> }) {
  const [linhas, setLinhas] = useState<string[][] | null>(null);
  const [mapa, setMapa] = useState<Record<Coluna, number> | null>(null);
  const [colar, setColar] = useState("");
  const [pularRepetidos, setPularRepetidos] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [ajuste, setAjuste] = useState<Record<number, { categoria: string; subcategoria: string | null }>>({});
  const [marcados, setMarcados] = useState<Set<number>>(new Set());
  const [lote, setLote] = useState({ categoria: "", subcategoria: "" });
  const cats = [...new Set(existentes.map((e) => e.categoria).filter(Boolean))];
  const subsDe = (c: string) => [...new Set(existentes.filter((e) => e.categoria === c && e.subcategoria).map((e) => e.subcategoria as string))];

  const carregar = (texto: string) => {
    const l = lerCsv(texto);
    if (l.length < 2) { toast.error("A lista precisa ter a linha de títulos e pelo menos um produto."); return; }
    setLinhas(l); setMapa(mapaInicial(l[0]));
  };
  const cancelar = () => { setLinhas(null); setMapa(null); setColar(""); setAjuste({}); setMarcados(new Set()); };
  const previa = (linhas && mapa ? montarPrevia(linhas, mapa, existentes) : []).map((p) => {
    const a = ajuste[p.n];
    return a?.categoria ? { ...p, categoria: a.categoria, subcategoria: a.subcategoria, origem: "arquivo" as const, corrigido: true } : { ...p, corrigido: false };
  });
  const semCerteza = previa.filter((p) => !p.erros.length && !p.categoria).length;
  const validas = previa.filter((p) => !p.erros.length && p.categoria && !(pularRepetidos && p.repetido));
  const corrigir = (ns: number[], categoria: string, subcategoria: string | null) => setAjuste((a) => { const n = { ...a }; ns.forEach((k) => { n[k] = { categoria, subcategoria }; }); return n; });
  const comErro = previa.filter((p) => p.erros.length).length;
  const repetidos = previa.filter((p) => p.repetido && !p.erros.length).length;

  const confirmar = async () => {
    if (!validas.length) return;
    setSalvando(true);
    try {
      if (semCerteza) { toast.error("Escolha a categoria dos produtos marcados como sem certeza antes de confirmar."); setSalvando(false); return; }
      await onConfirmar(validas.map(({ n: _n, erros: _e, repetido: _r, origem: _o, corrigido: _c, ...r }) => r));
      toast.success(`${validas.length} produto(s) importado(s)`); cancelar();
    } catch (e) { toast.error(e instanceof Error ? e.message : "Falha ao importar"); }
    finally { setSalvando(false); }
  };

  return (
    <section className="space-y-3 rounded-2xl border bg-card p-4" aria-label="Importar produtos">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display font-bold">Importar produtos (CSV ou lista colada)</h3>
        <Button type="button" size="sm" variant="outline" onClick={() => baixarBlob(new Blob(["\uFEFF" + MODELO_CSV], { type: "text/csv;charset=utf-8" }), "modelo-produtos.csv")}><Download />Baixar modelo</Button>
      </div>
      {!linhas ? (<>
        <p className="text-sm text-muted-foreground">Traga a lista do sistema do cliente (ERP, PDV ou planilha). Nada é salvo antes de você conferir a prévia e confirmar. Produtos que já existem nunca são apagados.</p>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed p-4 text-sm font-semibold hover:bg-muted">
          <FileUp size={18} />Enviar arquivo CSV
          <input type="file" accept=".csv,.txt,text/csv" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) carregar(await f.text()); e.target.value = ""; }} />
        </label>
        <Textarea aria-label="Colar lista" rows={4} placeholder="Ou cole aqui a lista copiada da planilha ou do sistema (com a linha de títulos)" value={colar} onChange={(e) => setColar(e.target.value)} />
        <Button type="button" size="sm" disabled={!colar.trim()} onClick={() => carregar(colar)}>Ver prévia da lista colada</Button>
      </>) : (<>
        <div>
          <p className="text-sm font-semibold">Qual coluna do arquivo é cada campo?</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {COLUNAS.map((c) => (
              <label key={c} className="flex items-center gap-2 text-sm">
                <span className="w-36 shrink-0">{ROTULOS[c]}{c === "nome" || c === "preco" || c === "categoria" ? "*" : ""}</span>
                <select className="h-9 min-w-0 flex-1 rounded-md border bg-background px-2" value={mapa![c]} onChange={(e) => setMapa({ ...mapa!, [c]: Number(e.target.value) })}>
                  <option value={-1}>— não usar —</option>
                  {linhas[0].map((h, i) => <option key={i} value={i}>{h || `Coluna ${i + 1}`}</option>)}
                </select>
              </label>
            ))}
          </div>
        </div>
        <p role="status" className="text-sm"><b className="text-amber-600">{semCerteza}</b> sem certeza (escolha a categoria) · <b>{previa.length}</b> linhas · <b className="text-destructive">{comErro}</b> com erro (não serão salvas) · <b>{repetidos}</b> com nome repetido</p>
        {repetidos > 0 && <label className="flex items-center gap-2 text-sm"><Checkbox checked={pularRepetidos} onCheckedChange={(v) => setPularRepetidos(!!v)} />Pular os que já existem ou se repetem (recomendado). Desmarque para adicionar mesmo assim.</label>}
        <div className="max-h-80 overflow-auto rounded-xl border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-muted"><tr><th className="px-2 py-1.5"><span className="sr-only">Marcar</span></th>{["Linha", "Nome", "Preço", "Promo", "Unid.", "Categoria e subcategoria", "Situação"].map((h) => <th key={h} className="px-2 py-1.5">{h}</th>)}</tr></thead>
            <tbody>{previa.map((p) => (
              <tr key={p.n} className={`border-t ${p.erros.length ? "bg-destructive/10" : !p.categoria ? "bg-amber-400/25" : p.repetido ? "bg-accent/20" : ""}`}>
                <td className="px-2 py-1"><Checkbox aria-label={`Marcar linha ${p.n}`} checked={marcados.has(p.n)} onCheckedChange={(v) => setMarcados((m) => { const n = new Set(m); if (v) n.add(p.n); else n.delete(p.n); return n; })} /></td>
                <td className="px-2 py-1">{p.n}</td><td className="px-2 py-1">{p.nome}</td><td className="px-2 py-1">{p.erros.some((e) => e.startsWith("Preço") || e === "Sem preço") ? "—" : p.preco.toFixed(2).replace(".", ",")}</td>
                <td className="px-2 py-1">{p.preco_promocional?.toFixed(2).replace(".", ",") ?? ""}</td><td className="px-2 py-1">{p.unidade ?? ""}</td><td className="px-2 py-1">
                  <div className="flex min-w-[220px] gap-1">
                    <input aria-label={`Categoria da linha ${p.n}`} list="imp-cats" className="h-8 w-1/2 rounded border bg-background px-1" value={p.categoria} placeholder="Escolher…" onChange={(e) => corrigir([p.n], e.target.value, null)} />
                    <input aria-label={`Subcategoria da linha ${p.n}`} list={`imp-sub-${p.n}`} className="h-8 w-1/2 rounded border bg-background px-1" value={p.subcategoria ?? ""} placeholder="(nenhuma)" disabled={!p.categoria} onChange={(e) => corrigir([p.n], p.categoria, e.target.value || null)} />
                    <datalist id={`imp-sub-${p.n}`}>{subsDe(p.categoria).map((x) => <option key={x} value={x} />)}</datalist>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{p.corrigido ? "corrigido" : p.origem === "sugestao" ? "sugerido" : p.origem === "arquivo" ? "do arquivo" : ""}</span>
                </td>
                <td className="px-2 py-1 font-semibold">{p.erros.length ? <span className="text-destructive">{p.erros.join(" · ")}</span> : !p.categoria ? <span className="text-amber-700 dark:text-amber-300">Sem certeza</span> : p.repetido ? "Nome repetido" : "OK"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <datalist id="imp-cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
        <div className="flex flex-wrap items-end gap-2 rounded-xl border p-3 text-sm">
          <span className="w-full font-semibold">Corrigir vários de uma vez ({marcados.size} marcados)</span>
          <input aria-label="Categoria para os marcados" list="imp-cats" className="h-9 rounded-md border bg-background px-2" placeholder="Categoria" value={lote.categoria} onChange={(e) => setLote({ categoria: e.target.value, subcategoria: "" })} />
          <input aria-label="Subcategoria para os marcados" list="imp-sub-lote" className="h-9 rounded-md border bg-background px-2" placeholder="Subcategoria (opcional)" value={lote.subcategoria} onChange={(e) => setLote({ ...lote, subcategoria: e.target.value })} />
          <datalist id="imp-sub-lote">{subsDe(lote.categoria).map((x) => <option key={x} value={x} />)}</datalist>
          <Button type="button" size="sm" variant="outline" disabled={!marcados.size || !lote.categoria.trim()} onClick={() => { corrigir([...marcados], lote.categoria.trim(), lote.subcategoria.trim() || null); setMarcados(new Set()); }}>Aplicar aos marcados</Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setMarcados(new Set(previa.filter((p) => !p.categoria).map((p) => p.n)))}>Marcar os sem certeza</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={confirmar} disabled={salvando || !validas.length || semCerteza > 0} className="bg-accent text-accent-foreground hover:bg-accent/90">{salvando && <Loader2 className="animate-spin" />}Confirmar e salvar {validas.length} produto(s)</Button>
          <Button type="button" variant="outline" onClick={cancelar} disabled={salvando}><X />Cancelar</Button>
        </div>
      </>)}
    </section>
  );
}
