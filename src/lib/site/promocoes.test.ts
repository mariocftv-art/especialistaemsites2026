import { describe, expect, it } from "vitest";
import { aplicarPromocoes, diferenca, promocoesAtivas, type Promocao } from "./promocoes";

const prod = [{ nome: "Alcatra KG", preco: 62.99, preco_promocional: null }, { nome: "Pão", preco: 1, preco_promocional: null }];
const pr = (x: Partial<Promocao>): Promocao => ({ id: "1", produto_nome: "alcatra kg", preco_promo: 49.9, mensagem: "Só hoje!", inicio: "2026-10-30", fim: "2026-10-30", ativa: true, ...x });

describe("promoções do dia", () => {
  it("aplica o valor de promoção só no dia", () => {
    expect(aplicarPromocoes(prod, [pr({})], "2026-10-30")[0].preco_promocional).toBe(49.9);
  });
  it("volta sozinho para o valor real quando acaba", () => {
    expect(aplicarPromocoes(prod, [pr({})], "2026-10-31")[0].preco_promocional).toBeNull();
  });
  it("desligada não vale", () => {
    expect(promocoesAtivas(prod, [pr({ ativa: false })], "2026-10-30")).toHaveLength(0);
  });
  it("promoção maior que o valor real não vale", () => {
    expect(promocoesAtivas(prod, [pr({ preco_promo: 70 })], "2026-10-30")).toHaveLength(0);
  });
  it("não muda o valor real", () => {
    expect(aplicarPromocoes(prod, [pr({})], "2026-10-30")[0].preco).toBe(62.99);
  });
  it("calcula a diferença", () => {
    expect(diferenca(62.99, 49.9)).toEqual({ valor: 13.09, pct: 21 });
  });
});
