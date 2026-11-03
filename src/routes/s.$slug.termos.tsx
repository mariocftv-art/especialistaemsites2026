import { createFileRoute } from "@tanstack/react-router";
import { PaginaTexto } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/termos")({
  head: ({ params }) => metaInterna(params.slug, "Termos de Uso", "Termos de Uso do site."),
  component: () => <PaginaTexto tipo="termos" />,
});
