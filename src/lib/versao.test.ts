import { describe, expect, it } from "vitest";
import { ERRO_VERSAO, podeRecarregar, SCRIPT_VERSAO, JANELA_MS } from "./versao";

describe("recuperação após nova publicação", () => {
  it("reconhece o erro de arquivo antigo do vídeo do dono", () => {
    expect(ERRO_VERSAO.test("Failed to fetch dynamically imported module: https://especialistaemsites2026.lovable.app/assets/s_slug-BvhsCOqW.js")).toBe(true);
    expect(ERRO_VERSAO.test("Site não encontrado")).toBe(false);
  });
  it("recarrega no máximo 2 vezes por minuto (sem loop infinito)", () => {
    const agora = 1_000_000;
    expect(podeRecarregar([], agora)).toBe(true);
    expect(podeRecarregar([agora - 1000], agora)).toBe(true);
    expect(podeRecarregar([agora - 2000, agora - 1000], agora)).toBe(false);
    expect(podeRecarregar([agora - JANELA_MS - 1, agora - JANELA_MS - 2], agora)).toBe(true);
  });
  it("o script do cabeçalho é JavaScript válido", () => {
    expect(() => new Function(SCRIPT_VERSAO)).not.toThrow();
  });
});
