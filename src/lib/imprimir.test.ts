import { describe, expect, it } from "vitest";
import { cupomMensagemHtml, linhasMensagem } from "./imprimir";

const msg = "🍽️ *PEDIDO #CF1-250*\n\n╭────\n├ 👤 *CLIENTE*\n├ Tatiane";

describe("impressão igual ao WhatsApp", () => {
  it("mantém cada linha e emoji da mensagem, com *negrito*", () => {
    expect(linhasMensagem(msg)).toEqual(["🍽️ <b>PEDIDO #CF1-250</b>", "", "╭────", "├ 👤 <b>CLIENTE</b>", "├ Tatiane"]);
  });
  it("80mm tem margem de 6mm dos dois lados", () => {
    expect(cupomMensagemHtml("x", msg, 80)).toContain("padding:3mm 6mm 4mm 6mm");
  });
  it("58mm tem margem de 4mm dos dois lados", () => {
    expect(cupomMensagemHtml("x", msg, 58)).toContain("padding:3mm 4mm 4mm 4mm");
  });
});
