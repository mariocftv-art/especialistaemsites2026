import { createFileRoute } from "@tanstack/react-router";
import { PaginaTexto } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/privacidade")({
  head: ({ params }) => metaInterna(params.slug, "Política de Privacidade", "Política de Privacidade do site."),
  component: () => <PaginaTexto tipo="privacidade" />,
});
