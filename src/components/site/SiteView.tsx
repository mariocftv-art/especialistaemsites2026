import { pacote } from "@/lib/site/profissao";
import { CarrosselBanners, ChamadasSeguranca } from "./Seguranca";
import { aplicarPromocoes, hojeSP } from "@/lib/site/promocoes";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ShoppingBag, WifiOff } from "lucide-react";
import { SiteProvider, useSite } from "./SiteContext";
import { Cabecalho, Hero } from "./Topo";
import { BannerInstalar, BarraApp } from "./App";
import { Avaliacoes, Catalogo, CarrosselPromocoes, CardapioSemana, ChamadaFinal, ComoFunciona, Destaques, Galeria, ExtrasProfissao, Localizacao, Perguntas, Rodape, Sobre } from "./Secoes";
import { Checkout } from "./Checkout";
import { FaixaGrafite } from "./Grafite";
import { WhatsIcon } from "./ui";
import { cssVars, estiloExtra, type CoresExtra, type Trio } from "@/lib/site/cores";
import { fontsHref, getModelo } from "@/lib/site/modelos";
import { brl, img, waLink, type SiteBundle } from "@/lib/site/tipos";
import { getSitePublico } from "@/lib/site/site.functions";
import { HORARIOS_ROSA_PREVIA, usaHorarioRosaPrevia } from "@/lib/site/rosaHorarioPrevia";

function Raiz({ children }: { children: ReactNode }) {
  const { bundle, trio, demo, preview } = useSite();
  const s = bundle.site;
  const m = getModelo(s.modelo_visual);
  const ft = s.fonte_titulo || m.titulo;
  const fx = s.fonte_texto || m.texto;
  const extra = estiloExtra(s.cores_extra as CoresExtra);
  const style = {
    ...cssVars(trio),
    ...extra.vars,
    "--r": `${m.raio}px`,
    "--f-title": `"${ft}", serif`,
    "--f-text": `"${fx}", system-ui, sans-serif`,
  } as React.CSSProperties;
  return (
    <div className={`site${demo ? " site-demo" : ""}${s.fundo_neutro ? " fundo-neutro" : ""}${extra.classes}`} style={style}>
      {preview ? <FonteSemEspera href={fontsHref(ft, m.tituloPeso, fx)} /> : <link rel="stylesheet" href={fontsHref(ft, m.tituloPeso, fx)} precedence="default" />}
      {children}
    </div>
  );
}

// Editor preview: a font change must never suspend (blank/jump) the page; the link is added without waiting.
function FonteSemEspera({ href }: { href: string }) {
  useEffect(() => {
    if (document.head.querySelector(`link[data-fonte-previa][href="${CSS.escape(href)}"]`)) return;
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l.dataset.fontePrevia = "1";
    document.head.appendChild(l);
  }, [href]);
  return null;
}

function Flutuantes() {
  const { bundle, calc, abrirCheckout, preview } = useSite();
  const s = bundle.site;
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const up = () => setOffline(!navigator.onLine);
    up();
    window.addEventListener("online", up); window.addEventListener("offline", up);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", up); };
  }, []);
  const pos = preview ? "absolute" : "fixed";
  return (
    <>
      {offline && <div role="status" className={`${pos} inset-x-0 top-14 z-50 flex md:top-16 items-center justify-center gap-2 bg-c2 py-2 text-sm text-white`}><WifiOff size={16} />Sem internet. Você ainda vê {pacote(bundle.site).comida ? "o cardápio salvo" : "os produtos salvos"}.</div>}
      {calc.itens > 0 && (
        <button onClick={() => abrirCheckout(true)} className={`${pos} bottom-24 right-4 z-50 hidden h-12 md:flex items-center gap-2 rounded-full bg-c1 px-5 font-bold text-on-c1 shadow-2xl`} style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
          <ShoppingBag size={18} />{calc.itens} {calc.itens === 1 ? "item" : "itens"}{calc.total > 0 ? ` · ${brl(calc.total)}` : ""} · Ver {s.tipo === "agendamento" ? "agendamento" : "pedido"}
        </button>
      )}
      <a href={waLink(s.whatsapp ?? "", `Olá, ${s.nome}!`)} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp"
        className={`${pos} bottom-5 right-4 z-50 hidden h-14 w-14 md:grid place-items-center rounded-full bg-[var(--wa)] text-white shadow-2xl transition hover:scale-105`} style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
        <WhatsIcon size={28} />
      </a>
      <BarraApp />
    </>
  );
}

/** The public site never shows a preview/admin mark: the link goes straight to the client's customers. */
function SeloPrevia() {
  return null;
}

/** Opening screen: only for sites with cores_extra.splash and a logo. Server-rendered so it shows before anything else. */
function AberturaApp() {
  const { bundle, preview } = useSite();
  const s = bundle.site;
  const cor = (s.cores_extra as { splash?: string } | null)?.splash;
  const [ativa, setAtiva] = useState(true);
  useEffect(() => { const t = setTimeout(() => setAtiva(false), 2000); return () => clearTimeout(t); }, []);
  if (!ativa || preview || !cor || !s.logo_url) return null;
  return <div className="abertura-app" aria-hidden="true" style={{ background: cor }}><img src={img(s.logo_url)} alt="" fetchPriority="high" decoding="async" /></div>;
}

function NovaVersao() {
  const [nova, setNova] = useState(false);
  const { bundle } = useSite();
  const slug = bundle.site.slug;
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const h = location.hostname;
    const bloqueado = !import.meta.env.PROD || window.self !== window.top || h === "localhost" || h.startsWith("id-preview--") || h.startsWith("preview--")
      || /(^|\.)lovableproject(-dev)?\.com$/.test(h) || h === "beta.lovable.dev" || h.endsWith(".beta.lovable.dev") || new URLSearchParams(location.search).get("sw") === "off";
    if (bloqueado) {
      navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.active?.scriptURL.endsWith("/sw.js") && r.unregister())).catch(() => {});
      return;
    }
    // The service worker compares cached content with the network copy and tells us when it changed.
    const aoMsg = (e: MessageEvent) => { if (e.data?.tipo === "conteudo-novo") setNova(true); };
    navigator.serviceWorker.addEventListener("message", aoMsg);
    const conferir = () => { if (navigator.serviceWorker.controller) getSitePublico({ data: { slug } }).catch(() => {}); };
    let registro: ServiceWorkerRegistration | null = null;
    const aoVoltar = () => { if (document.visibilityState === "visible") { conferir(); registro?.update().catch(() => {}); } };
    navigator.serviceWorker.register("/sw.js").then((reg) => {
      registro = reg; reg.update().catch(() => {});
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        w?.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) setNova(true); });
      });
      conferir();
    }).catch(() => {});
    document.addEventListener("visibilitychange", aoVoltar);
    return () => { navigator.serviceWorker.removeEventListener("message", aoMsg); document.removeEventListener("visibilitychange", aoVoltar); };
  }, [slug]);
  if (!nova) return null;
  return (
    <div role="status" className="fixed inset-x-4 z-[60] mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-c2 p-3 text-sm text-white shadow-xl" style={{ top: "calc(env(safe-area-inset-top) + 4.5rem)" }}>
      Nova versão disponível<button className="sbtn sbtn-sm sbtn-c3" onClick={async () => {
        try { const ks = await caches.keys(); await Promise.all(ks.filter((k) => k.startsWith("vitrine-v")).map((k) => caches.delete(k))); } catch { /* ignore */ }
        location.reload();
      }}>Atualizar</button>
    </div>
  );
}

export function Vitrine() {
  const { demo, bundle } = useSite();
  const seg = pacote(bundle.site).id === "seguranca";
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-c1 focus:px-4 focus:py-2 focus:text-on-c1">Pular para o conteúdo</a>
      {!demo && <><AberturaApp /><SeloPrevia /></>}
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <FaixaGrafite modo="nome" />
        <div className="mt-6"><Destaques /></div>
        {seg && <CarrosselBanners />}
        <CarrosselPromocoes />
        <Catalogo />
        {seg && <ChamadasSeguranca />}
        <FaixaGrafite modo="frase" frase={1} />
        <CardapioSemana />
        <ComoFunciona />
        <Sobre />
        <FaixaGrafite modo="frase" frase={3} />
        <Galeria />
        <ExtrasProfissao />
        <Avaliacoes />
        <Localizacao />
        <Perguntas />
        <ChamadaFinal />
        <FaixaGrafite modo="nome" />
      </main>
      <Rodape />
      {demo ? <><BarraApp /><Checkout /></> : <><Flutuantes /><Checkout /><NovaVersao /><BannerInstalar /></>}
    </>
  );
}

export function SiteView({ bundle: bruto, preview, trio, demo, children }: { bundle: SiteBundle; preview?: boolean; trio?: Trio; demo?: boolean; children?: ReactNode }) {
  const [horarioPrevia, setHorarioPrevia] = useState(false);
  useEffect(() => { setHorarioPrevia(usaHorarioRosaPrevia(bruto.site.slug, window.location.hostname)); }, [bruto.site.slug]);
  const bundle = useMemo(() => {
    const base = horarioPrevia ? { ...bruto, site: { ...bruto.site, horarios: HORARIOS_ROSA_PREVIA } } : bruto;
    return base.promocoes?.length ? { ...base, produtos: aplicarPromocoes(base.produtos, base.promocoes, hojeSP()) } : base;
  }, [bruto, horarioPrevia]);
  return (
    <SiteProvider bundle={bundle} preview={preview} trioOverride={trio} demo={demo}>
      <Raiz>{children ?? <Vitrine />}</Raiz>
    </SiteProvider>
  );
}
