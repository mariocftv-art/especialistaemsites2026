import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shell } from "@/components/painel/Comum";
import { NovoSite } from "@/components/painel/NovoSite";
import { MeusSites, SitesProntos } from "@/components/painel/Listas";
import { Configuracoes } from "@/components/painel/Configuracoes";

const abas = ["novo", "meus", "prontos", "config"] as const;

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
  const { aba = "novo" } = Route.useSearch();
  const nav = useNavigate({ from: "/painel/" });
  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Tabs value={aba} onValueChange={(v) => nav({ search: { aba: v as (typeof abas)[number] } })}>
          <TabsList className="mb-6 h-12 flex-wrap">
            <TabsTrigger value="novo" className="h-10 px-4">Novo site</TabsTrigger>
            <TabsTrigger value="meus" className="h-10 px-4">Meus sites</TabsTrigger>
            <TabsTrigger value="prontos" className="h-10 px-4">Sites prontos</TabsTrigger>
            <TabsTrigger value="config" className="h-10 px-4">Configurações</TabsTrigger>
          </TabsList>
          <TabsContent value="novo"><NovoSite /></TabsContent>
          <TabsContent value="meus"><MeusSites /></TabsContent>
          <TabsContent value="prontos"><SitesProntos /></TabsContent>
          <TabsContent value="config"><Configuracoes /></TabsContent>
        </Tabs>
      </main>
    </Shell>
  );
}
