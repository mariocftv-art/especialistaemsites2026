import { createFileRoute } from "@tanstack/react-router";
import { Vitrine } from "@/components/site/SiteView";
import { siteQuery } from "@/lib/site/site.functions";
import { headDoSite } from "@/lib/site/head";

export const Route = createFileRoute("/s/$slug/")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(siteQuery(params.slug)),
  head: ({ loaderData, params }) => headDoSite(loaderData, params.slug),
  component: Vitrine,
});
