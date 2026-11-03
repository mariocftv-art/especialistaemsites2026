import type { ProfissaoId } from "./profissao";

/** Abas específicas que o editor pode mostrar. As comuns ficam em todo site. */
export type AbaEspecifica =
  | "produtos" | "servicos" | "categorias" | "promocoes" | "colecoes" | "sabores"
  | "pedidos" | "agendamentos" | "impressao" | "galeria" | "antes_depois"
  | "convenios" | "equipe" | "diferenciais" | "instagram" | "depoimentos" | "orcamentos";

/** Abas de loja de comida: nunca aparecem em site que não é de comida. */
export const ABAS_COMIDA: AbaEspecifica[] = ["sabores", "colecoes", "promocoes", "impressao"];

type Item = [AbaEspecifica, string];
const S = (r = "Serviços"): Item => ["servicos", r];
const AG = (r = "Agendamentos"): Item => ["agendamentos", r];
const DEP: Item = ["depoimentos", "Depoimentos"];
const DIF: Item = ["diferenciais", "Diferenciais"];
const INSTA: Item = ["instagram", "Instagram"];
const GAL = (r = "Galeria"): Item => ["galeria", r];
const AD: Item = ["antes_depois", "Antes e depois"];
const LOJA: Item[] = [["produtos", "Produtos e Importar CSV"], ["categorias", "Categorias e subcategorias"], ["promocoes", "Promoções do Dia"], ["pedidos", "Pedidos"], ["impressao", "Impressão térmica"]];

const MAPA: Record<ProfissaoId, Item[]> = {
  comida: [["produtos", "Cardápio e Importar CSV"], ["categorias", "Categorias e subcategorias"], ["promocoes", "Promoções do Dia"], ["colecoes", "Coleções e regras de pedido"], ["pedidos", "Pedidos"], ["impressao", "Impressão térmica"], DIF, INSTA, DEP],
  confeitaria: [["produtos", "Doces e Importar CSV"], ["categorias", "Categorias e subcategorias"], ["promocoes", "Promoções do Dia"], ["colecoes", "Coleções e regras de pedido"], ["sabores", "Sabores e recheios"], ["pedidos", "Encomendas"], ["impressao", "Impressão térmica"], DIF, INSTA, DEP],
  mercado: [...LOJA, ["colecoes", "Coleções e regras de pedido"], DIF, INSTA, DEP],
  loja: [["produtos", "Produtos e Importar CSV"], ["categorias", "Categorias e subcategorias"], ["pedidos", "Pedidos"], DIF, INSTA, DEP],
  pet: [["produtos", "Produtos e Importar CSV"], ["categorias", "Categorias"], S("Serviços (banho, tosa)"), ["pedidos", "Pedidos e agendamentos"], GAL("Fotos dos pets"), INSTA, DEP],
  mecanica: [S(), AG(), GAL(), AD, DIF, DEP],
  pintura: [S(), AG(), GAL(), AD, DIF, DEP],
  dentista: [S("Tratamentos"), AG("Consultas agendadas"), ["convenios", "Convênios"], ["equipe", "Equipe"], AD, DEP],
  beleza: [S(), AG(), ["equipe", "Equipe"], GAL(), AD, INSTA, DEP],
  eletricista: [S(), AG("Visitas agendadas"), GAL("Serviços feitos"), DIF, DEP],
  encanador: [S(), AG("Visitas agendadas"), GAL("Serviços feitos"), DIF, DEP],
  servico: [S(), AG(), GAL(), DIF, DEP],
  criador_ia: [S(), AG("Pedidos de orçamento"), GAL("Portfólio"), INSTA, DEP],
  seguranca: [["produtos", "Produtos e Importar CSV"], ["categorias", "Categorias"], S("Serviços de instalação"), ["orcamentos", "Orçamentos"], ["pedidos", "Pedidos e visitas"], GAL("Trabalhos realizados"), DIF, DEP],
  design: [S(), AG("Pedidos de orçamento"), GAL("Portfólio"), INSTA, DEP],
};

/** Grupo de abas específicas da profissão (rótulo + itens). */
export function abasDaProfissao(id: ProfissaoId): { grupo: string; itens: Item[] } {
  const itens = MAPA[id];
  const grupo = ["comida", "confeitaria", "mercado", "loja"].includes(id) ? "Loja" : id === "pet" ? "Pet shop" : id === "dentista" ? "Consultório" : "Serviços";
  return { grupo, itens };
}
