import { describe, expect, it } from "vitest";
import { abasDaProfissao, ABAS_COMIDA } from "./abas";
import type { ProfissaoId } from "./profissao";

const chaves = (id: ProfissaoId) => abasDaProfissao(id).itens.map(([k]) => k);
const NAO_COMIDA: ProfissaoId[] = ["pet", "mecanica", "pintura", "beleza", "servico", "eletricista", "encanador", "dentista", "criador_ia", "design"];

describe("abas por profissão", () => {
  it("nenhuma aba de comida em site que não é de comida", () => {
    for (const id of NAO_COMIDA) for (const k of ABAS_COMIDA) expect(chaves(id)).not.toContain(k);
  });
  it("oficina: serviços, agendamentos, galeria, antes e depois, depoimentos", () => {
    expect(chaves("pintura")).toEqual(expect.arrayContaining(["servicos", "agendamentos", "galeria", "antes_depois", "depoimentos"]));
    expect(chaves("pintura")).not.toContain("produtos");
  });
  it("dentista: serviços, agendamentos, convênios, equipe, depoimentos", () => {
    expect(chaves("dentista")).toEqual(expect.arrayContaining(["servicos", "agendamentos", "convenios", "equipe", "depoimentos"]));
  });
  it("pet shop: produtos com CSV, categorias, serviços, pedidos, depoimentos", () => {
    expect(chaves("pet")).toEqual(expect.arrayContaining(["produtos", "categorias", "servicos", "pedidos", "depoimentos"]));
  });
  it("mercado mantém as abas de loja", () => {
    expect(chaves("mercado")).toEqual(expect.arrayContaining(["produtos", "categorias", "promocoes", "pedidos", "impressao"]));
  });
});

import { marcaDaProfissao } from "./profissao";
describe("slogan e descrição por profissão", () => {
  it("cada profissão traz o seu, sem texto de comida fora de comida", () => {
    expect(marcaDaProfissao("dentista").slogan).toMatch(/sorriso/i);
    expect(marcaDaProfissao("pet shop").descricao).toMatch(/pet/i);
    expect(marcaDaProfissao("pintura automotiva").descricao).not.toMatch(/prato|comida/i);
  });
});
