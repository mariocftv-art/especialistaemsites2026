import { describe, expect, it } from "vitest";
import { formaVenda, rotuloForma, subtotal, textoQtd } from "./venda";

const feijao = { preco: 28, forma_venda: "fracionado" };
const maca = { preco: 13.99, forma_venda: "unidade_peso", peso_unidade_g: 150 };
const racao = { preco: 20, forma_venda: "quilo" };

describe("forma de venda", () => {
  it("fracionado: 100g/200g/500g/1kg de R$ 28,00/kg", () => {
    expect([100, 200, 500, 1000].map((g) => subtotal(feijao, g))).toEqual([2.8, 5.6, 14, 28]);
    expect(rotuloForma(feijao)).toBe("Fracionado");
  });
  it("quilo cobra por kg inteiro", () => {
    expect(subtotal(racao, 2)).toBe(40);
    expect(textoQtd(racao, 2)).toBe("2 kg");
  });
  it("unidade com peso aproximado calcula pelo peso médio", () => {
    expect(subtotal(maca, 2)).toBe(4.2);
    expect(textoQtd(maca, 3)).toBe("3 unidades (≈ 450 g)");
    expect(rotuloForma(maca)).toBe("Unidade");
  });
  it("sem escolha: kg vira quilo, resto unidade", () => {
    expect(formaVenda({ preco: 1, unidade: "kg" })).toBe("quilo");
    expect(formaVenda({ preco: 1 })).toBe("unidade");
    expect(subtotal({ preco: 7.99 }, 3)).toBeCloseTo(23.97);
  });
});
