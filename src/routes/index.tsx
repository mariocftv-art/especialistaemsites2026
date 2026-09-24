import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Eye } from "lucide-react";
import { dominioQuery } from "@/lib/site/site.functions";
import { headDoSite } from "@/lib/site/head";
import { SiteView } from "@/components/site/SiteView";

const TITULO = "Especialista em Sites — sites que vendem sozinhos";
const DESC = "Cadastre uma empresa local e gere um site profissional com pedidos e agendamentos pelo WhatsApp.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(dominioQuery()),
  head: ({ loaderData }) => {
    if (loaderData) return headDoSite(loaderData, loaderData.site.slug);
    return {
      meta: [
        { title: TITULO },
        { name: "description", content: DESC },
        { property: "og:title", content: TITULO },
        { property: "og:description", content: DESC },
      ],
    };
  },
  component: Inicio,
  errorComponent: Index,
});

function Inicio() {
  const { data } = useSuspenseQuery(dominioQuery());
  if (data) return <SiteView bundle={data} />;
  return <Index />;
}

function Index() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-sidebar px-6 text-sidebar-foreground">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[420px] w-[420px] rounded-full bg-destructive/30 blur-3xl" />
      <div className="relative max-w-2xl text-center">
        <h1 className="font-display text-5xl font-black leading-[1.02] md:text-7xl">Especialista em Sites</h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-sidebar-foreground/75">
          Prints do Google Maps, fotos e logo entram. Sai um site profissional, com pedidos e agendamentos pelo WhatsApp.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-13 bg-accent px-6 text-accent-foreground hover:bg-accent/90">
            <Link to="/painel"><LayoutDashboard />Abrir painel</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-13 border-sidebar-border bg-transparent px-6 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground">
            <Link to="/s/$slug" params={{ slug: "marmitaria-modelo" }}><Eye />Ver site de exemplo</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
