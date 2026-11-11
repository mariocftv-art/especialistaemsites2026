/** Pacote de textos por profissão. O modelo visual é só a "roupa": todo texto padrão
 * do site vem daqui, escolhido pelo nicho. Nunca contém preço, telefone, endereço ou nome. */
export type ProfissaoId = "comida" | "confeitaria" | "mercado" | "pet" | "mecanica" | "pintura" | "beleza" | "servico" | "loja" | "eletricista" | "encanador" | "dentista" | "criador_ia" | "design" | "seguranca";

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
  // Mercado: linguagem de mercado, nunca de restaurante (pedido do dono da Rosa de Saron).
  mercado: {
    id: "mercado", nome: "Mercado e mercearia", tipo: "pedido", menu: "Produtos", catalogo: "Nossos produtos",
    subCatalogo: "Escolha os produtos e monte sua lista.",
    passos: [["Escolha seus itens", "Toque no + dos produtos que quiser."], ["Confira o total", "Veja o resumo e escolha entrega ou retirada."], ["Envie pelo WhatsApp", "O pedido chega pronto para a gente confirmar."]],
    tituloFinal: "Fez a lista do mercado?", textoFinal: "Monte seu pedido e mande pelo WhatsApp. Pagamento na loja.",
    botao: "Pedido para hoje", botaoFechado: "Pedido para o próximo dia de abertura", destaque: "Atendimento de perto", comida: false,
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
  seguranca: {
    id: "seguranca", nome: "Segurança eletrônica", tipo: "pedido", menu: "Produtos", catalogo: "Produtos",
    subCatalogo: "Câmeras, gravadores, cercas, alarmes e interfones. Escolha e peça pelo WhatsApp.",
    passos: [["Escolha os equipamentos", "Toque no + das câmeras, kits e acessórios que quiser."], ["Confira o total", "Veja o resumo do pedido e da instalação."], ["Envie pelo WhatsApp", "Combinamos com você a data e o horário da entrega e da instalação."]],
    tituloFinal: "Não sabe quantas câmeras precisa?", textoFinal: "Agende uma visita técnica pelo WhatsApp. Data e horário combinados com você.",
    botao: "Fazer pedido", botaoFechado: "Fazer pedido", destaque: "Instalação profissional", comida: false,
    historia: "Segurança eletrônica com instalação profissional, para sua casa e seu patrimônio.",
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
  eletricista: {
    id: "eletricista", nome: "Eletricista", tipo: "agendamento", menu: "Serviços", catalogo: "Serviços elétricos",
    subCatalogo: "Instalação, manutenção, quadro de luz, tomadas, iluminação e emergência.",
    passos: [["Escolha o serviço", "Instalação, quadro de luz, tomadas, iluminação ou emergência."], ["Escolha dia e horário", "Diga quando pode receber a visita."], ["Envie pelo WhatsApp", "A gente confirma rapidinho."]],
    tituloFinal: "Problema na parte elétrica?", textoFinal: "Agende uma visita pelo WhatsApp.",
    botao: "Agendar visita", botaoFechado: "Agendar visita", destaque: "Serviço seguro e caprichado", comida: false,
    historia: "Instalações elétricas feitas com segurança.",
  },
  encanador: {
    id: "encanador", nome: "Encanador", tipo: "agendamento", menu: "Serviços", catalogo: "Serviços hidráulicos",
    subCatalogo: "Vazamento, desentupimento, instalação hidráulica e troca de torneira.",
    passos: [["Escolha o serviço", "Vazamento, desentupimento, instalação ou troca de torneira."], ["Escolha dia e horário", "Diga quando pode receber a visita."], ["Envie pelo WhatsApp", "A gente confirma rapidinho."]],
    tituloFinal: "Vazamento ou entupimento?", textoFinal: "Agende uma visita pelo WhatsApp.",
    botao: "Agendar visita", botaoFechado: "Agendar visita", destaque: "Atendimento rápido", comida: false,
    historia: "Serviço hidráulico resolvido de vez.",
  },
  dentista: {
    id: "dentista", nome: "Consultório odontológico", tipo: "agendamento", menu: "Tratamentos", catalogo: "Tratamentos",
    subCatalogo: "Consulta, limpeza, clareamento e ortodontia.",
    passos: [["Escolha o serviço", "Consulta, limpeza, clareamento ou ortodontia."], ["Escolha dia e horário", "Diga o melhor horário para a consulta."], ["Envie pelo WhatsApp", "A gente confirma rapidinho."]],
    tituloFinal: "Cuide do seu sorriso", textoFinal: "Agende sua consulta pelo WhatsApp.",
    botao: "Agendar consulta", botaoFechado: "Agendar consulta", destaque: "Atendimento humanizado", comida: false,
    historia: "Cuidado com o seu sorriso, com calma e atenção.",
  },
  criador_ia: {
    id: "criador_ia", nome: "Criação com IA", tipo: "agendamento", menu: "Serviços", catalogo: "O que eu crio com IA",
    subCatalogo: "Conteúdo, vídeos, imagens e automações com inteligência artificial.",
    passos: [["Escolha o serviço", "Conteúdo, vídeo, imagem ou automação."], ["Conte o seu projeto", "Explique a ideia e o prazo."], ["Envie pelo WhatsApp", "A gente confirma rapidinho."]],
    tituloFinal: "Vamos criar com IA?", textoFinal: "Peça um orçamento pelo WhatsApp.",
    botao: "Pedir orçamento", botaoFechado: "Pedir orçamento", destaque: "Portfólio sob medida", comida: false,
    historia: "Criação com inteligência artificial para o seu negócio.",
  },
  design: {
    id: "design", nome: "Design", tipo: "agendamento", menu: "Serviços", catalogo: "Serviços de design",
    subCatalogo: "Identidade visual, logo, redes sociais e portfólio.",
    passos: [["Escolha o serviço", "Identidade visual, logo ou redes sociais."], ["Conte o seu projeto", "Explique a ideia e o prazo."], ["Envie pelo WhatsApp", "A gente confirma rapidinho."]],
    tituloFinal: "Sua marca com cara própria", textoFinal: "Peça um orçamento pelo WhatsApp.",
    botao: "Pedir orçamento", botaoFechado: "Pedir orçamento", destaque: "Design com identidade", comida: false,
    historia: "Design que dá cara própria à sua marca.",
  },
};

const REGRAS: [ProfissaoId, RegExp][] = [
  ["dentista", /dentist|odonto|ortodon|sorriso/],
  ["criador_ia", /intelig[eê]ncia artificial|\bia\b|\bai\b|criador de ia/],
  ["eletricista", /eletricist|el[eé]trica residen|instala[cç][aã]o el[eé]tr/],
  ["encanador", /encanad|hidr[aá]ulic|desentup|bombeiro hidr/],
  ["design", /design|identidade visual|\blogo/],
  ["pintura", /pintura auto|funilar|martelinho|polimento|auto ?paint|repintura|lanternagem/],
  ["seguranca", /seguran[cç]a eletr|cftv|c[aâ]meras? de seguran|alarme|cerca el[eé]tr|monitoramento/],
  ["mecanica", /mec[aâ]n|oficina|auto ?center|borrachar|autope|el[eé]trica auto|retifica|cambio/],
  ["pet", /\bpet|veterin|banho e tosa|tosa|\bra[cç][aã]o|animal|cachorr|gato/],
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
  return tipo === "pedido" ? "loja" : "servico";
}

export type PacoteIA = Partial<Omit<Pacote, "id" | "comida">> & { nicho: string };

/** O pacote gerado pela IA só vale enquanto o nicho for o mesmo para o qual foi criado. */
export function pacoteIaValido(s: { nicho?: string | null; pacote_ia?: unknown }): PacoteIA | null {
  const p = s.pacote_ia as PacoteIA | null | undefined;
  return p && typeof p === "object" && sem(p.nicho ?? "").trim() === sem(s.nicho ?? "").trim() && p.nicho ? p : null;
}

export function pacote(s: { nicho?: string | null; nome?: string | null; tipo?: string | null; status?: string | null; pacote_ia?: unknown; pacote_exemplo?: Partial<Pacote> | null }): Pacote {
  // Visual-model preview: the model's own example texts (virtual, never stored).
  if (s.pacote_exemplo) { const b = P[profissaoDe(s.nicho, s.nome ?? "", s.tipo)]; return { ...b, ...s.pacote_exemplo, tipo: (s.tipo as Pacote["tipo"]) ?? b.tipo }; }
  // Cliente fechado fica exatamente como foi entregue.
  if (s.status === "fechado") return s.tipo === "agendamento" ? P.servico : P.comida;
  const base = P[profissaoDe(s.nicho, s.nome ?? "", s.tipo)];
  const ia = pacoteIaValido(s);
  if (!ia) return base;
  const limpo = Object.fromEntries(Object.entries(ia).filter(([k, v]) => k !== "nicho" && v !== "" && v != null));
  // Profissão conhecida: o pacote fixo manda; a IA só preenche nicho fora da lista.
  if (REGRAS.some(([, re]) => re.test(sem(s.nicho ?? "")))) return base;
  return { ...P.servico, ...limpo, id: "servico", comida: false } as Pacote;
}

/** Textos guardados que pertencem à profissão; ao trocar de profissão, são apagados para o pacote novo assumir. */
export const TEXTOS_DA_PROFISSAO = ["titulo_catalogo", "sub_catalogo", "titulo_final", "texto_final", "titulo_como", "diferenciais", "sabores"] as const;

export function limparTextosProfissao(textos: Record<string, string>): Record<string, string> {
  const out = { ...textos };
  for (const k of TEXTOS_DA_PROFISSAO) delete out[k];
  return out;
}

/** Slogan e descrição-modelo por profissão: ponto de partida editável, nunca dado do cliente. */
const MARCA: Record<ProfissaoId, { slogan: string; descricao: string }> = {
  comida: { slogan: "Comida de verdade, feita todo dia", descricao: "Pratos preparados na hora, com tempero caseiro e ingredientes frescos. Peça pelo WhatsApp e receba quentinho." },
  confeitaria: { slogan: "Doces feitos à mão para os seus melhores momentos", descricao: "Bolos, doces e encomendas personalizadas, preparados com ingredientes escolhidos e muito capricho." },
  mercado: { slogan: "Tudo o que a sua casa precisa, perto de você", descricao: "Hortifruti, padaria, açougue e mercearia com atendimento de bairro. Monte sua lista e peça pelo WhatsApp." },
  pet: { slogan: "Cuidado de verdade para quem é da família", descricao: "Banho, tosa, ração e acessórios com carinho e atenção. Agende o horário do seu pet pelo WhatsApp." },
  mecanica: { slogan: "Seu carro em boas mãos", descricao: "Revisão, freios, suspensão e troca de óleo com diagnóstico honesto e serviço explicado. Agende uma avaliação." },
  pintura: { slogan: "Acabamento que devolve o brilho do seu carro", descricao: "Pintura automotiva, funilaria, polimento e martelinho de ouro com acabamento caprichado. Agende uma avaliação." },
  beleza: { slogan: "Seu momento de se cuidar", descricao: "Serviços de beleza e estética com hora marcada, produtos de qualidade e atendimento atencioso." },
  servico: { slogan: "Serviço bem feito, do começo ao fim", descricao: "Atendimento com hora marcada, orçamento claro e compromisso com o resultado." },
  loja: { slogan: "Qualidade e atendimento de perto", descricao: "Produtos selecionados e atendimento personalizado. Escolha e faça seu pedido pelo WhatsApp." },
  eletricista: { slogan: "Energia com segurança na sua casa", descricao: "Instalações, manutenção, quadro de luz e iluminação feitos dentro das normas. Agende uma visita." },
  encanador: { slogan: "Vazamento resolvido de vez", descricao: "Desentupimento, conserto de vazamentos e instalações hidráulicas com atendimento rápido. Agende uma visita." },
  dentista: { slogan: "Seu sorriso cuidado com atenção", descricao: "Consultas, limpeza, clareamento e ortodontia com atendimento humanizado e tecnologia. Agende sua consulta." },
  criador_ia: { slogan: "Inteligência artificial a favor do seu negócio", descricao: "Conteúdo, vídeos, imagens e automações criados com IA, sob medida para a sua marca." },
  seguranca: { slogan: "Sua casa e seu patrimônio mais seguros", descricao: "Câmeras, gravadores, cercas elétricas, alarmes e interfones com instalação profissional. Entrega e instalação combinadas pelo WhatsApp." },
  design: { slogan: "Sua marca com cara própria", descricao: "Identidade visual, logo e peças para redes sociais que fazem a sua marca ser lembrada." },
};

export function marcaDaProfissao(nicho: string | null | undefined, tipo?: string | null): { slogan: string; descricao: string } {
  return MARCA[profissaoDe(nicho, "", tipo)];
}
