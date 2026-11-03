import { createFileRoute } from "@tanstack/react-router";
import { PaginaRastrear } from "@/components/site/Seguranca";
import { metaInterna } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/rastrear")({
  head: ({ params }) => metaInterna(params.slug, "Rastrear pedido", "Acompanhe seu pedido pelo número recebido no WhatsApp."),
  component: PaginaRastrear,
});
