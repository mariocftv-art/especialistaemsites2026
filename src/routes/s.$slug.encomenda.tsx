import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useSite } from "@/components/site/SiteContext";
import { Confirmacao, FormPedido, Resumo } from "@/components/site/Checkout";
import { Catalogo } from "@/components/site/Secoes";
import { Logo } from "@/components/site/Topo";
import { Titulo3D } from "@/components/site/ui";

export const Route = createFileRoute("/s/$slug/encomenda")({
  head: ({ params }) => ({
    meta: [
      { title: `Fazer pedido — ${params.slug.replace(/-/g, " ")}` },
      { name: "description", content: "Monte seu pedido ou agendamento e envie pelo WhatsApp." },
      { property: "og:title", content: `Fazer pedido — ${params.slug.replace(/-/g, " ")}` },
      { property: "og:description", content: "Monte seu pedido ou agendamento e envie pelo WhatsApp." },
    ],
  }),
  component: Encomenda,
});

function Encomenda() {
  const { bundle } = useSite();
  const s = bundle.site;
  const [enviado, setEnviado] = useState(false);
  const ag = s.tipo === "agendamento";
  return (
    <div className="min-h-screen">
      <header className="glass sticky top-0 z-40 border-b border-s-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to="/s/$slug" params={{ slug: s.slug }} className="icon-btn" aria-label="Voltar ao site"><ArrowLeft size={18} /></Link>
          <Logo size={36} /><span className="font-title text-lg font-bold">{s.nome}</span>
        </div>
      </header>
      <main id="conteudo" className="mx-auto max-w-6xl px-4 py-10">
        <Titulo3D texto={ag ? "Agendar horário" : "Fazer pedido"} nivel="h1" className="text-4xl md:text-5xl" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="-mx-4 [&_section]:py-0">
            <Catalogo />
            <div className="scard mx-4 mt-10 p-5">
              {enviado ? <Confirmacao onClose={() => setEnviado(false)} /> : <FormPedido onEnviado={() => setEnviado(true)} />}
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start"><Resumo /></aside>
        </div>
      </main>
    </div>
  );
}
