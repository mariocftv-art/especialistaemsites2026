import { CalendarClock } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ChevronDown, ChevronUp, Trash2, X } from "lucide-react";
import { useSite } from "./SiteContext";
import { Quantidade, WhatsIcon } from "./ui";
import { brl, waLink } from "@/lib/site/tipos";
import { gerarCodigo, mascaraTelefone, montarMensagem } from "@/lib/site/pedido";
import { emojiCategoria } from "@/lib/site/modelos";

export function Resumo({ recolhivel = true }: { recolhivel?: boolean }) {
  const { calc, setQtd, limpar, bundle } = useSite();
  const [aberto, setAberto] = useState(!recolhivel);
  const nicho = bundle.site.nicho ?? "";
  const ag = bundle.site.tipo === "agendamento";
  const consulta = calc.grupos.some((g) => g.itens.some((it) => !Number(it.produto.preco)));
  const totalTxt = ag && consulta ? (calc.total > 0 ? `${brl(calc.total)} + a combinar` : "A combinar") : `${calc.aPartir ? "a partir de " : ""}${brl(calc.total)}`;
  const servicos = ag && calc.itens === 0 ? bundle.produtos.filter((p) => p.ativo !== false) : [];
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
                <span className="min-w-0 flex-1"><span className="block font-semibold">{p.nome}</span><span className="text-sm text-s-soft">{p.preco_texto || (Number(p.preco) ? brl(Number(p.preco)) : "Sob consulta")}</span></span>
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
                  <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{it.produto.nome}</span><span className="text-s-soft">{Number(it.produto.preco) ? `${brl(Number(it.produto.preco))} cada` : "Sob consulta"}</span></span>
                  <Quantidade nome={it.produto.nome} valor={it.qtd} onChange={(v) => setQtd(it.produto.id, v)} />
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

export function FormPedido({ onEnviado }: { onEnviado: () => void }) {
  const { bundle, calc, limpar, alvo } = useSite();
  const s = bundle.site;
  const ag = s.tipo === "agendamento";
  const [erroItens, setErroItens] = useState(false);
  const opcoesModo = [s.entrega && "entrega", s.retirada && "retirada"].filter(Boolean) as string[];
  const pags = ((s.formas_pagamento as string[] | null) ?? PAGAMENTOS).filter(Boolean);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Dados>({
    resolver: zodResolver(schema(ag)),
    defaultValues: { nome: "", telefone: "", modo: opcoesModo.length === 1 ? opcoesModo[0] : "" },
  });
  const modo = watch("modo");
  const pagamento = watch("pagamento");

  const enviar = (d: Dados) => {
    if (calc.itens === 0) { setErroItens(true); return; }
    const codigo = gerarCodigo(s);
    const msg = montarMensagem(s, codigo, calc, { ...(d as Parameters<typeof montarMensagem>[3]), encomendaPara: !ag && alvo.encomenda ? alvo.dataTxt : undefined });
    window.open(waLink(s.whatsapp ?? "", msg), "_blank", "noopener");
    limpar();
    onEnviado();
  };

  const campo = "mt-4 block text-sm font-semibold";
  return (
    <form noValidate onSubmit={handleSubmit(enviar, () => setErroItens(calc.itens === 0))} className="space-y-1">
      {erroItens && calc.itens === 0 && <p role="alert" className="rounded-xl bg-s-surface p-3 text-sm font-semibold text-c1">Por favor, selecione pelo menos um item para continuar.</p>}
      {!ag && alvo.encomenda && <p role="status" className="flex items-center gap-2 rounded-xl bg-s-surface p-3 text-sm font-semibold"><CalendarClock size={16} className="text-c1" aria-hidden="true" />Encomenda para {alvo.dataTxt}</p>}
      <label className={campo}>Nome completo*<input className="sinput mt-1" autoComplete="name" {...register("nome")} aria-invalid={!!errors.nome} /></label>
      <Erro msg={errors.nome?.message} />
      <label className={campo}>Telefone/WhatsApp com DDD*
        <input className="sinput mt-1" inputMode="tel" autoComplete="tel" placeholder="(11) 99999-9999" {...register("telefone", { onChange: (e) => setValue("telefone", mascaraTelefone(e.target.value)) })} aria-invalid={!!errors.telefone} />
      </label>
      <Erro msg={errors.telefone?.message} />

      {ag ? (
        <div className="grid grid-cols-2 gap-3">
          <div><label className={campo}>Dia preferido*<input type="date" className="sinput mt-1" {...register("dia")} /></label><Erro msg={errors.dia?.message} /></div>
          <div><label className={campo}>Horário preferido*<input type="time" className="sinput mt-1" {...register("horario")} /></label><Erro msg={errors.horario?.message} /></div>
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
          {pagamento === "Dinheiro" && <label className={campo}>Troco para<input className="sinput mt-1" placeholder="R$ 100,00" {...register("troco")} /></label>}
        </>
      )}
      <label className={campo}>Observação<textarea rows={3} className="sinput mt-1" {...register("observacao")} /></label>
      <button type="submit" className="sbtn sbtn-wa mt-6 w-full"><WhatsIcon />{ag ? "Enviar agendamento pelo WhatsApp" : "Enviar pedido pelo WhatsApp"}</button>
    </form>
  );
}

export function Confirmacao({ onClose }: { onClose: () => void }) {
  return (
    <div role="status" className="p-8 text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-[var(--wa)]" />
      <p className="mt-4 font-title text-3xl font-bold">Tudo certo</p>
      <p className="mt-2 text-lg font-semibold">Pedido enviado com sucesso!</p>
      <p className="mt-2 text-s-soft">Seu pedido foi preparado e aberto no WhatsApp. Agora é só confirmar o envio da mensagem por lá.</p>
      <button className="sbtn mt-6" onClick={onClose}>Fechar</button>
    </div>
  );
}

export function Checkout() {
  const { checkoutAberto, abrirCheckout, bundle } = useSite();
  const [enviado, setEnviado] = useState(false);
  const fechar = () => { abrirCheckout(false); setEnviado(false); };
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
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 md:items-center md:p-6" onClick={fechar}>
      <div role="dialog" aria-modal="true" aria-labelledby="checkout-t" onClick={(e) => e.stopPropagation()}
        className="safe-b max-h-[92vh] w-full overflow-y-auto rounded-t-[calc(var(--r)*1.3)] bg-s-bg shadow-2xl animate-in slide-in-from-bottom md:max-w-3xl md:rounded-[calc(var(--r)*1.3)] md:zoom-in-95 md:slide-in-from-bottom-0">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-s-line bg-s-bg px-5 py-4">
          <h2 id="checkout-t" className="font-title text-2xl font-bold">{ag ? "Agendamento" : "Finalizar pedido"}</h2>
          <button className="icon-btn" aria-label="Fechar" onClick={fechar} autoFocus><X size={18} /></button>
        </div>
        {enviado ? <Confirmacao onClose={fechar} /> : (
          <div className="grid gap-6 p-5 md:grid-cols-2">
            <Resumo />
            <FormPedido onEnviado={() => setEnviado(true)} />
          </div>
        )}
      </div>
    </div>
  );
}
