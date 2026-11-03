import { createFileRoute } from "@tanstack/react-router";
import { PaginaServicos } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/servicos")({
  head: ({ params }) => metaInterna(params.slug, "Serviços de instalação", "Serviços de instalação, garantias e pedido de orçamento."),
  component: PaginaServicos,
});
