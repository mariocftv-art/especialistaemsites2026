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
/** What really happened, counted from the database after saving. */
export type ResultadoImportacao = { entraram: number; ignorados: { linha: number; nome: string; motivo: string }[]; erros: { linha?: number; nome: string; motivo: string }[]; totalNoSite: number; fotos?: { total: number; falhas: string[] } };

/** CSV / pasted-list product import with column map, line-by-line preview and explicit confirm. Never deletes existing products. */
export function ImportarCsv({ existentes, onConfirmar, siteId, onDepois }: { existentes: ProdutoExistente[]; onConfirmar: (linhas: NovoProdutoCsv[]) => Promise<Pick<ResultadoImportacao, "entraram" | "erros" | "totalNoSite">>; siteId?: string; onDepois?: () => void | Promise<void> }) {
  const [resultado, setResultado] = useState<ResultadoImportacao | null>(null);
  const [fotoProg, setFotoProg] = useState<string | null>(null);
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
    if (semCerteza) { toast.error("Escolha a categoria dos produtos marcados como sem certeza antes de confirmar."); return; }
    setSalvando(true);
    const ignorados = previa.filter((p) => !p.erros.length && p.repetido && pularRepetidos).map((p) => ({ linha: p.n, nome: p.nome, motivo: "Já existe um produto com esse nome" }));
    const errosLinha = previa.filter((p) => p.erros.length).map((p) => ({ linha: p.n, nome: p.nome || "(sem nome)", motivo: p.erros.join(" · ") }));
    try {
      const r = await onConfirmar(validas.map(({ n: _n, erros: _e, repetido: _r, origem: _o, corrigido: _c, ...r }) => r));
      const res: ResultadoImportacao = { ...r, ignorados, erros: [...errosLinha, ...r.erros] };
      setResultado(res); cancelar();
      if (res.entraram > 0) toast.success(`${res.entraram} produto(s) gravado(s) no site`); else toast.error("Nenhum produto entrou no site. Veja o motivo abaixo.");
      if (res.entraram > 0 && siteId) {
        const { fotosParaSemFoto } = await import("@/lib/importacao");
        const f = await fotosParaSemFoto(siteId, (a, t) => setFotoProg(t ? `Criando fotos dos produtos: ${a} de ${t}…` : null));
        setFotoProg(null);
        setResultado({ ...res, fotos: f });
      }
      await onDepois?.();
    } catch (e) {
      setResultado({ entraram: 0, ignorados, erros: [...errosLinha, { nome: "Todos", motivo: e instanceof Error ? e.message : "Falha ao salvar no banco" }], totalNoSite: -1 });
      toast.error("Nenhum produto foi salvo. Veja o motivo abaixo.");
    } finally { setSalvando(false); setFotoProg(null); }
  };

  return (
    <section className="space-y-3 rounded-2xl border bg-card p-4" aria-label="Importar produtos">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display font-bold">Importar produtos (CSV ou lista colada)</h3>
        <Button type="button" size="sm" variant="outline" onClick={() => baixarBlob(new Blob(["\uFEFF" + MODELO_CSV], { type: "text/csv;charset=utf-8" }), "modelo-produtos.csv")}><Download />Baixar modelo</Button>
      </div>
      {fotoProg && <p role="status" className="flex items-center gap-2 rounded-xl border p-3 text-sm font-semibold"><Loader2 className="animate-spin" size={16} />{fotoProg} Não feche esta tela.</p>}
      {resultado && (
        <div role="alert" className={`space-y-2 rounded-xl border-2 p-3 text-sm ${resultado.entraram > 0 ? "border-primary/50" : "border-destructive bg-destructive/10"}`}>
          <p className="text-base font-bold">{resultado.entraram > 0 ? `${resultado.entraram} produto(s) entraram no site.` : "0 produtos entraram no site."}</p>
          <ul className="space-y-0.5">
            <li><b>{resultado.entraram}</b> gravado(s) e conferido(s) no banco{resultado.totalNoSite >= 0 ? ` · o site tem agora ${resultado.totalNoSite} produto(s)` : ""}</li>
            <li><b>{resultado.ignorados.length}</b> ignorado(s) por nome repetido</li>
            <li className={resultado.erros.length ? "text-destructive" : ""}><b>{resultado.erros.length}</b> com erro (não entraram)</li>
            {resultado.fotos && <li><b>{resultado.fotos.total - resultado.fotos.falhas.length}</b> foto(s) criada(s) para produtos sem foto{resultado.fotos.falhas.length ? <span className="text-destructive"> · sem foto ainda: {resultado.fotos.falhas.join(", ")} (use "Gerar fotos que faltam")</span> : ""}</li>}
          </ul>
          {resultado.erros.length > 0 && <div className="max-h-40 overflow-auto rounded border bg-background p-2 text-xs"><p className="font-semibold">O que corrigir no arquivo e enviar de novo:</p>{resultado.erros.map((e, i) => <p key={i} className="text-destructive">{e.linha ? `Linha ${e.linha} · ` : ""}{e.nome}: {e.motivo}</p>)}</div>}
          {resultado.ignorados.length > 0 && <details className="text-xs"><summary className="cursor-pointer">Ver os ignorados</summary>{resultado.ignorados.map((e) => <p key={e.linha}>Linha {e.linha} · {e.nome}: {e.motivo}</p>)}</details>}
          <div className="flex flex-wrap gap-2">
            {siteId && <Button type="button" size="sm" variant="outline" disabled={!!fotoProg} onClick={async () => { const { fotosParaSemFoto } = await import("@/lib/importacao"); const f = await fotosParaSemFoto(siteId, (a, t) => setFotoProg(t ? `Criando fotos dos produtos: ${a} de ${t}…` : null)); setFotoProg(null); setResultado((r) => r && { ...r, fotos: f }); await onDepois?.(); }}>Gerar fotos que faltam</Button>}
            <Button type="button" size="sm" variant="ghost" onClick={() => setResultado(null)}>Fechar aviso</Button>
          </div>
        </div>
      )}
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
        <div className="max-h-[60vh] overflow-auto rounded-xl border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-muted"><tr><th className="px-2 py-1.5"><span className="sr-only">Marcar</span></th>{["Linha", "Nome", "Descrição", "Preço", "Promo", "Unid.", "Categoria e subcategoria", "Situação"].map((h) => <th key={h} className="px-2 py-1.5">{h}</th>)}</tr></thead>
            <tbody>{previa.map((p) => (
              <tr key={p.n} className={`border-t ${p.erros.length ? "bg-destructive/10" : !p.categoria ? "bg-amber-400/25" : p.repetido ? "bg-accent/20" : ""}`}>
                <td className="px-2 py-1"><Checkbox aria-label={`Marcar linha ${p.n}`} checked={marcados.has(p.n)} onCheckedChange={(v) => setMarcados((m) => { const n = new Set(m); if (v) n.add(p.n); else n.delete(p.n); return n; })} /></td>
                <td className="px-2 py-1">{p.n}</td><td className="px-2 py-1">{p.nome}</td><td className="max-w-[200px] px-2 py-1 text-muted-foreground">{p.descricao}</td><td className="px-2 py-1">{p.erros.some((e) => e.startsWith("Preço") || e === "Sem preço") ? "—" : p.preco.toFixed(2).replace(".", ",")}</td>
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
        <div className="sticky bottom-0 z-10 flex flex-wrap gap-2 rounded-xl border bg-card p-3 shadow-lg">
          <Button type="button" size="lg" onClick={confirmar} disabled={salvando || !validas.length || semCerteza > 0} className="bg-accent text-accent-foreground hover:bg-accent/90">{salvando && <Loader2 className="animate-spin" />}Confirmar e salvar {validas.length} produto(s)</Button>
          <Button type="button" size="lg" variant="outline" onClick={cancelar} disabled={salvando}><X />Cancelar</Button>
          <p className="w-full text-xs text-muted-foreground">Nada entra no site antes de você apertar Confirmar. Depois de salvar, a lista é conferida direto no banco.</p>
        </div>
      </>)}
    </section>
  );
}
