import { createFileRoute, notFound } from "@tanstack/react-router";
import { PaginaServicos } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/servicos")({
  beforeLoad: ({ params }) => { if (params.slug === "rosa-de-saron") throw notFound(); },
  head: ({ params }) => params.slug === "rosa-de-saron" ? { ...metaInterna(params.slug, "Página não encontrada", "Esta página não existe no mercado Rosa de Saron."), meta: [...metaInterna(params.slug, "Página não encontrada", "Esta página não existe no mercado Rosa de Saron.").meta, { name: "robots", content: "noindex" }] } : metaInterna(params.slug, "Serviços de instalação", "Serviços de instalação, garantias e pedido de orçamento."),
  component: PaginaServicos,
});
