import { brl } from "./tipos";
import { precoEfetivo } from "./produto";

/** How a product is sold. Cart quantity meaning: unidade/unidade_peso = units, quilo = kg, fracionado = grams. */
export type FormaVenda = "unidade" | "quilo" | "fracionado" | "unidade_peso";

type P = { preco: number | string; preco_promocional?: number | string | null; unidade?: string | null; forma_venda?: string | null; peso_unidade_g?: number | null };

export const FORMAS: [FormaVenda, string][] = [["unidade", "Unidade"], ["quilo", "Quilo"], ["fracionado", "Fracionado"], ["unidade_peso", "Unidade com peso aproximado"]];
export const GRAMAS = [100, 200, 250, 500, 750];
export const AVISO_BALANCA = "Peso aproximado. O valor final é conferido na balança, na loja, no momento da separação.";

/** Explicit choice wins; otherwise kg products are "quilo", everything else "unidade". */
export function formaVenda(p: P): FormaVenda {
  const f = p.forma_venda;
  if (f === "unidade" || f === "quilo" || f === "fracionado" || f === "unidade_peso") return f;
  return p.unidade === "kg" ? "quilo" : "unidade";
}

/** The tab shown to the customer. */
export function rotuloForma(p: P) {
  const f = formaVenda(p);
  return f === "fracionado" ? "Fracionado" : f === "quilo" ? "Quilo" : "Unidade";
}

/** Price is per kg for quilo, fracionado and unidade_peso. */
export function porQuilo(p: P) { return formaVenda(p) !== "unidade"; }

export function maxQtd(p: P) { return formaVenda(p) === "fracionado" ? 20000 : 99; }
export function passoInicial(p: P) { return formaVenda(p) === "fracionado" ? 100 : 1; }

/** Grams covered by a cart quantity (units use the approximate unit weight). */
export function gramas(p: P, qtd: number) {
  const f = formaVenda(p);
  if (f === "fracionado") return qtd;
  if (f === "quilo") return qtd * 1000;
  if (f === "unidade_peso") return p.peso_unidade_g ? qtd * p.peso_unidade_g : 0;
  return 0;
}

export function subtotal(p: P, qtd: number) {
  const preco = precoEfetivo(p);
  const f = formaVenda(p);
  if (f === "unidade") return preco * qtd;
  return Math.round(preco * gramas(p, qtd) / 10) / 100;
}

export function aproximado(p: P) { return formaVenda(p) === "unidade_peso"; }

export function textoPeso(g: number) {
  if (g >= 1000) return `${(g / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 3 })} kg`;
  return `${g} g`;
}

/** "500 g", "2 kg", "3 unidades (≈ 450 g)", "1 unidade". */
export function textoQtd(p: P, qtd: number) {
  const f = formaVenda(p);
  if (f === "fracionado") return textoPeso(qtd);
  if (f === "quilo") return `${qtd} kg`;
  const u = `${qtd} ${qtd === 1 ? "unidade" : "unidades"}`;
  if (f === "unidade_peso" && p.peso_unidade_g) return `${u} (≈ ${textoPeso(qtd * p.peso_unidade_g)})`;
  return u;
}

/** "R$ 28,00 / kg" for weighed products, "R$ 7,99 / unidade" otherwise. */
export function textoPrecoBase(p: P) { return `${brl(precoEfetivo(p))} / ${porQuilo(p) ? "kg" : "unidade"}`; }
