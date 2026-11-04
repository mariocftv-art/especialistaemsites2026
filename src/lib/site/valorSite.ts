/** Agency price for selling a site (never a product price). Null/zero real value = no price shown. */
export interface ValorSite { valor_real: number | null; valor_promocional: number | null; a_partir_de: boolean }

const fmt = (n: number) => `R$ ${n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Parses "1.300,00", "1300", "R$ 980,5" → number; empty/invalid → null. */
export function lerValor(t: string): number | null {
  const s = t.replace(/[^\d,.]/g, "");
  if (!s) return null;
  const n = Number(s.includes(",") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/\.(?=\d{3}(\D|$))/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null;
}

export function textoValor(v: ValorSite | null | undefined): { de?: string; por: string; promocional: boolean } | null {
  if (!v?.valor_real || v.valor_real <= 0) return null;
  const real = Number(v.valor_real), promo = v.valor_promocional ? Number(v.valor_promocional) : 0;
  if (promo > 0 && promo < real) return { de: fmt(real), por: fmt(promo), promocional: true };
  return { por: `${v.a_partir_de ? "A partir de " : ""}${fmt(real)}`, promocional: false };
}

export const formatarValor = (n: number | null | undefined) => (n ? fmt(Number(n)).replace("R$ ", "") : "");
