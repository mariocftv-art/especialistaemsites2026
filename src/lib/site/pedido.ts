import type { Produto, Site } from "./tipos";
import { brl, iniciais } from "./tipos";
import { agoraSP } from "./horario";
import { precoEfetivo } from "./produto";
import { aproximado, AVISO_BALANCA, formaVenda, subtotal as subtotalItem, textoPrecoBase, textoQtd } from "./venda";
import { emojiCategoria, emojiTitulo } from "./modelos";
import { mensagemSemPratoRosa } from "../rosaAuditoria";

export type Carrinho = Record<string, number>;

export function disponivelHoje(site: Pick<Site, "bloquear_por_dia">, p: Pick<Produto, "dias">, dia = agoraSP().dia) {
  if (!site.bloquear_por_dia) return true;
  if (!p.dias || p.dias.length === 0) return true;
  return p.dias.includes(dia);
}

export interface LinhaItem { produto: Produto; qtd: number; subtotal: number }
export interface Grupo { categoria: string; itens: LinhaItem[]; subtotal: number }

export function calcular(carrinho: Carrinho, produtos: Produto[]) {
  const porId = new Map(produtos.map((p) => [p.id, p]));
  const grupos = new Map<string, Grupo>();
  let total = 0, itens = 0, aPartir = false;
  for (const p of produtos) {
    const qtd = carrinho[p.id];
    if (!qtd || !porId.has(p.id)) continue;
    const subtotal = subtotalItem(p, qtd);
    const g = grupos.get(p.categoria) ?? { categoria: p.categoria, itens: [], subtotal: 0 };
    g.itens.push({ produto: p, qtd, subtotal });
    g.subtotal += subtotal;
    grupos.set(p.categoria, g);
    total += subtotal; itens += formaVenda(p) === "unidade" ? qtd : 1;
    if (p.a_partir_de) aPartir = true;
  }
  return { grupos: [...grupos.values()], total, itens, aPartir };
}

export function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function gerarCodigo(site: Pick<Site, "slug" | "nome" | "prefixo_pedido">) {
  const a = agoraSP();
  const key = `${site.slug}:seq`;
  let seq = 250;
  try {
    const s = Number(localStorage.getItem(key));
    if (s >= 250) seq = s + 1;
    localStorage.setItem(key, String(seq));
  } catch { /* ignore */ }
  const pref = site.prefixo_pedido || iniciais(site.nome);
  // Prefixo terminado em "-" (ex.: "MRE-") = formato curto PREFIXO-XXXXXX, fácil de rastrear.
  if (pref.endsWith("-")) return `${pref}${(Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 4)).toUpperCase()}`;
  return `${pref}${a.mes}${a.diaMes}${a.hora}${a.minuto}-${seq}`;
}

const L = "────────────────────────";
const abre = `╭${L}`;
const fecha = `╰${L}`;

export interface DadosPedido {
  nome: string; telefone: string;
  modo?: "entrega" | "retirada";
  endereco?: string; numero?: string; complemento?: string; bairro?: string;
  pagamento?: string; troco?: string;
  dia?: string; horario?: string;
  observacao?: string;
  /** Free-text service when the site has no service list. */
  servico?: string;
  encomendaPara?: string;
}

function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }

export function montarMensagem(site: Site, codigo: string, calc: ReturnType<typeof calcular>, d: DadosPedido) {
  const ag = site.tipo === "agendamento";
  const out: string[] = [];
  out.push(`${emojiTitulo(site.nicho ?? "", site.tipo)} *${ag ? "AGENDAMENTO" : "PEDIDO"} #${codigo}*`, "");
  out.push(abre, "├ 👤 *CLIENTE*", `├ ${d.nome.trim()}`, `├ 📱 ${d.telefone}`, fecha, "");
  if (d.encomendaPara) out.push(`📅 Encomenda para: ${d.encomendaPara}`, "");

  const preco = (p: Produto) => (p.preco_texto ? p.preco_texto : !precoEfetivo(p) ? "Sob consulta" : `${p.a_partir_de ? "a partir de " : ""}${brl(precoEfetivo(p))}`);

  if (ag) {
    out.push(abre, `├ ${emojiCategoria(site.nicho ?? "", "serviços")} *SERVIÇOS*`, "├");
    calc.grupos.flatMap((g) => g.itens).forEach((it, i, arr) => {
      out.push(`├ ● ${it.qtd}x ${it.produto.nome}`, `├   💵 ${preco(it.produto)}${it.qtd > 1 ? " cada" : ""}`);
      if (i < arr.length - 1) out.push("├");
    });
    if (!calc.itens && d.servico?.trim()) out.push(`├ ● ${d.servico.trim()}`, "├   💵 A combinar");
    out.push(fecha, "");
    out.push(abre, "├ 💰 *TOTAL*", "├", `╰── 💵 *TOTAL: ${!calc.itens || !calc.total ? "A combinar" : `${calc.aPartir ? "a partir de " : ""}${brl(calc.total)}`}*`, "");
    out.push(abre, "├ 📅 *DIA E HORÁRIO*", `├ ${d.dia}`, `├ ${d.horario}`, fecha, "");
  } else {
    for (const g of calc.grupos) {
      const e = emojiCategoria(site.nicho ?? "", g.categoria);
      out.push(abre, `├ ${e} *${g.categoria.toUpperCase()}*`, "├");
      g.itens.forEach((it, i) => {
        const p = it.produto;
        const sub = p.subcategoria ? ` (${p.subcategoria})` : "";
        if (p.forma_venda && formaVenda(p) !== "unidade") out.push(`├ ● ${textoQtd(p, it.qtd)} — ${p.nome}${sub}`, `├   💵 ${textoPrecoBase(p)}`, `├   Subtotal: ${aproximado(p) ? "≈ " : ""}${brl(it.subtotal)}`);
        else out.push(`├ ● ${it.qtd}x ${p.nome}${sub}`, `├   💵 ${brl(precoEfetivo(p))} cada`, `├   Subtotal: ${brl(it.subtotal)}`);
        if (i < g.itens.length - 1) out.push("├");
      });
      out.push(fecha, "");
    }
    out.push(abre, "├ 💰 *RESUMO*", "├");
    for (const g of calc.grupos) out.push(`├ ${emojiCategoria(site.nicho ?? "", g.categoria)} ${cap(g.categoria)}: ${brl(g.subtotal)}`);
    const aprox = calc.grupos.some((g) => g.itens.some((it) => it.produto.forma_venda && aproximado(it.produto)));
    out.push("├", `╰── 💵 *TOTAL: ${aprox ? "≈ " : ""}${brl(calc.total)}*`, "");
    if (aprox) out.push(`⚖️ ${AVISO_BALANCA}`, "");
    out.push(abre, "├ 💳 *PAGAMENTO*", `├ ${d.pagamento}`);
    if (d.pagamento === "Dinheiro" && d.troco?.trim()) out.push(`├ Troco para: ${d.troco.trim()}`);
    out.push(fecha, "");
    out.push(abre, "├ 🚚 *ENTREGA*");
    if (d.modo === "entrega") {
      out.push("├ Entrega", "├", "├ 📍 *ENDEREÇO*", `├ ${d.endereco?.trim()}, ${d.numero?.trim()}`);
      if (d.complemento?.trim()) out.push(`├ ${d.complemento.trim()}`);
      out.push(`├ Bairro ${d.bairro?.trim()}`);
    } else {
      out.push("├ Retirada no local", "├ O pedido será retirado no estabelecimento.");
    }
    out.push(fecha, "");
  }
  if (d.observacao?.trim()) out.push("📝 *OBSERVAÇÃO*", d.observacao.trim(), "");
  out.push(`✅ *${ag ? "AGENDAMENTO" : "PEDIDO"} ENVIADO PELO SITE*`, `${emojiTitulo(site.nicho ?? "", site.tipo)} *${site.nome.toUpperCase()}*`);
  return mensagemSemPratoRosa(site.nome, out.join("\n"));
}
