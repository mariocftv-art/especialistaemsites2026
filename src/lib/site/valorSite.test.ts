import { describe, expect, it } from "vitest";
import { lerValor, textoValor } from "./valorSite";

describe("valor do site", () => {
  it("sem valor não mostra nada (nem R$ 0,00)", () => {
    expect(textoValor({ valor_real: null, valor_promocional: null, a_partir_de: false })).toBeNull();
    expect(textoValor({ valor_real: 0, valor_promocional: 980, a_partir_de: true })).toBeNull();
  });
  it("com promocional mostra De/por e PROMOCIONAL", () => {
    expect(textoValor({ valor_real: 1300, valor_promocional: 980, a_partir_de: false })).toEqual({ de: "R$ 1.300,00", por: "R$ 980,00", promocional: true });
  });
  it("só valor real, com a partir de escolhido", () => {
    expect(textoValor({ valor_real: 1300, valor_promocional: null, a_partir_de: true })).toEqual({ por: "A partir de R$ 1.300,00", promocional: false });
    expect(textoValor({ valor_real: 1300, valor_promocional: null, a_partir_de: false })?.por).toBe("R$ 1.300,00");
  });
  it("lê valores digitados", () => {
    expect(lerValor("1.300,00")).toBe(1300);
    expect(lerValor("R$ 980")).toBe(980);
    expect(lerValor("")).toBeNull();
  });
});
