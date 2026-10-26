import { BotaoTema } from "@/components/BotaoTema";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ImagePlus, LogOut, X, Sparkles, QrCode, ChevronLeft, ChevronRight } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { supabase } from "@/integrations/supabase/client";
import { DIAS, type Horarios } from "@/lib/site/horario";
import { img } from "@/lib/site/tipos";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useConfig } from "@/components/painel/Configuracoes";

export type Migalha = { rotulo: string; aba?: "novo" | "meus" | "prontos" | "config"; siteId?: string };

function QrPainel() {
  const [aberto, setAberto] = useState(false);
  const url = typeof window !== "undefined" ? `${window.location.origin}/painel` : "/painel";
  return (
    <>
      <button onClick={() => setAberto(true)} className="hidden h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold hover:bg-sidebar-accent sm:inline-flex"><QrCode size={18} />Abrir painel no celular</button>
      <button onClick={() => setAberto(true)} aria-label="Abrir painel no celular" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent sm:hidden"><QrCode size={18} /></button>
      {aberto && (
        <div role="dialog" aria-modal="true" aria-label="Abrir painel no celular" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setAberto(false)}>
          <div className="w-full max-w-xs rounded-2xl bg-card p-6 text-center text-card-foreground shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="font-display text-lg font-bold">Abrir painel no celular</p>
            <p className="mt-1 text-sm text-muted-foreground">Aponte a câmera do celular para o código.</p>
            <div className="mx-auto mt-4 w-fit rounded-xl border bg-white p-3"><QRCodeCanvas value={url} size={200} /></div>
            <p className="mt-3 break-all text-xs text-muted-foreground">{url}</p>
            <button className="mt-4 h-10 w-full rounded-lg border font-semibold" onClick={() => setAberto(false)}>Fechar</button>
          </div>
        </div>
      )}
    </>
  );
}

export function Shell({ children, titulo, acoes, trilha }: { children: ReactNode; titulo?: string; acoes?: ReactNode; trilha?: Migalha[] }) {
  const migalhas: Migalha[] = trilha ?? (titulo ? [{ rotulo: titulo }] : []);
  const anterior = migalhas.length >= 2 ? migalhas[migalhas.length - 2] : migalhas.length === 1 ? { rotulo: "Painel" } : null;
  const irPara = (m: Migalha) => m.siteId
    ? <Link to="/painel/site/$id" params={{ id: m.siteId }} className="hover:underline">{m.rotulo}</Link>
    : <Link to="/painel" search={m.aba ? { aba: m.aba } : {}} className="hover:underline">{m.rotulo}</Link>;
  const cor = useConfig().data?.cor_painel;
  const estilo = cor ? ({ "--sidebar-primary": cor, "--primary": cor, "--ring": cor } as CSSProperties) : undefined;
  return (
    <div className="min-h-screen bg-background" style={estilo}>
      <header className="sticky top-0 z-30 bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          {anterior && (
            <span className="md:hidden">
              {anterior.siteId
                ? <Link to="/painel/site/$id" params={{ id: anterior.siteId }} aria-label={`Voltar para ${anterior.rotulo}`} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent"><ChevronLeft /></Link>
                : <Link to="/painel" search={anterior.aba ? { aba: anterior.aba } : {}} aria-label={`Voltar para ${anterior.rotulo}`} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent"><ChevronLeft /></Link>}
            </span>
          )}
          <Link to="/painel" className="flex min-w-0 items-center gap-2 font-display text-xl font-black">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"><Sparkles size={18} /></span>
            <span className="hidden truncate sm:inline">Especialista em Sites</span>
          </Link>
          <div className="ml-auto flex items-center gap-1">
            {acoes}
            <QrPainel />
            <BotaoTema className="hover:bg-sidebar-accent" />
            <button aria-label="Sair" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent" onClick={async () => { await supabase.auth.signOut(); location.replace("/login"); }}><LogOut size={18} /></button>
          </div>
        </div>
      </header>
      {migalhas.length > 0 && (
        <nav aria-label="Você está em" className="mx-auto max-w-7xl px-4 pt-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/painel" className="hover:underline">Painel</Link></li>
            {migalhas.map((m, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden />
                {i === migalhas.length - 1 ? <span aria-current="page" className="font-semibold text-foreground">{m.rotulo}</span> : irPara(m)}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {children}
    </div>
  );
}

export interface Arquivo { ref: string; nome?: string; original?: string }

let uploaderAtivo: HTMLElement | null = null;

/** Drag & drop uploader with preview and ordering. Items are local previews until uploaded by caller. */
export function Uploader({ label, itens, onChange, multiplo = true, enviar, dica }: {
  label: string; itens: Arquivo[]; onChange: (v: Arquivo[]) => void; multiplo?: boolean; enviar: (f: File) => Promise<string>; dica?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const zona = useRef<HTMLDivElement>(null);
  const [sobre, setSobre] = useState(false);
  const [enviando, setEnviando] = useState(0);
  const itensRef = useRef(itens); itensRef.current = itens;
  const adicionar = async (files: FileList | File[]) => {
    const lista = [...files].filter((f) => f.type.startsWith("image/")).slice(0, multiplo ? 20 : 1);
    if (!lista.length) return;
    setEnviando(lista.length);
    const novos: Arquivo[] = [];
    for (const f of lista) {
      const nomeado = f.name && f.name !== "image.png" ? f : new File([f], `print-${Date.now()}-${novos.length}.${(f.type.split("/")[1] || "png")}`, { type: f.type });
      try { novos.push({ ref: await enviar(nomeado), nome: nomeado.name }); } catch { /* shown by caller */ }
      setEnviando((n) => n - 1);
    }
    onChange(multiplo ? [...itensRef.current, ...novos] : novos);
  };
  const adicionarRef = useRef(adicionar); adicionarRef.current = adicionar;
  useEffect(() => {
    const el = zona.current; if (!el) return;
    const marcar = () => { uploaderAtivo = el; };
    el.addEventListener("pointerdown", marcar); el.addEventListener("focusin", marcar); el.addEventListener("pointerenter", marcar);
    const colar = (e: ClipboardEvent) => {
      const alvo = e.target as HTMLElement | null;
      if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA" || alvo.isContentEditable) && !el.contains(alvo)) {
        if (!e.clipboardData?.files.length) return;
      }
      const dono = uploaderAtivo && document.contains(uploaderAtivo) ? uploaderAtivo : document.querySelector("[data-uploader]");
      if (dono !== el) return;
      const files = [...(e.clipboardData?.files ?? [])].filter((f) => f.type.startsWith("image/"));
      if (!files.length) return;
      e.preventDefault();
      adicionarRef.current(files);
    };
    document.addEventListener("paste", colar);
    return () => { document.removeEventListener("paste", colar); el.removeEventListener("pointerdown", marcar); el.removeEventListener("focusin", marcar); el.removeEventListener("pointerenter", marcar); if (uploaderAtivo === el) uploaderAtivo = null; };
  }, []);
  const mover = (i: number, d: number) => {
    const n = [...itens]; const j = i + d; if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]]; onChange(n);
  };
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div
        ref={zona} data-uploader tabIndex={0} aria-label={`${label}: clique, arraste ou cole (Ctrl+V) imagens`}
        onDragOver={(e) => { e.preventDefault(); setSobre(true); }} onDragLeave={() => setSobre(false)}
        onDrop={(e) => { e.preventDefault(); setSobre(false); uploaderAtivo = zona.current; adicionar(e.dataTransfer.files); }}
        className={`rounded-xl border-2 border-dashed p-4 outline-none transition focus-visible:border-accent ${sobre ? "border-accent bg-accent/10" : "border-border"}`}
      >
        <input ref={ref} type="file" accept="image/*" multiple={multiplo} className="hidden" onChange={(e) => { if (e.target.files) adicionar(e.target.files); e.target.value = ""; }} />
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
            <span className="text-center text-xs"><ImagePlus className="mx-auto mb-1" size={20} />{enviando > 0 ? `Enviando ${enviando}…` : "Enviar"}</span>
          </button>
        </div>
        {label && <p className="mt-2 text-xs text-muted-foreground">{dica ? `${dica} ` : ""}Clique em Enviar, arraste as imagens aqui ou cole com Ctrl+V (no celular: segure e toque em Colar).</p>}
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
