import { describe, it, expect } from "vitest";
import { imagemDemo } from "./demoImagens";

describe("imagemDemo", () => {
  it("cada subcategoria do Rosa tem imagem própria", () => {
    const pares: [string, string | null][] = [["Hortifruti", "Frutas"], ["Hortifruti", "Legumes"], ["Padaria", "Pães"], ["Padaria", "Frios"], ["Padaria", "Doces"], ["Açougue", "Carne bovina"], ["Açougue", "Frango"], ["Bebidas", null], ["Mercearia", null], ["Limpeza", null]];
    const srcs = pares.map(([c, s]) => imagemDemo(c, s));
    expect(srcs.every(Boolean)).toBe(true);
    expect(new Set(srcs).size).toBe(10);
  });
});
