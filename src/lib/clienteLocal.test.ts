import { expect, it } from "vitest";
import { CHAVE_CLIENTE_ROSA, lerClienteLocal, salvarClienteLocal } from "./clienteLocal";
it("salva e recupera somente nome e telefone da Rosa no aparelho", () => {
  const rows = new Map<string, string>();
  const storage = { getItem: (key: string) => rows.get(key) ?? null, setItem: (key: string, value: string) => { rows.set(key, value); } };
  salvarClienteLocal(storage, " Cliente Teste ", "(11) 99999-1234");
  expect(rows.get(CHAVE_CLIENTE_ROSA)).toBe('{"nome":"Cliente Teste","telefone":"(11) 99999-1234"}');
  expect(lerClienteLocal(storage)).toEqual({ nome: "Cliente Teste", telefone: "(11) 99999-1234" });
});
it("armazenamento indisponível não impede a compra", () => {
  expect(lerClienteLocal({ getItem: () => { throw Error("blocked"); } })).toBeNull();
  expect(() => salvarClienteLocal({ setItem: () => { throw Error("blocked"); } }, "Cliente Teste", "11999991234")).not.toThrow();
});