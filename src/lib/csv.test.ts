import { describe, expect, it } from "vitest";
import { sugerir, lerCsv, lerPreco, lerUnidade, mapaInicial, montarPrevia } from "./csv";
import { dataVisivel, precoEfetivo, sufixoUnidade } from "./site/produto";

describe("preço", () => {
  it("aceita vírgula, ponto e R$", () => {
    expect(lerPreco("R$ 16,90")).toBe(16.9);
    expect(lerPreco("16.90")).toBe(16.9);
    expect(lerPreco("1.234,56")).toBe(1234.56);
    expect(lerPreco("1,234.56")).toBe(1234.56);
    expect(lerPreco("")).toBeNull();
    expect(lerPreco("abc")).toBeNaN();
  });
});

describe("csv", () => {
  it("separador ponto e vírgula e vírgula", () => {
    expect(lerCsv("a;b\n1;\"2,5\"")).toEqual([["a", "b"], ["1", "2,5"]]);
    expect(lerCsv("a,b\n1,2")).toEqual([["a", "b"], ["1", "2"]]);
    expect(lerCsv("a\tb\n1\t2")).toEqual([["a", "b"], ["1", "2"]]);
  });
  it("mapa reconhece colunas fora de ordem sem trocar preço por categoria", () => {
    const m = mapaInicial(["Categoria", "Valor", "Produto", "Preço promocional"]);
    expect(m.categoria).toBe(0); expect(m.preco).toBe(1); expect(m.nome).toBe(2); expect(m.preco_promocional).toBe(3);
  });
  it("prévia marca erros linha por linha e repetidos", () => {
    const l = lerCsv("nome;preço;categoria;unidade\nPão;16,90;Padaria;kg\n;5;Padaria;\nLeite;xx;Bebidas;\nBolo;10;;barril\nPão;3;Padaria;");
    const p = montarPrevia(l, mapaInicial(l[0]), ["Café"]);
    expect(p[0].erros).toEqual([]); expect(p[0].preco).toBe(16.9); expect(p[0].unidade).toBe("kg");
    expect(p[1].erros).toContain("Sem nome");
    expect(p[2].erros[0]).toMatch(/Preço inválido/);
    expect(p[3].erros[0]).toMatch(/^Unidade desconhecida: "barril"/); expect(p[3].origem).toBe("sem_certeza");
    expect(p[4].repetido).toBe(true);
  });
  it("subcategoria entra junto com a categoria, nunca inventada", () => {
    const l = lerCsv("nome;preço;categoria;subcategoria\nMaçã;5;Hortifruti;Frutas\nArroz;20;Mercearia;");
    const p = montarPrevia(l, mapaInicial(l[0]), []);
    expect(p[0].subcategoria).toBe("Frutas"); expect(p[1].subcategoria).toBeNull();
    expect(mapaInicial(l[0]).categoria).toBe(2);
  });
  it("unidade", () => { expect(lerUnidade("Quilo")).toBe("kg"); expect(lerUnidade("")).toBeNull(); });
});

describe("sugestão", () => {
  const ex = [
    { nome: "Banana prata", categoria: "Hortifruti", subcategoria: "Frutas" },
    { nome: "Cenoura", categoria: "Hortifruti", subcategoria: "Legumes" },
    { nome: "Picanha", categoria: "Açougue", subcategoria: "Carne bovina" },
    { nome: "Coxa de frango", categoria: "Açougue", subcategoria: "Frango" },
    { nome: "Ração para cães", categoria: "Rações", subcategoria: null },
  ];
  it("usa só categorias do site", () => {
    expect(sugerir("Banana nanica", "", ex)).toEqual({ categoria: "Hortifruti", subcategoria: "Frutas" });
    expect(sugerir("Peito de frango", "", ex)).toEqual({ categoria: "Açougue", subcategoria: "Frango" });
    expect(sugerir("Ração gatos", "", ex)?.categoria).toBe("Rações");
    expect(sugerir("Detergente", "", ex)).toBeNull();
  });
  it("categoria do arquivo vence a sugestão", () => {
    const l = lerCsv("nome;preço;categoria\nBanana;5;Promoções\nBanana;5;");
    const p = montarPrevia(l, mapaInicial(l[0]), ex);
    expect(p[0]).toMatchObject({ categoria: "Promoções", origem: "arquivo" });
    expect(p[1]).toMatchObject({ categoria: "Hortifruti", subcategoria: "Frutas", origem: "sugestao" });
  });
});

describe("produto", () => {
  it("promocional só quando preenchido", () => {
    expect(precoEfetivo({ preco: 10, preco_promocional: null })).toBe(10);
    expect(precoEfetivo({ preco: 10, preco_promocional: 8 })).toBe(8);
  });
  it("unidade e data", () => {
    expect(sufixoUnidade({ preco: 1, unidade: "kg" })).toBe(" / kg");
    expect(sufixoUnidade({ preco: 1 })).toBe("");
    expect(dataVisivel({ preco: 1, data_produto: "2026-10-30", mostrar_data: true })).toBe("30/10/2026");
    expect(dataVisivel({ preco: 1, data_produto: "2026-10-30", mostrar_data: false })).toBe("");
    expect(dataVisivel({ preco: 1, data_produto: null, mostrar_data: true })).toBe("");
  });
});

describe("lista do mercado (Rosa de Saron)", () => {
  const arq = "\uFEFFCategoria;Item;Quantidade;Unidade;Preco_Unitario_R$;Comprado (Sim/Nao);Observacao\n"
    + "Hortifruti;Alho Roxo;300;g;28;;R$ 28,00 por kg\n"
    + "Laticínios & Frios;Ovos Brancos;1;duzia;12.9;;\n"
    + "Mercearia;Arroz Agulhinha Tipo 1;1;kg;26.5;;Pacote 5kg\n"
    + "Limpeza;Sabão em pó;1;caixa;7,5;;\n";
  const l = lerCsv(arq);
  const m = mapaInicial(l[0]);
  const p = montarPrevia(l, m, []);
  it("lê com BOM e ponto e vírgula", () => { expect(l[0][0]).toBe("Categoria"); expect(p).toHaveLength(4); });
  it("Observacao vira descrição e Quantidade/Comprado não são usados", () => {
    expect(p[2].descricao).toBe("Pacote 5kg");
    expect(Object.values(m)).not.toContain(2);
    expect(Object.values(m)).not.toContain(5);
  });
  it("preço 26.5 vira 26,50 e 7,5 vira 7,50", () => { expect(p[2].preco).toBe(26.5); expect(p[3].preco).toBe(7.5); });
  it("dúzia e caixa são unidades aceitas", () => { expect(p[1].unidade).toBe("duzia"); expect(p[3].unidade).toBe("caixa"); expect(p.every((x) => !x.erros.length)).toBe(true); });
  it("preço por kg na observação mostra por kg", () => { expect(p[0].unidade).toBe("kg"); expect(p[0].preco).toBe(28); });
  it("categoria fica exatamente como no arquivo", () => { expect(p.map((x) => x.categoria)).toEqual(["Hortifruti", "Laticínios & Frios", "Mercearia", "Limpeza"]); });
  it("nome repetido é marcado", () => { expect(montarPrevia(l, m, ["alho roxo"])[0].repetido).toBe(true); });
});
