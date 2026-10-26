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
