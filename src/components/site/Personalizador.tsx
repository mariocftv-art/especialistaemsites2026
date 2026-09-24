import { useRef, useState } from "react";
import { Palette, X, ImageUp, RotateCcw } from "lucide-react";
import { PALETAS, extrairCoresDeImagem, type Trio } from "@/lib/site/cores";

/** Shared color tools: used by the public customizer and by the admin editor. */
export function FerramentasCores({ trio, original, onChange }: { trio: Trio; original: Trio; onChange: (t: Trio) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [lendo, setLendo] = useState(false);
  return (
    <div className="space-y-5">
      <div>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return;
          setLendo(true);
          try { onChange(await extrairCoresDeImagem(f)); } finally { setLendo(false); e.target.value = ""; }
        }} />
        <button type="button" className="sbtn sbtn-sm w-full" onClick={() => ref.current?.click()} disabled={lendo}><ImageUp />{lendo ? "Lendo cores…" : "Usar cores do logo"}</button>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Paletas prontas</p>
        <div className="grid grid-cols-3 gap-2">
          {PALETAS.map((p) => {
            const t = p.trio ?? original;
            return (
              <button type="button" key={p.nome} onClick={() => onChange(t)} className="rounded-xl border border-s-line p-2 text-left text-xs font-semibold hover:border-c1" aria-label={`Paleta ${p.nome}`}>
                <span className="mb-1 flex h-5 overflow-hidden rounded-md">
                  <span className="flex-1" style={{ background: t.c1 }} /><span className="flex-1" style={{ background: t.c3 }} /><span className="flex-1" style={{ background: t.c2 }} />
                </span>{p.nome}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {([["c1", "Principal"], ["c3", "Destaque"], ["c2", "Fundo escuro"]] as const).map(([k, l]) => (
          <label key={k} className="text-xs font-semibold">
            {l}
            <input type="color" value={trio[k]} onChange={(e) => onChange({ ...trio, [k]: e.target.value })} className="mt-1 block h-11 w-full cursor-pointer rounded-lg border border-s-line bg-transparent" />
          </label>
        ))}
      </div>
      <button type="button" className="sbtn sbtn-outline sbtn-sm w-full" onClick={() => onChange(original)}><RotateCcw />Voltar às cores originais</button>
    </div>
  );
}

export function Personalizador({ trio, original, onChange }: { trio: Trio; original: Trio; onChange: (t: Trio) => void }) {
  const [aberto, setAberto] = useState(false);
  return (
    <>
      <button className="fixed bottom-5 left-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-s-card text-c1 shadow-xl ring-1 ring-s-line" aria-label="Personalizar cores do site" aria-expanded={aberto} onClick={() => setAberto(!aberto)} style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
        <Palette />
      </button>
      {aberto && (
        <div role="dialog" aria-label="Cores do site" className="scard fixed bottom-24 left-4 z-50 w-[min(360px,calc(100vw-2rem))] p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-title text-xl font-bold">Cores do site</p>
            <button className="icon-btn" aria-label="Fechar" onClick={() => setAberto(false)}><X size={16} /></button>
          </div>
          <FerramentasCores trio={trio} original={original} onChange={onChange} />
        </div>
      )}
    </>
  );
}
