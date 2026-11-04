import { describe, expect, it } from "vitest";
import { mensagemDemoCompleta, mensagemQuero, mensagemSite } from "./compartilhar";

describe("mensagens de compartilhar", () => {
  it("Quero um site assim leva o nome exato e o link daquele site", () => {
    const m = mensagemQuero("MF Auto Center", "Oficina", "https://x/demonstracao/1");
    expect(m).toContain("quero um site como o MF Auto Center. Pode me passar os valores e planos?");
    expect(m).toContain("https://x/demonstracao/1");
    expect(m).not.toContain("Confeitaria");
  });
  it("demonstração usa a mensagem nova aprovada, com link rotulado", () => {
    const m = mensagemDemoCompleta("https://x/demonstracao");
    expect(m.startsWith("🌐 Link MR Store — Especialista em Sites")).toBe(true);
    expect(m).toContain("🔗 Ver a Demonstração da Link MR Store:\nhttps://x/demonstracao");
    expect(m).toContain("💬 Gostou? Chama no WhatsApp e a gente cria o seu, do seu jeito.");
    expect(m.trim().endsWith("— Link MR Store · Especialista em Sites")).toBe(true);
    expect(m).not.toContain("Veja os sites prontos da Link MR Store e escolha o modelo");
    expect(m).not.toMatch(/R\$/);
  });
  it("envio de site leva o link daquele site", () => {
    expect(mensagemSite("Confeitaria Modelo", "Confeitaria", "", "https://x/s/confeitaria-modelo", "")).toContain("https://x/s/confeitaria-modelo");
  });
});

import { describe as d2, it as i2, expect as e2 } from "vitest";
d2("mensagemSite sem boas-vindas", () => {
  i2("traz só nome, segmento, página e fecho", () => {
    const m = mensagemSite("Rosa de Saron", "Mercado, Mercearia, Padaria e Açougue", "Bem-vindo ao Rosa de Saron! Escolha por categoria", "https://especialistaemsites2026.lovable.app/s/rosa-de-saron");
    e2(m).toBe("🌐 *Rosa de Saron*\n📝 Mercado, Mercearia, Padaria e Açougue\n\n🔗 Ver o site da Rosa de Saron:\nhttps://especialistaemsites2026.lovable.app/s/rosa-de-saron\n\n🌎 Site: https://especialistaemsites2026.lovable.app/s/rosa-de-saron\n\nAbra a página para ver todos os detalhes e garantir o seu.\n— Link MR Store · Especialista em Sites");
  });
});
