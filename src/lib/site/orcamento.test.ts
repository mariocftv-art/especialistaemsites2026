import { describe, expect, it } from "vitest";
import { totalGeral, totalItem, mensagemOrcamento } from "./orcamento";
import { linhaCopyright } from "./rodape";
import { gerarCodigo } from "./pedido";
import { pacote } from "./profissao";
import { abasDaProfissao } from "./abas";

describe("orçamento", () => {
  it("total da linha = qtd × unitário menos desconto", () => {
    expect(totalItem({ nome: "Câmera", qtd: 4, unit: 130, desconto: 0, tipo: "servico" })).toBe(520);
    expect(totalItem({ nome: "HD", qtd: 2, unit: 1180, desconto: 10, tipo: "produto" })).toBe(2124);
  });
  it("total geral soma as linhas", () => {
    expect(totalGeral([
      { nome: "Dome", qtd: 2, unit: 353, desconto: 0, tipo: "produto" },
      { nome: "Instalação", qtd: 2, unit: 130, desconto: 0, tipo: "servico" },
    ])).toBe(966);
  });
  it("mensagem sem assinatura nunca diz que está assinado", () => {
    const m = mensagemOrcamento({ nome: "MR Segurança Máxima" }, { codigo: "ORC-1", cliente_nome: "João Silva", itens: [], assinado_em: null }, "https://x");
    expect(m).toContain("sem assinatura");
    expect(m).not.toContain("Assinado em");
  });
});

describe("site de segurança", () => {
  it("rodapé com ano de início mostra 2011–ano atual", () => {
    expect(linhaCopyright("MR Segurança Máxima", new Date("2026-06-01T12:00:00Z"), 2011)).toBe("© 2011–2026 MR Segurança Máxima — Todos os direitos reservados");
  });
  it("prefixo MRE- gera código MRE-XXXXXX", () => {
    expect(gerarCodigo({ slug: "mr", nome: "MR", prefixo_pedido: "MRE-" })).toMatch(/^MRE-[A-Z0-9]{6}$/);
  });
  it("nicho segurança eletrônica não usa textos nem abas de comida", () => {
    const p = pacote({ nicho: "Segurança eletrônica", tipo: "pedido" });
    expect(p.id).toBe("seguranca");
    expect(p.comida).toBe(false);
    expect(abasDaProfissao("seguranca").itens.map(([k]) => k)).toContain("orcamentos");
    expect(abasDaProfissao("seguranca").itens.map(([k]) => k)).not.toContain("sabores");
  });
});
