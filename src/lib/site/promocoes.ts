/** Daily promotions: never stored on the product; applied in memory while the promo is live. */
export interface Promocao {
  id: string;
  produto_nome: string;
  preco_promo: number;
  mensagem: string;
  inicio: string;
  fim: string;
  ativa: boolean;
}
type P = { nome: string; preco: number; preco_promocional: number | null };

export const norm = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Today in America/Sao_Paulo as yyyy-mm-dd. */
export function hojeSP(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Live = switched on, today inside [inicio, fim], and promo price below the real price. */
export function promoVale(pr: Promocao, preco: number, hoje: string) {
  return pr.ativa && pr.inicio <= hoje && hoje <= pr.fim && Number(pr.preco_promo) > 0 && Number(pr.preco_promo) < Number(preco);
}

/** Live promos paired with their product (by name), newest first. */
export function promocoesAtivas<T extends P>(produtos: T[], promos: Promocao[], hoje: string) {
  const porNome = new Map(produtos.map((p) => [norm(p.nome), p]));
  const out: { promo: Promocao; produto: T }[] = [];
  for (const pr of promos) {
    const p = porNome.get(norm(pr.produto_nome));
    if (p && promoVale(pr, p.preco, hoje) && !out.some((o) => o.produto === p)) out.push({ promo: pr, produto: p });
  }
  return out;
}

/** Products with live promo prices applied (copy); others unchanged. */
export function aplicarPromocoes<T extends P>(produtos: T[], promos: Promocao[], hoje: string): T[] {
  if (!promos.length) return produtos;
  const ativas = new Map(promocoesAtivas(produtos, promos, hoje).map((o) => [o.produto, o.promo]));
  return produtos.map((p) => { const pr = ativas.get(p); return pr ? { ...p, preco_promocional: Number(pr.preco_promo) } : p; });
}

export function diferenca(real: number, promo: number) {
  const d = Math.round((real - promo) * 100) / 100;
  return { valor: d, pct: real > 0 ? Math.round((d / real) * 100) : 0 };
}
