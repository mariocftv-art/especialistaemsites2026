// Virtual example content for the visual-model previews. Never stored.
// Each visual model shows an example of its own profession, with its own photos.
// Food models keep the real food example site; others never show food.
import type { Foto, Produto, SiteBundle } from "./tipos";

type Servico = [nome: string, descricao: string, foto: 1 | 2 | 3];
export interface Exemplo {
  id: string;
  nome: string;
  nicho: string;
  slogan: string;
  sobre: string;
  categoria: string;
  servicos: Servico[];
}

const E = (id: string, nome: string, nicho: string, slogan: string, sobre: string, categoria: string, servicos: Servico[]): Exemplo => ({ id, nome, nicho, slogan, sobre, categoria, servicos });

export const EXEMPLOS: Record<string, Exemplo> = {
  beleza: E("beleza", "Studio Bela Exemplo", "Salão de beleza", "Cabelo, unhas e maquiagem com hora marcada.", "Um salão de exemplo para mostrar como fica o seu.", "Serviços do salão", [["Corte e escova", "Corte feito para o seu rosto e escova.", 2], ["Manicure e pedicure", "Unhas cuidadas e esmaltação.", 3], ["Maquiagem", "Para festas, eventos e o dia a dia.", 1]]),
  barbearia: E("barbearia", "Barbearia Exemplo", "Barbearia", "Corte, barba e toalha quente.", "Uma barbearia de exemplo para mostrar como fica a sua.", "Serviços da barbearia", [["Corte masculino", "Na tesoura ou na máquina.", 2], ["Barba completa", "Com toalha quente e navalha.", 3], ["Corte e barba", "O combo completo.", 1]]),
  tatuagem: E("tatuagem", "Estúdio Tattoo Exemplo", "Estúdio de tatuagem", "Arte na pele, com projeto feito para você.", "Um estúdio de exemplo para mostrar como fica o seu.", "Serviços do estúdio", [["Tatuagem fine line", "Traço fino e delicado.", 2], ["Tatuagem colorida", "Projeto exclusivo, com cor.", 3], ["Orçamento do projeto", "Conte a ideia e a gente desenha.", 1]]),
  dentista: E("dentista", "Odonto Sorriso Exemplo", "Dentista e odontologia", "Cuidado com o seu sorriso, sem pressa.", "Um consultório de exemplo para mostrar como fica o seu.", "Tratamentos", [["Consulta e avaliação", "Exame completo da boca e dos dentes.", 2], ["Limpeza", "Remoção de tártaro e polimento.", 1], ["Clareamento", "Dentes mais brancos com acompanhamento.", 3]]),
  academia: E("academia", "Academia Exemplo", "Academia", "Treino com acompanhamento de perto.", "Uma academia de exemplo para mostrar como fica a sua.", "Planos e aulas", [["Musculação", "Treino montado para o seu objetivo.", 2], ["Aula experimental", "Venha conhecer sem compromisso.", 1], ["Treino funcional", "Aulas em grupo, cheias de energia.", 3]]),
  pilates: E("pilates", "Studio Pilates Exemplo", "Pilates e fisioterapia", "Movimento, postura e bem-estar.", "Um studio de exemplo para mostrar como fica o seu.", "Atendimentos", [["Aula de pilates", "Em aparelhos, com turmas pequenas.", 2], ["Fisioterapia", "Avaliação e tratamento individual.", 3], ["Aula experimental", "Conheça o studio.", 1]]),
  pet: E("pet", "Pet Shop Exemplo", "Pet shop", "Banho, tosa e carinho para o seu pet.", "Um pet shop de exemplo para mostrar como fica o seu.", "Serviços para o seu pet", [["Banho", "Banho com produtos próprios para pets.", 2], ["Banho e tosa", "Tosa higiênica ou na tesoura.", 3], ["Consulta de rotina", "Cuidados para cães e gatos.", 1]]),
  oficina: E("oficina", "Oficina Exemplo", "Oficina mecânica", "Seu carro em boas mãos.", "Uma oficina de exemplo para mostrar como fica a sua.", "Serviços da oficina", [["Revisão completa", "Checagem geral do carro.", 2], ["Troca de óleo", "Óleo e filtro.", 3], ["Freios e suspensão", "Diagnóstico e reparo.", 1]]),
  lavajato: E("lavajato", "Lava-jato Exemplo", "Lava-jato e estética automotiva", "Carro limpo por dentro e por fora.", "Um lava-jato de exemplo para mostrar como fica o seu.", "Serviços", [["Lavagem simples", "Por fora, com secagem.", 2], ["Lavagem completa", "Por dentro e por fora.", 3], ["Polimento", "Brilho na pintura.", 1]]),
  advocacia: E("advocacia", "Escritório de Advocacia Exemplo", "Escritório de advocacia", "Orientação jurídica clara e próxima.", "Um escritório de exemplo para mostrar como fica o seu.", "Áreas de atuação", [["Consulta jurídica", "Entenda o seu caso.", 2], ["Direito de família", "Divórcio, pensão e guarda.", 3], ["Direito do trabalho", "Orientação para o trabalhador.", 1]]),
  moda: E("moda", "Loja de Moda Exemplo", "Loja de roupas", "Roupas para o seu estilo.", "Uma loja de exemplo para mostrar como fica a sua.", "Coleção", [["Vestidos", "Peças para o dia e para a noite.", 2], ["Camisetas", "Básicas e estampadas.", 3], ["Acessórios", "Bolsas, cintos e bijuterias.", 1]]),
  tech: E("tech", "Assistência Exemplo", "Assistência técnica de celulares", "Conserto de celular com garantia.", "Uma assistência de exemplo para mostrar como fica a sua.", "Serviços", [["Troca de tela", "Para os principais modelos.", 2], ["Troca de bateria", "Celular durando o dia todo.", 3], ["Acessórios", "Capas, películas e carregadores.", 1]]),
  festa: E("festa", "Festas Exemplo", "Decoração de festas", "A festa dos seus sonhos, do jeito que você imaginou.", "Uma empresa de festas de exemplo para mostrar como fica a sua.", "Pacotes", [["Decoração infantil", "Tema à sua escolha.", 2], ["Mesa de doces decorada", "Montagem completa.", 3], ["Balões", "Arcos e painéis.", 1]]),
  floricultura: E("floricultura", "Floricultura Exemplo", "Floricultura", "Flores frescas para cada momento.", "Uma floricultura de exemplo para mostrar como fica a sua.", "Flores e arranjos", [["Buquê", "Montado na hora.", 2], ["Arranjo de mesa", "Para casa ou evento.", 3], ["Vaso de plantas", "Para presentear.", 1]]),
  otica: E("otica", "Ótica Exemplo", "Ótica", "Óculos para ver e ser visto.", "Uma ótica de exemplo para mostrar como fica a sua.", "Produtos e serviços", [["Óculos de grau", "Armações e lentes.", 2], ["Óculos de sol", "Proteção com estilo.", 3], ["Ajuste de armação", "Na hora.", 1]]),
  limpeza: E("limpeza", "Limpeza Exemplo", "Limpeza residencial", "Sua casa limpa, sem dor de cabeça.", "Uma empresa de limpeza de exemplo para mostrar como fica a sua.", "Serviços", [["Faxina completa", "Casa inteira, de cima a baixo.", 2], ["Limpeza pós-obra", "Tira pó e resto de obra.", 3], ["Limpeza de sofá", "Higienização com aparelho.", 1]]),
};

/** Visual model id → example profession. Models not listed use their real example site. */
export const EXEMPLO_DO_MODELO: Record<string, string> = {
  aurora: "beleza", glow: "beleza", zen: "beleza", navalha: "barbearia", tattoo: "tatuagem",
  sorriso: "dentista", odonto: "dentista", pulse: "academia", arena: "academia", pilates: "pilates", vida: "pilates", prime: "pilates",
  patas: "pet", petshop: "pet", oficina: "oficina", garagem: "oficina", classico: "oficina", lavajato: "lavajato", advocacia: "advocacia",
  moda: "moda", urbano: "moda", noite: "moda", neon: "moda", tech: "tech", festa: "festa", kids: "festa",
  floral: "floricultura", otica: "otica", limpo: "limpeza",
};

/** Example site slug for food/sweets models (real example sites). */
export function siteExemploDoModelo(modeloId: string, categoria: string) {
  if (EXEMPLO_DO_MODELO[modeloId]) return "marmitaria-modelo"; // only used as a shell; content is replaced
  return categoria === "Doces e bebidas" ? "confeitaria-modelo" : "marmitaria-modelo";
}

const arquivos = import.meta.glob<string>("/src/assets/exemplos/*.jpg", { eager: true, import: "default" });

/** Own photo of the profession, or "" (reserved space) when it doesn't exist yet. Never another profession's photo. */
export function fotoExemplo(id: string, n: 1 | 2 | 3) {
  return arquivos[`/src/assets/exemplos/${id}-${n}.jpg`] ?? "";
}

/** Replace the shell site's content with the profession example. Keeps colors/model already applied. */
export function aplicarExemplo(base: SiteBundle, exemploId: string): SiteBundle {
  const e = EXEMPLOS[exemploId];
  if (!e) return base;
  const sid = base.site.id;
  const foto = (n: 1 | 2 | 3, tipo: string, ordem: number): Foto | null => {
    const url = fotoExemplo(e.id, n);
    return url ? { id: `ex:${e.id}:${tipo}:${n}`, site_id: sid, tipo, url, url_original: null, legenda: null, ordem } : null;
  };
  const fotos = [foto(1, "hero", 0), foto(2, "galeria", 1), foto(3, "galeria", 2), foto(1, "galeria", 3)].filter(Boolean) as Foto[];
  const produtos: Produto[] = e.servicos.map(([nome, descricao, n], i) => ({
    id: `ex:${e.id}:${i}`, site_id: sid, nome, descricao, categoria: e.categoria, subcategoria: null, preco: 0, preco_promocional: null,
    preco_texto: null, a_partir_de: false, ativo: true, ordem: i, dias: [], data_produto: null, mostrar_data: false, foto_exemplo: true,
    foto_url: fotoExemplo(e.id, n) || null, forma_venda: null, peso_unidade_g: null, tag: null, unidade: null,
  }));
  const site = {
    ...base.site, nome: e.nome, nicho: e.nicho, tipo: "agendamento", slogan: e.slogan, descricao: e.sobre, frase_marca: null,
    logo_url: null, pacote_ia: null, estrutura_categorias: null, mostrar_demo: false, entrega: false, bloquear_por_dia: false, nota_google: null, total_avaliacoes: null,
  } as SiteBundle["site"];
  return { ...base, site, produtos, fotos, avaliacoes: [], perguntas: [], textos: {}, promocoes: [] };
}
