import { createFileRoute } from "@tanstack/react-router";
import { Encomenda } from "@/components/site/Encomenda";

export const Route = createFileRoute("/s/$slug/encomenda")({
  head: ({ params }) => ({
    meta: [
      { title: `Fazer pedido — ${params.slug.replace(/-/g, " ")}` },
      { name: "description", content: "Monte seu pedido ou agendamento e envie pelo WhatsApp." },
      { property: "og:title", content: `Fazer pedido — ${params.slug.replace(/-/g, " ")}` },
      { property: "og:description", content: "Monte seu pedido ou agendamento e envie pelo WhatsApp." },
    ],
  }),
  component: Encomenda,
});
