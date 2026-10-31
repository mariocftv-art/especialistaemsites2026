import { describe, it, expect } from "vitest";
import { textoQr, code128 } from "./codigos";

const p = { codigo: "RdS1-250", ag: false, total: "R$ 40,98", extra: [], quando: "31/10/2026 08:30",
  itens: [{ nome: "Alcatra KG", qtd: 500, preco: 62.99, qtdTxt: "500 g · R$ 62,99/kg", subtotal: 31.5 }, { nome: "Leite", qtd: 2, preco: 4.74, subtotal: 9.48 }] };

describe("QR da compra", () => {
  it("carrega loja, pedido, data, cada item com peso/qtd, unitário, total do item e total", () => {
    const t = textoQr("Rosa de Saron", p);
    expect(t).toContain("Rosa de Saron");
    expect(t).toContain("PEDIDO #RdS1-250");
    expect(t).toContain("DATA: 31/10/2026 08:30");
    expect(t).toContain("Alcatra KG | 500 g - R$ 62,99/kg | unit R$ 62,99 | total R$ 31,50");
    expect(t).toContain("Leite | 2x | unit R$ 4,74 | total R$ 9,48");
    expect(t).toContain("TOTAL: R$ 40,98");
  });
});
describe("Code 128", () => {
  it("começa em Start B, termina em Stop e tem checksum certo", () => {
    const v = code128("AB");
    expect(v[0]).toBe(104);
    expect(v.at(-1)).toBe(106);
    expect(v.at(-2)).toBe((104 + 33 * 1 + 34 * 2) % 103);
  });
});
