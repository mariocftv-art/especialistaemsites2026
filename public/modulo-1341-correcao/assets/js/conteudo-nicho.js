/* Conteúdo por nicho — Módulo 1341
   A ficha guarda só nome, ramo, WhatsApp e horários. O CONTEÚDO (textos
   e fotos) vem daqui, pelo ramo: quando a pessoa muda o ramo na ficha,
   a prévia inteira muda — textos E fotos — ao carregar a página.
   O pacote é resolvido sozinho: ramo explícito ganha do nome; se o ramo
   não foi editado, o NOME da empresa também vale ("mr segurança maxima"
   vira segurança). Ramo fora do catálogo cai no conteúdo da padaria
   (demo padrão), mas nome, ramo, WhatsApp e horários continuam vindo
   da ficha. Chave = texto normalizado (minúsculo, sem acento).
   Apelidos (ALIASES): "Técnico em segurança", "Segurança eletrônica",
   "Segurança máxima", "CFTV", "Monitoramento", "Câmeras", "Alarme"
   usam o pacote do nicho Segurança; "Celular" usa Celulares e
   "Eletrônico" usa Eletrônicos. As fotos de técnico em segurança
   continuam no disco (assets/img/produtos/tecnico-seguranca/) para
   um pacote próprio futuro. */
(function () {
  var BASE = "../assets/img/produtos/";
  var CONTEUDO_NICHO = {
    "padaria": {
      tipo: "produtos",
      heroTitulo: "Pão fresco, feito na hora.",
      heroSub: "Forno aceso de madrugada, pão quentinho o dia todo e bolo de receita de família.",
      produtosTitulo: "Feito na hora, todo dia.",
      produtosSub: "Pão, bolo e salgado com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do forno para a sua mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que quiser." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o pedido para hoje." },
        { titulo: "03 · Retire", texto: "Busque no balcão no horário combinado, quentinho." }
      ],
      sobreTitulo: "Uma padaria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} abre cedo, assa o pão na hora e conhece cada cliente pelo nome. Aqui o fermento é natural, o bolo é de receita de família e o salgado sai do forno o dia todo.",
      revelacao: ["Não é só pão.", "É o cheiro da manhã, o forno aceso e a mesa posta — todos os dias, sem falta."],
      selos: ["Forno a lenha", "Receita de família", "Aberto cedo"],
      heroImg: BASE + "pao-frances.webp",
      produtos: [
        { nome: "Pão Francês", desc: "Crocante por fora, macio por dentro. Assado na hora, todos os dias.", img: BASE + "pao-frances.webp" },
        { nome: "Bolo de Chocolate", desc: "Cobertura brilhante e fatia generosa. O queridinho da casa.", img: BASE + "bolo-chocolate.webp" },
        { nome: "Coxinha", desc: "Dourada e crocante, com recheio de frango. Feita na hora.", img: BASE + "coxinha.webp" },
        { nome: "Pão Doce", desc: "Macio, com açúcar cristalizado. Perfeito com um café passado.", img: BASE + "pao-doce.webp" }
      ],
      categorias: [
        { nome: "Pães", img: BASE + "pao-frances.webp" },
        { nome: "Bolos", img: BASE + "bolo-chocolate.webp" },
        { nome: "Salgados", img: BASE + "coxinha.webp" },
        { nome: "Doces", img: BASE + "pao-doce.webp" }
      ],
      beneficios: [
        { titulo: "Pão sempre fresquinho", texto: "Pão assado na hora, várias vezes ao dia." },
        { titulo: "Receita de família", texto: "Bolo e doce com receita passada de geração em geração." },
        { titulo: "Preço justo", texto: "Qualidade de padaria artesanal sem pesar no bolso." },
        { titulo: "Perto de casa", texto: "A padaria do bairro, aberta cedo para o café da manhã." }
      ],
      faq: [
        { pergunta: "Vocês fazem bolo de festa por encomenda?", resposta: "Sim, é só chamar no WhatsApp e encomendar para a data da festa." },
        { pergunta: "O pão é assado na hora?", resposta: "Sim, o forno trabalha o dia todo e o pão sai fresquinho várias vezes ao dia." },
        { pergunta: "Vocês fazem salgado para festa?", resposta: "Sim, encomende pelo WhatsApp com antecedência e retire no dia combinado." },
        { pergunta: "Qual é o horário de funcionamento?", resposta: "Os horários estão no site e no WhatsApp da padaria." }
      ],
      avaliacoes: [
        { nome: "Mariana S.", tempo: "há 2 semanas", texto: "O pão francês daqui é o melhor do bairro, sempre quentinho." },
        { nome: "Carlos H.", tempo: "há 1 mês", texto: "Compro o bolo de chocolate toda semana, nunca decepciona." },
        { nome: "Fernanda L.", tempo: "há 3 dias", texto: "Atendimento ótimo e a coxinha é fresquinha, feita na hora." }
      ]
    },
    "eletronicos": {
      tipo: "produtos",
      heroTitulo: "Tecnologia nova, preço justo.",
      heroSub: "TV, celular, notebook e som com garantia e entrega rápida — tudo original, tudo com nota.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à entrega em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o preço e a entrega." },
        { titulo: "03 · Retire", texto: "Busque na loja ou receba em casa, com garantia." }
      ],
      sobreTitulo: "Uma loja de eletrônicos de confiança.",
      sobreTexto: "A {nome} só vende produto original, com nota fiscal e garantia. Aqui você testa antes de levar e tira qualquer dúvida com quem entende.",
      revelacao: ["Não é só tecnologia.", "É o filme na tela grande, a música alta e o trabalho sem travar — todos os dias."],
      selos: ["Produto original", "Garantia", "Entrega rápida"],
      heroImg: BASE + "eletronicos/hero.webp",
      produtos: [
        { nome: "Smart TV", desc: "Tela grande, imagem nítida e som que enche a sala.", img: BASE + "eletronicos/smart-tv.webp" },
        { nome: "Smartphone", desc: "Câmera boa, bateria para o dia todo e tela brilhante.", img: BASE + "eletronicos/smartphone.webp" },
        { nome: "Notebook", desc: "Rápido para trabalhar, estudar e assistir.", img: BASE + "eletronicos/notebook.webp" },
        { nome: "Caixa de som", desc: "Som alto e limpo, para levar para onde quiser.", img: BASE + "eletronicos/caixa-de-som.webp" }
      ],
      categorias: [
        { nome: "TVs", img: BASE + "eletronicos/smart-tv.webp" },
        { nome: "Celulares", img: BASE + "eletronicos/smartphone.webp" },
        { nome: "Notebooks", img: BASE + "eletronicos/notebook.webp" },
        { nome: "Som", img: BASE + "eletronicos/caixa-de-som.webp" }
      ],
      beneficios: [
        { titulo: "Produto original", texto: "Só produto original, com nota fiscal." },
        { titulo: "Garantia", texto: "Todos os produtos com garantia." },
        { titulo: "Atendimento de quem entende", texto: "Dúvida respondida por quem conhece o produto." },
        { titulo: "Entrega rápida", texto: "Retire na loja ou receba em casa." }
      ],
      faq: [
        { pergunta: "Os produtos têm garantia?", resposta: "Sim, todos os produtos originais têm garantia." },
        { pergunta: "Posso testar antes de comprar?", resposta: "Sim, na loja você testa o produto antes de levar." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "O produto vem com nota fiscal?", resposta: "Sim, tudo com nota fiscal." }
      ],
      avaliacoes: [
        { nome: "Rafael M.", tempo: "há 1 semana", texto: "Comprei a TV aqui, preço justo e me ajudaram a escolher." },
        { nome: "Juliana P.", tempo: "há 2 semanas", texto: "Atendimento nota dez, testei o celular antes de levar." },
        { nome: "Diego A.", tempo: "há 1 mês", texto: "Notebook com garantia e nota fiscal, sem dor de cabeça." }
      ]
    },
    "celulares": {
      tipo: "produtos",
      heroTitulo: "Celular novo, preço justo.",
      heroSub: "Smartphone, capa, carregador e fone com garantia — tudo original, tudo com nota.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à entrega em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o preço e a entrega." },
        { titulo: "03 · Retire", texto: "Busque na loja ou receba em casa, com garantia." }
      ],
      sobreTitulo: "Uma loja de celulares de confiança.",
      sobreTexto: "A {nome} só vende produto original, com nota fiscal e garantia. Aqui você testa antes de levar e tira qualquer dúvida com quem entende.",
      revelacao: ["Não é só celular.", "É a foto boa, a conversa sem travar e a bateria para o dia todo."],
      selos: ["Produto original", "Garantia", "Entrega rápida"],
      heroImg: BASE + "celulares/hero.webp",
      produtos: [
        { nome: "Smartphone", desc: "Tela brilhante, câmera boa e bateria para o dia todo.", img: BASE + "celulares/smartphone.webp" },
        { nome: "Capa de celular", desc: "Proteção resistente, sem esconder o aparelho.", img: BASE + "celulares/capa-de-celular.webp" },
        { nome: "Carregador", desc: "Carga rápida e segura, com cabo incluído.", img: BASE + "celulares/carregador.webp" },
        { nome: "Fone de ouvido", desc: "Som limpo e grave forte, com ou sem fio.", img: BASE + "celulares/fone-de-ouvido.webp" }
      ],
      categorias: [
        { nome: "Smartphones", img: BASE + "celulares/smartphone.webp" },
        { nome: "Capas", img: BASE + "celulares/capa-de-celular.webp" },
        { nome: "Carregadores", img: BASE + "celulares/carregador.webp" },
        { nome: "Fones", img: BASE + "celulares/fone-de-ouvido.webp" }
      ],
      beneficios: [
        { titulo: "Produto original", texto: "Só aparelho e acessório original, com nota fiscal." },
        { titulo: "Garantia", texto: "Todos os produtos com garantia." },
        { titulo: "Atendimento de quem entende", texto: "Dúvida respondida por quem conhece o aparelho." },
        { titulo: "Entrega rápida", texto: "Retire na loja ou receba em casa." }
      ],
      faq: [
        { pergunta: "Os celulares têm garantia?", resposta: "Sim, todos os aparelhos originais têm garantia." },
        { pergunta: "Posso testar antes de comprar?", resposta: "Sim, na loja você testa o aparelho antes de levar." },
        { pergunta: "Vocês têm capa e película para o meu modelo?", resposta: "Chame no WhatsApp com o modelo do aparelho que a gente confirma." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Camila R.", tempo: "há 4 dias", texto: "Troquei de celular aqui, me explicaram tudo com calma." },
        { nome: "Bruno T.", tempo: "há 3 semanas", texto: "Capa e película colocadas na hora, preço bom." },
        { nome: "Patrícia N.", tempo: "há 1 mês", texto: "Fone com som ótimo, recomendo a loja." }
      ]
    },
    "eletricista": {
      tipo: "produtos",
      heroTitulo: "Luz certa, serviço garantido.",
      heroSub: "Instalação e manutenção elétrica com material de qualidade e técnico responsável.",
      produtosTitulo: "Material e serviço para a sua casa.",
      produtosSub: "Produto e serviço com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao serviço em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Diga o que precisa: instalação, troca ou reparo." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e agende a visita." },
        { titulo: "03 · Receba", texto: "O técnico vai até você e deixa tudo funcionando." }
      ],
      sobreTitulo: "Um eletricista que você pode chamar sempre.",
      sobreTexto: "A {nome} atende casa, comércio e condomínio, com material certificado e serviço garantido por escrito.",
      revelacao: ["Não é só fio.", "É a luz acesa, a tomada segura e a casa funcionando — sem susto."],
      selos: ["Material certificado", "Serviço garantido", "Atendimento rápido"],
      heroImg: BASE + "eletricista/hero.webp",
      produtos: [
        { nome: "Quadro de distribuição", desc: "Quadro novo, organizado e com proteção para a casa toda.", img: BASE + "eletricista/quadro-de-distribuicao.webp" },
        { nome: "Disjuntor", desc: "Proteção contra curto e sobrecarga, instalado certo.", img: BASE + "eletricista/disjuntor.webp" },
        { nome: "Luminária LED", desc: "Luz branca e econômica para qualquer ambiente.", img: BASE + "eletricista/luminaria-led.webp" },
        { nome: "Instalação elétrica", desc: "Instalação completa, do ponto de luz ao quadro.", img: BASE + "eletricista/instalacao-eletrica.webp" }
      ],
      categorias: [
        { nome: "Quadros", img: BASE + "eletricista/quadro-de-distribuicao.webp" },
        { nome: "Disjuntores", img: BASE + "eletricista/disjuntor.webp" },
        { nome: "Iluminação", img: BASE + "eletricista/luminaria-led.webp" },
        { nome: "Instalação", img: BASE + "eletricista/instalacao-eletrica.webp" }
      ],
      beneficios: [
        { titulo: "Técnico responsável", texto: "Serviço feito por técnico responsável." },
        { titulo: "Material certificado", texto: "Só material certificado e de qualidade." },
        { titulo: "Serviço garantido", texto: "Serviço garantido por escrito." },
        { titulo: "Atendimento rápido", texto: "Agendamento rápido pelo WhatsApp." }
      ],
      faq: [
        { pergunta: "Vocês atendem emergência?", resposta: "Chame no WhatsApp e conte o que aconteceu que a gente agenda o atendimento." },
        { pergunta: "O orçamento é gratuito?", resposta: "Chame no WhatsApp, conte o serviço e peça o orçamento sem compromisso." },
        { pergunta: "Vocês atendem condomínio e comércio?", resposta: "Sim, atendemos casa, comércio e condomínio." },
        { pergunta: "O serviço tem garantia?", resposta: "Sim, o serviço é garantido por escrito." }
      ],
      avaliacoes: [
        { nome: "Roberto C.", tempo: "há 2 semanas", texto: "Trocou o quadro da minha casa, serviço limpo e garantido." },
        { nome: "Ana B.", tempo: "há 1 mês", texto: "Chegou no horário e resolveu o problema no mesmo dia." },
        { nome: "Sérgio V.", tempo: "há 5 dias", texto: "Instalou as luminárias, ficou perfeito e com garantia." }
      ]
    },
    "seguranca": {
      tipo: "produtos",
      heroTitulo: "Sua casa protegida, dia e noite.",
      heroSub: "Câmeras, alarmes e fechaduras para você ver tudo e dormir tranquilo.",
      produtosTitulo: "Proteção para a casa toda.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à proteção em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os equipamentos com foto e escolha a proteção." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e agende a instalação." },
        { titulo: "03 · Fique tranquilo", texto: "Acompanhe tudo pelo celular, de onde estiver." }
      ],
      sobreTitulo: "Segurança de verdade, instalada por quem entende.",
      sobreTexto: "A {nome} instala e configura tudo para você: câmeras, alarme e acesso, com suporte depois da instalação.",
      revelacao: ["Não é só câmera.", "É a porta trancada, o quintal vigiado e a família tranquila — 24 horas."],
      selos: ["Instalação incluída", "Acesso pelo celular", "Suporte depois"],
      heroImg: BASE + "seguranca/hero.webp",
      produtos: [
        { nome: "Câmera de segurança", desc: "Imagem nítida de dia e de noite, direto no celular.", img: BASE + "seguranca/camera-de-seguranca.webp" },
        { nome: "Alarme", desc: "Aviso na hora se alguém tentar entrar.", img: BASE + "seguranca/alarme.webp" },
        { nome: "Fechadura digital", desc: "Abra com senha ou digital, sem chave.", img: BASE + "seguranca/fechadura-digital.webp" },
        { nome: "Interfone", desc: "Veja e fale com quem chega antes de abrir.", img: BASE + "seguranca/interfone.webp" }
      ],
      categorias: [
        { nome: "Câmeras", img: BASE + "seguranca/camera-de-seguranca.webp" },
        { nome: "Alarmes", img: BASE + "seguranca/alarme.webp" },
        { nome: "Fechaduras", img: BASE + "seguranca/fechadura-digital.webp" },
        { nome: "Interfones", img: BASE + "seguranca/interfone.webp" }
      ],
      beneficios: [
        { titulo: "Instalação incluída", texto: "A gente instala e configura tudo para você." },
        { titulo: "Acesso pelo celular", texto: "Acompanhe tudo pelo celular, de onde estiver." },
        { titulo: "Suporte depois da instalação", texto: "Depois de instalado, o suporte continua." },
        { titulo: "Equipamento de qualidade", texto: "Câmera, alarme e fechadura de boa qualidade." }
      ],
      faq: [
        { pergunta: "Consigo ver as câmeras pelo celular?", resposta: "Sim, tudo é configurado para acompanhar pelo celular." },
        { pergunta: "A instalação está incluída?", resposta: "Sim, a instalação e a configuração estão incluídas." },
        { pergunta: "E se precisar de ajuda depois?", resposta: "O suporte continua depois da instalação, é só chamar." },
        { pergunta: "Vocês atendem casa e comércio?", resposta: "Sim, atendemos casa, comércio e condomínio." }
      ],
      avaliacoes: [
        { nome: "Luciana D.", tempo: "há 1 semana", texto: "Instalaram as câmeras e agora vejo tudo pelo celular." },
        { nome: "Marcos F.", tempo: "há 2 semanas", texto: "Alarme funcionando, me sinto muito mais seguro." },
        { nome: "Tatiana G.", tempo: "há 1 mês", texto: "Equipe pontual, explicaram tudo e o suporte é ótimo." }
      ]
    },
    "mercadinho": {
      tipo: "produtos",
      heroTitulo: "Tudo para a casa, perto de você.",
      heroSub: "O básico da dispensa com preço justo e atendimento de vizinho.",
      produtosTitulo: "Da dispensa para a sua mesa.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da lista à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e monte a lista." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o pedido." },
        { titulo: "03 · Retire", texto: "Busque no balcão ou receba em casa." }
      ],
      sobreTitulo: "Um mercadinho de bairro, do jeito antigo.",
      sobreTexto: "A {nome} abre cedo e conhece cada cliente pelo nome. Aqui tem o básico da dispensa, sempre fresco e com preço justo.",
      revelacao: ["Não é só compra.", "É o arroz no ponto, o café passado e a mesa posta — todos os dias."],
      selos: ["Preço justo", "Perto de casa", "Aberto cedo"],
      heroImg: BASE + "mercadinho/hero.webp",
      produtos: [
        { nome: "Arroz 5kg", desc: "Arroz branco soltinho, pacote de 5kg.", img: BASE + "mercadinho/arroz-5kg.webp" },
        { nome: "Feijão 1kg", desc: "Feijão carioca, pacote de 1kg.", img: BASE + "mercadinho/feijao-1kg.webp" },
        { nome: "Café 500g", desc: "Café torrado e moído, pacote de 500g.", img: BASE + "mercadinho/cafe-500g.webp" },
        { nome: "Açúcar 1kg", desc: "Açúcar cristal, pacote de 1kg.", img: BASE + "mercadinho/acucar-1kg.webp" }
      ],
      categorias: [
        { nome: "Arroz", img: BASE + "mercadinho/arroz-5kg.webp" },
        { nome: "Feijão", img: BASE + "mercadinho/feijao-1kg.webp" },
        { nome: "Café", img: BASE + "mercadinho/cafe-500g.webp" },
        { nome: "Açúcar", img: BASE + "mercadinho/acucar-1kg.webp" }
      ],
      beneficios: [
        { titulo: "Preço justo", texto: "O básico da dispensa com preço justo." },
        { titulo: "Perto de casa", texto: "O mercado do bairro, pertinho de você." },
        { titulo: "Aberto cedo", texto: "Abre cedo para o café da manhã." },
        { titulo: "Atendimento de vizinho", texto: "Aqui todo mundo é conhecido pelo nome." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Posso pedir pelo WhatsApp?", resposta: "Sim, monte a lista e chame no WhatsApp." },
        { pergunta: "Vocês abrem aos domingos?", resposta: "Os horários estão no site e no WhatsApp da loja." },
        { pergunta: "Tem produto fresquinho todo dia?", resposta: "Sim, a reposição é feita todos os dias." }
      ],
      avaliacoes: [
        { nome: "José A.", tempo: "há 3 dias", texto: "O mercadinho do bairro, preço justo e todo mundo conhecido." },
        { nome: "Maria E.", tempo: "há 2 semanas", texto: "Compro aqui toda semana, o café está sempre fresquinho." },
        { nome: "Paulo S.", tempo: "há 1 mês", texto: "Perto de casa, atendimento de vizinho, recomendo." }
      ]
    },
    "informatica": {
      tipo: "produtos",
      heroTitulo: "Computador novo, sem dor de cabeça.",
      heroSub: "Notebook, computador, monitor e impressora com garantia — tudo original, tudo com nota.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao computador em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o preço e a entrega." },
        { titulo: "03 · Use", texto: "Receba instalado e configurado, pronto para trabalhar." }
      ],
      sobreTitulo: "Uma loja de informática de confiança.",
      sobreTexto: "A {nome} só vende produto original, com nota fiscal e garantia. Aqui você testa antes de levar e tira qualquer dúvida com quem entende.",
      revelacao: ["Não é só computador.", "É o trabalho sem travar, o estudo em dia e o filme na tela grande — todos os dias."],
      selos: ["Produto original", "Garantia", "Instalação incluída"],
      heroImg: BASE + "informatica/hero.webp",
      produtos: [
        { nome: "Notebook", desc: "Rápido para trabalhar, estudar e assistir.", img: BASE + "informatica/notebook.webp" },
        { nome: "Computador", desc: "Pronto para o escritório e para os jogos.", img: BASE + "informatica/computador.webp" },
        { nome: "Monitor", desc: "Imagem nítida e tela grande para o trabalho.", img: BASE + "informatica/monitor.webp" },
        { nome: "Impressora", desc: "Imprime rápido e com tinta que dura.", img: BASE + "informatica/impressora.webp" }
      ],
      categorias: [
        { nome: "Notebooks", img: BASE + "informatica/notebook.webp" },
        { nome: "Computadores", img: BASE + "informatica/computador.webp" },
        { nome: "Monitores", img: BASE + "informatica/monitor.webp" },
        { nome: "Impressoras", img: BASE + "informatica/impressora.webp" }
      ],
      beneficios: [
        { titulo: "Produto original", texto: "Só produto original, com nota fiscal." },
        { titulo: "Garantia", texto: "Todos os produtos com garantia." },
        { titulo: "Instalação e configuração", texto: "Receba instalado e configurado, pronto para usar." },
        { titulo: "Suporte depois da compra", texto: "Dúvida depois da compra, é só chamar." }
      ],
      faq: [
        { pergunta: "Os produtos têm garantia?", resposta: "Sim, todos os produtos originais têm garantia." },
        { pergunta: "Vocês instalam e configuram?", resposta: "Sim, o computador chega instalado e configurado, pronto para trabalhar." },
        { pergunta: "Posso testar antes de comprar?", resposta: "Sim, na loja você testa o produto antes de levar." },
        { pergunta: "Vocês fazem manutenção?", resposta: "Chame no WhatsApp e conte o problema que a gente avalia." }
      ],
      avaliacoes: [
        { nome: "André L.", tempo: "há 1 semana", texto: "Notebook chegou configurado, liguei e já trabalhei." },
        { nome: "Beatriz K.", tempo: "há 3 semanas", texto: "Me ajudaram a escolher o monitor certo para o escritório." },
        { nome: "Felipe O.", tempo: "há 1 mês", texto: "Impressora funcionando perfeito, com garantia e nota." }
      ]
    },
    "confeitaria": {
      tipo: "produtos",
      heroTitulo: "Bolo de festa, feito com carinho.",
      heroSub: "Bolo, brigadeiro, torta e cupcake de receita de família — encomenda para festa ou para o café da tarde.",
      produtosTitulo: "Os doces mais pedidos da casa.",
      produtosSub: "Doce com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os doces com foto e escolha o que quer." },
        { titulo: "02 · Encomende", texto: "Chame no WhatsApp e encomende para a data da festa." },
        { titulo: "03 · Retire", texto: "Busque no dia combinado, fresquinho." }
      ],
      sobreTitulo: "Uma confeitaria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} faz bolo de festa, brigadeiro e torta com receita de família. Aqui o doce é feito na hora, com ingrediente de verdade e sem pressa.",
      revelacao: ["Não é só bolo.", "É a vela acesa, a mesa cheia e todo mundo pedindo mais um pedaço."],
      selos: ["Receita de família", "Encomenda para festa", "Feito na hora"],
      heroImg: BASE + "confeitaria/hero.webp",
      produtos: [
        { nome: "Bolo de festa", desc: "Massa fofa, recheio caprichado e cobertura linda.", img: BASE + "confeitaria/bolo-de-festa.webp" },
        { nome: "Brigadeiro", desc: "Cremoso, enrolado na hora, com granulado.", img: BASE + "confeitaria/brigadeiro.webp" },
        { nome: "Torta", desc: "Massa crocante e recheio generoso.", img: BASE + "confeitaria/torta.webp" },
        { nome: "Cupcake", desc: "Bolinho fofinho com cobertura caprichada.", img: BASE + "confeitaria/cupcake.webp" }
      ],
      categorias: [
        { nome: "Bolos de festa", img: BASE + "confeitaria/bolo-de-festa.webp" },
        { nome: "Brigadeiros", img: BASE + "confeitaria/brigadeiro.webp" },
        { nome: "Tortas", img: BASE + "confeitaria/torta.webp" },
        { nome: "Cupcakes", img: BASE + "confeitaria/cupcake.webp" }
      ],
      beneficios: [
        { titulo: "Receita de família", texto: "Bolo e doce com receita passada de geração em geração." },
        { titulo: "Encomenda para festa", texto: "Bolo de festa encomendado para a sua data." },
        { titulo: "Feito na hora", texto: "Doce feito na hora, com ingrediente de verdade." },
        { titulo: "Para o café da tarde", texto: "Doce fresquinho para o café da tarde também." }
      ],
      faq: [
        { pergunta: "Vocês fazem bolo de festa por encomenda?", resposta: "Sim, é só chamar no WhatsApp e encomendar para a data da festa." },
        { pergunta: "Com quanto tempo de antecedência devo encomendar?", resposta: "Quanto antes, melhor — chame no WhatsApp e combine a data." },
        { pergunta: "Vocês fazem doce para festa?", resposta: "Sim, brigadeiro e outros doces por encomenda." },
        { pergunta: "Tem opção para o café da tarde?", resposta: "Sim, tem doce fresquinho todos os dias." }
      ],
      avaliacoes: [
        { nome: "Larissa Q.", tempo: "há 2 dias", texto: "O bolo de festa ficou lindo e delicioso, todo mundo elogiou." },
        { nome: "Gabriel W.", tempo: "há 2 semanas", texto: "Brigadeiro cremoso, o melhor que já comi." },
        { nome: "Renata J.", tempo: "há 1 mês", texto: "Encomendei a torta para o aniversário, chegou fresquinha." }
      ]
    },
    "mercado": {
      tipo: "produtos",
      heroTitulo: "Tudo para a casa, num só lugar.",
      heroSub: "Arroz, feijão, óleo e café com preço justo — o básico da dispensa, sempre à mão.",
      produtosTitulo: "Da dispensa para a sua mesa.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da lista à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e monte a lista." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o pedido." },
        { titulo: "03 · Retire", texto: "Busque no balcão ou receba em casa." }
      ],
      sobreTitulo: "Um mercado de bairro, do jeito antigo.",
      sobreTexto: "A {nome} abre cedo e conhece cada cliente pelo nome. Aqui tem o básico da dispensa, sempre fresco e com preço justo.",
      revelacao: ["Não é só compra.", "É o arroz no ponto, o café passado e a mesa posta — todos os dias."],
      selos: ["Preço justo", "Perto de casa", "Aberto cedo"],
      heroImg: BASE + "mercado/hero.webp",
      produtos: [
        { nome: "Arroz 5kg", desc: "Arroz branco soltinho, pacote de 5kg.", img: BASE + "mercado/arroz.webp" },
        { nome: "Feijão 1kg", desc: "Feijão carioca, pacote de 1kg.", img: BASE + "mercado/feijao.webp" },
        { nome: "Óleo 900ml", desc: "Óleo de soja, garrafa de 900ml.", img: BASE + "mercado/oleo.webp" },
        { nome: "Café 500g", desc: "Café torrado e moído, pacote de 500g.", img: BASE + "mercado/cafe.webp" }
      ],
      categorias: [
        { nome: "Arroz", img: BASE + "mercado/arroz.webp" },
        { nome: "Feijão", img: BASE + "mercado/feijao.webp" },
        { nome: "Óleo", img: BASE + "mercado/oleo.webp" },
        { nome: "Café", img: BASE + "mercado/cafe.webp" }
      ],
      beneficios: [
        { titulo: "Preço justo", texto: "O básico da dispensa com preço justo." },
        { titulo: "Perto de casa", texto: "O mercado do bairro, pertinho de você." },
        { titulo: "Tudo num só lugar", texto: "Arroz, feijão, óleo e café na mesma compra." },
        { titulo: "Aberto cedo", texto: "Abre cedo para o dia começar." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Posso pedir pelo WhatsApp?", resposta: "Sim, monte a lista e chame no WhatsApp." },
        { pergunta: "Vocês abrem aos domingos?", resposta: "Os horários estão no site e no WhatsApp da loja." },
        { pergunta: "Tem produto fresquinho todo dia?", resposta: "Sim, a reposição é feita todos os dias." }
      ],
      avaliacoes: [
        { nome: "Antônio Z.", tempo: "há 4 dias", texto: "Preço justo e tudo que preciso num só lugar." },
        { nome: "Cláudia Y.", tempo: "há 1 semana", texto: "O arroz e o feijão estão sempre fresquinhos." },
        { nome: "Eduardo U.", tempo: "há 3 semanas", texto: "Mercado do bairro, atende bem e entrega em casa." }
      ]
    },
    "restaurante": {
      tipo: "produtos",
      heroTitulo: "Comida de verdade, feita na hora.",
      heroSub: "Prato executivo, feijoada e sobremesa com sabor de casa — almoço todos os dias.",
      produtosTitulo: "Os pratos mais pedidos da casa.",
      produtosSub: "Prato com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os pratos com foto e escolha o que quer." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Coma no salão ou receba em casa, quentinho." }
      ],
      sobreTitulo: "Um restaurante de comida caseira.",
      sobreTexto: "A {nome} cozinha todo dia com ingrediente fresco e tempero de casa. Aqui o prato vem cheio, a feijoada é de quarta e a sobremesa é de família.",
      revelacao: ["Não é só almoço.", "É o cheiro da cozinha, o prato cheio e a mesa cheia — todos os dias."],
      selos: ["Feito na hora", "Tempero de casa", "Almoço todos os dias"],
      heroImg: BASE + "restaurante/hero.webp",
      produtos: [
        { nome: "Prato executivo", desc: "Arroz, feijão, carne e salada, no ponto.", img: BASE + "restaurante/prato-executivo.webp" },
        { nome: "Feijoada", desc: "Feijoada completa, com torresmo e couve.", img: BASE + "restaurante/feijoada.webp" },
        { nome: "Salada", desc: "Salada fresca, com tomate e alface.", img: BASE + "restaurante/salada.webp" },
        { nome: "Sobremesa", desc: "Doce de família para fechar o almoço.", img: BASE + "restaurante/sobremesa.webp" }
      ],
      categorias: [
        { nome: "Executivos", img: BASE + "restaurante/prato-executivo.webp" },
        { nome: "Feijoada", img: BASE + "restaurante/feijoada.webp" },
        { nome: "Saladas", img: BASE + "restaurante/salada.webp" },
        { nome: "Sobremesas", img: BASE + "restaurante/sobremesa.webp" }
      ],
      beneficios: [
        { titulo: "Feito na hora", texto: "Comida feita na hora, com ingrediente fresco." },
        { titulo: "Tempero de casa", texto: "Tempero de casa, sabor de comida caseira." },
        { titulo: "Almoço todos os dias", texto: "Almoço servido todos os dias." },
        { titulo: "Prato cheio", texto: "Aqui o prato vem cheio." }
      ],
      faq: [
        { pergunta: "Vocês servem almoço todos os dias?", resposta: "Sim, almoço todos os dias." },
        { pergunta: "Tem opção para levar?", resposta: "Sim, peça pelo WhatsApp e retire ou receba em casa." },
        { pergunta: "Vocês fazem feijoada?", resposta: "Sim, feijoada no dia da semana combinado — pergunte no WhatsApp." },
        { pergunta: "Tem sobremesa?", resposta: "Sim, doce de família para fechar o almoço." }
      ],
      avaliacoes: [
        { nome: "Sônia I.", tempo: "há 2 dias", texto: "O prato executivo é caprichado, comida de verdade." },
        { nome: "Ricardo X.", tempo: "há 1 semana", texto: "Feijoada deliciosa, volto toda semana." },
        { nome: "Aline H.", tempo: "há 1 mês", texto: "Almoço gostoso, tempero de casa e preço justo." }
      ]
    },
    "lanchonete": {
      tipo: "produtos",
      heroTitulo: "Lanche bom, feito na hora.",
      heroSub: "Hambúrguer, batata frita e milk-shake — o lanche que mata a fome e alegra o dia.",
      produtosTitulo: "Os lanches mais pedidos da casa.",
      produtosSub: "Lanche com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao lanche em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os lanches com foto e escolha o que quer." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Pegue no balcão ou receba em casa, quentinho." }
      ],
      sobreTitulo: "Uma lanchonete de bairro, do jeito antigo.",
      sobreTexto: "A {nome} faz hambúrguer na chapa, batata crocante e milk-shake cremoso. Aqui o lanche sai na hora, do jeito que você gosta.",
      revelacao: ["Não é só lanche.", "É o pão tostado, o queijo derretido e a batata crocante — sempre na hora."],
      selos: ["Feito na hora", "Na chapa", "Aberto até tarde"],
      heroImg: BASE + "lanchonete/hero.webp",
      produtos: [
        { nome: "Hambúrguer", desc: "Pão tostado, carne na chapa e queijo derretido.", img: BASE + "lanchonete/hamburger.webp" },
        { nome: "Batata frita", desc: "Crocante por fora, macia por dentro.", img: BASE + "lanchonete/batata-frita.webp" },
        { nome: "Refrigerante", desc: "Gelado, lata ou garrafa.", img: BASE + "lanchonete/refrigerante.webp" },
        { nome: "Milk-shake", desc: "Cremoso, com calda e chantilly.", img: BASE + "lanchonete/milk-shake.webp" }
      ],
      categorias: [
        { nome: "Hambúrgueres", img: BASE + "lanchonete/hamburger.webp" },
        { nome: "Batatas", img: BASE + "lanchonete/batata-frita.webp" },
        { nome: "Bebidas", img: BASE + "lanchonete/refrigerante.webp" },
        { nome: "Milk-shakes", img: BASE + "lanchonete/milk-shake.webp" }
      ],
      beneficios: [
        { titulo: "Feito na hora", texto: "Lanche feito na hora, do jeito que você gosta." },
        { titulo: "Na chapa", texto: "Hambúrguer na chapa, pão tostado." },
        { titulo: "Aberto até tarde", texto: "Aberto até tarde para o lanche da noite." },
        { titulo: "Para toda a família", texto: "Lanche para todo mundo, do pequeno ao grande." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, peça pelo WhatsApp e receba em casa." },
        { pergunta: "Tem opção para criança?", resposta: "Sim, tem lanche e milk-shake para os pequenos." },
        { pergunta: "O lanche é feito na hora?", resposta: "Sim, tudo sai na hora, da chapa para a mesa." },
        { pergunta: "Vocês abrem até que horas?", resposta: "Os horários estão no site e no WhatsApp da lanchonete." }
      ],
      avaliacoes: [
        { nome: "Thiago E.", tempo: "há 3 dias", texto: "Hambúrguer na chapa, pão tostado, perfeito." },
        { nome: "Vanessa D.", tempo: "há 2 semanas", texto: "Batata crocante e milk-shake cremoso, meus filhos adoram." },
        { nome: "Igor B.", tempo: "há 1 mês", texto: "Lanche feito na hora, atendimento rápido." }
      ]
    },
    "pizzaria": {
      tipo: "produtos",
      heroTitulo: "Pizza de verdade, no forno a lenha.",
      heroSub: "Mussarela, calabresa e portuguesa com massa leve e borda crocante — pizza de sexta e de todo dia.",
      produtosTitulo: "As pizzas mais pedidas da casa.",
      produtosSub: "Pizza com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as pizzas com foto e escolha o sabor." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Pegue no balcão ou receba em casa, quentinha." }
      ],
      sobreTitulo: "Uma pizzaria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} abre o forno todo dia e faz pizza com massa leve, molho de tomate fresco e queijo de verdade.",
      revelacao: ["Não é só pizza.", "É a massa leve, o queijo puxando e a mesa cheia — toda sexta e todo dia."],
      selos: ["Forno a lenha", "Massa leve", "Entrega rápida"],
      heroImg: BASE + "pizzaria/hero.webp",
      produtos: [
        { nome: "Pizza de mussarela", desc: "Molho fresco, mussarela puxando e orégano.", img: BASE + "pizzaria/pizza-de-mussarela.webp" },
        { nome: "Pizza de calabresa", desc: "Calabresa, cebola e azeitona.", img: BASE + "pizzaria/pizza-de-calabresa.webp" },
        { nome: "Pizza portuguesa", desc: "Presunto, ovo, cebola e ervilha.", img: BASE + "pizzaria/pizza-portuguesa.webp" },
        { nome: "Refrigerante", desc: "Gelado, para acompanhar a pizza.", img: BASE + "pizzaria/refrigerante.webp" }
      ],
      categorias: [
        { nome: "Mussarela", img: BASE + "pizzaria/pizza-de-mussarela.webp" },
        { nome: "Calabresa", img: BASE + "pizzaria/pizza-de-calabresa.webp" },
        { nome: "Portuguesa", img: BASE + "pizzaria/pizza-portuguesa.webp" },
        { nome: "Bebidas", img: BASE + "pizzaria/refrigerante.webp" }
      ],
      beneficios: [
        { titulo: "Forno a lenha", texto: "Pizza assada no forno a lenha." },
        { titulo: "Massa leve", texto: "Massa leve e borda crocante." },
        { titulo: "Entrega rápida", texto: "Pizza quentinha, entregue rápido." },
        { titulo: "Sabor de verdade", texto: "Molho fresco e queijo de verdade." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, peça pelo WhatsApp e receba quentinha." },
        { pergunta: "Tem pizza para retirar no balcão?", resposta: "Sim, retire no balcão no horário combinado." },
        { pergunta: "Vocês fazem pizza de qual tamanho?", resposta: "Chame no WhatsApp que a gente confirma os tamanhos e sabores." },
        { pergunta: "Tem refrigerante gelado?", resposta: "Sim, refrigerante gelado para acompanhar a pizza." }
      ],
      avaliacoes: [
        { nome: "Daniela M.", tempo: "há 2 dias", texto: "Pizza de mussarela com queijo puxando, maravilhosa." },
        { nome: "Otávio N.", tempo: "há 1 semana", texto: "Forno a lenha faz diferença, a melhor pizza do bairro." },
        { nome: "Priscila C.", tempo: "há 3 semanas", texto: "Pedimos toda sexta, chega quentinha e no horário." }
      ]
    },
    "acougue": {
      tipo: "produtos",
      heroTitulo: "Carne boa, cortada na hora.",
      heroSub: "Picanha, alcatra, linguiça e frango com corte certo — carne fresca todos os dias.",
      produtosTitulo: "Os cortes mais pedidos da casa.",
      produtosSub: "Carne com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao churrasco em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os cortes com foto e escolha o que quer." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o corte e o peso." },
        { titulo: "03 · Retire", texto: "Busque no balcão, cortada na hora." }
      ],
      sobreTitulo: "Um açougue de bairro, do jeito antigo.",
      sobreTexto: "A {nome} corta na hora, do jeito que você pede. Aqui a carne é fresca, o corte é certo e o açougueiro conhece cada cliente pelo nome.",
      revelacao: ["Não é só carne.", "É o churrasco no domingo, a picanha no ponto e a família reunida."],
      selos: ["Carne fresca", "Corte na hora", "Preço justo"],
      heroImg: BASE + "acougue/hero.webp",
      produtos: [
        { nome: "Picanha", desc: "Macio e suculento, o corte do churrasco.", img: BASE + "acougue/picanha.webp" },
        { nome: "Alcatra", desc: "Macio para o dia a dia e para o churrasco.", img: BASE + "acougue/alcatra.webp" },
        { nome: "Linguiça", desc: "Linguiça fresca, para a chapa ou o churrasco.", img: BASE + "acougue/linguica.webp" },
        { nome: "Frango", desc: "Frango fresco, inteiro ou em corte.", img: BASE + "acougue/frango.webp" }
      ],
      categorias: [
        { nome: "Picanha", img: BASE + "acougue/picanha.webp" },
        { nome: "Alcatra", img: BASE + "acougue/alcatra.webp" },
        { nome: "Linguiça", img: BASE + "acougue/linguica.webp" },
        { nome: "Frango", img: BASE + "acougue/frango.webp" }
      ],
      beneficios: [
        { titulo: "Carne fresca", texto: "Carne fresca todos os dias." },
        { titulo: "Corte na hora", texto: "Corte feito na hora, do jeito que você pede." },
        { titulo: "Preço justo", texto: "Carne boa com preço justo." },
        { titulo: "Açougueiro de confiança", texto: "Quem corta conhece cada cliente pelo nome." }
      ],
      faq: [
        { pergunta: "Vocês cortam na hora?", resposta: "Sim, o corte é feito na hora, do jeito que você pedir." },
        { pergunta: "Tem carne para churrasco?", resposta: "Sim, picanha, alcatra e linguiça fresquinhas para o churrasco." },
        { pergunta: "Posso encomendar pelo WhatsApp?", resposta: "Sim, confirme o corte e o peso pelo WhatsApp." },
        { pergunta: "A carne é fresca?", resposta: "Sim, carne fresca todos os dias." }
      ],
      avaliacoes: [
        { nome: "Mauro P.", tempo: "há 3 dias", texto: "Picanha no ponto, cortada na hora, churrasco garantido." },
        { nome: "Helena R.", tempo: "há 2 semanas", texto: "Carne fresca e o açougueiro corta do jeito que peço." },
        { nome: "Caio S.", tempo: "há 1 mês", texto: "Linguiça fresca e preço justo, compro sempre aqui." }
      ]
    },
    "hortifruti": {
      tipo: "produtos",
      heroTitulo: "Fruta e verdura fresquinha, todo dia.",
      heroSub: "Abacate, abacaxi, tomate e alface direto da feira — fresquinho e com preço justo.",
      produtosTitulo: "Os fresquinhos da banca.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da banca à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e monte a lista." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o pedido." },
        { titulo: "03 · Retire", texto: "Busque na banca ou receba em casa." }
      ],
      sobreTitulo: "Um hortifruti de bairro, do jeito antigo.",
      sobreTexto: "A {nome} compra na feira todo dia e escolhe cada fruta e verdura a dedo. Aqui o tomate é vermelho, o abacate é maduro e a alface é crocante.",
      revelacao: ["Não é só verdura.", "É a salada colorida, o suco fresco e a mesa saudável — todos os dias."],
      selos: ["Fresco todo dia", "Direto da feira", "Preço justo"],
      heroImg: BASE + "hortifruti/hero.webp",
      produtos: [
        { nome: "Abacate", desc: "Maduro e cremoso, no ponto.", img: BASE + "hortifruti/abacate.webp" },
        { nome: "Abacaxi", desc: "Doce e suculento, descascado na hora.", img: BASE + "hortifruti/abacaxi.webp" },
        { nome: "Tomate", desc: "Vermelho e firme, direto da feira.", img: BASE + "hortifruti/tomate.webp" },
        { nome: "Alface", desc: "Verde e crocante, folha por folha.", img: BASE + "hortifruti/alface.webp" }
      ],
      categorias: [
        { nome: "Abacate", img: BASE + "hortifruti/abacate.webp" },
        { nome: "Abacaxi", img: BASE + "hortifruti/abacaxi.webp" },
        { nome: "Tomate", img: BASE + "hortifruti/tomate.webp" },
        { nome: "Alface", img: BASE + "hortifruti/alface.webp" }
      ],
      beneficios: [
        { titulo: "Fresco todo dia", texto: "Fruta e verdura fresquinha, todo dia." },
        { titulo: "Direto da feira", texto: "Compra na feira todo dia, de manhã cedo." },
        { titulo: "Escolhido a dedo", texto: "Cada fruta e verdura escolhida a dedo." },
        { titulo: "Preço justo", texto: "Fresquinho com preço justo." }
      ],
      faq: [
        { pergunta: "A fruta é fresquinha?", resposta: "Sim, a compra é feita na feira todo dia." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Posso pedir pelo WhatsApp?", resposta: "Sim, monte a lista e chame no WhatsApp." },
        { pergunta: "Tem verdura todo dia?", resposta: "Sim, reposição todos os dias." }
      ],
      avaliacoes: [
        { nome: "Íris T.", tempo: "há 2 dias", texto: "Fruta fresquinha, o abacate estava no ponto." },
        { nome: "Nilo V.", tempo: "há 1 semana", texto: "Verdura bonita, direto da feira, preço bom." },
        { nome: "Marta L.", tempo: "há 3 semanas", texto: "Compro aqui todo dia, tudo escolhido a dedo." }
      ]
    },
    "sorveteria": {
      tipo: "produtos",
      heroTitulo: "Sorvete cremoso, feito na hora.",
      heroSub: "Chocolate, morango, milk-shake e açaí — o doce gelado que refresca o dia.",
      produtosTitulo: "Os sabores mais pedidos da casa.",
      produtosSub: "Sorvete com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao sorvete em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os sabores com foto e escolha o que quer." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Pegue no balcão ou receba em casa, geladinho." }
      ],
      sobreTitulo: "Uma sorveteria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} bate o sorvete todo dia, com fruta de verdade e creme caprichado. Aqui o sabor é de infância e a casquinha é crocante.",
      revelacao: ["Não é só sorvete.", "É a colherada cremosa, a casquinha crocante e o calor indo embora."],
      selos: ["Feito na hora", "Fruta de verdade", "Casquinha crocante"],
      heroImg: BASE + "sorveteria/hero.webp",
      produtos: [
        { nome: "Sorvete de chocolate", desc: "Cremoso, com calda de chocolate.", img: BASE + "sorveteria/sorvete-de-chocolate.webp" },
        { nome: "Sorvete de morango", desc: "Cremoso, com morango de verdade.", img: BASE + "sorveteria/sorvete-de-morango.webp" },
        { nome: "Milk-shake", desc: "Cremoso, batido na hora com calda.", img: BASE + "sorveteria/milk-shake.webp" },
        { nome: "Açaí", desc: "Açaí cremoso com granola e banana.", img: BASE + "sorveteria/acai.webp" }
      ],
      categorias: [
        { nome: "Chocolate", img: BASE + "sorveteria/sorvete-de-chocolate.webp" },
        { nome: "Morango", img: BASE + "sorveteria/sorvete-de-morango.webp" },
        { nome: "Milk-shakes", img: BASE + "sorveteria/milk-shake.webp" },
        { nome: "Açaí", img: BASE + "sorveteria/acai.webp" }
      ],
      beneficios: [
        { titulo: "Feito na hora", texto: "Sorvete batido todo dia, feito na hora." },
        { titulo: "Fruta de verdade", texto: "Sorvete com fruta de verdade." },
        { titulo: "Casquinha crocante", texto: "Casquinha crocante para acompanhar." },
        { titulo: "Sabores para todos", texto: "Chocolate, morango, açaí e muito mais." }
      ],
      faq: [
        { pergunta: "Vocês fazem milk-shake?", resposta: "Sim, milk-shake cremoso, batido na hora." },
        { pergunta: "Tem açaí?", resposta: "Sim, açaí cremoso com granola e banana." },
        { pergunta: "Dá para pedir para levar?", resposta: "Sim, peça pelo WhatsApp e retire ou receba em casa." },
        { pergunta: "Tem sabor sem lactose?", resposta: "Chame no WhatsApp que a gente confirma os sabores do dia." }
      ],
      avaliacoes: [
        { nome: "Bianca F.", tempo: "há 4 dias", texto: "Sorvete cremoso de chocolate, o melhor da região." },
        { nome: "Enzo G.", tempo: "há 2 semanas", texto: "Milk-shake delicioso, meus filhos pedem toda semana." },
        { nome: "Lúcia A.", tempo: "há 1 mês", texto: "Açaí com granola, fresquinho e bem servido." }
      ]
    },
    "marmitaria": {
      tipo: "produtos",
      heroTitulo: "Marmita caseira, pronta para o almoço.",
      heroSub: "Executiva, fit e vegetariana com comida de verdade — almoço todos os dias, sem cozinhar.",
      produtosTitulo: "As marmitas mais pedidas da casa.",
      produtosSub: "Marmita com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao almoço em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as marmitas com foto e escolha a sua." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido para hoje." },
        { titulo: "03 · Receba", texto: "Pegue no balcão ou receba em casa, quentinha." }
      ],
      sobreTitulo: "Uma marmitaria de comida caseira.",
      sobreTexto: "A {nome} cozinha todo dia com ingrediente fresco e tempero de casa. Aqui a marmita vem cheia, quentinha e no ponto.",
      revelacao: ["Não é só marmita.", "É o arroz soltinho, o feijão temperado e o almoço sem louça — todos os dias."],
      selos: ["Feito na hora", "Tempero de casa", "Entrega no almoço"],
      heroImg: BASE + "marmitaria/hero.webp",
      produtos: [
        { nome: "Marmita executiva", desc: "Arroz, feijão, carne e salada, no ponto.", img: BASE + "marmitaria/marmita-executiva.webp" },
        { nome: "Marmita fit", desc: "Arroz integral, frango grelhado e legumes.", img: BASE + "marmitaria/marmita-fit.webp" },
        { nome: "Marmita vegetariana", desc: "Arroz, feijão, legumes e salada, sem carne.", img: BASE + "marmitaria/marmita-vegetariana.webp" },
        { nome: "Suco natural", desc: "Suco de fruta, feito na hora.", img: BASE + "marmitaria/suco-natural.webp" }
      ],
      categorias: [
        { nome: "Executivas", img: BASE + "marmitaria/marmita-executiva.webp" },
        { nome: "Fit", img: BASE + "marmitaria/marmita-fit.webp" },
        { nome: "Vegetarianas", img: BASE + "marmitaria/marmita-vegetariana.webp" },
        { nome: "Sucos", img: BASE + "marmitaria/suco-natural.webp" }
      ],
      beneficios: [
        { titulo: "Feito na hora", texto: "Comida feita na hora, com ingrediente fresco." },
        { titulo: "Tempero de casa", texto: "Tempero de casa, sabor de comida caseira." },
        { titulo: "Entrega no almoço", texto: "Marmita quentinha na hora do almoço." },
        { titulo: "Opções para todos", texto: "Executiva, fit e vegetariana." }
      ],
      faq: [
        { pergunta: "Vocês entregam no almoço?", resposta: "Sim, peça pelo WhatsApp e receba quentinha na hora do almoço." },
        { pergunta: "Tem marmita fit?", resposta: "Sim, arroz integral, frango grelhado e legumes." },
        { pergunta: "Tem opção vegetariana?", resposta: "Sim, marmita vegetariana sem carne." },
        { pergunta: "Posso pedir para a semana toda?", resposta: "Sim, chame no WhatsApp e combine os dias." }
      ],
      avaliacoes: [
        { nome: "Gustavo Q.", tempo: "há 2 dias", texto: "Marmita executiva caprichada, chega quentinha no almoço." },
        { nome: "Débora S.", tempo: "há 1 semana", texto: "A marmita fit é gostosa e me ajuda na dieta." },
        { nome: "Jonas P.", tempo: "há 3 semanas", texto: "Peço toda semana, comida caseira de verdade." }
      ]
    },
    "marketing": {
      tipo: "servicos",
      heroTitulo: "Seu negócio visto por todo mundo.",
      heroSub: "Redes sociais, tráfego pago e identidade visual para o seu negócio crescer todos os dias.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço com resultado de verdade — nada de promessa vazia nem relatório confuso.",
      passosTitulo: "Do primeiro contato ao resultado em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu negócio precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Acompanhe", texto: "Receba o plano e acompanhe os resultados com a gente." }
      ],
      sobreTitulo: "Marketing feito para negócio de bairro e de cidade.",
      sobreTexto: "A {nome} cuida das redes sociais, do tráfego pago e da identidade visual do seu negócio, com plano claro e resultado acompanhado de perto.",
      revelacao: ["Não é só post.", "É o cliente chegando, o telefone tocando e o negócio crescendo — todos os dias."],
      selos: ["Atendimento personalizado", "Relatório claro", "Resultado acompanhado"],
      heroImg: BASE + "marketing/hero.webp",
      produtos: [
        { nome: "Gestão de redes sociais", desc: "Postagem, resposta e cuidado diário com as suas redes.", img: BASE + "marketing/redes-sociais.webp" },
        { nome: "Tráfego pago", desc: "Anúncio no lugar certo, para a pessoa certa, sem gastar à toa.", img: BASE + "marketing/trafego-pago.webp" },
        { nome: "Identidade visual", desc: "Logo, cores e material com a cara do seu negócio.", img: BASE + "marketing/identidade-visual.webp" },
        { nome: "Sites e landing pages", desc: "Site bonito e rápido, feito para transformar visita em contato.", img: BASE + "marketing/sites-e-landing-pages.webp" }
      ],
      categorias: [
        { nome: "Redes sociais", img: BASE + "marketing/redes-sociais.webp" },
        { nome: "Tráfego pago", img: BASE + "marketing/trafego-pago.webp" },
        { nome: "Identidade visual", img: BASE + "marketing/identidade-visual.webp" },
        { nome: "Sites", img: BASE + "marketing/sites-e-landing-pages.webp" }
      ],
      beneficios: [
        { titulo: "Atendimento personalizado", texto: "Plano feito para o seu ramo e para o seu tamanho." },
        { titulo: "Relatórios claros", texto: "Você entende o que foi feito e o que deu resultado." },
        { titulo: "Estratégia para o seu ramo", texto: "Nada de pacote genérico: cada negócio tem o seu plano." },
        { titulo: "Acompanhamento contínuo", texto: "A gente acompanha os números e ajusta o plano sempre." }
      ],
      faq: [
        { pergunta: "Preciso já ter redes sociais para começar?", resposta: "Não, a gente cria e cuida de tudo para você." },
        { pergunta: "Em quanto tempo vejo resultado?", resposta: "Depende do serviço e do ramo, mas você acompanha os números desde o começo." },
        { pergunta: "Como funciona o orçamento?", resposta: "Chame no WhatsApp, conte o que precisa e receba o orçamento sem compromisso." },
        { pergunta: "O contrato tem fidelidade?", resposta: "Planos e prazos são combinados no orçamento, sem surpresa." }
      ],
      avaliacoes: [
        { nome: "Rodrigo M.", tempo: "há 2 semanas", texto: "Minhas redes nunca tiveram tanto movimento, cliente chegando todo dia." },
        { nome: "Simone K.", tempo: "há 1 mês", texto: "O tráfego pago trouxe retorno já no primeiro mês." },
        { nome: "Leandro B.", tempo: "há 3 dias", texto: "Identidade visual nova, minha loja ficou com outra cara." }
      ]
    },
    "engenharia": {
      tipo: "servicos",
      heroTitulo: "Projeto certo, obra sem dor de cabeça.",
      heroSub: "Projetos, laudos e gerenciamento de obra com responsável técnico e prazo combinado.",
      produtosTitulo: "Nossos serviços, com responsabilidade técnica.",
      produtosSub: "Serviço de engenharia com documento certo — nada de improviso nem papel incompleto.",
      passosTitulo: "Do primeiro contato à obra em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua obra precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Acompanhe", texto: "Receba o projeto e acompanhe a obra com a gente." }
      ],
      sobreTitulo: "Engenharia séria, do projeto à entrega.",
      sobreTexto: "A {nome} faz projeto estrutural, laudo técnico e gerenciamento de obra com responsável técnico, documento em dia e prazo combinado.",
      revelacao: ["Não é só projeto.", "É a obra no prazo, o documento certo e a casa em pé — sem susto."],
      selos: ["Responsável técnico", "Documento em dia", "Prazo combinado"],
      heroImg: BASE + "engenharia/hero.webp",
      produtos: [
        { nome: "Projetos estruturais", desc: "Projeto de estrutura calculado e dentro da norma.", img: BASE + "engenharia/projetos-estruturais.webp" },
        { nome: "Laudos técnicos", desc: "Laudo com visita, medição e documento assinado.", img: BASE + "engenharia/laudos-tecnicos.webp" },
        { nome: "Gerenciamento de obras", desc: "Acompanhamento da obra do começo ao fim.", img: BASE + "engenharia/gerenciamento-de-obras.webp" },
        { nome: "Consultoria", desc: "Orientação técnica para decidir com segurança.", img: BASE + "engenharia/consultoria.webp" }
      ],
      categorias: [
        { nome: "Projetos", img: BASE + "engenharia/projetos-estruturais.webp" },
        { nome: "Laudos", img: BASE + "engenharia/laudos-tecnicos.webp" },
        { nome: "Obras", img: BASE + "engenharia/gerenciamento-de-obras.webp" },
        { nome: "Consultoria", img: BASE + "engenharia/consultoria.webp" }
      ],
      beneficios: [
        { titulo: "Projeto dentro da norma", texto: "Projeto calculado e de acordo com as normas." },
        { titulo: "Responsável técnico", texto: "Serviço assinado por responsável técnico." },
        { titulo: "Prazo combinado", texto: "Prazo combinado antes de começar, sem surpresa." },
        { titulo: "Acompanhamento da obra", texto: "A gente acompanha a obra do começo ao fim." }
      ],
      faq: [
        { pergunta: "Preciso de projeto para reformar?", resposta: "Depende da reforma — chame no WhatsApp e conte o que vai fazer que a gente orienta." },
        { pergunta: "Para que serve um laudo técnico?", resposta: "O laudo registra a condição do imóvel com documento assinado por responsável técnico." },
        { pergunta: "Quanto tempo leva um projeto?", resposta: "Depende do tamanho da obra — o prazo é combinado no orçamento." },
        { pergunta: "Vocês acompanham a obra?", resposta: "Sim, o gerenciamento acompanha a obra do começo ao fim." }
      ],
      avaliacoes: [
        { nome: "Valéria C.", tempo: "há 2 semanas", texto: "Projeto entregue no prazo, com tudo documentado." },
        { nome: "Henrique D.", tempo: "há 1 mês", texto: "O laudo foi aceito sem problema, serviço sério." },
        { nome: "Adriana F.", tempo: "há 3 dias", texto: "Acompanharam minha obra do começo ao fim, sem susto." }
      ]
    }
  };
  /* Apelidos: estes rótulos usam o pacote do nicho indicado. */
  var ALIASES = {
    "tecnico em seguranca": "seguranca",
    "seguranca eletronica": "seguranca",
    "seguranca maxima": "seguranca",
    "cftv": "seguranca",
    "monitoramento": "seguranca",
    "cameras": "seguranca",
    "camera": "seguranca",
    "alarme": "seguranca",
    "celular": "celulares",
    "eletronico": "eletronicos"
  };

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
  }

  /* Resolve um texto (ramo ou nome) para a chave de um pacote:
     1) chave exata; 2) apelido exato; 3) palavra inteira do texto que
     seja chave do catálogo ou apelido ("segurança máxima" -> segurança,
     "loja de eletrônicos" -> eletronicos). Fora disso, null. */
  function resolver(texto) {
    var t = norm(texto);
    if (!t) return null;
    if (CONTEUDO_NICHO[t]) return t;
    if (ALIASES[t]) return ALIASES[t];
    var palavras = t.split(" ");
    for (var i = 0; i < palavras.length; i++) {
      var p = palavras[i];
      if (CONTEUDO_NICHO[p]) return p;
      if (ALIASES[p]) return ALIASES[p];
    }
    return null;
  }

  /* Ordem de resolução do pacote da ficha:
     1) ramo editado pelo usuário e que casa -> pacote do ramo;
     2) nome da empresa que casa -> pacote do nome;
     3) ramo que casa -> pacote do ramo;
     4) padaria (demo padrão). O ramo explícito sempre ganha do nome. */
  function resolverChave(f) {
    var ramo = resolver(f.ramo);
    if (f.ramoEditado && ramo) return ramo;
    var nome = resolver(f.nome);
    if (nome) return nome;
    if (ramo) return ramo;
    return "padaria";
  }

  function aplicar() {
    var f = (window.FICHA_1341 && window.FICHA_1341.ler()) || {};
    var chave = resolverChave(f);
    var c = CONTEUDO_NICHO[chave];
    /* Caiu na padaria sem que nem o ramo nem o nome casem com nada:
       ramo "Padaria" digitado ou nome com "padaria" NÃO é fallback. */
    var caiu = (chave === "padaria" && !resolver(f.ramo) && !resolver(f.nome));
    var tipo = c.tipo || "produtos";
    var servicos = tipo === "servicos";
    var nome = (f.nome || "").trim();
    function txt(s) { return (s || "").replace(/\{nome\}/g, nome); }
    var mapa = {
      "hero-titulo": c.heroTitulo,
      "hero-sub": c.heroSub,
      "produtos-titulo": c.produtosTitulo,
      "produtos-sub": c.produtosSub,
      "passos-titulo": c.passosTitulo,
      "passo-1-titulo": c.passos[0].titulo,
      "passo-1-texto": c.passos[0].texto,
      "passo-2-titulo": c.passos[1].titulo,
      "passo-2-texto": c.passos[1].texto,
      "passo-3-titulo": c.passos[2].titulo,
      "passo-3-texto": c.passos[2].texto,
      "sobre-titulo": c.sobreTitulo,
      "sobre-texto": c.sobreTexto,
      "revelacao-1": c.revelacao[0],
      "revelacao-2": c.revelacao[1],
      "selo-1": c.selos[0],
      "selo-2": c.selos[1],
      "selo-3": c.selos[2],
      "produtos-lista": c.produtos.map(function (p) { return p.nome; }).join(" · "),
      "produto-1-nome": c.produtos[0].nome,
      "produto-1-desc": c.produtos[0].desc,
      "produto-2-nome": c.produtos[1].nome,
      "produto-2-desc": c.produtos[1].desc,
      "produto-3-nome": c.produtos[2].nome,
      "produto-3-desc": c.produtos[2].desc,
      "produto-4-nome": c.produtos[3].nome,
      "produto-4-desc": c.produtos[3].desc,
      "categoria-1-nome": c.categorias[0].nome,
      "categoria-2-nome": c.categorias[1].nome,
      "categoria-3-nome": c.categorias[2].nome,
      "categoria-4-nome": c.categorias[3].nome,
      "produtos-rotulo": servicos ? "Nossos serviços" : "Nossos produtos",
      "cta-pedido": servicos ? "Solicitar orçamento" : "Pedido para hoje",
      "ver-produto": servicos ? "Ver serviço" : "Ver produto",
      "ver-produtos": servicos ? "Ver serviços" : "Ver produtos",
      "beneficio-1-titulo": c.beneficios[0].titulo,
      "beneficio-1-texto": c.beneficios[0].texto,
      "beneficio-2-titulo": c.beneficios[1].titulo,
      "beneficio-2-texto": c.beneficios[1].texto,
      "beneficio-3-titulo": c.beneficios[2].titulo,
      "beneficio-3-texto": c.beneficios[2].texto,
      "beneficio-4-titulo": c.beneficios[3].titulo,
      "beneficio-4-texto": c.beneficios[3].texto,
      "faq-1-pergunta": c.faq[0].pergunta,
      "faq-1-resposta": c.faq[0].resposta,
      "faq-2-pergunta": c.faq[1].pergunta,
      "faq-2-resposta": c.faq[1].resposta,
      "faq-3-pergunta": c.faq[2].pergunta,
      "faq-3-resposta": c.faq[2].resposta,
      "faq-4-pergunta": c.faq[3].pergunta,
      "faq-4-resposta": c.faq[3].resposta,
      "avaliacao-1-nome": c.avaliacoes[0].nome,
      "avaliacao-1-tempo": c.avaliacoes[0].tempo,
      "avaliacao-1-texto": c.avaliacoes[0].texto,
      "avaliacao-1-inicial": (c.avaliacoes[0].nome || "").trim()[0] || "",
      "avaliacao-2-nome": c.avaliacoes[1].nome,
      "avaliacao-2-tempo": c.avaliacoes[1].tempo,
      "avaliacao-2-texto": c.avaliacoes[1].texto,
      "avaliacao-2-inicial": (c.avaliacoes[1].nome || "").trim()[0] || "",
      "avaliacao-3-nome": c.avaliacoes[2].nome,
      "avaliacao-3-tempo": c.avaliacoes[2].tempo,
      "avaliacao-3-texto": c.avaliacoes[2].texto,
      "avaliacao-3-inicial": (c.avaliacoes[2].nome || "").trim()[0] || ""
    };
    document.querySelectorAll("[data-nicho]").forEach(function (el) {
      var v = mapa[el.getAttribute("data-nicho")];
      if (v !== undefined) el.textContent = txt(v);
    });
    var fotos = {
      "hero": { src: c.heroImg, alt: "Foto da loja" },
      "produto-1": { src: c.produtos[0].img, alt: "Foto de " + c.produtos[0].nome },
      "produto-2": { src: c.produtos[1].img, alt: "Foto de " + c.produtos[1].nome },
      "produto-3": { src: c.produtos[2].img, alt: "Foto de " + c.produtos[2].nome },
      "produto-4": { src: c.produtos[3].img, alt: "Foto de " + c.produtos[3].nome },
      "categoria-1": { src: c.categorias[0].img, alt: "Foto de " + c.categorias[0].nome },
      "categoria-2": { src: c.categorias[1].img, alt: "Foto de " + c.categorias[1].nome },
      "categoria-3": { src: c.categorias[2].img, alt: "Foto de " + c.categorias[2].nome },
      "categoria-4": { src: c.categorias[3].img, alt: "Foto de " + c.categorias[3].nome },
      "galeria-1": { src: c.heroImg, alt: "Foto da loja" },
      "galeria-2": { src: c.produtos[0].img, alt: "Foto de " + c.produtos[0].nome },
      "galeria-3": { src: c.produtos[1].img, alt: "Foto de " + c.produtos[1].nome },
      "galeria-4": { src: c.produtos[2].img, alt: "Foto de " + c.produtos[2].nome },
      "galeria-5": { src: c.produtos[3].img, alt: "Foto de " + c.produtos[3].nome }
    };
    document.querySelectorAll("[data-foto]").forEach(function (img) {
      var foto = fotos[img.getAttribute("data-foto")];
      if (!foto) return;
      if (!img.dataset.srcOriginal) img.dataset.srcOriginal = img.getAttribute("src") || "";
      img.onerror = function () {
        if (img.dataset.srcOriginal) img.src = img.dataset.srcOriginal;
        img.onerror = null;
      };
      img.setAttribute("src", foto.src);
      img.setAttribute("alt", foto.alt);
    });
    /* Aviso de fallback: mostra quando o ramo não tem pacote próprio
       e o conteúdo caiu na padaria; esconde em todos os outros casos. */
    document.querySelectorAll("[data-aviso-nicho]").forEach(function (el) {
      el.style.display = caiu ? "" : "none";
    });
  }

  /* Atualização ao vivo: quando a ficha muda em outra aba, reaplicar
     o conteúdo do nicho sem recarregar a página. */
  window.addEventListener('storage', function (e) { if (e.key === 'modulo1341-ficha-v1') aplicar(); });

  window.CONTEUDO_NICHO = CONTEUDO_NICHO;
  window.RESOLVER_CHAVE = resolverChave;
  window.RESOLVER_TEXTO = resolver;
  document.addEventListener("DOMContentLoaded", aplicar);
})();
