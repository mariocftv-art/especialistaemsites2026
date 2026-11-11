// Virtual example content for the visual-model previews. Never stored.
// Every visual model with an example has its OWN example: own name, texts, services/dishes and photos
// (src/assets/exemplos/<modelo>-1..3.jpg). No photo or text is shared between two models.
import type { Foto, Produto, SiteBundle } from "./tipos";
import type { Pacote } from "./profissao";

type Item = [nome: string, descricao: string, foto: 1 | 2 | 3];
type Txt = Pick<Pacote, "menu" | "catalogo" | "subCatalogo" | "passos" | "tituloFinal" | "textoFinal" | "botao" | "botaoFechado" | "destaque" | "historia">;
export interface Exemplo {
  id: string;
  nome: string;
  nicho: string;
  slogan: string;
  sobre: string;
  categoria: string;
  tipo: "pedido" | "agendamento";
  itens: Item[];
  textos: Txt;
}

/** Scheduling example: all texts speak about that profession. */
const A = (id: string, nome: string, nicho: string, slogan: string, sobre: string, categoria: string, itens: Item[], t: { oque: string; titulo: string; final: string; botao: string; destaque: string }): Exemplo => ({
  id, nome, nicho, slogan, sobre, categoria, tipo: "agendamento", itens,
  textos: {
    menu: "Serviços", catalogo: categoria, subCatalogo: `Escolha ${t.oque} e marque pelo WhatsApp.`,
    passos: [[`Escolha ${t.oque}`, "Veja a lista e toque no que você precisa."], ["Escolha dia e horário", "Marque o melhor momento para você."], ["Envie pelo WhatsApp", "A gente confirma o seu horário rapidinho."]],
    tituloFinal: t.titulo, textoFinal: t.final, botao: t.botao, botaoFechado: t.botao, destaque: t.destaque, historia: sobre,
  },
});

/** Food example: each food style with its own dishes and own words. */
const C = (id: string, nome: string, nicho: string, slogan: string, sobre: string, categoria: string, itens: Item[], t: { oque: string; titulo: string; final: string; destaque: string }): Exemplo => ({
  id, nome, nicho, slogan, sobre, categoria, tipo: "pedido", itens,
  textos: {
    menu: "Cardápio", catalogo: categoria, subCatalogo: `Escolha ${t.oque} e monte o seu pedido.`,
    passos: [[`Escolha ${t.oque}`, "Toque no + do que você quiser."], ["Confira o pedido", "Veja o resumo e escolha entrega ou retirada."], ["Envie pelo WhatsApp", "O pedido chega pronto para a gente confirmar."]],
    tituloFinal: t.titulo, textoFinal: t.final, botao: "Fazer pedido", botaoFechado: "Pedir para o próximo dia de abertura", destaque: t.destaque, historia: sobre,
  },
});

const sobre = (o: string) => `${o} de exemplo, para mostrar como fica o seu site.`;

export const EXEMPLOS: Record<string, Exemplo> = {
  // ---- Beleza
  aurora: A("aurora", "Studio Bela Exemplo", "Salão de beleza", "Cabelo, unhas e maquiagem com hora marcada.", sobre("Um salão"), "Serviços do salão", [["Corte e escova", "Corte feito para o seu rosto e escova.", 2], ["Manicure e pedicure", "Unhas cuidadas e esmaltação.", 3], ["Maquiagem", "Para festas, eventos e o dia a dia.", 1]], { oque: "o serviço", titulo: "Bora se cuidar?", final: "Marque o seu horário no salão pelo WhatsApp.", botao: "Agendar horário", destaque: "Atendimento com hora marcada" }),
  glow: A("glow", "Glow Estética Exemplo", "Estética facial, sobrancelhas e cílios", "Pele, sobrancelha e cílios do jeito que você sonha.", sobre("Um studio de estética"), "Tratamentos", [["Limpeza de pele", "Pele limpa, macia e iluminada.", 1], ["Design de sobrancelhas", "Desenho feito para o seu rosto.", 2], ["Extensão de cílios", "Fio a fio, com acabamento natural.", 3]], { oque: "o tratamento", titulo: "Seu momento de brilhar", final: "Marque o seu tratamento pelo WhatsApp.", botao: "Agendar tratamento", destaque: "Produtos de qualidade" }),
  zen: A("zen", "Zen Spa Exemplo", "Spa e terapias de relaxamento", "Uma pausa para o corpo e para a mente.", sobre("Um spa"), "Terapias", [["Aromaterapia", "Óleos essenciais para relaxar.", 2], ["Reflexologia nos pés", "Alívio e leveza para o dia.", 3], ["Day spa", "Um período inteiro só para você.", 1]], { oque: "a terapia", titulo: "Respire. Você merece.", final: "Marque a sua terapia pelo WhatsApp.", botao: "Agendar terapia", destaque: "Ambiente calmo e acolhedor" }),
  navalha: A("navalha", "Barbearia Exemplo", "Barbearia", "Corte, barba e toalha quente.", sobre("Uma barbearia"), "Serviços da barbearia", [["Corte masculino", "Na tesoura ou na máquina.", 2], ["Barba completa", "Com toalha quente e navalha.", 3], ["Corte e barba", "O combo completo.", 1]], { oque: "o serviço", titulo: "Bora dar um tapa no visual?", final: "Marque o seu horário na cadeira pelo WhatsApp.", botao: "Agendar horário", destaque: "Sem fila, com hora marcada" }),
  tattoo: A("tattoo", "Estúdio Tattoo Exemplo", "Estúdio de tatuagem", "Arte na pele, com projeto feito para você.", sobre("Um estúdio"), "Serviços do estúdio", [["Tatuagem fine line", "Traço fino e delicado.", 2], ["Tatuagem colorida", "Projeto exclusivo, com cor.", 3], ["Orçamento do projeto", "Conte a ideia e a gente desenha.", 1]], { oque: "o estilo", titulo: "Qual é a sua próxima arte?", final: "Mande a sua ideia pelo WhatsApp e marque a sessão.", botao: "Marcar sessão", destaque: "Material descartável e estúdio limpo" }),
  // ---- Saúde e esporte
  odonto: A("odonto", "Odonto Sorriso Exemplo", "Dentista e odontologia", "Cuidado com o seu sorriso, sem pressa.", sobre("Um consultório"), "Tratamentos", [["Consulta e avaliação", "Exame completo da boca e dos dentes.", 2], ["Limpeza", "Remoção de tártaro e polimento.", 1], ["Clareamento", "Dentes mais brancos com acompanhamento.", 3]], { oque: "o tratamento", titulo: "Vamos cuidar do seu sorriso?", final: "Marque a sua consulta pelo WhatsApp.", botao: "Agendar consulta", destaque: "Atendimento humanizado" }),
  sorriso: A("sorriso", "Sorriso Kids e Orto Exemplo", "Odontopediatria e ortodontia", "Dentista para crianças e aparelho para todas as idades.", sobre("Uma clínica odontológica"), "Tratamentos", [["Dentista para crianças", "Consulta leve e divertida.", 1], ["Aparelho fixo", "Avaliação e manutenção.", 2], ["Alinhador transparente", "Dentes alinhados sem aparecer.", 3]], { oque: "o tratamento", titulo: "Sorriso bonito em qualquer idade", final: "Marque a avaliação pelo WhatsApp.", botao: "Agendar avaliação", destaque: "Clínica pensada para a família" }),
  pulse: A("pulse", "Academia Exemplo", "Academia", "Treino com acompanhamento de perto.", sobre("Uma academia"), "Planos e aulas", [["Musculação", "Treino montado para o seu objetivo.", 2], ["Aula experimental", "Venha conhecer sem compromisso.", 1], ["Treino funcional", "Aulas em grupo, cheias de energia.", 3]], { oque: "a aula", titulo: "Bora treinar?", final: "Marque a sua aula experimental pelo WhatsApp.", botao: "Agendar aula", destaque: "Professores acompanhando de perto" }),
  arena: A("arena", "Arena Lutas Exemplo", "Academia de lutas", "Boxe, muay thai e jiu-jitsu para todos os níveis.", sobre("Uma academia de lutas"), "Modalidades", [["Boxe", "Técnica, condicionamento e foco.", 1], ["Muay thai", "Chutes, joelhadas e muito suor.", 2], ["Jiu-jitsu", "Arte suave no tatame.", 3]], { oque: "a modalidade", titulo: "Entre no ringue", final: "Marque a sua aula experimental pelo WhatsApp.", botao: "Agendar aula", destaque: "Turmas do iniciante ao avançado" }),
  pilates: A("pilates", "Studio Pilates Exemplo", "Pilates e fisioterapia", "Movimento, postura e bem-estar.", sobre("Um studio"), "Atendimentos", [["Aula de pilates", "Em aparelhos, com turmas pequenas.", 2], ["Fisioterapia", "Avaliação e tratamento individual.", 3], ["Aula experimental", "Conheça o studio.", 1]], { oque: "o atendimento", titulo: "Seu corpo agradece", final: "Marque a sua aula pelo WhatsApp.", botao: "Agendar aula", destaque: "Turmas pequenas" }),
  vida: A("vida", "Vida Nutrição Exemplo", "Nutricionista", "Alimentação leve, sem dieta maluca.", sobre("Um consultório de nutrição"), "Consultas", [["Consulta nutricional", "Plano alimentar feito para você.", 1], ["Avaliação corporal", "Bioimpedância e medidas.", 2], ["Acompanhamento on-line", "Retornos por vídeo.", 3]], { oque: "a consulta", titulo: "Comer bem pode ser simples", final: "Marque a sua consulta pelo WhatsApp.", botao: "Agendar consulta", destaque: "Plano feito para a sua rotina" }),
  prime: A("prime", "Clínica Prime Exemplo", "Clínica médica e dermatologia", "Consultas com tempo e atenção.", sobre("Uma clínica"), "Especialidades", [["Clínico geral", "Consulta completa e check-up.", 2], ["Dermatologia", "Pele, cabelo e unhas.", 3], ["Check-up", "Exames de rotina organizados.", 1]], { oque: "a especialidade", titulo: "Sua saúde em boas mãos", final: "Marque a sua consulta pelo WhatsApp.", botao: "Agendar consulta", destaque: "Atendimento sem pressa" }),
  // ---- Serviços
  petshop: A("petshop", "Pet Shop Exemplo", "Pet shop", "Banho, tosa e carinho para o seu pet.", sobre("Um pet shop"), "Serviços para o seu pet", [["Banho", "Banho com produtos próprios para pets.", 2], ["Banho e tosa", "Tosa higiênica ou na tesoura.", 3], ["Creche", "Diversão enquanto você trabalha.", 1]], { oque: "o serviço", titulo: "Seu pet cheiroso e feliz", final: "Marque o banho pelo WhatsApp.", botao: "Agendar banho e tosa", destaque: "Cuidado com carinho" }),
  patas: A("patas", "Patas Veterinária Exemplo", "Clínica veterinária e hotel para pets", "Saúde e hospedagem para cães e gatos.", sobre("Uma clínica veterinária"), "Atendimentos", [["Consulta veterinária", "Exame completo do seu pet.", 1], ["Vacinas", "Carteirinha sempre em dia.", 2], ["Hotel e creche", "Hospedagem com brincadeiras.", 3]], { oque: "o atendimento", titulo: "Saúde para quem você ama", final: "Marque a consulta do seu pet pelo WhatsApp.", botao: "Agendar consulta", destaque: "Veterinários dedicados" }),
  oficina: A("oficina", "Oficina Exemplo", "Oficina mecânica", "Seu carro em boas mãos.", sobre("Uma oficina"), "Serviços da oficina", [["Revisão completa", "Checagem geral do carro.", 2], ["Troca de óleo", "Óleo e filtro.", 3], ["Freios e suspensão", "Diagnóstico e reparo.", 1]], { oque: "o serviço", titulo: "Carro bom é carro revisado", final: "Marque a revisão pelo WhatsApp.", botao: "Agendar avaliação", destaque: "Orçamento sem compromisso" }),
  garagem: A("garagem", "Garagem Pneus Exemplo", "Mecânica de pneus, alinhamento e balanceamento", "Pneu novo, carro alinhado.", sobre("Uma garagem de pneus"), "Serviços", [["Troca de pneus", "Montagem rápida.", 1], ["Alinhamento", "Com equipamento a laser.", 2], ["Balanceamento", "Direção firme e sem vibração.", 3]], { oque: "o serviço", titulo: "Rodando liso", final: "Marque o alinhamento pelo WhatsApp.", botao: "Agendar serviço", destaque: "Serviço na hora" }),
  classico: A("classico", "Clássicos Exemplo", "Restauração de carros antigos", "Carro antigo tratado como joia.", sobre("Uma oficina de restauração"), "Serviços", [["Restauração completa", "Lataria, pintura e cromados.", 1], ["Motor original", "Revisão e restauro do motor.", 2], ["Estofamento em couro", "Bancos refeitos à mão.", 3]], { oque: "o serviço", titulo: "História sobre rodas", final: "Conte sobre o seu carro pelo WhatsApp.", botao: "Pedir avaliação", destaque: "Trabalho artesanal" }),
  lavajato: A("lavajato", "Lava-jato Exemplo", "Lava-jato e estética automotiva", "Carro limpo por dentro e por fora.", sobre("Um lava-jato"), "Serviços", [["Lavagem simples", "Por fora, com secagem.", 2], ["Lavagem completa", "Por dentro e por fora.", 3], ["Polimento", "Brilho na pintura.", 1]], { oque: "a lavagem", titulo: "Carro brilhando hoje", final: "Marque a lavagem pelo WhatsApp.", botao: "Agendar lavagem", destaque: "Sem fila, com hora marcada" }),
  advocacia: A("advocacia", "Escritório de Advocacia Exemplo", "Escritório de advocacia", "Orientação jurídica clara e próxima.", sobre("Um escritório"), "Áreas de atuação", [["Consulta jurídica", "Entenda o seu caso.", 2], ["Direito de família", "Divórcio, pensão e guarda.", 3], ["Direito do trabalho", "Orientação para o trabalhador.", 1]], { oque: "a área", titulo: "Seu direito, explicado", final: "Marque a sua consulta pelo WhatsApp.", botao: "Agendar consulta", destaque: "Atendimento sigiloso" }),
  // ---- Lojas e outros
  moda: A("moda", "Loja de Moda Exemplo", "Loja de roupas", "Roupas para o seu estilo.", sobre("Uma loja"), "Coleção", [["Vestidos", "Peças para o dia e para a noite.", 2], ["Camisetas", "Básicas e estampadas.", 3], ["Acessórios", "Bolsas, cintos e bijuterias.", 1]], { oque: "a peça", titulo: "Seu estilo, sua cara", final: "Separe a sua peça pelo WhatsApp.", botao: "Reservar peça", destaque: "Coleção nova toda semana" }),
  urbano: A("urbano", "Urbano Streetwear Exemplo", "Loja de streetwear", "Moletom, tênis e boné com atitude.", sobre("Uma loja de streetwear"), "Drops", [["Moletons", "Oversized e confortáveis.", 1], ["Tênis e camisetas", "Básicos que combinam com tudo.", 2], ["Bonés e bucket hats", "Para fechar o look.", 3]], { oque: "o drop", titulo: "Da rua para o seu armário", final: "Separe a sua peça pelo WhatsApp.", botao: "Reservar peça", destaque: "Peças de tiragem pequena" }),
  noite: A("noite", "Noite de Gala Exemplo", "Aluguel de roupas de festa", "Vestido longo e traje a rigor para a sua noite.", sobre("Uma loja de roupas de festa"), "Para a sua festa", [["Vestidos de festa", "Longos, bordados e brilhantes.", 1], ["Ternos e smokings", "Traje a rigor sob medida.", 2], ["Bolsas e sapatos", "Os detalhes que brilham.", 3]], { oque: "a peça", titulo: "Brilhe na sua noite", final: "Marque a sua prova pelo WhatsApp.", botao: "Agendar prova", destaque: "Ajuste feito na loja" }),
  neon: A("neon", "Neon Games Exemplo", "Loja gamer", "Tudo para o seu setup.", sobre("Uma loja gamer"), "Para o seu setup", [["Cadeiras e consoles", "Conforto para longas partidas.", 1], ["PC gamer montado", "Montagem sob medida.", 2], ["Headset, mouse e controle", "Periféricos com luz.", 3]], { oque: "o produto", titulo: "Level up no seu setup", final: "Peça o seu orçamento pelo WhatsApp.", botao: "Pedir orçamento", destaque: "Montagem e testes na loja" }),
  tech: A("tech", "Assistência Exemplo", "Assistência técnica de celulares", "Conserto de celular com garantia.", sobre("Uma assistência"), "Serviços", [["Troca de tela", "Para os principais modelos.", 2], ["Troca de bateria", "Celular durando o dia todo.", 3], ["Acessórios", "Capas, películas e carregadores.", 1]], { oque: "o conserto", titulo: "Celular novo de novo", final: "Peça o seu orçamento pelo WhatsApp.", botao: "Pedir orçamento", destaque: "Garantia no conserto" }),
  kids: A("kids", "Festa Kids Exemplo", "Festa infantil", "A festa que a criançada nunca esquece.", sobre("Uma empresa de festa infantil"), "Pacotes de festa infantil", [["Decoração infantil", "Tema à escolha da criança.", 2], ["Mesa temática", "Montagem completa com enfeites.", 3], ["Arco de balões", "Colorido e cheio de alegria.", 1]], { oque: "o pacote", titulo: "Vamos fazer a festa?", final: "Reserve a data da festa pelo WhatsApp.", botao: "Reservar data", destaque: "Montagem e desmontagem inclusas" }),
  festa: A("festa", "Festas e Eventos Exemplo", "Decoração de casamentos e eventos", "Casamento, aniversário adulto e evento de empresa.", sobre("Uma empresa de eventos"), "Eventos", [["Casamento", "Decoração com flores e velas.", 1], ["Aniversário adulto", "Balões dourados e luzes.", 2], ["Evento de empresa", "Palco, mesas e iluminação.", 3]], { oque: "o evento", titulo: "Seu evento, inesquecível", final: "Reserve a data pelo WhatsApp.", botao: "Reservar data", destaque: "Projeto feito sob medida" }),
  floral: A("floral", "Floricultura Exemplo", "Floricultura", "Flores frescas para cada momento.", sobre("Uma floricultura"), "Flores e arranjos", [["Buquê", "Montado na hora.", 2], ["Arranjo de mesa", "Para casa ou evento.", 3], ["Vaso de plantas", "Para presentear.", 1]], { oque: "o arranjo", titulo: "Diga com flores", final: "Encomende o seu arranjo pelo WhatsApp.", botao: "Encomendar flores", destaque: "Flores frescas todo dia" }),
  otica: A("otica", "Ótica Exemplo", "Ótica", "Óculos para ver e ser visto.", sobre("Uma ótica"), "Produtos e serviços", [["Óculos de grau", "Armações e lentes.", 2], ["Óculos de sol", "Proteção com estilo.", 3], ["Ajuste de armação", "Na hora.", 1]], { oque: "o produto", titulo: "Enxergue melhor", final: "Marque a sua visita pelo WhatsApp.", botao: "Agendar visita", destaque: "Ajuste na hora" }),
  limpo: A("limpo", "Limpeza Exemplo", "Limpeza residencial", "Sua casa limpa, sem dor de cabeça.", sobre("Uma empresa de limpeza"), "Serviços", [["Faxina completa", "Casa inteira, de cima a baixo.", 2], ["Limpeza pós-obra", "Tira pó e resto de obra.", 3], ["Limpeza de sofá", "Higienização com aparelho.", 1]], { oque: "a limpeza", titulo: "Casa limpa, cabeça leve", final: "Marque a sua faxina pelo WhatsApp.", botao: "Agendar limpeza", destaque: "Equipe de confiança" }),
  // ---- Comida: cada estilo com o seu prato
  brasa: C("brasa", "Na Brasa Exemplo", "Restaurante de grelhados na brasa", "Carne no carvão, do jeito certo.", sobre("Uma casa de grelhados"), "Grelhados na brasa", [["Picanha na brasa", "Fatiada com farofa e vinagrete.", 2], ["Bife ancho e linguiça", "Direto do carvão.", 1], ["Frango e legumes na brasa", "Leve e bem temperado.", 3]], { oque: "o grelhado", titulo: "Sentiu o cheiro da brasa?", final: "Peça o seu grelhado pelo WhatsApp.", destaque: "Carvão de verdade" }),
  chapa: C("chapa", "Lanche na Chapa Exemplo", "Lanchonete", "Lanche feito na chapa, na hora.", sobre("Uma lanchonete"), "Lanches na chapa", [["Smash burger", "Prensado na chapa com queijo.", 1], ["X-tudo", "Ovo, bacon, queijo e salada.", 2], ["Misto quente", "Pão na chapa, queijo derretendo.", 3]], { oque: "o lanche", titulo: "Fome de lanche?", final: "Peça o seu lanche pelo WhatsApp.", destaque: "Feito na hora" }),
  nonna: C("nonna", "Cantina Nonna Exemplo", "Cantina italiana", "Massa fresca como a da nonna.", sobre("Uma cantina italiana"), "Massas da casa", [["Massa fresca ao sugo", "Molho de tomate e manjericão.", 1], ["Lasanha à bolonhesa", "Camadas e muito queijo.", 2], ["Nhoque na manteiga", "Com sálvia.", 3]], { oque: "a massa", titulo: "Mangia che ti fa bene", final: "Peça a sua massa pelo WhatsApp.", destaque: "Massa feita em casa" }),
  fornalha: C("fornalha", "Pizzaria Fornalha Exemplo", "Pizzaria de forno a lenha", "Pizza que sai do forno a lenha.", sobre("Uma pizzaria"), "Pizzas no forno a lenha", [["Pizza margherita", "Tomate, muçarela e manjericão.", 2], ["Pizza calabresa", "Calabresa, cebola e azeitona.", 3], ["Pizza da casa", "Direto da fornalha.", 1]], { oque: "a pizza", titulo: "A fornalha já está acesa", final: "Peça a sua pizza pelo WhatsApp.", destaque: "Forno a lenha" }),
  horta: C("horta", "Horta Natural Exemplo", "Restaurante natural e saladas", "Direto da horta para o prato.", sobre("Um restaurante natural"), "Da horta", [["Salada da horta", "Folhas, legumes e sementes.", 1], ["Suco verde", "Couve, maçã e limão.", 2], ["Bowl vegetariano", "Quinoa, grão-de-bico e legumes.", 3]], { oque: "o prato", titulo: "Comer leve é bom", final: "Peça o seu prato natural pelo WhatsApp.", destaque: "Ingredientes frescos" }),
  rua: C("rua", "Pastel de Feira Exemplo", "Pastelaria e comida de rua", "O sabor da feira, perto de você.", sobre("Uma barraca de comida de rua"), "Da feira", [["Pastel de feira", "Crocante e recheado.", 1], ["Cachorro-quente prensado", "Com purê e milho.", 2], ["Caldo de cana", "Com limão, geladinho.", 3]], { oque: "o lanche", titulo: "Bateu vontade de feira?", final: "Peça o seu pastel pelo WhatsApp.", destaque: "Frito na hora" }),
  mare: C("mare", "Quiosque Maré Exemplo", "Quiosque de praia e frutos do mar", "Peixe fresco com pé na areia.", sobre("Um quiosque de praia"), "Do mar", [["Peixe frito", "Com fritas e salada.", 1], ["Moqueca", "Peixe e camarão na panela de barro.", 2], ["Camarão empanado", "Crocante, com limão.", 3]], { oque: "o prato", titulo: "Bora pra praia?", final: "Peça o seu prato do mar pelo WhatsApp.", destaque: "Peixe fresco do dia" }),
  boteco: C("boteco", "Boteco Exemplo", "Bar e boteco", "Petisco bom e conversa boa.", sobre("Um boteco"), "Petiscos", [["Porção da casa", "Petiscos variados para a mesa.", 1], ["Torresmo e mandioca", "Crocante por fora.", 2], ["Bolinho de bacalhau e coxinha", "Clássicos de boteco.", 3]], { oque: "o petisco", titulo: "Bora pro boteco?", final: "Peça os seus petiscos pelo WhatsApp.", destaque: "Petisco feito na hora" }),
  sushi: C("sushi", "Sushi Exemplo", "Restaurante japonês", "Culinária japonesa feita na hora.", sobre("Um restaurante japonês"), "Cardápio japonês", [["Niguiri do chef", "Peixe fresco sobre arroz.", 1], ["Combinado", "Sashimi, uramaki e niguiri.", 2], ["Lámen", "Caldo, ovo e chashu.", 3]], { oque: "o prato", titulo: "Itadakimasu", final: "Peça o seu combinado pelo WhatsApp.", destaque: "Peixe fresco" }),
  rustico: C("rustico", "Churrascaria Rústica Exemplo", "Churrascaria", "Rodízio de carnes no espeto.", sobre("Uma churrascaria"), "Na churrascaria", [["Rodízio de carnes", "Picanha cortada na mesa.", 1], ["Espetos na brasa", "Variedade de carnes.", 2], ["Buffet de acompanhamentos", "Saladas, arroz e pão de queijo.", 3]], { oque: "a opção", titulo: "O espeto está passando", final: "Reserve ou peça pelo WhatsApp.", destaque: "Carnes selecionadas" }),
  churrasco: C("churrasco", "Espetinho Exemplo", "Espetinho e churrasco para levar", "Espetinho na brasa e kit churrasco.", sobre("Uma casa de espetinhos"), "Espetinhos", [["Espetinhos variados", "Carne, frango e queijo coalho.", 1], ["Kit churrasco", "Carne, linguiça, farofa e vinagrete.", 2], ["Coração e kafta", "Com farofa.", 3]], { oque: "o espetinho", titulo: "Espetinho saindo!", final: "Peça os seus espetinhos pelo WhatsApp.", destaque: "Assado na hora" }),
  mexicano: C("mexicano", "Cantina Mexicana Exemplo", "Restaurante mexicano", "Tacos, burritos e muito sabor.", sobre("Uma cantina mexicana"), "Cardápio mexicano", [["Tacos al pastor", "Com coentro, cebola e limão.", 1], ["Burrito", "Feijão, arroz e carne.", 2], ["Nachos", "Queijo, jalapeño e pico de gallo.", 3]], { oque: "o prato", titulo: "¡Ándale!", final: "Peça o seu prato mexicano pelo WhatsApp.", destaque: "Tempero mexicano" }),
  arabe: C("arabe", "Casa Árabe Exemplo", "Restaurante árabe", "Esfiha, quibe e homus de verdade.", sobre("Uma casa árabe"), "Cardápio árabe", [["Mesa árabe", "Esfiha, quibe, homus e tabule.", 1], ["Shawarma", "Frango com molho de alho.", 2], ["Esfiha aberta", "Saída do forno.", 3]], { oque: "o prato", titulo: "Sahtein!", final: "Peça o seu prato árabe pelo WhatsApp.", destaque: "Receitas de família" }),
  nordeste: C("nordeste", "Sabor do Nordeste Exemplo", "Restaurante nordestino", "Comida nordestina com tempero de casa.", sobre("Um restaurante nordestino"), "Cardápio nordestino", [["Baião de dois com carne de sol", "Com macaxeira.", 1], ["Tapioca", "Queijo coalho e coco.", 2], ["Acarajé", "Com vatapá e camarão.", 3]], { oque: "o prato", titulo: "Arretado de bom", final: "Peça o seu prato nordestino pelo WhatsApp.", destaque: "Tempero do sertão" }),
};

/** Visual model id → its own example (same id). Doces models keep the real confeitaria example site. */
export const EXEMPLO_DO_MODELO: Record<string, string> = Object.fromEntries(Object.keys(EXEMPLOS).map((k) => [k, k]));

/** Example site slug used as a shell for the preview. */
export function siteExemploDoModelo(modeloId: string, categoria: string) {
  if (EXEMPLO_DO_MODELO[modeloId]) return "marmitaria-modelo"; // only used as a shell; content is replaced
  return categoria === "Doces e bebidas" ? "confeitaria-modelo" : "marmitaria-modelo";
}

const arquivos = import.meta.glob<string>("/src/assets/exemplos/*.jpg", { eager: true, import: "default" });

/** Own photo of the model, or "" (reserved space) when it doesn't exist yet. Never another model's photo. */
export function fotoExemplo(id: string, n: 1 | 2 | 3) {
  return arquivos[`/src/assets/exemplos/${id}-${n}.jpg`] ?? "";
}

/** Replace the shell site's content with the model's own example. Keeps colors/model already applied. */
export function aplicarExemplo(base: SiteBundle, exemploId: string): SiteBundle {
  const e = EXEMPLOS[exemploId];
  if (!e) return base;
  const sid = base.site.id;
  const foto = (n: 1 | 2 | 3, tipo: string, ordem: number): Foto | null => {
    const url = fotoExemplo(e.id, n);
    return url ? { id: `ex:${e.id}:${tipo}:${n}`, site_id: sid, tipo, url, url_original: null, legenda: null, ordem } : null;
  };
  // Each photo appears once in the page photos: two in the cover, the third in the gallery.
  const fotos = [foto(1, "hero", 0), foto(2, "hero", 1), foto(3, "galeria", 2)].filter(Boolean) as Foto[];
  const produtos: Produto[] = e.itens.map(([nome, descricao, n], i) => ({
    id: `ex:${e.id}:${i}`, site_id: sid, nome, descricao, categoria: e.categoria, subcategoria: null, preco: 0, preco_promocional: null,
    preco_texto: null, a_partir_de: false, ativo: true, ordem: i, dias: [], data_produto: null, mostrar_data: false, foto_exemplo: true,
    foto_url: fotoExemplo(e.id, n) || null, forma_venda: null, peso_unidade_g: null, codigo_barras: null, tag: null, unidade: null,
  }));
  const site = {
    ...base.site, nome: e.nome, nicho: e.nicho, tipo: e.tipo, slogan: e.slogan, descricao: e.sobre, frase_marca: null,
    logo_url: null, pacote_ia: null, pacote_exemplo: e.textos, estrutura_categorias: null, mostrar_demo: false, entrega: false, bloquear_por_dia: false, nota_google: null, total_avaliacoes: null,
  } as SiteBundle["site"];
  return { ...base, site, produtos, fotos, avaliacoes: [], perguntas: [], textos: {}, promocoes: [] };
}
