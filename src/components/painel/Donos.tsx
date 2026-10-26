import { useEffect, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Eye, KeyRound, LogOut, Trash2, UserPlus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { definirLoginSite, redefinirSenhaDono } from "@/lib/donos.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/auth/PasswordInput";

const caixa = "space-y-4 rounded-2xl border bg-card p-5";

/** Header for the client's own panel (no agency links). */
export function MolduraDono({ children, nome }: { children: ReactNode; nome?: string }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          <p className="min-w-0 truncate font-display text-xl font-black">{nome ? `Painel · ${nome}` : "Painel do site"}</p>
          <button aria-label="Sair" className="ml-auto grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent" onClick={async () => { await supabase.auth.signOut(); location.replace("/login"); }}><LogOut size={18} /></button>
        </div>
      </header>
      {children}
    </div>
  );
}

/** Agency only: client login of a site. The agency login is never listed, changed or removable here. */
export function Donos({ siteId }: { siteId: string }) {
  const [lista, setLista] = useState<{ user_id: string; email: string }[]>([]);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [novaSenha, setNovaSenha] = useState<Record<string, string>>({});
  const [ocupado, setOcupado] = useState(false);
  const definir = useServerFn(definirLoginSite);
  const redefinir = useServerFn(redefinirSenhaDono);
  const carregar = () => supabase.rpc("listar_donos", { _site_id: siteId }).then(({ data }) => setLista(data ?? []));
  useEffect(() => { carregar(); }, [siteId]);

  const salvarLogin = async () => {
    const e = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(e)) { toast.error("Digite um e-mail válido."); return; }
    if (lista.length && !confirm(`Trocar o login do cliente para ${e}? O login atual do cliente perde o acesso. A agência continua entrando.`)) return;
    setOcupado(true);
    try {
      const r = await definir({ data: { siteId, email: e, senha } });
      toast.success(r.tipo === "agencia" ? "Esse é um login da agência: ele já entra em todos os sites." : "Login do cliente salvo.");
      setEmail(""); setSenha(""); carregar();
    } catch (err) { toast.error(err instanceof Error ? err.message : "Não foi possível concluir."); }
    finally { setOcupado(false); }
  };
  const trocarSenha = async (d: { user_id: string; email: string }) => {
    const v = novaSenha[d.user_id] ?? "";
    if (v.length < 8) { toast.error("A senha precisa ter pelo menos 8 caracteres."); return; }
    try { await redefinir({ data: { siteId, userId: d.user_id, senha: v } }); toast.success(`Senha de ${d.email} trocada`); setNovaSenha({ ...novaSenha, [d.user_id]: "" }); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Não foi possível trocar a senha."); }
  };
  const remover = async (d: { user_id: string; email: string }) => {
    if (!confirm(`Remover o login ${d.email} deste site?`)) return;
    const { error } = await supabase.rpc("remover_dono", { _user_id: d.user_id, _site_id: siteId });
    if (error) toast.error("Não foi possível remover."); else { toast.success("Login removido"); carregar(); }
  };

  return (
    <section className={caixa}>
      <h2 className="font-display text-lg font-bold">Logins do site</h2>
      <p className="rounded-xl bg-muted/50 p-3 text-sm"><b>Login 1 — Agência:</b> entra sempre, em qualquer opção, com controle total. O cliente não consegue trocar, apagar nem bloquear.</p>
      <div>
        <p className="text-sm font-semibold">Login 2 — Cliente</p>
        {lista.length ? (
          <ul className="mt-2 divide-y rounded-xl border">
            {lista.map((d) => (
              <li key={d.user_id} className="flex flex-wrap items-center gap-2 p-3 text-sm"><span className="min-w-0 flex-1 truncate">{d.email}</span>
                <PasswordInput aria-label={`Nova senha de ${d.email}`} placeholder="Nova senha" autoComplete="new-password" className="h-9 w-40" value={novaSenha[d.user_id] ?? ""} onChange={(e) => setNovaSenha({ ...novaSenha, [d.user_id]: e.target.value })} />
                <Button size="sm" variant="outline" onClick={() => trocarSenha(d)}><KeyRound />Redefinir senha</Button>
                <Button size="sm" variant="ghost" onClick={() => remover(d)}><Trash2 />Remover</Button></li>
            ))}
          </ul>
        ) : <p className="mt-2 rounded-xl border border-dashed p-3 text-sm text-muted-foreground">Nenhum login de cliente ainda. Só a agência entra neste site.</p>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label htmlFor="email-dono">E-mail do cliente</Label><Input id="email-dono" type="email" className="mt-1" placeholder="cliente@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><Label htmlFor="senha-dono">Senha do cliente</Label><PasswordInput id="senha-dono" autoComplete="new-password" value={senha} onChange={(e) => setSenha(e.target.value)} /><p className="mt-1 text-xs text-muted-foreground">Mínimo 8 caracteres. Se a conta já existe, deixe vazio para manter a senha dela.</p></div>
      </div>
      <Button type="button" disabled={ocupado} onClick={salvarLogin}><UserPlus />{lista.length ? "Trocar login do cliente" : "Salvar login do cliente"}</Button>
    </section>
  );
}

const AREAS: Record<string, string> = { sites: "Site", produtos: "Produto", fotos: "Foto", avaliacoes: "Avaliação", perguntas: "Pergunta", secoes_texto: "Texto", donos: "Dono" };

/** Read-only change log for one site. */
export function Historico({ siteId }: { siteId: string }) {
  const [linhas, setLinhas] = useState<{ id: number; quando: string; area: string; acao: string; rotulo: string | null }[] | null>(null);
  useEffect(() => {
    supabase.from("historico").select("id, quando, area, acao, rotulo").eq("site_id", siteId).order("quando", { ascending: false }).limit(200).then(({ data }) => setLinhas(data ?? []));
  }, [siteId]);
  return (
    <section className={caixa}>
      <h2 className="font-display text-lg font-bold">Histórico de alterações</h2>
      {!linhas ? <p className="text-sm text-muted-foreground">Carregando…</p> : !linhas.length ? <p className="text-sm text-muted-foreground">Nenhuma alteração registrada ainda.</p> : (
        <ul className="divide-y text-sm">
          {linhas.map((l) => (
            <li key={l.id} className="flex flex-wrap gap-x-3 py-2">
              <span className="text-muted-foreground">{new Date(l.quando).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}</span>
              <span className="font-semibold">{AREAS[l.area] ?? l.area} {l.acao}</span>
              {l.rotulo && <span className="min-w-0 truncate">{l.rotulo}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Lets the signed-in user change their own password. */
export function MinhaSenha() {
  const [senha, setSenha] = useState("");
  const [ok, setOk] = useState(false);
  const salvar = async () => {
    if (senha.length < 8) { toast.error("A senha precisa ter pelo menos 8 caracteres."); return; }
    const { error } = await supabase.auth.updateUser({ password: senha });
    if (error) toast.error("Não foi possível trocar a senha."); else { setSenha(""); setOk(true); toast.success("Senha trocada"); }
  };
  return (
    <section className={caixa}>
      <h2 className="font-display text-lg font-bold">Minha senha</h2>
      <div><Label htmlFor="nova-senha">Nova senha</Label><PasswordInput id="nova-senha" autoComplete="new-password" value={senha} onChange={(e) => setSenha(e.target.value)} /></div>
      <Button type="button" onClick={salvar}><Eye />Salvar nova senha</Button>
      {ok && <p role="status" className="text-sm text-muted-foreground">Pronto. Use a nova senha na próxima entrada.</p>}
    </section>
  );
}
