/** Páginas internas do site (serviços, orçamento, rastrear pedido, textos legais) e o carrossel de banners.
 * Tudo vem dos dados do próprio site: nenhum texto ou valor de outra empresa. */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, FileText, Search, ShieldCheck, Wrench } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSite } from "./SiteContext";
import { Logo } from "./Topo";
import { Rodape } from "./Secoes";
import { Titulo3D, WhatsIcon } from "./ui";
import { AssinaturaPad } from "./AssinaturaPad";
import { brl, img, waLink } from "@/lib/site/tipos";
import { precoEfetivo } from "@/lib/site/produto";
import { CONDICOES_PADRAO, GARANTIA_PADRAO, dataHoraSP, gerarCodigoOrc, gerarPdf, mensagemOrcamento, nomeArquivoPdf, totalGeral, totalItem, type DadosOrc, type Empresa, type ItemOrc } from "@/lib/site/orcamento";
import type { Produto, Site } from "@/lib/site/tipos";

const CAT_SERVICOS = /instala|servi/i;
export const ehServico = (p: Pick<Produto, "categoria">) => CAT_SERVICOS.test(p.categoria);

export function empresaDo(s: Site): Empresa {
  const w = (s.whatsapp ?? "").replace(/\D/g, "");
  const fone = w.length === 11 ? `(${w.slice(0, 2)}) ${w.slice(2, 7)}-${w.slice(7)}` : w;
  return { nome: s.nome, cnpj: s.cnpj, whatsapp: fone, email: s.email, instagram: s.instagram, logo: s.logo_url ? img(s.logo_url) : null };
}

function BotaoSuporte() {
  const { bundle } = useSite();
  const s = bundle.site;
  if (!s.whatsapp) return null;
  return (
    <a href={waLink(s.whatsapp, `Olá! Preciso de suporte da ${s.nome}.`)} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-whats px-4 py-3 font-semibold text-on-whats shadow-lg">
      <WhatsIcon size={20} /> WhatsApp Suporte
    </a>
  );
}

/** Moldura das páginas internas: topo com o nome da empresa (nunca genérico), rodapé e suporte. */
export function PaginaInterna({ titulo, children }: { titulo: string; children: ReactNode }) {
  const { bundle } = useSite();
  const s = bundle.site;
  return (
    <div className="min-h-screen">
      <header className="glass sticky top-[var(--admin-h,0px)] z-40 border-b border-s-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to="/s/$slug" params={{ slug: s.slug }} className="icon-btn" aria-label="Voltar ao site"><ArrowLeft size={18} /></Link>
          <Logo size={36} /><span className="font-title text-lg font-bold">{s.nome}</span>
        </div>
      </header>
      <main id="conteudo" className="mx-auto max-w-6xl px-4 py-10">
        <Titulo3D texto={titulo} nivel="h1" className="text-3xl md:text-5xl" />
        <div className="mt-8">{children}</div>
      </main>
      <Rodape />
      <BotaoSuporte />
    </div>
  );
}

/* ---------------- Carrossel ---------------- */

/** 5 banners com fotos e textos do próprio site. Só aparece em sites de segurança. */
export function CarrosselBanners() {
  const { bundle } = useSite();
  const s = bundle.site;
  const banners = useMemo(() => {
    const ps = bundle.produtos.filter((p) => p.foto_url && !ehServico(p));
    const de = (re: RegExp) => ps.find((p) => re.test(p.nome) || re.test(p.categoria));
    const lista: { titulo: string; texto: string; foto?: string | null; cat?: string }[] = [
      { titulo: "SUA CASA E SEU PATRIMÔNIO MAIS SEGUROS", texto: "Entrega e instalação combinadas com você — agendamos data e horário pelo WhatsApp.", foto: de(/kit de seguran/i)?.foto_url ?? s.logo_url },
      { titulo: "KIT CFTV COMPLETO INSTALADO", texto: "Câmeras, gravador, HD e fonte com instalação profissional.", foto: de(/kit de seguran|kit/i)?.foto_url, cat: "Ofertas" },
      { titulo: "CÂMERAS COLORIDAS À NOITE", texto: "Imagem nítida de dia e de noite, com acesso pelo celular.", foto: de(/c[aâ]mera dome colorida sigma/i)?.foto_url ?? de(/c[aâ]mera/i)?.foto_url, cat: "Câmeras de Segurança" },
      { titulo: "CERCA ELÉTRICA COM WI-FI", texto: "Controle pelo celular e instalação feita por quem entende.", foto: de(/cerca/i)?.foto_url, cat: "Cercas Elétricas" },
      { titulo: "ALARMES E INTERFONES", texto: "Alarme sem fio, porteiro e interfone para casa, comércio e condomínio.", foto: de(/alarme/i)?.foto_url ?? de(/interfone/i)?.foto_url, cat: "Alarmes" },
    ];
    return lista;
  }, [bundle.produtos, s.logo_url]);
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % banners.length), 6000); return () => clearInterval(t); }, [banners.length]);
  const b = banners[i];
  return (
    <section aria-roledescription="carrossel" aria-label="Destaques" className="mx-auto mt-6 max-w-6xl px-4">
      <div className="relative overflow-hidden rounded-3xl border border-s-line bg-s-card">
        <div className="grid items-center gap-4 p-5 md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <p className="text-2xl font-black leading-tight text-s-ink md:text-4xl">{b.titulo}</p>
            <p className="mt-3 text-s-soft md:text-lg">{b.texto}</p>
            <a href="#produtos" className="sbtn sbtn-primary mt-5 inline-flex">Ver produtos</a>
          </div>
          {b.foto && <img src={img(b.foto)} alt="" className="mx-auto h-48 w-full max-w-sm rounded-2xl bg-white object-contain md:h-64" />}
        </div>
        <button type="button" aria-label="Banner anterior" onClick={() => setI((i + banners.length - 1) % banners.length)} className="icon-btn absolute left-2 top-1/2 -translate-y-1/2"><ChevronLeft size={18} /></button>
        <button type="button" aria-label="Próximo banner" onClick={() => setI((i + 1) % banners.length)} className="icon-btn absolute right-2 top-1/2 -translate-y-1/2"><ChevronRight size={18} /></button>
        <div className="flex justify-center gap-2 pb-4">
          {banners.map((_, k) => <button key={k} type="button" aria-label={`Banner ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`h-2.5 rounded-full transition-all ${k === i ? "w-6 bg-c1" : "w-2.5 bg-s-line"}`} />)}
        </div>
      </div>
    </section>
  );
}

/** "Já tem o equipamento? A gente instala." + "Não sabe quantas câmeras precisa?" */
export function ChamadasSeguranca() {
  const { bundle } = useSite();
  const s = bundle.site;
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2">
      <div className="scard p-6">
        <Wrench className="text-c1" aria-hidden="true" />
        <h2 className="mt-3 text-2xl font-bold">Já tem o equipamento? A gente instala.</h2>
        <p className="mt-2 text-s-soft">3 meses de garantia da instalação para equipamentos de terceiros.</p>
        <Link to="/s/$slug/servicos" params={{ slug: s.slug }} className="sbtn sbtn-outline mt-4 inline-flex">Ver serviços</Link>
      </div>
      <div className="scard p-6">
        <ShieldCheck className="text-c1" aria-hidden="true" />
        <h2 className="mt-3 text-2xl font-bold">Não sabe quantas câmeras precisa?</h2>
        <p className="mt-2 text-s-soft">Agende uma visita técnica. Data e horário combinados com você pelo WhatsApp.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a className="sbtn sbtn-primary" target="_blank" rel="noopener noreferrer" href={waLink(s.whatsapp ?? "", `Olá! Quero agendar uma visita técnica da ${s.nome}.`)}>Agendar visita técnica</a>
          <Link to="/s/$slug/orcamento" params={{ slug: s.slug }} className="sbtn sbtn-outline">Solicitar orçamento</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Serviços ---------------- */

export function PaginaServicos() {
  const { bundle } = useSite();
  const servicos = bundle.produtos.filter(ehServico);
  const galeria = bundle.fotos.filter((f) => f.tipo === "galeria").slice(0, 6);
  return (
    <PaginaInterna titulo="Nossos Serviços de Instalação">
      <h2 className="text-2xl font-bold">O que oferecemos</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {servicos.map((p) => (
          <article key={p.id} className="scard p-5">
            <Wrench className="text-c1" aria-hidden="true" />
            <h3 className="mt-2 text-lg font-bold">{p.nome}</h3>
            <p className="mt-1 whitespace-pre-line text-sm text-s-soft">{(p.descricao ?? "").split("\n\nGarantia:")[0]}</p>
            <p className="s-preco mt-3 text-lg font-bold">{Number(p.preco) > 0 ? `${p.a_partir_de ? "a partir de " : ""}${brl(precoEfetivo(p))}${p.unidade ? ` ${p.unidade}` : ""}` : "Solicitar orçamento"}</p>
          </article>
        ))}
      </div>
      <div className="scard mt-6 p-5 text-sm">
        <p className="font-bold">Garantia</p>
        <p className="mt-1 text-s-soft">{bundle.site.orcamento_garantia || GARANTIA_PADRAO}</p>
      </div>
      <h2 className="mt-12 text-2xl font-bold">Trabalhos Realizados</h2>
      {galeria.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
          {galeria.map((f) => <figure key={f.id} className="overflow-hidden rounded-2xl border border-s-line"><img src={img(f.url)} alt={f.legenda ?? "Trabalho realizado"} className="aspect-[4/3] w-full object-cover" loading="lazy" />{f.legenda && <figcaption className="p-2 text-sm">{f.legenda}</figcaption>}</figure>)}
        </div>
      ) : <p className="mt-3 text-s-soft">As fotos dos trabalhos realizados entram aqui assim que forem enviadas.</p>}
      <h2 id="orcamento" className="mt-12 text-2xl font-bold">Solicite um Orçamento</h2>
      <div className="mt-4"><FormOrcamento /></div>
    </PaginaInterna>
  );
}

/* ---------------- Orçamento ---------------- */

export function FormOrcamento() {
  const { bundle, preview, demo } = useSite();
  const s = bundle.site;
  const produtos = bundle.produtos.filter((p) => !ehServico(p));
  const servicos = bundle.produtos.filter(ehServico);
  const [f, setF] = useState({ nome: "", telefone: "", email: "", servico: "", mensagem: "" });
  const [qtd, setQtd] = useState<Record<string, number>>({});
  const [busca, setBusca] = useState("");
  const [assinatura, setAssinatura] = useState<string | null>(null);
  const [nomeAss, setNomeAss] = useState("");
  const [salvo, setSalvo] = useState<{ id: string; dados: DadosOrc } | null>(null);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const itens: ItemOrc[] = bundle.produtos.filter((p) => (qtd[p.id] ?? 0) > 0).map((p) => ({
    nome: p.nome, qtd: qtd[p.id], unit: precoEfetivo(p) || 0, desconto: 0, tipo: ehServico(p) ? "servico" : "produto", unidade: p.unidade,
  }));
  const total = totalGeral(itens);
  const mudaQtd = (id: string, v: number) => setQtd((q) => ({ ...q, [id]: Math.max(0, Math.min(9999, Math.round(v) || 0)) }));
  const lista = produtos.filter((p) => !busca || p.nome.toLowerCase().includes(busca.toLowerCase())).slice(0, 60);

  const dados = (): DadosOrc => ({
    codigo: salvo?.dados.codigo ?? gerarCodigoOrc(), criado_em: new Date().toISOString(),
    cliente_nome: f.nome.trim(), cliente_telefone: f.telefone.trim(), cliente_email: f.email.trim(), servico: f.servico, mensagem: f.mensagem.trim(),
    itens, condicoes: s.orcamento_condicoes || CONDICOES_PADRAO, garantia: s.orcamento_garantia || GARANTIA_PADRAO, validade_dias: s.orcamento_validade || 7,
    assinatura: assinatura && nomeAss.trim().length >= 3 ? assinatura : null, assinado_nome: assinatura && nomeAss.trim().length >= 3 ? nomeAss.trim() : null,
    assinado_em: assinatura && nomeAss.trim().length >= 3 ? new Date().toISOString() : null, versao: 1,
  });

  const valido = f.nome.trim().length >= 2 && f.telefone.replace(/\D/g, "").length >= 10 && f.servico;

  async function salvarEGerar() {
    setErro("");
    if (!valido) { setErro("Preencha nome, telefone/WhatsApp e o serviço desejado."); return; }
    if (assinatura && nomeAss.trim().length < 3) { setErro("Escreva seu nome completo embaixo da assinatura."); return; }
    setEnviando(true);
    const d = dados();
    let id = crypto.randomUUID();
    if (!demo && !preview) {
      const { error } = await supabase.from("orcamentos").insert({ id, site_id: s.id, codigo: d.codigo, cliente_nome: d.cliente_nome, cliente_telefone: d.cliente_telefone, cliente_email: d.cliente_email, servico: d.servico, mensagem: d.mensagem, itens: d.itens, total: totalGeral(d.itens), condicoes: d.condicoes, garantia: d.garantia, validade_dias: d.validade_dias, assinatura: d.assinatura, assinado_nome: d.assinado_nome, assinado_em: d.assinado_em });
      if (error) { setEnviando(false); setErro("Não foi possível salvar o orçamento. Tente de novo."); return; }
    } else id = "previa";
    const doc = await gerarPdf(empresaDo(s), d);
    doc.save(nomeArquivoPdf(d));
    setSalvo({ id, dados: d });
    setEnviando(false);
  }

  if (salvo) {
    const link = `${typeof window !== "undefined" ? window.location.origin : ""}/s/${s.slug}/orcamento/${salvo.id}`;
    return (
      <div className="scard p-5">
        <p className="text-lg font-bold">Orçamento {salvo.dados.codigo} gerado</p>
        <p className="mt-1 text-s-soft">{salvo.dados.assinatura ? `Assinado por ${salvo.dados.assinado_nome} em ${dataHoraSP(salvo.dados.assinado_em!)}.` : "Orçamento sem assinatura."} O PDF foi baixado no seu aparelho.</p>
        <p className="s-preco mt-2 text-2xl font-black">{brl(totalGeral(salvo.dados.itens))}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a className="sbtn sbtn-primary" target="_blank" rel="noopener noreferrer" href={waLink(s.whatsapp ?? "", mensagemOrcamento(empresaDo(s), salvo.dados, link))}><WhatsIcon size={18} /> Enviar para a {s.nome}</a>
          {salvo.id !== "previa" && <Link to="/s/$slug/orcamento/$id" params={{ slug: s.slug, id: salvo.id }} className="sbtn sbtn-outline"><FileText size={18} /> Ver orçamento</Link>}
          <button type="button" className="sbtn sbtn-outline" onClick={() => { setSalvo(null); setQtd({}); setAssinatura(null); setNomeAss(""); }}>Novo orçamento</button>
        </div>
      </div>
    );
  }

  const campo = "mt-1 w-full rounded-xl border border-s-line bg-s-card px-3 py-2.5";
  return (
    <form className="grid gap-6 lg:grid-cols-[1fr_380px]" onSubmit={(e) => { e.preventDefault(); void salvarEGerar(); }}>
      <div className="space-y-5">
        <div className="scard grid gap-3 p-5 sm:grid-cols-2">
          <label className="text-sm font-semibold">Nome completo*<input required className={campo} value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} maxLength={120} autoComplete="name" /></label>
          <label className="text-sm font-semibold">Telefone / WhatsApp*<input required inputMode="tel" className={campo} value={f.telefone} onChange={(e) => setF({ ...f, telefone: e.target.value })} maxLength={20} autoComplete="tel" /></label>
          <label className="text-sm font-semibold">E-mail<input type="email" className={campo} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} maxLength={120} autoComplete="email" /></label>
          <label className="text-sm font-semibold">Serviço desejado*
            <select required className={campo} value={f.servico} onChange={(e) => setF({ ...f, servico: e.target.value })}>
              <option value="">Escolha</option>
              {servicos.map((p) => <option key={p.id}>{p.nome}</option>)}
              <option>Só compra de produtos</option>
            </select>
          </label>
          <label className="text-sm font-semibold sm:col-span-2">Mensagem (opcional)<textarea className={campo} rows={3} value={f.mensagem} onChange={(e) => setF({ ...f, mensagem: e.target.value })} maxLength={2000} /></label>
        </div>

        <div className="scard p-5">
          <p className="font-bold">Serviços</p>
          <p className="text-sm text-s-soft">Informe a quantidade: câmeras a instalar, metros de cabo, pontos etc.</p>
          <ul className="mt-3 divide-y divide-s-line">
            {servicos.map((p) => <LinhaQtd key={p.id} nome={p.nome} preco={Number(p.preco) > 0 ? `${p.a_partir_de ? "a partir de " : ""}${brl(precoEfetivo(p))}${p.unidade ? ` ${p.unidade}` : ""}` : "Solicitar orçamento"} qtd={qtd[p.id] ?? 0} onQtd={(v) => mudaQtd(p.id, v)} />)}
          </ul>
        </div>

        <div className="scard p-5">
          <p className="font-bold">Produtos</p>
          <label className="relative mt-2 block"><Search size={16} className="absolute left-3 top-3 text-s-soft" aria-hidden="true" /><input aria-label="Buscar produto" placeholder="Buscar produto pelo nome" className={`${campo} mt-0 pl-9`} value={busca} onChange={(e) => setBusca(e.target.value)} /></label>
          <ul className="mt-3 max-h-[420px] divide-y divide-s-line overflow-y-auto">
            {lista.map((p) => <LinhaQtd key={p.id} nome={p.nome} preco={brl(precoEfetivo(p))} qtd={qtd[p.id] ?? 0} onQtd={(v) => mudaQtd(p.id, v)} />)}
          </ul>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="scard p-5">
          <p className="font-bold">Seu orçamento</p>
          {itens.length === 0 ? <p className="mt-2 text-sm text-s-soft">Escolha produtos e serviços ao lado.</p> : (
            <table className="mt-3 w-full text-sm">
              <thead><tr className="text-left text-s-soft"><th className="pb-1 font-semibold">Item</th><th className="pb-1 text-right font-semibold">Qtd.</th><th className="pb-1 text-right font-semibold">Total</th></tr></thead>
              <tbody>{itens.map((i) => <tr key={i.nome} className="border-t border-s-line align-top"><td className="py-1.5 pr-2">{i.nome}<br /><span className="text-xs text-s-soft">{i.unit > 0 ? `${brl(i.unit)} cada` : "Solicitar orçamento"}</span></td><td className="py-1.5 text-right">{i.qtd}</td><td className="py-1.5 text-right font-semibold">{brl(totalItem(i))}</td></tr>)}</tbody>
            </table>
          )}
          <p className="mt-3 flex justify-between border-t border-s-line pt-3 text-lg font-black"><span>Total geral</span><span className="s-preco">{brl(total)}</span></p>
          <p className="mt-2 text-xs text-s-soft">{s.orcamento_condicoes || CONDICOES_PADRAO}</p>
          <p className="mt-1 text-xs text-s-soft">Garantia: {s.orcamento_garantia || GARANTIA_PADRAO}</p>
          <p className="mt-1 text-xs text-s-soft">Validade do orçamento: {s.orcamento_validade || 7} dias.</p>
        </div>
        <div className="scard p-5">
          <p className="font-bold">Assinatura digital (opcional)</p>
          <p className="mb-2 text-sm text-s-soft">Assine para aprovar. Sem assinatura, o PDF sai como "Orçamento sem assinatura".</p>
          <AssinaturaPad onChange={setAssinatura} />
          <label className="mt-3 block text-sm font-semibold">Nome completo de quem assina<input className={campo} value={nomeAss} onChange={(e) => setNomeAss(e.target.value)} maxLength={120} /></label>
        </div>
        {erro && <p role="alert" className="text-sm font-semibold text-red-600">{erro}</p>}
        <button type="submit" disabled={enviando} className="sbtn sbtn-primary w-full"><Download size={18} /> {enviando ? "Gerando…" : assinatura ? "Assinar e gerar PDF" : "Gerar PDF"}</button>
      </aside>
    </form>
  );
}

function LinhaQtd({ nome, preco, qtd, onQtd }: { nome: string; preco: string; qtd: number; onQtd: (v: number) => void }) {
  return (
    <li className="flex items-center gap-3 py-2">
      <div className="min-w-0 flex-1"><p className="text-sm font-semibold [overflow-wrap:anywhere]">{nome}</p><p className="text-xs text-s-soft">{preco}</p></div>
      <div className="flex items-center gap-1">
        <button type="button" aria-label={`Menos ${nome}`} className="icon-btn h-8 w-8" onClick={() => onQtd(qtd - 1)}>−</button>
        <input aria-label={`Quantidade de ${nome}`} inputMode="numeric" className="w-14 rounded-lg border border-s-line bg-s-card px-1 py-1 text-center" value={qtd} onChange={(e) => onQtd(Number(e.target.value))} />
        <button type="button" aria-label={`Mais ${nome}`} className="icon-btn h-8 w-8" onClick={() => onQtd(qtd + 1)}>+</button>
      </div>
    </li>
  );
}

/** Orçamento salvo, aberto pelo link do WhatsApp: ver, assinar (se ainda não assinado) e baixar o PDF. */
export function PaginaVerOrcamento({ id }: { id: string }) {
  const { bundle } = useSite();
  const s = bundle.site;
  const [o, setO] = useState<(DadosOrc & { id: string; site_id: string }) | null | undefined>(undefined);
  const [assinatura, setAssinatura] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [msg, setMsg] = useState("");
  const carregar = async () => {
    const { data } = await supabase.rpc("ver_orcamento", { _id: id });
    const r = (data as unknown as (DadosOrc & { id: string; site_id: string })[] | null)?.[0];
    setO(r && r.site_id === s.id ? r : null);
  };
  useEffect(() => { void carregar(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (o === undefined) return <PaginaInterna titulo="Orçamento"><p>Carregando…</p></PaginaInterna>;
  if (!o) return <PaginaInterna titulo="Orçamento"><p>Orçamento não encontrado.</p></PaginaInterna>;
  const assinar = async () => {
    if (!assinatura || nome.trim().length < 3) { setMsg("Assine e escreva seu nome completo."); return; }
    const { data } = await supabase.rpc("assinar_orcamento", { _id: o.id, _nome: nome.trim(), _assinatura: assinatura });
    if (data) { setMsg(""); await carregar(); } else setMsg("Não foi possível assinar. Este orçamento pode já estar assinado.");
  };
  return (
    <PaginaInterna titulo={`Orçamento ${o.codigo}`}>
      <div className="scard p-5">
        <p className="font-semibold">{o.cliente_nome}</p>
        <p className="text-sm text-s-soft">Emitido em {dataHoraSP(o.criado_em)} · válido por {o.validade_dias} dias</p>
        <ul className="mt-3 divide-y divide-s-line text-sm">{o.itens.map((i, k) => <li key={k} className="flex justify-between gap-3 py-1.5"><span>{i.qtd}x {i.nome}{i.desconto ? ` (−${i.desconto}%)` : ""}</span><span className="font-semibold">{brl(totalItem(i))}</span></li>)}</ul>
        <p className="mt-3 flex justify-between border-t border-s-line pt-3 text-xl font-black"><span>Total</span><span className="s-preco">{brl(totalGeral(o.itens))}</span></p>
        <p className="mt-2 text-sm">{o.assinatura ? `✍️ Assinado por ${o.assinado_nome} em ${dataHoraSP(o.assinado_em!)}` : "Orçamento sem assinatura"}</p>
        <button type="button" className="sbtn sbtn-primary mt-4" onClick={async () => (await gerarPdf(empresaDo(s), o)).save(nomeArquivoPdf(o))}><Download size={18} /> Baixar PDF</button>
      </div>
      {!o.assinatura && o.status === "pendente" && (
        <div className="scard mt-4 max-w-lg p-5">
          <p className="font-bold">Assinar este orçamento</p>
          <div className="mt-2"><AssinaturaPad onChange={setAssinatura} /></div>
          <label className="mt-3 block text-sm font-semibold">Nome completo<input className="mt-1 w-full rounded-xl border border-s-line bg-s-card px-3 py-2.5" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={120} /></label>
          {msg && <p role="alert" className="mt-2 text-sm font-semibold text-red-600">{msg}</p>}
          <button type="button" className="sbtn sbtn-primary mt-3" onClick={() => void assinar()}>Assinar</button>
        </div>
      )}
    </PaginaInterna>
  );
}

/* ---------------- Rastrear ---------------- */

export function PaginaRastrear() {
  const { bundle } = useSite();
  const s = bundle.site;
  const pref = s.prefixo_pedido || "";
  const [cod, setCod] = useState("");
  const [r, setR] = useState<{ codigo: string; criado_em: string; atendido: boolean; atendido_em: string | null } | null | undefined>(undefined);
  const buscar = async () => {
    const { data } = await supabase.rpc("rastrear_pedido", { _site_id: s.id, _codigo: cod.trim() });
    setR((data as unknown as { codigo: string; criado_em: string; atendido: boolean; atendido_em: string | null }[] | null)?.[0] ?? null);
  };
  return (
    <PaginaInterna titulo="Acompanhe seu Pedido">
      <form className="scard max-w-lg p-5" onSubmit={(e) => { e.preventDefault(); void buscar(); }}>
        <label className="text-sm font-semibold">Número do pedido
          <input required className="mt-1 w-full rounded-xl border border-s-line bg-s-card px-3 py-2.5 uppercase" placeholder={pref ? `${pref}XXXXXX` : "Número do pedido"} value={cod} onChange={(e) => setCod(e.target.value.toUpperCase())} maxLength={40} />
        </label>
        <p className="mt-2 text-sm text-s-soft">O número é enviado por WhatsApp e aparece na confirmação do pedido.</p>
        <button type="submit" className="sbtn sbtn-primary mt-4"><Search size={18} /> Rastrear</button>
        {r === null && <p role="status" className="mt-4 font-semibold">Pedido não encontrado. Confira o número.</p>}
        {r && <div role="status" className="mt-4 rounded-xl border border-s-line p-4"><p className="font-bold">Pedido {r.codigo}</p><p className="text-sm">Recebido em {dataHoraSP(r.criado_em)}</p><p className="mt-1 font-semibold">{r.atendido ? `Atendido${r.atendido_em ? ` em ${dataHoraSP(r.atendido_em)}` : ""}` : "Em andamento — combinamos a entrega e a instalação pelo WhatsApp."}</p></div>}
      </form>
    </PaginaInterna>
  );
}

/* ---------------- Textos legais ---------------- */

export function PaginaTexto({ tipo }: { tipo: "privacidade" | "termos" }) {
  const { bundle } = useSite();
  const s = bundle.site;
  const privacidade = [
    `A ${s.nome} usa os dados que você informa (nome, telefone, e-mail e endereço) apenas para responder seu pedido, orçamento ou visita técnica.`,
    "Seus dados não são vendidos nem repassados a terceiros.",
    `Para pedir a correção ou exclusão dos seus dados, fale com a gente pelo WhatsApp${s.email ? ` ou pelo e-mail ${s.email}` : ""}.`,
  ];
  const termos = [
    "Preços e disponibilidade podem mudar sem aviso; o valor vale quando confirmado pelo WhatsApp ou no orçamento.",
    "Entrega e instalação são combinadas com você, com data e horário agendados.",
    `Garantia: ${s.orcamento_garantia || GARANTIA_PADRAO}`,
  ];
  return (
    <PaginaInterna titulo={tipo === "privacidade" ? "Política de Privacidade" : "Termos de Uso"}>
      <div className="scard max-w-3xl space-y-3 p-6">{(tipo === "privacidade" ? privacidade : termos).map((t) => <p key={t}>{t}</p>)}{s.cnpj && <p className="text-sm text-s-soft">{s.nome} · CNPJ {s.cnpj}</p>}</div>
    </PaginaInterna>
  );
}
