import { useEffect, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowLeftRight, Eye, LogOut, Trash2, UserPlus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { garantirConta } from "@/lib/donos.functions";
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
          <button aria-label="Sair" className="ml-auto grid h-10 w-10 place-items-center rounded-lg hover:bg-sidebar-accent" onClick={async () => { await supabase.auth.signOut(); location.href = "/login"; }}><LogOut size={18} /></button>
        </div>
      </header>
      {children}
    </div>
  );
}

/** Agency only: add, remove and transfer the owners of a site. Content is never touched. */
export function Donos({ siteId }: { siteId: string }) {
  const [lista, setLista] = useState<{ user_id: string; email: string }[]>([]);
  const [email, setEmail] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const garantir = useServerFn(garantirConta);
  const carregar = () => supabase.rpc("listar_donos", { _site_id: siteId }).then(({ data }) => setLista(data ?? []));
  useEffect(() => { carregar(); }, [siteId]);

  const agir = async (tipo: "adicionar" | "trocar") => {
    const e = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(e)) { toast.error("Digite um e-mail válido."); return; }
    if (tipo === "trocar" && !confirm(`Trocar o dono deste site para ${e}? Os donos atuais perdem o acesso. O site, produtos, fotos e histórico continuam iguais.`)) return;
    setOcupado(true);
    try {
      const { nova } = await garantir({ data: { email: e } });
      const { data, error } = await supabase.rpc(tipo === "trocar" ? "trocar_dono" : "adicionar_dono", { _email: e, _site_id: siteId });
      if (error) throw error;
      if (data === "already") toast.info("Esse e-mail já é dono deste site.");
      else toast.success(`${tipo === "trocar" ? "Dono trocado" : "Dono adicionado"}${nova ? ". Enviamos um e-mail para ele criar a senha." : "."}`);
      setEmail(""); carregar();
    } catch { toast.error("Não foi possível concluir."); }
    finally { setOcupado(false); }
  };
  const remover = async (d: { user_id: string; email: string }) => {
    if (!confirm(`Remover ${d.email} deste site?`)) return;
    const { error } = await supabase.rpc("remover_dono", { _user_id: d.user_id, _site_id: siteId });
    if (error) toast.error("Não foi possível remover."); else { toast.success("Dono removido"); carregar(); }
  };

  return (
    <section className={caixa}>
      <h2 className="font-display text-lg font-bold">Donos do site</h2>
      <p className="text-sm text-muted-foreground">O dono entra em <b>/s/endereço/painel</b> e edita só este site. A agência continua com acesso total, sempre.</p>
      {lista.length ? (
        <ul className="divide-y rounded-xl border">
          {lista.map((d) => (
            <li key={d.user_id} className="flex items-center gap-2 p-3 text-sm"><span className="min-w-0 flex-1 truncate">{d.email}</span>
              <Button size="sm" variant="ghost" onClick={() => remover(d)}><Trash2 />Remover</Button></li>
          ))}
        </ul>
      ) : <p className="rounded-xl border border-dashed p-3 text-sm text-muted-foreground">Nenhum dono. Só a agência edita este site.</p>}
      <div><Label htmlFor="email-dono">E-mail</Label><Input id="email-dono" type="email" className="mt-1" placeholder="cliente@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" disabled={ocupado} onClick={() => agir("adicionar")}><UserPlus />Adicionar dono</Button>
        <Button type="button" variant="outline" disabled={ocupado} onClick={() => agir("trocar")}><ArrowLeftRight />Trocar dono</Button>
      </div>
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
