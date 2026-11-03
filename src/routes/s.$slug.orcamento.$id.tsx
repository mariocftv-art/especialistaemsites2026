import { createFileRoute } from "@tanstack/react-router";
import { PaginaVerOrcamento } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/orcamento/$id")({
  head: ({ params }) => ({ ...metaInterna(params.slug, "Orçamento", "Veja, assine e baixe o PDF do seu orçamento."), meta: [...metaInterna(params.slug, "Orçamento", "Veja, assine e baixe o PDF do seu orçamento.").meta, { name: "robots", content: "noindex" }] }),
  component: Ver,
});

function Ver() {
  const { id } = Route.useParams();
  return <PaginaVerOrcamento id={id} />;
}
