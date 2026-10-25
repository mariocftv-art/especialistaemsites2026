import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lembrarAba } from "@/lib/admin";
import { z } from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shell } from "@/components/painel/Comum";
import { NovoSite } from "@/components/painel/NovoSite";
import { AvisoEndereco, MeusSites, SitesProntos } from "@/components/painel/Listas";
import { Configuracoes } from "@/components/painel/Configuracoes";
import { DemonstracaoAba } from "@/components/painel/Demonstracao";
import { EnviarSite } from "@/components/painel/EnviarSite";

const abas = ["novo", "meus", "prontos", "demo", "config"] as const;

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
  const nomes = { novo: "Novo site", meus: "Meus sites", prontos: "Sites prontos", demo: "Demonstração", config: "Configurações" } as const;
  return (
    <Shell trilha={[{ rotulo: nomes[aba] }]}>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <AvisoEndereco />
        {aba !== "novo" && (
          <Button size="lg" className="mb-6 h-14 w-full bg-accent text-lg font-bold text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-10" onClick={() => nav({ search: { aba: "novo" } })}><Plus className="size-6" />Novo site</Button>
        )}
        <Tabs value={aba} onValueChange={(v) => nav({ search: { aba: v as (typeof abas)[number] } })}>
          <TabsList className="mb-6 h-12 flex-wrap">
            <TabsTrigger value="novo" className="h-10 px-4">Novo site</TabsTrigger>
            <TabsTrigger value="meus" className="h-10 px-4">Meus sites</TabsTrigger>
            <TabsTrigger value="prontos" className="h-10 px-4">Sites prontos</TabsTrigger>
            <TabsTrigger value="demo" className="h-10 px-4">Demonstração</TabsTrigger>
            <TabsTrigger value="config" className="h-10 px-4">Configurações</TabsTrigger>
          </TabsList>
          <TabsContent value="novo"><NovoSite /></TabsContent>
          <TabsContent value="meus"><MeusSites /></TabsContent>
          <TabsContent value="prontos"><SitesProntos /></TabsContent>
          <TabsContent value="demo"><DemonstracaoAba /></TabsContent>
          <TabsContent value="config" className="space-y-6"><EnviarSite /><Configuracoes /></TabsContent>
        </Tabs>
      </main>
    </Shell>
  );
}
