import { describe, it, expect } from "vitest";
import { faixaFiltro } from "./filtroPedidos";
const agora = new Date("2026-11-05T23:30:00Z"); // 20:30 em São Paulo
describe("filtro de pedidos", () => {
  it("últimos 10 dias inclui hoje e volta até 27/10 às 00h de SP", () => {
    expect(faixaFiltro({ modo: "dias", dias: 10 }, agora)).toEqual({ de: "2026-10-27T03:00:00.000Z", ate: null });
  });
  it("um dia pega das 00h às 24h de SP", () => {
    expect(faixaFiltro({ modo: "dia", dia: "2026-11-01" }, agora)).toEqual({ de: "2026-11-01T03:00:00.000Z", ate: "2026-11-02T03:00:00.000Z" });
  });
  it("período inclui o último dia inteiro", () => {
    expect(faixaFiltro({ modo: "periodo", de: "2026-11-01", ate: "2026-11-03" }, agora).ate).toBe("2026-11-04T03:00:00.000Z");
  });
});
