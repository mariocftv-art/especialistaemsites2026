import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Copy, ExternalLink, Eye } from "lucide-react";
import logo from "@/assets/logo-link-mr-store.png.asset.json";
import { demoQuery, mensagemDemo, type CardDemo, type Estilo } from "@/lib/demo.functions";
import { waLink } from "@/lib/site/tipos";
import { WhatsIcon } from "@/components/site/ui";

const TITULO = "Demonstração — sites prontos da Link MR Store";
const DESC = "Veja sites prontos funcionando de verdade e peça o seu pelo WhatsApp.";

export const Route = createFileRoute("/demonstracao")({
  loader: ({ context }) => context.queryClient.ensureQueryData(demoQuery()),
  head: () => ({
    meta: [
      { title: TITULO }, { name: "description", content: DESC },
      { property: "og:title", content: TITULO }, { property: "og:description", content: DESC },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demonstracao,
});

const ROTULO: Record<Estilo, string> = { feminino: "Feminino", masculino: "Masculino", outro: "Outro" };
const COR: Record<Estilo, string> = { feminino: "bg-demo-rose text-demo-bg", masculino: "bg-demo-steel text-demo-bg", outro: "bg-demo-gold text-demo-bg" };

function Demonstracao() {
  const { data } = useSuspenseQuery(demoQuery());
  const [filtro, setFiltro] = useState<Estilo | "todos">("todos");
  if (!data || !data.ativa) {
    return <main className="grid min-h-screen place-items-center bg-demo-bg p-6 text-center text-demo-ink"><div><h1 className="font-display text-3xl font-black">Demonstração indisponível</h1><p className="mt-2 text-demo-soft">Volte em breve.</p></div></main>;
  }
  const lista = data.cards.filter((c) => filtro === "todos" || c.estilo === filtro);
  const temValores = !!(data.texto_valores.trim() || data.texto_planos.trim());
  const consultar = waLink(data.whatsapp, "Olá! Vi a demonstração da Link MR Store. Pode me passar os valores e planos?");
  const copiar = async () => { try { await navigator.clipboard.writeText(location.href.split("?")[0]); toast.success("Link copiado"); } catch { toast.error("Não foi possível copiar"); } };
  const compartilhar = () => window.open(waLink("", `Veja os sites prontos da Link MR Store: ${location.href.split("?")[0]}`), "_blank", "noopener");

  return (
    <main className="min-h-screen overflow-x-clip bg-demo-bg text-demo-ink">
      <header className="relative px-5 pb-14 pt-10 md:pb-20 md:pt-16" style={{ backgroundImage: "var(--demo-glow)" }}>
        <div className="mx-auto max-w-5xl text-center">
          <img src={logo.url} alt="Link MR Store" width={300} height={300} className="mx-auto h-36 w-36 object-contain md:h-48 md:w-48" />
          <h1 className="mt-6 font-display text-4xl font-black leading-[1.05] md:text-7xl">{data.titulo}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-demo-soft md:text-xl">{data.subtitulo}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button onClick={copiar} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-ink/25 px-6 font-semibold hover:bg-demo-surface"><Copy size={18} />Copiar link da demonstração</button>
            <button onClick={compartilhar} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-demo-wa px-6 font-bold text-demo-bg"><WhatsIcon size={20} />Compartilhar no WhatsApp</button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div role="group" aria-label="Filtrar por estilo" className="mb-8 flex flex-wrap justify-center gap-2">
          {(["todos", "feminino", "masculino", "outro"] as const).map((f) => (
            <button key={f} aria-pressed={filtro === f} onClick={() => setFiltro(f)}
              className={`h-11 rounded-full px-5 font-semibold transition ${filtro === f ? "bg-demo-gold text-demo-bg" : "bg-demo-surface text-demo-soft hover:text-demo-ink"}`}>
              {f === "todos" ? "Todos" : ROTULO[f]}
            </button>
          ))}
        </div>
        {lista.length === 0
          ? <p className="text-center text-demo-soft">Nenhum modelo neste estilo por enquanto.</p>
          : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{lista.map((c) => <Cartao key={c.id} c={c} wa={data.whatsapp} temValores={temValores} consultar={consultar} valores={data.texto_valores} planos={data.texto_planos} />)}</div>}
      </section>

      {temValores && (
        <section className="mx-auto max-w-3xl px-5 pb-16">
          <div className="rounded-3xl border border-demo-gold/30 bg-demo-surface p-6 md:p-10">
            <h2 className="font-display text-3xl font-black">Valores e planos</h2>
            {data.texto_valores.trim() && <p className="mt-4 whitespace-pre-line text-demo-soft">{data.texto_valores}</p>}
            {data.texto_planos.trim() && <p className="mt-4 whitespace-pre-line text-demo-soft">{data.texto_planos}</p>}
          </div>
        </section>
      )}

      <footer className="border-t border-demo-ink/10 px-5 py-8 text-center text-sm text-demo-soft">{data.assinatura}</footer>
    </main>
  );
}

function Cartao({ c, wa, temValores, consultar, valores, planos }: { c: CardDemo; wa: string; temValores: boolean; consultar: string; valores: string; planos: string }) {
  const resumo = (valores.trim() || planos.trim()).split("\n")[0];
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-demo-surface shadow-2xl ring-1 ring-demo-ink/10">
      <div className="relative aspect-[4/3] bg-demo-bg">
        {c.capa
          ? <img src={c.capa} alt={`Capa do site ${c.nome}`} loading="lazy" className="h-full w-full object-cover" />
          : <div className="grid h-full place-items-center font-display text-3xl font-black text-demo-gold">{c.nome}</div>}
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${COR[c.estilo]}`}>{ROTULO[c.estilo]}</span>
        {c.externo && <span className="absolute right-3 top-3 rounded-full bg-demo-bg/85 px-3 py-1 text-xs font-semibold">Site externo</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-2xl font-black leading-tight">{c.nome}</h2>
        <p className="mt-1 text-demo-soft">{c.nicho}</p>
        {temValores ? <p className="mt-3 text-sm text-demo-gold">{resumo}</p>
          : <a href={consultar} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm font-semibold text-demo-gold underline underline-offset-4">Consultar valores e planos</a>}
        <div className="mt-5 grid gap-2">
          {c.externo
            ? <a href={c.externo} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-ink/25 font-semibold hover:bg-demo-bg"><ExternalLink size={18} />Ver site completo</a>
            : <Link to="/demonstracao/$id" params={{ id: c.id }} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-ink/25 font-semibold hover:bg-demo-bg"><Eye size={18} />Ver site completo</Link>}
          <a href={waLink(wa, mensagemDemo(c.nome))} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-demo-wa font-bold text-demo-bg"><WhatsIcon size={20} />Quero um site assim</a>
        </div>
      </div>
    </article>
  );
}
