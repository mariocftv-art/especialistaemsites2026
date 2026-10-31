import { describe, expect, it } from "vitest";
import { aplicarExemplo, EXEMPLO_DO_MODELO, EXEMPLOS, fotoExemplo, siteExemploDoModelo } from "./exemplos";
import { MODELOS } from "./modelos";
import { pacote, profissaoDe } from "./profissao";
import type { SiteBundle } from "./tipos";

const fora = (c: string) => c !== "Doces e bebidas";

describe("cada modelo é o seu quadrado", () => {
  it("todo modelo fora de Doces tem o seu próprio exemplo (inclusive comida)", () => {
    const semExemplo = MODELOS.filter((m) => fora(m.categoria) && EXEMPLO_DO_MODELO[m.id] !== m.id);
    expect(semExemplo.map((m) => m.id)).toEqual([]);
  });
  it("nenhum exemplo repete nome, nicho ou foto de outro", () => {
    const es = Object.values(EXEMPLOS);
    expect(new Set(es.map((e) => e.nome)).size).toBe(es.length);
    expect(new Set(es.map((e) => e.nicho)).size).toBe(es.length);
    const fotos = es.flatMap((e) => [1, 2, 3].map((n) => fotoExemplo(e.id, n as 1 | 2 | 3)));
    expect(fotos.filter((f) => !f)).toEqual([]);
    expect(new Set(fotos).size).toBe(fotos.length);
  });
  it("Kids e Festa nunca viram pet; Pet Shop e Patas são diferentes", () => {
    expect(profissaoDe("Decoração de casamentos e eventos")).not.toBe("pet");
    expect(profissaoDe("Festa infantil")).not.toBe("pet");
    expect(profissaoDe("Loja de ração")).toBe("pet");
    expect(EXEMPLOS.kids.nome).not.toBe(EXEMPLOS.festa.nome);
    expect(EXEMPLOS.petshop.nome).not.toBe(EXEMPLOS.patas.nome);
  });
  it("Noite e Urbano não repetem a Moda", () => {
    expect(EXEMPLOS.noite.nome).not.toBe(EXEMPLOS.moda.nome);
    expect(EXEMPLOS.urbano.nome).not.toBe(EXEMPLOS.moda.nome);
  });
  it("textos do site vêm do próprio exemplo, não da marmita", () => {
    const base = { site: { id: "x", nome: "Marmitaria" }, produtos: [], fotos: [], avaliacoes: [], perguntas: [], textos: {}, promocoes: [] } as unknown as SiteBundle;
    const s = aplicarExemplo(base, "sushi").site;
    expect(pacote(s).tituloFinal).toBe("Itadakimasu");
    expect(pacote(aplicarExemplo(base, "kids").site).botao).toBe("Reservar data");
  });
  it("doces usam a confeitaria", () => {
    expect(siteExemploDoModelo("doce", "Doces e bebidas")).toBe("confeitaria-modelo");
  });
});
