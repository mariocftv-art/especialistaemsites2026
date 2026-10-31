import { describe, expect, it } from "vitest";
import { EXEMPLO_DO_MODELO, EXEMPLOS, siteExemploDoModelo } from "./exemplos";
import { MODELOS } from "./modelos";

describe("exemplo de cada modelo", () => {
  it("Oficina, Odonto e Pet Shop mostram a própria profissão, nunca comida", () => {
    expect(EXEMPLO_DO_MODELO.oficina).toBe("oficina");
    expect(EXEMPLO_DO_MODELO.odonto).toBe("dentista");
    expect(EXEMPLO_DO_MODELO.petshop).toBe("pet");
  });
  it("todo modelo fora de Comida/Doces tem exemplo de profissão", () => {
    const semExemplo = MODELOS.filter((m) => m.categoria !== "Comida" && m.categoria !== "Doces e bebidas" && !EXEMPLO_DO_MODELO[m.id]);
    expect(semExemplo.map((m) => m.id)).toEqual([]);
  });
  it("todo exemplo apontado existe", () => {
    for (const e of Object.values(EXEMPLO_DO_MODELO)) expect(EXEMPLOS[e]).toBeDefined();
  });
  it("doces usam a confeitaria, comida usa a marmitaria", () => {
    expect(siteExemploDoModelo("doce", "Doces e bebidas")).toBe("confeitaria-modelo");
    expect(siteExemploDoModelo("brasa", "Comida")).toBe("marmitaria-modelo");
  });
});
