import { describe, expect, it } from "vitest";
import { linhasFoto, servicosAPartir } from "./servico";

describe("serviços de agendamento", () => {
  it("valor colocado vira 'a partir de'", () => {
    expect(servicosAPartir("agendamento", [{ preco: 350, a_partir_de: false }])[0].a_partir_de).toBe(true);
  });
  it("sem valor continua sem 'a partir de' (Sob consulta)", () => {
    expect(servicosAPartir("agendamento", [{ preco: 0, a_partir_de: false }])[0].a_partir_de).toBe(false);
  });
  it("loja de pedido não muda", () => {
    expect(servicosAPartir("pedido", [{ preco: 10, a_partir_de: false }])[0].a_partir_de).toBe(false);
  });
  it("sem foto não acrescenta nada", () => {
    expect(linhasFoto(null)).toEqual([]);
  });
});
