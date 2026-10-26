import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { criarPrimeiroAdmin, precisaPrimeiroAdmin } from "@/lib/primeiro-admin.functions";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { dominioQuery } from "@/lib/site/site.functions";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/auth/PasswordInput";

export const Route = createFileRoute("/login")({
  validateSearch: (s) => z.object({ para: z.string().optional().catch(undefined) }).parse(s),
  beforeLoad: async ({ context }) => {
    if (await context.queryClient.ensureQueryData(dominioQuery())) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: "Entrar — Especialista em Sites" },
      { name: "description", content: "Acesso do administrador ao painel Especialista em Sites." },
      { property: "og:title", content: "Entrar — Especialista em Sites" },
      { property: "og:description", content: "Acesso do administrador ao painel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
});

const schema = z.object({ email: z.string().trim().email("E-mail inválido").max(255), senha: z.string().min(8, "Mínimo de 8 caracteres").max(72) });

function Login() {
  const nav = useNavigate();
  const { para } = Route.useSearch();
  const [carregando, setCarregando] = useState(false);
  const [liberado, setLiberado] = useState(false);
  const [recuperando, setRecuperando] = useState(false);
  const [emailEnviado, setEmailEnviado] = useState(false);
  const checar = useServerFn(precisaPrimeiroAdmin);
  const criar = useServerFn(criarPrimeiroAdmin);
  useEffect(() => { checar().then((r) => setLiberado(r.liberado)).catch(() => {}); }, [checar]);
  const { register, handleSubmit, getValues, setError, clearErrors, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  async function recuperar() {
    const email = z.string().trim().email().safeParse(getValues("email"));
    if (!email.success) { setError("email", { message: "Preencha seu e-mail para receber o link." }); return; }
    clearErrors("email");
    setRecuperando(true);
    setEmailEnviado(false);
    try {
      // Preview hosts require a Lovable login; send recovery links to the public address instead.
      const h = window.location.hostname;
      const previa = /^(id-preview|preview|project)[^.]*--/.test(h) || /\.lovableproject(-dev)?\.com$/.test(h) || h === "localhost";
      const origem = previa ? "https://especialistaemsites2026.lovable.app" : window.location.origin;
      const { error } = await supabase.auth.resetPasswordForEmail(email.data.toLowerCase(), { redirectTo: `${origem}/reset-password` });
      if (error) throw error;
      setEmailEnviado(true);
    } catch {
      toast.error("Não foi possível enviar o link agora. Aguarde um pouco e tente novamente.");
    } finally { setRecuperando(false); }
  }

  const enviar = handleSubmit(async ({ email, senha }) => {
    setCarregando(true);
    try {
      if (liberado) {
        const r = await criar({ data: { email, senha } });
        if (!r.ok) { toast.error(r.erro); setLiberado(false); return; }
        toast.success("Conta de administrador criada.");
      }
      const { data: s, error } = await supabase.auth.signInWithPassword({ email: email.toLowerCase(), password: senha });
      if (error) throw error;
      if (para && para.startsWith("/") && !para.startsWith("//")) { location.replace(para); return; }
      const { data: admin } = await supabase.rpc("has_role", { _user_id: s.user.id, _role: "admin" });
      if (!admin) {
        // Site owners go straight to their own site's panel.
        const { data: ids } = await supabase.rpc("meus_sites");
        const id = (ids as unknown as string[] | null)?.[0];
        const { data: site } = id ? await supabase.from("sites").select("slug").eq("id", id).maybeSingle() : { data: null };
        if (site) { nav({ to: "/s/$slug/painel", params: { slug: site.slug } }); return; }
      }
      nav({ to: "/painel" });
    } catch (e) {
      toast.error(e instanceof Error && /Invalid login/.test(e.message) ? "E-mail ou senha incorretos." : "Não foi possível entrar.");
    } finally { setCarregando(false); }
  });

  return (
    <main className="grid min-h-screen place-items-center bg-sidebar px-4">
      <form onSubmit={enviar} className="w-full max-w-sm rounded-2xl bg-card p-8 shadow-2xl">
        <h1 className="font-display text-3xl font-black">Especialista em Sites</h1>
        <p className="mt-1 text-sm text-muted-foreground">{liberado ? "Criar conta de administrador. A primeira conta vira a única administradora." : "Acesso do administrador."}</p>
        <div className="mt-6 space-y-4">
          <div><Label htmlFor="email">E-mail</Label><Input id="email" type="email" autoComplete="email" defaultValue={liberado ? "rogeriocftv.mr@gmail.com" : undefined} key={String(liberado)} className="mt-1 h-11" {...register("email")} />{errors.email && <p role="alert" className="mt-1 text-sm text-destructive">{errors.email.message}</p>}</div>
          <div><Label htmlFor="senha">Senha</Label><PasswordInput id="senha" autoComplete={liberado ? "new-password" : "current-password"} {...register("senha")} />{errors.senha && <p role="alert" className="mt-1 text-sm text-destructive">{errors.senha.message}</p>}</div>
        </div>
        <Button type="submit" disabled={carregando} className="mt-6 h-11 w-full bg-accent text-accent-foreground hover:bg-accent/90">{carregando ? "Aguarde…" : liberado ? "Criar conta de administrador" : "Entrar"}</Button>
        {!liberado && <Button type="button" variant="link" className="mt-2 min-h-11 w-full" disabled={recuperando || carregando} onClick={recuperar}>{recuperando ? "Enviando link…" : "Esqueci minha senha"}</Button>}
        {emailEnviado && <p role="status" className="mt-3 text-sm text-muted-foreground">Se este e-mail tem uma conta, você receberá um link para cadastrar uma nova senha. Confira também o spam.</p>}
      </form>
    </main>
  );
}
