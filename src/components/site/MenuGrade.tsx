import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ChevronDown, ChevronRight, LayoutGrid, Menu, X, type LucideIcon } from "lucide-react";
import type { ModoMenu } from "@/lib/site/menuCategorias";

type Ic = (nome: string) => LucideIcon | null;
export type MenuProps = {
  cats: string[]; aba: number; nivel: "cats" | "subs"; subs: string[]; subSel: string | null; icone: Ic;
  /** Subcategorias de qualquer categoria (menu lateral mostra todas). */
  subsDe: (cat: string) => string[];
  onCategoria: (i: number) => void; onSub: (sb: string | null) => void; onVoltar: () => void;
  /** Categoria + subcategoria de uma vez (menu lateral / lista suspensa). */
  onEscolher: (i: number, sb: string | null) => void;
};

function Ico({ I, className }: { I: LucideIcon | null; className?: string }) { return I ? <I aria-hidden="true" className={className} /> : null; }

function Quadrado({ nome, Icone, ativo, onClick }: { nome: string; Icone: LucideIcon | null; ativo: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={ativo} className="tile-cat" data-ativo={ativo ? "sim" : undefined}>
      <Ico I={Icone} className="tile-cat-ico" />
      <span className="tile-cat-nome">{nome}</span>
    </button>
  );
}

/** Modelo 2: grade de categorias com ícones; ao tocar, a mesma grade mostra a subpasta. */
export function MenuGrade({ cats, aba, nivel, subs, subSel, icone, onCategoria, onSub, onVoltar }: MenuProps) {
  const atual = cats[aba];
  if (nivel === "subs" && subs.length) return (
    <div aria-label={`Subcategorias de ${atual}`}>
      <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="button" onClick={onVoltar} className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-c1 bg-s-card px-4 text-sm font-bold text-c1 md:text-base">
          <ArrowLeft size={18} aria-hidden="true" />Voltar para categorias
        </button>
        <p className="text-sm md:text-base" role="status">Você está em: <strong>{atual}</strong>{subSel ? <> · <strong>{subSel}</strong></> : null}</p>
      </div>
      <div className="grade-cat">
        <Quadrado nome={`Tudo em ${atual}`} Icone={LayoutGrid} ativo={subSel === null} onClick={() => onSub(null)} />
        {subs.map((sb) => <Quadrado key={sb} nome={sb} Icone={icone(sb)} ativo={subSel === sb} onClick={() => onSub(sb)} />)}
      </div>
    </div>
  );
  return (
    <div role="tablist" aria-label="Categorias" className="grade-cat">
      {cats.map((c, i) => (
        <button key={c} type="button" role="tab" id={`tab-${i}`} aria-selected={aba === i} aria-controls="painel-cat" onClick={() => onCategoria(i)} className="tile-cat" data-ativo={aba === i ? "sim" : undefined}>
          <Ico I={icone(c)} className="tile-cat-ico" />
          <span className="tile-cat-nome">{c}</span>
        </button>
      ))}
    </div>
  );
}

/** Linha que rola para o lado, com seta > no fim enquanto houver mais itens. */
function LinhaRolante({ children, rotulo, grande }: { children: React.ReactNode; rotulo: string; grande?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mais, setMais] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ver = () => setMais(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    ver(); el.addEventListener("scroll", ver, { passive: true });
    const ro = new ResizeObserver(ver); ro.observe(el);
    return () => { el.removeEventListener("scroll", ver); ro.disconnect(); };
  }, [children]);
  return (
    <div className="relative">
      <div ref={ref} aria-label={rotulo} className={`barra-linha flex ${grande ? "gap-3" : "gap-2"} ${mais ? "pr-12" : ""}`}>{children}</div>
      {mais && (
        <button type="button" aria-label="Ver mais" onClick={() => ref.current?.scrollBy({ left: ref.current.clientWidth * 0.7, behavior: "smooth" })}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center bg-s-bg text-c1 shadow-[-12px_0_12px_-4px_var(--s-bg)]">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

const pill = (ativo: boolean, cor: "c1" | "c3" = "c1") => `inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition md:h-11 md:text-base ${ativo ? (cor === "c1" ? "bg-c1 text-on-c1 shadow-md" : "bg-c3 text-on-c3") : "border border-s-line bg-s-card"}`;

/** Modelo 1 (e Modelo 6 no celular): categorias numa linha, subcategorias em outra. */
export function MenuLinha({ cats, aba, subs, subSel, icone, onCategoria, onSub }: MenuProps) {
  return (<div className="space-y-2">
    {cats.length > 1 && <LinhaRolante rotulo="Categorias">
      {cats.map((c, i) => (
        <button key={c} type="button" role="tab" id={`tab-${i}`} aria-selected={aba === i} aria-controls="painel-cat" onClick={() => onCategoria(i)} className={pill(aba === i)}>
          <Ico I={icone(c)} className="size-4 shrink-0" />{c}
        </button>
      ))}
    </LinhaRolante>}
    {subs.length > 0 && <LinhaRolante rotulo={`Subcategorias de ${cats[aba]}`}>
      {[null, ...subs].map((sb) => (
        <button key={sb ?? "_todos"} type="button" aria-pressed={subSel === sb} onClick={() => onSub(sb)} className={pill(subSel === sb, "c3")}>
          {sb && <Ico I={icone(sb)} className="size-4 shrink-0" />}{sb ?? `Tudo em ${cats[aba]}`}
        </button>
      ))}
    </LinhaRolante>}
  </div>);
}

/** Lista vertical com subcategorias recuadas (Modelo 3 e Modelo 6 no computador). */
function ListaVertical({ cats, aba, subSel, icone, subsDe, onEscolher }: MenuProps) {
  return (
    <ul className="space-y-1">
      {cats.map((c, i) => (
        <li key={c}>
          <button type="button" aria-pressed={aba === i && subSel === null} onClick={() => onEscolher(i, null)}
            className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold ${aba === i && subSel === null ? "bg-c1 text-on-c1" : aba === i ? "text-c1" : "hover:bg-s-surface"}`}>
            <Ico I={icone(c)} className="size-5 shrink-0" /><span className="min-w-0 break-words">{c}</span>
          </button>
          {subsDe(c).length > 0 && (
            <ul className="ml-5 mt-1 space-y-1 border-l border-s-line pl-2">
              {subsDe(c).map((sb) => (
                <li key={sb}><button type="button" aria-pressed={aba === i && subSel === sb} onClick={() => onEscolher(i, sb)}
                  className={`flex min-h-10 w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm ${aba === i && subSel === sb ? "bg-c3 font-semibold text-on-c3" : "hover:bg-s-surface"}`}>
                  <Ico I={icone(sb)} className="size-4 shrink-0" /><span className="min-w-0 break-words">{sb}</span>
                </button></li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Modelo 3: botão "Categorias" que abre um menu lateral. */
export function MenuLateral(p: MenuProps) {
  const [aberto, setAberto] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const atual = p.cats[p.aba];
  const destino = aberto && btn.current ? (btn.current.closest(".site") as HTMLElement | null) ?? btn.current.ownerDocument.body : null;
  return (<>
    <button ref={btn} type="button" onClick={() => setAberto(true)} aria-expanded={aberto} className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border-2 border-c1 bg-s-card px-4 font-bold text-c1">
      <Menu size={20} aria-hidden="true" />Categorias<span className="min-w-0 truncate font-normal text-s-text">· {atual}{p.subSel ? ` · ${p.subSel}` : ""}</span>
    </button>
    {destino && createPortal(
      <div className="fixed inset-0 z-[80] flex" role="dialog" aria-modal="true" aria-label="Categorias">
        <button type="button" aria-label="Fechar" className="flex-1 bg-black/50 order-2" onClick={() => setAberto(false)} />
        <div className="order-1 flex h-full w-[min(20rem,85vw)] flex-col bg-s-bg text-s-text shadow-2xl">
          <div className="flex items-center justify-between border-b border-s-line p-3"><p className="font-title text-lg font-bold">Categorias</p>
            <button type="button" aria-label="Fechar categorias" onClick={() => setAberto(false)} className="grid size-11 place-items-center rounded-full border border-s-line"><X size={20} /></button></div>
          <div className="flex-1 overflow-y-auto p-2"><ListaVertical {...p} onEscolher={(i, sb) => { p.onEscolher(i, sb); setAberto(false); }} /></div>
        </div>
      </div>, destino
    )}
  </>);
}

/** Modelo 4: uma barra só; tocar abre a lista das subcategorias daquela categoria. */
export function MenuSuspensa(p: MenuProps) {
  const [aberta, setAberta] = useState<number | null>(null);
  const subsAberta = aberta === null ? [] : p.subsDe(p.cats[aberta]);
  return (<div>
    <LinhaRolante rotulo="Categorias">
      {p.cats.map((c, i) => { const tem = p.subsDe(c).length > 0; return (
        <button key={c} type="button" role="tab" id={`tab-${i}`} aria-selected={p.aba === i} aria-expanded={tem ? aberta === i : undefined}
          onClick={() => { if (tem) setAberta(aberta === i ? null : i); else { setAberta(null); p.onEscolher(i, null); } }} className={pill(p.aba === i)}>
          <Ico I={p.icone(c)} className="size-4 shrink-0" />{c}{tem && <ChevronDown size={16} aria-hidden="true" className={aberta === i ? "rotate-180" : ""} />}
        </button>); })}
    </LinhaRolante>
    {aberta !== null && subsAberta.length > 0 && (
      <ul className="mt-2 max-h-[50vh] overflow-y-auto rounded-xl border border-s-line bg-s-card p-1 shadow-lg md:max-w-sm" aria-label={`Subcategorias de ${p.cats[aberta]}`}>
        {[null, ...subsAberta].map((sb) => (
          <li key={sb ?? "_t"}><button type="button" onClick={() => { p.onEscolher(aberta, sb); setAberta(null); }}
            className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-left ${p.aba === aberta && p.subSel === sb ? "bg-c3 font-semibold text-on-c3" : "hover:bg-s-surface"}`}>
            {sb && <Ico I={p.icone(sb)} className="size-4 shrink-0" />}{sb ?? `Tudo em ${p.cats[aberta]}`}
          </button></li>
        ))}
      </ul>
    )}
    {p.subSel && <p className="mt-1 text-sm" role="status">Você está em: <strong>{p.cats[p.aba]}</strong> · <strong>{p.subSel}</strong></p>}
  </div>);
}

/** Modelo 5: abas grandes, subcategorias em chips embaixo. */
export function MenuAbas({ cats, aba, subs, subSel, icone, onCategoria, onSub }: MenuProps) {
  return (<div className="space-y-2">
    <LinhaRolante rotulo="Categorias" grande>
      {cats.map((c, i) => (
        <button key={c} type="button" role="tab" id={`tab-${i}`} aria-selected={aba === i} aria-controls="painel-cat" onClick={() => onCategoria(i)}
          className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl font-title font-bold transition ${aba === i ? "h-14 bg-c1 px-5 text-lg text-on-c1 shadow-md md:h-16 md:text-xl" : "h-12 border border-s-line bg-s-card px-4 text-base"}`}>
          <Ico I={icone(c)} className={aba === i ? "size-6 shrink-0" : "size-5 shrink-0"} />{c}
        </button>
      ))}
    </LinhaRolante>
    {subs.length > 0 && <div className="flex flex-wrap gap-1.5" aria-label={`Subcategorias de ${cats[aba]}`}>
      {[null, ...subs].map((sb) => (
        <button key={sb ?? "_t"} type="button" aria-pressed={subSel === sb} onClick={() => onSub(sb)}
          className={`inline-flex h-9 items-center gap-1 rounded-full px-3 text-sm font-semibold ${subSel === sb ? "bg-c3 text-on-c3" : "border border-s-line bg-s-card"}`}>
          {sb && <Ico I={icone(sb)} className="size-3.5 shrink-0" />}{sb ?? "Tudo"}
        </button>
      ))}
    </div>}
  </div>);
}

/** Modelo 6 no computador: lista lateral fixa à esquerda dos produtos. */
export function MenuMistoLateral(p: MenuProps) {
  return <nav aria-label="Categorias" className="rounded-2xl border border-s-line bg-s-card p-2"><ListaVertical {...p} /></nav>;
}

export function MenuCategorias({ modo, ...p }: MenuProps & { modo: ModoMenu }) {
  if (modo === "grade") return <MenuGrade {...p} />;
  if (modo === "lateral") return <MenuLateral {...p} />;
  if (modo === "suspensa") return <MenuSuspensa {...p} />;
  if (modo === "abas") return <MenuAbas {...p} />;
  return <MenuLinha {...p} />;
}
