import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lembrarAba } from "@/lib/admin";
import { z } from "zod";
import { Shell } from "@/components/painel/Comum";
import { NovoSite } from "@/components/painel/NovoSite";
import { AvisoEndereco, MeusSites, SitesProntos } from "@/components/painel/Listas";
import { Configuracoes } from "@/components/painel/Configuracoes";
import { DemonstracaoAba } from "@/components/painel/Demonstracao";
import { EnviarSite } from "@/components/painel/EnviarSite";

const abas = ["novo", "meus", "prontos", "demo", "enviar", "config"] as const;

export const Route = createFileRoute("/_authenticated/painel/")({
  validateSearch: (s) => z.object({ aba: z.enum(abas).optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Painel — Especialista em Sites" },
      { name: "description", content: "Crie e gerencie sites de empresas locais." },
      { property: "og:title", content: "Painel — Especialista em Sites" },
      { property: "og:description", content: "Crie e gerencie sites de empresas locais." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Painel,
});

function Painel() {
  const { aba = "prontos" } = Route.useSearch();
  const nav = useNavigate({ from: "/painel/" });
  useEffect(() => { lembrarAba(aba); }, [aba]);
  const nomes = { novo: "Novo site", meus: "Meus sites", prontos: "Sites prontos", demo: "Demonstração", enviar: "Enviar site", config: "Especialista: cores, modelos e mensagens" } as const;
  return (
    <Shell trilha={[{ rotulo: nomes[aba] }]}>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <AvisoEndereco />
        <div className="md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6">
          <nav aria-label="Administrador" className="mb-6 md:mb-0">
            <p className="mb-2 rounded-lg bg-sidebar px-3 py-2 font-display font-bold text-sidebar-foreground">Administrador</p>
            <ul className="flex gap-1 overflow-x-auto pb-2 md:sticky md:top-20 md:flex-col md:overflow-visible">
              {abas.map((v) => (
                <li key={v} className="shrink-0"><button type="button" aria-current={aba === v ? "page" : undefined} onClick={() => nav({ search: { aba: v } })}
                  className={`w-full whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${aba === v ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}>{v === "config" ? "Configurações" : nomes[v]}</button></li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0">
            {aba !== "novo" && (
              <Button size="lg" className="mb-6 h-14 w-full bg-accent text-lg font-bold text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-10" onClick={() => nav({ search: { aba: "novo" } })}><Plus className="size-6" />Novo site</Button>
            )}
            {aba === "novo" && <NovoSite />}
            {aba === "meus" && <MeusSites />}
            {aba === "prontos" && <SitesProntos />}
            {aba === "demo" && <DemonstracaoAba />}
            {aba === "enviar" && <EnviarSite />}
            {aba === "config" && <div className="space-y-4"><p className="text-sm text-muted-foreground">Aqui você muda o Especialista em si: nome, WhatsApp, mensagens, cor do painel e modelo inicial. Nenhum site já criado é alterado.</p><Configuracoes /></div>}
          </div>
        </div>
      </main>
    </Shell>
  );
}
