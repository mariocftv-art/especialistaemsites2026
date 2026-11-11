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

describe("qualquer profissão", () => {
  it("eletricista agenda visita", () => expect(pacote({ nicho: "Eletricista" }).botao).toBe("Agendar visita"));
  it("dentista agenda consulta", () => expect(pacote({ nicho: "Dentista" }).botao).toBe("Agendar consulta"));
  it("criador de IA pede orçamento", () => expect(pacote({ nicho: "Criador de IA" }).botao).toBe("Pedir orçamento"));
  it("nicho desconhecido usa o pacote da IA", () => expect(pacote({ nicho: "Tatuador", pacote_ia: { nicho: "Tatuador", botao: "Agendar sessão" } }).botao).toBe("Agendar sessão"));
  it("pacote da IA de outro nicho é ignorado", () => expect(pacote({ nicho: "Tatuador", tipo: "agendamento", pacote_ia: { nicho: "Padeiro", botao: "X" } }).botao).toBe("Agendar"));
  it("desconhecido nunca cai em comida", () => expect(pacote({ nicho: "Astrólogo" }).comida).toBe(false));
});

import { describe as d2, it as i2, expect as e2 } from "vitest";
import { pacote as pk2 } from "./profissao";
d2("mercado sem linguagem de restaurante", () => {
  i2("Rosa de Saron fala de mercado", () => {
    const p = pk2({ nicho: "Mercado, Mercearia, Padaria e Açougue" });
    e2(p.menu).toBe("Produtos");
    e2(p.tituloFinal).toBe("Fez a lista do mercado?");
    e2(p.textoFinal).toBe("Monte seu pedido e mande pelo WhatsApp. Pagamento na loja.");
    e2(JSON.stringify(p).toLowerCase()).not.toMatch(/fome|quentinho|cardápio|prato/);
  });
});
