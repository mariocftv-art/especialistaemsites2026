import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { brl, waLink } from "@/lib/site/tipos";
import { dataHoraSP, gerarPdf, mensagemOrcamento, nomeArquivoPdf, totalGeral, totalItem, type DadosOrc, type Empresa, type ItemOrc } from "@/lib/site/orcamento";

type Row = DadosOrc & { id: string; site_id: string; status: string; versao: number; anterior_id: string | null; total: number };
const ROTULO: Record<string, string> = { pendente: "Pendente", aprovado: "Aprovado", recusado: "Recusado", substituido: "Substituído por nova versão" };

/** Aba Orçamentos do editor: ver, baixar, imprimir, enviar, aprovar/recusar e editar (nova versão, histórico mantido). */
export function Orcamentos({ siteId, slug, empresa, validadePadrao, condicoes, garantia, onConfig }: {
  siteId: string; slug: string; empresa: Empresa; validadePadrao: number; condicoes: string; garantia: string;
  onConfig: (c: { orcamento_validade: number; orcamento_condicoes: string; orcamento_garantia: string }) => void;
}) {
  const [lista, setLista] = useState<Row[]>([]);
  const [edit, setEdit] = useState<Row | null>(null);
  const carregar = async () => {
    const { data, error } = await supabase.from("orcamentos").select("*").eq("site_id", siteId).order("criado_em", { ascending: false }).limit(200);
    if (error) toast.error("Não foi possível carregar os orçamentos");
    setLista((data as unknown as Row[]) ?? []);
  };
  useEffect(() => { void carregar(); }, [siteId]); // eslint-disable-line react-hooks/exhaustive-deps

  const link = (o: Row) => `${window.location.origin}/s/${slug}/orcamento/${o.id}`;
  const pdf = async (o: Row, acao: "baixar" | "ver" | "imprimir") => {
    const doc = await gerarPdf(empresa, o);
    if (acao === "baixar") { doc.save(nomeArquivoPdf(o)); return; }
    const url = doc.output("bloburl") as unknown as string;
    const w = window.open(url, "_blank");
    if (acao === "imprimir" && w) w.addEventListener("load", () => w.print());
  };
  const status = async (o: Row, s: "aprovado" | "recusado") => {
    const { error } = await supabase.from("orcamentos").update({ status: s }).eq("id", o.id);
    if (error) { toast.error("Não foi possível alterar"); return; }
    toast.success(s === "aprovado" ? "Orçamento aprovado" : "Orçamento recusado"); void carregar();
  };
  const salvarVersao = async (o: Row) => {
    const novo = { site_id: siteId, codigo: o.codigo, cliente_nome: o.cliente_nome, cliente_telefone: o.cliente_telefone, cliente_email: o.cliente_email, servico: o.servico, mensagem: o.mensagem, itens: o.itens, total: totalGeral(o.itens), condicoes: o.condicoes, garantia: o.garantia, validade_dias: o.validade_dias, versao: o.versao + 1, anterior_id: o.id };
    const { error } = await supabase.from("orcamentos").insert(novo);
    if (error) { toast.error("Não foi possível salvar a nova versão"); return; }
    await supabase.from("orcamentos").update({ status: "substituido" }).eq("id", o.id);
    toast.success(`Versão ${o.versao + 1} criada. A anterior continua no histórico.`); setEdit(null); void carregar();
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border p-4">
        <p className="font-semibold">Padrões do orçamento</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div><Label>Validade (dias)</Label><Input type="number" min={1} max={365} value={validadePadrao} onChange={(e) => onConfig({ orcamento_validade: Math.max(1, Number(e.target.value) || 7), orcamento_condicoes: condicoes, orcamento_garantia: garantia })} /></div>
          <div className="md:col-span-2"><Label>Condições de pagamento</Label><Textarea rows={2} value={condicoes} onChange={(e) => onConfig({ orcamento_validade: validadePadrao, orcamento_condicoes: e.target.value, orcamento_garantia: garantia })} /></div>
          <div className="md:col-span-3"><Label>Garantia</Label><Textarea rows={2} value={garantia} onChange={(e) => onConfig({ orcamento_validade: validadePadrao, orcamento_condicoes: condicoes, orcamento_garantia: e.target.value })} /></div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Vale para os próximos orçamentos. Aperte Salvar no topo para guardar.</p>
      </div>

      {lista.length === 0 && <p className="text-sm text-muted-foreground">Nenhum orçamento ainda.</p>}
      {lista.map((o) => (
        <div key={o.id} className={`rounded-xl border p-4 ${o.status === "substituido" ? "opacity-60" : ""}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold">{o.codigo}{o.versao > 1 ? ` · versão ${o.versao}` : ""} — {o.cliente_nome}</p>
            <p className="text-sm">{ROTULO[o.status] ?? o.status} · {dataHoraSP(o.criado_em)}</p>
          </div>
          <p className="text-sm text-muted-foreground">{o.cliente_telefone}{o.cliente_email ? ` · ${o.cliente_email}` : ""}{o.servico ? ` · ${o.servico}` : ""}</p>
          <p className="mt-1 text-sm">{o.itens.length} itens · <strong>{brl(totalGeral(o.itens))}</strong> · {o.assinatura ? `assinado por ${o.assinado_nome} em ${dataHoraSP(o.assinado_em!)}` : "sem assinatura"}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => void pdf(o, "ver")}>Ver</Button>
            <Button size="sm" variant="outline" onClick={() => void pdf(o, "baixar")}>Baixar</Button>
            <Button size="sm" variant="outline" onClick={() => void pdf(o, "imprimir")}>Imprimir</Button>
            <Button size="sm" variant="outline" asChild><a target="_blank" rel="noopener noreferrer" href={waLink(o.cliente_telefone, mensagemOrcamento(empresa, o, link(o)))}>Enviar pelo WhatsApp</a></Button>
            {o.status === "pendente" && <><Button size="sm" onClick={() => void status(o, "aprovado")}>Aprovar</Button><Button size="sm" variant="outline" onClick={() => void status(o, "recusado")}>Recusar</Button></>}
            {o.status !== "substituido" && <Button size="sm" variant="outline" onClick={() => setEdit(structuredClone(o))}>Editar valores</Button>}
          </div>
          {edit?.id === o.id && <EditarItens o={edit} onChange={setEdit} onSalvar={() => void salvarVersao(edit)} onCancelar={() => setEdit(null)} />}
        </div>
      ))}
    </div>
  );
}

function EditarItens({ o, onChange, onSalvar, onCancelar }: { o: Row; onChange: (o: Row) => void; onSalvar: () => void; onCancelar: () => void }) {
  const muda = (k: number, campo: keyof ItemOrc, v: number) => onChange({ ...o, itens: o.itens.map((i, j) => (j === k ? { ...i, [campo]: Math.max(0, v || 0) } : i)) });
  return (
    <div className="mt-3 space-y-2 rounded-lg bg-muted/40 p-3">
      <p className="text-sm">Editar gera uma nova versão sem assinatura. A versão anterior fica guardada.</p>
      {o.itens.map((i, k) => (
        <div key={k} className="grid grid-cols-[1fr_70px_100px_70px_100px] items-center gap-2 text-sm">
          <span className="[overflow-wrap:anywhere]">{i.nome}</span>
          <Input aria-label="Quantidade" type="number" value={i.qtd} onChange={(e) => muda(k, "qtd", Number(e.target.value))} />
          <Input aria-label="Valor unitário" type="number" step="0.01" value={i.unit} onChange={(e) => muda(k, "unit", Number(e.target.value))} />
          <Input aria-label="Desconto %" type="number" value={i.desconto} onChange={(e) => muda(k, "desconto", Math.min(100, Number(e.target.value)))} />
          <span className="text-right font-semibold">{brl(totalItem(i))}</span>
        </div>
      ))}
      <p className="text-right font-bold">Total: {brl(totalGeral(o.itens))}</p>
      <div className="flex gap-2"><Button size="sm" onClick={onSalvar}>Salvar nova versão</Button><Button size="sm" variant="outline" onClick={onCancelar}>Cancelar</Button></div>
    </div>
  );
}
