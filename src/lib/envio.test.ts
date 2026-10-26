import { describe, expect, it } from "vitest";
import { erroNumero, linkDoSite, montarMensagem } from "./envio";

describe("envio", () => {
  it("link interno = base + /s/slug", () => expect(linkDoSite({ slug: "mf", tipo_card: "interno", url_externa: null }, "https://a.app/")).toBe("https://a.app/s/mf"));
  it("site externo usa endereço externo", () => expect(linkDoSite({ slug: "x", tipo_card: "externo", url_externa: "https://ext.com" }, "https://a.app")).toBe("https://ext.com"));
  it("substitui nome, link e agência", () => expect(montarMensagem("Oi {nome}, {link} — {{agencia}}", { nome: "Ana", link: "L", agencia: "Link MR" })).toBe("Oi Ana, L — Link MR"));
  it("troca [COLOCAR LINK DO SITE AQUI] pelo link", () => expect(montarMensagem("Acesse: [COLOCAR LINK DO SITE AQUI]", { nome: "", link: "https://x/s/a", agencia: "" })).toBe("Acesse: https://x/s/a"));
  it("sem lugar para o link, acrescenta no final", () => expect(montarMensagem("Oi", { nome: "", link: "L", agencia: "" })).toBe("Oi\n\n🌐 Seu site: L"));
  it("aceita 5511999999999", () => expect(erroNumero("5511999999999")).toBe(""));
  it("recusa número incompleto", () => expect(erroNumero("551199")).not.toBe(""));
  it("recusa letras", () => expect(erroNumero("55a1199999999")).not.toBe(""));
});

import { montarMensagem as mm } from "./envio";
describe("mensagem sempre completa", () => {
  it("acrescenta saudação, link e agência quando o modelo não tem", () => {
    const r = mm("Seu site ficou pronto.", { nome: "Ana", link: "https://x.app/s/a", agencia: "Link MR Store" });
    expect(r.startsWith("Olá, Ana! 👋")).toBe(true);
    expect(r).toContain("🌐 Seu site: https://x.app/s/a");
    expect(r.endsWith("✨ Link MR Store")).toBe(true);
  });
});
