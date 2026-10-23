import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({ meta: [
    { title: "Nova senha — Especialista em Sites" },
    { name: "description", content: "Cadastre uma nova senha para acessar seu painel Especialista em Sites." },
    { property: "og:title", content: "Nova senha — Especialista em Sites" },
    { property: "og:description", content: "Recupere seu acesso ao painel Especialista em Sites." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: ResetPassword,
});

function ResetPassword() {
  const [estado, setEstado] = useState<"verificando" | "valido" | "invalido" | "concluido">("verificando");
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    let ativo = true;
    let recuperacao = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    const { data: { subscription } } = supabase.auth.onAuthStateChange((evento, sessao) => {
      if (evento === "PASSWORD_RECOVERY") recuperacao = true;
      if (ativo && recuperacao && sessao) setEstado("valido");
    });
    // getUser waits for URL-session initialization and validates it with Auth.
    supabase.auth.getUser().then(({ data, error }) => {
      if (ativo) setEstado(recuperacao && data.user && !error ? "valido" : "invalido");
    }).catch(() => { if (ativo) setEstado("invalido"); });
    return () => { ativo = false; subscription.unsubscribe(); };
  }, []);

  async function salvar(evento: React.FormEvent) {
    evento.preventDefault();
    setErro("");
    if (estado !== "valido") return;
    if (senha.length < 8 || senha.length > 72) { setErro("Use de 8 a 72 caracteres."); return; }
    if (senha !== confirmacao) { setErro("As senhas não são iguais."); return; }
    setSalvando(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: senha });
      if (error) { setErro("Não foi possível salvar. Use uma senha diferente ou solicite um novo link."); return; }
      setSenha(""); setConfirmacao("");
      await supabase.auth.signOut();
      setEstado("concluido");
    } catch { setErro("Não foi possível salvar agora. Tente novamente."); }
    finally { setSalvando(false); }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-sidebar px-4">
      <div className="w-full max-w-sm rounded-2xl bg-card p-8 shadow-2xl">
        <h1 className="font-display text-3xl font-black">Nova senha</h1>
        {estado === "verificando" && <p role="status" className="mt-4 text-muted-foreground">Verificando seu link…</p>}
        {estado === "invalido" && <><p role="alert" className="mt-4 text-muted-foreground">Este link não é válido ou expirou. Volte à entrada e solicite outro em “Esqueci minha senha”.</p><Button asChild className="mt-6 h-11 w-full"><Link to="/login">Voltar à entrada</Link></Button></>}
        {estado === "concluido" && <><p role="status" className="mt-4 text-muted-foreground">Senha cadastrada. Entre com seu e-mail e a nova senha.</p><Button asChild className="mt-6 h-11 w-full"><Link to="/login">Entrar no painel</Link></Button></>}
        {estado === "valido" && <form onSubmit={salvar} className="mt-6 space-y-4">
          <div><Label htmlFor="nova-senha">Nova senha</Label><PasswordInput id="nova-senha" autoComplete="new-password" required minLength={8} maxLength={72} value={senha} onChange={(e) => setSenha(e.target.value)} /></div>
          <div><Label htmlFor="confirmar-senha">Confirmar nova senha</Label><PasswordInput id="confirmar-senha" autoComplete="new-password" required minLength={8} maxLength={72} value={confirmacao} onChange={(e) => setConfirmacao(e.target.value)} /></div>
          {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
          <Button type="submit" className="h-11 w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={salvando}>{salvando ? "Salvando…" : "Cadastrar nova senha"}</Button>
        </form>}
      </div>
    </main>
  );
}