import { brl } from "./tipos";

export const UNIDADES: [string, string][] = [["unidade", "Unidade"], ["kg", "Quilo"], ["g", "Grama"], ["litro", "Litro"], ["pacote", "Pacote"], ["duzia", "Dúzia"], ["trinta", "Trinta (30 unid.)"], ["bandeja", "Bandeja"], ["caixa", "Caixa"]];
const SUFIXO: Record<string, string> = { unidade: "unidade", kg: "kg", g: "g", litro: "litro", pacote: "pacote", duzia: "dúzia", trinta: "trinta", bandeja: "bandeja", caixa: "caixa" };

type P = { preco: number | string; preco_promocional?: number | string | null; unidade?: string | null; data_produto?: string | null; mostrar_data?: boolean | null; preco_texto?: string | null; a_partir_de?: boolean | null };

/** Promotional price only counts when filled and lower than zero-check passes. */
export function temPromo(p: P) {
  const pr = Number(p.preco_promocional);
  return p.preco_promocional != null && p.preco_promocional !== "" && pr > 0;
}
export function precoEfetivo(p: P) { return temPromo(p) ? Number(p.preco_promocional) : Number(p.preco); }
export function sufixoUnidade(p: P) { return p.unidade && SUFIXO[p.unidade] ? ` / ${SUFIXO[p.unidade]}` : ""; }
/** "dd/mm/aaaa" only when the switch is on and the date is filled. */
export function dataVisivel(p: P) {
  if (!p.mostrar_data || !p.data_produto) return "";
  const [a, m, d] = p.data_produto.slice(0, 10).split("-");
  return a && m && d ? `${d}/${m}/${a}` : "";
}
export function precoComUnidade(v: number, p: P) { return `${brl(v)}${sufixoUnidade(p)}`; }
