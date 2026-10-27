import { describe, it, expect } from "vitest";
import { alvoPedido, textoAlvo } from "./horario";
const rosa = { "1": ["06:00", "20:30"] as [string, string] };
// 2026-11-02 is a Monday. Times are São Paulo (UTC-3).
const sp = (iso: string) => new Date(iso + "-03:00");
describe("alvoPedido", () => {
  it("open Monday 10h = today", () => expect(textoAlvo(alvoPedido(rosa, true, sp("2026-11-02T10:00:00")))).toBe("Pedido para hoje"));
  it("last minutes before close = next open day", () => expect(alvoPedido(rosa, true, sp("2026-11-02T20:25:00")).encomenda).toBe(true));
  it("after close with unconfirmed Tuesday = no invented date", () => expect(textoAlvo(alvoPedido(rosa, true, sp("2026-11-02T21:00:00")))).toBe("Pedido para o próximo dia de abertura"));
  it("full week closed at night = tomorrow's date", () => {
    const h = Object.fromEntries([0,1,2,3,4,5,6].map((d) => [String(d), ["08:00", "18:00"]])) as never;
    expect(textoAlvo(alvoPedido(h, true, sp("2026-11-02T19:00:00")))).toBe("Pedido para o próximo dia de abertura, terça, 03/11, a partir das 08h");
  });
  it("never fixed to Monday", () => expect(textoAlvo(alvoPedido(rosa, true, sp("2026-10-27T18:00:00")))).not.toMatch(/segunda/));
});
