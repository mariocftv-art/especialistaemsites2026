import { pacote } from "@/lib/site/profissao";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CalendarCheck, Download, Home, MapPin, MessageCircle, Share, ShoppingBag, SquarePlus, UtensilsCrossed, Wrench, ShieldCheck, X, Images } from "lucide-react";
import { useSite } from "./SiteContext";
import { Logo, useInstalar } from "./Topo";
import { brl, waLink } from "@/lib/site/tipos";

/** Bottom navigation + main action, mobile only (app-like). */
export function BarraApp() {
  const { bundle, calc, abrirCheckout, preview, rotuloPedido, demo } = useSite();
  const s = bundle.site;
  const semBarra = pacote(s).id === "seguranca";
  const ag = s.tipo === "agendamento";
  const app = s.pwa_colunas === 2 || s.pwa_colunas === 3;
  const temGaleria = bundle.fotos.some((f) => f.tipo === "galeria");
  const abas: { id: string; rotulo: string; I: typeof Home; href?: string }[] = app ? [
    { id: "topo", rotulo: "Início", I: Home },
    { id: "catalogo", rotulo: pacote(s).menu, I: ag || pacote(s).tipo === "agendamento" ? Wrench : pacote(s).id === "seguranca" ? ShieldCheck : pacote(s).id === "mercado" ? ShoppingBag : UtensilsCrossed },
    temGaleria ? { id: "galeria", rotulo: "Galeria", I: Images } : { id: "localizacao", rotulo: "Local", I: MapPin },
    // Demo never links to the site owner's WhatsApp.
    demo ? { id: "contato", rotulo: "Contato", I: MessageCircle } : { id: "whats", rotulo: "WhatsApp", I: MessageCircle, href: waLink(s.whatsapp ?? "", `Olá, ${s.nome}! Vim pelo site.`) },
  ] : ([
    { id: "topo", rotulo: "Início", I: Home },
    { id: "catalogo", rotulo: pacote(s).menu, I: ag || pacote(s).tipo === "agendamento" ? Wrench : pacote(s).id === "seguranca" ? ShieldCheck : pacote(s).id === "mercado" ? ShoppingBag : UtensilsCrossed },
    { id: "localizacao", rotulo: "Local", I: MapPin },
    { id: "contato", rotulo: "Contato", I: MessageCircle },
  ] as { id: string; rotulo: string; I: typeof Home; href?: string }[]);
  const [ativa, setAtiva] = useState("topo");
  useEffect(() => {
    const alvos = abas.filter((a) => !a.href).map((a) => document.getElementById(a.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (vis) setAtiva(vis.target.id);
    }, { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5] });
    alvos.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);
  // Na capa o botão fixo fica escondido: os botões da própria capa já aparecem e o texto não é coberto.
  const [naCapa, setNaCapa] = useState(true);
  useEffect(() => {
    const f = () => setNaCapa(window.scrollY < window.innerHeight * 0.9);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  // Desce comprando: a barra some; sobe um pouquinho: volta com fundo sólido.
  const [oculta, setOculta] = useState(false);
  useEffect(() => {
    let ult = window.scrollY;
    const f = () => {
      const y = window.scrollY, d = y - ult;
      if (y < 80 || d < -6) setOculta(false); else if (d > 8) setOculta(true);
      if (Math.abs(d) > 6) ult = y;
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const pos = preview ? "absolute" : "fixed";
  const cta = calc.itens > 0
    ? `Ver ${ag ? "agendamento" : "pedido"} · ${calc.itens} ${calc.itens === 1 ? "item" : "itens"}${calc.total > 0 ? ` · ${brl(calc.total)}` : ""}`
    : ag && bundle.site.status === "fechado" ? "Agendar horário" : rotuloPedido;
  // Site de segurança: sem barra de baixo (pedido do dono); navegação fica no topo e nos botões.
  if (semBarra) return null;
  return (<>
    <div aria-hidden className="h-[calc(150px+env(safe-area-inset-bottom))] md:hidden" />
    <div data-oculto={oculta && calc.itens === 0} className={`rodape-app ${pos} inset-x-0 bottom-0 z-50 md:hidden`}>
      <div className={`px-3 pb-2 transition-all duration-200 ${naCapa && calc.itens === 0 ? "pointer-events-none h-0 translate-y-4 overflow-hidden pb-0 opacity-0" : ""}`} aria-hidden={naCapa && calc.itens === 0}>
        <button data-pedido onClick={() => abrirCheckout(true)} className="sbtn w-full shadow-2xl">
          {ag ? <CalendarCheck /> : <ShoppingBag />}<span className="truncate">{cta}</span>
        </button>
      </div>
      <nav aria-label="Navegação do app" className="barra-app grid grid-cols-4">
        {abas.map(({ id, rotulo, I, href }) => (
          <a key={id} href={href ?? `#${id}`} {...(href ? { target: "_blank", rel: "noopener" } : {})} aria-current={ativa === id} className="aba-app flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold text-s-soft">
            <span className="aba-ico grid h-7 w-12 place-items-center rounded-full"><I size={20} /></span>{rotulo}
          </a>
        ))}
      </nav>
    </div>
  </>);
}

const CHAVE_BANNER = "pwa:banner-fechado";
/** Install invite: shows right after opening (2.5 s); hidden for 3 days when closed. */
export function BannerInstalar() {
  const { bundle, preview } = useSite();
  const inst = useInstalar();
  const [ver, setVer] = useState(false);
  useEffect(() => {
    if (preview) return;
    try { const t = Number(localStorage.getItem(CHAVE_BANNER) || 0); if (Date.now() - t < 3 * 864e5) return; } catch { /* ignore */ }
    let rolagens = 0, ultimo = 0;
    const mostrar = () => setVer(true);
    const tm = setTimeout(mostrar, 2500);
    const onScroll = () => { const n = Date.now(); if (n - ultimo > 600) { ultimo = n; rolagens++; if (rolagens >= 2) mostrar(); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(tm); window.removeEventListener("scroll", onScroll); };
  }, [preview]);
  if (!ver || inst.instalado || (!inst.pode && !inst.ios)) return null;
  const fechar = () => { try { localStorage.setItem(CHAVE_BANNER, String(Date.now())); } catch { /* ignore */ } setVer(false); };
  return (
    <div role="dialog" aria-label="Instalar aplicativo" className="fixed inset-x-3 bottom-[calc(150px+env(safe-area-inset-bottom))] z-50 mx-auto max-w-md animate-in fade-in slide-in-from-bottom-4 duration-200 md:bottom-6">
      <div className="scard flex items-start gap-3 p-3">
        <Logo size={40} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Instale o app da {bundle.site.nome}</p>
          {inst.ios ? (
            <p className="mt-0.5 text-xs text-s-soft">Toque em <Share size={13} className="inline align-[-2px]" /> Compartilhar e depois em <SquarePlus size={13} className="inline align-[-2px]" /> Adicionar à Tela de Início.</p>
          ) : <p className="mt-0.5 text-xs text-s-soft">Fica com o ícone na tela do celular e abre como aplicativo.</p>}
          {inst.pode && <button className="sbtn sbtn-sm mt-2" onClick={async () => { await inst.instalar(); fechar(); }}><Download />Instalar</button>}
        </div>
        <button className="icon-btn" aria-label="Fechar convite" onClick={fechar}><X size={16} /></button>
      </div>
    </div>
  );
}

/** Horizontal swipe carousel with dot indicator. */
export function Carrossel({ itens, rotulo, largura = "85%" }: { itens: ReactNode[]; rotulo: string; largura?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const onScroll = () => {
    const el = ref.current; if (!el || !el.firstElementChild) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth + 12;
    setAtual(Math.round(el.scrollLeft / w));
  };
  const ir = (i: number) => {
    const el = ref.current; const f = el?.children[i] as HTMLElement | undefined;
    if (el && f) el.scrollTo({ left: f.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  return (
    <div role="region" aria-roledescription="carrossel" aria-label={rotulo}>
      <div ref={ref} onScroll={onScroll} className="rolagem-x -mx-4 flex gap-3 px-4 pb-2" style={{ scrollPaddingLeft: 16 }}>
        {itens.map((it, i) => <div key={i} className="shrink-0" style={{ width: largura }}>{it}</div>)}
      </div>
      {itens.length > 1 && (
        <div className="mt-2 flex justify-center">
          {itens.map((_, i) => (
            <button key={i} type="button" aria-label={`Ir para o item ${i + 1}`} aria-current={atual === i} onClick={() => ir(i)} className="grid h-11 w-7 place-items-center">
              <span className={`block h-2 rounded-full transition-all ${atual === i ? "w-5 bg-c1" : "w-2 bg-s-line"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Short vibration where supported. */
export function vibrar(ms = 12) {
  try { navigator.vibrate?.(ms); } catch { /* ignore */ }
}
