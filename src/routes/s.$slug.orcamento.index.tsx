import { createFileRoute } from "@tanstack/react-router";
import { FormOrcamento, PaginaInterna } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/orcamento/")({
  head: ({ params }) => metaInterna(params.slug, "Solicitar orçamento", "Monte seu orçamento, assine na tela e baixe o PDF."),
  component: () => <PaginaInterna titulo="Solicite um Orçamento"><FormOrcamento /></PaginaInterna>,
});
