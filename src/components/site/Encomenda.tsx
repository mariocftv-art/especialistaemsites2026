import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useSite } from "./SiteContext";
import { Confirmacao, FormPedido, Resumo, type PedidoFeito } from "./Checkout";
import { Catalogo } from "./Secoes";
import { Logo } from "./Topo";
import { Titulo3D } from "./ui";

export function Encomenda() {
  const { bundle } = useSite();
  const s = bundle.site;
  const [enviado, setEnviado] = useState<PedidoFeito | null>(null);
  const ag = s.tipo === "agendamento";
  return (
    <div className="min-h-screen">
      <header className="glass sticky top-[var(--admin-h,0px)] z-40 border-b border-s-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          {bundle.naRaiz
            ? <Link to="/" className="icon-btn" aria-label="Voltar ao site"><ArrowLeft size={18} /></Link>
            : <Link to="/s/$slug" params={{ slug: s.slug }} className="icon-btn" aria-label="Voltar ao site"><ArrowLeft size={18} /></Link>}
          <Logo size={36} /><span className="font-title text-lg font-bold">{s.nome}</span>
        </div>
      </header>
      <main id="conteudo" className="mx-auto max-w-6xl px-4 py-10">
        <Titulo3D texto={ag ? "Agendar horário" : "Fazer pedido"} nivel="h1" className="text-4xl md:text-5xl" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="-mx-4 [&_section]:py-0">
            <Catalogo />
            <div className="scard mx-4 mt-10 p-5">
              {enviado ? <Confirmacao pedido={enviado} onNovo={() => setEnviado(null)} /> : <FormPedido onEnviado={setEnviado} />}
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start"><Resumo /></aside>
        </div>
      </main>
    </div>
  );
}
