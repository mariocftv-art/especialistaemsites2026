import { useState } from "react";
import { Moon, Sun, X } from "lucide-react";
import { FUNDOS_CLAROS, FUNDOS_ESCUROS, type CoresExtra } from "@/lib/site/cores";

const AMOSTRAS = ["#111111", "#FFFFFF", "#C0261E", "#B8860B", "#1F4FE0", "#0E9F6E", "#8E24C9", "#FF6A13", "#E0197D", "#6D1A36", "#1B3A6B", "#0A0A0A"];

function Campo({ rotulo, valor, onChange, amostras = AMOSTRAS }: { rotulo: string; valor?: string; onChange: (v: string | undefined) => void; amostras?: string[] }) {
  return (
    <div className="space-y-1.5 rounded-xl border p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">{rotulo}</span>
        {valor && <button type="button" onClick={() => onChange(undefined)} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline"><X size={12} />Usar a do modelo</button>}
      </div>
      <div className="flex items-center gap-2">
        <input type="color" aria-label={`${rotulo}: escolher cor`} value={valor ?? "#888888"} onChange={(e) => onChange(e.target.value.toUpperCase())} className="h-9 w-12 shrink-0 cursor-pointer rounded border bg-transparent" />
        <input aria-label={`${rotulo}: código da cor`} placeholder="Do modelo" value={valor ?? ""} onChange={(e) => { const t = e.target.value.trim(); onChange(/^#[0-9a-fA-F]{6}$/.test(t) ? t.toUpperCase() : t ? valor : undefined); }} className="h-9 w-28 rounded-md border bg-background px-2 font-mono text-sm" />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {amostras.map((c) => <button key={c} type="button" aria-label={`${rotulo} ${c}`} onClick={() => onChange(c)} className={`h-6 w-6 rounded-full border ${valor === c ? "ring-2 ring-accent ring-offset-1" : ""}`} style={{ background: c }} />)}
      </div>
    </div>
  );
}

/** Sol (light) / Lua (dark) backgrounds plus extra color fields; saved per site with "Salvar alterações". */
export function CoresAvancadas({ valor, onChange, onTema }: { valor: CoresExtra; onChange: (v: CoresExtra) => void; onTema?: (t: "claro" | "escuro") => void }) {
  const [aba, setAba] = useState<"sol" | "lua">("sol");
  const set = (k: keyof CoresExtra) => (v: string | undefined) => { const n = { ...valor }; if (v) n[k] = v; else delete n[k]; onChange(n); };
  const fundos = aba === "sol" ? FUNDOS_CLAROS : FUNDOS_ESCUROS;
  const chave = aba === "sol" ? "fundo_claro" : "fundo_escuro";
  return (
    <div className="space-y-4">
      <div role="tablist" className="grid grid-cols-2 gap-2">
        {([["sol", "Sol — Modo claro", Sun], ["lua", "Lua — Modo escuro", Moon]] as const).map(([k, l, I]) => (
          <button key={k} role="tab" type="button" aria-selected={aba === k} onClick={() => { setAba(k); onTema?.(k === "sol" ? "claro" : "escuro"); }}
            className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-bold ${aba === k ? "border-accent bg-accent/15" : "hover:bg-muted"}`}><I size={18} />{l}</button>
        ))}
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Cor de fundo {aba === "sol" ? "claro" : "escuro"}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          <button type="button" aria-pressed={!valor[chave]} onClick={() => set(chave)(undefined)} className={`rounded-lg border-2 p-2 text-xs font-semibold ${!valor[chave] ? "border-accent" : ""}`}>Do modelo</button>
          {fundos.map(([n, c]) => (
            <button key={c} type="button" aria-pressed={valor[chave] === c} onClick={() => set(chave)(c)} className={`overflow-hidden rounded-lg border-2 text-xs font-semibold ${valor[chave] === c ? "border-accent" : ""}`}>
              <span className="block h-7 border-b" style={{ background: c }} /><span className="block p-1.5">{n}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">O texto fica escuro em fundo claro e claro em fundo escuro, sozinho. O botão de sol e lua do site usa estas escolhas.</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Campo rotulo={aba === "sol" ? "Cor de fundo claro" : "Cor de fundo escuro"} valor={valor[chave]} onChange={set(chave)} amostras={fundos.map(([, c]) => c)} />
        <Campo rotulo="Cor dos botões" valor={valor.botao} onChange={set("botao")} />
        <Campo rotulo="Cor do texto do botão" valor={valor.texto_botao} onChange={set("texto_botao")} amostras={["#FFFFFF", "#111111", "#F5C542", "#FFE5B4"]} />
        <Campo rotulo="Cor do texto principal (modo claro)" valor={valor.texto} onChange={set("texto")} amostras={["#111111", "#1A1A1A", "#2B1110", "#0B1633", "#3E4349", "#24170D"]} />
        <Campo rotulo="Cor do cabeçalho" valor={valor.cabecalho} onChange={set("cabecalho")} />
        <Campo rotulo="Cor do rodapé" valor={valor.rodape} onChange={set("rodape")} />
        <Campo rotulo="Cor da chamada final (faixa grande no fim)" valor={valor.chamada} onChange={set("chamada")} />
        <Campo rotulo="Cor do letreiro grafite" valor={valor.grafite} onChange={set("grafite")} />
        <Campo rotulo="Cor dos títulos" valor={valor.titulos} onChange={set("titulos")} />
        <Campo rotulo="Cor dos cartões" valor={valor.cartoes} onChange={set("cartoes")} amostras={["#FFFFFF", "#F7F8FA", "#F5EFE6", "#1F1F1F", "#2B2D31", "#0D1B2A", ...AMOSTRAS.slice(2, 8)]} />
        <Campo rotulo="Cor de fundo da capa" valor={valor.capa} onChange={set("capa")} />
      </div>
    </div>
  );
}
