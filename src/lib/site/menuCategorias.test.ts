import { describe, it, expect } from "vitest";
import { Wrench, Dog, Store, Carrot, PawPrint, Hammer } from "lucide-react";
import { iconeDoSite, categoriasDaProfissao, MENUS } from "./menuCategorias";

describe("menu de categorias", () => {
  it("tem 6 modelos com nome", () => { expect(MENUS).toHaveLength(6); MENUS.forEach((m) => expect(m.nome.length).toBeGreaterThan(5)); });
  it("mecânica usa ferramenta e nunca ícone de comida", () => {
    expect(iconeDoSite({ nicho: "Mecânica" }, "Serviços")).toBe(Wrench);
    expect(iconeDoSite({ nicho: "Mecânica" }, "Hortifruti")).toBeNull();
  });
  it("pet shop usa cachorro e pata", () => {
    expect(iconeDoSite({ nicho: "Pet shop" }, "Cachorro")).toBe(Dog);
    expect(iconeDoSite({ nicho: "Pet shop" }, "Hotelzinho")).toBe(PawPrint);
  });
  it("pintura: martelinho com martelo", () => { expect(iconeDoSite({ nicho: "Pintura automotiva" }, "Martelinho de ouro")).toBe(Hammer); });
  it("mercado mantém os ícones da Rosa", () => {
    expect(iconeDoSite({ nicho: "Mercado" }, "Hortifruti")).toBe(Carrot);
    expect(iconeDoSite({ nicho: "Mercado" }, "Xyz")).toBe(Store);
  });
  it("escolha do dono vence e 'nenhum' tira o ícone", () => {
    expect(iconeDoSite({ nicho: "Mecânica", icones_categorias: { Serviços: "cachorro" } }, "Serviços")).toBe(Dog);
    expect(iconeDoSite({ nicho: "Mecânica", icones_categorias: { Serviços: "nenhum" } }, "Serviços")).toBeNull();
  });
  it("categorias de partida por profissão", () => {
    expect(categoriasDaProfissao("Mecânica").map((c) => c.categoria)).toContain("Peças");
    expect(categoriasDaProfissao("Pet shop").map((c) => c.categoria)).toContain("Banho e tosa");
  });
});
