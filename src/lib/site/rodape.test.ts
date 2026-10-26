import { describe, expect, it } from "vitest";
import { linhaCopyright } from "./rodape";
describe("copyright do rodapé", () => {
  it("usa o nome do site e o ano atual", () => {
    expect(linhaCopyright("Rosa de Saron", new Date("2026-10-26T12:00:00Z"))).toBe("© 2026 Rosa de Saron — Todos os direitos reservados");
  });
  it("vira o ano sozinho no fuso de São Paulo", () => {
    expect(linhaCopyright("X", new Date("2027-01-01T02:00:00Z"))).toBe("© 2026 X — Todos os direitos reservados");
    expect(linhaCopyright("X", new Date("2027-01-01T04:00:00Z"))).toBe("© 2027 X — Todos os direitos reservados");
  });
  it("sem nome não mostra a linha", () => { expect(linhaCopyright("  ")).toBeNull(); });
});
