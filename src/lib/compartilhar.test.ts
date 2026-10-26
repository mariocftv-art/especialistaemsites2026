import { describe, expect, it } from "vitest";
import { mensagemDemoCompleta, mensagemQuero, mensagemSite } from "./compartilhar";

describe("mensagens de compartilhar", () => {
  it("Quero um site assim leva o nome exato e o link daquele site", () => {
    const m = mensagemQuero("MF Auto Center", "Oficina", "https://x/demonstracao/1");
    expect(m).toContain("quero um site como o MF Auto Center. Pode me passar os valores e planos?");
    expect(m).toContain("https://x/demonstracao/1");
    expect(m).not.toContain("Confeitaria");
  });
  it("demonstração lista todos os sites e assina Link MR Store", () => {
    const m = mensagemDemoCompleta("T", "S", "https://x/demonstracao", [{ nome: "A", nicho: "a" }, { nome: "B", nicho: "b" }]);
    expect(m).toContain("✅ A — a");
    expect(m).toContain("✅ B — b");
    expect(m).toContain("https://x/demonstracao");
    expect(m.trim().endsWith("Link MR Store")).toBe(true);
    expect(m).not.toMatch(/[◆▸★➤]|R\$/);
  });
  it("envio de site leva o link daquele site", () => {
    expect(mensagemSite("Confeitaria Modelo", "Confeitaria", "", "https://x/s/confeitaria-modelo", "")).toContain("https://x/s/confeitaria-modelo");
  });
});
