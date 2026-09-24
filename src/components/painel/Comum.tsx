import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ImagePlus, LogOut, X, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { DIAS, type Horarios } from "@/lib/site/horario";
import { img } from "@/lib/site/tipos";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export function Shell({ children, titulo, acoes }: { children: ReactNode; titulo?: string; acoes?: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
          <Link to="/painel" className="flex items-center gap-2 font-display text-xl font-black">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"><Sparkles size={18} /></span>
            Especialista em Sites
          </Link>
          {titulo && <span className="hidden truncate text-sidebar-foreground/70 md:inline">/ {titulo}</span>}
          <div className="ml-auto flex items-center gap-2">
            {acoes}
            <button aria-label="Sair" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent" onClick={async () => { await supabase.auth.signOut(); location.href = "/login"; }}><LogOut size={18} /></button>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

export interface Arquivo { ref: string; nome?: string; original?: string }

/** Drag & drop uploader with preview and ordering. Items are local previews until uploaded by caller. */
export function Uploader({ label, itens, onChange, multiplo = true, enviar, dica }: {
  label: string; itens: Arquivo[]; onChange: (v: Arquivo[]) => void; multiplo?: boolean; enviar: (f: File) => Promise<string>; dica?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [sobre, setSobre] = useState(false);
  const [enviando, setEnviando] = useState(0);
  const adicionar = async (files: FileList | File[]) => {
    const lista = [...files].filter((f) => f.type.startsWith("image/")).slice(0, multiplo ? 20 : 1);
    setEnviando(lista.length);
    const novos: Arquivo[] = [];
    for (const f of lista) {
      try { novos.push({ ref: await enviar(f), nome: f.name }); } catch { /* shown by caller */ }
      setEnviando((n) => n - 1);
    }
    onChange(multiplo ? [...itens, ...novos] : novos);
  };
  const mover = (i: number, d: number) => {
    const n = [...itens]; const j = i + d; if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]]; onChange(n);
  };
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div
        onDragOver={(e) => { e.preventDefault(); setSobre(true); }} onDragLeave={() => setSobre(false)}
        onDrop={(e) => { e.preventDefault(); setSobre(false); adicionar(e.dataTransfer.files); }}
        className={`rounded-xl border-2 border-dashed p-4 transition ${sobre ? "border-accent bg-accent/10" : "border-border"}`}
      >
        <input ref={ref} type="file" accept="image/*" multiple={multiplo} className="hidden" onChange={(e) => e.target.files && adicionar(e.target.files)} />
        <div className="flex flex-wrap gap-3">
          {itens.map((a, i) => (
            <div key={a.ref + i} className="group relative h-24 w-24 overflow-hidden rounded-lg border bg-muted">
              <img src={img(a.ref)} alt={a.nome || ""} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/55 p-0.5 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                {multiplo && <button type="button" aria-label="Mover para trás" className="p-1 text-white" onClick={() => mover(i, -1)}><ArrowUp size={14} className="-rotate-90" /></button>}
                <button type="button" aria-label="Remover" className="p-1 text-white" onClick={() => onChange(itens.filter((_, k) => k !== i))}><X size={14} /></button>
                {multiplo && <button type="button" aria-label="Mover para frente" className="p-1 text-white" onClick={() => mover(i, 1)}><ArrowDown size={14} className="-rotate-90" /></button>}
              </div>
            </div>
          ))}
          <button type="button" onClick={() => ref.current?.click()} className="grid h-24 w-24 place-items-center rounded-lg border bg-card text-muted-foreground hover:text-foreground">
            <span className="text-center text-xs"><ImagePlus className="mx-auto mb-1" size={20} />{enviando > 0 ? `Enviando ${enviando}…` : "Adicionar"}</span>
          </button>
        </div>
        {dica && <p className="mt-2 text-xs text-muted-foreground">{dica} Arraste e solte aqui.</p>}
      </div>
    </div>
  );
}

export function HorariosEditor({ valor, onChange }: { valor: Horarios; onChange: (h: Horarios) => void }) {
  return (
    <div className="space-y-2">
      {[1, 2, 3, 4, 5, 6, 0].map((d) => {
        const h = valor[String(d)];
        return (
          <div key={d} className="flex items-center gap-3">
            <Switch checked={!!h} onCheckedChange={(v) => onChange({ ...valor, [d]: v ? ["09:00", "18:00"] : null })} aria-label={`Abre ${DIAS[d]}`} />
            <span className="w-20 text-sm font-medium">{DIAS[d]}</span>
            {h ? (
              <>
                <Input type="time" value={h[0]} className="h-9 w-28" aria-label={`Abre às (${DIAS[d]})`} onChange={(e) => onChange({ ...valor, [d]: [e.target.value, h[1]] })} />
                <span className="text-sm text-muted-foreground">às</span>
                <Input type="time" value={h[1]} className="h-9 w-28" aria-label={`Fecha às (${DIAS[d]})`} onChange={(e) => onChange({ ...valor, [d]: [h[0], e.target.value] })} />
              </>
            ) : <span className="text-sm text-muted-foreground">Fechado</span>}
          </div>
        );
      })}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = { rascunho: "bg-muted text-muted-foreground", previa: "bg-accent/25 text-accent-foreground", fechado: "bg-success/20 text-success" };
  const txt: Record<string, string> = { rascunho: "Rascunho", previa: "Prévia", fechado: "Cliente fechado" };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${map[status] ?? ""}`}>{txt[status] ?? status}</span>;
}
