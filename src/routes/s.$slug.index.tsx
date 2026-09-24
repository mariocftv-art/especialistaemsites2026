import { createFileRoute } from "@tanstack/react-router";
import { Vitrine } from "@/components/site/SiteView";

export const Route = createFileRoute("/s/$slug/")({
  component: Vitrine,
});
