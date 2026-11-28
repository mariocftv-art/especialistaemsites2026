import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Loader2, MessageCircle, Rocket } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

/** Uma linha de public.solicitacoes_site: o cliente escolheu um estilo na vitrine do Módulo 1341. */
export type Solicitacao = {
  id: string;
  criado_em: string;
  nome: string;
  ramo: string;
  whatsapp: string;
  horarios: string;
  estilo_slug: string;
  estilo_nome: string;
  estilo_categoria: string;
  estilo_url: string;
  origem: string;
  status: string;
  site_id: string | null;
};

const ROTULOS_STATUS: Record<string, string> = {
  novo: "Novo",
  em_criacao: "Em criação",
  criado: "Criado",
  dispensado: "Dispensado",
};

function dataBR(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });
}

export function Solicitacoes({ onCriar }: { onCriar: (s: Solicitacao) => void }) {
  const [linhas, setLinhas] = useState<Solicitacao[] | null>(null);

  const carregar = async () => {
    const { data, error } = await supabase
      .from("solicitacoes_site")
      .select("id, criado_em, nome, ramo, whatsapp, horarios, estilo_slug, estilo_nome, estilo_categoria, estilo_url, origem, status, site_id")
      .order("criado_em", { ascending: false })
      .limit(200);
    if (error) {
      toast.error("Não foi possível carregar as solicitações.");
      return;
    }
    setLinhas((data as Solicitacao[]) ?? []);
  };

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dispensar = async (id: string) => {
    const { error } = await supabase.from("solicitacoes_site").update({ status: "dispensado" }).eq("id", id);
    if (error) {
      toast.error("Não foi possível dispensar.");
      return;
    }
    setLinhas((ls) => (ls ?? []).map((l) => (l.id === id ? { ...l, status: "dispensado" } : l)));
  };

  return (
    <section className="space-y-4 rounded-2xl border bg-card p-5">
      <h2 className="font-display text-lg font-bold">Solicitações da vitrine</h2>
      <p className="text-sm text-muted-foreground">
        Quem aperta &ldquo;Quero este&rdquo; na vitrine do Módulo 1341 deixa a escolha salva aqui, com os dados da
        ficha. Crie o site com estes dados e o estilo escolhido já vem junto.
      </p>
      {!linhas ? (
        <p className="text-sm text-muted-foreground">Carregando…</p>
      ) : !linhas.length ? (
        <p className="text-sm text-muted-foreground">Nenhuma solicitação ainda.</p>
      ) : (
        <ul className="divide-y rounded-xl border bg-card">
          {linhas.map((s) => {
            const zap = s.whatsapp.replace(/\D/g, "");
            return (
              <li key={s.id} className="space-y-2 p-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="min-w-0 flex-1 truncate font-semibold">{s.nome}</span>
                  <span className="rounded-full border px-2 py-0.5 text-xs font-semibold">
                    {ROTULOS_STATUS[s.status] ?? s.status}
                  </span>
                  <span className="text-muted-foreground">{dataBR(s.criado_em)}</span>
                </div>
                <p className="text-muted-foreground">
                  Ramo: <b className="text-foreground">{s.ramo}</b> · Estilo:{" "}
                  <b className="text-foreground">{s.estilo_nome}</b> ({s.estilo_categoria})
                </p>
                <p className="text-muted-foreground">Horários: {s.horarios}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={s.estilo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1 rounded-md border px-3 font-semibold hover:bg-muted"
                  >
                    <ExternalLink size={14} />
                    Ver prévia do estilo
                  </a>
                  {zap && (
                    <a
                      href={`https://wa.me/${zap}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1 rounded-md border px-3 font-semibold hover:bg-muted"
                    >
                      <MessageCircle size={14} />
                      {s.whatsapp}
                    </a>
                  )}
                  {(s.status === "novo" || s.status === "em_criacao") && (
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-1 rounded-md bg-accent px-3 font-semibold text-accent-foreground"
                      onClick={() => onCriar(s)}
                    >
                      <Rocket size={14} />
                      Criar site com estes dados
                    </button>
                  )}
                  {s.status === "criado" && s.site_id && (
                    <Link
                      to="/painel/site/$id"
                      params={{ id: s.site_id }}
                      className="inline-flex h-9 items-center gap-1 rounded-md border px-3 font-semibold hover:bg-muted"
                    >
                      Abrir o site criado
                    </Link>
                  )}
                  {s.status === "novo" && (
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-1 rounded-md px-3 font-semibold hover:bg-muted"
                      onClick={() => dispensar(s.id)}
                    >
                      Dispensar
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
