import { useEffect, useState, type ReactNode } from "react";
import { ShoppingBag, WifiOff } from "lucide-react";
import { SiteProvider, useSite } from "./SiteContext";
import { Cabecalho, ConviteApp, Hero } from "./Topo";
import { Avaliacoes, Catalogo, CardapioSemana, ChamadaFinal, ComoFunciona, Destaques, Galeria, Localizacao, Perguntas, Rodape, Sobre } from "./Secoes";
import { Checkout } from "./Checkout";
import { Personalizador } from "./Personalizador";
import { WhatsIcon } from "./ui";
import { cssVars, type Trio } from "@/lib/site/cores";
import { fontsHref, getModelo } from "@/lib/site/modelos";
import { brl, waLink, type SiteBundle } from "@/lib/site/tipos";

function Raiz({ children }: { children: ReactNode }) {
  const { bundle, trio } = useSite();
  const s = bundle.site;
  const m = getModelo(s.modelo_visual);
  const ft = s.fonte_titulo || m.titulo;
  const fx = s.fonte_texto || m.texto;
  const style = {
    ...cssVars(trio),
    "--r": `${m.raio}px`,
    "--f-title": `"${ft}", serif`,
    "--f-text": `"${fx}", system-ui, sans-serif`,
  } as React.CSSProperties;
  return (
    <div className="site" style={style}>
      <link rel="stylesheet" href={fontsHref(ft, m.tituloPeso, fx)} precedence="default" />
      {children}
    </div>
  );
}

function Flutuantes() {
  const { bundle, calc, abrirCheckout, trio, setTrio, trioOriginal, preview } = useSite();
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
      {offline && <div role="status" className={`${pos} inset-x-0 top-16 z-50 flex items-center justify-center gap-2 bg-c2 py-2 text-sm text-white`}><WifiOff size={16} />Sem internet. Você ainda vê o cardápio salvo.</div>}
      {calc.itens > 0 && (
        <button onClick={() => abrirCheckout(true)} className={`${pos} bottom-24 right-4 z-50 flex h-12 items-center gap-2 rounded-full bg-c1 px-5 font-bold text-on-c1 shadow-2xl`} style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
          <ShoppingBag size={18} />{calc.itens} {calc.itens === 1 ? "item" : "itens"} · {brl(calc.total)} · Ver {s.tipo === "agendamento" ? "agendamento" : "pedido"}
        </button>
      )}
      <a href={waLink(s.whatsapp ?? "", `Olá, ${s.nome}!`)} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp"
        className={`${pos} bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[var(--wa)] text-white shadow-2xl transition hover:scale-105`} style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
        <WhatsIcon size={28} />
      </a>
      {(s.mostrar_personalizador || s.status === "previa") && !preview && <Personalizador trio={trio} original={trioOriginal} onChange={setTrio} />}
    </>
  );
}

function SeloPrevia() {
  const { bundle } = useSite();
  if (bundle.site.status !== "previa") return null;
  return <div className="fixed left-1/2 top-[70px] z-30 -translate-x-1/2 rounded-full bg-c2/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">Prévia do site</div>;
}

function NovaVersao() {
  const [nova, setNova] = useState(false);
  useEffect(() => {
    if (!("serviceWorker" in navigator) || window.self !== window.top || location.hostname.includes("id-preview") || location.hostname === "localhost") return;
    navigator.serviceWorker.register("/sw.js").then((reg) => {
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        w?.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) setNova(true); });
      });
    }).catch(() => {});
  }, []);
  if (!nova) return null;
  return (
    <div role="status" className="fixed inset-x-4 top-20 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-c2 p-3 text-sm text-white shadow-xl">
      Nova versão disponível.<button className="sbtn sbtn-sm sbtn-c3" onClick={() => location.reload()}>Atualizar</button>
    </div>
  );
}

export function Vitrine() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-c1 focus:px-4 focus:py-2 focus:text-on-c1">Pular para o conteúdo</a>
      <Cabecalho />
      <SeloPrevia />
      <main id="conteudo">
        <Hero />
        <ConviteApp />
        <div className="mt-6"><Destaques /></div>
        <Catalogo />
        <CardapioSemana />
        <ComoFunciona />
        <Sobre />
        <Galeria />
        <Avaliacoes />
        <Localizacao />
        <Perguntas />
        <ChamadaFinal />
      </main>
      <Rodape />
      <Flutuantes />
      <Checkout />
      <NovaVersao />
    </>
  );
}

export function SiteView({ bundle, preview, trio, children }: { bundle: SiteBundle; preview?: boolean; trio?: Trio; children?: ReactNode }) {
  return (
    <SiteProvider bundle={bundle} preview={preview} trioOverride={trio}>
      <Raiz>{children ?? <Vitrine />}</Raiz>
    </SiteProvider>
  );
}
