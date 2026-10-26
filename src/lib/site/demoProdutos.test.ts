import { describe, expect, it } from "vitest";
import { gerarDemos, ehDemo } from "./demoProdutos";
const e = [{ categoria: "Padaria", subcategorias: ["Pães", "Frios"] }, { categoria: "Bebidas", subcategorias: [] }];
describe("produtos de demonstração", () => {
  it("preenche cada subcategoria vazia e categoria sem sub", () => {
    const d = gerarDemos([], e, true);
    expect(d.map((x) => `${x.categoria}/${x.subcategoria}`)).toEqual(["Padaria/Pães", "Padaria/Pães", "Padaria/Frios", "Padaria/Frios", "Bebidas/null", "Bebidas/null"]);
    expect(d.every(ehDemo)).toBe(true);
  });
  it("some sozinho quando há produto real naquela subcategoria", () => {
    const d = gerarDemos([{ categoria: "Padaria", subcategoria: "Pães" }], e, true);
    expect(d.some((x) => x.subcategoria === "Pães")).toBe(false);
    expect(d.some((x) => x.subcategoria === "Frios")).toBe(true);
  });
  it("desligado não mostra nenhum", () => { expect(gerarDemos([], e, false)).toEqual([]); });
});
