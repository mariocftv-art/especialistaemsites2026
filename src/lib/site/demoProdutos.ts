import type { Estrutura } from "./ordem";

/** Demo product shown only for visualization in empty category/subcategory slots. Never stored, never ordered, never printed. */
export type ProdutoDemo = { id: string; nome: string; descricao: string; preco: number; categoria: string; subcategoria: string | null; demo: true };
export const AVISO_DEMO = "Produto de demonstração, cadastre produtos reais para vender";

type Real = { categoria: string; subcategoria?: string | null };

/** For each declared slot with no real product: 2 demo items. Categories without declared subs use the category slot. */
export function gerarDemos(reais: Real[], estrutura: Estrutura, ligado: boolean): ProdutoDemo[] {
  if (!ligado) return [];
  const out: ProdutoDemo[] = [];
  const slot = (categoria: string, sub: string | null) => {
    const tem = reais.some((p) => p.categoria === categoria && (sub === null || p.subcategoria === sub));
    if (tem) return;
    [1, 2].forEach((n) => out.push({
      id: `demo:${categoria}:${sub ?? ""}:${n}`, demo: true, categoria, subcategoria: sub,
      nome: `${sub ?? categoria} — exemplo ${n}`,
      descricao: "Exemplo só para visualizar o card. Cadastre o produto real.",
      preco: n === 1 ? 9.9 : 19.9,
    }));
  };
  for (const e of estrutura) {
    if (e.subcategorias.length) e.subcategorias.forEach((s) => slot(e.categoria, s));
    else slot(e.categoria, null);
  }
  return out;
}
export const ehDemo = (p: { id: string }) => p.id.startsWith("demo:");
