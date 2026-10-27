/** CSV / pasted-list import of products. Pure helpers (tested in csv.test.ts). */

export const COLUNAS = ["nome", "descricao", "preco", "preco_promocional", "unidade", "categoria", "subcategoria", "imagem"] as const;
export type Coluna = (typeof COLUNAS)[number];
export const ROTULOS: Record<Coluna, string> = { nome: "Nome", descricao: "Descrição", preco: "Preço", preco_promocional: "Preço promocional", unidade: "Unidade", categoria: "Categoria", subcategoria: "Subcategoria", imagem: "Link da imagem" };
export const MODELO_CSV = "nome;descrição;preço;preço promocional;unidade;categoria;subcategoria;link da imagem\nPão francês;Fresquinho;R$ 16,90;;kg;Padaria;Pães;\n";

function sem(s: string) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

/** Detects separator: tab (pasted from spreadsheets), ";" or ",". */
export function separador(texto: string) {
  const l = texto.split(/\r?\n/).find((x) => x.trim()) ?? "";
  if (l.includes("\t")) return "\t";
  return (l.match(/;/g)?.length ?? 0) >= (l.match(/,/g)?.length ?? 0) && l.includes(";") ? ";" : ",";
}

export function lerCsv(texto: string): string[][] {
  const sep = separador(texto);
  const linhas: string[][] = [];
  let campo = "", linha: string[] = [], aspas = false;
  const t = texto.replace(/^\uFEFF/, "");
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) {
      if (c === '"' && t[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      linha.push(campo); campo = "";
      if (linha.some((x) => x.trim())) linhas.push(linha.map((x) => x.trim()));
      linha = [];
    } else campo += c;
  }
  linha.push(campo);
  if (linha.some((x) => x.trim())) linhas.push(linha.map((x) => x.trim()));
  return linhas;
}

const APELIDOS: Record<Coluna, string[]> = {
  nome: ["nome", "produto", "descricao do produto", "item", "name"],
  descricao: ["descricao", "detalhes", "description", "obs", "observacao", "observacoes", "obs."],
  preco: ["preco", "valor", "preco de venda", "price", "preco venda"],
  preco_promocional: ["preco promocional", "promocao", "promocional", "preco promo", "oferta"],
  unidade: ["unidade", "un", "medida", "unit"],
  categoria: ["categoria", "grupo", "secao", "departamento", "category"],
  subcategoria: ["subcategoria", "sub categoria", "subgrupo", "subcategory"],
  imagem: ["link da imagem", "imagem", "foto", "image", "url da imagem"],
};

/** Guesses which file column is which field. -1 = not mapped. Each file column used once. */
export function mapaInicial(cab: string[]): Record<Coluna, number> {
  const h = cab.map(sem);
  const usado = new Set<number>();
  const out = {} as Record<Coluna, number>;
  for (const c of ["preco_promocional", "subcategoria", ...COLUNAS.filter((x) => x !== "preco_promocional" && x !== "subcategoria")] as Coluna[]) {
    let idx = h.findIndex((x, i) => !usado.has(i) && APELIDOS[c].includes(x));
    if (idx < 0 && c !== "descricao") idx = h.findIndex((x, i) => !usado.has(i) && APELIDOS[c].some((a) => a.length > 3 && x.startsWith(a)));
    out[c] = idx;
    if (idx >= 0) usado.add(idx);
  }
  return out;
}

/** "R$ 1.234,56", "1234.56", "12,5" → number. Empty → null. Invalid → NaN. */
export function lerPreco(v: string): number | null {
  let s = (v ?? "").replace(/r\$/i, "").replace(/\s/g, "");
  if (!s) return null;
  if (!/^\d[\d.,]*$/.test(s)) return NaN;
  const ultVirg = s.lastIndexOf(","), ultPonto = s.lastIndexOf(".");
  if (ultVirg > ultPonto) s = s.replace(/\./g, "").replace(",", ".");
  else if (ultPonto > ultVirg && ultVirg >= 0) s = s.replace(/,/g, "");
  else if (ultPonto >= 0 && (s.match(/\./g)?.length ?? 0) > 1) s = s.replace(/\./g, "");
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN;
}

const UNI: Record<string, string> = { unidade: "unidade", un: "unidade", und: "unidade", unid: "unidade", kg: "kg", quilo: "kg", kilo: "kg", g: "g", grama: "g", gr: "g", litro: "litro", l: "litro", lt: "litro", pacote: "pacote", pct: "pacote", pc: "pacote", duzia: "duzia", dz: "duzia", trinta: "trinta", bandeja: "bandeja", bdj: "bandeja", caixa: "caixa", cx: "caixa" };
export function lerUnidade(v: string): string | null | undefined {
  const s = sem(v ?? "").replace(/\.$/, "");
  if (!s) return null;
  return UNI[s] ?? UNI[s.replace(/s$/, "")];
}
/** The price is per kg when the note says so ("R$ 28,00 por kg"), even if the list unit is g. */
export function unidadeDoPreco(unidade: string | null | undefined, descricao: string) {
  return /\bpor\s*(kg|quilo)\b/i.test(sem(descricao)) ? "kg" : unidade;
}

type Existente = { nome: string; descricao?: string | null; categoria: string; subcategoria?: string | null };
const PARADAS = new Set(["com", "sem", "para", "dos", "das", "de", "da", "do", "kg", "und", "unidade", "pacote", "litro", "gramas", "tipo", "cada", "unid", "pct", "lata", "caixa"]);
function tokens(t: string) {
  return sem(t).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !PARADAS.has(w) && !/^\d+[a-z]*$/.test(w)).map((w) => w.replace(/(oes|aes|es|s)$/, (m) => (w.length > 4 ? (m === "oes" || m === "aes" ? "ao" : "") : m)));
}

/** Suggests category/subcategory using ONLY this site's existing categories, subcategories and products. */
export function sugerir(nome: string, descricao: string, existentes: Existente[]): { categoria: string; subcategoria: string | null } | null {
  const alvo = tokens(`${nome} ${descricao}`);
  if (!alvo.length) return null;
  const bolsas = new Map<string, { categoria: string; subcategoria: string | null; peso: Map<string, number> }>();
  for (const p of existentes) {
    const k = `${p.categoria}\u0000${p.subcategoria ?? ""}`;
    const b = bolsas.get(k) ?? { categoria: p.categoria, subcategoria: p.subcategoria || null, peso: new Map() };
    const add = (t: string, w: number) => tokens(t).forEach((x) => b.peso.set(x, Math.max(b.peso.get(x) ?? 0, w)));
    add(p.categoria, 3); if (p.subcategoria) add(p.subcategoria, 4); add(p.nome, 2); if (p.descricao) add(p.descricao, 1);
    bolsas.set(k, b);
  }
  const notas = [...bolsas.values()].map((b) => ({ b, n: alvo.reduce((a, t) => a + (b.peso.get(t) ?? 0), 0) })).filter((x) => x.n > 0).sort((a, z) => z.n - a.n);
  if (!notas.length) return null;
  if (notas[1] && notas[1].n === notas[0].n && notas[1].b.categoria !== notas[0].b.categoria) return null;
  return { categoria: notas[0].b.categoria, subcategoria: notas[1] && notas[1].n === notas[0].n ? null : notas[0].b.subcategoria };
}

export type LinhaPrevia = { n: number; nome: string; descricao: string; preco: number; preco_promocional: number | null; unidade: string | null; categoria: string; subcategoria: string | null; imagem: string | null; erros: string[]; repetido: boolean; origem: "arquivo" | "sugestao" | "sem_certeza" };

export function montarPrevia(linhas: string[][], mapa: Record<Coluna, number>, existentes: (string | Existente)[], comCabecalho = true): LinhaPrevia[] {
  const ex = existentes.map((e) => (typeof e === "string" ? { nome: e, categoria: "" } : e));
  const ja = new Set(ex.map((e) => sem(e.nome)));
  const comCat = ex.filter((e) => e.categoria);
  const vistos = new Set<string>();
  return linhas.slice(comCabecalho ? 1 : 0).map((l, i) => {
    const pega = (c: Coluna) => (mapa[c] >= 0 ? (l[mapa[c]] ?? "").trim() : "");
    const erros: string[] = [];
    const nome = pega("nome");
    if (!nome) erros.push("Sem nome");
    const preco = lerPreco(pega("preco"));
    if (preco === null) erros.push("Sem preço");
    else if (Number.isNaN(preco)) erros.push(`Preço inválido: "${pega("preco")}"`);
    const promo = lerPreco(pega("preco_promocional"));
    if (promo !== null && Number.isNaN(promo)) erros.push(`Preço promocional inválido: "${pega("preco_promocional")}"`);
    const uni = lerUnidade(pega("unidade"));
    if (uni === undefined) erros.push(`Unidade desconhecida: "${pega("unidade")}". Use kg, g, unid, litro, pacote, dúzia, trinta, bandeja ou caixa.`);
    let categoria = pega("categoria");
    let subcategoria = pega("subcategoria") || null;
    let origem: LinhaPrevia["origem"] = "arquivo";
    if (!categoria) {
      const sg = nome ? sugerir(nome, pega("descricao"), comCat) : null;
      if (sg) { categoria = sg.categoria; subcategoria = subcategoria ?? sg.subcategoria; origem = "sugestao"; }
      else origem = "sem_certeza";
    }
    const img = pega("imagem");
    if (img && !/^https?:\/\//i.test(img)) erros.push("Link da imagem precisa começar com http");
    const k = sem(nome);
    const repetido = !!nome && (ja.has(k) || vistos.has(k));
    if (nome) vistos.add(k);
    return { n: i + (comCabecalho ? 2 : 1), nome, descricao: pega("descricao"), preco: preco ?? 0, preco_promocional: promo && !Number.isNaN(promo) ? promo : null, unidade: unidadeDoPreco(uni ?? null, pega("descricao")) ?? null, categoria, subcategoria, imagem: img || null, erros, repetido, origem };
  });
}
