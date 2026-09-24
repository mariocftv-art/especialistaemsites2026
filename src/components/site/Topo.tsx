import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Download, Menu, Moon, ShoppingBag, Sun, X, CalendarCheck, Share, SquarePlus } from "lucide-react";
import { useSite } from "./SiteContext";
import { Estrelas, Titulo3D, WhatsIcon } from "./ui";
import { img, iniciais, waLink } from "@/lib/site/tipos";
import { formatarDataHora, statusAberto, type Horarios } from "@/lib/site/horario";
import { getModelo } from "@/lib/site/modelos";

export function useTema(slug: string) {
  const [tema, setTema] = useState<"claro" | "escuro">("claro");
  useEffect(() => {
    setTema((document.documentElement.dataset.tema as "claro" | "escuro") || "claro");
  }, []);
  const alternar = () => {
    const n = tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = n;
    try { localStorage.setItem(`${slug}:tema`, n); } catch { /* ignore */ }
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
  if (s.logo_url) return <img src={img(s.logo_url)} alt={`Logo ${s.nome}`} width={size} height={size} className="rounded-xl object-cover" style={{ width: size, height: size }} />;
  return (
    <span aria-hidden="true" className="grid place-items-center rounded-xl bg-c1 font-title font-black text-on-c1 shadow-[inset_0_-3px_0_rgb(0_0_0/.2)]" style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {iniciais(s.nome).slice(0, 3)}
    </span>
  );
}

function Relogio() {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(formatarDataHora()); f(); const i = setInterval(f, 30_000); return () => clearInterval(i); }, []);
  return <span className="hidden whitespace-nowrap text-sm capitalize text-s-soft 2xl:inline" suppressHydrationWarning>{t}</span>;
}

export function Cabecalho() {
  const { bundle, abrirCheckout, preview, rotuloPedido } = useSite();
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
  const links = [
    ["#catalogo", ag ? "Serviços" : "Cardápio"], ["#como-funciona", "Como funciona"], ["#sobre", "Sobre"],
    ["#avaliacoes", "Avaliações"], ["#localizacao", "Como chegar"],
  ];
  return (
    <header className={`${preview ? "sticky top-0" : "fixed"} inset-x-0 z-40 glass`} style={preview ? undefined : { top: `calc(var(--admin-h, 0px) + ${topo}px)` }}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#topo" className="flex min-w-0 items-center gap-3">
          <Logo />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-title text-lg font-bold">{s.nome}</span>
            <span className="block truncate text-xs text-s-soft">{s.nicho}</span>
          </span>
        </a>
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
          <button className="sbtn sbtn-sm hidden sm:inline-flex" onClick={() => abrirCheckout(true)}>
            {ag ? <CalendarCheck /> : <ShoppingBag />}{rotuloPedido}
          </button>
          <button className="icon-btn lg:hidden" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
            {aberto ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {aberto && (
        <nav aria-label="Menu móvel" className="border-t border-s-line px-4 pb-4 lg:hidden">
          {links.map(([h, l]) => <a key={h} href={h} onClick={() => setAberto(false)} className="block border-b border-s-line py-3 font-semibold">{l}</a>)}
          <button className="sbtn mt-4 w-full" onClick={() => { setAberto(false); abrirCheckout(true); }}>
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

  const bloco = (centro = false, claro = false) => (
    <div className={`${centro ? "mx-auto text-center" : ""} max-w-2xl`}>
      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${claro ? "bg-black/35 text-white" : "bg-s-surface"}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${st.aberto ? "bg-[var(--wa)]" : "bg-c1"}`} aria-hidden="true" />{st.texto}
      </span>
      <Titulo3D texto={s.nome} nivel="h1" hero className={`mt-5 ${m.topo === "gigante3" || m.topo === "sobreposta" ? "text-6xl md:text-8xl lg:text-9xl" : "text-5xl md:text-7xl"} ${claro ? "[&_.fill-c1>span]:text-white" : ""}`} />
      {texto && <p className={`mt-6 text-lg md:text-xl ${claro ? "text-white/90" : "text-s-soft"}`}>{texto}</p>}
      <div className={`mt-8 flex flex-wrap gap-3 ${centro ? "justify-center" : ""}`}>
        <button className="sbtn" onClick={() => abrirCheckout(true)}>{ag ? <CalendarCheck /> : <ShoppingBag />}{ag ? "Agendar horário" : rotuloPedido}</button>
        <a className="sbtn sbtn-wa" href={wa} target="_blank" rel="noopener noreferrer"><WhatsIcon />Falar no WhatsApp</a>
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

  if (m.topo === "fundo" && fotos[0]) {
    return (
      <section id="topo" className="relative flex min-h-[88vh] items-end overflow-hidden px-4 pb-16 pt-28">
        <img src={f(0)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--c2)_92%,transparent)] via-[color-mix(in_oklab,var(--c2)_45%,transparent)] to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="max-w-2xl rounded-[var(--r)] border border-white/15 bg-white/10 p-6 backdrop-blur-xl md:p-10">{bloco(false, true)}</div>
        </div>
      </section>
    );
  }
  if (m.topo === "gigante3" || m.topo === "centro") {
    return (
      <section id="topo" className="px-4 pb-12 pt-28 md:pt-36">
        {bloco(true)}
        {fotos.length > 0 && (
          <div className={`mx-auto mt-14 grid max-w-6xl gap-4 ${m.topo === "gigante3" ? "grid-cols-3" : "grid-cols-1"}`}>
            {(m.topo === "gigante3" ? [0, 1, 2] : [0]).filter((i) => fotos[i] || fotos[0]).map((i) => (
              <FotoTilt key={i} src={f(i) || f(0)} alt={alt(i)} prioridade={i === 0} className={m.topo === "centro" ? "aspect-[21/9]" : `aspect-[4/5] ${i === 1 ? "md:-translate-y-6" : ""}`} />
            ))}
          </div>
        )}
      </section>
    );
  }
  if (m.topo === "sobreposta") {
    return (
      <section id="topo" className="relative px-4 pb-16 pt-28 md:pt-36">
        <div className="mx-auto grid max-w-6xl items-center md:grid-cols-12">
          <div className="relative z-10 md:col-span-7">{bloco()}</div>
          {fotos[0] && <FotoTilt src={f(0)} alt={alt(0)} prioridade className="mt-10 aspect-[4/5] md:col-span-5 md:-ml-24 md:mt-0 md:rotate-2" />}
        </div>
      </section>
    );
  }
  return (
    <section id="topo" className="px-4 pb-16 pt-28 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {bloco()}
        {fotos.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            <FotoTilt src={f(0)} alt={alt(0)} prioridade className="aspect-[3/4] -rotate-2" />
            <FotoTilt src={f(1) || f(0)} alt={alt(1)} className="mt-10 aspect-[3/4] rotate-2" />
          </div>
        )}
      </div>
    </section>
  );
}

export function LinkEncomenda({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const { bundle } = useSite();
  if (bundle.naRaiz) return <Link to="/encomenda" className={className}>{children}</Link>;
  return <Link to="/s/$slug/encomenda" params={{ slug: bundle.site.slug }} className={className}>{children}</Link>;
}
