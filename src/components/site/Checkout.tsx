import { textoAlvo } from "@/lib/site/horario";
import { aproximado, formaVenda, maxQtd, passoInicial, textoPrecoBase, textoQtd } from "@/lib/site/venda";
import { CalendarClock } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronUp, Trash2, WifiOff, X } from "lucide-react";
import { useSite } from "./SiteContext";
import { Quantidade, WhatsIcon } from "./ui";
import { brl, img, waLink } from "@/lib/site/tipos";
import { Button } from "@/components/ui/button";
import { precoEfetivo } from "@/lib/site/produto";
import { supabase } from "@/integrations/supabase/client";
import { AVISO_VALOR, linhasFoto } from "@/lib/site/servico";
import { FotoAgendamento } from "./FotoAgendamento";
import { gerarCodigo, mascaraTelefone, montarMensagem } from "@/lib/site/pedido";
import { codigoDemo, destinoDemo, mensagemDemo } from "@/lib/site/demoCompra";
import { Copy, FileDown, Inbox } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { novoCodigoDemo, salvarPedidoDemo } from "@/lib/demoPedidos";
import { toast } from "sonner";
import { emojiCategoria } from "@/lib/site/modelos";
import { type Horarios } from "@/lib/site/horario";
import { lerClienteLocal, salvarClienteLocal } from "@/lib/clienteLocal";

/** Next 7 open days and 30-min slots inside business hours (America/Sao_Paulo). */
function useAgenda(h: Horarios) {
  return useMemo(() => {
    const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", ...o }).format(d);
    const agora = new Date();
    const horaAgora = fmt(agora, { hour: "2-digit", minute: "2-digit", hour12: false });
    const out: { chave: string; curto: string; num: string; texto: string; slots: string[] }[] = [];
    for (let i = 0; i < 14 && out.length < 7; i++) {
      const d = new Date(agora.getTime() + i * 864e5);
      const wd = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"].indexOf(fmt(d, { weekday: "short" }).replace(".", "").toLowerCase());
      const x = h[String(wd)];
      if (!x) continue;
      const [ah, am] = x[0].split(":").map(Number); const [fh, fm] = x[1].split(":").map(Number);
      const slots: string[] = [];
      for (let t = ah * 60 + am; t <= fh * 60 + fm - 30; t += 30) {
        const s = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
        if (i === 0 && s <= horaAgora) continue;
        slots.push(s);
      }
      if (!slots.length) continue;
      const semana = fmt(d, { weekday: "long" });
      const ddmm = fmt(d, { day: "2-digit", month: "2-digit" });
      out.push({ chave: ddmm, curto: i === 0 ? "Hoje" : i === 1 ? "Amanhã" : semana.slice(0, 3), num: fmt(d, { day: "2-digit" }), texto: `${semana[0].toUpperCase()}${semana.slice(1)}, ${ddmm}${i === 0 ? " (hoje)" : ""}`, slots });
    }
    return out;
  }, [h]);
}

function SeletorHorario({ dia, horario, onDia, onHorario }: { dia?: string | null; horario?: string | null; onDia: (v: string) => void; onHorario: (v: string) => void }) {
  const { bundle } = useSite();
  const dias = useAgenda((bundle.site.horarios ?? {}) as Horarios);
  const atual = dias.find((d) => d.texto === dia);
  if (!dias.length) return <p className="mt-3 rounded-xl bg-s-surface p-3 text-sm">Sem horários nos próximos dias. Combine pelo WhatsApp.</p>;
  return (
    <div>
      <p className="mt-4 text-sm font-semibold">Dia*</p>
      <div className="rolagem-x -mx-5 mt-2 flex gap-2 px-5 pb-1" role="group" aria-label="Escolha o dia">
        {dias.map((d) => (
          <button key={d.chave} type="button" aria-pressed={d.texto === dia} aria-label={d.texto} onClick={() => { onDia(d.texto); onHorario(""); }}
            className="chip flex h-[68px] w-16 shrink-0 flex-col items-center justify-center gap-0.5">
            <span className="text-xs font-semibold capitalize opacity-80">{d.curto}</span><span className="text-xl">{d.num}</span>
          </button>
        ))}
      </div>
      {atual && (
        <>
          <p className="mt-4 text-sm font-semibold">Horário*</p>
          <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Escolha o horário">
            {atual.slots.map((t) => <button key={t} type="button" aria-pressed={horario === t} onClick={() => onHorario(t)} className="chip text-sm">{t}</button>)}
          </div>
        </>
      )}
    </div>
  );
}

export function Resumo({ recolhivel = true }: { recolhivel?: boolean }) {
  const { calc, setQtd, limpar, bundle } = useSite();
  const [aberto, setAberto] = useState(!recolhivel);
  const nicho = bundle.site.nicho ?? "";
  const ag = bundle.site.tipo === "agendamento";
  const consulta = calc.grupos.some((g) => g.itens.some((it) => !Number(it.produto.preco)));
  const totalTxt = ag && consulta ? (calc.total > 0 ? `${brl(calc.total)} + a combinar` : "A combinar") : `${calc.aPartir ? "a partir de " : ""}${brl(calc.total)}`;
  const servicos = ag && calc.itens === 0 ? bundle.produtos.filter((p) => p.ativo !== false) : [];
  if (bundle.site.slug === "rosa-de-saron" && !ag) return (
    <div className="rosa-carrinho">
      <ul className="divide-y divide-s-line">
        {calc.grupos.flatMap((g) => g.itens).map((it) => (
          <li key={it.produto.id} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 py-4">
            <div className="relative aspect-square self-start overflow-hidden rounded-md border border-s-line bg-s-card">
              {it.produto.foto_url ? <><img src={img(it.produto.foto_url)} alt={it.produto.nome} className="h-full w-full object-contain p-1" />{bundle.site.aviso_sem_foto && <span className="rosa-aviso-foto">Imagem meramente ilustrativa</span>}</> : <span className="flex h-full items-center justify-center text-center text-[10px] text-s-soft">Sem foto</span>}
            </div>
            <div className="min-w-0">
              <div className="flex items-start gap-2">
                <p className="min-w-0 flex-1 break-words text-sm font-semibold leading-snug">{it.produto.nome}</p>
                <Button type="button" variant="ghost" size="icon" className="shrink-0 text-s-soft hover:bg-s-surface hover:text-c1" aria-label={`Remover ${it.produto.nome}`} title={`Remover ${it.produto.nome}`} onClick={() => setQtd(it.produto.id, 0)}><Trash2 size={16} /></Button>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <Quantidade nome={it.produto.nome} valor={it.qtd} onChange={(v) => setQtd(it.produto.id, v)} passo={passoInicial(it.produto)} max={maxQtd(it.produto)} sufixo={formaVenda(it.produto) === "fracionado" ? "g" : formaVenda(it.produto) === "quilo" ? "kg" : undefined} />
                <span className="ml-auto whitespace-nowrap text-sm font-bold">{brl(it.subtotal)}</span>
              </div>
              {formaVenda(it.produto) !== "unidade" && <p className="mt-1 text-xs text-s-soft">{textoQtd(it.produto, it.qtd)} · {textoPrecoBase(it.produto)}{aproximado(it.produto) ? " · Peso aproximado" : ""}</p>}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between gap-3 border-t border-s-line pt-4 text-lg font-extrabold"><span>Total</span><span>{totalTxt}</span></p>
    </div>
  );
  return (
    <div className="scard p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-title text-xl font-bold">{ag ? "Serviços escolhidos" : "Seu pedido"}</p>
        {calc.itens > 0 && <button type="button" className="inline-flex items-center gap-1 text-sm font-semibold text-s-soft hover:text-c1" onClick={limpar}><Trash2 size={14} />Limpar</button>}
      </div>
      {servicos.length > 0 ? (
        <div className="mt-3">
          <p className="text-sm text-s-soft">Marque os serviços que você quer:</p>
          <ul className="mt-3 max-h-[50vh] space-y-2 overflow-auto pr-1">
            {servicos.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-xl border border-s-line p-3">
                <span className="min-w-0 flex-1"><span className="block font-semibold">{p.nome}</span><span className="text-sm text-s-soft">{p.preco_texto || (Number(p.preco) ? `${p.a_partir_de ? "a partir de " : ""}${brl(precoEfetivo(p))}` : "Sob consulta")}</span></span>
                <button type="button" className="sbtn sbtn-sm" onClick={() => setQtd(p.id, 1)}>Escolher</button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
      <p className="mt-1 text-sm text-s-soft" aria-live="polite">{calc.itens} {calc.itens === 1 ? "item" : "itens"} · {totalTxt}</p>
      )}
      {recolhivel && calc.itens > 0 && (
        <button type="button" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-c1 md:hidden" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          {aberto ? <>Ocultar meu pedido <ChevronUp size={16} /></> : <>Ver meu pedido <ChevronDown size={16} /></>}
        </button>
      )}
      <div className={`${aberto ? "block" : "hidden"} ${recolhivel ? "md:block" : ""}`}>
        {calc.grupos.map((g) => (
          <div key={g.categoria} className="mt-4">
            <p className="text-sm font-bold">{emojiCategoria(nicho, g.categoria)} {g.categoria}</p>
            <ul className="mt-2 space-y-2">
              {g.itens.map((it) => (
                <li key={it.produto.id} className="flex items-center gap-2 text-sm">
                  <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{it.produto.nome}</span><span className="text-s-soft">{it.produto.forma_venda && formaVenda(it.produto) !== "unidade" ? `${textoQtd(it.produto, it.qtd)} · ${textoPrecoBase(it.produto)} = ${aproximado(it.produto) ? "≈ " : ""}${brl(it.subtotal)}` : Number(it.produto.preco) ? `${brl(precoEfetivo(it.produto))} cada` : "Sob consulta"}</span></span>
                  <Quantidade nome={it.produto.nome} valor={it.qtd} onChange={(v) => setQtd(it.produto.id, v)} passo={passoInicial(it.produto)} max={maxQtd(it.produto)} sufixo={formaVenda(it.produto) === "fracionado" ? "g" : formaVenda(it.produto) === "quilo" ? "kg" : undefined} />
                </li>
              ))}
            </ul>
            <p className="mt-2 text-right text-sm text-s-soft">Subtotal {g.categoria.toLowerCase()}: <strong className="text-s-text">{brl(g.subtotal)}</strong></p>
          </div>
        ))}
        {calc.itens > 0 && <p className="mt-4 flex justify-between border-t border-s-line pt-3 text-lg font-extrabold"><span>Total</span><span>{totalTxt}</span></p>}
      </div>
    </div>
  );
}

const PAGAMENTOS = ["Pix", "Dinheiro", "Cartão de crédito", "Cartão de débito"];

function schema(ag: boolean) {
  return z.object({
    nome: z.string(), telefone: z.string(),
    modo: z.string().nullish(), endereco: z.string().nullish(), numero: z.string().nullish(),
    complemento: z.string().nullish(), bairro: z.string().nullish(),
    pagamento: z.string().nullish(), troco: z.string().nullish(),
    dia: z.string().nullish(), horario: z.string().nullish(), observacao: z.string().nullish(),
  }).superRefine((d, ctx) => {
    const e = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (d.nome.trim().split(/\s+/).length < 2 || d.nome.trim().length < 5) e("nome", "Informe seu nome completo.");
    if (d.telefone.replace(/\D/g, "").length < 10) e("telefone", "Informe um telefone/WhatsApp válido com DDD.");
    if (ag) {
      if (!d.dia) e("dia", "Escolha o dia preferido.");
      if (!d.horario) e("horario", "Escolha o horário preferido.");
      return;
    }
    if (!d.modo) e("modo", "Escolha entre entrega ou retirada no local.");
    if (d.modo === "entrega") {
      if (!d.endereco?.trim()) e("endereco", "Informe seu endereço para realizar a entrega.");
      if (!d.numero?.trim()) e("numero", "Informe o número do endereço de entrega.");
      if (!d.bairro?.trim()) e("bairro", "Informe o bairro da entrega.");
    }
    if (!d.pagamento) e("pagamento", "Escolha a forma de pagamento.");
  });
}
type Dados = z.infer<ReturnType<typeof schema>>;

function Erro({ msg }: { msg?: string }) {
  return msg ? <p role="alert" className="mt-1 text-sm font-semibold text-c1">{msg}</p> : null;
}

export function FormPedido({ onEnviado, passos = false }: { onEnviado: (p: PedidoFeito) => void; passos?: boolean }) {
  const { bundle, calc, limpar, alvo, demo, preview, verProdutos } = useSite();
  const s = bundle.site;
  const ag = s.tipo === "agendamento";
  const [erroItens, setErroItens] = useState(false);
  const [servico, setServico] = useState("");
  const semLista = ag && !bundle.produtos.some((p) => p.ativo !== false);
  const temItens = calc.itens > 0 || (semLista && servico.trim().length > 1);
  const opcoesModo = [s.entrega && "entrega", s.retirada && "retirada"].filter(Boolean) as string[];
  const pags = ((s.formas_pagamento as string[] | null) ?? PAGAMENTOS).filter(Boolean);
  const [etapa, setEtapa] = useState(1);
  const [foto, setFoto] = useState<string | null>(null);
  const [semRede, setSemRede] = useState(false);
  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm<Dados>({
    resolver: zodResolver(schema(ag)),
    defaultValues: { nome: "", telefone: "", modo: opcoesModo.length === 1 ? opcoesModo[0] : "" },
  });
  const modo = watch("modo");
  const pagamento = watch("pagamento");
  useEffect(() => {
    if (s.slug !== "rosa-de-saron" || demo || preview) return;
    try {
      const cliente = lerClienteLocal(window.localStorage);
      if (cliente) { setValue("nome", cliente.nome); setValue("telefone", cliente.telefone); }
    } catch { /* Storage is optional. */ }
  }, [s.slug, demo, preview, setValue]);

  const enviar = (d: Dados) => {
    if (!temItens) { setErroItens(true); return; }
    if (typeof navigator !== "undefined" && !navigator.onLine) { setSemRede(true); return; }
    setSemRede(false);
    const codigo = demo ? novoCodigoDemo() : gerarCodigo(s);
    const msgBase = montarMensagem(s, codigo, calc, { ...(d as Parameters<typeof montarMensagem>[3]), servico: semLista ? servico : undefined, encomendaPara: !ag && alvo.encomenda ? (alvo.dataTxt || "próximo dia de abertura") : undefined });
    const msg = demo ? mensagemDemo(msgBase) : msgBase;
    const msgFinal = foto ? msg.replace(/(\n✅ \*AGENDAMENTO ENVIADO)/, `\n${linhasFoto(foto).join("\n")}$1`) : msg;
    // Demo: the test order goes only to the number the visitor typed, never to the site owner.
    window.open(waLink(demo ? destinoDemo(d.telefone) : s.whatsapp ?? "", msgFinal), "_blank", "noopener");
    const consulta = calc.grupos.some((g) => g.itens.some((it) => !Number(it.produto.preco)));
    const total = ag && consulta ? (calc.total > 0 ? `${brl(calc.total)} + a combinar` : "A combinar") : `${calc.aPartir ? "a partir de " : ""}${brl(calc.total)}`;
    const extra = ag
      ? [d.dia && `Dia: ${d.dia}`, d.horario && `Horário: ${d.horario}`].filter(Boolean) as string[]
      : [d.modo === "entrega" ? `Entrega: ${d.endereco}, ${d.numero}${d.complemento ? ` - ${d.complemento}` : ""} · ${d.bairro}` : "Retirada no local", d.pagamento && `Pagamento: ${d.pagamento}`].filter(Boolean) as string[];
    const pedido: PedidoFeito = { codigo: String(codigo), mensagem: msg, demo, ag, total, extra, cliente: d.nome.trim(), telefone: d.telefone, quando: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }), itens: !calc.itens && semLista ? [{ nome: servico.trim(), qtd: 1, preco: 0, categoria: "Serviços", subcategoria: null, subtotal: 0 }] : calc.grupos.flatMap((g) => g.itens.map((it) => ({ nome: it.produto.nome, qtd: it.qtd, preco: precoEfetivo(it.produto) || 0, categoria: it.produto.categoria, subcategoria: it.produto.subcategoria, subtotal: it.subtotal, qtdTxt: it.produto.forma_venda && formaVenda(it.produto) !== "unidade" ? `${textoQtd(it.produto, it.qtd)} · ${textoPrecoBase(it.produto)}` : undefined }))) };
    if (!demo && !preview) void supabase.from("pedidos").insert({ site_id: s.id, codigo: pedido.codigo, tipo: ag ? "agendamento" : "pedido", cliente_nome: pedido.cliente ?? "", cliente_telefone: pedido.telefone ?? "", itens: pedido.itens, total: pedido.total, extra: pedido.extra, mensagem: msgFinal, foto_url: foto }).then(({ error }) => { if (error) console.warn("pedido não salvo no painel", error.message); });
    if (demo) salvarPedidoDemo({ ...pedido, site: s.nome, criadoEm: pedido.quando ?? "" });
    if (s.slug === "rosa-de-saron" && !demo && !preview) {
      try { salvarClienteLocal(window.localStorage, d.nome, d.telefone); } catch { /* Storage is optional. */ }
    }
    limpar();
    onEnviado(pedido);
  };

  const campo = "mt-4 block text-sm font-semibold";
  const alertas = (
    <>
      {erroItens && !temItens && <p role="alert" className="rounded-xl bg-s-surface p-3 text-sm font-semibold text-c1">{semLista ? "Escreva qual serviço você quer para continuar." : ag ? "Escolha pelo menos um serviço para continuar." : "Por favor, selecione pelo menos um item para continuar."}</p>}
      {!ag && <p role="status" className="flex items-center gap-2 rounded-xl bg-s-surface p-3 text-sm font-semibold"><CalendarClock size={16} className="text-c1" aria-hidden="true" />{textoAlvo(alvo)}</p>}
      {semRede && <p role="alert" className="flex items-center gap-2 rounded-xl bg-s-surface p-3 text-sm font-semibold text-c1"><WifiOff size={16} />Você está sem internet. Conecte-se para enviar pelo WhatsApp.</p>}
    </>
  );
  const dados = (
    <>
      <label className={campo}>Nome completo*<input className="sinput mt-1" autoComplete="name" {...register("nome")} aria-invalid={!!errors.nome} /></label>
      <Erro msg={errors.nome?.message} />
      <label className={campo}>Telefone/WhatsApp com DDD*
        <input className="sinput mt-1" inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" {...register("telefone", { onChange: (e) => setValue("telefone", mascaraTelefone(e.target.value)) })} aria-invalid={!!errors.telefone} />
      </label>
      <Erro msg={errors.telefone?.message} />

      <label className={campo}>Observação<textarea rows={3} className="sinput mt-1" {...register("observacao")} /></label>
    </>
  );
  const opcoes = (
    <>
      {ag ? (
        <div>
          <SeletorHorario dia={watch("dia")} horario={watch("horario")} onDia={(v) => setValue("dia", v, { shouldValidate: !!errors.dia })} onHorario={(v) => setValue("horario", v, { shouldValidate: !!errors.horario })} />
          <Erro msg={errors.dia?.message} /><Erro msg={errors.horario?.message} />
          {bundle.produtos.some((p) => Number(p.preco) > 0) && <p className="mt-4 rounded-xl bg-s-surface p-3 text-sm">{AVISO_VALOR}</p>}
          <FotoAgendamento siteId={s.id} desligado={demo} foto={foto} onFoto={setFoto} />
        </div>
      ) : (
        <>
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold">Entrega ou retirada*</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {opcoesModo.map((m) => (
                <label key={m} className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border-2 font-semibold ${modo === m ? "border-c1 bg-s-surface" : "border-s-line"}`}>
                  <input type="radio" value={m} className="sr-only" {...register("modo")} />{m === "entrega" ? "Entrega" : "Retirada no local"}
                </label>
              ))}
            </div>
            <Erro msg={errors.modo?.message} />
          </fieldset>
          {modo === "entrega" && (
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2"><label className={campo}>Endereço*<input className="sinput mt-1" autoComplete="street-address" {...register("endereco")} /></label><Erro msg={errors.endereco?.message} /></div>
              <div><label className={campo}>Número*<input className="sinput mt-1" {...register("numero")} /></label><Erro msg={errors.numero?.message} /></div>
              <div className="col-span-3 sm:col-span-1"><label className={campo}>Complemento<input className="sinput mt-1" {...register("complemento")} /></label></div>
              <div className="col-span-3 sm:col-span-2"><label className={campo}>Bairro*<input className="sinput mt-1" {...register("bairro")} /></label><Erro msg={errors.bairro?.message} /></div>
            </div>
          )}
          {modo === "retirada" && <p className="mt-3 rounded-xl bg-s-surface p-3 text-sm">Seu pedido será retirado no estabelecimento. Combinamos o horário pelo WhatsApp.</p>}
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold">Pagamento*</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {pags.map((p) => (
                <label key={p} className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border-2 text-center text-sm font-semibold ${pagamento === p ? "border-c1 bg-s-surface" : "border-s-line"}`}>
                  <input type="radio" value={p} className="sr-only" {...register("pagamento")} />{p}
                </label>
              ))}
            </div>
            <Erro msg={errors.pagamento?.message} />
          </fieldset>
          {pagamento?.startsWith("Dinheiro") && <label className={campo}>Troco para<input className="sinput mt-1" placeholder="R$ 100,00" {...register("troco")} /></label>}
        </>
      )}
    </>
  );
  const rotuloEnviar = ag ? "Enviar agendamento pelo WhatsApp" : "Enviar pedido pelo WhatsApp";
  if (!passos) {
    return (
      <form noValidate onSubmit={handleSubmit(enviar, () => setErroItens(!temItens))} className="space-y-1">
        {alertas}{dados}{opcoes}
        <button type="submit" className="sbtn sbtn-wa mt-6 w-full"><WhatsIcon />{rotuloEnviar}</button>
      </form>
    );
  }
  const nomes = ag ? ["Serviços", "Dia e horário", "Seus dados"] : ["Itens", "Entrega e pagamento", "Seus dados"];
  const avancar = async () => {
    if (etapa === 1) { if (!temItens) { setErroItens(true); return; } setErroItens(false); setEtapa(2); return; }
    if (etapa === 2) {
      const ok = await trigger(ag ? ["dia", "horario"] : ["modo", "endereco", "numero", "bairro", "pagamento"]);
      if (ok) setEtapa(3);
    }
  };
  return (
    <form noValidate onSubmit={(e) => { if (etapa < 3) { e.preventDefault(); void avancar(); return; } void handleSubmit(enviar)(e); }} className="flex min-h-full flex-col">
      <div className="px-5 pt-1">
        <div className="flex gap-1.5" aria-hidden="true">{nomes.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${i < etapa ? "bg-c1" : "bg-s-line"}`} />)}</div>
        <p className="mt-2 text-sm font-semibold text-s-soft" aria-live="polite">Etapa {etapa} de 3 · {nomes[etapa - 1]}</p>
      </div>
      <div className="flex-1 space-y-1 px-5 pb-6 pt-2">
        {alertas}
        {etapa === 1 && semLista && calc.itens === 0 && <div className="scard p-5"><label className="block font-title text-xl font-bold" htmlFor="servico-livre">Qual serviço você quer?</label><p className="mt-1 text-sm text-s-soft">Escreva em poucas palavras. O valor é combinado pelo WhatsApp.</p><input id="servico-livre" className="sinput mt-3" value={servico} onChange={(e) => setServico(e.target.value)} placeholder="Ex.: avaliação, orçamento" /></div>}
        {etapa === 1 && ag && !semLista && calc.itens === 0 && <Resumo recolhivel={false} />}
        {etapa === 1 && !ag && calc.itens === 0 && <div className="rounded-2xl border border-s-line p-5 text-center"><p className="font-semibold">Seu pedido está vazio — escolha um produto.</p><button type="button" className="sbtn mt-4" onClick={verProdutos}>Ver produtos</button></div>}
        {etapa === 1 && calc.itens > 0 && <Resumo recolhivel={false} />}
        {etapa === 2 && opcoes}
        {etapa === 3 && dados}
      </div>
      <div className="safe-b sticky bottom-0 z-10 flex gap-2 border-t border-s-line bg-s-bg px-5 py-3">
        {etapa > 1 && <button type="button" className="icon-btn h-[52px] w-[52px] shrink-0" aria-label="Voltar etapa" onClick={() => setEtapa(etapa - 1)}><ArrowLeft size={18} /></button>}
        {etapa < 3
          ? (!ag && calc.itens === 0 && etapa === 1 ? null : <button type="submit" className="sbtn flex-1">Continuar</button>)
          : <button type="submit" className="sbtn sbtn-wa min-w-0 flex-1 px-3"><WhatsIcon /><span className="truncate">Enviar pelo WhatsApp</span></button>}
      </div>
    </form>
  );
}

export type PedidoFeito = { codigo: string; mensagem?: string; ag: boolean; itens: { nome: string; qtd: number; preco: number; categoria?: string; subcategoria?: string | null; qtdTxt?: string; subtotal?: number }[]; total: string; extra: string[]; cliente?: string; telefone?: string; quando?: string; demo?: boolean };

export function Confirmacao({ pedido, onNovo, onClose }: { pedido: PedidoFeito | null; onNovo: () => void; onClose?: () => void }) {
  const { bundle } = useSite();
  return (
    <div role="status" className="p-6 md:p-8">
      <div className="text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--wa)]" />
        <p className="mt-3 font-title text-3xl font-bold">{pedido?.ag ? "Agendamento feito" : "Pedido feito"}</p>
        {pedido?.demo
          ? <p className="mt-2 text-s-soft">A compra de teste foi aberta no seu WhatsApp, para o seu próprio número. Se o WhatsApp não deixar enviar, copie a mensagem abaixo e cole no seu WhatsApp.</p>
          : <p className="mt-2 text-s-soft">Sua mensagem foi aberta no WhatsApp. Agora é só confirmar o envio por lá.</p>}
        {pedido?.demo && <p className="mt-3 rounded-xl bg-c1 p-2 text-sm font-extrabold text-on-c1">DEMONSTRAÇÃO — NÃO É COMPRA REAL</p>}
        {bundle.textos.agradecimento && <p className="mt-2 font-semibold">{bundle.textos.agradecimento}</p>}
      </div>
      {pedido && (
        <div className="mt-6 rounded-xl border border-s-line p-4">
          <p className="flex justify-between text-sm font-semibold text-s-soft"><span>{pedido.ag ? "Seu agendamento" : "Seu pedido"}</span><span>#{pedido.codigo}</span></p>
          <ul className="mt-3 space-y-2 text-sm">
            {pedido.itens.map((it, i) => (
              <li key={i} className="flex justify-between gap-3"><span><strong>{it.qtdTxt ?? `${it.qtd}x`}</strong> {it.nome}</span><span className="shrink-0 font-semibold">{it.preco ? brl(it.subtotal ?? it.preco * it.qtd) : "Sob consulta"}</span></li>
            ))}
          </ul>
          {pedido.extra.length > 0 && <ul className="mt-3 space-y-1 border-t border-s-line pt-3 text-sm text-s-soft">{pedido.extra.map((x) => <li key={x}>{x}</li>)}</ul>}
          <p className="mt-3 flex justify-between border-t border-s-line pt-3 text-lg font-extrabold"><span>Total</span><span>{pedido.total}</span></p>
        </div>
      )}
      <div className="mt-6 flex flex-col gap-2">
        {pedido?.demo && pedido.mensagem && (
          <>
            <pre aria-label="Mensagem da compra de teste" className="max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-s-surface p-3 text-left font-sans text-xs">{pedido.mensagem}</pre>
            <a className="sbtn sbtn-wa w-full" href={waLink(destinoDemo(pedido.telefone ?? ""), pedido.mensagem)} target="_blank" rel="noopener noreferrer"><WhatsIcon />Enviar para meu WhatsApp</a>
            <button type="button" className="sbtn sbtn-outline w-full" onClick={async () => { try { await navigator.clipboard.writeText(pedido.mensagem ?? ""); toast.success("Mensagem copiada"); } catch { toast.error("Não foi possível copiar"); } }}><Copy size={16} />Copiar mensagem</button>
            <button type="button" className="sbtn sbtn-outline w-full" onClick={() => void baixarPdfDemo(bundle.site.nome, pedido)}><FileDown size={16} />Baixar PDF</button>
            <Link to="/demonstracao/pedidos" className="sbtn sbtn-outline w-full"><Inbox size={16} />Ver o pedido no Pedidos do dono</Link>
          </>
        )}
        <button type="button" className="sbtn w-full" onClick={onNovo}>{pedido?.ag ? "Novo agendamento" : "Novo pedido"}</button>
        {onClose && <button type="button" className="sbtn sbtn-sm w-full opacity-80" onClick={onClose}>Fechar</button>}
      </div>
    </div>
  );
}

export function Checkout() {
  const { checkoutAberto, abrirCheckout, bundle } = useSite();
  const [pedido, setPedido] = useState<PedidoFeito | null>(null);
  const fechar = () => { abrirCheckout(false); setPedido(null); };
  useEffect(() => {
    if (!checkoutAberto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkoutAberto]);
  if (!checkoutAberto) return null;
  const ag = bundle.site.tipo === "agendamento";
  return <Folha ag={ag} pedido={pedido} fechar={fechar} onNovo={() => setPedido(null)} onEnviado={setPedido} />;
}

function Folha({ ag, pedido, fechar, onNovo, onEnviado }: { ag: boolean; pedido: PedidoFeito | null; fechar: () => void; onNovo: () => void; onEnviado: (p: PedidoFeito) => void }) {
  const { bundle } = useSite();
  const lateral = bundle.site.slug === "rosa-de-saron" && !ag;
  const ref = useRef<HTMLDivElement>(null);
  const inicio = useRef<number | null>(null);
  const [dy, setDy] = useState(0);
  const down = (e: React.PointerEvent) => { inicio.current = e.clientY; (e.target as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent) => { if (inicio.current !== null) setDy(Math.max(0, e.clientY - inicio.current)); };
  const up = () => { if (inicio.current === null) return; inicio.current = null; if (dy > 110) fechar(); setDy(0); };
  return (
    <div className={lateral ? "rosa-carrinho-fundo fixed inset-0 z-[80] flex justify-end animate-in fade-in duration-200" : "fixed inset-0 z-[80] flex items-end justify-center bg-black/55 animate-in fade-in duration-200 md:items-center md:p-6"} onClick={fechar}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="checkout-t" onClick={(e) => e.stopPropagation()}
        style={{ transform: dy ? `translateY(${dy}px)` : undefined, transition: dy ? "none" : undefined }}
        className={lateral ? "rosa-carrinho-painel flex h-dvh w-full max-w-[440px] flex-col overflow-hidden bg-s-bg animate-in slide-in-from-right duration-200" : "flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-[calc(var(--r)*1.3)] bg-s-bg shadow-2xl animate-in slide-in-from-bottom duration-250 md:h-auto md:max-h-[90vh] md:max-w-xl md:rounded-[calc(var(--r)*1.3)] md:zoom-in-95 md:slide-in-from-bottom-0"}>
        <div className={lateral ? "border-b border-s-line pb-4 pt-3" : "touch-none cursor-grab pb-1 pt-2"} onPointerDown={lateral ? undefined : down} onPointerMove={lateral ? undefined : move} onPointerUp={lateral ? undefined : up} onPointerCancel={lateral ? undefined : up}>
          {!lateral && <div className="alca mx-auto" aria-hidden="true" />}
          <div className="flex items-center justify-between px-5 pt-2">
            <h2 id="checkout-t" className={`font-title ${lateral ? "text-xl" : "text-2xl"} font-bold`}>{lateral ? "Carrinho de compras" : ag ? "Agendamento" : "Finalizar pedido"}</h2>
            <Button type="button" variant="ghost" size="icon" className="icon-btn shrink-0 hover:bg-s-surface hover:text-s-text" aria-label="Fechar" onClick={fechar} onPointerDown={(e) => e.stopPropagation()}><X size={18} /></Button>
          </div>
          {!ag && <div className="px-5 pt-3 md:hidden">
            <Button type="button" variant="outline" className="sbtn sbtn-outline w-full" onClick={fechar} onPointerDown={(e) => e.stopPropagation()}><ArrowLeft size={18} aria-hidden="true" />Continuar comprando</Button>
          </div>}
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {pedido ? <Confirmacao pedido={pedido} onNovo={onNovo} onClose={fechar} /> : <FormPedido passos onEnviado={onEnviado} />}
        </div>
      </div>
    </div>
  );
}

/** PDF of the test purchase, with the DEMONSTRAÇÃO mark on top. */
async function baixarPdfDemo(nomeSite: string, p: PedidoFeito) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: [80, 297] });
  const limpo = (t: string) => t.replace(/[^\p{L}\p{N}\p{P}\p{Zs}$+=<>|~^`\n]/gu, "").replace(/\*/g, "");
  doc.setFont("helvetica", "bold"); doc.setFontSize(11);
  doc.text("DEMONSTRAÇÃO — NÃO É COMPRA REAL", 40, 8, { align: "center" });
  doc.setFontSize(9); doc.text(limpo(nomeSite), 40, 13, { align: "center" });
  doc.setFont("helvetica", "normal"); doc.setFontSize(8);
  const linhas = doc.splitTextToSize(limpo(p.mensagem ?? ""), 72) as string[];
  let y = 19;
  for (const l of linhas) { if (y > 290) { doc.addPage([80, 297]); y = 8; } doc.text(l, 4, y); y += 3.6; }
  doc.save(`${p.codigo}.pdf`);
}
