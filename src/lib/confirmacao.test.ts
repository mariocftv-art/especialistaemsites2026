import { describe, expect, it } from "vitest";
import { confirmacaoValida } from "./confirmacao";

const agora = 1_800_000_000;
describe("confirmação do administrador", () => {
  it("aceita senha digitada há 5 minutos", () => expect(confirmacaoValida([{ method: "password", timestamp: agora - 300 }], agora)).toBe(true));
  it("recusa senha digitada há 16 minutos", () => expect(confirmacaoValida([{ method: "password", timestamp: agora - 960 }], agora)).toBe(false));
  it("recusa sessão sem senha (link ou outro login)", () => expect(confirmacaoValida([{ method: "oauth", timestamp: agora }], agora)).toBe(false));
  it("recusa sessão sem informação", () => expect(confirmacaoValida(undefined, agora)).toBe(false));
});
