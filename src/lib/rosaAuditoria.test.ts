import { expect, it } from "vitest";
import { mensagemSemPratoRosa } from "./rosaAuditoria";
it("remove o prato apenas dos cabeçalhos da Rosa, inclusive pedidos antigos", () => {
  const msg = "🍽️ *PEDIDO #RS1*\nQueijo Prato\nPano de prato\n🍽️ *ROSA DE SARON*";
  expect(mensagemSemPratoRosa("Rosa de Saron", msg)).toBe("*PEDIDO #RS1*\nQueijo Prato\nPano de prato\n*ROSA DE SARON*");
  expect(mensagemSemPratoRosa("MR Segurança Máxima", msg)).toBe(msg);
});