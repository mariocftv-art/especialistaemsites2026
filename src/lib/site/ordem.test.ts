import { describe, expect, it } from "vitest";
import { gruposDaCategoria, mover, reordenar } from "./ordem";

const ps = [
  { nome: "Maçã", categoria: "Hortifruti", subcategoria: "Frutas" },
  { nome: "Pão", categoria: "Padaria", subcategoria: null },
  { nome: "Cenoura", categoria: "Hortifruti", subcategoria: "Legumes" },
  { nome: "Banana", categoria: "Hortifruti", subcategoria: "Frutas" },
  { nome: "Ovos", categoria: "Hortifruti", subcategoria: null },
];

describe("ordem", () => {
  it("agrupa sem subcategoria primeiro, depois subcategorias na ordem do dono", () => {
    const g = gruposDaCategoria(ps, "Hortifruti");
    expect(g.map((x) => x.sub)).toEqual([null, "Frutas", "Legumes"]);
    expect(g[1].itens.map((p) => p.nome)).toEqual(["Maçã", "Banana"]);
  });
  it("reordena categoria e subcategoria sem misturar", () => {
    const r = reordenar(ps, ["Padaria", "Hortifruti"], { Hortifruti: ["Legumes", "Frutas"] });
    expect(r.map((p) => p.nome)).toEqual(["Pão", "Ovos", "Cenoura", "Maçã", "Banana"]);
  });
  it("mover", () => { expect(mover(["a", "b", "c"], 2, 0)).toEqual(["c", "a", "b"]); });
});

import { categoriasComEstrutura, subcategoriasComEstrutura, textoParaEstrutura, estruturaParaTexto } from "./ordem";
describe("estrutura de categorias", () => {
  const e = textoParaEstrutura("Hortifruti: Frutas, Legumes\nPadaria: Pães, Frios, Doces\nAçougue: Carne bovina, Frango, Outros tipos\nBebidas");
  it("lê a lista do Rosa de Saron separada", () => {
    expect(e[1]).toEqual({ categoria: "Padaria", subcategorias: ["Pães", "Frios", "Doces"] });
    expect(e[2].subcategorias).toEqual(["Carne bovina", "Frango", "Outros tipos"]);
    expect(e[3]).toEqual({ categoria: "Bebidas", subcategorias: [] });
  });
  it("categorias existem mesmo sem produto, na ordem declarada", () => {
    expect(categoriasComEstrutura([{ categoria: "Limpeza" }], e)).toEqual(["Hortifruti", "Padaria", "Açougue", "Bebidas", "Limpeza"]);
    expect(subcategoriasComEstrutura([], e, "Hortifruti")).toEqual(["Frutas", "Legumes"]);
  });
  it("volta ao texto igual", () => { expect(textoParaEstrutura(estruturaParaTexto(e))).toEqual(e); });
});
