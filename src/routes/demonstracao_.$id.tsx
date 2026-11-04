import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { trioDaLogo, useMarcaDemo } from "@/lib/demoMarca";
import { FAIXA_DEMO } from "@/lib/site/demoCompra";
import { ControlesMarca, JanelaMarca } from "@/components/demo/MarcaDemo";
import type { SiteBundle } from "@/lib/site/tipos";
import { BotaoTema } from "@/components/BotaoTema";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, Monitor, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { siteDemoQuery } from "@/lib/demo.functions";
import { mensagemQuero } from "@/lib/compartilhar";
import { VoltarPainel } from "@/components/VoltarPainel";
import { waLink } from "@/lib/site/tipos";
import { SiteView } from "@/components/site/SiteView";
import { WhatsIcon } from "@/components/site/ui";

export const Route = createFileRoute("/demonstracao_/$id")({
  validateSearch: (s: Record<string, unknown>): { quadro?: number } => ({ quadro: s.quadro ? 1 : undefined }),
  loader: ({ context, params }) => context.queryClient.ensureQueryData(siteDemoQuery(params.id)),
  head: ({ loaderData }) => {
    const t = loaderData ? `Demonstração: ${loaderData.nome} — Link MR Store` : "Demonstração indisponível";
    const d = "Veja este site modelo funcionando e peça um igual pelo WhatsApp.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { name: "robots", content: "noindex" }] };
  },
  component: VerDemo,
  notFoundComponent: () => <main className="grid min-h-screen place-items-center bg-demo-bg p-6 text-center text-demo-ink"><div><h1 className="font-display text-3xl font-black">Modelo indisponível</h1><Link to="/demonstracao" className="mt-4 inline-block underline">Voltar para Demonstração</Link></div></main>,
});

const WHATS = /^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i;

/** Keeps every click inside the demo: internal site pages are blocked, outside links need confirmation. WhatsApp test links pass. */
function useTravaDemo(ativo: boolean) {
  useEffect(() => {
    if (!ativo) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.closest("[data-barra-demo]")) return;
      const href = a.getAttribute("href") ?? "";
      if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || WHATS.test(href) || href.startsWith("/demonstracao")) return;
      const url = new URL(href, location.href);
      if (url.origin === location.origin && url.pathname.startsWith("/demonstracao")) return;
      e.preventDefault(); e.stopPropagation();
      if (url.origin === location.origin) { toast("Na demonstração você fica nesta página do site. Use o botão Voltar para Demonstração para ver outros sites."); return; }
      if (confirm("Isso sai da demonstração. Quer abrir mesmo assim? A demonstração continua aberta aqui.")) window.open(url.href, "_blank", "noopener");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [ativo]);
}

function VerDemo() {
  const { id } = Route.useParams();
  const { data } = useSuspenseQuery(siteDemoQuery(id));
  if (!data) return null;
  if ("externo" in data && data.externo) return <VerExterno nome={data.nome} url={data.externo} wa={data.whatsappAgencia} />;
  return <VerInterno id={id} data={data as SiteBundle & { nome: string; whatsappAgencia: string }} />;
}

function Barra({ nome, wa, quero, children, refBarra }: { nome: string; wa: string; quero: string; children?: ReactNode; refBarra?: React.Ref<HTMLDivElement> }) {
  const [marca] = useMarcaDemo();
  const [janela, setJanela] = useState(false);
  return (
    <div ref={refBarra} data-barra-demo role="region" aria-label="Barra da demonstração" className="sticky top-0 z-[120] border-b border-demo-gold/30 bg-demo-bg text-demo-ink shadow-lg">
      <p role="status" className="bg-demo-gold px-2 py-0.5 text-center text-[10px] font-bold leading-tight text-demo-on md:text-xs">{FAIXA_DEMO}</p>
      <div className="px-2 py-1">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Link to="/demonstracao" className="demo-btn-ouro inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-bold text-demo-on"><ArrowLeft size={14} />Voltar para Demonstração</Link>
            <VoltarPainel />
            <span className="flex min-w-0 items-center gap-2">
              {marca.ativa && marca.logo && <img src={marca.logo} alt="Sua logo" className="h-9 w-9 shrink-0 object-contain" />}
              <span className="hidden min-w-0 truncate text-sm font-semibold sm:inline">Testando: {marca.ativa && marca.nome ? marca.nome : nome}</span>
            </span>
          </div>
          <div className="hidden flex-wrap items-center gap-2 md:flex">
            {children}
            <a href={waLink(wa, quero)} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-2 rounded-full bg-demo-wa px-3 text-xs font-bold text-demo-on"><WhatsIcon size={18} />Quero um site assim</a>
          </div>
        </div>
        <div className="mx-auto mt-1 max-w-6xl"><ControlesMarca onTrocar={() => setJanela(true)} /></div>
      </div>
      <JanelaMarca aberta={janela} onFechar={() => setJanela(false)} />
    </div>
  );
}

function VerExterno({ nome, url, wa }: { nome: string; url: string; wa: string }) {
  const quero = mensagemQuero(nome, "", typeof location !== "undefined" ? location.href.split("?")[0] : "");
  return (
    <div className="flex h-[100dvh] flex-col bg-demo-bg">
      <Barra nome={nome} wa={wa} quero={quero} />
      <iframe title={`Site ${nome} na demonstração`} src={url} className="w-full flex-1 border-0 bg-demo-surface" />
    </div>
  );
}

function VerInterno({ id, data }: { id: string; data: SiteBundle & { nome: string; whatsappAgencia: string } }) {
  const { quadro } = Route.useSearch();
  const faixa = useRef<HTMLDivElement>(null);
  useTravaDemo(true);
  // The site's fixed header sits right below the demo bar instead of under it.
  useEffect(() => {
    const el = faixa.current; if (!el) return;
    const d = document.documentElement;
    const ajustar = () => d.style.setProperty("--admin-h", `${el.offsetHeight}px`);
    ajustar();
    const ro = new ResizeObserver(ajustar); ro.observe(el);
    return () => { ro.disconnect(); d.style.removeProperty("--admin-h"); };
  }, [quadro]);
  const [marca] = useMarcaDemo();
  // Visitor brand applies only to this session's demo view; the real site is never touched.
  const bundle = useMemo<SiteBundle>(() => marca.ativa ? { ...data, site: { ...data.site, nome: marca.nome || data.site.nome, logo_url: marca.logo || data.site.logo_url } } : data, [data, marca]);
  const trio = marca.ativa && marca.usarCores ? trioDaLogo(marca.cores ?? []) ?? undefined : undefined;
  if (quadro) return <><div className="sticky top-0 z-[120]"><p className="bg-demo-gold px-3 py-1.5 text-center text-xs font-extrabold text-demo-on md:text-sm">{FAIXA_DEMO}</p></div><SiteView key={trio?.c1 ?? "orig"} bundle={bundle} trio={trio} demo /></>;
  const quero = mensagemQuero(data.nome, data.site.nicho ?? "", typeof location !== "undefined" ? location.href.split("?")[0] : "", data.site.slogan || data.site.descricao || "");
  return (
    <div className="min-h-screen overflow-x-clip bg-demo-bg">
      <Barra refBarra={faixa} nome={data.nome} wa={data.whatsappAgencia} quero={quero}>
        <BotaoTema className="border border-demo-gold/50 bg-demo-surface text-demo-gold hover:border-demo-gold" />
      </Barra>
      <SiteView key={trio?.c1 ?? "orig"} bundle={bundle} trio={trio} demo />
    </div>
  );
}
