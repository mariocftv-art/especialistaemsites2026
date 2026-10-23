import { createFileRoute } from "@tanstack/react-router";
import { Vitrine } from "@/components/site/SiteView";
import { siteQuery } from "@/lib/site/site.functions";
import { headDoSite } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(siteQuery(params.slug)),
  head: ({ loaderData, params }) => loaderData ? headDoSite(loaderData, params.slug) : ({ meta: [
    { title: "Site indisponível — Especialista em Sites" },
    { name: "description", content: "Este site não está disponível no momento." },
    { property: "og:title", content: "Site indisponível — Especialista em Sites" },
    { property: "og:description", content: "Este site não está disponível no momento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Vitrine,
});
