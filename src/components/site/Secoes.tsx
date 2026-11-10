import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { textoValor } from "@/lib/site/valorSite";
import { Link } from "@tanstack/react-router";
import { Negrito, semAsteriscos, useTravarFundo } from "./Negrito";
import { AVISO_VALOR } from "@/lib/site/servico";
import { pacote } from "@/lib/site/profissao";
import { imagemDemo } from "@/lib/site/demoImagens";
import { useEffect, useMemo, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { hojeSP, promocoesAtivas } from "@/lib/site/promocoes";
import { Sandwich, Pizza, Scissors, PawPrint, Coffee, Cake, IceCreamBowl, CupSoda, Wrench, Dumbbell, CookingPot, Sparkle, CalendarClock, Bike, Clock, CreditCard, Sparkles, Check, X, Heart, Flame, Leaf, ShieldCheck, Store, Utensils, Play, MapPin, Navigation, Phone, Instagram, Send, Facebook, ChevronDown, ShoppingBag, CalendarCheck, Info, CarFront, Cog, SearchCheck, Search, Users, Gauge, BadgeCheck } from "lucide-react";
import { useSite } from "./SiteContext";
import { FraseImpacto } from "./Grafite";
import { Estrelas, Quantidade, Secao, Titulo3D, WhatsIcon } from "./ui";
import { Marca } from "./Topo";
import { Carrossel } from "./App";
import { brl, img, waLink, type Produto } from "@/lib/site/tipos";
import { agoraSP, DIAS, DIAS_CURTOS, resumoHorario, formatarHora, type Horarios } from "@/lib/site/horario";
import { disponivelHoje } from "@/lib/site/pedido";
import { linhaCopyright, AGENCIA } from "@/lib/site/rodape";
import { gerarDemos, ehDemo, AVISO_DEMO } from "@/lib/site/demoProdutos";
import { gruposDaCategoria, lerEstrutura, categoriasComEstrutura, subcategoriasComEstrutura } from "@/lib/site/ordem";
import { MenuCategorias, MenuMistoLateral, type MenuProps } from "./MenuGrade";
import { ehModoMenu, iconeDoSite } from "@/lib/site/menuCategorias";
import { dataVisivel, precoEfetivo, sufixoUnidade, temPromo } from "@/lib/site/produto";
import { aproximado, AVISO_BALANCA, formaVenda, GRAMAS, maxQtd, passoInicial, rotuloForma, subtotal, textoPeso, textoQtd } from "@/lib/site/venda";

export function Destaques() {
  const { bundle } = useSite();
  const s = bundle.site;
  const dif = (bundle.textos.diferenciais ?? "").split("\n")[0]?.split("|")[0];
  const pags = (s.formas_pagamento as string[] | null) ?? [];
  const oficina = /oficina|mec[aâ]n|auto ?center|funilar|borrachar|autope|el[eé]trica auto/i.test(`${s.nicho} ${s.nome}`);
  const hor = { i: Clock, t: resumoHorario((s.horarios ?? {}) as Horarios) };
  const pag = { i: CreditCard, t: pags.length ? pags.map((p) => p.replace("Cartão de ", "")).join(", ") : "Pagamento na hora" };
  const itens = oficina ? [
    hor,
    s.entrega ? { i: CarFront, t: "Leva e traz" } : { i: ShieldCheck, t: "Garantia no serviço" },
    { i: Wrench, t: "Orçamento sem compromisso" },
    pag,
  ] : s.tipo === "agendamento" ? [
    hor, { i: CalendarCheck, t: "Atendimento com hora marcada" }, { i: Sparkles, t: dif || pacote(s).destaque }, pag,
  ] : [
    hor,
    { i: s.entrega ? Bike : Store, t: s.entrega && s.retirada ? "Entrega e retirada" : s.entrega ? "Entregamos até você" : "Retire no local" },
    { i: Sparkles, t: dif || pacote(s).destaque },
    { i: CreditCard, t: pags.length ? pags.map((p) => p.replace("Cartão de ", "")).join(", ") : "Pagamento na hora" },
  ];
  return (
    <div className="px-4">
      <ul aria-label="Destaques" className="rolagem-x -mx-4 flex gap-3 px-4 pb-1 md:mx-auto md:grid md:max-w-6xl md:grid-cols-4 md:px-0">
        {itens.map(({ i: I, t }, k) => (
          <li key={k} className="scard flex w-[64%] max-w-[260px] shrink-0 items-center gap-3 p-3 text-sm font-semibold leading-snug md:w-auto md:max-w-none md:p-4 [&>span:last-child]:line-clamp-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-c1 text-on-c1"><I size={18} /></span><span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function precoTxt(p: Produto) {
  if (p.preco_texto) return p.preco_texto;
  if (!Number(p.preco)) return "Sob consulta";
  return `${p.a_partir_de ? "a partir de " : ""}${brl(Number(p.preco))}`;
}

function Preco({ p }: { p: Produto }) {
  if (p.preco_texto || !Number(p.preco) || !temPromo(p)) return <span className="s-preco">{precoTxt(p)}{!p.preco_texto && Number(p.preco) ? sufixoUnidade(p) : ""}</span>;
  return (
    <span className="s-preco inline-flex flex-wrap items-baseline gap-x-1.5">
      <s className="text-sm font-semibold text-s-soft" aria-label={`De ${brl(Number(p.preco))}`}>{brl(Number(p.preco))}</s>
      <span aria-label={`por ${brl(precoEfetivo(p))}`}>{p.a_partir_de ? "a partir de " : ""}{brl(precoEfetivo(p))}{sufixoUnidade(p)}</span>
    </span>
  );
}

function DataProduto({ p }: { p: Produto }) {
  const { bundle } = useSite();
  const d = bundle.site.mostrar_datas === false ? "" : dataVisivel(p);
  return d ? <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-s-soft"><CalendarClock size={12} aria-hidden="true" />{d}</p> : null;
}

function iconeNicho(nicho: string, categoria: string) {
  const n = `${nicho} ${categoria}`.toLowerCase();
  if (/bebida|refri|suco|drink/.test(categoria.toLowerCase())) return CupSoda;
  if (/hamb|burg|lanche/.test(n)) return Sandwich;
  if (/pizza/.test(n)) return Pizza;
  if (/barb|cabel|sal[aã]o|beleza|unha/.test(n)) return Scissors;
  if (/pet|veterin|banho e tosa/.test(n)) return PawPrint;
  if (/caf[eé]|padaria/.test(n)) return Coffee;
  if (/doce|bolo|confeit/.test(n)) return Cake;
  if (/a[cç]a[ií]|sorvete/.test(n)) return IceCreamBowl;
  if (/seguran[cç]a|cftv|alarme|cerca el/.test(n)) return /instala|servi|manuten|visita/.test(categoria.toLowerCase()) ? Wrench : ShieldCheck;
  if (/oficina|mec[aâ]n|auto/.test(n)) return Wrench;
  if (/academia|fitness|personal/.test(n)) return Dumbbell;
  if (/est[eé]tica|spa/.test(n)) return Sparkle;
  if (/marmit|restaurante|comida|cozinha|self/.test(n)) return CookingPot;
  return Utensils;
}

export function SemFoto({ p, size = 56 }: { p: Produto; size?: number }) {
  const { bundle } = useSite();
  const I = iconeNicho(bundle.site.nicho ?? "", p.categoria);
  // Sites waiting for real packaging photos: neutral card with the notice only — no colored block, no icon.
  if (bundle.site.aviso_sem_foto) return (
    <span className="grid h-full w-full place-items-center border border-dashed border-s-line bg-s-surface p-2" role="img" aria-label={`${p.nome}: sem capa, aguardando foto real do produto`}>
      {size >= 40 && <span className="text-center text-[11px] font-bold leading-tight text-s-soft">SEM CAPA<br />AGUARDANDO FOTO REAL DO PRODUTO</span>}
    </span>
  );
  return (
    <span className="sem-foto relative grid h-full w-full place-items-center" role="img" aria-label={p.nome}>
      <I size={size} strokeWidth={1.5} className="text-on-c1 opacity-35" aria-hidden="true" />
    </span>
  );
}

/** Product photo; falls back to the niche gradient + icon if the image fails to load. */
function FotoProduto({ p }: { p: Produto }) {
  const [falhou, setFalhou] = useState(false);
  const { bundle } = useSite();
  if (!p.foto_url || falhou) return <SemFoto p={p} />;
  const embalagem = bundle.site.aviso_sem_foto || pacote(bundle.site).id === "seguranca";
  return <><img src={img(p.foto_url)} alt={p.nome} loading="lazy" onError={() => setFalhou(true)} className={`h-full w-full transition duration-500 ${embalagem ? "bg-white object-contain p-2" : "object-cover group-hover:scale-105"}`} />{bundle.site.aviso_sem_foto && <SeloIlustrativa />}</>;
}

export const AVISO_ILUSTRATIVA = "Imagem meramente ilustrativa";
/** Corner notice drawn over every photo of sites flagged aviso_sem_foto (parent must be relative). */
function SeloIlustrativa() {
  return <span className="pointer-events-none absolute bottom-1 right-1 rounded bg-black/65 px-1.5 py-0.5 text-[9px] font-semibold leading-none text-white">{AVISO_ILUSTRATIVA}</span>;
}
/** Caption under the photo, same sites. */
function LegendaIlustrativa({ p }: { p: Produto }) {
  const { bundle } = useSite();
  if (!bundle.site.aviso_sem_foto || !p.foto_url) return null;
  return <p className="px-3 pt-1 text-[10px] italic leading-tight text-s-soft">{AVISO_ILUSTRATIVA}</p>;
}

/** Sale-mode tab: only for products whose form of sale was set by the store. */
function AbaVenda({ p }: { p: Produto }) {
  if (!p.forma_venda) return null;
  return <span className="mt-1 inline-flex w-fit rounded-full border border-c1 px-2 py-0.5 text-[11px] font-bold text-c1">{rotuloForma(p)}</span>;
}

function sufixoQtd(p: Produto) { const f = formaVenda(p); return f === "fracionado" ? "g" : f === "quilo" ? "kg" : undefined; }

/** Quantity picker that follows the product's form of sale. */
function EscolhaVenda({ p, valor, onChange, disabled }: { p: Produto; valor: number; onChange: (v: number) => void; disabled?: boolean }) {
  const f = formaVenda(p);
  return (
    <div className="space-y-3">
      {f === "fracionado" && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Escolha os gramas">
          {GRAMAS.map((g) => <button key={g} type="button" disabled={disabled} aria-pressed={valor === g} onClick={() => onChange(g)} className={`h-10 rounded-full px-4 text-sm font-semibold ${valor === g ? "bg-c1 text-on-c1" : "border border-s-line bg-s-card"}`}>{g} g</button>)}
          <button type="button" disabled={disabled} aria-pressed={valor === 1000} onClick={() => onChange(1000)} className={`h-10 rounded-full px-4 text-sm font-semibold ${valor === 1000 ? "bg-c1 text-on-c1" : "border border-s-line bg-s-card"}`}>1 kg</button>
        </div>
      )}
      {f === "quilo" && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Escolha os quilos">
          {[1, 2, 3].map((k) => <button key={k} type="button" disabled={disabled} aria-pressed={valor === k} onClick={() => onChange(k)} className={`h-10 rounded-full px-4 text-sm font-semibold ${valor === k ? "bg-c1 text-on-c1" : "border border-s-line bg-s-card"}`}>{k} kg</button>)}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Quantidade nome={p.nome} valor={valor} onChange={onChange} disabled={disabled} passo={passoInicial(p)} max={maxQtd(p)} sufixo={sufixoQtd(p)} />
        {valor > 0 && f !== "unidade" && <span className="text-right text-sm"><span className="block text-s-soft">{textoQtd(p, valor)}</span><strong className="text-lg">{aproximado(p) ? "≈ " : ""}{brl(subtotal(p, valor))}</strong></span>}
      </div>
      {f === "fracionado" && <p className="text-xs text-s-soft">Ou digite os gramas no campo acima. Total {valor ? textoPeso(valor) : "0 g"}.</p>}
      {aproximado(p) && <p role="note" className="rounded-xl bg-s-surface p-3 text-xs font-semibold">{AVISO_BALANCA}</p>}
    </div>
  );
}

function DiasChip({ p }: { p: Produto }) {
  if (!p.dias?.length) return null;
  return <p className="mt-1 text-xs font-semibold text-c1">{p.dias.map((d) => DIAS_CURTOS[d]).join(" · ")}</p>;
}

/** Daily promotions carousel: after the hero, before the catalog. Hidden when nothing is live. */
export function CarrosselPromocoes() {
  const { bundle } = useSite();
  const itens = useMemo(() => promocoesAtivas(bundle.produtos, bundle.promocoes ?? [], hojeSP()), [bundle]);
  const [i, setI] = useState(0);
  const [modal, setModal] = useState<Produto | null>(null);
  const [pausa, setPausa] = useState(false);
  const n = itens.length;
  useEffect(() => { if (n < 2 || pausa) return; const t = setInterval(() => setI((x) => (x + 1) % n), 5000); return () => clearInterval(t); }, [n, pausa]);
  if (!n) return null;
  const atual = itens[Math.min(i, n - 1)];
  const p = atual.produto;
  const real = Number(p.preco);
  const promo = Number(atual.promo.preco_promo);
  return (
    <section aria-label="Promoções do dia" className="mx-auto mt-8 w-full max-w-6xl px-4" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
      <h2 className="font-title mb-3 text-2xl font-bold">Promoções do dia</h2>
      <div className="relative overflow-hidden rounded-[var(--r)] bg-c1 text-on-c1 shadow-xl">
        <button type="button" onClick={() => setModal(p)} className="grid w-full items-center gap-4 p-4 text-left sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8 sm:p-8" aria-label={`${p.nome}: de ${brl(real)} por ${brl(promo)}`}>
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
            {p.foto_url ? <><img src={img(p.foto_url)} alt={p.nome} className="h-full w-full object-contain p-2" />{bundle.site.aviso_sem_foto && <SeloIlustrativa />}</> : <SemFoto p={p} />}
          </div>
          <div className="min-w-0 space-y-2 pb-6 sm:pb-0">
            {atual.promo.mensagem && <p className="inline-block rounded-full bg-c3 px-3 py-1 text-sm font-bold text-on-c3">{atual.promo.mensagem}</p>}
            <p className="font-title break-words text-2xl font-bold sm:text-4xl">{p.nome}</p>
            {p.categoria && <p className="text-sm opacity-80">{p.categoria}{p.subcategoria ? ` · ${p.subcategoria}` : ""}</p>}
            <p className="text-base line-through opacity-75">De {brl(real)}{sufixoUnidade(p)}</p>
            <p className="text-4xl font-extrabold sm:text-5xl">Por {brl(promo)}<span className="text-base font-semibold">{sufixoUnidade(p)}</span></p>
            <span className="sbtn sbtn-c3 mt-2 inline-flex">Ver produto</span>
          </div>
        </button>
        {n > 1 && (<>
          <button type="button" aria-label="Promoção anterior" onClick={() => setI((i - 1 + n) % n)} className="icon-btn absolute left-2 top-1/3 sm:top-1/2">‹</button>
          <button type="button" aria-label="Próxima promoção" onClick={() => setI((i + 1) % n)} className="icon-btn absolute right-2 top-1/3 sm:top-1/2">›</button>
          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-2">
            {itens.map((o, k) => <button key={o.promo.id} type="button" aria-label={`Ver promoção ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`h-2.5 rounded-full bg-c3 transition-all ${k === i ? "w-6" : "w-2.5 opacity-50"}`} />)}
          </div>
        </>)}
      </div>
      {modal && <ModalProduto p={modal} onClose={() => setModal(null)} />}
    </section>
  );
}

function ModalProduto({ p, onClose }: { p: Produto; onClose: () => void }) {
  const { carrinho, setQtd, bundle, alvo } = useSite();
  const ok = disponivelHoje(bundle.site, p, alvo.dia);
  useTravarFundo(true, onClose);
  return paraSite(
    <div className="fixed inset-0 z-[200] flex items-end justify-center overscroll-contain bg-black/55 sm:items-center" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.nome}>
      <div className="scard max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-b-none sm:rounded-[var(--r)]" onClick={(e) => e.stopPropagation()}>
        {p.foto_url && <div className="relative"><img src={img(p.foto_url)} alt={p.nome} loading="lazy" decoding="async" className={`aspect-[4/3] w-full ${bundle.site.aviso_sem_foto ? "bg-white object-contain p-3" : "object-cover"}`} />{bundle.site.aviso_sem_foto && <SeloIlustrativa />}</div>}
        <LegendaIlustrativa p={p} />
        {!p.foto_url && bundle.site.aviso_sem_foto && <div className="aspect-[4/3] w-full"><SemFoto p={p} /></div>}
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-title text-2xl font-bold">{p.nome}</h3>
            <button autoFocus className="icon-btn" aria-label="Fechar" onClick={onClose}><X size={16} /></button>
          </div>
          <DiasChip p={p} /><DataProduto p={p} />
          {p.descricao && <p className="mt-3 whitespace-pre-line text-s-soft"><Negrito texto={p.descricao} /></p>}
          {!ok && <p role="note" className="mt-3 rounded-xl bg-s-surface p-3 text-sm">Não é o dia deste prato. Disponível apenas no dia indicado acima.</p>}
          {p.forma_venda ? (
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-2"><span className="text-xl font-extrabold"><Preco p={p} /></span><AbaVenda p={p} /></div>
              <EscolhaVenda p={p} valor={carrinho[p.id] ?? 0} onChange={(v) => setQtd(p.id, v)} disabled={!ok} />
            </div>
          ) : (
          <div className="mt-6 flex items-center justify-between">
            <span className="text-xl font-extrabold"><Preco p={p} /></span>
            <Quantidade nome={p.nome} valor={carrinho[p.id] ?? 0} onChange={(v) => setQtd(p.id, v)} disabled={!ok} />
          </div>)}
        </div>
      </div>
    </div>
  );
}

function CardDemo({ p }: { p: Produto }) {
  const [aviso, setAviso] = useState(false);
  return (
    <div className="scard relative flex flex-col overflow-hidden border-dashed" onClick={() => setAviso(true)}>
      <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(135deg,var(--c1),var(--c3))]">
        {(() => { const src = imagemDemo(p.categoria, p.subcategoria); return src ? <img src={src} alt="" loading="lazy" width={944} height={704} className="h-full w-full object-cover" /> : <FotoProduto p={p} />; })()}
        <span className="absolute left-2 top-2 rounded-full bg-c3 px-2.5 py-1 text-xs font-black text-on-c3">DEMONSTRAÇÃO</span>
      </div>
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <h3 className="font-bold leading-snug">{p.nome}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-s-soft">{semAsteriscos(p.descricao)}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="font-extrabold">{brl(Number(p.preco))}</span>
          <button className="grid h-11 w-11 place-items-center rounded-xl bg-c1 text-xl font-bold text-on-c1 opacity-70" aria-label={`Adicionar ${p.nome}`} onClick={(e) => { e.stopPropagation(); setAviso(true); }}>+</button>
        </div>
        {aviso && <p role="alert" className="mt-2 rounded-lg bg-s-surface p-2 text-xs font-semibold">{AVISO_DEMO}</p>}
      </div>
    </div>
  );
}

function CardProduto({ p, onOpen }: { p: Produto; onOpen: () => void }) {
  if (ehDemo(p)) return <CardDemo p={p} />;
  const { carrinho, setQtd, bundle, alvo } = useSite();
  const q = carrinho[p.id] ?? 0;
  const ok = disponivelHoje(bundle.site, p, alvo.dia);
  const sel = q > 0;
  const ag = bundle.site.tipo === "agendamento";
  if (ag) {
    return (
      <div className={`scard flex cursor-pointer flex-col overflow-hidden p-4 transition md:p-5 ${sel ? "ring-2 ring-c1" : ""}`} onClick={onOpen}>
        {p.foto_url && <div className="-mx-4 -mt-4 mb-3 overflow-hidden md:-mx-5 md:-mt-5"><img src={img(p.foto_url)} alt={p.nome} loading="lazy" className="aspect-[16/9] w-full object-cover" /></div>}
        <h3 className="truncate font-title text-lg font-bold">{p.nome}</h3>
        {p.descricao && <p className="mt-1 line-clamp-2 text-sm text-s-soft">{semAsteriscos(p.descricao)}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <span className="min-w-0 font-extrabold"><Preco p={p} />{sel && <span className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-c1"><Check size={14} />Escolhido</span>}</span>
          <button data-pedido className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${sel ? "bg-c1 text-on-c1" : "border border-s-line"}`} aria-label={sel ? `Remover ${p.nome}` : `Adicionar ${p.nome}`} aria-pressed={sel} onClick={(e) => { e.stopPropagation(); setQtd(p.id, sel ? 0 : 1); }}>
            {sel ? <Check size={18} /> : <span className="text-xl leading-none">+</span>}
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className={`scard group flex cursor-pointer flex-col overflow-hidden transition ${sel ? "ring-2 ring-c1 ring-offset-2 ring-offset-[var(--s-bg)]" : ""} ${!ok ? "[&_img]:opacity-60 [&_img]:grayscale" : ""}`} onClick={onOpen}>
      <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(135deg,var(--c1),var(--c2))]">
        <FotoProduto p={p} />
        {p.tag && <span className="absolute left-2 top-2 rounded-full bg-c3 px-2.5 py-1 text-xs font-bold text-on-c3">{p.tag}</span>}
        {sel && <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-c1 px-2.5 py-1 text-xs font-bold text-on-c1"><Check size={12} />Selecionado</span>}
      </div>
      <LegendaIlustrativa p={p} />
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <h3 className={`font-bold leading-snug [overflow-wrap:break-word] ${p.forma_venda ? "min-h-[2.6em] text-[0.9em]" : ""}`}>{p.nome}</h3>
        <AbaVenda p={p} />
        <DiasChip p={p} /><DataProduto p={p} />
        {p.descricao && <p className="mt-1 line-clamp-2 text-sm text-s-soft">{semAsteriscos(p.descricao)}</p>}
        {!ok && <p className="mt-2 text-xs text-s-soft">Não é o dia deste prato. Disponível apenas no dia indicado acima.</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="font-extrabold"><Preco p={p} /></span>
          {q > 0 ? (p.forma_venda && formaVenda(p) !== "unidade"
              ? <button data-pedido className="rounded-xl border border-c1 px-3 py-2 text-sm font-bold text-c1" onClick={(e) => { e.stopPropagation(); onOpen(); }}>{textoQtd(p, q)} · {aproximado(p) ? "≈ " : ""}{brl(subtotal(p, q))}</button>
              : <Quantidade nome={p.nome} valor={q} onChange={(v) => setQtd(p.id, v)} disabled={!ok} />)
            : <button data-pedido disabled={!ok} className="grid h-11 w-11 place-items-center rounded-xl bg-c1 text-xl font-bold text-on-c1 shadow-md disabled:opacity-40" aria-label={`Adicionar ${p.nome}`} onClick={(e) => { e.stopPropagation(); if (p.forma_venda && formaVenda(p) === "fracionado") onOpen(); else setQtd(p.id, 1); }}>+</button>}
        </div>
      </div>
    </div>
  );
}

function semAcento(t: string) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

const ALTURAS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[5/4]"];

/** Small marketplace-style card for the mobile app grid (2 or 3 per row). */
function CardMini({ p, i, col, onOpen }: { p: Produto; i: number; col: number; onOpen: () => void }) {
  const { carrinho, setQtd, bundle, alvo } = useSite();
  const s = bundle.site;
  const ag = s.tipo === "agendamento";
  const q = carrinho[p.id] ?? 0;
  const ok = ehDemo(p) || disponivelHoje(s, p, alvo.dia);
  const pequeno = col === 3;
  const add = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (ehDemo(p)) return;
    if (ag) setQtd(p.id, q ? 0 : 1);
    else if (p.forma_venda && formaVenda(p) === "fracionado") onOpen();
    else setQtd(p.id, q + 1);
  };
  return (
    <div role="button" tabIndex={0} onClick={ehDemo(p) ? undefined : onOpen} onKeyDown={(e) => { if (e.key === "Enter" && !ehDemo(p)) onOpen(); }} aria-label={`Abrir ${p.nome}`}
      className={`scard group mb-2 flex break-inside-avoid cursor-pointer flex-col overflow-hidden ${q ? "ring-2 ring-c1" : ""} ${!ok ? "[&_img]:opacity-60 [&_img]:grayscale" : ""}`}>
      <div className={`relative ${ALTURAS[i % ALTURAS.length]} overflow-hidden bg-[linear-gradient(135deg,var(--c1),var(--c2))]`}>
        {ehDemo(p) ? <span className="absolute inset-0 grid place-items-center p-1 text-center text-[10px] font-bold text-on-c1">Demonstração</span> : <FotoProduto p={p} />}
        {q > 0 && <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-c1 px-1 text-[10px] font-bold text-on-c1">{ag ? <Check size={11} /> : q}</span>}
      </div>
      {!ehDemo(p) && <LegendaIlustrativa p={p} />}
      <div className={`flex flex-1 flex-col ${pequeno ? "gap-0.5 p-1.5" : "gap-1 p-2.5"}`}>
        <h3 className={`font-bold leading-tight [overflow-wrap:break-word] ${pequeno ? "text-[10px]" : "text-[13px]"}`}>{p.nome}</h3>
        {s.nota_google ? <Estrelas n={Math.round(Number(s.nota_google))} size={pequeno ? 9 : 12} /> : null}
        <span className={`font-extrabold ${pequeno ? "text-[11px]" : "text-sm"}`}><Preco p={p} /></span>
        <button data-pedido type="button" disabled={!ok} onClick={add}
          className={`mt-auto w-full rounded-lg font-bold disabled:opacity-40 ${pequeno ? "h-7 text-[10px]" : "h-9 text-xs"} ${q && ag ? "border border-c1 text-c1" : "bg-c1 text-on-c1"}`}>
          {ag ? (q ? "Escolhido" : "Agendar") : q ? `+ (${q})` : "Adicionar"}
        </button>
      </div>
    </div>
  );
}

/** Mobile: 2/3-per-row masonry (when the site enables it); desktop keeps the original grid. */
function Grade({ itens, grade, onOpen }: { itens: Produto[]; grade: string; onOpen: (p: Produto) => void }) {
  const { bundle } = useSite();
  const col = bundle.site.pwa_colunas;
  const desk = <>{itens.map((p) => <CardProduto key={p.id} p={p} onOpen={() => onOpen(p)} />)}</>;
  if (col !== 2 && col !== 3) return <div className={grade}>{desk}</div>;
  return (
    <>
      <div data-pwa-grade={col} className={`md:hidden ${col === 3 ? "columns-3" : "columns-2"} gap-2`}>
        {itens.map((p, i) => <CardMini key={p.id} p={p} i={i} col={col} onOpen={() => onOpen(p)} />)}
      </div>
      <div className={`hidden md:grid ${grade.replace(/^grid\s*/, "")}`}>{desk}</div>
    </>
  );
}

/** Big catalogs show 24 cards at a time with a "Ver mais" button. */
function Lote({ itens, grade, onOpen }: { itens: Produto[]; grade: string; onOpen: (p: Produto) => void }) {
  const [n, setN] = useState(24);
  return (
    <>
      <Grade itens={itens.slice(0, n)} grade={grade} onOpen={onOpen} />
      {itens.length > n && <div className="mt-4 text-center"><button type="button" className="sbtn sbtn-outline" onClick={() => setN(n + 48)}>Ver mais ({itens.length - n})</button></div>}
    </>
  );
}

/** Barra de Nossos produtos presa no topo: some ao descer e volta na hora ao subir um pouquinho (só quando está presa). */
function useBarraRecolhe() {
  const ref = useRef<HTMLDivElement>(null);
  const [esconde, setEsconde] = useState(false);
  useEffect(() => {
    let ult = window.scrollY;
    const rolar = () => {
      const y = window.scrollY; const d = y - ult; const el = ref.current;
      if (Math.abs(d) <= 3 || !el) return;
      ult = y;
      const css = getComputedStyle(el); const topo = parseFloat(css.top) || 0;
      const presa = el.getBoundingClientRect().top <= topo + 2 && y > 200;
      setEsconde(d > 0 && presa);
    };
    window.addEventListener("scroll", rolar, { passive: true });
    return () => window.removeEventListener("scroll", rolar);
  }, []);
  return { ref, esconde };
}

export function Catalogo() {
  const { bundle, alvo, avisoProdutos, calc } = useSite();
  const s = bundle.site;
  const declarada = useMemo(() => lerEstrutura(s.estrutura_categorias), [s.estrutura_categorias]);
  // Sem demonstração ligada, pasta/subpasta sem produto real fica escondida do cliente (continua salva no admin).
  const estrutura = useMemo(() => s.mostrar_demo ? declarada : declarada
    .map((e) => ({ ...e, subcategorias: e.subcategorias.filter((sb) => bundle.produtos.some((p) => p.categoria === e.categoria && p.subcategoria === sb)) }))
    .filter((e) => bundle.produtos.some((p) => p.categoria === e.categoria)), [declarada, s.mostrar_demo, bundle.produtos]);
  const todos = useMemo(() => [...bundle.produtos, ...(gerarDemos(bundle.produtos, estrutura, s.mostrar_demo) as unknown as Produto[])], [bundle.produtos, estrutura, s.mostrar_demo]);
  const cats = useMemo(() => categoriasComEstrutura(bundle.produtos, estrutura), [bundle.produtos, estrutura]);
  const [aba, setAba] = useState(0);
  const [subSel, setSubSel] = useState<string | null>(null);
  const [modal, setModal] = useState<Produto | null>(null);
  const [verOutros, setVerOutros] = useState(false);
  const [busca, setBusca] = useState("");
  const barra = useBarraRecolhe();
  const modoMenu = ehModoMenu(s.menu_categorias) ? s.menu_categorias : null;
  const menuGrade = modoMenu === "grade";
  const misto = modoMenu === "misto";
  const [nivel, setNivel] = useState<"cats" | "subs">("cats");
  const painelRef = useRef<HTMLDivElement>(null);
  /** Depois de trocar a pasta, leva ao começo dos produtos só se a pessoa já passou dele (nunca volta ao topo da página). */
  const irParaProdutos = () => requestAnimationFrame(() => {
    const p = painelRef.current; const b = barra.ref.current; if (!p || !b) return;
    const topoBarra = parseFloat(getComputedStyle(b).top) || 0;
    const alvoY = p.getBoundingClientRect().top + window.scrollY - topoBarra - b.offsetHeight - 8;
    if (window.scrollY > alvoY) window.scrollTo({ top: alvoY });
  });
  const ag = s.tipo === "agendamento";
  const dia = alvo.dia;
  if (!cats.length) return null;
  const termo = semAcento(busca.trim());
  const catAtual = cats[Math.min(aba, cats.length - 1)];
  const subsCat = estrutura.length ? subcategoriasComEstrutura(bundle.produtos, estrutura, catAtual) : [];
  const lista = termo ? bundle.produtos.filter((p) => semAcento(p.nome).includes(termo)) : todos.filter((p) => p.categoria === catAtual && (!subSel || p.subcategoria === subSel));
  const porDia = s.bloquear_por_dia && lista.some((p) => p.dias?.length);
  const doDia = porDia ? lista.filter((p) => !p.dias?.length || p.dias.includes(dia)) : lista;
  const outros = porDia ? lista.filter((p) => p.dias?.length && !p.dias.includes(dia)) : [];
  const grupos = [1, 2, 3, 4, 5, 6, 0].filter((d) => d !== dia).map((d) => ({ d, itens: outros.filter((p) => p.dias?.includes(d)) })).filter((g) => g.itens.length);
  const grade = ag ? "grid gap-3 md:grid-cols-2 md:gap-4" : estrutura.length ? "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4" : "grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3 xl:grid-cols-4";
  const lote = (itens: Produto[], chave: string) => <Lote key={`${catAtual}|${subSel}|${termo}|${chave}`} itens={itens} grade={grade} onOpen={setModal} />;
  const pk = pacote(bundle.site);
  const subsDe = (c: string) => estrutura.length ? subcategoriasComEstrutura(bundle.produtos, estrutura, c) : [];
  const menuProps: MenuProps = {
    cats, aba: Math.min(aba, cats.length - 1), nivel, subs: subsCat, subSel, icone: (n) => iconeDoSite(s, n), subsDe,
    onCategoria: (i) => { setAba(i); setSubSel(null); setVerOutros(false); if (menuGrade && subsDe(cats[i]).length) setNivel("subs"); irParaProdutos(); },
    onSub: (sb) => { setSubSel(sb); irParaProdutos(); },
    onVoltar: () => setNivel("cats"),
    onEscolher: (i, sb) => { setAba(i); setSubSel(sb); setVerOutros(false); irParaProdutos(); },
  };
  const tituloDia = !pk.comida ? (alvo.encomenda ? `Para o próximo dia de abertura${alvo.dataTxt ? ` (${alvo.dataTxt})` : ""}` : `Disponíveis hoje (${DIAS[dia].toLowerCase()})`) : alvo.encomenda ? `Pratos do próximo dia de abertura${alvo.dataTxt ? ` (${alvo.dataTxt})` : ""}` : `Pratos de hoje (${DIAS[dia].toLowerCase()})`;
  return (
    <Secao id="catalogo" titulo={bundle.textos.titulo_catalogo || pk.catalogo} sub={bundle.textos.sub_catalogo || pk.subCatalogo}>
      {bundle.site.tipo === "agendamento" && bundle.produtos.some((p) => Number(p.preco) > 0) && <p className="mb-4 rounded-xl bg-s-surface p-3 text-sm">Os valores são "a partir de". {AVISO_VALOR}</p>}
      <FraseImpacto n={0} />
      {avisoProdutos && calc.itens === 0 && <p role="status" className="mb-4 rounded-xl border-2 border-c1 bg-s-surface p-4 font-semibold">Escolha um produto para começar seu pedido. Toque no + para adicionar, depois finalize no carrinho.</p>}
      {alvo.encomenda && !ag && pk.tipo === "pedido" && <p role="status" className="mb-6 flex items-center gap-2 rounded-xl bg-s-surface p-4 font-semibold"><CalendarClock size={18} className="text-c1" />Estamos fechados agora. Seu pedido fica para o próximo dia de abertura{alvo.dataTxt ? `, ${alvo.dataTxt}` : ""}.</p>}
      {bundle.produtos.length > 1 && (
        <label className="relative mb-3 block md:mb-4">
          <span className="sr-only">Buscar produto pelo nome</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-s-soft" aria-hidden="true" />
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder={ag ? "Buscar serviço pelo nome" : "Buscar produto pelo nome"} className="sinput h-12 w-full pl-11" />
        </label>
      )}
      {termo && <p role="status" className="mb-4 text-sm text-s-soft">{lista.length ? `${lista.length} resultado${lista.length > 1 ? "s" : ""} para "${busca.trim()}"` : `Nenhum produto encontrado para "${busca.trim()}".`}</p>}
      {((cats.length > 1 && !termo) || (subsCat.length > 0 && !termo)) && (
      <div ref={barra.ref} data-barra-produtos={barra.esconde ? "recolhida" : "aberta"}
        className={`sticky top-[calc(var(--admin-h,0px)+var(--cab-h,56px))] z-30 -mx-4 mb-4 space-y-2 border-b border-s-line bg-s-bg px-4 py-2 transition-transform duration-200 md:mx-0 md:px-0 ${menuGrade ? "pt-4 md:pt-5" : ""} ${misto ? "md:hidden" : ""} ${barra.esconde ? "pointer-events-none invisible opacity-0 -translate-y-[calc(100%+var(--cab-h,56px)+var(--admin-h,0px))]" : "translate-y-0"}`}>
      {modoMenu ? <MenuCategorias modo={misto ? "linha" : modoMenu} {...menuProps} /> : (<>
      {cats.length > 1 && !termo && (
        <div role="tablist" aria-label="Categorias" className="barra-linha flex gap-2">
          {cats.map((c, i) => (
            <button key={c} role="tab" id={`tab-${i}`} aria-selected={aba === i} aria-controls="painel-cat" onClick={() => { setAba(i); setSubSel(null); setVerOutros(false); }}
              className={`${estrutura.length ? "h-10 px-4 text-sm md:h-11 md:px-5 md:text-base" : "h-11 px-5"} shrink-0 whitespace-nowrap rounded-full font-semibold transition ${aba === i ? "bg-c1 text-on-c1 shadow-md" : "border border-s-line bg-s-card"}`}>{c}</button>
          ))}
        </div>
      )}
      {subsCat.length > 0 && !termo && (
        <div aria-label={`Subcategorias de ${catAtual}`} className="barra-linha flex gap-2">
          {[null, ...subsCat].map((sb) => (
            <button key={sb ?? "_todos"} aria-pressed={subSel === sb} onClick={() => setSubSel(sb)}
              className={`h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition ${subSel === sb ? "bg-c3 text-on-c3" : "border border-s-line bg-s-card"}`}>{sb ?? `Tudo em ${catAtual}`}</button>
          ))}
        </div>
      )}
      </>)}
      </div>
      )}
      <div className={misto && !termo ? "md:grid md:grid-cols-[16rem_minmax(0,1fr)] md:items-start md:gap-6" : ""}>
      {misto && !termo && <aside className="sticky top-[calc(var(--admin-h,0px)+var(--cab-h,56px)+12px)] hidden max-h-[calc(100vh-var(--cab-h,56px)-24px)] overflow-y-auto md:block"><MenuMistoLateral {...menuProps} /></aside>}
      <div ref={painelRef} role="tabpanel" id="painel-cat" aria-labelledby={`tab-${aba}`} className="scroll-mt-0">
        {!termo && !lista.length && !estrutura.length && <p role="status" className="rounded-xl bg-s-surface p-4 text-s-soft">Ainda não há produtos {subSel ? `em ${subSel}` : `em ${catAtual}`}. Em breve.</p>}
        {porDia && <h3 className="mb-4 font-title text-2xl font-bold">{tituloDia}</h3>}
        {porDia && !doDia.length && <p role="status" className="mb-4 flex items-center gap-2 rounded-xl bg-s-surface p-4 font-semibold"><Info size={18} className="text-c1" />Nenhum prato para este dia. Veja os dos outros dias abaixo.</p>}
        {(() => {
          if (!termo && !subSel && subsCat.length) {
            const sem = doDia.filter((p) => !p.subcategoria || !subsCat.includes(p.subcategoria));
            return <div className="space-y-8">
              <h3 className="font-title text-2xl font-bold md:text-3xl">{catAtual}</h3>
              {sem.length > 0 && lote(sem, "_sem")}
              {subsCat.map((sb) => { const it = doDia.filter((p) => p.subcategoria === sb); return (
                <div key={sb}>
                  <h4 className="mb-3 font-title text-xl font-bold md:text-2xl">{sb}</h4>
                  {it.length ? lote(it, sb) : <p className="rounded-xl bg-s-surface p-4 text-sm text-s-soft">Ainda não há produtos em {sb}.</p>}
                </div>); })}
            </div>;
          }
          if (!termo && estrutura.length) return <div className="space-y-4"><h3 className="font-title text-2xl font-bold md:text-3xl">{subSel ?? catAtual}</h3>{doDia.length ? lote(doDia, "_tudo") : <p className="rounded-xl bg-s-surface p-4 text-sm text-s-soft">Ainda não há produtos em {subSel ?? catAtual}.</p>}</div>;
          const comSub = !termo && !subSel && doDia.some((p) => p.subcategoria);
          if (!comSub) return lote(doDia, "_lista");
          return <div className="space-y-8">{gruposDaCategoria(doDia, catAtual).map((g) => (
            <div key={g.sub ?? "_"}>
              {g.sub && <h3 className="mb-3 font-title text-xl font-bold md:text-2xl">{g.sub}</h3>}
              <Grade itens={g.itens} grade={grade} onOpen={setModal} />
            </div>
          ))}</div>;
        })()}
        {grupos.length > 0 && (
          <div className="mt-8">
            <button className="sbtn sbtn-outline w-full sm:w-auto" aria-expanded={verOutros} aria-controls="outros-dias" onClick={() => setVerOutros(!verOutros)}>
              <ChevronDown className={`transition ${verOutros ? "rotate-180" : ""}`} />{verOutros ? "Esconder pratos dos outros dias" : "Ver pratos dos outros dias"}
            </button>
            {verOutros && (
              <div id="outros-dias" className="mt-6 space-y-8">
                <p className="text-sm text-s-soft">Só para consulta. Cada prato pode ser pedido no dia dele.</p>
                {grupos.map((g) => (
                  <div key={g.d}>
                    <h4 className="mb-3 font-title text-xl font-bold">{DIAS[g.d]}</h4>
                    <Grade itens={g.itens} grade={grade} onOpen={setModal} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      </div>
      {modal && <ModalProduto p={modal} onClose={() => setModal(null)} />}
    </Secao>
  );
}

export function CardapioSemana() {
  const { bundle, carrinho, setQtd, alvo } = useSite();
  const s = bundle.site;
  const hoje = alvo.dia;
  const [dia, setDia] = useState(hoje === 0 ? 1 : hoje);
  if (!s.bloquear_por_dia) return null;
  const doDia = bundle.produtos.filter((p) => p.dias?.includes(dia));
  return (
    <Secao id="semana" titulo="Cardápio da semana" sub="Cada dia tem seus pratos. Só dá para pedir os de hoje." className="bg-s-surface">
      <div role="tablist" aria-label="Dias da semana" className="mb-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {[1, 2, 3, 4, 5, 6].map((d) => (
          <button key={d} role="tab" aria-selected={dia === d} aria-controls="painel-dia" onClick={() => setDia(d)}
            className={`rounded-2xl px-3 py-3 text-left transition ${dia === d ? "bg-c1 text-on-c1 shadow-lg" : "bg-s-card border border-s-line"}`}>
            <span className="block font-bold">{DIAS[d]}</span>
            <span className="block text-xs opacity-95">{d === hoje ? "Hoje" : "Ver pratos"}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="painel-dia" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {doDia.map((p) => {
          const ok = dia === hoje;
          return (
            <div key={p.id} className="scard flex items-center gap-3 p-3">
              {p.foto_url ? <span className="relative block h-16 w-16 shrink-0 overflow-hidden rounded-xl"><img src={img(p.foto_url)} alt="" loading="lazy" className="h-16 w-16 object-cover" />{bundle.site.aviso_sem_foto && <SeloIlustrativa />}</span> : <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-xl"><SemFoto p={p} size={24} /></span>}
              <div className="min-w-0 flex-1">
                <p className="font-bold">{p.nome}</p>
                <p className="text-sm text-s-soft">{precoTxt(p)}</p>
              </div>
              {ok ? <Quantidade nome={p.nome} valor={carrinho[p.id] ?? 0} onChange={(v) => setQtd(p.id, v)} /> : <span className="text-xs text-s-soft">Só na {DIAS[dia].toLowerCase()}</span>}
            </div>
          );
        })}
        {!doDia.length && <p className="text-s-soft">Nenhum prato cadastrado para este dia.</p>}
      </div>
    </Secao>
  );
}

export function ComoFunciona() {
  const { bundle } = useSite();
  const ag = bundle.site.tipo === "agendamento";
  const passos = pacote(bundle.site).passos;
  return (
    <Secao id="como-funciona" titulo={bundle.textos.titulo_como || "Como funciona"}>
      <ol className="relative grid gap-4 md:grid-cols-3 md:gap-5">
        <span aria-hidden="true" className="absolute bottom-6 left-[23px] top-6 w-0.5 bg-s-line md:hidden" />
        {passos.map(([t, d], i) => (
          <li key={t} className="relative flex gap-4 md:scard md:block md:p-6">
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-s-card ring-2 ring-c1 md:block md:h-auto md:w-auto md:rounded-none md:bg-transparent md:ring-0">
              <span className="t3d t3d-title fill-c1 font-title text-2xl font-black md:t3d-hero md:text-6xl" data-t={String(i + 1)}><span>{i + 1}</span></span>
            </span>
            <div className="min-w-0 pt-1 md:pt-0">
              <p className="text-lg font-bold md:mt-4 md:text-xl">{t}</p>
              <p className="mt-0.5 text-sm text-s-soft md:mt-1 md:text-base">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </Secao>
  );
}

const ICONES = [Heart, Flame, Utensils, Bike, ShieldCheck, Store, Leaf, Sparkles];
const ICONES_AUTO = [SearchCheck, Users, Cog, CarFront, ShieldCheck, Wrench, Gauge, Sparkles];
/** Icon by meaning of the text for car workshops; fallback by position. */
function iconeAuto(t: string, i: number) {
  const n = t.toLowerCase();
  if (/diagn|scanner|avalia/.test(n)) return SearchCheck;
  if (/equipe|mec[aâ]nico|especialist|t[eé]cnic/.test(n)) return Users;
  if (/pe[cç]a|original|qualidade/.test(n)) return Cog;
  if (/entrega|leva|carro|ve[ií]culo|prazo/.test(n)) return CarFront;
  if (/garantia|seguran|confian/.test(n)) return ShieldCheck;
  if (/pre[cç]o|or[cç]amento|justo/.test(n)) return BadgeCheck;
  if (/r[aá]pid|tempo|agilidade/.test(n)) return Gauge;
  return ICONES_AUTO[i % ICONES_AUTO.length];
}

export function Sobre() {
  const { bundle } = useSite();
  const s = bundle.site;
  const foto = bundle.fotos.find((f) => f.tipo === "sobre") ?? bundle.fotos.find((f) => f.tipo === "galeria");
  const difs = (bundle.textos.diferenciais ?? "").split("\n").filter(Boolean).map((l) => l.split("|"));
  const oficina = /oficina|mec[aâ]n|auto ?center|funilar|borrachar|autope|el[eé]trica auto/i.test(`${s.nicho} ${s.nome}`);
  const nums = [
    [bundle.textos.anos || (Number(s.total_avaliacoes) > 0 ? "5" : ""), "anos de casa"],
    [bundle.textos.clientes || (Number(s.total_avaliacoes) > 0 ? `${s.total_avaliacoes}+` : ""), "clientes atendidos"],
    [Number(s.total_avaliacoes) > 0 ? String(s.nota_google ?? 5).replace(".", ",") : "", "nota no Google"],
  ].filter(([v]) => v); // never show invented numbers
  return (
    <Secao id="sobre" titulo={bundle.textos.titulo_sobre || "Nossa história"}>
      <div className="grid items-center gap-10 md:grid-cols-2">
        {foto && <img src={img(foto.url)} alt={foto.legenda || `Sobre ${s.nome}`} loading="lazy" className="foto aspect-[4/3] w-full rounded-[var(--r)] object-cover" />}
        <div>
          {s.logo_sobre && s.logo_url && <img src={img(s.logo_url)} alt={`Logo ${s.nome}`} loading="lazy" decoding="async" className="mb-6 h-28 w-auto max-w-full object-contain md:h-36" />}
          <p className="whitespace-pre-line text-lg leading-relaxed"><Negrito texto={bundle.textos.sobre || s.descricao} /></p>
          {s.frase_marca && <blockquote className="mt-6 border-l-4 border-c3 pl-4 font-title text-2xl italic">“{semAsteriscos(s.frase_marca).replace(/^[“"]|[”"]$/g, "")}”</blockquote>}
          {nums.length > 0 && <dl className="mt-8 grid grid-cols-3 gap-3">
            {nums.map(([v, l]) => (
              <div key={l} className="scard p-4 text-center">
                <dt className="sr-only">{l}</dt>
                <dd className="font-title text-3xl font-black text-c1">{v}</dd>
                <dd className="text-xs text-s-soft">{l}</dd>
              </div>
            ))}
          </dl>}
        </div>
      </div>
      {difs.length > 0 && (
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {difs.map(([t, d], i) => {
            const I = oficina ? iconeAuto(t, i) : ICONES[i % ICONES.length];
            return (
              <li key={t} className="scard flex gap-4 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-c3 text-on-c3"><I size={20} /></span>
                <div><p className="font-bold">{t}</p>{d && <p className="text-sm text-s-soft">{d}</p>}</div>
              </li>
            );
          })}
        </ul>
      )}
    </Secao>
  );
}

export function Galeria() {
  const { bundle } = useSite();
  // Galeria + prints do Google Maps enviados no admin, sem repetir a mesma foto.
  const vistos = new Set<string>();
  const todas = bundle.fotos.filter((f) => f.tipo === "galeria").concat(bundle.fotos.filter((f) => f.tipo === "print_maps")).filter((f) => !vistos.has(f.url) && !!vistos.add(f.url));
  const fotos = todas.length >= 6 ? todas.slice(0, 6) : todas.length >= 4 ? todas.slice(0, 4) : todas;
  const n = fotos.length;
  const grade = n === 1 ? "grid-cols-1 auto-rows-[260px] md:auto-rows-[440px]" : n === 2 ? "grid-cols-1 sm:grid-cols-2 auto-rows-[240px] md:auto-rows-[360px]" : n === 3 ? "grid-cols-2 md:grid-cols-3 auto-rows-[160px] md:auto-rows-[220px]" : "grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[220px]";
  const celula = (i: number) => n <= 2 ? "" : n === 3 ? (i === 0 ? "col-span-2 row-span-2" : "") : i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : i >= 4 ? "md:col-span-2" : "";
  // Álbuns: com mais de 6 fotos de galeria e todas com legenda, mostra tudo agrupado pela legenda.
  const soGaleria = bundle.fotos.filter((f) => f.tipo === "galeria");
  const albuns = soGaleria.length > 6 && soGaleria.every((f) => (f.legenda ?? "").trim())
    ? soGaleria.reduce<{ nome: string; fotos: typeof soGaleria }[]>((acc, f) => {
        const nome = f.legenda!.trim();
        const a = acc.find((x) => x.nome === nome);
        if (a) a.fotos.push(f); else acc.push({ nome, fotos: [f] });
        return acc;
      }, [])
    : null;
  const todosVideos = ((bundle.site.videos as string[] | null) ?? []).filter(Boolean);
  const arquivos = todosVideos.filter((v) => /^(storage:|https?:)/.test(v)).slice(0, 6);
  const videos = todosVideos.filter((v) => !/^(storage:|https?:)/.test(v)).slice(0, 2);
  const [zoom, setZoom] = useState<string | null>(null);
  const [play, setPlay] = useState<Record<string, boolean>>({});
  if (!fotos.length && !videos.length && !arquivos.length) return null;
  return (
    <Secao id="galeria" titulo={bundle.textos.titulo_galeria || "Galeria"}>
      <FraseImpacto n={2} />
      {albuns && albuns.map((a) => (
        <div key={a.nome} className="mb-8">
          <h3 className="mb-3 font-display text-xl font-bold">{a.nome}</h3>
          <div className="md:hidden">
            <Carrossel rotulo={a.nome} itens={a.fotos.map((f, i) => (
              <button key={f.id} onClick={() => setZoom(img(f.url))} aria-label={`Ampliar foto: ${a.nome} ${i + 1}`} className="foto block aspect-[3/4] w-full overflow-hidden rounded-[var(--r)]">
                <img src={img(f.url)} alt={`${a.nome} ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </button>
            ))} />
          </div>
          <div className="hidden grid-cols-3 gap-3 md:grid lg:grid-cols-5">
            {a.fotos.map((f, i) => (
              <button key={f.id} onClick={() => setZoom(img(f.url))} aria-label={`Ampliar foto: ${a.nome} ${i + 1}`} className="foto aspect-[3/4] overflow-hidden rounded-[var(--r)]">
                <img src={img(f.url)} alt={`${a.nome} ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </button>
            ))}
          </div>
        </div>
      ))}
      {arquivos.length > 0 && (
        <div className="mb-8">
          {albuns && <h3 className="mb-3 font-display text-xl font-bold">Vídeos de serviço</h3>}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {arquivos.map((v, i) => (
              <video key={v} src={img(v)} poster={img(v).replace(/\.mp4$/, ".jpg")} controls playsInline preload="metadata" aria-label={`Vídeo de serviço ${i + 1}`} className="aspect-[9/16] max-h-[70vh] w-full rounded-[var(--r)] bg-black object-contain" />
            ))}
          </div>
        </div>
      )}
      {!albuns && fotos.length > 0 && (
        <div className="md:hidden">
          <Carrossel rotulo="Fotos" itens={fotos.map((f, i) => (
            <button key={f.id} onClick={() => setZoom(img(f.url))} aria-label={`Ampliar foto: ${f.legenda || i + 1}`} className="foto block aspect-[4/3] w-full overflow-hidden rounded-[var(--r)]">
              <img src={img(f.url)} alt={f.legenda || ""} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))} />
        </div>
      )}
      {!albuns && fotos.length > 0 && (
        <div className={`hidden gap-3 md:grid ${grade}`}>
          {fotos.map((f, i) => (
            <button key={f.id} onClick={() => setZoom(img(f.url))} aria-label={`Ampliar foto: ${f.legenda || i + 1}`}
              className={`foto overflow-hidden rounded-[var(--r)] ${celula(i)}`}>
              <img src={img(f.url)} alt={f.legenda || ""} loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
            </button>
          ))}
        </div>
      )}
      {videos.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {videos.map((v) => (
            <div key={v} className="relative aspect-video overflow-hidden rounded-[var(--r)] bg-black">
              {play[v] ? <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v}?autoplay=1`} title="Vídeo" allow="autoplay; encrypted-media" allowFullScreen />
                : <button className="group h-full w-full" onClick={() => setPlay({ ...play, [v]: true })} aria-label="Assistir vídeo">
                    <img src={`https://i.ytimg.com/vi/${v}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-80" />
                    <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-c1 text-on-c1 shadow-xl transition group-hover:scale-110"><Play /></span></span>
                  </button>}
            </div>
          ))}
        </div>
      )}
      {zoom && <ZoomFoto src={zoom} onClose={() => setZoom(null)} />}
    </Secao>
  );
}

export function Avaliacoes() {
  const { bundle } = useSite();
  const s = bundle.site;
  if (!bundle.avaliacoes.length) return null;
  return (
    <Secao id="avaliacoes" titulo={bundle.textos.titulo_avaliacoes || "Quem prova, volta"}>
      {s.nota_google != null && !!s.total_avaliacoes && <div className="scard mb-6 inline-flex items-center gap-4 p-4 md:mb-8">
        <span className="font-title text-4xl font-black">{String(s.nota_google).replace(".", ",")}</span>
        <div><Estrelas n={Number(s.nota_google)} size={18} /><p className="text-sm text-s-soft">{s.total_avaliacoes} avaliações no Google</p></div>
      </div>}
      <div className="md:hidden">
        <Carrossel rotulo="Avaliações" itens={bundle.avaliacoes.slice(0, 6).map((a) => (
          <div key={a.id} className="scard flex h-full flex-col p-5">
            <Estrelas n={a.estrelas} />
            <p className="mt-3 line-clamp-5 flex-1">“{a.texto}”</p>
            <p className="mt-4 font-bold">{a.autor}</p>
            <p className="text-sm text-s-soft">{a.quando}{(a as { exemplo?: boolean }).exemplo ? "" : ", no Google"}</p>
          </div>
        ))} />
      </div>
      <ul className={`hidden gap-5 md:grid ${bundle.avaliacoes.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {bundle.avaliacoes.slice(0, 6).map((a) => (
          <li key={a.id} className="scard flex flex-col p-6">
            <Estrelas n={a.estrelas} />
            <p className="mt-4 flex-1 text-lg">“{a.texto}”</p>
            <p className="mt-5 font-bold">{a.autor}</p>
            <p className="text-sm text-s-soft">{a.quando}{(a as { exemplo?: boolean }).exemplo ? "" : ", no Google"}</p>
          </li>
        ))}
      </ul>
    </Secao>
  );
}

function TabelaHorarios({ h, hoje }: { h: Horarios; hoje: number }) {
  return (
    <table className="mt-4 w-full text-sm md:mt-6">
      <caption className="sr-only">Horários de funcionamento</caption>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 0].map((d) => {
          const x = h[String(d)];
          // A day missing from the list was never confirmed by the owner: never show it as closed.
          const txt = x ? `${formatarHora(x[0])} – ${formatarHora(x[1])}` : String(d) in h ? "Fechado" : "A confirmar";
          return (
            <tr key={d} className={`border-b border-s-line ${d === hoje ? "font-extrabold text-c1" : ""}`}>
              <th scope="row" className="py-2 text-left font-inherit">{DIAS[d]}{d === hoje ? " (hoje)" : ""}</th>
              <td className="py-2 text-right">{txt}</td>
            </tr>
          );
        })}
        {h.feriado && (
          <tr className="border-b border-s-line">
            <th scope="row" className="py-2 text-left font-inherit">Feriado</th>
            <td className="py-2 text-right">{`${formatarHora(h.feriado[0])} – ${formatarHora(h.feriado[1])}`}</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export function Localizacao() {
  const { bundle } = useSite();
  const s = bundle.site;
  const demoSite = useSite().demo;
  const end = s.endereco || s.nome;
  const h = (s.horarios ?? {}) as Horarios;
  const hoje = agoraSP().dia;
  return (
    <Secao id="localizacao" titulo={bundle.textos.titulo_local || "Como chegar"} className="bg-s-surface">
      <div className="grid gap-6 md:grid-cols-5">
        {!demoSite && s.mostrar_mapa !== false && <div className="overflow-hidden rounded-[var(--r)] border border-s-line md:col-span-3">
          <iframe className="map-frame block h-[220px] w-full md:h-full md:min-h-[420px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Mapa: ${end}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(end)}&output=embed`} />
        </div>}
        <div className={`scard p-5 md:p-6 ${demoSite || s.mostrar_mapa === false ? "md:col-span-5" : "md:col-span-2"}`}>
          <p className="flex gap-2 font-semibold"><MapPin className="shrink-0 text-c1" />{end}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
            {!demoSite && <a className="sbtn sbtn-sm" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(end)}`}><Navigation />Como chegar</a>}
            {!demoSite && <a className="sbtn sbtn-sm sbtn-outline" href={`tel:${(s.whatsapp || "").replace(/\D/g, "")}`}><Phone />Ligar</a>}
          </div>
          <details className="group mt-4 md:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm">
              <span><strong>Hoje:</strong> {h[String(hoje)] ? `${formatarHora(h[String(hoje)]![0])} – ${formatarHora(h[String(hoje)]![1])}` : "Fechado"}</span>
              <span className="inline-flex items-center gap-1 font-bold text-c1">Ver horários<ChevronDown size={16} className="transition group-open:rotate-180" /></span>
            </summary>
            <TabelaHorarios h={h} hoje={hoje} />
          </details>
          <div className="hidden md:block"><TabelaHorarios h={h} hoje={hoje} /></div>
          <div className="mt-6 hidden gap-3 md:grid">
            {!demoSite && <a className="sbtn" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(end)}`}><Navigation />Como chegar</a>}
            {!demoSite && <a data-pedido className="sbtn sbtn-wa" target="_blank" rel="noopener noreferrer" href={waLink(s.whatsapp ?? "", `Olá, ${s.nome}!`)}><WhatsIcon />Chamar no WhatsApp</a>}
          </div>
        </div>
      </div>
    </Secao>
  );
}

export function Perguntas() {
  const { bundle } = useSite();
  const [aberta, setAberta] = useState<string | null>(null);
  if (!bundle.perguntas.length) return null;
  return (
    <Secao id="perguntas" titulo={bundle.textos.titulo_faq || "Perguntas frequentes"}>
      <div className="mx-auto max-w-3xl space-y-3">
        {bundle.perguntas.map((q) => {
          const on = aberta === q.id;
          return (
            <div key={q.id} className="scard">
              <h3>
                <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold" aria-expanded={on} aria-controls={`r-${q.id}`} onClick={() => setAberta(on ? null : q.id)}>
                  {q.pergunta}<ChevronDown className={`shrink-0 transition ${on ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <div id={`r-${q.id}`} hidden={!on} className="px-5 pb-5 text-s-soft">{q.resposta}</div>
            </div>
          );
        })}
      </div>
    </Secao>
  );
}

export function ChamadaFinal() {
  const { bundle, abrirCheckout, rotuloPedido } = useSite();
  const s = bundle.site;
  const demoSite = useSite().demo;
  const ag = s.tipo === "agendamento";
  return (
    <section id="contato" className="scroll-mt-28 px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[calc(var(--r)*1.5)] bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_oklab,var(--c1)_80%,#fff),var(--c1)_45%,color-mix(in_oklab,var(--c1)_55%,var(--c2)))] p-8 text-center text-on-c1 shadow-2xl md:p-16">
        <Titulo3D texto={bundle.textos.titulo_final || pacote(s).tituloFinal} className="text-4xl md:text-6xl [&_.fill-c1>span]:text-[var(--on-c1)]" />
        <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">{bundle.textos.texto_final || pacote(s).textoFinal}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button data-pedido className="sbtn sbtn-c3" onClick={() => abrirCheckout(true)}>{ag ? <CalendarCheck /> : <ShoppingBag />}{rotuloPedido}</button>
          {!demoSite && <a data-pedido className="sbtn sbtn-wa" target="_blank" rel="noopener noreferrer" href={waLink(s.whatsapp ?? "", `Olá, ${s.nome}!`)}><WhatsIcon />WhatsApp</a>}
          {!demoSite && s.instagram && <a className="sbtn sbtn-outline !text-[var(--on-c1)] ![box-shadow:inset_0_0_0_2px_currentColor]" target="_blank" rel="noopener noreferrer" href={`https://instagram.com/${s.instagram.replace(/^@/, "")}`}><Instagram />Instagram</a>}
          {!demoSite && s.telegram && <a className="sbtn sbtn-outline !text-[var(--on-c1)] ![box-shadow:inset_0_0_0_2px_currentColor]" target="_blank" rel="noopener noreferrer" href={`https://t.me/${s.telegram.replace(/^@/, "")}`}><Send />Telegram</a>}
          {!demoSite && s.facebook && <a className="sbtn sbtn-outline !text-[var(--on-c1)] ![box-shadow:inset_0_0_0_2px_currentColor]" target="_blank" rel="noopener noreferrer" href={s.facebook.startsWith("http") ? s.facebook : `https://facebook.com/${s.facebook}`}><Facebook />Facebook</a>}
        </div>
      </div>
    </section>
  );
}

function foneBR(n: string) {
  const d = n.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : n;
}

export function Rodape() {
  const { bundle } = useSite();
  const s = bundle.site;
  const demoSite = useSite().demo;
  return (
    <footer className="border-t border-s-line px-4 pb-32 pt-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div><Marca grande />
          <div className="mt-3 space-y-0.5 text-sm text-s-soft">
            {s.razao_social && <p className="font-semibold text-s-text">{s.razao_social}</p>}
            {s.cnpj && <p>CNPJ {s.cnpj}</p>}
            {s.email && <p><a className="underline" href={`mailto:${s.email}`}>{s.email}</a></p>}
            {s.endereco && <p>{s.endereco}</p>}
            {(s.cnpj || s.telefone_fixo) && s.whatsapp && !demoSite && <p>WhatsApp {foneBR(s.whatsapp)}</p>}
            {s.telefone_fixo && <p>Telefone {s.telefone_fixo}</p>}
          </div>
        </div>
        <div className="flex gap-2">
          {!demoSite && s.instagram && <a className="icon-btn" aria-label="Instagram" target="_blank" rel="noopener noreferrer" href={`https://instagram.com/${s.instagram.replace(/^@/, "")}`}><Instagram size={18} /></a>}
          {!demoSite && s.telegram && <a className="icon-btn" aria-label="Telegram" target="_blank" rel="noopener noreferrer" href={`https://t.me/${s.telegram.replace(/^@/, "")}`}><Send size={18} /></a>}
          {!demoSite && s.facebook && <a className="icon-btn" aria-label="Facebook" target="_blank" rel="noopener noreferrer" href={s.facebook.startsWith("http") ? s.facebook : `https://facebook.com/${s.facebook}`}><Facebook size={18} /></a>}
          {!demoSite && <a data-pedido className="icon-btn" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" href={waLink(s.whatsapp ?? "")}><WhatsIcon size={18} /></a>}
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-sm text-s-soft">{Array.isArray(s.formas_pagamento) && s.formas_pagamento.length > 0 && s.formas_pagamento.every((f) => /na loja/i.test(String(f))) ? "Pedidos pelo WhatsApp. Pagamento na loja." : "Pedidos e pagamentos combinados pelo WhatsApp."}</p>
      {bundle.textos.assinatura && <p className="mx-auto mt-2 max-w-6xl text-xs text-s-soft">{bundle.textos.assinatura}</p>}
      <div className="mx-auto mt-6 max-w-6xl space-y-1 border-t border-s-line pt-4 text-xs text-s-soft">
        {pacote(s).id === "seguranca" && !demoSite && <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-4 gap-y-1 pb-2 text-sm">
          <Link to="/s/$slug/servicos" params={{ slug: s.slug }} className="underline">Serviços</Link>
          <Link to="/s/$slug/orcamento" params={{ slug: s.slug }} className="underline">Solicitar orçamento</Link>
          <Link to="/s/$slug/rastrear" params={{ slug: s.slug }} className="underline">Rastrear pedido</Link>
          <Link to="/s/$slug/admin" params={{ slug: s.slug }} className="underline">Área administrativa</Link>
          <Link to="/s/$slug/privacidade" params={{ slug: s.slug }} className="underline">Política de Privacidade</Link>
          <Link to="/s/$slug/termos" params={{ slug: s.slug }} className="underline">Termos de Uso</Link>
        </nav>}
        <ValorPublico slug={s.slug} />
        {linhaCopyright(s.nome, new Date(), s.ano_inicio) && <p>{linhaCopyright(s.nome, new Date(), s.ano_inicio)}</p>}
        {s.mostrar_assinatura !== false && <><p>Site criado por {AGENCIA.nome} · <a className="underline" target="_blank" rel="noopener noreferrer" href={`https://instagram.com/${AGENCIA.instagram}`}>@{AGENCIA.instagram}</a></p>
        <p><a className="font-semibold text-c1 underline" target="_blank" rel="noopener noreferrer" href={waLink(AGENCIA.whatsapp, `Olá! Vi o site ${s.nome} e quero um site assim para o meu negócio.`)}>Quer um site assim para o seu negócio? Fale com a gente</a></p></>}
      </div>
    </footer>
  );
}

/** Seções próprias da profissão (convênios, equipe, antes e depois). Somem quando vazias. */
export function ExtrasProfissao() {
  const { bundle } = useSite();
  const linhas = (k: string) => (bundle.textos[k] ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const convenios = linhas("convenios");
  const equipe = linhas("equipe").map((l) => { const [nome, ...r] = l.split(/\s+[—–-]\s+/); return { nome, funcao: r.join(" - ") }; });
  const ad = bundle.fotos.filter((f) => f.tipo === "antes_depois");
  const pares: (typeof ad)[] = [];
  for (let i = 0; i < ad.length; i += 2) pares.push(ad.slice(i, i + 2));
  return (<>
    {pares.length > 0 && (
      <Secao id="antes-depois" titulo="Antes e depois">
        <div className="grid gap-4 md:grid-cols-2">
          {pares.map((p, i) => (
            <div key={i} className="grid grid-cols-2 gap-2">
              {p.map((f, k) => (
                <figure key={f.id} className="foto relative overflow-hidden rounded-[var(--r)]">
                  <img src={img(f.url)} alt={`${k === 0 ? "Antes" : "Depois"} ${i + 1}`} loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover" />
                  <figcaption className="absolute left-2 top-2 rounded-full bg-s-card px-2.5 py-0.5 text-xs font-bold">{k === 0 ? "Antes" : "Depois"}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </Secao>
    )}
    {equipe.length > 0 && (
      <Secao id="equipe" titulo="Nossa equipe">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {equipe.map((p) => <li key={p.nome} className="rounded-[var(--r)] border border-s-line bg-s-card p-4"><p className="font-display text-lg font-bold">{p.nome}</p>{p.funcao && <p className="text-sm text-s-soft">{p.funcao}</p>}</li>)}
        </ul>
      </Secao>
    )}
    {convenios.length > 0 && (
      <Secao id="convenios" titulo="Convênios aceitos">
        <ul className="flex flex-wrap gap-2">{convenios.map((c) => <li key={c} className="rounded-full border border-s-line bg-s-card px-4 py-2 font-semibold">{c}</li>)}</ul>
      </Secao>
    )}
  </>);
}

function ZoomFoto({ src, onClose }: { src: string; onClose: () => void }) {
  useTravarFundo(true, onClose);
  return paraSite(
    <div className="fixed inset-0 z-[200] grid place-items-center overscroll-contain bg-black/85 p-4" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={onClose}>
      <img src={src} alt="Foto ampliada" className="max-h-[90dvh] max-w-full rounded-xl object-contain" />
      <button autoFocus className="icon-btn absolute right-4 top-4" aria-label="Fechar foto" onClick={onClose}><X size={18} /></button>
    </div>
  );
}

/** Abre janelas fora das seções (que criam camadas próprias), mas dentro do site, para ficar por cima de tudo. */
function paraSite(n: React.ReactNode) {
  if (typeof document === "undefined") return <>{n}</>;
  return createPortal(n, document.querySelector(".site") ?? document.body);
}

/** Site price on the public site, only when the agency turned on "Mostrar valor do site no site público". */
function ValorPublico({ slug }: { slug: string }) {
  const { data } = useQuery({ queryKey: ["valor-publico", slug], queryFn: async () => (await supabase.rpc("valor_site_publico", { _slug: slug })).data?.[0] ?? null });
  const t = textoValor(data);
  if (!t) return null;
  return <p>{t.de ? <><s>De {t.de}</s> por <b>{t.por}</b> · PROMOCIONAL</> : <b>{t.por}</b>}</p>;
}
