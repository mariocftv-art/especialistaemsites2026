import { useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { sair } from "@/lib/acesso";

const seguro = (p?: string) => (p && p.startsWith("/") && !p.startsWith("//") ? p : "/admin");

export const Route = createFileRoute("/confirmar")({
  ssr: false,
  validateSearch: (s) => z.object({ para: z.string().optional().catch(undefined) }).parse(s),
  beforeLoad: async ({ search }) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/login", search: { para: search.para } });
    return { email: data.user.email ?? "" };
  },
  head: () => ({
    meta: [
      { title: "Confirmar acesso ao administrador — Especialista em Sites" },
      { name: "description", content: "Digite sua senha de novo para entrar no administrador." },
      { property: "og:title", content: "Confirmar acesso ao administrador" },
      { property: "og:description", content: "Digite sua senha de novo para entrar no administrador." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Confirmar,
});

function Confirmar() {
  const { email } = Route.useRouteContext();
  const { para } = Route.useSearch();
  const [senha, setSenha] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setOcupado(true);
    // Always the same account that is signed in: never another site's login.
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    setOcupado(false);
    if (error) { toast.error("Senha incorreta."); return; }
    location.replace(seguro(para));
  };
  return (
    <main className="grid min-h-screen place-items-center bg-sidebar px-4">
      <form onSubmit={enviar} className="w-full max-w-sm rounded-2xl bg-card p-8 shadow-2xl">
        <ShieldCheck className="text-accent" size={32} />
        <h1 className="mt-3 font-display text-2xl font-black">Confirme para entrar no administrador</h1>
        <p className="mt-1 text-sm text-muted-foreground">Por segurança, digite sua senha de novo. A confirmação vale por 15 minutos.</p>
        <div className="mt-6 space-y-4">
          <div><Label htmlFor="email">E-mail</Label><Input id="email" value={email} readOnly className="mt-1 h-11" /></div>
          <div><Label htmlFor="senha">Senha</Label><PasswordInput id="senha" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} /></div>
        </div>
        <Button type="submit" disabled={ocupado || senha.length < 6} className="mt-6 h-11 w-full bg-accent text-accent-foreground hover:bg-accent/90">{ocupado ? "Aguarde…" : "Confirmar e entrar"}</Button>
        <Button type="button" variant="link" className="mt-2 w-full" onClick={sair}>Sair e entrar com outra conta</Button>
      </form>
    </main>
  );
}
