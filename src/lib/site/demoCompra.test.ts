import { describe, expect, it } from "vitest";
import { codigoDemo, destinoDemo, mensagemDemo } from "./demoCompra";
import { trioDaLogo } from "@/lib/demoMarca";

describe("compra de teste da demonstração", () => {
  it("usa número DEMO-XXXXXX, nunca MRE-", () => {
    const c = codigoDemo();
    expect(c).toMatch(/^DEMO-[A-Z0-9]{6}$/);
  });
  it("mensagem começa com DEMONSTRAÇÃO — NÃO É COMPRA REAL", () => {
    const m = mensagemDemo("PEDIDO #DEMO-ABC123");
    expect(m.split("\n")[0]).toContain("DEMONSTRAÇÃO — NÃO É COMPRA REAL");
    expect(m).toContain("PEDIDO #DEMO-ABC123");
  });
  it("vai para o WhatsApp digitado pela pessoa, sem número não envia", () => {
    expect(destinoDemo("(11) 98888-7777")).toBe("11988887777");
    expect(destinoDemo("123")).toBe("");
  });
  it("cores da logo: usa as cores da logo e completa logo de uma cor só", () => {
    expect(trioDaLogo(["#d02020", "#f0c020"])).toEqual({ c1: "#d02020", c3: "#f0c020", c2: expect.any(String) });
    const t = trioDaLogo(["#d4af37"]);
    expect(t?.c1).toBe("#d4af37");
    expect(trioDaLogo([])).toBeNull();
  });
});
