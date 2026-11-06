import { describe, it, expect } from "vitest";
import { codigoDemoUnico, dataDemo } from "./demoPedidos";
describe("pedidos de teste", () => {
  it("data ISO vira 05/11/2026, 20:20 (São Paulo)", () => {
    expect(dataDemo("2026-11-05T23:20:00Z")).toBe("05/11/2026, 20:20");
  });
  it("data já em português fica igual", () => expect(dataDemo("05/11/2026, 23:20")).toBe("05/11/2026, 23:20"));
  it("número repetido gera outro", () => {
    const seq = ["DEMO-59AN2L", "DEMO-59AN2L", "DEMO-XYZ234"];
    expect(codigoDemoUnico(["DEMO-59AN2L"], () => seq.shift()!)).toBe("DEMO-XYZ234");
  });
});
