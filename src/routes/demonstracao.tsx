import { SeloValor } from "@/components/painel/ValorSite";
import { linhaCopyright } from "@/lib/site/rodape";
import { BotaoTema } from "@/components/BotaoTema";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Check, Copy, Download, ExternalLink, Eye, Search, MessageCircle, Clock, BadgeCheck } from "lucide-react";
import logo from "@/assets/logo-link-mr-store.png.asset.json";
import { useEffect, useState } from "react";
import { demoQuery, MSG_GERAL, type CardDemo } from "@/lib/demo.functions";
import { mensagemDemoCompleta, mensagemQuero, baixarFoto } from "@/lib/compartilhar";
import { VoltarPainel } from "@/components/VoltarPainel";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { waLink } from "@/lib/site/tipos";
import { WhatsIcon } from "@/components/site/ui";
import { ControlesMarca, JanelaMarca } from "@/components/demo/MarcaDemo";
import { lerMarca } from "@/lib/demoMarca";
import { FAIXA_DEMO } from "@/lib/site/demoCompra";

const PASSOS_TESTE = [
  "Escolha um site, na lista de demonstração.",
  "Escolha os produtos, e coloque no pedido, como se fosse comprar de verdade.",
  "Finalize a compra, colocando o seu nome e o seu WhatsApp.",
  "A compra de teste vai mandar pelo seu Zap, para você mesmo, com o resumo do pedido, para você ver como funciona, e como você vai receber no WhatsApp.",
  "Se quiser, imprima o papel da compra, na hora, na demonstração.",
];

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

const VANTAGENS = [
  [Search, "Seu cliente te encontra", "Quem procura o seu serviço no celular encontra o seu site, com o que você vende, fotos, horários e WhatsApp, sem depender só de rede social."],
  [MessageCircle, "Pedido direto no WhatsApp", "O cliente monta o pedido ou agenda o horário no site e manda tudo pronto para o seu WhatsApp, sem erro e sem espera."],
  [Clock, "Aberto o tempo todo", "O site trabalha para você fora do horário de atendimento: mostra o cardápio, os serviços e as informações, mesmo quando você está fechado."],
  [BadgeCheck, "Cara de empresa profissional", "Um site próprio, com a sua marca, passa confiança e separa o seu negócio de quem só tem perfil em rede social."],
] as const;
const PASSOS = [
  ["Escolha um modelo", "Navegue nos sites prontos acima e veja qual combina mais com o seu negócio."],
  ["Chame no WhatsApp", "Aperte 'Quero um site assim' e mande o modelo que você escolheu."],
  ["A agência personaliza", "A Link MR Store coloca o seu nome, logo, produtos, fotos, WhatsApp e horários no site."],
  ["Seu site entra no ar", "Você aprova e o seu site fica pronto para receber clientes."],
];
const INCLUI = ["Capa com a sua marca", "Cardápio ou lista de serviços com preços", "Fotos e galeria", "Avaliações e perguntas frequentes", "Mapa e horários", "Botão de WhatsApp", "Página que abre no celular e no computador"];
const H2 = "font-display text-3xl font-black md:text-5xl text-center";

function Demonstracao() {
  const { data } = useSuspenseQuery(demoQuery());
  const [origem, setOrigem] = useState("");
  const [aberto, setAberto] = useState(false);
  const [janela, setJanela] = useState(false);
  useEffect(() => { setOrigem(location.origin); if (!lerMarca().perguntado) setJanela(true); }, []);
  if (!data || !data.ativa) {
    return <main className="grid min-h-screen place-items-center bg-demo-bg p-6 text-center text-demo-ink"><div><h1 className="font-display text-3xl font-black">Demonstração indisponível</h1><p className="mt-2 text-demo-soft">Volte em breve.</p></div></main>;
  }
  const lista = data.cards;
  const quero = waLink(data.whatsapp, MSG_GERAL);
  const temValores = !!(data.texto_valores.trim() || data.texto_planos.trim());
  const consultar = waLink(data.whatsapp, "Olá! Vi a demonstração da Link MR Store. Pode me passar os valores e planos?");
  const copiar = async () => { try { await navigator.clipboard.writeText(location.href.split("?")[0]); toast.success("Link copiado"); } catch { toast.error("Não foi possível copiar"); } };

  return (
    <main className="min-h-screen overflow-x-clip bg-demo-bg text-demo-ink">
      <p role="status" className="sticky top-0 z-[120] bg-demo-gold px-3 py-1.5 text-center text-xs font-extrabold text-demo-on md:text-sm">{FAIXA_DEMO}</p>
      <JanelaMarca aberta={janela} onFechar={() => setJanela(false)} />
      <header className="relative px-5 pb-14 pt-10 md:pb-20 md:pt-16" style={{ backgroundImage: "var(--demo-glow)" }}>
        <div className="absolute left-4 top-4 md:left-6 md:top-6"><VoltarPainel /></div>
        <div className="absolute right-4 top-4 md:right-6 md:top-6"><BotaoTema destaque className="border border-demo-gold/50 bg-demo-surface text-demo-gold shadow-lg hover:border-demo-gold" /></div>
        <div className="mx-auto max-w-5xl pt-10 text-center md:pt-4">
          <img src={logo.url} alt="Link MR Store" width={300} height={300} className="mx-auto h-40 w-40 object-contain drop-shadow-[0_10px_30px_color-mix(in_oklab,var(--demo-gold)_45%,transparent)] md:h-60 md:w-60" />
          <div className="demo-linha mx-auto mt-6 w-40" />
          <h1 className="mt-6 font-display text-4xl font-black leading-[1.05] md:text-7xl"><span className="demo-ouro">{data.titulo}</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-demo-soft md:text-xl">{data.subtitulo}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button onClick={copiar} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-gold/40 px-6 font-semibold hover:bg-demo-surface"><Copy size={18} />Copiar link da demonstração</button>
            <button onClick={() => setAberto(true)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-demo-wa px-6 font-bold text-demo-on"><WhatsIcon size={20} />Compartilhar no WhatsApp</button>
            <a href={quero} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 demo-btn-ouro rounded-full px-6 font-bold text-demo-on">Quero um site assim para o meu negócio</a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-5 pb-12">
        <div className="demo-card rounded-3xl p-6 md:p-10">
          <h2 className="text-center font-display text-3xl font-black leading-tight md:text-5xl">Escolha um site, faça uma compra de teste, ela vai mandar pelo seu Zap, você vê como funciona.</h2>
          <ol className="mt-6 space-y-3">
            {PASSOS_TESTE.map((t, i) => <li key={i} className="flex gap-3 text-lg"><span className="demo-btn-ouro grid h-9 w-9 shrink-0 place-items-center rounded-full font-black text-demo-on">{i + 1}</span><span className="pt-1">{t}</span></li>)}
          </ol>
          <div className="mt-6 flex justify-center"><ControlesMarca onTrocar={() => setJanela(true)} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        {lista.length === 0
          ? <p className="text-center text-demo-soft">Nenhum modelo por enquanto.</p>
          : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{lista.map((c) => <Cartao key={c.id} c={c} origem={origem} wa={data.whatsapp} temValores={temValores} consultar={consultar} valores={data.texto_valores} planos={data.texto_planos} />)}</div>}
      </section>

      {temValores && (
        <section className="mx-auto max-w-3xl px-5 pb-16">
          <div className="demo-card rounded-3xl p-6 md:p-10">
            <h2 className="font-display text-3xl font-black">Valores e planos</h2>
            {data.texto_valores.trim() && <p className="mt-4 whitespace-pre-line text-demo-soft">{data.texto_valores}</p>}
            {data.texto_planos.trim() && <p className="mt-4 whitespace-pre-line text-demo-soft">{data.texto_planos}</p>}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className={H2}>{data.titulo_vantagens}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VANTAGENS.map(([I, t, d]) => (
            <div key={t} className="demo-card rounded-3xl p-6"><I className="text-demo-gold" size={28} /><h3 className="mt-4 text-xl font-bold">{t}</h3><p className="mt-2 text-demo-soft">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className={H2}>{data.titulo_como}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map(([t, d], i) => (
            <li key={t} className="demo-card rounded-3xl p-6"><span className="demo-btn-ouro grid h-10 w-10 place-items-center rounded-full font-black text-demo-on">{i + 1}</span><h3 className="mt-4 text-xl font-bold">{t}</h3><p className="mt-2 text-demo-soft">{d}</p></li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-16">
        <h2 className={H2}>{data.titulo_inclui}</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {INCLUI.map((x) => <li key={x} className="flex items-start gap-3 rounded-2xl bg-demo-surface p-4 ring-1 ring-demo-gold/20"><Check className="mt-0.5 shrink-0 text-demo-wa" size={20} />{x}</li>)}
        </ul>
      </section>
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-4xl demo-card rounded-3xl p-8 text-center md:p-14" style={{ backgroundImage: "var(--demo-glow)" }}>
          <h2 className="font-display text-3xl font-black md:text-5xl">{data.titulo_final}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-demo-soft">Escolha um modelo acima ou chame agora no WhatsApp e peça o seu.</p>
          <a href={quero} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-demo-wa px-8 font-bold text-demo-on"><WhatsIcon size={20} />Quero o meu site</a>
        </div>
      </section>

      <Compartilhar aberto={aberto} setAberto={setAberto} titulo={data.titulo} subtitulo={data.subtitulo} link={`${origem}/demonstracao`} cards={lista} />
      <footer className="border-t border-demo-gold/20 px-5 py-8 text-center text-sm text-demo-soft"><p>{data.assinatura}</p><p className="mt-2 text-xs">{linhaCopyright("Link MR Store")}</p></footer>
    </main>
  );
}

function Cartao({ c, origem, wa, temValores, consultar, valores, planos }: { c: CardDemo; origem: string; wa: string; temValores: boolean; consultar: string; valores: string; planos: string }) {
  const resumo = (valores.trim() || planos.trim()).split("\n")[0];
  return (
    <article className="demo-card group flex flex-col overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] bg-demo-bg">
        {c.capa
          ? <img src={c.capa} alt={`Capa do site ${c.nome}`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          : <div className="grid h-full place-items-center font-display text-3xl font-black text-demo-gold">{c.nome}</div>}
        {c.externo && <span className="absolute right-3 top-3 rounded-full bg-demo-bg/85 px-3 py-1 text-xs font-semibold">Site externo</span>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-demo-surface to-transparent" />
      </div>
      <div className="demo-linha" />
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-2xl font-black leading-tight">{c.nome}</h2>
        <p className="mt-1 text-demo-soft">{c.nicho}</p>
        <SeloValor v={c.valor} escuro />
        {temValores ? <p className="mt-3 text-sm text-demo-gold">{resumo}</p>
          : null}
        {c.descricao && <p className="mt-2 line-clamp-2 text-sm text-demo-soft">{c.descricao}</p>}
        <div className="mt-5 grid gap-2">
          {c.externo
            ? <a href={c.externo} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-ink/25 font-semibold hover:bg-demo-bg"><ExternalLink size={18} />Ver site completo</a>
            : <Link to="/demonstracao/$id" params={{ id: c.id }} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-ink/25 font-semibold hover:bg-demo-bg"><Eye size={18} />Ver site completo</Link>}
          <a href={waLink(wa, mensagemQuero(c.nome, c.nicho, c.externo ?? `${origem}/demonstracao/${c.id}`, c.descricao))} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-demo-wa font-bold text-demo-on"><WhatsIcon size={20} />Quero um site assim</a>
          <a href={waLink(wa, `Olá! Vi a demonstração da Link MR Store. Pode me passar os valores e planos de um site como o ${c.nome}?`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center rounded-full border border-demo-gold/50 text-sm font-semibold text-demo-gold hover:bg-demo-bg">Consultar valores e planos</a>
        </div>
      </div>
    </article>
  );
}

function Compartilhar({ aberto, setAberto, titulo, subtitulo, link, cards }: { aberto: boolean; setAberto: (v: boolean) => void; titulo: string; subtitulo: string; link: string; cards: CardDemo[] }) {
  const texto = mensagemDemoCompleta(titulo, subtitulo, link, cards);
  const foto = cards.find((c) => c.capa && !c.capa.includes("thum.io"))?.capa;
  const baixar = async () => { if (!foto) return; try { await baixarFoto(foto, "demonstracao-link-mr-store"); toast.success("Foto baixada. Anexe no WhatsApp."); } catch { toast.error("Não foi possível baixar a foto"); } };
  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>Compartilhar a demonstração</DialogTitle></DialogHeader>
        {foto && <img src={foto} alt="Foto da demonstração" className="aspect-video w-full rounded-xl object-cover object-top" />}
        <pre className="whitespace-pre-wrap rounded-xl bg-muted p-3 font-sans text-sm" aria-label="Mensagem">{texto}</pre>
        <div className="grid gap-2 sm:grid-cols-2">
          {foto && <button onClick={baixar} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border font-semibold"><Download size={18} />Baixar foto</button>}
          <a href={waLink("", texto)} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-demo-wa font-bold text-demo-on"><WhatsIcon size={18} />Enviar no WhatsApp</a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
