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
