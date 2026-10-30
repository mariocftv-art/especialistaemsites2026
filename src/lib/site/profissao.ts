/** Pacote de textos por profissão. O modelo visual é só a "roupa": todo texto padrão
 * do site vem daqui, escolhido pelo nicho. Nunca contém preço, telefone, endereço ou nome. */
export type ProfissaoId = "comida" | "confeitaria" | "mercado" | "pet" | "mecanica" | "pintura" | "beleza" | "servico" | "loja";

export interface Pacote {
  id: ProfissaoId;
  nome: string;
  /** Tipo de site sugerido na criação. */
  tipo: "pedido" | "agendamento";
  menu: string;
  catalogo: string;
  subCatalogo: string;
  passos: [string, string][];
  tituloFinal: string;
  textoFinal: string;
  /** Botão principal (aberto agora / fora do horário). */
  botao: string;
  botaoFechado: string;
  destaque: string;
  /** Usa a seção de "pratos de hoje" e aviso de pedido para o próximo dia. */
  comida: boolean;
  historia: string;
}

const P: Record<ProfissaoId, Pacote> = {
  comida: {
    id: "comida", nome: "Restaurante e marmitaria", tipo: "pedido", menu: "Cardápio", catalogo: "Cardápio",
    subCatalogo: "Escolha seus pratos e monte o pedido em segundos.",
    passos: [["Escolha seus itens", "Toque no + dos pratos e bebidas que quiser."], ["Confira o total", "Veja o resumo e escolha entrega ou retirada."], ["Envie pelo WhatsApp", "O pedido chega pronto para a gente confirmar."]],
    tituloFinal: "Bateu a fome?", textoFinal: "Monte seu pedido e mande pelo WhatsApp. Sai quentinho.",
    botao: "Pedido para hoje", botaoFechado: "Pedido para o próximo dia de abertura", destaque: "Feito com cuidado", comida: true,
    historia: "Comida feita com carinho, do jeito que a gente gosta de servir.",
  },
  confeitaria: {
    id: "confeitaria", nome: "Confeitaria", tipo: "pedido", menu: "Doces", catalogo: "Nossos doces",
    subCatalogo: "Escolha os doces e faça sua encomenda.",
    passos: [["Escolha os doces", "Toque no + dos bolos e doces que quiser."], ["Confira a encomenda", "Veja o resumo e escolha entrega ou retirada."], ["Envie pelo WhatsApp", "A gente confirma a data da sua encomenda."]],
    tituloFinal: "Que tal um docinho?", textoFinal: "Faça sua encomenda pelo WhatsApp.",
    botao: "Fazer encomenda", botaoFechado: "Encomendar para o próximo dia de abertura", destaque: "Feito à mão", comida: false,
    historia: "Doces feitos à mão, com ingredientes escolhidos com carinho.",
  },
  // Mercado mantém exatamente os textos atuais (Rosa de Saron não pode mudar sem o dono pedir).
  mercado: {
    id: "mercado", nome: "Mercado e mercearia", tipo: "pedido", menu: "Cardápio", catalogo: "Nossos produtos",
    subCatalogo: "Escolha os produtos e monte sua lista.",
    passos: [["Escolha seus itens", "Toque no + dos produtos que quiser."], ["Confira o total", "Veja o resumo e escolha entrega ou retirada."], ["Envie pelo WhatsApp", "O pedido chega pronto para a gente confirmar."]],
    tituloFinal: "Bateu a fome?", textoFinal: "Monte seu pedido e mande pelo WhatsApp. Sai quentinho.",
    botao: "Pedido para hoje", botaoFechado: "Pedido para o próximo dia de abertura", destaque: "Feito com cuidado", comida: false,
    historia: "Um mercado do bairro, com atendimento de perto.",
  },
  pet: {
    id: "pet", nome: "Pet shop", tipo: "agendamento", menu: "Serviços", catalogo: "Serviços para o seu pet",
    subCatalogo: "Banho, tosa, ração e cuidados. Escolha e agende pelo WhatsApp.",
    passos: [["Escolha o serviço", "Banho, tosa ou o produto que o seu pet precisa."], ["Escolha dia e horário", "Diga quando fica melhor para trazer o seu pet."], ["Envie pelo WhatsApp", "A gente confirma o horário do seu pet."]],
    tituloFinal: "Seu pet merece esse carinho", textoFinal: "Agende o banho e a tosa pelo WhatsApp.",
    botao: "Agendar banho e tosa", botaoFechado: "Agendar banho e tosa", destaque: "Cuidado com carinho", comida: false,
    historia: "Cuidamos do seu pet como se fosse da família.",
  },
  mecanica: {
    id: "mecanica", nome: "Mecânica", tipo: "agendamento", menu: "Serviços", catalogo: "Serviços da oficina",
    subCatalogo: "Revisão, troca de óleo, freios e suspensão. Agende uma avaliação.",
    passos: [["Escolha o serviço", "Revisão, óleo, freios, suspensão ou o que o carro precisa."], ["Escolha dia e horário", "Diga quando pode trazer o carro."], ["Envie pelo WhatsApp", "A gente confirma a avaliação do seu carro."]],
    tituloFinal: "Seu carro em boas mãos", textoFinal: "Agende uma avaliação pelo WhatsApp.",
    botao: "Agendar avaliação", botaoFechado: "Agendar avaliação", destaque: "Orçamento sem compromisso", comida: false,
    historia: "Oficina de confiança, com serviço bem feito e explicado.",
  },
  pintura: {
    id: "pintura", nome: "Pintura automotiva", tipo: "agendamento", menu: "Serviços", catalogo: "Serviços de pintura",
    subCatalogo: "Pintura, polimento, funilaria e martelinho. Agende uma avaliação.",
    passos: [["Escolha o serviço", "Pintura, polimento, funilaria ou martelinho."], ["Escolha dia e horário", "Diga quando pode trazer o carro para avaliar."], ["Envie pelo WhatsApp", "A gente confirma a avaliação do seu carro."]],
    tituloFinal: "Seu carro com cara de novo", textoFinal: "Agende uma avaliação de pintura pelo WhatsApp.",
    botao: "Agendar avaliação", botaoFechado: "Agendar avaliação", destaque: "Acabamento caprichado", comida: false,
    historia: "Pintura e funilaria com acabamento caprichado.",
  },
  beleza: {
    id: "beleza", nome: "Beleza e estética", tipo: "agendamento", menu: "Serviços", catalogo: "Nossos serviços",
    subCatalogo: "Escolha o serviço e agende pelo WhatsApp.",
    passos: [["Escolha o serviço", "Veja os serviços e escolha o que quer fazer."], ["Escolha dia e horário", "Diga quando fica melhor para você."], ["Envie pelo WhatsApp", "A gente confirma o seu horário."]],
    tituloFinal: "Reserve seu horário", textoFinal: "Agende pelo WhatsApp.",
    botao: "Agendar horário", botaoFechado: "Agendar horário", destaque: "Atendimento com hora marcada", comida: false,
    historia: "Um espaço feito para você se cuidar.",
  },
  servico: {
    id: "servico", nome: "Serviços", tipo: "agendamento", menu: "Serviços", catalogo: "Nossos serviços",
    subCatalogo: "Escolha o que você precisa e agende pelo WhatsApp.",
    passos: [["Escolha o serviço", "Veja os serviços e selecione o que quer fazer."], ["Escolha dia e horário", "Diga quando fica melhor para você."], ["Envie pelo WhatsApp", "A gente confirma o seu horário."]],
    tituloFinal: "Bora agendar?", textoFinal: "Escolha o serviço e mande pelo WhatsApp. A gente confirma rapidinho.",
    botao: "Agendar", botaoFechado: "Agendar", destaque: "Atendimento com hora marcada", comida: false,
    historia: "Atendimento de perto, feito com cuidado.",
  },
  loja: {
    id: "loja", nome: "Loja", tipo: "pedido", menu: "Produtos", catalogo: "Nossos produtos",
    subCatalogo: "Escolha os produtos e monte seu pedido.",
    passos: [["Escolha os produtos", "Toque no + dos produtos que quiser."], ["Confira o total", "Veja o resumo e escolha entrega ou retirada."], ["Envie pelo WhatsApp", "O pedido chega pronto para a gente confirmar."]],
    tituloFinal: "Gostou de algo?", textoFinal: "Monte seu pedido e mande pelo WhatsApp.",
    botao: "Fazer pedido", botaoFechado: "Pedido para o próximo dia de abertura", destaque: "Atendimento de perto", comida: false,
    historia: "Uma loja com atendimento de perto.",
  },
};

const REGRAS: [ProfissaoId, RegExp][] = [
  ["pintura", /pintura auto|funilar|martelinho|polimento|auto ?paint|repintura|lanternagem/],
  ["mecanica", /mec[aâ]n|oficina|auto ?center|borrachar|autope|el[eé]trica auto|retifica|cambio/],
  ["pet", /\bpet|veterin|banho e tosa|tosa|ra[cç][aã]o|animal|cachorr|gato/],
  ["confeitaria", /confeit|doce|bolo|brigade|cake|sobremesa|chocolat/],
  ["comida", /restaur|marmit|lanch|comida|pizz|\bbar\b|hamb|sushi|cozinha|aliment|churras|espetin|pastel|a[cç]a[ií]|food|delivery|self.?service/],
  ["mercado", /mercad|mercearia|padaria|a[cç]ougue|hortifr|emp[oó]rio|atacad|supermerc/],
  ["beleza", /sal[aã]o|cabel|barbear|manicure|unha|est[eé]tic|beleza|sobrancel|cilio|maquiag|spa\b|depila/],
];

const sem = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Descobre a profissão pelo nicho (e pelo nome como apoio). */
export function profissaoDe(nicho: string | null | undefined, nome = "", tipo?: string | null): ProfissaoId {
  const n = sem(nicho ?? "");
  for (const [id, re] of REGRAS) if (re.test(n)) return id;
  const t = sem(nome);
  for (const [id, re] of REGRAS) if (re.test(t)) return id;
  return tipo === "agendamento" ? "servico" : "loja";
}

export function pacote(s: { nicho?: string | null; nome?: string | null; tipo?: string | null; status?: string | null }): Pacote {
  // Cliente fechado fica exatamente como foi entregue.
  if (s.status === "fechado") return s.tipo === "agendamento" ? P.servico : P.comida;
  return P[profissaoDe(s.nicho, s.nome ?? "", s.tipo)];
}

/** Textos guardados que pertencem à profissão; ao trocar de profissão, são apagados para o pacote novo assumir. */
export const TEXTOS_DA_PROFISSAO = ["titulo_catalogo", "sub_catalogo", "titulo_final", "texto_final", "titulo_como", "diferenciais", "sabores"] as const;

export function limparTextosProfissao(textos: Record<string, string>): Record<string, string> {
  const out = { ...textos };
  for (const k of TEXTOS_DA_PROFISSAO) delete out[k];
  return out;
}
