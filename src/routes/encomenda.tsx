import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { dominioQuery } from "@/lib/site/site.functions";
import { headDoSite } from "@/lib/site/head";
import { SiteView } from "@/components/site/SiteView";
import { Encomenda } from "@/components/site/Encomenda";

// Order page when the site is opened on the client's own domain.
export const Route = createFileRoute("/encomenda")({
  loader: async ({ context }) => {
    const b = await context.queryClient.ensureQueryData(dominioQuery());
    if (!b) throw notFound();
    return b;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Página não encontrada" }, { name: "robots", content: "noindex" }] };
    const h = headDoSite(loaderData, loaderData.site.slug);
    const t = `Fazer pedido — ${loaderData.site.nome}`;
    return { ...h, meta: [...h.meta.filter((m) => !("title" in m) && (m as { property?: string }).property !== "og:title"), { title: t }, { property: "og:title", content: t }] };
  },
  component: Pagina,
  notFoundComponent: () => <main className="grid min-h-screen place-items-center p-6 text-center"><h1 className="text-2xl font-bold">Página não encontrada</h1></main>,
  errorComponent: () => <main className="grid min-h-screen place-items-center p-6 text-center"><h1 className="text-2xl font-bold">Não foi possível abrir esta página</h1></main>,
});

function Pagina() {
  const { data } = useSuspenseQuery(dominioQuery());
  if (!data) return null;
  return <SiteView bundle={data}><Encomenda /></SiteView>;
}
