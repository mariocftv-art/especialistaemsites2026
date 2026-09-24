import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { dominioQuery } from "@/lib/site/site.functions";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ context }) => {
    // Never expose the panel on a client's own domain.
    if (await context.queryClient.ensureQueryData(dominioQuery())) throw redirect({ to: "/" });
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/login" });
    const { data: admin } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
    return { user: data.user, isAdmin: !!admin };
  },
  component: Gate,
});

function Gate() {
  const { isAdmin } = Route.useRouteContext();
  if (!isAdmin) {
    return (
      <main className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <h1 className="font-display text-3xl font-black">Acesso restrito</h1>
          <p className="mt-2 text-muted-foreground">Este painel é exclusivo do administrador.</p>
          <button className="mt-6 underline" onClick={async () => { await supabase.auth.signOut(); location.href = "/login"; }}>Sair</button>
        </div>
      </main>
    );
  }
  return <Outlet />;
}
