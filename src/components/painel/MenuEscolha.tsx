import { MENUS, ICONES, NOMES_ICONES, iconeDoSite, type ModoMenu, type SiteMenu } from "@/lib/site/menuCategorias";
import { Check } from "lucide-react";

/** Desenho pequeno de cada modelo, para entender sem adivinhar. */
function Miniatura({ id }: { id: ModoMenu }) {
  const b = "rounded-sm bg-muted-foreground/40";
  const a = "rounded-sm bg-primary";
  if (id === "linha") return <div className="space-y-1"><div className="flex gap-1">{[a, b, b, b].map((c, i) => <span key={i} className={`h-2.5 w-7 ${c}`} />)}<span className="text-[9px] leading-none">›</span></div><div className="flex gap-1">{[b, b, b].map((c, i) => <span key={i} className={`h-2 w-5 ${c}`} />)}</div></div>;
  if (id === "grade") return <div className="grid grid-cols-3 gap-1">{Array.from({ length: 6 }, (_, i) => <span key={i} className={`grid h-5 place-items-center rounded-sm border ${i === 0 ? "border-primary" : ""}`}><span className={`size-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-muted-foreground/50"}`} /></span>)}</div>;
  if (id === "lateral") return <div className="flex h-12 gap-1"><div className="w-8 space-y-1 rounded-sm border p-0.5">{[a, b, b].map((c, i) => <span key={i} className={`block h-1.5 ${c}`} />)}<span className={`ml-1 block h-1 ${b}`} /></div><div className="flex-1 rounded-sm bg-muted" /></div>;
  if (id === "suspensa") return <div><div className="flex gap-1">{[a, b, b].map((c, i) => <span key={i} className={`h-2.5 w-7 ${c}`} />)}</div><div className="mt-1 w-12 space-y-0.5 rounded-sm border p-0.5">{[b, b, b].map((c, i) => <span key={i} className={`block h-1 ${c}`} />)}</div></div>;
  if (id === "abas") return <div className="space-y-1"><div className="flex items-end gap-1"><span className={`h-5 w-12 ${a}`} /><span className={`h-3 w-7 ${b}`} /><span className={`h-3 w-7 ${b}`} /></div><div className="flex gap-0.5">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 w-4 rounded-full ${b}`} />)}</div></div>;
  return <div className="flex h-12 gap-1"><div className="w-7 space-y-1 rounded-sm border p-0.5">{[a, b, b, b].map((c, i) => <span key={i} className={`block h-1.5 ${c}`} />)}</div><div className="grid flex-1 grid-cols-2 gap-0.5">{[0, 1, 2, 3].map((i) => <span key={i} className="rounded-sm bg-muted" />)}</div></div>;
}

export function EscolhaMenu({ valor, onChange, incluirAntigo = true }: { valor: string | null; onChange: (v: ModoMenu | null) => void; incluirAntigo?: boolean }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {MENUS.map((m) => (
        <button key={m.id} type="button" aria-pressed={valor === m.id} onMouseDown={(e) => e.preventDefault()} onClick={() => onChange(m.id)}
          className={`flex gap-3 rounded-xl border-2 p-3 text-left transition ${valor === m.id ? "border-accent ring-2 ring-accent/30" : "hover:border-accent/50"}`}>
          <span className="w-20 shrink-0 rounded-lg border bg-background p-1.5"><Miniatura id={m.id} /></span>
          <span className="min-w-0"><span className="flex items-start gap-1 text-sm font-bold">{m.nome}{valor === m.id && <Check size={16} className="shrink-0 text-accent" />}</span>
            <span className="mt-0.5 block text-xs text-muted-foreground">{m.desc}</span></span>
        </button>
      ))}
      {incluirAntigo && (
        <button type="button" aria-pressed={valor === null} onMouseDown={(e) => e.preventDefault()} onClick={() => onChange(null)}
          className={`rounded-xl border-2 p-3 text-left text-sm transition sm:col-span-2 ${valor === null ? "border-accent ring-2 ring-accent/30" : "hover:border-accent/50"}`}>
          <span className="font-bold">Faixa de botões de antes</span> <span className="text-xs text-muted-foreground">— como o site já estava, sem mudar nada.</span>
        </button>
      )}
    </div>
  );
}

/** Ícone de cada categoria e subcategoria: sugestão pela profissão, o dono pode trocar. */
export function IconesCategorias({ site, nomes, onChange }: { site: SiteMenu; nomes: string[]; onChange: (v: Record<string, string>) => void }) {
  const atual = (site.icones_categorias && typeof site.icones_categorias === "object" ? site.icones_categorias : {}) as Record<string, string>;
  const semIcone = nomes.filter((n) => !iconeDoSite(site, n));
  if (!nomes.length) return <p className="text-xs text-muted-foreground">Cadastre categorias para escolher os ícones.</p>;
  return (
    <div className="space-y-2">
      {semIcone.length > 0 && <p role="status" className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-2 text-xs">Sem ícone certo para: <strong>{semIcone.join(", ")}</strong>. Aparecem só com o nome inteiro. Escolha um ícone abaixo se quiser.</p>}
      <div className="grid gap-1.5 sm:grid-cols-2">
        {nomes.map((n) => { const I = iconeDoSite(site, n); return (
          <label key={n} className="flex items-center gap-2 rounded-lg border p-1.5 text-sm">
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted">{I ? <I size={18} /> : "—"}</span>
            <span className="min-w-0 flex-1 break-words">{n}</span>
            <select aria-label={`Ícone de ${n}`} value={atual[n] ?? ""} className="h-8 max-w-[8.5rem] rounded-md border bg-background text-xs"
              onChange={(e) => { const x = { ...atual }; if (e.target.value) x[n] = e.target.value; else delete x[n]; onChange(x); }}>
              <option value="">Automático</option><option value="nenhum">Sem ícone</option>
              {Object.keys(ICONES).map((k) => <option key={k} value={k}>{NOMES_ICONES[k]}</option>)}
            </select>
          </label>); })}
      </div>
    </div>
  );
}
