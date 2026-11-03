import {
  Apple, Baby, Bath, Bean, Beef, Beer, BatteryFull, Bone, Brain, Brush, Bot, Cable, Candy, CakeSlice, Car, CarFront, Carrot, Cat, CircleDot, Coffee, Cookie, Croissant, CupSoda, Dessert, Dog, Droplets, Drumstick, Fan, Flame, Footprints, Gauge, Hammer, House, IceCreamCone, Image, LeafyGreen, Lightbulb, Martini, Milk, Package, Paintbrush, PaintBucket, Palette, PawPrint, PenTool, Pill, Plug, Popcorn, Sandwich, Scissors, Settings, ShowerHead, Shirt, ShoppingBasket, Smile, Snowflake, Soup, Sparkles, SprayCan, Stethoscope, Store, Syringe, Trash2, Utensils, Video, Wand2, Wheat, Wind, Wine, Wrench, Zap, Cog, Hand, Heart, ToyBrick, Waves, Bubbles, ShieldCheck, Sun, Layers, Cpu, Megaphone, Type, Gem, Camera, Crown,
  type LucideIcon,
} from "lucide-react";
import { profissaoDe, type ProfissaoId } from "./profissao";
import type { Estrutura } from "./ordem";

/** Os 6 modelos de menu de categorias. null (sem escolha) = faixa de botões antiga. */
export type ModoMenu = "linha" | "grade" | "lateral" | "suspensa" | "abas" | "misto";
export const MENUS: { id: ModoMenu; nome: string; desc: string }[] = [
  { id: "linha", nome: "Modelo 1 — Uma linha rolando para o lado", desc: "Categorias numa linha e subcategorias em outra, rolando para o lado, com seta. Estilo iFood / Mercado Livre." },
  { id: "grade", nome: "Modelo 2 — Ícones em grade", desc: "Tudo à vista em quadrados com ícone. Tocou, a subpasta abre na mesma grade, com Voltar para categorias." },
  { id: "lateral", nome: "Modelo 3 — Menu lateral que abre", desc: "Um botão Categorias no topo abre uma lista vertical com as subcategorias embaixo de cada categoria." },
  { id: "suspensa", nome: "Modelo 4 — Barra única com lista suspensa", desc: "Uma barra só com as categorias. Tocou, abre a lista só das subcategorias daquela categoria." },
  { id: "abas", nome: "Modelo 5 — Abas grandes", desc: "A categoria escolhida fica grande, em destaque, com as subcategorias em chips embaixo." },
  { id: "misto", nome: "Modelo 6 — Lateral no computador, linha no celular", desc: "No computador, menu à esquerda e produtos à direita. No celular, vira o Modelo 1." },
];
export const ehModoMenu = (v: unknown): v is ModoMenu => MENUS.some((m) => m.id === v);

/** Ícones que o dono pode escolher no editor (nome → ícone). */
export const ICONES: Record<string, LucideIcon> = {
  ferramenta: Wrench, engrenagem: Cog, carro: Car, "carro-frente": CarFront, pneu: CircleDot, painel: Gauge, bateria: BatteryFull, oleo: Droplets, martelo: Hammer, configuracao: Settings,
  pistola: SprayCan, pincel: Paintbrush, tinta: PaintBucket, polimento: Sparkles, brilho: Sun, protecao: ShieldCheck, camadas: Layers,
  cachorro: Dog, gato: Cat, pata: PawPrint, osso: Bone, banho: Bath, tesoura: Scissors, brinquedo: ToyBrick, coracao: Heart, remedio: Pill, vacina: Syringe,
  dente: Smile, estetoscopio: Stethoscope,
  raio: Zap, tomada: Plug, cabo: Cable, lampada: Lightbulb, ventilador: Fan, ar: Snowflake,
  chuveiro: ShowerHead, agua: Droplets, ondas: Waves, bolhas: Bubbles,
  robo: Bot, cerebro: Brain, varinha: Wand2, chip: Cpu, video: Video, imagem: Image, camera: Camera,
  caneta: PenTool, paleta: Palette, letra: Type, megafone: Megaphone, joia: Gem, coroa: Crown, mao: Hand,
  cesta: ShoppingBasket, fruta: Apple, cenoura: Carrot, folha: LeafyGreen, pao: Croissant, frios: Sandwich, carne: Beef, frango: Drumstick, fogo: Flame,
  feijao: Bean, sopa: Soup, trigo: Wheat, pacote: Package, cafe: Coffee, biscoito: Cookie, sobremesa: Dessert, bolo: CakeSlice, leite: Milk, gelo: Snowflake, sorvete: IceCreamCone,
  refrigerante: CupSoda, cerveja: Beer, vinho: Wine, drink: Martini, doce: Candy, pipoca: Popcorn, bebe: Baby, vento: Wind, roupa: Shirt, talher: Utensils, casa: House, lixo: Trash2,
  pincel2: Brush, calcado: Footprints, loja: Store,
};
export const NOMES_ICONES: Record<string, string> = Object.fromEntries(Object.keys(ICONES).map((k) => [k, k.replace(/-/g, " ").replace(/2$/, "")]));

const sa = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
type Regra = [RegExp, LucideIcon];

/** Regras por profissão: só valem no site daquela profissão. */
const POR_PROFISSAO: Partial<Record<ProfissaoId, Regra[]>> = {
  seguranca: [[/oferta|kit/, Gem], [/camera|cftv/, Camera], [/dvr|nvr|gravador|hd\b/, Video], [/cerca/, Zap], [/alarme|sensor/, ShieldCheck], [/interfone|porteiro/, House], [/cabo|conector|acessor|fonte/, Cable], [/instala|servic|manutenc/, Wrench]],
  mecanica: [[/revis/, Settings], [/pneu|roda|alinhament|balancead/, CircleDot], [/oleo|lubrific|fluido/, Droplets], [/freio/, Gauge], [/suspens|amortec/, Cog], [/motor/, Cog], [/eletric|bateria/, BatteryFull], [/injec|diagnost|scanner/, Gauge], [/ar condicionado|ar-condicionado|climatiz/, Snowflake], [/escapament/, Wind], [/peca|acessor/, Package], [/servic|mecanic|manutenc|conserto|reparo/, Wrench], [/carro|veicul|automo/, Car]],
  pintura: [[/martelinho|funilaria|lanternag/, Hammer], [/polim|cristaliz|espelham/, Sparkles], [/vitrific|protec|ppf|pelicul/, ShieldCheck], [/envelop|adesiv/, Layers], [/retoque|reparo|risco/, Paintbrush], [/pintura|verniz|tinta/, SprayCan], [/lavag|higieniz|estetica/, Droplets], [/farol/, Lightbulb], [/carro|veicul|automo|servic/, Car]],
  pet: [[/banho e tosa|tosa/, Scissors], [/banho|higien/, Bath], [/racao|alimenta|petisco|comida/, Bone], [/brinquedo/, ToyBrick], [/gato|felin/, Cat], [/cachorro|cao|caes|canin/, Dog], [/vacina/, Syringe], [/veterin|consulta|saude/, Stethoscope], [/remedio|farmac|antipulga|vermif/, Pill], [/acessor|coleira|cama|roupa/, Heart], [/hotel|creche|passeio|adestr/, PawPrint], [/pet|servic/, PawPrint]],
  dentista: [[/clareament|estetic|lente|faceta/, Sparkles], [/implant|protese/, Settings], [/ortodon|aparelho/, Cable], [/limpez|prevenc|profilax/, Droplets], [/canal|endodon/, Syringe], [/urgenc|emergenc/, Stethoscope], [/infantil|odontoped|crianc/, Baby], [/avaliac|consulta|tratament|dente|odonto/, Smile]],
  eletricista: [[/tomada|interruptor/, Plug], [/ilumina|lampada|luminaria|led/, Lightbulb], [/chuveiro/, ShowerHead], [/ventilador/, Fan], [/ar condicionado|ar-condicionado/, Snowflake], [/quadro|disjuntor|padrao|instala/, Zap], [/cabo|fiaç|fiac|rede/, Cable], [/manutenc|reparo|servic|eletric/, Zap]],
  encanador: [[/vazament|cano|tubula/, Droplets], [/desentup|esgoto|ralo/, Waves], [/caixa d|reservat/, Droplets], [/chuveiro|torneira|registro/, ShowerHead], [/aquecedor|gas/, Flame], [/limpez|caca/, Bubbles], [/manutenc|reparo|servic|hidraul|instala/, Wrench]],
  criador_ia: [[/video|anima/, Video], [/imagem|foto|arte/, Image], [/chatbot|robo|atendente|agente|automac/, Bot], [/site|app|sistema/, Cpu], [/texto|copy|roteiro/, PenTool], [/marketing|anuncio|redes/, Megaphone], [/curso|consultor|mentoria/, Brain], [/ia|servic|criac/, Wand2]],
  design: [[/logo|marca|identidade/, PenTool], [/cor|paleta/, Palette], [/tipograf|letra|fonte/, Type], [/redes|post|social|anuncio/, Megaphone], [/foto/, Camera], [/site|ui|app/, Cpu], [/impress|cartao|banner|panfleto/, Image], [/design|servic|arte/, Brush]],
  beleza: [[/cabelo|corte|escova/, Scissors], [/unha|manicure|pedicure/, Hand], [/maquiag|make/, Brush], [/sobrancel|cilio/, Sparkles], [/estetic|limpeza de pele|facial/, Droplets], [/depila/, Sparkles], [/massag/, Hand], [/servic|beleza/, Crown]],
};

/** Mercado, padaria e comida (regras do catálogo da Rosa). */
const COMIDA: Regra[] = [
  [/hortifruti/, Carrot], [/fruta/, Apple], [/legume/, Carrot], [/verdura/, LeafyGreen],
  [/padaria|^paes/, Croissant], [/frios/, Sandwich], [/salgados$/, Croissant],
  [/acougue|carne/, Beef], [/frango/, Drumstick], [/outros tipos/, Flame],
  [/mercearia/, ShoppingBasket], [/arroz|feijao|graos/, Bean], [/massa/, Soup], [/farinha|acucar/, Wheat],
  [/oleo|azeite|vinagre/, Droplets], [/molho|tempero/, Flame], [/enlatado|conserva/, Package],
  [/cafe|cha|achocolat/, Coffee], [/matina|cereal/, Wheat], [/biscoito/, Cookie], [/sobremesa/, Dessert], [/doce/, CakeSlice],
  [/laticinio|leite/, Milk], [/iogurte/, Milk], [/queijo|requeij/, Milk], [/manteiga|margarina/, Milk],
  [/congelado/, Snowflake], [/sorvete/, IceCreamCone],
  [/refrigerante/, CupSoda], [/suco/, CupSoda], [/agua/, Droplets], [/energetico|isotonico/, Zap], [/cerveja/, Beer], [/vinho/, Wine], [/destilado/, Martini], [/bebida/, CupSoda],
  [/bomboniere|chocolate/, Candy], [/bala|goma/, Candy], [/salgadinho/, Popcorn],
  [/higiene bucal/, Smile], [/higiene/, Bath], [/cabelo/, Wind], [/banho|sabonete/, Bath], [/desodorante/, SprayCan], [/fralda|absorvente/, Baby], [/papel/, Package],
  [/limpeza/, Sparkles], [/roupa/, Shirt], [/louca/, Utensils], [/casa/, House], [/descartave/, Trash2],
  [/pet|racao|petisco/, PawPrint],
  [/utilidade|utensilio/, Brush], [/pilha|lampada/, Lightbulb], [/bateria/, BatteryFull], [/calcado/, Footprints],
  [/marmita|prato|almoco|cardapio|refeic/, Utensils], [/bolo/, CakeSlice], [/torta/, Dessert],
];
const DE_COMIDA = new Set<ProfissaoId>(["comida", "confeitaria", "mercado", "loja"]);

export type SiteMenu = { nicho?: string | null; nome?: string | null; tipo?: string | null; icones_categorias?: unknown };

/**
 * Ícone sugerido para uma categoria, conforme a profissão do site. Ícone escolhido pelo dono vence.
 * Sem ícone certo devolve null (o nome aparece inteiro, sem ícone genérico).
 * Mercado/comida mantém o ícone de loja como reserva (padrão aprovado da Rosa).
 */
export function iconeDoSite(site: SiteMenu, nome: string): LucideIcon | null {
  const esc = (site.icones_categorias && typeof site.icones_categorias === "object" ? (site.icones_categorias as Record<string, string>) : {})[nome];
  if (esc === "nenhum") return null;
  if (esc && ICONES[esc]) return ICONES[esc];
  const prof = profissaoDe(site.nicho, site.nome ?? "", site.tipo);
  const n = sa(nome);
  const regras = DE_COMIDA.has(prof) ? COMIDA : POR_PROFISSAO[prof] ?? [];
  const achou = regras.find(([r]) => r.test(n))?.[1];
  if (achou) return achou;
  return DE_COMIDA.has(prof) ? Store : null;
}

/** Categorias de partida por profissão (site novo). */
export const CATEGORIAS_PROFISSAO: Partial<Record<ProfissaoId, Estrutura>> = {
  seguranca: [{ categoria: "Câmeras de Segurança", subcategorias: [] }, { categoria: "DVR / NVR", subcategorias: [] }, { categoria: "Cercas Elétricas", subcategorias: [] }, { categoria: "Alarmes", subcategorias: [] }, { categoria: "Cabos e Acessórios", subcategorias: [] }, { categoria: "Instalações", subcategorias: [] }],
  mecanica: [{ categoria: "Serviços", subcategorias: ["Revisão", "Freios", "Suspensão", "Troca de óleo"] }, { categoria: "Peças", subcategorias: ["Pneus", "Baterias"] }, { categoria: "Injeção eletrônica", subcategorias: [] }, { categoria: "Ar-condicionado", subcategorias: [] }],
  pintura: [{ categoria: "Pintura", subcategorias: ["Retoque", "Pintura completa"] }, { categoria: "Polimento", subcategorias: ["Espelhamento", "Vitrificação"] }, { categoria: "Funilaria", subcategorias: [] }, { categoria: "Martelinho de ouro", subcategorias: [] }],
  pet: [{ categoria: "Banho e tosa", subcategorias: ["Banho", "Tosa"] }, { categoria: "Ração", subcategorias: ["Cachorro", "Gato"] }, { categoria: "Brinquedos", subcategorias: [] }, { categoria: "Acessórios", subcategorias: [] }, { categoria: "Veterinário", subcategorias: ["Consulta", "Vacinas"] }],
  dentista: [{ categoria: "Avaliação", subcategorias: [] }, { categoria: "Limpeza e prevenção", subcategorias: [] }, { categoria: "Estética", subcategorias: ["Clareamento", "Facetas"] }, { categoria: "Implantes", subcategorias: [] }, { categoria: "Ortodontia", subcategorias: [] }],
  eletricista: [{ categoria: "Instalação", subcategorias: ["Tomadas", "Chuveiro", "Iluminação"] }, { categoria: "Quadro de disjuntores", subcategorias: [] }, { categoria: "Manutenção", subcategorias: [] }],
  encanador: [{ categoria: "Vazamentos", subcategorias: [] }, { categoria: "Desentupimento", subcategorias: [] }, { categoria: "Instalação", subcategorias: ["Torneiras", "Chuveiros"] }, { categoria: "Caixa d'água", subcategorias: [] }],
  criador_ia: [{ categoria: "Imagens com IA", subcategorias: [] }, { categoria: "Vídeos com IA", subcategorias: [] }, { categoria: "Chatbots", subcategorias: [] }, { categoria: "Sites e apps", subcategorias: [] }],
  design: [{ categoria: "Logo e marca", subcategorias: [] }, { categoria: "Redes sociais", subcategorias: [] }, { categoria: "Impressos", subcategorias: [] }, { categoria: "Sites", subcategorias: [] }],
  beleza: [{ categoria: "Cabelo", subcategorias: ["Corte", "Escova"] }, { categoria: "Unhas", subcategorias: [] }, { categoria: "Maquiagem", subcategorias: [] }, { categoria: "Sobrancelhas", subcategorias: [] }],
  comida: [{ categoria: "Marmitas", subcategorias: [] }, { categoria: "Bebidas", subcategorias: [] }, { categoria: "Sobremesas", subcategorias: [] }],
  confeitaria: [{ categoria: "Bolos", subcategorias: [] }, { categoria: "Doces", subcategorias: [] }, { categoria: "Tortas", subcategorias: [] }],
  mercado: [{ categoria: "Hortifruti", subcategorias: ["Frutas", "Legumes"] }, { categoria: "Padaria", subcategorias: [] }, { categoria: "Bebidas", subcategorias: [] }, { categoria: "Limpeza", subcategorias: [] }],
};
export const categoriasDaProfissao = (nicho: string | null | undefined, tipo?: string | null): Estrutura => CATEGORIAS_PROFISSAO[profissaoDe(nicho, "", tipo)] ?? [];
