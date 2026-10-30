import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { exigirConfirmacao } from "@/lib/acesso";
import { dominioQuery } from "@/lib/site/site.functions";
import { EditorSite } from "@/components/painel/EditorSite";

/** Client owner's panel for one site. Gate: signed in + allowed to edit this exact site. Never on a client's domain. */
export const Route = createFileRoute("/s/$slug_/admin")({
  ssr: false,
  beforeLoad: async ({ context, params, location }) => {
    if (await context.queryClient.ensureQueryData(dominioQuery())) throw redirect({ to: "/" });
    await exigirConfirmacao(location.href);
    const { data: site } = await supabase.from("sites").select("id").eq("slug", params.slug).maybeSingle();
    const { data: pode } = site ? await supabase.rpc("pode_editar_site", { _site_id: site.id }) : { data: false };
    const { data: u } = await supabase.auth.getUser();
    const { data: agencia } = u.user ? await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" }) : { data: false };
    return { siteId: pode && site ? site.id : null, agencia: !!agencia };
  },
  head: () => ({
    meta: [
      { title: "Admin do site — Especialista em Sites" },
      { name: "description", content: "Painel do dono para editar o próprio site." },
      { property: "og:title", content: "Admin do site — Especialista em Sites" },
      { property: "og:description", content: "Painel do dono para editar o próprio site." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PainelDono,
});

function PainelDono() {
  const { siteId, agencia } = Route.useRouteContext();
  if (!siteId) {
    return (
      <main className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <h1 className="font-display text-3xl font-black">Acesso restrito</h1>
          <p className="mt-2 text-muted-foreground">Sua conta não tem acesso ao painel deste site.</p>
          <button className="mt-6 underline" onClick={async () => { await supabase.auth.signOut(); location.replace("/login"); }}>Sair</button>
        </div>
      </main>
    );
  }
  return <EditorSite id={siteId} dono={!agencia} />;
}
