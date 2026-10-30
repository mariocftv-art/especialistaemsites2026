import { describe, expect, it } from "vitest";
import { limparTextosProfissao, pacote, profissaoDe } from "./profissao";

const tudo = (p: ReturnType<typeof pacote>) => JSON.stringify(p).toLowerCase();

describe("pacote por profissão", () => {
  it("pintura automotiva nunca usa texto de comida", () => {
    const p = pacote({ nicho: "Pintura automotiva" });
    expect(p.id).toBe("pintura");
    expect(tudo(p)).not.toMatch(/fome|prato|quentinho|cardápio/);
    expect(tudo(p)).toMatch(/polimento/);
  });
  it("mecânica fala de revisão e não de pedido de comida", () => {
    const p = pacote({ nicho: "Mecânica" });
    expect(p.id).toBe("mecanica");
    expect(tudo(p)).not.toMatch(/fome|prato|monte seu pedido|pet/);
  });
  it("pet shop fala de banho e tosa, sem comida nem oficina", () => {
    const p = pacote({ nicho: "Pet shop" });
    expect(p.id).toBe("pet");
    expect(tudo(p)).toMatch(/tosa/);
    expect(tudo(p)).not.toMatch(/fome|prato|oficina|revisão/);
  });
  it("marmitaria mantém o texto de comida", () => {
    expect(pacote({ nicho: "Marmitaria" }).tituloFinal).toBe("Bateu a fome?");
  });
  it("serviços sugerem agendamento", () => {
    expect(pacote({ nicho: "Pet shop" }).tipo).toBe("agendamento");
    expect(profissaoDe("", "Rafael Auto Painting")).toBe("pintura");
  });
  it("trocar de profissão apaga os textos da anterior e mantém os do cliente", () => {
    const r = limparTextosProfissao({ titulo_final: "Bateu a fome?", sobre: "Nossa história" });
    expect(r).toEqual({ sobre: "Nossa história" });
  });
});
