import { useState } from "react";
import { toast } from "sonner";
import { Download, FileUp, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { COLUNAS, MODELO_CSV, ROTULOS, lerCsv, mapaInicial, montarPrevia, type Coluna, type LinhaPrevia } from "@/lib/csv";
import { baixarBlob } from "@/lib/exportar";

export type NovoProdutoCsv = Omit<LinhaPrevia, "n" | "erros" | "repetido">;

/** CSV / pasted-list product import with column map, line-by-line preview and explicit confirm. Never deletes existing products. */
export function ImportarCsv({ existentes, onConfirmar }: { existentes: string[]; onConfirmar: (linhas: NovoProdutoCsv[]) => Promise<void> }) {
  const [linhas, setLinhas] = useState<string[][] | null>(null);
  const [mapa, setMapa] = useState<Record<Coluna, number> | null>(null);
  const [colar, setColar] = useState("");
  const [pularRepetidos, setPularRepetidos] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const carregar = (texto: string) => {
    const l = lerCsv(texto);
    if (l.length < 2) { toast.error("A lista precisa ter a linha de títulos e pelo menos um produto."); return; }
    setLinhas(l); setMapa(mapaInicial(l[0]));
  };
  const cancelar = () => { setLinhas(null); setMapa(null); setColar(""); };
  const previa = linhas && mapa ? montarPrevia(linhas, mapa, existentes) : [];
  const validas = previa.filter((p) => !p.erros.length && !(pularRepetidos && p.repetido));
  const comErro = previa.filter((p) => p.erros.length).length;
  const repetidos = previa.filter((p) => p.repetido && !p.erros.length).length;

  const confirmar = async () => {
    if (!validas.length) return;
    setSalvando(true);
    try {
      await onConfirmar(validas.map(({ n: _n, erros: _e, repetido: _r, ...r }) => r));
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
        <p role="status" className="text-sm"><b>{previa.length}</b> linhas · <b className="text-destructive">{comErro}</b> com erro (não serão salvas) · <b>{repetidos}</b> com nome repetido</p>
        {repetidos > 0 && <label className="flex items-center gap-2 text-sm"><Checkbox checked={pularRepetidos} onCheckedChange={(v) => setPularRepetidos(!!v)} />Pular os que já existem ou se repetem (recomendado). Desmarque para adicionar mesmo assim.</label>}
        <div className="max-h-80 overflow-auto rounded-xl border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-muted"><tr>{["Linha", "Nome", "Preço", "Promo", "Unid.", "Categoria", "Situação"].map((h) => <th key={h} className="px-2 py-1.5">{h}</th>)}</tr></thead>
            <tbody>{previa.map((p) => (
              <tr key={p.n} className={`border-t ${p.erros.length ? "bg-destructive/10" : p.repetido ? "bg-accent/20" : ""}`}>
                <td className="px-2 py-1">{p.n}</td><td className="px-2 py-1">{p.nome}</td><td className="px-2 py-1">{p.erros.some((e) => e.startsWith("Preço") || e === "Sem preço") ? "—" : p.preco.toFixed(2).replace(".", ",")}</td>
                <td className="px-2 py-1">{p.preco_promocional?.toFixed(2).replace(".", ",") ?? ""}</td><td className="px-2 py-1">{p.unidade ?? ""}</td><td className="px-2 py-1">{p.categoria}</td>
                <td className="px-2 py-1 font-semibold">{p.erros.length ? <span className="text-destructive">{p.erros.join(" · ")}</span> : p.repetido ? "Nome repetido" : "OK"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={confirmar} disabled={salvando || !validas.length} className="bg-accent text-accent-foreground hover:bg-accent/90">{salvando && <Loader2 className="animate-spin" />}Confirmar e salvar {validas.length} produto(s)</Button>
          <Button type="button" variant="outline" onClick={cancelar} disabled={salvando}><X />Cancelar</Button>
        </div>
      </>)}
    </section>
  );
}
