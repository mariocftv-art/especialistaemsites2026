/** Category / subcategory ordering. Order = first appearance in the product list (owner-defined), never alphabetical. */
type P = { categoria: string; subcategoria?: string | null };

export function categoriasEmOrdem<T extends P>(ps: T[]) { return [...new Set(ps.map((p) => p.categoria))]; }
export function subcategoriasEmOrdem<T extends P>(ps: T[], cat: string) {
  return [...new Set(ps.filter((p) => p.categoria === cat && p.subcategoria).map((p) => p.subcategoria as string))];
}

/** Groups one category's products: products with no subcategory first (no title), then each subcategory in order. */
export function gruposDaCategoria<T extends P>(ps: T[], cat: string): { sub: string | null; itens: T[] }[] {
  const daCat = ps.filter((p) => p.categoria === cat);
  const sem = daCat.filter((p) => !p.subcategoria);
  const out: { sub: string | null; itens: T[] }[] = sem.length ? [{ sub: null, itens: sem }] : [];
  for (const s of subcategoriasEmOrdem(daCat, cat)) out.push({ sub: s, itens: daCat.filter((p) => p.subcategoria === s) });
  return out;
}

/** Rebuilds the product list in category → subcategory → product order, keeping relative order. */
export function reordenar<T extends P>(ps: T[], cats: string[], subs: Record<string, string[]> = {}): T[] {
  const out: T[] = [];
  for (const c of cats) {
    const daCat = ps.filter((p) => p.categoria === c);
    const ordemSub = subs[c] ?? subcategoriasEmOrdem(daCat, c);
    out.push(...daCat.filter((p) => !p.subcategoria));
    for (const s of ordemSub) out.push(...daCat.filter((p) => p.subcategoria === s));
    out.push(...daCat.filter((p) => p.subcategoria && !ordemSub.includes(p.subcategoria)));
  }
  out.push(...ps.filter((p) => !cats.includes(p.categoria)));
  return out;
}

export function mover<T>(arr: T[], de: number, para: number) {
  const n = [...arr]; if (para < 0 || para >= n.length) return n;
  const [x] = n.splice(de, 1); n.splice(para, 0, x); return n;
}

/** Declared store structure (sites.estrutura_categorias): categories and subcategories that exist even with no products yet. */
export type Estrutura = { categoria: string; subcategorias: string[] }[];
export function lerEstrutura(v: unknown): Estrutura {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => x && typeof x.categoria === "string" && x.categoria.trim())
    .map((x) => ({ categoria: x.categoria.trim(), subcategorias: Array.isArray(x.subcategorias) ? x.subcategorias.filter((s: unknown) => typeof s === "string" && s.trim()).map((s: string) => s.trim()) : [] }));
}
/** Declared categories first (in declared order), then any extra category found in products. */
export function categoriasComEstrutura<T extends P>(ps: T[], e: Estrutura) {
  return [...new Set([...e.map((x) => x.categoria), ...categoriasEmOrdem(ps)])];
}
export function subcategoriasComEstrutura<T extends P>(ps: T[], e: Estrutura, cat: string) {
  return [...new Set([...(e.find((x) => x.categoria === cat)?.subcategorias ?? []), ...subcategoriasEmOrdem(ps, cat)])];
}
/** Text form for the editor: one line per category, "Categoria: Sub1, Sub2". */
export function estruturaParaTexto(e: Estrutura) { return e.map((x) => x.subcategorias.length ? `${x.categoria}: ${x.subcategorias.join(", ")}` : x.categoria).join("\n"); }
export function textoParaEstrutura(t: string): Estrutura {
  return t.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [c, ...r] = l.split(":");
    return { categoria: c.trim(), subcategorias: r.join(":").split(",").map((s) => s.trim()).filter(Boolean) };
  }).filter((x) => x.categoria);
}
