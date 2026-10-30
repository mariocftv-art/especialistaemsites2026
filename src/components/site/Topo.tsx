import { pacote } from "@/lib/site/profissao";
import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Download, Menu, Moon, ShoppingBag, Sun, X, CalendarCheck, Share, SquarePlus } from "lucide-react";
import { useSite } from "./SiteContext";
import { Estrelas, WhatsIcon } from "./ui";
import { img, iniciais, waLink } from "@/lib/site/tipos";
import { formatarDataHora, statusAberto, type Horarios } from "@/lib/site/horario";
import { getModelo } from "@/lib/site/modelos";
import { CHAVE_TEMA, temaInicial } from "@/lib/site/head";

export function useTema(_slug?: string) {
  const [tema, setTema] = useState<"claro" | "escuro">("claro");
  useEffect(() => {
    const d = document.documentElement;
    if (d.dataset.tema !== "claro" && d.dataset.tema !== "escuro") d.dataset.tema = temaInicial();
    setTema(d.dataset.tema as "claro" | "escuro");
  }, []);
  const alternar = () => {
    const n = tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = n;
    try { localStorage.setItem(CHAVE_TEMA, n); } catch { /* ignore */ }
    setTema(n);
  };
  return { tema, alternar };
}

// --- PWA install ---
type BIP = Event & { prompt: () => Promise<void> };
let deferred: BIP | null = null;
const listeners = new Set<() => void>();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e as BIP; listeners.forEach((l) => l()); });
}
export function useInstalar() {
  const [pode, setPode] = useState(false);
  const [ios, setIos] = useState(false);
  const [instalado, setInstalado] = useState(false);
  useEffect(() => {
    const up = () => setPode(!!deferred);
    listeners.add(up); up();
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    setInstalado(window.matchMedia("(display-mode: standalone)").matches);
    return () => { listeners.delete(up); };
  }, []);
  const instalar = async () => { if (deferred) { await deferred.prompt(); deferred = null; setPode(false); } };
  return { pode, ios, instalado, instalar };
}

export function Logo({ size = 44 }: { size?: number }) {
  const { bundle } = useSite();
  const s = bundle.site;
  if (s.logo_url) return <LogoImg src={img(s.logo_url)} nome={s.nome} size={size} />;
  return (
    <span aria-hidden="true" className="grid place-items-center rounded-xl bg-c1 font-title font-black text-on-c1 shadow-[inset_0_-3px_0_rgb(0_0_0/.2)]" style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {iniciais(s.nome).slice(0, 3)}
    </span>
  );
}

const escuroCache = new Map<string, boolean>();
function logoEscuro(el: HTMLImageElement) {
  try {
    const c = document.createElement("canvas"); c.width = 32; c.height = 32;
    const x = c.getContext("2d")!; x.drawImage(el, 0, 0, 32, 32);
    const d = x.getImageData(0, 0, 32, 32).data; let n = 0, soma = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 100) continue; n++; soma += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; }
    return n > 0 && soma / n < 0.35;
  } catch { return true; }
}
function LogoImg({ src, nome, size }: { src: string; nome: string; size: number }) {
  const [escuro, setEscuro] = useState(escuroCache.get(src) ?? false);
  return (
    <span className={`logo-selo ${escuro ? "logo-escuro" : ""}`} style={{ width: size, height: size }}>
      <img src={src} alt={`Logo ${nome}`} width={size} height={size} crossOrigin="anonymous" className="h-full w-full object-contain"
        onLoad={(e) => { const v = logoEscuro(e.currentTarget); escuroCache.set(src, v); setEscuro(v); }} />
    </span>
  );
}

/** Splits the business name into highlighted part (first word by default) and the rest. */
export function partesNome(nome: string, destaque?: string | null) {
  const d = (destaque ?? "").trim();
  if (d && nome.toLowerCase().includes(d.toLowerCase())) {
    const i = nome.toLowerCase().indexOf(d.toLowerCase());
    return { forte: nome.slice(i, i + d.length), resto: (nome.slice(0, i) + nome.slice(i + d.length)).trim() };
  }
  const [forte, ...r] = nome.trim().split(/\s+/);
  return { forte, resto: r.join(" ") };
}
function destaqueDe(s: object) {
  const p = ((s as { personalizacao?: unknown }).personalizacao ?? {}) as { destaque_nome?: string };
  return p.destaque_nome;
}

export function Marca({ grande = false }: { grande?: boolean }) {
  const { bundle } = useSite();
  const s = bundle.site;
  const { forte, resto } = partesNome(s.nome, destaqueDe(s));
  if (s.logo_titulo && s.logo_url) return <img src={img(s.logo_url)} alt={s.nome} className={`logo-titulo w-auto object-contain ${grande ? "h-24" : "h-11 md:h-14"}`} />;
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Logo size={grande ? 64 : 40} />
      <span className="min-w-0 leading-none">
        <span className={`t3d t3d-title fill-c1 block font-title font-black ${grande ? "text-4xl" : "text-xl md:text-2xl"}`} data-t={forte}><span>{forte}</span></span>
        {resto && <span className={`mt-1 block truncate font-bold uppercase tracking-[0.18em] ${grande ? "text-sm" : "text-[11px]"}`}>{resto}</span>}
      </span>
    </span>
  );
}

function Relogio() {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(formatarDataHora()); f(); const i = setInterval(f, 30_000); return () => clearInterval(i); }, []);
  return <span className="hidden whitespace-nowrap text-sm text-s-soft 2xl:inline" suppressHydrationWarning>{t}</span>;
}

export function Cabecalho() {
  const { bundle, abrirCheckout, preview, rotuloPedido, demo } = useSite();
  const s = bundle.site;
  const { tema, alternar } = useTema(s.slug);
  const inst = useInstalar();
  const [aberto, setAberto] = useState(false);
  const ag = s.tipo === "agendamento";
  const faixa = s.status === "previa" && !preview ? 28 : 0;
  const [topo, setTopo] = useState(faixa);
  useEffect(() => {
    if (!faixa) return;
    const f = () => setTopo(Math.max(0, faixa - window.scrollY));
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [faixa]);
  const [oculto, setOculto] = useState(false);
  useEffect(() => {
    let ultimo = window.scrollY;
    const f = () => {
      const y = window.scrollY; const movil = window.innerWidth < 768;
      const esconder = movil && y > 120 && y > ultimo + 4;
      if (esconder) setOculto(true); else if (y < ultimo - 4 || y < 120) setOculto(false);
      ultimo = y;
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.documentElement.style.setProperty("--cab-h", oculto ? "0px" : "56px"); }, [oculto]);
  const links = [
    ["#catalogo", pacote(s).menu], ["#como-funciona", "Como funciona"], ["#sobre", "Sobre"],
    ["#avaliacoes", "Avaliações"], ["#localizacao", "Como chegar"],
  ].filter(([h]) => (h !== "#avaliacoes" || bundle.avaliacoes.length > 0) && (h !== "#localizacao" || !demo));
  return (
    <header data-oculto={oculto} className={`cab-app ${preview ? "sticky top-0" : "fixed"} inset-x-0 z-40 glass`} style={preview ? undefined : { top: `calc(var(--admin-h, 0px) + ${topo}px)` }}>
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:h-16">
        <a href="#topo" className="flex min-w-0 items-center" aria-label={`${s.nome}, início`}><Marca /></a>
        <nav aria-label="Principal" className="ml-4 hidden gap-5 whitespace-nowrap text-sm font-semibold lg:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="hover:text-c1">{l}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Relogio />
          {(inst.pode || inst.ios) && !inst.instalado && (
            <button className="icon-btn hidden sm:inline-grid" aria-label="Instalar aplicativo" onClick={() => (inst.pode ? inst.instalar() : document.getElementById("instalar")?.scrollIntoView({ behavior: "smooth" }))}>
              <Download size={18} />
            </button>
          )}
          <button className="icon-btn" aria-label={tema === "escuro" ? "Usar tema claro" : "Usar tema escuro"} onClick={alternar}>
            {tema === "escuro" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button data-pedido className="sbtn sbtn-sm hidden sm:inline-flex" onClick={() => abrirCheckout(true)}>
            {ag ? <CalendarCheck /> : <ShoppingBag />}{rotuloPedido}
          </button>
          <button className="icon-btn hidden md:inline-grid lg:hidden" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
            {aberto ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {aberto && (
        <nav aria-label="Menu" className="hidden border-t border-s-line px-4 pb-4 md:block lg:hidden">
          {links.map(([h, l]) => <a key={h} href={h} onClick={() => setAberto(false)} className="block border-b border-s-line py-3 font-semibold">{l}</a>)}
          <button data-pedido className="sbtn mt-4 w-full" onClick={() => { setAberto(false); abrirCheckout(true); }}>
            {ag ? <CalendarCheck /> : <ShoppingBag />}{rotuloPedido}
          </button>
        </nav>
      )}
    </header>
  );
}

export function ConviteApp() {
  const { bundle } = useSite();
  const inst = useInstalar();
  const [fechado, setFechado] = useState(false);
  if (inst.instalado || fechado || (!inst.pode && !inst.ios)) return null;
  return (
    <div id="instalar" className="mx-auto mt-4 max-w-6xl px-4">
      <div className="scard flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <Logo size={40} />
        <div className="flex-1">
          <p className="font-bold">Tenha a {bundle.site.nome} no seu celular</p>
          {inst.ios ? (
            <p className="text-sm text-s-soft">Toque em <Share size={14} className="inline" /> Compartilhar → <SquarePlus size={14} className="inline" /> Adicionar à Tela de Início → Adicionar.</p>
          ) : (
            <p className="text-sm text-s-soft">Peça em dois toques, direto da tela inicial.</p>
          )}
        </div>
        {inst.pode && <button className="sbtn sbtn-sm" onClick={inst.instalar}><Download />Instalar aplicativo</button>}
        <button className="icon-btn" aria-label="Dispensar convite" onClick={() => setFechado(true)}><X size={16} /></button>
      </div>
    </div>
  );
}

function FotoTilt({ src, alt, className = "", prioridade }: { src: string; alt: string; className?: string; prioridade?: boolean }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  return (
    <div className={`tilt overflow-hidden rounded-[var(--r)] shadow-2xl ring-1 ring-s-line ${className}`} onMouseMove={onMove} onMouseLeave={(e) => (e.currentTarget.style.transform = "")}>
      <img src={src} alt={alt} className="h-full w-full object-cover" loading={prioridade ? "eager" : "lazy"} fetchPriority={prioridade ? "high" : "auto"} decoding="async" />
    </div>
  );
}

function NomeHero({ claro, className }: { claro: boolean; className: string }) {
  const { bundle } = useSite();
  const s = bundle.site;
  const { forte, resto } = partesNome(s.nome, destaqueDe(s));
  if (s.logo_titulo && s.logo_url) return <h1 className="mt-4"><img src={img(s.logo_url)} alt={s.nome} className={`logo-titulo w-auto max-w-full object-contain ${claro ? "h-40" : "h-48 md:h-64"}`} fetchPriority="high" /></h1>;
  return (
    <h1 className={`font-title font-black ${className}`} aria-label={s.nome}>
      <span className="t3d t3d-hero fill-c1" data-t={forte}><span>{forte}</span></span>
      {resto && <>{" "}<span className={`t3d t3d-hero ${claro ? "fill-light" : "fill-texto"}`} data-t={resto}><span>{resto}</span></span></>}
    </h1>
  );
}

export function Hero() {
  const { bundle, abrirCheckout, rotuloPedido } = useSite();
  const s = bundle.site;
  const m = getModelo(s.modelo_visual);
  const heros = bundle.fotos.filter((f) => f.tipo === "hero");
  const fotos = heros.length ? heros : bundle.fotos.filter((f) => f.tipo === "galeria");
  const st = statusAberto((s.horarios ?? {}) as Horarios);
  const ag = s.tipo === "agendamento";
  const texto = s.slogan || s.frase_marca || s.descricao?.slice(0, 120);
  const wa = waLink(s.whatsapp ?? "", `Olá, ${s.nome}! Vim pelo site.`);
  const demoSite = useSite().demo;

  const bloco = (centro = false, claro = false) => (
    <div className={`${centro ? "mx-auto text-center" : ""} max-w-2xl`}>
      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${claro ? "bg-black/35 text-white" : "bg-s-surface"}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${st.aberto ? "bg-[var(--wa)]" : "bg-c1"}`} aria-hidden="true" />{st.texto}
      </span>
      <NomeHero claro={claro} className={`mt-5 ${m.topo === "gigante3" || m.topo === "sobreposta" ? "text-6xl md:text-8xl lg:text-9xl" : "text-5xl md:text-7xl"}`} />
      {texto && <p className={`mt-6 text-lg md:text-xl ${claro ? "text-white/90" : "text-s-soft"}`}>{texto}</p>}
      <div className={`mt-8 flex flex-wrap gap-3 ${centro ? "justify-center" : ""}`}>
        <button data-pedido className="sbtn" onClick={() => abrirCheckout(true)}>{ag ? <CalendarCheck /> : <ShoppingBag />}{ag ? "Agendar horário" : rotuloPedido}</button>
        {!demoSite && <a data-pedido className="sbtn sbtn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsIcon />Falar no WhatsApp</a>}
      </div>
      {Number(s.total_avaliacoes) > 0 && (
        <p className={`mt-6 flex items-center gap-2 text-sm ${centro ? "justify-center" : ""} ${claro ? "text-white/90" : ""}`}>
          <Estrelas n={Number(s.nota_google)} /> <strong>{String(s.nota_google).replace(".", ",")}</strong> · {s.total_avaliacoes} avaliações no Google
        </p>
      )}
    </div>
  );

  const f = (i: number) => (fotos[i] ? img(fotos[i].url) : "");
  const alt = (i: number) => fotos[i]?.legenda || s.nome;

  const capa = s.estilo_capa;
  const desktop = (() => {
  if (capa === "imersiva" && fotos[0]) {
    return (
      <div className="relative min-h-[92vh] overflow-hidden">
        <img src={f(0)} alt={alt(0)} className="capa-imersiva absolute inset-y-0 right-0 h-full w-[62%] object-cover object-center" fetchPriority="high" decoding="async" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl items-center px-4 pb-16 pt-28">
          <div className="w-[46%]">{bloco()}</div>
        </div>
      </div>
    );
  }
  if (capa && capa !== "cheia" && fotos[0]) {
    return (
      <div className="px-4 pb-16 pt-28 md:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          {bloco()}
          <div className={`capa-${capa} relative aspect-[4/5] overflow-hidden`}>
            <img src={f(0)} alt={alt(0)} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
          </div>
        </div>
      </div>
    );
  }
  if ((m.topo === "fundo" || capa === "cheia") && fotos[0]) {
    return (
      <div className="relative flex min-h-[88vh] items-end overflow-hidden px-4 pb-16 pt-28">
        <img src={f(0)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" decoding="async" />
        <div className="hero-veu absolute inset-0" />
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="hero-vidro max-w-2xl rounded-[var(--r)] p-6 md:p-10">{bloco(false, true)}</div>
        </div>
      </div>
    );
  }
  if (m.topo === "gigante3" || m.topo === "centro") {
    return (
      <div className="px-4 pb-12 pt-28 md:pt-36">
        {bloco(true)}
        {fotos.length > 0 && (
          <div className={`mx-auto mt-14 grid max-w-6xl gap-4 ${m.topo === "gigante3" ? "grid-cols-3" : "grid-cols-1"}`}>
            {(m.topo === "gigante3" ? [0, 1, 2] : [0]).filter((i) => fotos[i] || fotos[0]).map((i) => (
              <FotoTilt key={i} src={f(i) || f(0)} alt={alt(i)} prioridade={i === 0} className={m.topo === "centro" ? "aspect-[21/9]" : `aspect-[4/5] ${i === 1 ? "md:-translate-y-6" : ""}`} />
            ))}
          </div>
        )}
      </div>
    );
  }
  if (m.topo === "sobreposta") {
    return (
      <div className="relative px-4 pb-16 pt-28 md:pt-36">
        <div className="mx-auto grid max-w-6xl items-center md:grid-cols-12">
          <div className="relative z-10 md:col-span-7">{bloco()}</div>
          {fotos[0] && <FotoTilt src={f(0)} alt={alt(0)} prioridade className="mt-10 aspect-[4/5] md:col-span-5 md:-ml-24 md:mt-0 md:rotate-2" />}
        </div>
      </div>
    );
  }
  return (
    <div className="px-4 pb-16 pt-28 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {bloco()}
        {fotos.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            <FotoTilt src={f(0)} alt={alt(0)} prioridade className="aspect-[3/4] -rotate-2" />
            <FotoTilt src={f(1) || f(0)} alt={alt(1)} className="mt-10 aspect-[3/4] rotate-2" />
          </div>
        )}
      </div>
    </div>
  );
  })();
  const nota = Number(s.total_avaliacoes) > 0;
  return (
    <section id="topo" className="relative">
      {capa === "imersiva" && fotos[0] ? (
        <div className="relative px-4 pb-10 pt-16 md:hidden">
          <img src={f(0)} alt={alt(0)} className="capa-imersiva-m -mx-4 block aspect-[1214/1295] w-[calc(100%+2rem)] max-w-none object-cover" fetchPriority="high" loading="eager" decoding="async" />
          <div className="relative -mt-10 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-s-surface px-3 py-1 text-xs font-semibold"><span className={`h-2 w-2 rounded-full ${st.aberto ? "bg-[var(--wa)]" : "bg-c1"}`} aria-hidden="true" />{st.texto}</span>
            <div className="flex justify-center"><NomeHero claro={false} className="" /></div>
            {texto && <p className="mt-2 text-base text-s-soft">{texto}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button data-pedido className="sbtn sbtn-sm" onClick={() => abrirCheckout(true)}>{ag ? <CalendarCheck /> : <ShoppingBag />}{ag || pacote(s).tipo === "agendamento" ? "Agendar" : "Pedir"}</button>
              {!demoSite && <a data-pedido className="sbtn sbtn-sm sbtn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsIcon />WhatsApp</a>}
            </div>
          </div>
        </div>
      ) : (
      <div className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-[calc(150px+env(safe-area-inset-bottom))] pt-20 md:hidden">
        {fotos[0] ? <img src={f(0)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" loading="eager" decoding="async" sizes="100vw" />
          : <div className="sem-foto absolute inset-0" />}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--c2)_92%,#0a0a0e)_0%,color-mix(in_oklab,var(--c2)_70%,transparent)_45%,transparent_75%)]" />
        <span className="absolute left-4 top-[calc(var(--admin-h,0px)+68px)] inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          <span className={`h-2 w-2 rounded-full ${st.aberto ? "bg-[var(--wa)]" : "bg-c1"}`} aria-hidden="true" />{st.texto}
        </span>
        <div className="relative">
          <NomeHero claro className="text-[2.6rem] leading-[1.05] sm:text-6xl" />
          {texto && <p className="mt-3 line-clamp-3 text-base text-white/90">{texto}</p>}
          {nota && <p className="mt-2 text-sm font-semibold text-white/90"><span className="text-c3">★</span> {String(s.nota_google).replace(".", ",")} · {s.total_avaliacoes} avaliações</p>}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button data-pedido className="sbtn sbtn-sm" onClick={() => abrirCheckout(true)}>{ag ? <CalendarCheck /> : <ShoppingBag />}{ag || pacote(s).tipo === "agendamento" ? "Agendar" : "Pedir"}</button>
            {!demoSite && <a data-pedido className="sbtn sbtn-sm sbtn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsIcon />WhatsApp</a>}
          </div>
        </div>
      </div>
      )}
      <div className="hidden md:block">{desktop}</div>
    </section>
  );
}

export function LinkEncomenda({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const { bundle, demo } = useSite();
  if (demo) return null;
  if (bundle.naRaiz) return <Link to="/encomenda" className={className}>{children}</Link>;
  return <Link to="/s/$slug/encomenda" params={{ slug: bundle.site.slug }} className={className}>{children}</Link>;
}
