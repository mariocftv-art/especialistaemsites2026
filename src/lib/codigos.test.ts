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

describe("QR do pedido DEMO-59AN2L", () => {
  it("leva itens, preços, total real, pagamento e entrega", () => {
    const t = textoQr("MR Segurança Máxima", { codigo: "DEMO-59AN2L", ag: false, total: "R$ 1.039,80", extra: ["Retirada no local", "Pagamento: Pix"], itens: [
      { nome: "Câmera Bullet Aitek FHD 2MP", qtd: 2, preco: 189.9, subtotal: 379.8 },
      { nome: "Câmera Bullet Colorida SIGMA", qtd: 2, preco: 330, subtotal: 660 },
    ] });
    expect(t).toContain("PEDIDO #DEMO-59AN2L");
    expect(t).toMatch(/2x \| unit R\$\s189,90 \| total R\$\s379,80/);
    expect(t).toMatch(/2x \| unit R\$\s330,00 \| total R\$\s660,00/);
    expect(t).toContain("TOTAL: R$ 1.039,80");
    expect(t).toContain("Pagamento: Pix");
    expect(t).toContain("Retirada no local");
  });
});

import { blocoCodigos as bloco2, semCodigo as sem2 } from "./codigos";
import { cupomHtml } from "./imprimir";
describe("modos do código de barras", () => {
  const p = { codigo: "ABC123", ag: false, total: "R$ 10,00", extra: [], itens: [{ nome: "Leite", qtd: 1, preco: 5, ean: "7891000100103" }, { nome: "Pão", qtd: 1, preco: 5 }] };
  it("desligado: só QR", () => { const h = bloco2("L", p, 80, "off"); expect(h).not.toContain(">ABC123<"); expect(h).not.toContain("7891000100103"); });
  it("compra e total: número do pedido", () => { expect(bloco2("L", p, 58, "pedido")).toContain(">ABC123<"); });
  it("cada produto: código real e nunca inventado", () => { const h = bloco2("L", p, 80, "produto"); expect(h).toContain(">7891000100103<"); expect(h).toContain("sem código cadastrado"); expect(sem2(p)).toEqual(["Pão"]); });
  it("Rosa: no térmico 58mm, item sem código mantém nome e valor apenas na lista de itens", () => {
    const extra = bloco2("Rosa de Saron", p, 58, "produto", true);
    const recibo = cupomHtml("Rosa de Saron", p, 58, extra);
    expect(extra).not.toContain("Pão");
    expect(recibo.match(/Pão/g)).toHaveLength(1);
    expect(recibo).toContain("R$&nbsp;5,00".replace("&nbsp;", "\u00a0"));
    expect(recibo).not.toContain("sem código cadastrado");
    expect(extra).toContain(">7891000100103<");
    expect(extra.match(/<svg/g)).toHaveLength(2);
    expect(sem2(p)).toEqual(["Pão"]);
  });
});
