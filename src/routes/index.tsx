import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { dominioQuery } from "@/lib/site/site.functions";
import { headDoSite } from "@/lib/site/head";
import { SiteView } from "@/components/site/SiteView";

const TITULO = "Especialista em Sites — sites que vendem sozinhos";
const DESC = "Cadastre uma empresa local e gere um site profissional com pedidos e agendamentos pelo WhatsApp.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(dominioQuery()),
  head: ({ loaderData }) => {
    if (loaderData) return headDoSite(loaderData, loaderData.site.slug);
    return {
      meta: [
        { title: TITULO },
        { name: "description", content: DESC },
        { property: "og:title", content: TITULO },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Inicio,
  errorComponent: Redirecionar,
});

function Inicio() {
  const { data } = useSuspenseQuery(dominioQuery());
  if (data) return <SiteView bundle={data} />;
  return <Redirecionar />;
}

/** On the agency's own host, "/" sends the admin to the panel (or to login). */
function Redirecionar() {
  const nav = useNavigate();
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => nav({ to: data.session ? "/painel" : "/login", replace: true }));
  }, [nav]);
  return <main className="grid min-h-screen place-items-center bg-sidebar text-sidebar-foreground"><p className="opacity-70">Abrindo…</p></main>;
}
