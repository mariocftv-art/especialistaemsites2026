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
    },
    "doceria": {
      tipo: "produtos",
      heroTitulo: "Doce de festa, feito na hora.",
      heroSub: "Brigadeiro gourmet, bolo de pote, doces finos e brownie — tudo fresquinho, feito com carinho.",
      produtosTitulo: "Os doces mais pedidos da casa.",
      produtosSub: "Doce com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os doces com foto e escolha o que quer." },
        { titulo: "02 · Encomende", texto: "Chame no WhatsApp e encomende para a sua festa ou para hoje." },
        { titulo: "03 · Retire", texto: "Busque no dia combinado, fresquinho." }
      ],
      sobreTitulo: "Uma doceria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} faz brigadeiro, bolo de pote e doces finos com receita de família. Aqui o doce é feito na hora, com ingrediente de verdade e sem pressa.",
      revelacao: ["Não é só doce.", "É a mesa cheia, a festa animada e todo mundo pedindo mais um pedaço."],
      selos: ["Receita de família", "Encomenda para festa", "Feito na hora"],
      heroImg: BASE + "doceria/hero.webp",
      produtos: [
        { nome: "Brigadeiro gourmet", desc: "Cremoso, enrolado na hora, com cobertura caprichada.", img: BASE + "doceria/brigadeiro-gourmet.webp" },
        { nome: "Bolo de pote", desc: "Camadas de bolo e creme no pote, fresquinho e pronto para levar.", img: BASE + "doceria/bolo-de-pote.webp" },
        { nome: "Doces finos", desc: "Docinhos caprichados para festa, um mais bonito que o outro.", img: BASE + "doceria/doces-finos.webp" },
        { nome: "Brownie", desc: "Denso, úmido e bem chocolatudo, com casquinha crocante.", img: BASE + "doceria/brownie.webp" }
      ],
      categorias: [
        { nome: "Brigadeiros", img: BASE + "doceria/brigadeiro-gourmet.webp" },
        { nome: "Bolos de pote", img: BASE + "doceria/bolo-de-pote.webp" },
        { nome: "Doces finos", img: BASE + "doceria/doces-finos.webp" },
        { nome: "Brownies", img: BASE + "doceria/brownie.webp" }
      ],
      beneficios: [
        { titulo: "Receita de família", texto: "Doce com receita passada de geração em geração." },
        { titulo: "Encomenda para festa", texto: "Brigadeiro e doces finos encomendados para a sua data." },
        { titulo: "Feito na hora", texto: "Doce feito na hora, com ingrediente de verdade." },
        { titulo: "Para o café da tarde", texto: "Brownie e bolo de pote fresquinhos todos os dias." }
      ],
      faq: [
        { pergunta: "Vocês fazem doces para festa por encomenda?", resposta: "Sim, é só chamar no WhatsApp e encomendar para a data da festa." },
        { pergunta: "Com quanto tempo de antecedência devo encomendar?", resposta: "Quanto antes, melhor — chame no WhatsApp e combine a data." },
        { pergunta: "O bolo de pote é feito na hora?", resposta: "Sim, o bolo de pote é montado fresquinho, com camadas de bolo e creme." },
        { pergunta: "Tem doce para o café da tarde?", resposta: "Sim, tem brownie e bolo de pote fresquinhos todos os dias." }
      ],
      avaliacoes: [
        { nome: "Camila R.", tempo: "há 2 dias", texto: "O brigadeiro gourmet é cremoso demais, encomendei para a festa e todo mundo elogiou." },
        { nome: "Diego A.", tempo: "há 1 semana", texto: "Bolo de pote fresquinho, com bastante recheio. Virou meu lanche da tarde." },
        { nome: "Larissa Q.", tempo: "há 3 semanas", texto: "Os doces finos ficaram lindos na mesa da festa e o brownie é o melhor que já comi." }
      ]
    },
    "cafe": {
      tipo: "produtos",
      heroTitulo: "Café passado na hora, com pão de queijo quentinho.",
      heroSub: "Café coado, cappuccino, pão de queijo e bolo de cenoura — o café da manhã e o lanche da tarde do jeito que você gosta.",
      produtosTitulo: "Os queridinhos do café.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja o cardápio com foto e escolha o que quer." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp ou peça no balcão." },
        { titulo: "03 · Saboreie", texto: "Tome no salão ou leve para casa, quentinho." }
      ],
      sobreTitulo: "Um café de bairro, do jeito antigo.",
      sobreTexto: "A {nome} passa o café na hora, assa o pão de queijo quentinho e faz o bolo de cenoura com cobertura de chocolate. Aqui o café é coado com calma e servido com carinho.",
      revelacao: ["Não é só café.", "É o cheiro do café passado, o pão de queijo quentinho e a conversa boa — todo dia."],
      selos: ["Café passado na hora", "Pão de queijo quentinho", "Bolo caseiro"],
      heroImg: BASE + "cafe/hero.webp",
      produtos: [
        { nome: "Café coado", desc: "Passado na hora, no filtro, com aquele cheiro de café de verdade.", img: BASE + "cafe/cafe-coado.webp" },
        { nome: "Pão de queijo", desc: "Quentinho, crocante por fora e macio por dentro.", img: BASE + "cafe/pao-de-queijo.webp" },
        { nome: "Bolo de cenoura", desc: "Fofinho, com cobertura de chocolate. O clássico do café da tarde.", img: BASE + "cafe/bolo-de-cenoura.webp" },
        { nome: "Cappuccino", desc: "Cremoso, com espuma aveludada e um toque de canela.", img: BASE + "cafe/cappuccino.webp" }
      ],
      categorias: [
        { nome: "Cafés", img: BASE + "cafe/cafe-coado.webp" },
        { nome: "Pães de queijo", img: BASE + "cafe/pao-de-queijo.webp" },
        { nome: "Bolos", img: BASE + "cafe/bolo-de-cenoura.webp" },
        { nome: "Cappuccinos", img: BASE + "cafe/cappuccino.webp" }
      ],
      beneficios: [
        { titulo: "Café passado na hora", texto: "Café coado na hora, fresquinho a cada pedido." },
        { titulo: "Pão de queijo quentinho", texto: "Pão de queijo saindo do forno o dia todo." },
        { titulo: "Bolo caseiro", texto: "Bolo de cenoura com receita de casa, feito todo dia." },
        { titulo: "Lugar para ficar", texto: "Salão aconchegante para tomar o café com calma." }
      ],
      faq: [
        { pergunta: "O café é passado na hora?", resposta: "Sim, o café coado é passado na hora de cada pedido." },
        { pergunta: "Tem pão de queijo quentinho o dia todo?", resposta: "Sim, o pão de queijo sai do forno várias vezes ao dia." },
        { pergunta: "Dá para levar para casa?", resposta: "Sim, peça no balcão ou pelo WhatsApp e leve para casa." },
        { pergunta: "Vocês têm cappuccino?", resposta: "Sim, cappuccino cremoso, com espuma aveludada." }
      ],
      avaliacoes: [
        { nome: "Mariana S.", tempo: "há 3 dias", texto: "O café coado daqui tem gosto de café de casa de vó, e o pão de queijo é quentinho." },
        { nome: "Bruno T.", tempo: "há 1 semana", texto: "Bolo de cenoura com cobertura de chocolate, igual o da minha mãe." },
        { nome: "Fernanda L.", tempo: "há 2 semanas", texto: "Cappuccino cremoso e o lugar é aconchegante, virou meu ponto de todo dia." }
      ]
    },
    "loja de roupas": {
      tipo: "produtos",
      heroTitulo: "Roupa nova, para toda a família.",
      heroSub: "Camiseta, calça, vestido e jaqueta com preço justo — moda para o dia a dia e para a festa.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Peça com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao provador em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as peças com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o tamanho e o preço." },
        { titulo: "03 · Prove", texto: "Prove na loja ou receba em casa, com troca garantida." }
      ],
      sobreTitulo: "Uma loja de roupas de bairro, do jeito antigo.",
      sobreTexto: "A {nome} veste a família toda, do pequeno ao grande. Aqui tem peça para o trabalho, para a festa e para o dia a dia, com preço justo e atendimento de quem conhece cada cliente pelo nome.",
      revelacao: ["Não é só roupa.", "É a camiseta confortável, o vestido da festa e a jaqueta do frio — para toda a família."],
      selos: ["Preço justo", "Troca garantida", "Para toda a família"],
      heroImg: BASE + "loja-de-roupas/hero.webp",
      produtos: [
        { nome: "Camiseta", desc: "Macio e fresquinha, para o dia a dia e para o trabalho.", img: BASE + "loja-de-roupas/camisetas.webp" },
        { nome: "Calça", desc: "Corte certo e tecido resistente, do jeans ao social.", img: BASE + "loja-de-roupas/calcas.webp" },
        { nome: "Vestido", desc: "Leve e bonito, para a festa ou para o passeio.", img: BASE + "loja-de-roupas/vestidos.webp" },
        { nome: "Jaqueta", desc: "Quentinha e com estilo, para o frio e para a chuva.", img: BASE + "loja-de-roupas/jaquetas.webp" }
      ],
      categorias: [
        { nome: "Camisetas", img: BASE + "loja-de-roupas/camisetas.webp" },
        { nome: "Calças", img: BASE + "loja-de-roupas/calcas.webp" },
        { nome: "Vestidos", img: BASE + "loja-de-roupas/vestidos.webp" },
        { nome: "Jaquetas", img: BASE + "loja-de-roupas/jaquetas.webp" }
      ],
      beneficios: [
        { titulo: "Preço justo", texto: "Roupa boa com preço que cabe no bolso." },
        { titulo: "Troca garantida", texto: "Não serviu? A troca é garantida." },
        { titulo: "Para toda a família", texto: "Peça para homem, mulher e criança no mesmo lugar." },
        { titulo: "Novidade sempre", texto: "Coleção nova chegando toda semana." }
      ],
      faq: [
        { pergunta: "Vocês fazem troca?", resposta: "Sim, a troca é garantida — é só trazer a peça com a etiqueta." },
        { pergunta: "Tem todos os tamanhos?", resposta: "Chame no WhatsApp com o tamanho que precisa que a gente confirma." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Tem roupa infantil?", resposta: "Sim, tem peça para criança também." }
      ],
      avaliacoes: [
        { nome: "Fernanda L.", tempo: "há 3 dias", texto: "Comprei vestido e camiseta, preço justo e caimento perfeito." },
        { nome: "Carlos H.", tempo: "há 1 semana", texto: "A calça ficou perfeita, atendimento ótimo e troca garantida." },
        { nome: "Mariana S.", tempo: "há 2 semanas", texto: "Visto a família toda aqui, sempre tem novidade." }
      ]
    },
    "calcados": {
      tipo: "produtos",
      heroTitulo: "Calçado bom, para andar o dia todo.",
      heroSub: "Tênis, sapato, sandália e bota com conforto e preço justo — do trabalho ao passeio.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Calçado com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao pé em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os calçados com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o número e o preço." },
        { titulo: "03 · Prove", texto: "Prove na loja ou receba em casa, com troca garantida." }
      ],
      sobreTitulo: "Uma loja de calçados de confiança.",
      sobreTexto: "A {nome} só vende calçado confortável e resistente, do número pequeno ao grande. Aqui você prova com calma, anda pela loja e só leva se ficar bom no pé.",
      revelacao: ["Não é só sapato.", "É o pé sem dor, o passo leve e o dia inteiro no conforto."],
      selos: ["Conforto garantido", "Troca garantida", "Preço justo"],
      heroImg: BASE + "calcados/hero.webp",
      produtos: [
        { nome: "Tênis", desc: "Leve e macio, para caminhar, trabalhar e passear.", img: BASE + "calcados/tenis.webp" },
        { nome: "Sapato", desc: "Elegante e resistente, para o trabalho e para a festa.", img: BASE + "calcados/sapatos.webp" },
        { nome: "Sandália", desc: "Fresquinha e confortável, para o calor e o dia a dia.", img: BASE + "calcados/sandalias.webp" },
        { nome: "Bota", desc: "Forte e quentinha, para o frio e para o trabalho pesado.", img: BASE + "calcados/botas.webp" }
      ],
      categorias: [
        { nome: "Tênis", img: BASE + "calcados/tenis.webp" },
        { nome: "Sapatos", img: BASE + "calcados/sapatos.webp" },
        { nome: "Sandálias", img: BASE + "calcados/sandalias.webp" },
        { nome: "Botas", img: BASE + "calcados/botas.webp" }
      ],
      beneficios: [
        { titulo: "Conforto garantido", texto: "Calçado macio, que não machuca o pé." },
        { titulo: "Troca garantida", texto: "Não serviu? A troca é garantida." },
        { titulo: "Todos os números", texto: "Do número pequeno ao grande, para toda a família." },
        { titulo: "Preço justo", texto: "Calçado bom com preço que cabe no bolso." }
      ],
      faq: [
        { pergunta: "Vocês fazem troca?", resposta: "Sim, a troca é garantida — é só trazer o calçado sem uso." },
        { pergunta: "Tem o meu número?", resposta: "Chame no WhatsApp com o número que precisa que a gente confirma." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Tem calçado infantil?", resposta: "Sim, tem calçado para criança também." }
      ],
      avaliacoes: [
        { nome: "Roberto C.", tempo: "há 4 dias", texto: "Tênis macio, ando o dia todo sem dor no pé." },
        { nome: "Ana B.", tempo: "há 2 semanas", texto: "Sandália linda e confortável, preço ótimo." },
        { nome: "Sérgio V.", tempo: "há 1 mês", texto: "Bota resistente, aguenta o trabalho pesado." }
      ]
    },
    "cosmeticos": {
      tipo: "produtos",
      heroTitulo: "Beleza de verdade, para todos os dias.",
      heroSub: "Batom, creme, perfume e esmalte com qualidade e preço justo — o cuidado que cabe na sua rotina.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao cuidado em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme a cor, o cheiro e o preço." },
        { titulo: "03 · Use", texto: "Retire na loja ou receba em casa e comece a usar." }
      ],
      sobreTitulo: "Uma loja de cosméticos de confiança.",
      sobreTexto: "A {nome} só vende produto original, com prazo de validade em dia. Aqui você testa a cor, sente o cheiro e tira qualquer dúvida com quem entende de beleza.",
      revelacao: ["Não é só maquiagem.", "É a pele cuidada, o cheiro bom e a confiança no espelho — todos os dias."],
      selos: ["Produto original", "Teste antes de levar", "Preço justo"],
      heroImg: BASE + "cosmeticos/hero.webp",
      produtos: [
        { nome: "Batom", desc: "Cor forte e duração boa, do nude ao vermelho.", img: BASE + "cosmeticos/batons.webp" },
        { nome: "Creme", desc: "Hidrata e deixa a pele macia o dia todo.", img: BASE + "cosmeticos/cremes.webp" },
        { nome: "Perfume", desc: "Cheiro marcante que dura o dia inteiro.", img: BASE + "cosmeticos/perfumes.webp" },
        { nome: "Esmalte", desc: "Cor bonita e brilho forte, que não descasca fácil.", img: BASE + "cosmeticos/esmaltes.webp" }
      ],
      categorias: [
        { nome: "Batons", img: BASE + "cosmeticos/batons.webp" },
        { nome: "Cremes", img: BASE + "cosmeticos/cremes.webp" },
        { nome: "Perfumes", img: BASE + "cosmeticos/perfumes.webp" },
        { nome: "Esmaltes", img: BASE + "cosmeticos/esmaltes.webp" }
      ],
      beneficios: [
        { titulo: "Produto original", texto: "Só produto original, com validade em dia." },
        { titulo: "Teste antes de levar", texto: "Teste a cor e sinta o cheiro antes de comprar." },
        { titulo: "Para todo tipo de pele", texto: "Produto para cada tipo de pele e cada gosto." },
        { titulo: "Preço justo", texto: "Beleza de qualidade sem pesar no bolso." }
      ],
      faq: [
        { pergunta: "Os produtos são originais?", resposta: "Sim, só produto original, com validade em dia." },
        { pergunta: "Posso testar antes de comprar?", resposta: "Sim, na loja você testa a cor e sente o cheiro antes de levar." },
        { pergunta: "Vocês têm a cor que procuro?", resposta: "Chame no WhatsApp com a cor que precisa que a gente confirma." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Juliana P.", tempo: "há 2 dias", texto: "O batom dura o dia todo e a cor é exatamente a da foto." },
        { nome: "Camila R.", tempo: "há 1 semana", texto: "Creme maravilhoso, minha pele ficou macia e hidratada." },
        { nome: "Patrícia N.", tempo: "há 3 semanas", texto: "Perfume cheiroso e esmalte que não descasca, recomendo." }
      ]
    },
"farmacia": {
      tipo: "produtos",
      heroTitulo: "Remédio certo, na hora que você precisa.",
      heroSub: "Medicamento, vitamina e cuidado para a família toda — com orientação de quem entende.",
      produtosTitulo: "O que a sua família precisa.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao balcão em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o preço e a disponibilidade." },
        { titulo: "03 · Retire", texto: "Busque no balcão ou receba em casa." }
      ],
      sobreTitulo: "Uma farmácia de bairro, do jeito antigo.",
      sobreTexto: "A {nome} atende a família toda com remédio certo, preço justo e orientação de quem entende. Aqui o atendimento é de vizinho e o cuidado é de verdade.",
      revelacao: ["Não é só remédio.", "É a dor que passa, o sono que volta e a família cuidada — todos os dias."],
      selos: ["Preço justo", "Atendimento de vizinho", "Entrega em casa"],
      heroImg: BASE + "farmacia/hero.webp",
      produtos: [
        { nome: "Medicamento", desc: "Remédio com e sem receita, com orientação do farmacêutico.", img: BASE + "farmacia/medicamentos.webp" },
        { nome: "Vitamina", desc: "Vitamina para a família toda, do bebê ao vovô.", img: BASE + "farmacia/vitaminas.webp" },
        { nome: "Higiene pessoal", desc: "Shampoo, sabonete e cuidado diário para a pele e o cabelo.", img: BASE + "farmacia/higiene-pessoal.webp" },
        { nome: "Fralda", desc: "Fralda para o bebê, macia e segura, em todos os tamanhos.", img: BASE + "farmacia/fraldas.webp" }
      ],
      categorias: [
        { nome: "Medicamentos", img: BASE + "farmacia/medicamentos.webp" },
        { nome: "Vitaminas", img: BASE + "farmacia/vitaminas.webp" },
        { nome: "Higiene pessoal", img: BASE + "farmacia/higiene-pessoal.webp" },
        { nome: "Fraldas", img: BASE + "farmacia/fraldas.webp" }
      ],
      beneficios: [
        { titulo: "Orientação do farmacêutico", texto: "Dúvida sobre o remédio, o farmacêutico explica." },
        { titulo: "Preço justo", texto: "Remédio e cuidado com preço justo." },
        { titulo: "Tudo para a família", texto: "Do bebê ao vovô, tudo num só lugar." },
        { titulo: "Entrega em casa", texto: "Peça pelo WhatsApp e receba em casa." }
      ],
      faq: [
        { pergunta: "Preciso de receita para comprar o remédio?", resposta: "Depende do remédio — chame no WhatsApp com o nome que a gente confirma." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Tem genérico mais barato?", resposta: "Sim, pergunte no balcão ou no WhatsApp que a gente confirma o genérico." },
        { pergunta: "Qual é o horário de funcionamento?", resposta: "Os horários estão no site e no WhatsApp da farmácia." }
      ],
      avaliacoes: [
        { nome: "Adriana M.", tempo: "há 3 dias", texto: "Sempre compro aqui, o farmacêutico explica tudo com calma." },
        { nome: "João P.", tempo: "há 1 semana", texto: "Preço justo e entrega rápida em casa, recomendo." },
        { nome: "Sandra T.", tempo: "há 2 semanas", texto: "A farmácia do bairro, atende bem e tem de tudo para o bebê." }
      ]
    },
    "papelaria": {
      tipo: "produtos",
      heroTitulo: "Tudo para a escola e o escritório.",
      heroSub: "Caderno, caneta, material escolar e agenda — tudo num só lugar, com preço justo.",
      produtosTitulo: "Os mais procurados da papelaria.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da lista à mochila em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e monte a lista." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp ou venha à loja com a lista da escola." },
        { titulo: "03 · Leve", texto: "Leve tudo na hora, com a lista conferida." }
      ],
      sobreTitulo: "Uma papelaria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} tem caderno, caneta, lápis de cor e agenda para a escola e o escritório. Aqui a lista da escola é conferida item por item e o material é de boa qualidade.",
      revelacao: ["Não é só papel.", "É o caderno novo, a caneta que não falha e a volta às aulas — tudo pronto."],
      selos: ["Lista escolar completa", "Preço justo", "Material de qualidade"],
      heroImg: BASE + "papelaria/hero.webp",
      produtos: [
        { nome: "Caderno", desc: "Caderno espiral, capa dura, com folhas pautadas e divisórias.", img: BASE + "papelaria/cadernos.webp" },
        { nome: "Caneta", desc: "Caneta colorida e esferográfica, que escreve macio e não falha.", img: BASE + "papelaria/canetas.webp" },
        { nome: "Material escolar", desc: "Lápis de cor, giz de cera e o básico da mochila, tudo junto.", img: BASE + "papelaria/material-escolar.webp" },
        { nome: "Agenda", desc: "Agenda semanal com argolas, para organizar o dia, a semana e o mês.", img: BASE + "papelaria/agendas.webp" }
      ],
      categorias: [
        { nome: "Cadernos", img: BASE + "papelaria/cadernos.webp" },
        { nome: "Canetas", img: BASE + "papelaria/canetas.webp" },
        { nome: "Material escolar", img: BASE + "papelaria/material-escolar.webp" },
        { nome: "Agendas", img: BASE + "papelaria/agendas.webp" }
      ],
      beneficios: [
        { titulo: "Lista escolar completa", texto: "Traga a lista da escola que a gente confere item por item." },
        { titulo: "Preço justo", texto: "Material de qualidade com preço justo." },
        { titulo: "Tudo num só lugar", texto: "Caderno, caneta, lápis e agenda na mesma compra." },
        { titulo: "Para a escola e o escritório", texto: "Material para estudar, trabalhar e organizar o dia." }
      ],
      faq: [
        { pergunta: "Vocês têm a lista escolar completa?", resposta: "Sim, traga a lista da escola que a gente confere tudo na hora." },
        { pergunta: "Tem caderno de quantas matérias?", resposta: "Chame no WhatsApp que a gente confirma os modelos e tamanhos." },
        { pergunta: "Vocês vendem lápis de cor?", resposta: "Sim, lápis de cor e giz de cera, em caixa ou avulso." },
        { pergunta: "Tem agenda para o ano todo?", resposta: "Sim, agenda semanal para organizar o ano inteiro." }
      ],
      avaliacoes: [
        { nome: "Beatriz K.", tempo: "há 5 dias", texto: "Comprei a lista escolar inteira aqui, conferiram tudo e o preço foi justo." },
        { nome: "André L.", tempo: "há 2 semanas", texto: "Caderno de capa dura e caneta boa, meu filho adorou escolher." },
        { nome: "Sônia I.", tempo: "há 1 mês", texto: "A agenda semanal me organiza a semana toda, ótima qualidade." }
      ]
    },
    "floricultura": {
      tipo: "produtos",
      heroTitulo: "Flor fresca, para cada momento.",
      heroSub: "Buquê, arranjo, planta e orquídea — flor fresquinha todo dia, montada na hora para você.",
      produtosTitulo: "As flores mais pedidas da casa.",
      produtosSub: "Flor com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao presente em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as flores com foto e escolha o buquê ou o arranjo." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e conte para quem é o presente." },
        { titulo: "03 · Retire", texto: "Busque na loja ou combine a entrega, fresquinho." }
      ],
      sobreTitulo: "Uma floricultura de bairro, do jeito antigo.",
      sobreTexto: "A {nome} compra flor fresca todo dia e monta cada buquê e arranjo na hora, do jeito que você pedir. Aqui a rosa é viçosa, a orquídea é cuidada e a planta sai com dica de como cuidar.",
      revelacao: ["Não é só flor.", "É o pedido de desculpas, o parabéns e o eu te amo — entregues em forma de flor."],
      selos: ["Flor fresca todo dia", "Montado na hora", "Entrega com carinho"],
      heroImg: BASE + "floricultura/hero.webp",
      produtos: [
        { nome: "Buquê", desc: "Rosas frescas, montadas na hora, para presentear quem você ama.", img: BASE + "floricultura/buques.webp" },
        { nome: "Arranjo", desc: "Arranjo caprichado para a mesa, a festa ou o escritório.", img: BASE + "floricultura/arranjos.webp" },
        { nome: "Planta", desc: "Planta verde e saudável, para a casa ficar mais viva.", img: BASE + "floricultura/plantas.webp" },
        { nome: "Orquídea", desc: "Orquídea florida, elegante e fácil de cuidar.", img: BASE + "floricultura/orquideas.webp" }
      ],
      categorias: [
        { nome: "Buquês", img: BASE + "floricultura/buques.webp" },
        { nome: "Arranjos", img: BASE + "floricultura/arranjos.webp" },
        { nome: "Plantas", img: BASE + "floricultura/plantas.webp" },
        { nome: "Orquídeas", img: BASE + "floricultura/orquideas.webp" }
      ],
      beneficios: [
        { titulo: "Flor fresca todo dia", texto: "Flor fresquinha, comprada todo dia." },
        { titulo: "Montado na hora", texto: "Buquê e arranjo montados na hora, do seu jeito." },
        { titulo: "Para cada ocasião", texto: "Aniversário, casamento, desculpas ou só porque sim." },
        { titulo: "Dica de cuidado", texto: "A planta sai daqui com a dica de como cuidar." }
      ],
      faq: [
        { pergunta: "Vocês montam buquê na hora?", resposta: "Sim, o buquê é montado na hora, do jeito que você pedir." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Tem orquídea florida?", resposta: "Sim, orquídea florida e saudável, pronta para presentear." },
        { pergunta: "Vocês fazem arranjo para festa?", resposta: "Sim, arranjo para festa, casamento e escritório — chame no WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Juliana P.", tempo: "há 4 dias", texto: "O buquê de rosas estava lindo e fresquinho, minha mãe amou." },
        { nome: "Rafael M.", tempo: "há 2 semanas", texto: "Montaram o arranjo na hora para o aniversário, ficou perfeito." },
        { nome: "Patrícia N.", tempo: "há 1 mês", texto: "A orquídea que comprei continua florida, me ensinaram a cuidar direitinho." }
      ]
    },
"pet shop": {
      tipo: "produtos",
      heroTitulo: "Seu pet feliz, cuidado e cheiroso.",
      heroSub: "Banho e tosa, ração, brinquedo e caminha — tudo para o seu melhor amigo.",
      produtosTitulo: "Os queridinhos dos pets.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao pet feliz em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que o seu pet precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e agende o banho ou confirme o produto." },
        { titulo: "03 · Receba", texto: "Busque na loja ou receba em casa, com o pet cheiroso." }
      ],
      sobreTitulo: "Um pet shop que trata o seu pet como família.",
      sobreTexto: "A {nome} cuida do seu pet como se fosse da família: banho com carinho, tosa caprichada e ração boa. Aqui o cachorro sai cheiroso e o gato sai tranquilo.",
      revelacao: ["Não é só pet shop.", "É o rabo abanando, o pelo brilhando e o melhor amigo feliz — todos os dias."],
      selos: ["Banho com carinho", "Tosa caprichada", "Ração de qualidade"],
      heroImg: BASE + "pet-shop/hero.webp",
      produtos: [
        { nome: "Banho e tosa", desc: "Banho quentinho, tosa caprichada e cheirinho bom.", img: BASE + "pet-shop/banho-e-tosa.webp" },
        { nome: "Ração", desc: "Ração boa para o seu cão ou gato, em vários tamanhos.", img: BASE + "pet-shop/racao.webp" },
        { nome: "Brinquedo pet", desc: "Brinquedo resistente para gastar energia e se divertir.", img: BASE + "pet-shop/brinquedos-pet.webp" },
        { nome: "Cama pet", desc: "Caminha macia e quentinha para o sono do seu pet.", img: BASE + "pet-shop/camas-pet.webp" }
      ],
      categorias: [
        { nome: "Banho e tosa", img: BASE + "pet-shop/banho-e-tosa.webp" },
        { nome: "Rações", img: BASE + "pet-shop/racao.webp" },
        { nome: "Brinquedos", img: BASE + "pet-shop/brinquedos-pet.webp" },
        { nome: "Camas", img: BASE + "pet-shop/camas-pet.webp" }
      ],
      beneficios: [
        { titulo: "Banho com carinho", texto: "Banho quentinho, feito com carinho e sem estresse." },
        { titulo: "Tosa caprichada", texto: "Tosa feita com calma, do jeito que o pet precisa." },
        { titulo: "Ração de qualidade", texto: "Ração boa, para o pet comer bem todos os dias." },
        { titulo: "Tudo para o pet", texto: "Banho, ração, brinquedo e cama num só lugar." }
      ],
      faq: [
        { pergunta: "Preciso agendar o banho e tosa?", resposta: "Sim, chame no WhatsApp e agende o melhor horário para o seu pet." },
        { pergunta: "Vocês atendem gato também?", resposta: "Chame no WhatsApp e conte o que o seu gato precisa que a gente confirma." },
        { pergunta: "Qual ração é a certa para o meu pet?", resposta: "Chame no WhatsApp com a idade e o porte do pet que a gente indica." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Fernanda C.", tempo: "há 2 dias", texto: "Meu cachorro volta do banho cheiroso e feliz, virou cliente fiel." },
        { nome: "Lucas O.", tempo: "há 1 semana", texto: "A tosa ficou perfeita e a ração que indicaram ele adorou." },
        { nome: "Beatriz S.", tempo: "há 3 semanas", texto: "Caminha macia, meu gato não sai de cima dela." }
      ]
    },
"moveis": {
      tipo: "produtos",
      heroTitulo: "A casa nova começa aqui.",
      heroSub: "Sofá, mesa, cama e guarda-roupa para deixar a sua casa do seu jeito.",
      produtosTitulo: "Os móveis mais procurados da loja.",
      produtosSub: "Móvel com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à casa nova em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os móveis com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o preço e o prazo." },
        { titulo: "03 · Receba", texto: "Receba em casa, com entrega e montagem com cuidado." }
      ],
      sobreTitulo: "Uma loja de móveis para a casa toda.",
      sobreTexto: "A {nome} tem móvel para a sala, o quarto e a cozinha, com preço justo e entrega com cuidado. Aqui você escolhe com calma e leva para casa no dia combinado.",
      revelacao: ["Não é só móvel.", "É a sala cheia, o quarto arrumado e a casa do seu jeito — todos os dias."],
      selos: ["Preço justo", "Entrega com cuidado", "Montagem incluída"],
      heroImg: BASE + "moveis/hero.webp",
      produtos: [
        { nome: "Sofá", desc: "Sofá confortável para a sala, em vários tamanhos e cores.", img: BASE + "moveis/sofas.webp" },
        { nome: "Mesa", desc: "Mesa para a família toda, do café ao almoço de domingo.", img: BASE + "moveis/mesas.webp" },
        { nome: "Cama", desc: "Cama confortável para dormir bem a noite toda.", img: BASE + "moveis/camas.webp" },
        { nome: "Guarda-roupa", desc: "Guarda-roupa espaçoso para organizar o quarto todo.", img: BASE + "moveis/guarda-roupas.webp" }
      ],
      categorias: [
        { nome: "Sofás", img: BASE + "moveis/sofas.webp" },
        { nome: "Mesas", img: BASE + "moveis/mesas.webp" },
        { nome: "Camas", img: BASE + "moveis/camas.webp" },
        { nome: "Guarda-roupas", img: BASE + "moveis/guarda-roupas.webp" }
      ],
      beneficios: [
        { titulo: "Preço justo", texto: "Móvel bom com preço justo." },
        { titulo: "Entrega com cuidado", texto: "Entrega feita com cuidado, sem arranhão." },
        { titulo: "Montagem incluída", texto: "O móvel chega montado e no lugar." },
        { titulo: "Para a casa toda", texto: "Sala, quarto e cozinha num só lugar." }
      ],
      faq: [
        { pergunta: "A entrega e a montagem estão incluídas?", resposta: "Chame no WhatsApp com o móvel e o endereço que a gente confirma." },
        { pergunta: "Posso ver o móvel na loja antes de comprar?", resposta: "Sim, venha na loja ver o móvel de perto antes de decidir." },
        { pergunta: "Vocês têm o móvel em outra cor?", resposta: "Chame no WhatsApp com o modelo que a gente confirma as cores." },
        { pergunta: "Qual é o prazo de entrega?", resposta: "O prazo depende do móvel e do endereço — confirme no WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Rodrigo A.", tempo: "há 4 dias", texto: "O sofá chegou no prazo, montado e sem nenhum arranhão." },
        { nome: "Camila V.", tempo: "há 2 semanas", texto: "Mesa linda, cabe a família toda no almoço de domingo." },
        { nome: "Eduardo R.", tempo: "há 1 mês", texto: "Guarda-roupa espaçoso e preço justo, recomendo a loja." }
      ]
    },
"decoracao": {
      tipo: "produtos",
      heroTitulo: "Sua casa bonita, do seu jeito.",
      heroSub: "Quadro, luminária, vaso e almofada para deixar cada canto com a sua cara.",
      produtosTitulo: "Os detalhes que fazem a casa.",
      produtosSub: "Peça com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à casa bonita em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as peças com foto e escolha o que combina com a sua casa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o preço e a disponibilidade." },
        { titulo: "03 · Receba", texto: "Busque na loja ou receba em casa." }
      ],
      sobreTitulo: "Uma loja de decoração para a casa toda.",
      sobreTexto: "A {nome} escolhe cada peça a dedo: quadro, luminária, vaso e almofada que combinam com a sua casa. Aqui a decoração é de verdade, não é de catálogo.",
      revelacao: ["Não é só decoração.", "É a luz acesa, a parede bonita e a casa com a sua cara — todos os dias."],
      selos: ["Peça escolhida a dedo", "Para todos os cantos", "Preço justo"],
      heroImg: BASE + "decoracao/hero.webp",
      produtos: [
        { nome: "Quadro", desc: "Quadro bonito para a parede da sala ou do quarto.", img: BASE + "decoracao/quadros.webp" },
        { nome: "Luminária", desc: "Luminária para deixar a luz da casa mais aconchegante.", img: BASE + "decoracao/luminarias.webp" },
        { nome: "Vaso", desc: "Vaso decorativo para a flor, a planta ou só para enfeitar.", img: BASE + "decoracao/vasos.webp" },
        { nome: "Almofada", desc: "Almofada macia e colorida para o sofá ou a cama.", img: BASE + "decoracao/almofadas.webp" }
      ],
      categorias: [
        { nome: "Quadros", img: BASE + "decoracao/quadros.webp" },
        { nome: "Luminárias", img: BASE + "decoracao/luminarias.webp" },
        { nome: "Vasos", img: BASE + "decoracao/vasos.webp" },
        { nome: "Almofadas", img: BASE + "decoracao/almofadas.webp" }
      ],
      beneficios: [
        { titulo: "Peça escolhida a dedo", texto: "Cada peça é escolhida a dedo, uma por uma." },
        { titulo: "Para todos os cantos", texto: "Sala, quarto e entrada, tudo com a sua cara." },
        { titulo: "Preço justo", texto: "Decoração bonita com preço justo." },
        { titulo: "Combina com a sua casa", texto: "Peça que combina com o seu sofá, a sua parede e o seu jeito." }
      ],
      faq: [
        { pergunta: "Vocês ajudam a escolher o que combina?", resposta: "Sim, chame no WhatsApp com uma foto do ambiente que a gente ajuda." },
        { pergunta: "Tem quadro de qual tamanho?", resposta: "Chame no WhatsApp que a gente confirma os tamanhos e modelos." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "A peça é igual à da foto?", resposta: "Sim, a foto é da peça de verdade que está na loja." }
      ],
      avaliacoes: [
        { nome: "Patrícia L.", tempo: "há 5 dias", texto: "O quadro ficou perfeito na sala, mudou a cara da casa." },
        { nome: "Gustavo N.", tempo: "há 2 semanas", texto: "Luminária linda, a luz da sala ficou muito mais aconchegante." },
        { nome: "Mariana F.", tempo: "há 1 mês", texto: "Almofadas coloridas e vaso bonito, tudo combinando." }
      ]
    },
    "brinquedos": {
      tipo: "produtos",
      heroTitulo: "Brinquedo bom, para brincar de verdade.",
      heroSub: "Boneca, carrinho, jogo de tabuleiro e pelúcia — o presente certo para cada idade.",
      produtosTitulo: "Os brinquedos mais pedidos da loja.",
      produtosSub: "Brinquedo com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao presente em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os brinquedos com foto e escolha por idade." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o presente." },
        { titulo: "03 · Presenteie", texto: "Retire na loja ou receba em casa, pronto para embrulhar." }
      ],
      sobreTitulo: "Uma loja de brinquedos de bairro, do jeito antigo.",
      sobreTexto: "A {nome} tem boneca, carrinho, jogo de tabuleiro e pelúcia para cada idade. Aqui o brinquedo é escolhido com quem entende de criança e sai da loja pronto para o presente.",
      revelacao: ["Não é só brinquedo.", "É a risada, a brincadeira e a infância — todos os dias."],
      selos: ["Para cada idade", "Brinquedo seguro", "Pronto para presentear"],
      heroImg: BASE + "brinquedos/hero.webp",
      produtos: [
        { nome: "Boneca", desc: "Boneca de vestido, para vestir, pentear e levar para todo lugar.", img: BASE + "brinquedos/bonecas.webp" },
        { nome: "Carrinho", desc: "Carrinho amarelo de empurrar, com volante e buzina, para os pequenos.", img: BASE + "brinquedos/carrinhos.webp" },
        { nome: "Jogo de tabuleiro", desc: "Jogo de palavras para a família toda, para jogar junto na mesa.", img: BASE + "brinquedos/jogos-de-tabuleiro.webp" },
        { nome: "Pelúcia", desc: "Ursinho de pelúcia macio, com laço, para abraçar e dormir junto.", img: BASE + "brinquedos/pelucias.webp" }
      ],
      categorias: [
        { nome: "Bonecas", img: BASE + "brinquedos/bonecas.webp" },
        { nome: "Carrinhos", img: BASE + "brinquedos/carrinhos.webp" },
        { nome: "Jogos de tabuleiro", img: BASE + "brinquedos/jogos-de-tabuleiro.webp" },
        { nome: "Pelúcias", img: BASE + "brinquedos/pelucias.webp" }
      ],
      beneficios: [
        { titulo: "Para cada idade", texto: "Brinquedo certo para cada idade, do bebê ao maiorzinho." },
        { titulo: "Brinquedo seguro", texto: "Brinquedo seguro, de boa qualidade." },
        { titulo: "Pronto para presentear", texto: "Sai da loja pronto para embrulhar e presentear." },
        { titulo: "Para brincar junto", texto: "Jogo de tabuleiro para a família toda brincar junta." }
      ],
      faq: [
        { pergunta: "Vocês têm brinquedo para cada idade?", resposta: "Sim, é só dizer a idade da criança que a gente indica o brinquedo certo." },
        { pergunta: "O brinquedo sai embrulhado?", resposta: "Chame no WhatsApp que a gente deixa o presente pronto para embrulhar." },
        { pergunta: "Tem jogo de tabuleiro para a família?", resposta: "Sim, jogo de palavras e de tabuleiro para jogar todo mundo junto." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Vanessa D.", tempo: "há 3 dias", texto: "A boneca é linda, minha filha não larga mais. Atendimento ótimo." },
        { nome: "Thiago E.", tempo: "há 2 semanas", texto: "O carrinho amarelo fez sucesso, meu filho brinca o dia todo." },
        { nome: "Daniela M.", tempo: "há 1 mês", texto: "Compramos o jogo de tabuleiro e a pelúcia, a família toda adorou." }
      ]
    },
    "esporte": {
      tipo: "produtos",
      heroTitulo: "Tudo para o jogo, num só lugar.",
      heroSub: "Bola, chuteira, roupa esportiva e acessório com preço justo — do peladão ao treino todo dia.",
      produtosTitulo: "Os mais procurados da loja.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao jogo em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o tamanho e o preço." },
        { titulo: "03 · Jogue", texto: "Retire na loja ou receba em casa e vá para o jogo." }
      ],
      sobreTitulo: "Uma loja de esportes de quem joga junto.",
      sobreTexto: "A {nome} veste o time todo, do goleiro ao atacante. Aqui tem bola, chuteira e uniforme para o futebol, o treino e a academia, com preço justo e atendimento de quem entende de esporte.",
      revelacao: ["Não é só esporte.", "É a bola no pé, o gol no final e o time reunido — toda semana."],
      selos: ["Preço justo", "Para o time todo", "Troca garantida"],
      heroImg: BASE + "esporte/hero.webp",
      produtos: [
        { nome: "Bola", desc: "Bola oficial, com quique certo e costura resistente.", img: BASE + "esporte/bolas.webp" },
        { nome: "Chuteira", desc: "Trava firme no campo e conforto no pé o jogo todo.", img: BASE + "esporte/chuteiras.webp" },
        { nome: "Roupa esportiva", desc: "Camisa e calção leves, que não prendem o movimento.", img: BASE + "esporte/roupas-esportivas.webp" },
        { nome: "Acessório esportivo", desc: "Meião, luva, garrafa e o que falta para o treino.", img: BASE + "esporte/acessorios.webp" }
      ],
      categorias: [
        { nome: "Bolas", img: BASE + "esporte/bolas.webp" },
        { nome: "Chuteiras", img: BASE + "esporte/chuteiras.webp" },
        { nome: "Roupas esportivas", img: BASE + "esporte/roupas-esportivas.webp" },
        { nome: "Acessórios", img: BASE + "esporte/acessorios.webp" }
      ],
      beneficios: [
        { titulo: "Preço justo", texto: "Material de esporte bom com preço que cabe no bolso." },
        { titulo: "Para o time todo", texto: "Uniforme e material para o time inteiro." },
        { titulo: "Troca garantida", texto: "Não serviu? A troca é garantida." },
        { titulo: "Para todo esporte", texto: "Futebol, treino e academia no mesmo lugar." }
      ],
      faq: [
        { pergunta: "Vocês fazem uniforme para o time?", resposta: "Sim, chame no WhatsApp com o time e as medidas que a gente monta o pedido." },
        { pergunta: "Vocês fazem troca?", resposta: "Sim, a troca é garantida — é só trazer o produto sem uso." },
        { pergunta: "Tem o meu número de chuteira?", resposta: "Chame no WhatsApp com o número que precisa que a gente confirma." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Thiago E.", tempo: "há 3 dias", texto: "Chuteira confortável, trava firme, jogo o peladão toda semana com ela." },
        { nome: "Diego A.", tempo: "há 2 semanas", texto: "Fizemos o uniforme do time aqui, ficou ótimo e o preço foi justo." },
        { nome: "Bruno T.", tempo: "há 1 mês", texto: "Bola com quique certo e costura forte, aguenta o campo de terra." }
      ]
    },
    "otica": {
      tipo: "produtos",
      heroTitulo: "Enxergue bem, com estilo.",
      heroSub: "Óculos de sol, de grau, lentes e armação com exame, ajuste e garantia — tudo num só lugar.",
      produtosTitulo: "Os mais procurados da ótica.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à visão em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as armações com foto e escolha a que combina com você." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e traga a receita ou marque o exame." },
        { titulo: "03 · Use", texto: "Retire o óculos pronto, ajustado no seu rosto." }
      ],
      sobreTitulo: "Uma ótica de confiança, do bairro.",
      sobreTexto: "A {nome} monta o óculos com a sua receita, ajusta no seu rosto e garante o serviço. Aqui você prova a armação com calma e só leva quando estiver confortável e enxergando bem.",
      revelacao: ["Não é só óculos.", "É a letra nítida, o sol sem ardor e o rosto com estilo — todos os dias."],
      selos: ["Ajuste incluído", "Garantia", "Exame no local"],
      heroImg: BASE + "otica/hero.webp",
      produtos: [
        { nome: "Óculos de sol", desc: "Proteção de verdade contra o sol, com estilo.", img: BASE + "otica/oculos-de-sol.webp" },
        { nome: "Óculos de grau", desc: "Lente certa para a sua receita, armação confortável.", img: BASE + "otica/oculos-de-grau.webp" },
        { nome: "Lentes de contato", desc: "Conforto para o dia todo, sem armação no rosto.", img: BASE + "otica/lentes.webp" },
        { nome: "Armação", desc: "Modelo para cada rosto, do clássico ao moderno.", img: BASE + "otica/armacoes.webp" }
      ],
      categorias: [
        { nome: "Óculos de sol", img: BASE + "otica/oculos-de-sol.webp" },
        { nome: "Óculos de grau", img: BASE + "otica/oculos-de-grau.webp" },
        { nome: "Lentes de contato", img: BASE + "otica/lentes.webp" },
        { nome: "Armações", img: BASE + "otica/armacoes.webp" }
      ],
      beneficios: [
        { titulo: "Ajuste incluído", texto: "O óculos sai ajustado no seu rosto." },
        { titulo: "Garantia", texto: "Lente e armação com garantia." },
        { titulo: "Exame no local", texto: "Faça o exame aqui mesmo, sem sair do bairro." },
        { titulo: "Atendimento de quem entende", texto: "Dúvida respondida por quem conhece visão." }
      ],
      faq: [
        { pergunta: "Vocês fazem exame de vista?", resposta: "Sim, o exame é feito aqui mesmo — chame no WhatsApp e agende." },
        { pergunta: "Posso trazer a minha receita?", resposta: "Sim, traga a receita que a gente monta o óculos para você." },
        { pergunta: "O ajuste está incluído?", resposta: "Sim, o óculos sai ajustado no seu rosto." },
        { pergunta: "Vocês vendem lente de contato?", resposta: "Sim, lente de contato com orientação de uso e cuidado." }
      ],
      avaliacoes: [
        { nome: "Luciana D.", tempo: "há 5 dias", texto: "Fiz o exame aqui e o óculos ficou pronto e confortável." },
        { nome: "Marcos F.", tempo: "há 2 semanas", texto: "Óculos de sol com proteção de verdade e preço justo." },
        { nome: "Tatiana G.", tempo: "há 1 mês", texto: "Ajustaram a armação no meu rosto, enxergo perfeito agora." }
      ]
    },
"autopecas": {
      tipo: "produtos",
      heroTitulo: "Peça certa para o seu carro.",
      heroSub: "Pneu, bateria, freio e óleo com qualidade e preço justo — o carro andando sem susto.",
      produtosTitulo: "As peças mais procuradas da loja.",
      produtosSub: "Peça com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao carro pronto em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as peças com foto e escolha a que precisa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme a peça do seu carro." },
        { titulo: "03 · Use", texto: "Busque na loja ou combine a entrega." }
      ],
      sobreTitulo: "Uma loja de autopeças de confiança.",
      sobreTexto: "A {nome} vende peça de qualidade para o seu carro andar sem susto. Aqui você tira a dúvida com quem entende e leva a peça certa, na hora.",
      revelacao: ["Não é só peça.", "É o carro ligando, o freio respondendo e a estrada tranquila — todos os dias."],
      selos: ["Peça de qualidade", "Preço justo", "Atendimento de quem entende"],
      heroImg: BASE + "autopecas/hero.webp",
      produtos: [
        { nome: "Pneu", desc: "Pneu novo, com garantia, para o carro andar seguro.", img: BASE + "autopecas/pneus.webp" },
        { nome: "Bateria", desc: "Bateria para o carro ligar na primeira, no frio ou no calor.", img: BASE + "autopecas/baterias.webp" },
        { nome: "Freio", desc: "Freio que responde na hora, com segurança para a família.", img: BASE + "autopecas/freios.webp" },
        { nome: "Óleo de motor", desc: "Óleo de motor para o carro andar macio e durar mais.", img: BASE + "autopecas/oleo-de-motor.webp" }
      ],
      categorias: [
        { nome: "Pneus", img: BASE + "autopecas/pneus.webp" },
        { nome: "Baterias", img: BASE + "autopecas/baterias.webp" },
        { nome: "Freios", img: BASE + "autopecas/freios.webp" },
        { nome: "Óleos", img: BASE + "autopecas/oleo-de-motor.webp" }
      ],
      beneficios: [
        { titulo: "Peça de qualidade", texto: "Só peça de qualidade, com garantia." },
        { titulo: "Preço justo", texto: "Peça boa com preço justo." },
        { titulo: "Atendimento de quem entende", texto: "Dúvida respondida por quem conhece o carro." },
        { titulo: "Na hora", texto: "Peça na loja, pronta para levar na hora." }
      ],
      faq: [
        { pergunta: "Como sei qual é a peça certa para o meu carro?", resposta: "Chame no WhatsApp com o modelo e o ano do carro que a gente confirma." },
        { pergunta: "O pneu tem garantia?", resposta: "Sim, o pneu novo tem garantia — confirme no WhatsApp." },
        { pergunta: "Vocês trocam a bateria na hora?", resposta: "Chame no WhatsApp e combine, que a gente vê o melhor jeito." },
        { pergunta: "Qual óleo vai no meu motor?", resposta: "Chame no WhatsApp com o modelo do carro que a gente indica o óleo certo." }
      ],
      avaliacoes: [
        { nome: "Carlos D.", tempo: "há 2 dias", texto: "Troquei os pneus aqui, preço justo e me explicaram tudo." },
        { nome: "Renata P.", tempo: "há 1 semana", texto: "Bateria nova instalada na hora, carro ligando na primeira." },
        { nome: "Sérgio M.", tempo: "há 3 semanas", texto: "Freio e óleo resolvidos no mesmo dia, sem enrolação." }
      ]
    },
    "oficina mecanica": {
      tipo: "servicos",
      heroTitulo: "Seu carro em boas mãos, sempre.",
      heroSub: "Revisão, troca de óleo, freios e alinhamento com mecânico de confiança e preço combinado antes.",
      produtosTitulo: "Nossos serviços, com garantia.",
      produtosSub: "Serviço de oficina com peça certa — nada de improviso nem surpresa na conta.",
      passosTitulo: "Do primeiro contato à estrada em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu carro precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Pegue o carro", texto: "Retire o carro revisado, com o serviço garantido." }
      ],
      sobreTitulo: "Uma oficina de bairro, do jeito antigo.",
      sobreTexto: "A {nome} cuida do seu carro como se fosse o nosso: revisão completa, troca de óleo, freio e alinhamento, com orçamento antes e serviço garantido por escrito.",
      revelacao: ["Não é só mecânica.", "É o carro ligando na primeira, o freio firme e a viagem tranquila — todos os dias."],
      selos: ["Orçamento antes", "Serviço garantido", "Mecânico de confiança"],
      heroImg: BASE + "oficina-mecanica/hero.webp",
      produtos: [
        { nome: "Revisão", desc: "Revisão completa do carro, do motor ao freio, com relatório do que foi feito.", img: BASE + "oficina-mecanica/revisao.webp" },
        { nome: "Troca de óleo", desc: "Óleo novo e filtro trocado, no prazo certo para o motor durar mais.", img: BASE + "oficina-mecanica/troca-de-oleo.webp" },
        { nome: "Freios", desc: "Pastilha, disco e fluido conferidos para o freio responder na hora.", img: BASE + "oficina-mecanica/freios.webp" },
        { nome: "Alinhamento", desc: "Alinhamento e balanceamento para o carro andar reto e o pneu durar mais.", img: BASE + "oficina-mecanica/alinhamento.webp" }
      ],
      categorias: [
        { nome: "Revisão", img: BASE + "oficina-mecanica/revisao.webp" },
        { nome: "Troca de óleo", img: BASE + "oficina-mecanica/troca-de-oleo.webp" },
        { nome: "Freios", img: BASE + "oficina-mecanica/freios.webp" },
        { nome: "Alinhamento", img: BASE + "oficina-mecanica/alinhamento.webp" }
      ],
      beneficios: [
        { titulo: "Orçamento antes", texto: "Você aprova o preço antes de qualquer serviço começar." },
        { titulo: "Serviço garantido", texto: "Serviço feito por mecânico de confiança, com garantia." },
        { titulo: "Peça certa", texto: "Peça certa para o seu modelo, sem gambiarra." },
        { titulo: "Agendamento rápido", texto: "Agende a revisão pelo WhatsApp, sem fila de espera." }
      ],
      faq: [
        { pergunta: "O orçamento é gratuito?", resposta: "Chame no WhatsApp, conte o problema do carro e peça o orçamento sem compromisso." },
        { pergunta: "De quanto em quanto tempo devo trocar o óleo?", resposta: "Depende do modelo e do uso — traga o carro que a gente confere o prazo certo." },
        { pergunta: "Vocês atendem qualquer modelo?", resposta: "Sim, atendemos carro de passeio e utilitário — chame no WhatsApp e confirme o modelo." },
        { pergunta: "O serviço tem garantia?", resposta: "Sim, o serviço é garantido por escrito." }
      ],
      avaliacoes: [
        { nome: "Sérgio M.", tempo: "há 1 semana", texto: "Revisão completa, preço combinado antes e sem surpresa na conta." },
        { nome: "Patrícia A.", tempo: "há 2 semanas", texto: "Trocaram o óleo e os freios no mesmo dia, carro ficou outro." },
        { nome: "João B.", tempo: "há 3 dias", texto: "Alinhamento perfeito, o carro parou de puxar para o lado." }
      ]
    },
    "salao de beleza": {
      tipo: "servicos",
      heroTitulo: "Cabelo bonito, unha feita, autoestima em dia.",
      heroSub: "Escova, coloração, manicure e maquiagem com profissional que entende do seu cabelo — agende o seu horário.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de salão com cuidado de verdade — nada de pressa nem resultado pela metade.",
      passosTitulo: "Do primeiro contato ao espelho em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você quer fazer hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Relaxe", texto: "Sente na cadeira, relaxe e saia daqui se sentindo nova." }
      ],
      sobreTitulo: "Um salão de bairro, com carinho de sempre.",
      sobreTexto: "A {nome} cuida do seu cabelo, da sua unha e da sua maquiagem com profissional que conhece cada cliente pelo nome. Aqui o atendimento é sem pressa, o produto é de qualidade e o resultado é do jeito que você pediu.",
      revelacao: ["Não é só cabelo.", "É o espelho sorrindo de volta, a unha brilhando e a confiança lá em cima — toda semana."],
      selos: ["Profissional experiente", "Produto de qualidade", "Horário agendado"],
      heroImg: BASE + "salao-de-beleza/hero.webp",
      produtos: [
        { nome: "Escova", desc: "Escova lisa ou modelada, com brilho e movimento, do jeito que você gosta.", img: BASE + "salao-de-beleza/escova.webp" },
        { nome: "Coloração", desc: "Tintura, mechas e retoque de raiz com cor uniforme e cabelo tratado.", img: BASE + "salao-de-beleza/coloracao.webp" },
        { nome: "Manicure", desc: "Unha limpa, lixada e esmaltada com capricho, mão e pé.", img: BASE + "salao-de-beleza/manicure.webp" },
        { nome: "Maquiagem", desc: "Maquiagem para festa, ensaio e dia a dia, com acabamento impecável.", img: BASE + "salao-de-beleza/maquiagem.webp" }
      ],
      categorias: [
        { nome: "Escova", img: BASE + "salao-de-beleza/escova.webp" },
        { nome: "Coloração", img: BASE + "salao-de-beleza/coloracao.webp" },
        { nome: "Manicure", img: BASE + "salao-de-beleza/manicure.webp" },
        { nome: "Maquiagem", img: BASE + "salao-de-beleza/maquiagem.webp" }
      ],
      beneficios: [
        { titulo: "Profissional que conhece você", texto: "Quem atende sabe o seu cabelo e o seu gosto, sem precisar explicar tudo de novo." },
        { titulo: "Produto de qualidade", texto: "Só produto bom, que trata o cabelo em vez de ressecar." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendida na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Sim, chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "Vocês fazem coloração com retoque de raiz?", resposta: "Sim, tintura, mechas e retoque de raiz com cor uniforme." },
        { pergunta: "A manicure atende mão e pé?", resposta: "Sim, manicure e pedicure com esmaltação caprichada." },
        { pergunta: "Fazem maquiagem para festa?", resposta: "Sim, maquiagem para festa, ensaio e eventos — agende com antecedência." }
      ],
      avaliacoes: [
        { nome: "Camila R.", tempo: "há 3 dias", texto: "A escova ficou perfeita, com brilho e movimento, do jeito que eu pedi." },
        { nome: "Patrícia N.", tempo: "há 2 semanas", texto: "Coloração sem mancha e o cabelo tratado, volto sempre." },
        { nome: "Juliana P.", tempo: "há 1 mês", texto: "Manicure caprichosa e maquiagem linda para a festa, recomendo." }
      ]
    },
    "barbearia": {
      tipo: "servicos",
      heroTitulo: "Corte certo, barba alinhada, visual em dia.",
      heroSub: "Corte de cabelo, barba, sobrancelha e acabamento com barbeiro que entende de estilo — agende o seu horário.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de barbearia com capricho de verdade — nada de pressa nem corte pela metade.",
      passosTitulo: "Do primeiro contato à cadeira em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você quer fazer hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Sente na cadeira", texto: "Relaxe na cadeira e saia daqui com o visual em dia." }
      ],
      sobreTitulo: "Uma barbearia de bairro, do jeito antigo.",
      sobreTexto: "A {nome} corta, alinha e cuida do seu visual com barbeiro que conhece cada cliente pelo nome. Aqui o atendimento é sem pressa, a navalha é afiada e o corte sai do jeito que você pediu.",
      revelacao: ["Não é só corte.", "É a barba alinhada, o corte no lugar e a confiança lá em cima — toda semana."],
      selos: ["Barbeiro experiente", "Navalha afiada", "Horário agendado"],
      heroImg: BASE + "barbearia/hero.webp",
      produtos: [
        { nome: "Corte de cabelo", desc: "Corte social, degradê ou na tesoura, do jeito que combina com você.", img: BASE + "barbearia/corte-de-cabelo.webp" },
        { nome: "Barba", desc: "Barba aparada e alinhada, com navalha e toalha quente.", img: BASE + "barbearia/barba.webp" },
        { nome: "Sobrancelha", desc: "Sobrancelha alinhada na navalha ou na linha, sem exagero.", img: BASE + "barbearia/sobrancelha.webp" },
        { nome: "Acabamento", desc: "Acabamento do corte com pente e máquina, contorno limpo e alinhado.", img: BASE + "barbearia/acabamento.webp" }
      ],
      categorias: [
        { nome: "Corte", img: BASE + "barbearia/corte-de-cabelo.webp" },
        { nome: "Barba", img: BASE + "barbearia/barba.webp" },
        { nome: "Sobrancelha", img: BASE + "barbearia/sobrancelha.webp" },
        { nome: "Acabamento", img: BASE + "barbearia/acabamento.webp" }
      ],
      beneficios: [
        { titulo: "Barbeiro que conhece você", texto: "Quem corta sabe o seu estilo, sem precisar explicar tudo de novo." },
        { titulo: "Corte sem pressa", texto: "Cada cliente tem o seu tempo na cadeira, com capricho do começo ao fim." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendido na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Sim, chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "Vocês fazem degradê?", resposta: "Sim, degradê, social e corte na tesoura, do jeito que você pedir." },
        { pergunta: "A barba é feita na navalha?", resposta: "Sim, barba aparada e alinhada com navalha e toalha quente." },
        { pergunta: "O que é o acabamento?", resposta: "É a finalização do corte com pente e máquina, deixando o contorno limpo e alinhado — pergunte no WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Bruno T.", tempo: "há 4 dias", texto: "Degradê perfeito, barba alinhada, saí de lá outro homem." },
        { nome: "Diego A.", tempo: "há 2 semanas", texto: "Atendimento sem pressa e o corte sai sempre do jeito que peço." },
        { nome: "Rafael M.", tempo: "há 1 mês", texto: "O acabamento ficou perfeito, o contorno limpo, recomendo demais." }
      ]
    },
    "academia": {
      tipo: "servicos",
      heroTitulo: "Treino certo, corpo forte, saúde em dia.",
      heroSub: "Musculação, aula coletiva, treino funcional e avaliação física com professor que acompanha você — venha conhecer.",
      produtosTitulo: "Nossos treinos, do seu jeito.",
      produtosSub: "Treino com acompanhamento de verdade — nada de ficha genérica nem treino sem orientação.",
      passosTitulo: "Do primeiro contato ao treino em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os treinos e escolha o que combina com o seu objetivo." },
        { titulo: "02 · Agende uma visita", texto: "Chame no WhatsApp e marque uma visita para conhecer a academia." },
        { titulo: "03 · Comece", texto: "Faça a avaliação física e comece o treino com acompanhamento." }
      ],
      sobreTitulo: "Uma academia de bairro, com professor de verdade.",
      sobreTexto: "A {nome} monta o treino para o seu objetivo, acompanha a sua evolução e corrige cada movimento. Aqui ninguém treina sozinho: o professor está no salão, do começo ao fim do treino.",
      revelacao: ["Não é só treino.", "É o corpo forte, a roupa servindo e a disposição de volta — todos os dias."],
      selos: ["Professor no salão", "Treino para o seu objetivo", "Avaliação física incluída"],
      heroImg: BASE + "academia/hero.webp",
      produtos: [
        { nome: "Musculação", desc: "Treino de força com ficha montada para o seu objetivo e professor no salão.", img: BASE + "academia/musculacao.webp" },
        { nome: "Aula coletiva", desc: "Aula em grupo com música e energia, para treinar sem ver o tempo passar.", img: BASE + "academia/aulas-coletivas.webp" },
        { nome: "Treino funcional", desc: "Treino com o peso do corpo e acessório, para força, equilíbrio e disposição.", img: BASE + "academia/treino-funcional.webp" },
        { nome: "Avaliação física", desc: "Avaliação com medidas e teste de força para montar o treino certo para você.", img: BASE + "academia/avaliacao-fisica.webp" }
      ],
      categorias: [
        { nome: "Musculação", img: BASE + "academia/musculacao.webp" },
        { nome: "Aulas coletivas", img: BASE + "academia/aulas-coletivas.webp" },
        { nome: "Funcional", img: BASE + "academia/treino-funcional.webp" },
        { nome: "Avaliação", img: BASE + "academia/avaliacao-fisica.webp" }
      ],
      beneficios: [
        { titulo: "Professor no salão", texto: "Professor acompanhando o treino, corrigindo e motivando." },
        { titulo: "Treino para o seu objetivo", texto: "Nada de ficha genérica: o treino é montado para o que você quer." },
        { titulo: "Avaliação física incluída", texto: "A avaliação mostra de onde você parte e como está evoluindo." },
        { titulo: "Horário flexível", texto: "Treine no horário que cabe na sua rotina, de manhã ou à noite." }
      ],
      faq: [
        { pergunta: "Nunca treinei, posso começar?", resposta: "Sim, a avaliação física monta um treino para quem está começando, com acompanhamento do professor." },
        { pergunta: "Preciso agendar a avaliação física?", resposta: "Chame no WhatsApp e marque o melhor dia e horário para você." },
        { pergunta: "Tem aula coletiva todos os dias?", resposta: "Os horários das aulas estão no site e no WhatsApp da academia." },
        { pergunta: "Como funciona o plano?", resposta: "Chame no WhatsApp, conte o seu objetivo e receba o plano sem compromisso." }
      ],
      avaliacoes: [
        { nome: "André L.", tempo: "há 1 semana", texto: "O professor acompanha cada treino, nunca treinei tão certo." },
        { nome: "Beatriz K.", tempo: "há 3 semanas", texto: "Aula coletiva com energia, perdi peso e ganhei disposição." },
        { nome: "Felipe O.", tempo: "há 1 mês", texto: "A avaliação mostrou minha evolução, o treino é feito para mim." }
      ]
    },
    "clinica": {
      tipo: "servicos",
      heroTitulo: "Saúde cuidada de perto, com atenção de verdade.",
      heroSub: "Consulta, exame, check-up e vacinação com médico que escuta você — agende a sua consulta.",
      produtosTitulo: "Nossos serviços, com cuidado de verdade.",
      produtosSub: "Atendimento de saúde com atenção de verdade — nada de pressa nem consulta pela metade.",
      passosTitulo: "Do primeiro contato à consulta em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você precisa." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque a consulta no melhor horário." },
        { titulo: "03 · Seja atendido", texto: "Chegue no horário e seja atendido com calma e atenção." }
      ],
      sobreTitulo: "Uma clínica de bairro, com médico que escuta.",
      sobreTexto: "A {nome} atende consulta, exame, check-up e vacinação com equipe que escuta o paciente e explica tudo com calma. Aqui o atendimento é humano, o exame é marcado rápido e o retorno é garantido.",
      revelacao: ["Não é só consulta.", "É a dúvida respondida, o exame em dia e a saúde acompanhada — o ano todo."],
      selos: ["Atendimento humanizado", "Exame marcado rápido", "Retorno garantido"],
      heroImg: BASE + "clinica/hero.webp",
      produtos: [
        { nome: "Consulta", desc: "Consulta com médico que escuta, examina e explica tudo com calma.", img: BASE + "clinica/consultas.webp" },
        { nome: "Exame", desc: "Exame de sangue, urina e imagem, marcado rápido e com resultado explicado.", img: BASE + "clinica/exames.webp" },
        { nome: "Check-up", desc: "Check-up completo com exames e avaliação para saber como está a sua saúde.", img: BASE + "clinica/check-up.webp" },
        { nome: "Vacinação", desc: "Vacina para criança e adulto, com carteirinha atualizada na hora.", img: BASE + "clinica/vacinacao.webp" }
      ],
      categorias: [
        { nome: "Consultas", img: BASE + "clinica/consultas.webp" },
        { nome: "Exames", img: BASE + "clinica/exames.webp" },
        { nome: "Check-up", img: BASE + "clinica/check-up.webp" },
        { nome: "Vacinação", img: BASE + "clinica/vacinacao.webp" }
      ],
      beneficios: [
        { titulo: "Atendimento humanizado", texto: "Médico que escuta o paciente e explica tudo com calma." },
        { titulo: "Exame marcado rápido", texto: "Exame marcado sem espera longa, com resultado explicado." },
        { titulo: "Retorno garantido", texto: "Retorno para mostrar o exame e ajustar o tratamento." },
        { titulo: "Perto de casa", texto: "A clínica do bairro, sem precisar atravessar a cidade." }
      ],
      faq: [
        { pergunta: "Preciso agendar a consulta?", resposta: "Sim, chame no WhatsApp e marque o melhor dia e horário para você." },
        { pergunta: "Vocês atendem convênio?", resposta: "Chame no WhatsApp e pergunte quais convênios são atendidos." },
        { pergunta: "O exame é feito na clínica?", resposta: "A coleta é feita na clínica e o resultado é explicado no retorno." },
        { pergunta: "Vocês vacinam criança e adulto?", resposta: "Sim, vacinação para criança e adulto, com carteirinha atualizada na hora." }
      ],
      avaliacoes: [
        { nome: "Luciana D.", tempo: "há 1 semana", texto: "O médico escutou tudo com calma e explicou cada exame." },
        { nome: "Marcos F.", tempo: "há 2 semanas", texto: "Exame marcado rápido e o retorno foi no mesmo dia." },
        { nome: "Tatiana G.", tempo: "há 1 mês", texto: "Vacinei meus filhos aqui, atendimento carinhoso e organizado." }
      ]
    },
    "odontologia": {
      tipo: "servicos",
      heroTitulo: "Sorriso bonito, saúde da boca em dia.",
      heroSub: "Limpeza, clareamento, implante e aparelho com dentista que explica tudo — agende a sua avaliação.",
      produtosTitulo: "Nossos tratamentos, do seu jeito.",
      produtosSub: "Tratamento odontológico com cuidado de verdade — nada de pressa nem dor sem necessidade.",
      passosTitulo: "Do primeiro contato ao sorriso em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os tratamentos e escolha o que o seu sorriso precisa." },
        { titulo: "02 · Agende a avaliação", texto: "Chame no WhatsApp e marque a avaliação sem compromisso." },
        { titulo: "03 · Comece o tratamento", texto: "Receba o plano e comece o tratamento com acompanhamento." }
      ],
      sobreTitulo: "Um consultório de bairro, com dentista que explica.",
      sobreTexto: "A {nome} cuida da limpeza, do clareamento, do implante e do aparelho com dentista que explica cada passo antes de começar. Aqui o tratamento é sem pressa, sem dor desnecessária e com preço combinado antes.",
      revelacao: ["Não é só dente.", "É o sorriso solto, a mordida certa e a vergonha indo embora — para sempre."],
      selos: ["Avaliação sem compromisso", "Preço combinado antes", "Acompanhamento do tratamento"],
      heroImg: BASE + "odontologia/hero.webp",
      produtos: [
        { nome: "Limpeza dentária", desc: "Limpeza com remoção de tártaro e polimento, para dente limpo e gengiva saudável.", img: BASE + "odontologia/limpeza-dentaria.webp" },
        { nome: "Clareamento", desc: "Clareamento seguro, com dente mais branco sem agredir o esmalte.", img: BASE + "odontologia/clareamento.webp" },
        { nome: "Implante", desc: "Implante para repor o dente perdido, com mastigação e sorriso de volta.", img: BASE + "odontologia/implante.webp" },
        { nome: "Aparelho ortodôntico", desc: "Aparelho fixo ou alinhador para alinhar os dentes, com acompanhamento mensal.", img: BASE + "odontologia/aparelho-ortodontico.webp" }
      ],
      categorias: [
        { nome: "Limpeza", img: BASE + "odontologia/limpeza-dentaria.webp" },
        { nome: "Clareamento", img: BASE + "odontologia/clareamento.webp" },
        { nome: "Implante", img: BASE + "odontologia/implante.webp" },
        { nome: "Aparelho", img: BASE + "odontologia/aparelho-ortodontico.webp" }
      ],
      beneficios: [
        { titulo: "Avaliação sem compromisso", texto: "Você faz a avaliação e recebe o plano, sem obrigação de começar." },
        { titulo: "Preço combinado antes", texto: "O valor do tratamento é combinado antes, sem surpresa no meio." },
        { titulo: "Dentista que explica", texto: "Cada passo do tratamento é explicado antes de começar." },
        { titulo: "Acompanhamento do tratamento", texto: "Retorno marcado e acompanhamento até o tratamento terminar." }
      ],
      faq: [
        { pergunta: "A avaliação é gratuita?", resposta: "Chame no WhatsApp e pergunte as condições da avaliação." },
        { pergunta: "O clareamento agride o dente?", resposta: "O clareamento é feito com produto seguro e acompanhamento do dentista." },
        { pergunta: "Quanto tempo dura um implante?", resposta: "Depende do caso — o prazo é explicado na avaliação." },
        { pergunta: "Vocês parcelam o tratamento?", resposta: "As condições de pagamento são combinadas no plano de tratamento." }
      ],
      avaliacoes: [
        { nome: "Sônia I.", tempo: "há 2 semanas", texto: "Limpeza caprichosa, dentista explicou tudo antes de começar." },
        { nome: "Ricardo X.", tempo: "há 1 mês", texto: "Clareamento com resultado visível e sem sensibilidade." },
        { nome: "Aline H.", tempo: "há 3 dias", texto: "Coloquei o aparelho aqui, acompanhamento mensal e preço combinado." }
      ]
    },
    "advocacia": {
      tipo: "servicos",
      heroTitulo: "Seu direito defendido, do começo ao fim.",
      heroSub: "Direito civil, trabalhista, de família e consultoria jurídica com atendimento claro e sigilo garantido.",
      produtosTitulo: "Nossos serviços, com responsabilidade.",
      produtosSub: "Advocacia com explicação clara — nada de termo difícil nem processo sem resposta.",
      passosTitulo: "Do primeiro contato à solução em 3 passos.",
      passos: [
        { titulo: "01 · Conte o caso", texto: "Chame no WhatsApp e conte o que aconteceu, com sigilo." },
        { titulo: "02 · Agende a consulta", texto: "Marque a consulta e traga os documentos do caso." },
        { titulo: "03 · Acompanhe", texto: "Acompanhe o caso com a gente, com retorno em cada etapa." }
      ],
      sobreTitulo: "Um escritório de advocacia de confiança.",
      sobreTexto: "A {nome} atende cada caso de perto, com explicação clara, sigilo garantido e retorno em cada etapa do processo.",
      revelacao: ["Não é só processo.", "É o direito respeitado, a família protegida e a vida seguindo — com tranquilidade."],
      selos: ["Sigilo garantido", "Explicação clara", "Retorno em cada etapa"],
      heroImg: BASE + "advocacia/hero.webp",
      produtos: [
        { nome: "Direito civil", desc: "Contratos, indenizações e disputas com defesa completa.", img: BASE + "advocacia/direito-civil.webp" },
        { nome: "Direito trabalhista", desc: "Rescisão, horas extras e direitos do trabalhador garantidos.", img: BASE + "advocacia/direito-trabalhista.webp" },
        { nome: "Direito de família", desc: "Divórcio, guarda, pensão e inventário com cuidado e sigilo.", img: BASE + "advocacia/direito-de-familia.webp" },
        { nome: "Consultoria jurídica", desc: "Orientação antes de assinar, contratar ou decidir.", img: BASE + "advocacia/consultoria-juridica.webp" }
      ],
      categorias: [
        { nome: "Civil", img: BASE + "advocacia/direito-civil.webp" },
        { nome: "Trabalhista", img: BASE + "advocacia/direito-trabalhista.webp" },
        { nome: "Família", img: BASE + "advocacia/direito-de-familia.webp" },
        { nome: "Consultoria", img: BASE + "advocacia/consultoria-juridica.webp" }
      ],
      beneficios: [
        { titulo: "Sigilo garantido", texto: "Seu caso é tratado com sigilo total." },
        { titulo: "Explicação clara", texto: "Você entende cada passo, sem termo difícil." },
        { titulo: "Retorno em cada etapa", texto: "A gente avisa cada novidade do processo." },
        { titulo: "Atendimento de perto", texto: "Cada caso é acompanhado de perto, do começo ao fim." }
      ],
      faq: [
        { pergunta: "A primeira consulta é paga?", resposta: "Chame no WhatsApp, conte o caso e combine a consulta sem compromisso." },
        { pergunta: "Meu caso é sigiloso?", resposta: "Sim, tudo o que você conta é tratado com sigilo total." },
        { pergunta: "Quanto tempo leva um processo?", resposta: "Depende do caso — na consulta a gente explica os prazos e as etapas." },
        { pergunta: "Vocês atendem empresa também?", resposta: "Sim, atendemos pessoa e empresa — chame no WhatsApp e conte o caso." }
      ],
      avaliacoes: [
        { nome: "Helena M.", tempo: "há 2 semanas", texto: "Resolveram meu caso trabalhista, me explicaram tudo com calma." },
        { nome: "Diego N.", tempo: "há 1 mês", texto: "Divórcio resolvido com sigilo e sem briga, atendimento humano." },
        { nome: "Tatiana O.", tempo: "há 3 dias", texto: "A consultoria me salvou de assinar um contrato ruim." }
      ]
    },
    "contabilidade": {
      tipo: "servicos",
      heroTitulo: "Sua empresa em dia, sem dor de cabeça.",
      heroSub: "Abertura de empresa, imposto de renda, folha de pagamento e consultoria com contador que explica tudo — peça o orçamento.",
      produtosTitulo: "Nossos serviços, com documento certo.",
      produtosSub: "Serviço contábil com documento certo — nada de improviso nem papel incompleto.",
      passosTitulo: "Do primeiro contato à empresa em dia em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua empresa precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Fique em dia", texto: "Receba o plano e deixe a papelada com a gente." }
      ],
      sobreTitulo: "Um escritório contábil de confiança.",
      sobreTexto: "A {nome} abre empresa, declara imposto de renda, cuida da folha de pagamento e orienta o empresário com contador que explica tudo em português claro. Aqui o documento sai certo, no prazo, e você acompanha tudo de perto.",
      revelacao: ["Não é só papel.", "É a empresa aberta, o imposto em dia e o empresário dormindo tranquilo — o ano todo."],
      selos: ["Documento em dia", "Prazo combinado", "Explicação em português claro"],
      heroImg: BASE + "contabilidade/hero.webp",
      produtos: [
        { nome: "Abertura de empresa", desc: "CNPJ, alvará e registro abertos do jeito certo, sem você correr atrás de papel.", img: BASE + "contabilidade/abertura-de-empresa.webp" },
        { nome: "Imposto de renda", desc: "Declaração de pessoa física e jurídica, sem erro e dentro do prazo.", img: BASE + "contabilidade/imposto-de-renda.webp" },
        { nome: "Folha de pagamento", desc: "Salário, férias, décimo e encargos calculados certo, todo mês.", img: BASE + "contabilidade/folha-de-pagamento.webp" },
        { nome: "Consultoria contábil", desc: "Orientação para decidir com segurança: regime, custo e crescimento.", img: BASE + "contabilidade/consultoria-contabil.webp" }
      ],
      categorias: [
        { nome: "Abertura", img: BASE + "contabilidade/abertura-de-empresa.webp" },
        { nome: "Imposto de renda", img: BASE + "contabilidade/imposto-de-renda.webp" },
        { nome: "Folha", img: BASE + "contabilidade/folha-de-pagamento.webp" },
        { nome: "Consultoria", img: BASE + "contabilidade/consultoria-contabil.webp" }
      ],
      beneficios: [
        { titulo: "Documento em dia", texto: "Imposto, folha e registro sempre em dia, sem multa." },
        { titulo: "Explicação em português claro", texto: "Nada de termo difícil: tudo explicado do jeito que você entende." },
        { titulo: "Prazo combinado", texto: "Prazo combinado antes de começar, sem surpresa." },
        { titulo: "Acompanhamento contínuo", texto: "A gente acompanha a empresa o ano todo, não só na hora do imposto." }
      ],
      faq: [
        { pergunta: "Quanto tempo leva para abrir uma empresa?", resposta: "Depende do tipo de empresa — o prazo é combinado no orçamento." },
        { pergunta: "Vocês declaram imposto de renda de pessoa física?", resposta: "Sim, declaração de pessoa física e jurídica, dentro do prazo." },
        { pergunta: "Como funciona a folha de pagamento?", resposta: "A gente calcula salário, férias, décimo e encargos todo mês." },
        { pergunta: "A consultoria é só para empresa grande?", resposta: "Não, a consultoria é para empresa de qualquer tamanho, do MEI em diante." }
      ],
      avaliacoes: [
        { nome: "Valéria C.", tempo: "há 2 semanas", texto: "Abriram minha empresa sem eu correr atrás de nada, tudo documentado." },
        { nome: "Henrique D.", tempo: "há 1 mês", texto: "Imposto de renda declarado sem erro, dentro do prazo." },
        { nome: "Adriana F.", tempo: "há 3 dias", texto: "A folha da minha equipe está sempre certa, explicam tudo com calma." }
      ]
    },
    "imobiliaria": {
      tipo: "servicos",
      heroTitulo: "Seu lugar no mundo, com quem entende.",
      heroSub: "Casa à venda, apartamento, terreno e aluguel com visita agendada e atendimento de perto.",
      produtosTitulo: "Nossos serviços, para você morar bem.",
      produtosSub: "Imóvel com visita marcada — nada de anúncio confuso nem visita perdida.",
      passosTitulo: "Do primeiro contato à chave em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os imóveis e escolha o que combina com você." },
        { titulo: "02 · Agende a visita", texto: "Chame no WhatsApp e agende a visita no melhor horário." },
        { titulo: "03 · Pegue a chave", texto: "Feche com a gente e receba a chave do seu novo lar." }
      ],
      sobreTitulo: "Uma imobiliária de bairro, do jeito antigo.",
      sobreTexto: "A {nome} conhece cada rua, cada casa e cada cliente pelo nome. Aqui você visita o imóvel com calma, tira todas as dúvidas e fecha com segurança.",
      revelacao: ["Não é só imóvel.", "É a porta abrindo, a chave girando e a vida nova começando — no seu lugar."],
      selos: ["Visita agendada", "Atendimento de perto", "Documentação certa"],
      heroImg: BASE + "imobiliaria/hero.webp",
      produtos: [
        { nome: "Casa à venda", desc: "Casa com quintal, garagem e espaço para a família crescer.", img: BASE + "imobiliaria/casas-a-venda.webp" },
        { nome: "Apartamento", desc: "Apartamento com condomínio, lazer e vaga de garagem.", img: BASE + "imobiliaria/apartamentos.webp" },
        { nome: "Terreno", desc: "Terreno plano, com medida certa e documento em dia para construir.", img: BASE + "imobiliaria/terrenos.webp" },
        { nome: "Aluguel", desc: "Aluguel com contrato claro e visita agendada, sem burocracia.", img: BASE + "imobiliaria/aluguel.webp" }
      ],
      categorias: [
        { nome: "Casas", img: BASE + "imobiliaria/casas-a-venda.webp" },
        { nome: "Apartamentos", img: BASE + "imobiliaria/apartamentos.webp" },
        { nome: "Terrenos", img: BASE + "imobiliaria/terrenos.webp" },
        { nome: "Aluguel", img: BASE + "imobiliaria/aluguel.webp" }
      ],
      beneficios: [
        { titulo: "Visita agendada", texto: "Visita marcada no seu horário, com quem conhece o imóvel." },
        { titulo: "Atendimento de perto", texto: "A gente acompanha do primeiro contato à entrega da chave." },
        { titulo: "Documentação certa", texto: "Imóvel com documento conferido, sem surpresa depois." },
        { titulo: "Conhece o bairro", texto: "A gente conhece cada rua e ajuda a escolher o melhor lugar." }
      ],
      faq: [
        { pergunta: "Como agendo uma visita?", resposta: "Chame no WhatsApp, diga o imóvel e agende a visita no melhor horário." },
        { pergunta: "A documentação do imóvel está em dia?", resposta: "Sim, a documentação é conferida antes de o imóvel entrar na lista." },
        { pergunta: "Vocês ajudam com o financiamento?", resposta: "Sim, a gente orienta sobre financiamento e documentação." },
        { pergunta: "Para alugar, o que eu preciso?", resposta: "Chame no WhatsApp que a gente explica os documentos e as condições." }
      ],
      avaliacoes: [
        { nome: "Aline J.", tempo: "há 1 semana", texto: "Comprei minha casa aqui, visita marcada e tudo documentado." },
        { nome: "Roberto K.", tempo: "há 3 semanas", texto: "Aluguei o apartamento sem burocracia, atendimento nota dez." },
        { nome: "Camila L.", tempo: "há 2 dias", texto: "Acharam o terreno certo para construir, documento em dia." }
      ]
    },
    "construcao": {
      tipo: "servicos",
      heroTitulo: "Obra certa, do começo ao fim.",
      heroSub: "Reforma, alvenaria, pintura e telhado com equipe própria e prazo combinado.",
      produtosTitulo: "Nossos serviços, com obra garantida.",
      produtosSub: "Serviço de construção com material certo — nada de improviso nem obra pela metade.",
      passosTitulo: "Do primeiro contato à obra pronta em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua obra precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e agende a visita para o orçamento sem compromisso." },
        { titulo: "03 · Acompanhe", texto: "Acompanhe a obra com a gente, do começo à entrega." }
      ],
      sobreTitulo: "Construção séria, do alicerce ao acabamento.",
      sobreTexto: "A {nome} faz reforma, alvenaria, pintura e telhado com equipe própria, material de qualidade e prazo combinado antes de começar.",
      revelacao: ["Não é só obra.", "É a parede no prumo, o telhado sem goteira e a casa pronta — sem susto."],
      selos: ["Equipe própria", "Prazo combinado", "Material de qualidade"],
      heroImg: BASE + "construcao/hero.webp",
      produtos: [
        { nome: "Reforma", desc: "Reforma de casa e apartamento, do cômodo ao imóvel inteiro.", img: BASE + "construcao/reformas.webp" },
        { nome: "Alvenaria", desc: "Parede levantada no prumo, com tijolo e massa de qualidade.", img: BASE + "construcao/alvenaria.webp" },
        { nome: "Pintura", desc: "Pintura de parede interna e externa, com tinta boa e acabamento liso.", img: BASE + "construcao/pintura.webp" },
        { nome: "Telhado", desc: "Telhado novo ou reparo, sem goteira e com estrutura conferida.", img: BASE + "construcao/telhados.webp" }
      ],
      categorias: [
        { nome: "Reformas", img: BASE + "construcao/reformas.webp" },
        { nome: "Alvenaria", img: BASE + "construcao/alvenaria.webp" },
        { nome: "Pintura", img: BASE + "construcao/pintura.webp" },
        { nome: "Telhados", img: BASE + "construcao/telhados.webp" }
      ],
      beneficios: [
        { titulo: "Equipe própria", texto: "Obra feita pela nossa equipe, sem terceirizar." },
        { titulo: "Prazo combinado", texto: "Prazo combinado antes de começar, sem surpresa." },
        { titulo: "Material de qualidade", texto: "Material de qualidade, com nota e garantia." },
        { titulo: "Obra limpa", texto: "A obra é entregue limpa, pronta para morar." }
      ],
      faq: [
        { pergunta: "Como funciona o orçamento?", resposta: "Chame no WhatsApp e agende a visita — o orçamento é feito no local, sem compromisso." },
        { pergunta: "Vocês fazem reforma pequena?", resposta: "Sim, de um cômodo ao imóvel inteiro — conte o que precisa que a gente avalia." },
        { pergunta: "O material está incluído?", resposta: "Material e mão de obra são combinados no orçamento, tudo por escrito." },
        { pergunta: "A obra tem garantia?", resposta: "Sim, o serviço é garantido por escrito." }
      ],
      avaliacoes: [
        { nome: "Marcos G.", tempo: "há 2 semanas", texto: "Reforma do banheiro no prazo, sem sujeira e sem surpresa." },
        { nome: "Sônia H.", tempo: "há 1 mês", texto: "Pintaram a casa inteira, acabamento liso e tinta boa." },
        { nome: "Paulo I.", tempo: "há 4 dias", texto: "Telhado novo, acabou a goteira e a obra foi limpa." }
      ]
    },
    "marcenaria": {
      tipo: "servicos",
      heroTitulo: "Móvel sob medida, feito à mão.",
      heroSub: "Móveis planejados, cozinha, armário e painel com madeira de verdade e acabamento caprichado.",
      produtosTitulo: "Nossos serviços, sob medida.",
      produtosSub: "Marcenaria com medida certa — nada de móvel torto nem acabamento pela metade.",
      passosTitulo: "Do primeiro contato ao móvel pronto em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua casa precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp, mande as medidas e peça o orçamento sem compromisso." },
        { titulo: "03 · Receba", texto: "A gente fabrica, instala e deixa tudo no lugar." }
      ],
      sobreTitulo: "Uma marcenaria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} faz móvel sob medida com madeira de verdade e acabamento caprichado. Aqui cada peça é medida na sua casa, fabricada à mão e instalada por quem fez.",
      revelacao: ["Não é só madeira.", "É o armário que cabe certinho, a cozinha que funciona e a casa com a sua cara — todos os dias."],
      selos: ["Sob medida", "Madeira de verdade", "Instalação incluída"],
      heroImg: BASE + "marcenaria/hero.webp",
      produtos: [
        { nome: "Móveis planejados", desc: "Móvel feito sob medida para o seu espaço, do projeto à instalação.", img: BASE + "marcenaria/moveis-planejados.webp" },
        { nome: "Cozinha planejada", desc: "Cozinha planejada com armário, gaveta e bancada no lugar certo.", img: BASE + "marcenaria/cozinhas.webp" },
        { nome: "Armário", desc: "Armário sob medida para o quarto, com porta, gaveta e cabideiro.", img: BASE + "marcenaria/armarios.webp" },
        { nome: "Painel", desc: "Painel de madeira para a sala, com acabamento liso e ripado.", img: BASE + "marcenaria/paineis.webp" }
      ],
      categorias: [
        { nome: "Planejados", img: BASE + "marcenaria/moveis-planejados.webp" },
        { nome: "Cozinhas", img: BASE + "marcenaria/cozinhas.webp" },
        { nome: "Armários", img: BASE + "marcenaria/armarios.webp" },
        { nome: "Painéis", img: BASE + "marcenaria/paineis.webp" }
      ],
      beneficios: [
        { titulo: "Sob medida", texto: "Móvel feito para o seu espaço, no centímetro." },
        { titulo: "Madeira de verdade", texto: "Madeira de verdade, com acabamento caprichado." },
        { titulo: "Projeto antes", texto: "Você vê o projeto antes de a gente fabricar." },
        { titulo: "Instalação incluída", texto: "A gente fabrica, leva e instala tudo no lugar." }
      ],
      faq: [
        { pergunta: "Como funciona o orçamento?", resposta: "Chame no WhatsApp, mande as medidas e fotos do espaço e receba o orçamento sem compromisso." },
        { pergunta: "Vocês fazem o projeto antes?", resposta: "Sim, você aprova o projeto antes de a gente fabricar o móvel." },
        { pergunta: "Quanto tempo leva para ficar pronto?", resposta: "Depende do tamanho do móvel — o prazo é combinado no orçamento." },
        { pergunta: "A instalação está incluída?", resposta: "Sim, a instalação está incluída no serviço." }
      ],
      avaliacoes: [
        { nome: "Fernanda C.", tempo: "há 2 semanas", texto: "Cozinha planejada perfeita, cada gaveta no lugar certo." },
        { nome: "Ricardo D.", tempo: "há 1 mês", texto: "Armário sob medida, madeira boa e acabamento impecável." },
        { nome: "Luciana E.", tempo: "há 5 dias", texto: "O painel da sala ficou lindo, projeto aprovado antes de fazer." }
      ]
    },
    "hamburgueria": {
      tipo: "produtos",
      heroTitulo: "Hambúrguer artesanal, feito na brasa.",
      heroSub: "Blend suculento, pão brioche tostado e queijo derretido — o hambúrguer que você sente o cheiro da rua.",
      produtosTitulo: "Os queridinhos da casa.",
      produtosSub: "Hambúrguer, batata e milk-shake com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao lanche em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os lanches com foto e escolha o seu." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Pegue no balcão ou receba em casa, quentinho." }
      ],
      sobreTitulo: "Uma hamburgueria de bairro, do jeito certo.",
      sobreTexto: "A {nome} mói a carne todo dia, tosta o pão na chapa e monta cada hambúrguer na hora. Aqui o blend é artesanal, a batata é rústica e o milk-shake é batido com sorvete de verdade.",
      revelacao: ["Não é só hambúrguer.", "É o pão tostado, o queijo derretendo e a batata crocante — sempre na hora."],
      selos: ["Blend artesanal", "Pão brioche", "Feito na hora"],
      heroImg: BASE + "hamburgueria/hero.webp",
      produtos: [
        { nome: "Hambúrguer artesanal", desc: "Blend suculento, queijo derretido e pão brioche tostado na chapa.", img: BASE + "hamburgueria/hamburguer-artesanal.webp" },
        { nome: "Batata rústica", desc: "Crocante por fora, macia por dentro, com alecrim e sal grosso.", img: BASE + "hamburgueria/batata-rustica.webp" },
        { nome: "Milk-shake", desc: "Cremoso, batido na hora com sorvete, calda e chantilly.", img: BASE + "hamburgueria/milk-shake.webp" },
        { nome: "Anéis de cebola", desc: "Dourados e crocantes, empanados na hora.", img: BASE + "hamburgueria/aneis-de-cebola.webp" }
      ],
      categorias: [
        { nome: "Hambúrgueres", img: BASE + "hamburgueria/hamburguer-artesanal.webp" },
        { nome: "Batatas", img: BASE + "hamburgueria/batata-rustica.webp" },
        { nome: "Milk-shakes", img: BASE + "hamburgueria/milk-shake.webp" },
        { nome: "Porções", img: BASE + "hamburgueria/aneis-de-cebola.webp" }
      ],
      beneficios: [
        { titulo: "Blend artesanal", texto: "Carne moída todo dia, no ponto que você pedir." },
        { titulo: "Pão brioche tostado", texto: "Pão macio por dentro e tostado na chapa." },
        { titulo: "Feito na hora", texto: "Cada hambúrguer é montado na hora do pedido." },
        { titulo: "Para toda a família", texto: "Lanche para todo mundo, do pequeno ao grande." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, peça pelo WhatsApp e receba quentinho." },
        { pergunta: "Tem opção para criança?", resposta: "Sim, tem hambúrguer menor e milk-shake para os pequenos." },
        { pergunta: "O hambúrguer é feito na hora?", resposta: "Sim, o blend vai para a chapa só depois do pedido." },
        { pergunta: "Vocês abrem até que horas?", resposta: "Os horários estão no site e no WhatsApp da hamburgueria." }
      ],
      avaliacoes: [
        { nome: "Thiago E.", tempo: "há 3 dias", texto: "O hambúrguer artesanal é suculento de verdade, pão tostado no ponto." },
        { nome: "Vanessa D.", tempo: "há 2 semanas", texto: "Batata rústica crocante e milk-shake cremoso, meus filhos adoram." },
        { nome: "Igor B.", tempo: "há 1 mês", texto: "Anéis de cebola dourados e atendimento rápido, recomendo." }
      ]
    },
    "acai": {
      tipo: "produtos",
      heroTitulo: "Açaí cremoso, do jeito que você gosta.",
      heroSub: "Açaí batido na hora com granola crocante, banana e leite ninho — refresco de verdade para o calor.",
      produtosTitulo: "Os açaís mais pedidos da casa.",
      produtosSub: "Açaí com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido ao açaí em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os açaís com foto e escolha o tamanho e os complementos." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Pegue no balcão ou receba em casa, geladinho." }
      ],
      sobreTitulo: "Um açaí de bairro, feito na hora.",
      sobreTexto: "A {nome} bate o açaí todo dia, com fruta fresca e granola crocante. Aqui o copo vem cheio, a banana é madura e o leite ninho vai por cima, do jeito que você pedir.",
      revelacao: ["Não é só açaí.", "É a colherada gelada, a granola crocante e o calor indo embora."],
      selos: ["Batido na hora", "Fruta fresca", "Copo cheio"],
      heroImg: BASE + "acai/hero.webp",
      produtos: [
        { nome: "Açaí 500ml", desc: "Copo de 500ml, cremoso e bem servido, com os complementos que você escolher.", img: BASE + "acai/acai-500ml.webp" },
        { nome: "Açaí com granola", desc: "Açaí cremoso com granola crocante por cima.", img: BASE + "acai/acai-com-granola.webp" },
        { nome: "Açaí com banana", desc: "Açaí com banana madura fatiada na hora.", img: BASE + "acai/acai-com-banana.webp" },
        { nome: "Milk-shake de açaí", desc: "Açaí batido com leite e sorvete, cremoso e gelado.", img: BASE + "acai/milk-shake-de-acai.webp" }
      ],
      categorias: [
        { nome: "Açaí 500ml", img: BASE + "acai/acai-500ml.webp" },
        { nome: "Com granola", img: BASE + "acai/acai-com-granola.webp" },
        { nome: "Com banana", img: BASE + "acai/acai-com-banana.webp" },
        { nome: "Milk-shakes", img: BASE + "acai/milk-shake-de-acai.webp" }
      ],
      beneficios: [
        { titulo: "Batido na hora", texto: "Açaí batido todo dia, na hora do pedido." },
        { titulo: "Fruta fresca", texto: "Banana e fruta fresca, fatiada na hora." },
        { titulo: "Copo cheio", texto: "Aqui o copo vem cheio, sem miséria." },
        { titulo: "Do seu jeito", texto: "Escolha os complementos: granola, banana, leite ninho e mais." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, peça pelo WhatsApp e receba geladinho." },
        { pergunta: "Posso escolher os complementos?", resposta: "Sim, monte o seu açaí com granola, banana, leite ninho e outros complementos." },
        { pergunta: "Tem açaí de 500ml?", resposta: "Sim, o copo de 500ml é o mais pedido da casa." },
        { pergunta: "Vocês fazem milk-shake de açaí?", resposta: "Sim, milk-shake de açaí cremoso, batido na hora." }
      ],
      avaliacoes: [
        { nome: "Bianca F.", tempo: "há 4 dias", texto: "Açaí cremoso e o copo vem cheio, com granola crocante." },
        { nome: "Enzo G.", tempo: "há 2 semanas", texto: "Milk-shake de açaí delicioso, peço toda semana." },
        { nome: "Lúcia A.", tempo: "há 1 mês", texto: "Açaí com banana fresquinha, bem servido e preço justo." }
      ]
    },
    "churrascaria": {
      tipo: "produtos",
      heroTitulo: "Churrasco de verdade, no ponto certo.",
      heroSub: "Picanha, costela e linguiça na brasa, com buffet farto — o churrasco de domingo, todo dia.",
      produtosTitulo: "Os cortes mais pedidos da casa.",
      produtosSub: "Carne com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os cortes com foto e escolha o que quer." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e reserve a mesa ou faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Coma no salão ou receba em casa, quentinho." }
      ],
      sobreTitulo: "Uma churrascaria de carne boa e brasa acesa.",
      sobreTexto: "A {nome} acende a brasa todo dia e serve picanha no ponto, costela que desmancha e linguiça artesanal. Aqui o corte é certo, o buffet é farto e o churrasco é de verdade.",
      revelacao: ["Não é só churrasco.", "É a brasa acesa, a picanha no ponto e a família reunida na mesa."],
      selos: ["Na brasa", "Corte certo", "Buffet farto"],
      heroImg: BASE + "churrascaria/hero.webp",
      produtos: [
        { nome: "Picanha", desc: "Macio e suculento, o corte do churrasco, no ponto que você pedir.", img: BASE + "churrascaria/picanha.webp" },
        { nome: "Costela", desc: "Assada devagar na brasa, desmanchando no garfo.", img: BASE + "churrascaria/costela.webp" },
        { nome: "Linguiça", desc: "Linguiça artesanal, dourada na brasa.", img: BASE + "churrascaria/linguica.webp" },
        { nome: "Buffet", desc: "Buffet farto com salada, arroz, feijão e farofa para acompanhar.", img: BASE + "churrascaria/buffet.webp" }
      ],
      categorias: [
        { nome: "Picanha", img: BASE + "churrascaria/picanha.webp" },
        { nome: "Costela", img: BASE + "churrascaria/costela.webp" },
        { nome: "Linguiça", img: BASE + "churrascaria/linguica.webp" },
        { nome: "Buffet", img: BASE + "churrascaria/buffet.webp" }
      ],
      beneficios: [
        { titulo: "Na brasa", texto: "Carne assada na brasa, com sabor de churrasco de verdade." },
        { titulo: "Corte certo", texto: "Picanha e costela cortadas no ponto que você pedir." },
        { titulo: "Buffet farto", texto: "Salada, arroz, feijão e farofa para acompanhar." },
        { titulo: "Para a família toda", texto: "Mesa grande, churrasco para todo mundo." }
      ],
      faq: [
        { pergunta: "Vocês servem rodízio?", resposta: "Chame no WhatsApp que a gente confirma o formato do dia." },
        { pergunta: "Tem opção para levar?", resposta: "Sim, peça pelo WhatsApp e retire ou receba em casa." },
        { pergunta: "A picanha é no ponto que eu pedir?", resposta: "Sim, é só avisar o ponto na hora do pedido." },
        { pergunta: "Precisa reservar mesa?", resposta: "Para o fim de semana, é bom reservar pelo WhatsApp." }
      ],
      avaliacoes: [
        { nome: "Mauro P.", tempo: "há 3 dias", texto: "Picanha no ponto, costela desmanchando, churrasco de verdade." },
        { nome: "Helena R.", tempo: "há 2 semanas", texto: "Buffet farto e a linguiça artesanal é ótima." },
        { nome: "Caio S.", tempo: "há 1 mês", texto: "Levo a família todo domingo, carne boa e preço justo." }
      ]
    },
    "comida japonesa": {
      tipo: "produtos",
      heroTitulo: "Comida japonesa fresca, feita na hora.",
      heroSub: "Sushi, sashimi, temaki e hot roll com peixe fresco e arroz no ponto — do balcão para a sua mesa.",
      produtosTitulo: "Os pratos mais pedidos da casa.",
      produtosSub: "Prato com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os pratos com foto e escolha o seu combinado." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e faça o pedido." },
        { titulo: "03 · Saboreie", texto: "Coma no salão ou receba em casa, fresquinho." }
      ],
      sobreTitulo: "Um japonês de peixe fresco e faca afiada.",
      sobreTexto: "A {nome} recebe peixe fresco todo dia e enrola cada peça na hora. Aqui o arroz é temperado no ponto, o salmão é fresco e o hot roll sai crocante da fritura.",
      revelacao: ["Não é só sushi.", "É o peixe fresco, o arroz no ponto e o hashi na mão — peça por peça."],
      selos: ["Peixe fresco", "Feito na hora", "Arroz no ponto"],
      heroImg: BASE + "comida-japonesa/hero.webp",
      produtos: [
        { nome: "Sushi", desc: "Peças enroladas na hora, com salmão fresco e arroz temperado.", img: BASE + "comida-japonesa/sushi.webp" },
        { nome: "Sashimi", desc: "Fatias generosas de salmão fresco, cortadas na hora.", img: BASE + "comida-japonesa/sashimi.webp" },
        { nome: "Temaki", desc: "Cone crocante de alga com salmão, arroz e cream cheese.", img: BASE + "comida-japonesa/temaki.webp" },
        { nome: "Hot roll", desc: "Enrolado empanado e frito, crocante por fora e macio por dentro.", img: BASE + "comida-japonesa/hot-roll.webp" }
      ],
      categorias: [
        { nome: "Sushi", img: BASE + "comida-japonesa/sushi.webp" },
        { nome: "Sashimi", img: BASE + "comida-japonesa/sashimi.webp" },
        { nome: "Temaki", img: BASE + "comida-japonesa/temaki.webp" },
        { nome: "Hot roll", img: BASE + "comida-japonesa/hot-roll.webp" }
      ],
      beneficios: [
        { titulo: "Peixe fresco", texto: "Peixe fresco recebido todo dia." },
        { titulo: "Feito na hora", texto: "Cada peça é enrolada na hora do pedido." },
        { titulo: "Arroz no ponto", texto: "Arroz temperado no ponto, nem mole nem duro." },
        { titulo: "Combinado para dois", texto: "Tem combinado para um e para dividir a dois." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, peça pelo WhatsApp e receba fresquinho." },
        { pergunta: "Tem combinado para duas pessoas?", resposta: "Sim, tem combinado para um e para dividir a dois." },
        { pergunta: "O peixe é fresco?", resposta: "Sim, o peixe é recebido fresco todos os dias." },
        { pergunta: "Vocês fazem temaki?", resposta: "Sim, temaki de salmão enrolado na hora." }
      ],
      avaliacoes: [
        { nome: "Aline H.", tempo: "há 2 dias", texto: "Sushi fresquinho, o salmão estava perfeito." },
        { nome: "Ricardo X.", tempo: "há 1 semana", texto: "Hot roll crocante e o temaki bem servido." },
        { nome: "Sônia I.", tempo: "há 1 mês", texto: "Sashimi com fatias generosas, peço sempre o combinado." }
      ]
    },
    "adega": {
      tipo: "produtos",
      heroTitulo: "Vinho, cerveja e whisky para brindar.",
      heroSub: "Rótulos escolhidos a dedo, cerveja artesanal gelada e whisky para o fim do dia — a adega do bairro.",
      produtosTitulo: "Os rótulos mais pedidos da casa.",
      produtosSub: "Garrafa com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha ao brinde em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os rótulos com foto e escolha o seu." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o rótulo e a entrega." },
        { titulo: "03 · Brinde", texto: "Pegue na loja ou receba em casa, gelado." }
      ],
      sobreTitulo: "Uma adega de bairro, com rótulo certo para cada momento.",
      sobreTexto: "A {nome} escolhe cada rótulo a dedo: vinho tinto para o jantar, cerveja artesanal gelada para o churrasco, whisky para o fim do dia e espumante para celebrar.",
      revelacao: ["Não é só bebida.", "É a taça cheia, o brinde na mesa e a noite começando bem."],
      selos: ["Rótulo escolhido a dedo", "Gelado na hora", "Para cada momento"],
      heroImg: BASE + "adega/hero.webp",
      produtos: [
        { nome: "Vinho tinto", desc: "Tinto encorpado, para o jantar e para o churrasco.", img: BASE + "adega/vinho-tinto.webp" },
        { nome: "Cerveja artesanal", desc: "Artesanal gelada, com sabor marcante e espuma cremosa.", img: BASE + "adega/cerveja-artesanal.webp" },
        { nome: "Whisky", desc: "Whisky para o fim do dia, puro ou com gelo.", img: BASE + "adega/whisky.webp" },
        { nome: "Espumante", desc: "Espumante gelado para celebrar e brindar.", img: BASE + "adega/espumante.webp" }
      ],
      categorias: [
        { nome: "Vinhos", img: BASE + "adega/vinho-tinto.webp" },
        { nome: "Cervejas", img: BASE + "adega/cerveja-artesanal.webp" },
        { nome: "Whisky", img: BASE + "adega/whisky.webp" },
        { nome: "Espumantes", img: BASE + "adega/espumante.webp" }
      ],
      beneficios: [
        { titulo: "Rótulo escolhido a dedo", texto: "Cada garrafa escolhida por quem entende." },
        { titulo: "Gelado na hora", texto: "Cerveja e espumante gelados, prontos para levar." },
        { titulo: "Para cada momento", texto: "Vinho para o jantar, whisky para o fim do dia, espumante para celebrar." },
        { titulo: "Preço justo", texto: "Rótulo bom com preço de bairro." }
      ],
      faq: [
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Tem cerveja gelada?", resposta: "Sim, cerveja artesanal gelada, pronta para levar." },
        { pergunta: "Vocês indicam vinho para o jantar?", resposta: "Sim, chame no WhatsApp e conte o prato que a gente indica o rótulo." },
        { pergunta: "Tem espumante para festa?", resposta: "Sim, espumante gelado para celebrar e brindar." }
      ],
      avaliacoes: [
        { nome: "Daniela M.", tempo: "há 2 dias", texto: "Vinho tinto ótimo para o jantar, me indicaram o rótulo certo." },
        { nome: "Otávio N.", tempo: "há 1 semana", texto: "Cerveja artesanal gelada, a melhor da região." },
        { nome: "Priscila C.", tempo: "há 3 semanas", texto: "Espumante para o aniversário, chegou gelado e no horário." }
      ]
    },
    "emporio": {
      tipo: "produtos",
      heroTitulo: "Queijo, vinho e azeite de verdade.",
      heroSub: "Queijo curado, vinho escolhido a dedo, azeite extra virgem e embutido artesanal — o empório do bairro.",
      produtosTitulo: "Os produtos mais pedidos da casa.",
      produtosSub: "Produto com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Da escolha à mesa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e monte a sua tábua." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e confirme o pedido." },
        { titulo: "03 · Saboreie", texto: "Pegue na loja ou receba em casa." }
      ],
      sobreTitulo: "Um empório de bairro, com produto escolhido a dedo.",
      sobreTexto: "A {nome} escolhe cada queijo, cada vinho e cada azeite pessoalmente. Aqui o queijo é curado, o embutido é artesanal e a tábua fica pronta para o fim de semana.",
      revelacao: ["Não é só empório.", "É a tábua posta, o vinho aberto e a conversa boa na mesa."],
      selos: ["Escolhido a dedo", "Artesanal", "Tábua pronta"],
      heroImg: BASE + "emporio/hero.webp",
      produtos: [
        { nome: "Queijos", desc: "Queijo curado e cremoso, cortado na hora, para a tábua.", img: BASE + "emporio/queijos.webp" },
        { nome: "Vinhos", desc: "Vinho escolhido a dedo, para a tábua e para o jantar.", img: BASE + "emporio/vinhos.webp" },
        { nome: "Azeites", desc: "Azeite extra virgem, para o pão e para a salada.", img: BASE + "emporio/azeites.webp" },
        { nome: "Embutidos", desc: "Embutido artesanal, fatiado na hora, para a tábua.", img: BASE + "emporio/embutidos.webp" }
      ],
      categorias: [
        { nome: "Queijos", img: BASE + "emporio/queijos.webp" },
        { nome: "Vinhos", img: BASE + "emporio/vinhos.webp" },
        { nome: "Azeites", img: BASE + "emporio/azeites.webp" },
        { nome: "Embutidos", img: BASE + "emporio/embutidos.webp" }
      ],
      beneficios: [
        { titulo: "Escolhido a dedo", texto: "Cada queijo, vinho e azeite escolhido pessoalmente." },
        { titulo: "Artesanal", texto: "Embutido artesanal e queijo curado de verdade." },
        { titulo: "Tábua pronta", texto: "A gente monta a tábua para o seu fim de semana." },
        { titulo: "Para o jantar", texto: "Vinho e azeite certos para o jantar." }
      ],
      faq: [
        { pergunta: "Vocês montam tábua de frios?", resposta: "Sim, chame no WhatsApp e a gente monta a tábua para o seu fim de semana." },
        { pergunta: "Tem queijo cortado na hora?", resposta: "Sim, o queijo é cortado na hora, no peso que você pedir." },
        { pergunta: "Vocês entregam em casa?", resposta: "Sim, combine a entrega pelo WhatsApp." },
        { pergunta: "Tem vinho para o jantar?", resposta: "Sim, chame no WhatsApp que a gente indica o rótulo." }
      ],
      avaliacoes: [
        { nome: "Cláudia Y.", tempo: "há 4 dias", texto: "Queijo curado ótimo, cortado na hora para a tábua." },
        { nome: "Eduardo U.", tempo: "há 1 semana", texto: "Azeite extra virgem de verdade e o vinho indicado foi certeiro." },
        { nome: "Antônio Z.", tempo: "há 3 semanas", texto: "Embutido artesanal e tábua pronta, recomendo." }
      ]
    },
    "joalheria": {
      tipo: "produtos",
      heroTitulo: "Joia de verdade, para marcar para sempre.",
      heroSub: "Anel, colar, brinco e relógio em ouro, com garantia e aquele atendimento de joalheria de confiança.",
      produtosTitulo: "As peças mais procuradas da joalheria.",
      produtosSub: "Joia com foto de verdade — nada de peça genérica nem foto de catálogo antigo.",
      passosTitulo: "Do primeiro contato à joia na mão em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja as peças com foto e escolha a que combina com o momento." },
        { titulo: "02 · Chame no WhatsApp", texto: "Confirme o modelo, o tamanho e o valor com a joalheria." },
        { titulo: "03 · Retire ou receba", texto: "Retire na loja ou receba em casa, com garantia e embalagem para presente." }
      ],
      sobreTitulo: "Uma joalheria de confiança, do jeito antigo.",
      sobreTexto: "A {nome} trabalha com joia em ouro, prata e pedra de verdade, com garantia e nota. Aqui você prova a peça, tira a dúvida com quem entende e leva para casa com segurança.",
      revelacao: ["Não é só joia.", "É o pedido de casamento, o presente de aniversário e a lembrança que passa de geração em geração."],
      selos: ["Ouro de verdade", "Garantia em tudo", "Atendimento de confiança"],
      heroImg: BASE + "joalheria/hero.webp",
      produtos: [
        { nome: "Anel", desc: "Anel em ouro com pedra, para noivado, casamento ou presente.", img: BASE + "joalheria/aneis.webp" },
        { nome: "Colar", desc: "Colar com pérolas e corrente trabalhada, para usar todo dia ou numa ocasião especial.", img: BASE + "joalheria/colares.webp" },
        { nome: "Brinco", desc: "Brinco em ouro com trabalho em filigrana, leve e com brilho de verdade.", img: BASE + "joalheria/brincos.webp" },
        { nome: "Relógio", desc: "Relógio de pulso clássico, com mostrador limpo e pulseira de couro.", img: BASE + "joalheria/relogios.webp" }
      ],
      categorias: [
        { nome: "Anéis", img: BASE + "joalheria/aneis.webp" },
        { nome: "Colares", img: BASE + "joalheria/colares.webp" },
        { nome: "Brincos", img: BASE + "joalheria/brincos.webp" },
        { nome: "Relógios", img: BASE + "joalheria/relogios.webp" }
      ],
      beneficios: [
        { titulo: "Joia de verdade", texto: "Ouro, prata e pedra de verdade, com garantia e nota." },
        { titulo: "Prova antes de levar", texto: "Prove a peça na loja e veja o brilho de perto antes de decidir." },
        { titulo: "Gravação e ajuste", texto: "Ajuste de tamanho e gravação para deixar a joia com a sua cara." },
        { titulo: "Embalagem para presente", texto: "Toda joia sai em embalagem bonita, pronta para presentear." }
      ],
      faq: [
        { pergunta: "As joias têm garantia?", resposta: "Sim, todas as peças saem com garantia e nota, e a loja faz ajuste e revisão." },
        { pergunta: "Fazem gravação no anel?", resposta: "Sim, é só combinar na hora da compra o nome ou a data que vai na gravação." },
        { pergunta: "Dá para parcelar?", resposta: "Chame no WhatsApp, informe a peça e receba as condições de pagamento sem compromisso." },
        { pergunta: "Posso trocar se não servir?", resposta: "Sim, a troca é feita na loja com a peça sem uso, dentro do prazo combinado." }
      ],
      avaliacoes: [
        { nome: "Mariana S.", tempo: "há 1 semana", texto: "Comprei o anel de noivado aqui, o atendimento foi impecável e a joia é linda." },
        { nome: "Carlos H.", tempo: "há 3 semanas", texto: "O colar de pérolas chegou na embalagem perfeita, minha esposa amou." },
        { nome: "Patrícia M.", tempo: "há 1 mês", texto: "Ajustaram o tamanho do meu anel na hora, com todo o cuidado." }
      ]
    },
    "loja virtual": {
      tipo: "produtos",
      heroTitulo: "Compre sem sair de casa, receba com segurança.",
      heroSub: "Camiseta, tênis, mochila e fone com preço justo, entrega rápida e compra segura.",
      produtosTitulo: "Os mais vendidos da loja.",
      produtosSub: "Produto com foto de verdade — nada de imagem genérica nem foto de catálogo antigo.",
      passosTitulo: "Do pedido à entrega em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os produtos com foto e escolha o seu." },
        { titulo: "02 · Compre", texto: "Finalize o pedido no site com pagamento seguro." },
        { titulo: "03 · Receba em casa", texto: "Acompanhe o pedido e receba no prazo, com troca garantida." }
      ],
      sobreTitulo: "Uma loja virtual de verdade, com gente de verdade.",
      sobreTexto: "A {nome} vende camiseta, tênis, mochila e fone com preço justo e entrega no prazo. O pedido chega como na foto, e qualquer dúvida é respondida no WhatsApp.",
      revelacao: ["Não é só compra online.", "É o pedido chegando na sua casa, no prazo, do jeito que você pediu."],
      selos: ["Compra segura", "Entrega rápida", "Troca garantida"],
      heroImg: BASE + "loja-virtual/hero.webp",
      produtos: [
        { nome: "Camiseta", desc: "Camiseta estampada com tecido confortável, para o dia a dia.", img: BASE + "loja-virtual/camisetas.webp" },
        { nome: "Tênis", desc: "Tênis de corrida leve e confortável, para treino e para o dia a dia.", img: BASE + "loja-virtual/tenis.webp" },
        { nome: "Mochila", desc: "Mochila resistente com vários bolsos, para escola, trabalho e viagem.", img: BASE + "loja-virtual/mochilas.webp" },
        { nome: "Fone de ouvido", desc: "Fone sem fio com cancelamento de ruído, para música e chamada.", img: BASE + "loja-virtual/fones-de-ouvido.webp" }
      ],
      categorias: [
        { nome: "Camisetas", img: BASE + "loja-virtual/camisetas.webp" },
        { nome: "Tênis", img: BASE + "loja-virtual/tenis.webp" },
        { nome: "Mochilas", img: BASE + "loja-virtual/mochilas.webp" },
        { nome: "Fones de ouvido", img: BASE + "loja-virtual/fones-de-ouvido.webp" }
      ],
      beneficios: [
        { titulo: "Compra segura", texto: "Pagamento seguro e pedido acompanhado do início ao fim." },
        { titulo: "Entrega rápida", texto: "Pedido despachado rápido e entregue no prazo combinado." },
        { titulo: "Troca garantida", texto: "Não serviu ou não era o que esperava? A troca é sem complicação." },
        { titulo: "Preço justo", texto: "Produto de marca e qualidade com preço que cabe no bolso." }
      ],
      faq: [
        { pergunta: "Como acompanho meu pedido?", resposta: "Depois da compra você recebe o código de rastreio e acompanha a entrega." },
        { pergunta: "Posso trocar se não servir?", resposta: "Sim, a troca é feita dentro do prazo, com o produto sem uso." },
        { pergunta: "Quais formas de pagamento?", resposta: "Cartão, boleto e Pix — as opções aparecem na hora de finalizar o pedido." },
        { pergunta: "A entrega chega em quantos dias?", resposta: "O prazo aparece na hora da compra, conforme o seu endereço." }
      ],
      avaliacoes: [
        { nome: "Lucas R.", tempo: "há 2 dias", texto: "O tênis chegou antes do prazo, igualzinho à foto do site." },
        { nome: "Fernanda A.", tempo: "há 2 semanas", texto: "Comprei a mochila para o meu filho, resistente e com preço bom." },
        { nome: "Diego P.", tempo: "há 1 mês", texto: "O fone é ótimo, som limpo e bateria que dura o dia todo." }
      ]
    },
    "material de construcao": {
      tipo: "produtos",
      heroTitulo: "Tudo para a sua obra, num só lugar.",
      heroSub: "Tijolo, cimento, tinta e ferramenta com preço justo, entrega na obra e atendimento de quem entende de construção.",
      produtosTitulo: "O básico da obra, sempre em estoque.",
      produtosSub: "Material com foto de verdade — nada de produto genérico nem preço escondido.",
      passosTitulo: "Do pedido à obra em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os materiais e monte a lista da sua obra." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e receba o orçamento sem compromisso." },
        { titulo: "03 · Receba na obra", texto: "A entrega chega no endereço e no horário combinado." }
      ],
      sobreTitulo: "Uma loja de material de construção de confiança.",
      sobreTexto: "A {nome} atende pedreiro, mestre de obras e quem está construindo a casa própria. O material é de qualidade, o preço é justo e a entrega chega na obra.",
      revelacao: ["Não é só material.", "É a casa subindo, o cômodo pronto e a obra andando sem parar."],
      selos: ["Preço justo", "Entrega na obra", "Material de qualidade"],
      heroImg: BASE + "material-de-construcao/hero.webp",
      produtos: [
        { nome: "Tijolo", desc: "Tijolo de qualidade para levantar parede firme e no prumo.", img: BASE + "material-de-construcao/tijolos.webp" },
        { nome: "Cimento", desc: "Cimento para massa, reboco e concreto, sempre em estoque.", img: BASE + "material-de-construcao/cimento.webp" },
        { nome: "Tinta", desc: "Tinta para parede interna e externa, com boa cobertura e rendimento.", img: BASE + "material-de-construcao/tintas.webp" },
        { nome: "Ferramenta", desc: "Ferramenta manual resistente para o trabalho pesado da obra.", img: BASE + "material-de-construcao/ferramentas.webp" }
      ],
      categorias: [
        { nome: "Tijolos", img: BASE + "material-de-construcao/tijolos.webp" },
        { nome: "Cimento", img: BASE + "material-de-construcao/cimento.webp" },
        { nome: "Tintas", img: BASE + "material-de-construcao/tintas.webp" },
        { nome: "Ferramentas", img: BASE + "material-de-construcao/ferramentas.webp" }
      ],
      beneficios: [
        { titulo: "Entrega na obra", texto: "O material chega no endereço da obra, no horário combinado." },
        { titulo: "Preço justo", texto: "Preço de loja de bairro, com desconto para quantidade." },
        { titulo: "Material de qualidade", texto: "Só material de marca e procedência, sem surpresa na obra." },
        { titulo: "Atendimento de quem entende", texto: "Quem atende conhece obra e ajuda a montar a lista certa." }
      ],
      faq: [
        { pergunta: "Vocês entregam na obra?", resposta: "Sim, a entrega é feita no endereço da obra, no dia e horário combinados." },
        { pergunta: "Tem desconto para quantidade?", resposta: "Sim, para quantidade maior o preço é negociado no orçamento." },
        { pergunta: "Como peço o orçamento?", resposta: "Chame no WhatsApp com a lista do material e receba o orçamento sem compromisso." },
        { pergunta: "O material é de marca?", resposta: "Sim, trabalhamos só com material de marca e procedência." }
      ],
      avaliacoes: [
        { nome: "Seu Zé M.", tempo: "há 1 semana", texto: "Comprei todo o material da minha casa aqui, preço bom e entrega no dia." },
        { nome: "Roberto C.", tempo: "há 2 semanas", texto: "O cimento e o tijolo chegaram na obra certinho, sem atraso." },
        { nome: "Antônio F.", tempo: "há 1 mês", texto: "A tinta cobriu bem, rendeu mais do que eu esperava." }
      ]
    },
    "cursos online": {
      tipo: "produtos",
      heroTitulo: "Aprenda no seu ritmo, de onde estiver.",
      heroSub: "Curso de informática, inglês, culinária e marketing com aula gravada, certificado e acesso para sempre.",
      produtosTitulo: "Os cursos mais procurados.",
      produtosSub: "Curso com aula de verdade — nada de apostila solta nem promessa vazia.",
      passosTitulo: "Da matrícula à primeira aula em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os cursos e escolha o que combina com o seu objetivo." },
        { titulo: "02 · Matricule-se", texto: "Faça a matrícula no site com pagamento seguro." },
        { titulo: "03 · Assista quando quiser", texto: "Acesse as aulas no celular ou no computador, no seu ritmo." }
      ],
      sobreTitulo: "Curso online para quem quer aprender de verdade.",
      sobreTexto: "A {nome} dá curso online com aula gravada, material de apoio e certificado. Você assiste quando quiser, no celular ou no computador, e revê a aula quantas vezes precisar.",
      revelacao: ["Não é só aula.", "É o emprego novo, o inglês na ponta da língua e a receita que vira renda — no seu ritmo."],
      selos: ["Certificado incluído", "Acesso para sempre", "Assista quando quiser"],
      heroImg: BASE + "cursos-online/hero.webp",
      produtos: [
        { nome: "Curso de informática", desc: "Informática do básico ao avançado: computador, internet e programas de escritório.", img: BASE + "cursos-online/curso-de-informatica.webp" },
        { nome: "Curso de inglês", desc: "Inglês do zero à conversação, com aula prática e pronúncia.", img: BASE + "cursos-online/curso-de-ingles.webp" },
        { nome: "Curso de culinária", desc: "Culinária na prática: receita, técnica e dica de cozinha profissional.", img: BASE + "cursos-online/curso-de-culinaria.webp" },
        { nome: "Curso de marketing", desc: "Marketing digital na prática: rede social, anúncio e venda online.", img: BASE + "cursos-online/curso-de-marketing.webp" }
      ],
      categorias: [
        { nome: "Informática", img: BASE + "cursos-online/curso-de-informatica.webp" },
        { nome: "Inglês", img: BASE + "cursos-online/curso-de-ingles.webp" },
        { nome: "Culinária", img: BASE + "cursos-online/curso-de-culinaria.webp" },
        { nome: "Marketing", img: BASE + "cursos-online/curso-de-marketing.webp" }
      ],
      beneficios: [
        { titulo: "Certificado incluído", texto: "Todo curso sai com certificado para o currículo." },
        { titulo: "Acesso para sempre", texto: "A aula fica disponível para rever quando quiser, sem prazo." },
        { titulo: "Assista quando quiser", texto: "No celular ou no computador, no horário que cabe na sua rotina." },
        { titulo: "Aula na prática", texto: "Aula com exemplo de verdade, para aprender fazendo." }
      ],
      faq: [
        { pergunta: "O curso tem certificado?", resposta: "Sim, todo curso sai com certificado para o currículo." },
        { pergunta: "Por quanto tempo tenho acesso?", resposta: "O acesso é para sempre, sem prazo para terminar o curso." },
        { pergunta: "Preciso de computador?", resposta: "Não, as aulas rodam no celular, no tablet e no computador." },
        { pergunta: "E se eu não gostar do curso?", resposta: "Chame no WhatsApp dentro do prazo e receba as condições de reembolso." }
      ],
      avaliacoes: [
        { nome: "Juliana T.", tempo: "há 1 semana", texto: "Terminei o curso de inglês e já estou conversando com cliente estrangeiro." },
        { nome: "Rafael D.", tempo: "há 3 semanas", texto: "O curso de informática me ajudou a conseguir o emprego, aula clara e direta." },
        { nome: "Camila N.", tempo: "há 1 mês", texto: "Aprendi receita que hoje vendo por encomenda, o curso se pagou." }
      ]
    },
    "agencia de ia": {
      tipo: "servicos",
      heroTitulo: "Inteligência artificial trabalhando pela sua empresa.",
      heroSub: "Automação de atendimento, chatbot, conteúdo com IA e agente de IA para a sua empresa atender melhor e gastar menos tempo com tarefa repetida.",
      produtosTitulo: "Nossos serviços de IA, do seu jeito.",
      produtosSub: "Serviço de IA com acompanhamento de verdade — nada de promessa milagrosa nem robô que ninguém entende.",
      passosTitulo: "Do primeiro contato ao serviço no ar em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua empresa precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp, conte como é o seu atendimento e receba o orçamento." },
        { titulo: "03 · Acompanhe", texto: "O serviço entra no ar e você acompanha o funcionamento com a gente." }
      ],
      sobreTitulo: "Uma agência de IA que fala a língua da sua empresa.",
      sobreTexto: "A {nome} monta automação e agente de IA para empresa de todo tamanho. O serviço é feito para o seu atendimento, com o seu jeito de falar, e acompanhado de perto depois de pronto.",
      revelacao: ["Não é só tecnologia.", "É o cliente atendido na hora, a equipe livre da tarefa repetida e a empresa organizada — todos os dias."],
      selos: ["Atendimento na hora", "Feito para o seu negócio", "Acompanhamento contínuo"],
      heroImg: BASE + "agencia-de-ia/hero.webp",
      produtos: [
        { nome: "Automação de atendimento", desc: "Automação que organiza o atendimento da empresa e responde o cliente na hora.", img: BASE + "agencia-de-ia/automacao-de-atendimento.webp" },
        { nome: "Chatbot", desc: "Chatbot que conversa com o cliente, tira dúvida e passa para a equipe quando precisa.", img: BASE + "agencia-de-ia/chatbot.webp" },
        { nome: "Conteúdo com IA", desc: "Conteúdo com IA revisado por gente: texto, post e material para a sua empresa.", img: BASE + "agencia-de-ia/conteudo-com-ia.webp" },
        { nome: "Agente de IA", desc: "Agente de IA que executa tarefa repetida e ajuda a equipe no dia a dia.", img: BASE + "agencia-de-ia/agente-de-ia.webp" }
      ],
      categorias: [
        { nome: "Automação", img: BASE + "agencia-de-ia/automacao-de-atendimento.webp" },
        { nome: "Chatbot", img: BASE + "agencia-de-ia/chatbot.webp" },
        { nome: "Conteúdo com IA", img: BASE + "agencia-de-ia/conteudo-com-ia.webp" },
        { nome: "Agente de IA", img: BASE + "agencia-de-ia/agente-de-ia.webp" }
      ],
      beneficios: [
        { titulo: "Atendimento na hora", texto: "O cliente é atendido na hora, mesmo fora do horário comercial." },
        { titulo: "Feito para o seu negócio", texto: "Nada de robô genérico: o serviço é montado para o seu atendimento." },
        { titulo: "Equipe livre da repetição", texto: "A tarefa repetida fica com a IA e a equipe cuida do que precisa de gente." },
        { titulo: "Acompanhamento contínuo", texto: "Depois de pronto, o serviço é acompanhado e ajustado com você." }
      ],
      faq: [
        { pergunta: "A IA substitui a minha equipe?", resposta: "Não, a IA cuida da tarefa repetida e do primeiro atendimento, e a equipe fica com o que precisa de gente." },
        { pergunta: "Preciso trocar o meu sistema?", resposta: "Não, o serviço é montado para funcionar com o que a sua empresa já usa." },
        { pergunta: "Quanto tempo leva para ficar pronto?", resposta: "Depende do serviço, e o prazo é combinado no orçamento, antes de começar." },
        { pergunta: "E se o cliente quiser falar com gente?", resposta: "O chatbot passa a conversa para a equipe quando o cliente pede ou quando precisa." }
      ],
      avaliacoes: [
        { nome: "Marcos V.", tempo: "há 2 semanas", texto: "O chatbot atende o cliente à noite e de manhã a equipe só resolve o que importa." },
        { nome: "Aline B.", tempo: "há 1 mês", texto: "A automação organizou o nosso atendimento, ninguém fica mais sem resposta." },
        { nome: "Sérgio L.", tempo: "há 2 meses", texto: "O conteúdo com IA sai revisado e com a cara da empresa, economizou muito tempo." }
      ]
    },
    "social media": {
      tipo: "servicos",
      heroTitulo: "Sua marca vista, lembrada e seguida.",
      heroSub: "Gestão de Instagram, criação de conteúdo, tráfego pago e identidade visual para o seu negócio aparecer todos os dias.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço com resultado acompanhado de perto — nada de promessa vazia nem relatório confuso.",
      passosTitulo: "Do primeiro contato ao post no ar em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu negócio precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp, conte como é o seu negócio e receba o orçamento." },
        { titulo: "03 · Acompanhe", texto: "O conteúdo entra no ar e você acompanha o resultado com relatório claro." }
      ],
      sobreTitulo: "Uma equipe de social media que cuida da sua marca.",
      sobreTexto: "A {nome} cuida do Instagram e das redes do seu negócio: posta todo dia, responde o cliente, faz anúncio e deixa a marca com a cara do dono. Tudo acompanhado com relatório claro.",
      revelacao: ["Não é só post.", "É o cliente chegando, o telefone tocando e a marca lembrada — todos os dias."],
      selos: ["Conteúdo todo dia", "Relatório claro", "Identidade com a sua cara"],
      heroImg: BASE + "social-media/hero.webp",
      produtos: [
        { nome: "Gestão de Instagram", desc: "Gestão do Instagram com post, story e resposta ao cliente todos os dias.", img: BASE + "social-media/gestao-de-instagram.webp" },
        { nome: "Criação de conteúdo", desc: "Foto e vídeo para a sua rede, com a cara do seu negócio.", img: BASE + "social-media/criacao-de-conteudo.webp" },
        { nome: "Tráfego pago", desc: "Anúncio no Instagram e no Google para levar cliente para o seu negócio.", img: BASE + "social-media/trafego-pago.webp" },
        { nome: "Identidade visual", desc: "Logo, cor e padrão visual para a sua marca ser reconhecida de longe.", img: BASE + "social-media/identidade-visual.webp" }
      ],
      categorias: [
        { nome: "Instagram", img: BASE + "social-media/gestao-de-instagram.webp" },
        { nome: "Conteúdo", img: BASE + "social-media/criacao-de-conteudo.webp" },
        { nome: "Tráfego pago", img: BASE + "social-media/trafego-pago.webp" },
        { nome: "Identidade visual", img: BASE + "social-media/identidade-visual.webp" }
      ],
      beneficios: [
        { titulo: "Conteúdo todo dia", texto: "Post e story no ar todos os dias, sem falhar." },
        { titulo: "Relatório claro", texto: "Você sabe o que foi feito e o que deu resultado, sem relatório confuso." },
        { titulo: "Identidade com a sua cara", texto: "A marca fica com a cara do dono, não com cara de agência." },
        { titulo: "Resposta ao cliente", texto: "O cliente é respondido rápido, sem deixar mensagem sem resposta." }
      ],
      faq: [
        { pergunta: "Vocês postam todos os dias?", resposta: "Sim, o plano inclui post e story todos os dias, conforme combinado." },
        { pergunta: "O anúncio é pago à parte?", resposta: "O valor do anúncio é combinado no orçamento, separado do serviço." },
        { pergunta: "Vocês respondem os clientes?", resposta: "Sim, a gestão inclui resposta a comentário e mensagem no Instagram." },
        { pergunta: "Como acompanho o resultado?", resposta: "Você recebe relatório claro com o que foi feito e o resultado do mês." }
      ],
      avaliacoes: [
        { nome: "Renata C.", tempo: "há 1 semana", texto: "O Instagram da loja cresceu e o telefone não para de tocar." },
        { nome: "Paulo H.", tempo: "há 3 semanas", texto: "O conteúdo ficou com a minha cara, cliente chega falando que viu o post." },
        { nome: "Larissa M.", tempo: "há 1 mês", texto: "O anúncio trouxe cliente de verdade, com relatório que eu entendo." }
      ]
    },
    "designer grafico": {
      tipo: "servicos",
      heroTitulo: "Sua marca com cara de profissional.",
      heroSub: "Logotipo, identidade visual e arte para as redes sociais — tudo com a cara do seu negócio.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de design com entrega caprichada — nada de arte genérica nem logo copiada.",
      passosTitulo: "Do primeiro contato às artes prontas em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu negócio precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Receba as artes", texto: "Receba as artes prontas, nos arquivos certos para usar." }
      ],
      sobreTitulo: "Design que faz o cliente lembrar de você.",
      sobreTexto: "A {nome} cria logotipo, identidade visual, cartão de visita e arte para redes sociais com cuidado em cada detalhe, para o seu negócio ter uma cara só — e ser lembrado.",
      revelacao: ["Não é só desenho.", "É a marca que o cliente reconhece, o cartão que fica na carteira e o post que para o dedo — todos os dias."],
      selos: ["Arte exclusiva", "Arquivos prontos para usar", "Revisão incluída"],
      heroImg: BASE + "designer-grafico/hero.webp",
      produtos: [
        { nome: "Logotipo", desc: "Logo exclusiva, com a cara do seu negócio, pronta para usar em tudo.", img: BASE + "designer-grafico/logotipo.webp" },
        { nome: "Identidade visual", desc: "Cores, letras e material combinando, com a cara do seu negócio.", img: BASE + "designer-grafico/identidade-visual.webp" },
        { nome: "Cartão de visita", desc: "Cartão bonito e legível, que o cliente guarda e lembra de você.", img: BASE + "designer-grafico/cartao-de-visita.webp" },
        { nome: "Arte para redes sociais", desc: "Post e arte caprichada para as suas redes, no tamanho certo.", img: BASE + "designer-grafico/arte-para-redes-sociais.webp" }
      ],
      categorias: [
        { nome: "Logotipos", img: BASE + "designer-grafico/logotipo.webp" },
        { nome: "Identidade visual", img: BASE + "designer-grafico/identidade-visual.webp" },
        { nome: "Cartões", img: BASE + "designer-grafico/cartao-de-visita.webp" },
        { nome: "Redes sociais", img: BASE + "designer-grafico/arte-para-redes-sociais.webp" }
      ],
      beneficios: [
        { titulo: "Arte exclusiva", texto: "Nada de logo copiada: a arte é feita só para o seu negócio." },
        { titulo: "Arquivos para tudo", texto: "Você recebe os arquivos prontos para imprimir e publicar." },
        { titulo: "Revisão incluída", texto: "Ajuste as artes com a gente até ficar do seu jeito." },
        { titulo: "Prazo combinado", texto: "Prazo combinado antes de começar, sem surpresa." }
      ],
      faq: [
        { pergunta: "A logo é exclusiva?", resposta: "Sim, a logo é criada só para o seu negócio." },
        { pergunta: "Recebo os arquivos para imprimir?", resposta: "Sim, você recebe os arquivos prontos para imprimir e para usar nas redes." },
        { pergunta: "Posso pedir ajuste depois de pronto?", resposta: "Sim, a revisão está incluída — a gente ajusta até ficar do seu jeito." },
        { pergunta: "Como funciona o orçamento?", resposta: "Chame no WhatsApp, conte o que precisa e receba o orçamento sem compromisso." }
      ],
      avaliacoes: [
        { nome: "Patrícia S.", tempo: "há 1 semana", texto: "A logo ficou linda, com a cara da minha loja, e o cartão todo mundo elogia." },
        { nome: "Anderson L.", tempo: "há 2 semanas", texto: "As artes das redes ficaram profissionais, meus posts mudaram de cara." },
        { nome: "Camila V.", tempo: "há 3 dias", texto: "Identidade visual completa, tudo combinando, atendimento ótimo." }
      ]
    },
    "desenvolvimento de software": {
      tipo: "servicos",
      heroTitulo: "Seu negócio funcionando no digital.",
      heroSub: "Site, loja virtual, aplicativo e sistema de gestão — tudo feito sob medida para você.",
      produtosTitulo: "Nossos serviços, sob medida.",
      produtosSub: "Software feito para o seu negócio — nada de sistema genérico nem site que não vende.",
      passosTitulo: "Do primeiro contato ao sistema no ar em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu negócio precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Acompanhe", texto: "Receba o projeto e acompanhe tudo funcionando com a gente." }
      ],
      sobreTitulo: "Tecnologia que trabalha para o seu negócio.",
      sobreTexto: "A {nome} desenvolve site institucional, loja virtual, aplicativo e sistema de gestão sob medida, com suporte depois da entrega.",
      revelacao: ["Não é só código.", "É o pedido chegando, o cliente comprando e a gestão em dia — todos os dias."],
      selos: ["Feito sob medida", "Suporte depois da entrega", "Prazo combinado"],
      heroImg: BASE + "desenvolvimento-de-software/hero.webp",
      produtos: [
        { nome: "Site institucional", desc: "Site bonito e rápido, com a cara da sua empresa e contato fácil.", img: BASE + "desenvolvimento-de-software/site-institucional.webp" },
        { nome: "Loja virtual", desc: "Loja online para vender todos os dias, com pedido chegando no WhatsApp.", img: BASE + "desenvolvimento-de-software/loja-virtual.webp" },
        { nome: "Aplicativo", desc: "App para celular, feito para o seu cliente usar onde estiver.", img: BASE + "desenvolvimento-de-software/aplicativo.webp" },
        { nome: "Sistema de gestão", desc: "Sistema para organizar vendas, estoque e clientes num só lugar.", img: BASE + "desenvolvimento-de-software/sistema-de-gestao.webp" }
      ],
      categorias: [
        { nome: "Sites", img: BASE + "desenvolvimento-de-software/site-institucional.webp" },
        { nome: "Lojas virtuais", img: BASE + "desenvolvimento-de-software/loja-virtual.webp" },
        { nome: "Aplicativos", img: BASE + "desenvolvimento-de-software/aplicativo.webp" },
        { nome: "Sistemas", img: BASE + "desenvolvimento-de-software/sistema-de-gestao.webp" }
      ],
      beneficios: [
        { titulo: "Feito sob medida", texto: "Nada de sistema genérico: tudo feito para o seu negócio." },
        { titulo: "Funciona no celular", texto: "Site, loja e app funcionando bem no celular." },
        { titulo: "Suporte depois da entrega", texto: "Depois de pronto, o suporte continua — é só chamar." },
        { titulo: "Prazo combinado", texto: "Prazo combinado antes de começar, sem surpresa." }
      ],
      faq: [
        { pergunta: "Preciso já ter um site para começar?", resposta: "Não, a gente cria tudo do zero para você." },
        { pergunta: "A loja virtual vende pelo WhatsApp?", resposta: "Sim, o pedido chega no seu WhatsApp para fechar a venda." },
        { pergunta: "O sistema funciona no celular?", resposta: "Sim, site, loja e sistema funcionam bem no celular." },
        { pergunta: "E se precisar de ajuda depois?", resposta: "O suporte continua depois da entrega, é só chamar." }
      ],
      avaliacoes: [
        { nome: "Ricardo A.", tempo: "há 2 semanas", texto: "O site ficou bonito e rápido, e o cliente acha a gente fácil." },
        { nome: "Fernanda C.", tempo: "há 1 mês", texto: "A loja virtual vende todo dia, o pedido chega no WhatsApp." },
        { nome: "Gustavo M.", tempo: "há 4 dias", texto: "O sistema organizou minha loja, estoque e vendas num só lugar." }
      ]
    },
    "fotografia": {
      tipo: "servicos",
      heroTitulo: "Fotos que contam a sua história.",
      heroSub: "Ensaio, foto de produto, cobertura de evento e casamento — imagem bonita, de verdade.",
      produtosTitulo: "Nossos serviços, com olhar de fotógrafo.",
      produtosSub: "Foto com luz e enquadramento de verdade — nada de foto tremida nem imagem genérica.",
      passosTitulo: "Do primeiro contato às fotos prontas em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você quer registrar." },
        { titulo: "02 · Agende a data", texto: "Chame no WhatsApp e agende o dia e o lugar das fotos." },
        { titulo: "03 · Receba as fotos", texto: "Receba as fotos tratadas e prontas para usar e guardar." }
      ],
      sobreTitulo: "Um fotógrafo que registra o que importa.",
      sobreTexto: "A {nome} faz ensaio fotográfico, foto de produto, cobertura de evento e foto de casamento, com entrega das fotos tratadas e prontas para usar.",
      revelacao: ["Não é só foto.", "É o sorriso guardado, o produto bonito e o dia que fica para sempre."],
      selos: ["Fotos tratadas", "Entrega em alta resolução", "Agendamento flexível"],
      heroImg: BASE + "fotografia/hero.webp",
      produtos: [
        { nome: "Ensaio fotográfico", desc: "Ensaio com luz e direção, para guardar ou para mostrar o seu trabalho.", img: BASE + "fotografia/ensaio-fotografico.webp" },
        { nome: "Foto de produto", desc: "Produto bonito na foto, pronto para a loja e para as redes.", img: BASE + "fotografia/foto-de-produto.webp" },
        { nome: "Cobertura de evento", desc: "O evento inteiro registrado, do começo ao fim, sem perder momento.", img: BASE + "fotografia/cobertura-de-evento.webp" },
        { nome: "Foto de casamento", desc: "O grande dia registrado com carinho, foto por foto.", img: BASE + "fotografia/foto-de-casamento.webp" }
      ],
      categorias: [
        { nome: "Ensaios", img: BASE + "fotografia/ensaio-fotografico.webp" },
        { nome: "Produtos", img: BASE + "fotografia/foto-de-produto.webp" },
        { nome: "Eventos", img: BASE + "fotografia/cobertura-de-evento.webp" },
        { nome: "Casamentos", img: BASE + "fotografia/foto-de-casamento.webp" }
      ],
      beneficios: [
        { titulo: "Fotos tratadas", texto: "Todas as fotos entregues tratadas, prontas para usar." },
        { titulo: "Alta resolução", texto: "Fotos em alta resolução, para imprimir e publicar." },
        { titulo: "Olhar de fotógrafo", texto: "Luz, ângulo e momento certo em cada foto." },
        { titulo: "Agendamento flexível", texto: "Data e lugar combinados do seu jeito." }
      ],
      faq: [
        { pergunta: "As fotos já vêm tratadas?", resposta: "Sim, todas as fotos são entregues tratadas e prontas para usar." },
        { pergunta: "Posso escolher o lugar do ensaio?", resposta: "Sim, o lugar é combinado com você no agendamento." },
        { pergunta: "Em quanto tempo recebo as fotos?", resposta: "O prazo é combinado no orçamento, antes do ensaio." },
        { pergunta: "Vocês fotografam casamento?", resposta: "Sim, casamento com cobertura completa do grande dia." }
      ],
      avaliacoes: [
        { nome: "Juliana R.", tempo: "há 1 semana", texto: "O ensaio ficou lindo, as fotos tratadas e prontas rapidinho." },
        { nome: "Marcos T.", tempo: "há 2 semanas", texto: "As fotos dos meus produtos ficaram profissionais, vendeu muito mais." },
        { nome: "Aline P.", tempo: "há 1 mês", texto: "Cobertura do casamento perfeita, cada momento registrado." }
      ]
    },
    "videomaker": {
      tipo: "servicos",
      heroTitulo: "Vídeo que faz o cliente parar e assistir.",
      heroSub: "Vídeo institucional, de produto, cobertura de evento e reels — imagem que vende.",
      produtosTitulo: "Nossos serviços, em movimento.",
      produtosSub: "Vídeo com imagem e som de verdade — nada de vídeo tremido nem corte confuso.",
      passosTitulo: "Do primeiro contato ao vídeo pronto em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o vídeo que o seu negócio precisa." },
        { titulo: "02 · Agende a gravação", texto: "Chame no WhatsApp e agende o dia da gravação." },
        { titulo: "03 · Receba o vídeo", texto: "Receba o vídeo editado, pronto para publicar." }
      ],
      sobreTitulo: "Vídeo profissional, do roteiro à entrega.",
      sobreTexto: "A {nome} produz vídeo institucional, vídeo de produto, cobertura de evento e reels, com edição caprichada e entrega pronta para publicar.",
      revelacao: ["Não é só vídeo.", "É a história contada, o produto brilhando e o cliente assistindo até o fim."],
      selos: ["Edição incluída", "Pronto para publicar", "Captação em alta definição"],
      heroImg: BASE + "videomaker/hero.webp",
      produtos: [
        { nome: "Vídeo institucional", desc: "Vídeo que mostra a sua empresa, o time e o jeito de trabalhar.", img: BASE + "videomaker/video-institucional.webp" },
        { nome: "Vídeo de produto", desc: "Produto em movimento, com detalhe e luz, pronto para vender.", img: BASE + "videomaker/video-de-produto.webp" },
        { nome: "Cobertura de evento", desc: "O evento inteiro em vídeo, do começo ao fim, sem perder momento.", img: BASE + "videomaker/cobertura-de-evento.webp" },
        { nome: "Reels e vídeos curtos", desc: "Vídeo curto e direto, no formato das redes, para alcançar mais gente.", img: BASE + "videomaker/reels-e-videos-curtos.webp" }
      ],
      categorias: [
        { nome: "Institucionais", img: BASE + "videomaker/video-institucional.webp" },
        { nome: "Produtos", img: BASE + "videomaker/video-de-produto.webp" },
        { nome: "Eventos", img: BASE + "videomaker/cobertura-de-evento.webp" },
        { nome: "Reels", img: BASE + "videomaker/reels-e-videos-curtos.webp" }
      ],
      beneficios: [
        { titulo: "Edição incluída", texto: "Corte, som e legenda feitos com capricho." },
        { titulo: "Pronto para publicar", texto: "Vídeo entregue no formato certo de cada rede." },
        { titulo: "Alta definição", texto: "Imagem nítida, em alta definição." },
        { titulo: "Roteiro junto com você", texto: "A ideia do vídeo é pensada junto com você." }
      ],
      faq: [
        { pergunta: "O vídeo já vem editado?", resposta: "Sim, com corte, som e legenda, pronto para publicar." },
        { pergunta: "Vocês fazem reels para as redes?", resposta: "Sim, vídeo curto no formato das redes." },
        { pergunta: "Em quanto tempo recebo o vídeo?", resposta: "O prazo é combinado no orçamento, antes da gravação." },
        { pergunta: "Vocês gravam no meu endereço?", resposta: "Sim, a gravação pode ser no seu endereço ou no lugar combinado." }
      ],
      avaliacoes: [
        { nome: "Diego F.", tempo: "há 2 semanas", texto: "O vídeo institucional ficou profissional, uso em tudo." },
        { nome: "Larissa M.", tempo: "há 1 mês", texto: "Os reels bombaram, alcance dobrou depois dos vídeos." },
        { nome: "Paulo H.", tempo: "há 3 dias", texto: "Vídeo do produto lindo, vendeu muito mais depois que publiquei." }
      ]
    },
    "consultoria": {
      tipo: "servicos",
      heroTitulo: "Decisão certa, com quem entende.",
      heroSub: "Consultoria empresarial, financeira, plano de negócio e diagnóstico — para o seu negócio crescer com segurança.",
      produtosTitulo: "Nossos serviços, para decidir com segurança.",
      produtosSub: "Consultoria com número e plano de verdade — nada de palpite nem relatório confuso.",
      passosTitulo: "Do primeiro contato ao plano em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu negócio precisa." },
        { titulo: "02 · Agende a conversa", texto: "Chame no WhatsApp e agende a primeira conversa." },
        { titulo: "03 · Receba o plano", texto: "Receba o plano claro, pronto para colocar em prática." }
      ],
      sobreTitulo: "Consultoria que cabe no seu negócio.",
      sobreTexto: "A {nome} faz consultoria empresarial e financeira, plano de negócio e diagnóstico, com análise dos números e plano claro para colocar em prática.",
      revelacao: ["Não é só conselho.", "É o número no lugar, o plano na mesa e o negócio andando — todos os dias."],
      selos: ["Análise dos números", "Plano claro", "Sigilo garantido"],
      heroImg: BASE + "consultoria/hero.webp",
      produtos: [
        { nome: "Consultoria empresarial", desc: "Olhar de fora para organizar a empresa e fazer crescer.", img: BASE + "consultoria/consultoria-empresarial.webp" },
        { nome: "Consultoria financeira", desc: "Contas em dia, custo certo e lucro no lugar.", img: BASE + "consultoria/consultoria-financeira.webp" },
        { nome: "Plano de negócio", desc: "Plano escrito, com meta e passo a passo para tirar do papel.", img: BASE + "consultoria/plano-de-negocio.webp" },
        { nome: "Diagnóstico", desc: "Raio-x do negócio: o que está bom, o que trava e o que fazer.", img: BASE + "consultoria/diagnostico.webp" }
      ],
      categorias: [
        { nome: "Empresarial", img: BASE + "consultoria/consultoria-empresarial.webp" },
        { nome: "Financeira", img: BASE + "consultoria/consultoria-financeira.webp" },
        { nome: "Plano de negócio", img: BASE + "consultoria/plano-de-negocio.webp" },
        { nome: "Diagnóstico", img: BASE + "consultoria/diagnostico.webp" }
      ],
      beneficios: [
        { titulo: "Análise dos números", texto: "Decisão com número na mão, não no palpite." },
        { titulo: "Plano claro", texto: "Plano escrito, com passo a passo para colocar em prática." },
        { titulo: "Sigilo garantido", texto: "Os dados da sua empresa ficam só com você e com a gente." },
        { titulo: "Para o seu tamanho", texto: "Consultoria feita para o seu ramo e para o seu tamanho." }
      ],
      faq: [
        { pergunta: "A consultoria serve para empresa pequena?", resposta: "Sim, a consultoria é feita para o seu ramo e para o seu tamanho." },
        { pergunta: "Meus dados ficam em sigilo?", resposta: "Sim, os dados da sua empresa são tratados com sigilo." },
        { pergunta: "O que vem no diagnóstico?", resposta: "Um raio-x do negócio: o que está bom, o que trava e o que fazer." },
        { pergunta: "Como funciona o orçamento?", resposta: "Chame no WhatsApp, conte o que precisa e receba o orçamento sem compromisso." }
      ],
      avaliacoes: [
        { nome: "Sérgio A.", tempo: "há 2 semanas", texto: "O diagnóstico mostrou onde eu perdia dinheiro, e o plano funcionou." },
        { nome: "Renata D.", tempo: "há 1 mês", texto: "Plano de negócio claro, tirei minha ideia do papel." },
        { nome: "Cláudio B.", tempo: "há 5 dias", texto: "Contas em dia depois da consultoria financeira, recomendo." }
      ]
    },
    "sobrancelha": {
      tipo: "servicos",
      heroTitulo: "Sobrancelha no lugar, olhar marcante.",
      heroSub: "Design, micropigmentação, henna e depilação com profissional que entende do seu rosto — agende o seu horário.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de sobrancelha com cuidado de verdade — nada de pressa nem resultado pela metade.",
      passosTitulo: "Do primeiro contato ao espelho em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você quer fazer hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Relaxe", texto: "Sente na cadeira, relaxe e saia daqui com o olhar renovado." }
      ],
      sobreTitulo: "Sobrancelha feita com carinho, do jeito que combina com você.",
      sobreTexto: "A {nome} desenha a sua sobrancelha respeitando o formato do seu rosto, com profissional que conhece cada cliente pelo nome. Aqui o atendimento é sem pressa, o produto é de qualidade e o resultado é natural, do jeito que você pediu.",
      revelacao: ["Não é só sobrancelha.", "É o olhar aberto, o rosto harmonizado e a confiança lá em cima — todos os dias."],
      selos: ["Profissional experiente", "Produto de qualidade", "Horário agendado"],
      heroImg: BASE + "sobrancelha/hero.webp",
      produtos: [
        { nome: "Design de sobrancelha", desc: "Desenho feito sob medida para o seu rosto, com pinça e acabamento caprichado.", img: BASE + "sobrancelha/design-de-sobrancelha.webp" },
        { nome: "Micropigmentação", desc: "Fio a fio, com efeito natural e duradouro, para preencher as falhas.", img: BASE + "sobrancelha/micropigmentacao.webp" },
        { nome: "Henna", desc: "Henna para realçar o desenho e dar volume, com efeito de sobrancelha cheia.", img: BASE + "sobrancelha/henna.webp" },
        { nome: "Depilação de sobrancelha", desc: "Depilação com linha ou cera, limpa e precisa, sem irritar a pele.", img: BASE + "sobrancelha/depilacao-de-sobrancelha.webp" }
      ],
      categorias: [
        { nome: "Design", img: BASE + "sobrancelha/design-de-sobrancelha.webp" },
        { nome: "Micropigmentação", img: BASE + "sobrancelha/micropigmentacao.webp" },
        { nome: "Henna", img: BASE + "sobrancelha/henna.webp" },
        { nome: "Depilação", img: BASE + "sobrancelha/depilacao-de-sobrancelha.webp" }
      ],
      beneficios: [
        { titulo: "Desenho sob medida", texto: "A sobrancelha é desenhada para o formato do seu rosto, sem copiar modelo pronto." },
        { titulo: "Profissional experiente", texto: "Quem atende conhece o seu rosto e o seu gosto, sem precisar explicar tudo de novo." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendida na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Sim, chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "A micropigmentação dói?", resposta: "O incômodo é leve e passa rápido — a profissional explica tudo antes de começar." },
        { pergunta: "Quanto tempo dura a henna?", resposta: "Depende da pele e dos cuidados, mas o efeito dura vários dias." },
        { pergunta: "Vocês fazem design para homem também?", resposta: "Sim, o design é feito para o formato do rosto, para mulher e para homem." }
      ],
      avaliacoes: [
        { nome: "Camila R.", tempo: "há 3 dias", texto: "O design ficou perfeito, natural e do jeito que eu pedi." },
        { nome: "Patrícia N.", tempo: "há 2 semanas", texto: "Fiz a micropigmentação e preencheu as falhas sem parecer artificial." },
        { nome: "Juliana P.", tempo: "há 1 mês", texto: "Henna caprichada e atendimento sem pressa, volto sempre." }
      ]
    },
    "estetica": {
      tipo: "servicos",
      heroTitulo: "Pele bonita, corpo leve, bem-estar em dia.",
      heroSub: "Limpeza de pele, massagem, depilação e peeling com profissional que cuida de você — agende o seu horário.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de estética com cuidado de verdade — nada de pressa nem resultado pela metade.",
      passosTitulo: "Do primeiro contato ao espelho em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você quer fazer hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Relaxe", texto: "Deite na maca, relaxe e saia daqui se sentindo nova." }
      ],
      sobreTitulo: "Estética com carinho, para o seu corpo e a sua pele.",
      sobreTexto: "A {nome} cuida da sua pele e do seu corpo com profissional que conhece cada cliente pelo nome. Aqui o atendimento é sem pressa, o produto é de qualidade e o resultado é do jeito que você pediu.",
      revelacao: ["Não é só estética.", "É a pele limpa, o corpo leve e a autoestima lá em cima — toda semana."],
      selos: ["Profissional experiente", "Produto de qualidade", "Horário agendado"],
      heroImg: BASE + "estetica/hero.webp",
      produtos: [
        { nome: "Limpeza de pele", desc: "Limpeza profunda com extração, hidratação e pele renovada.", img: BASE + "estetica/limpeza-de-pele.webp" },
        { nome: "Massagem modeladora", desc: "Massagem firme que modela, ativa a circulação e reduz medidas.", img: BASE + "estetica/massagem-modeladora.webp" },
        { nome: "Depilação", desc: "Depilação com cera, suave e eficiente, para pele lisinha por mais tempo.", img: BASE + "estetica/depilacao.webp" },
        { nome: "Peeling", desc: "Peeling que renova a pele, clareia manchas e devolve o viço.", img: BASE + "estetica/peeling.webp" }
      ],
      categorias: [
        { nome: "Limpeza de pele", img: BASE + "estetica/limpeza-de-pele.webp" },
        { nome: "Massagem", img: BASE + "estetica/massagem-modeladora.webp" },
        { nome: "Depilação", img: BASE + "estetica/depilacao.webp" },
        { nome: "Peeling", img: BASE + "estetica/peeling.webp" }
      ],
      beneficios: [
        { titulo: "Profissional que conhece você", texto: "Quem atende sabe a sua pele e o seu gosto, sem precisar explicar tudo de novo." },
        { titulo: "Produto de qualidade", texto: "Só produto bom, que trata a pele em vez de irritar." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendida na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Sim, chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "A limpeza de pele deixa a pele vermelha?", resposta: "Pode ficar um pouco sensível no dia, mas a profissional orienta os cuidados depois." },
        { pergunta: "Quantas sessões de massagem modeladora preciso?", resposta: "Depende do seu objetivo — a profissional avalia e monta o plano com você." },
        { pergunta: "O peeling pode ser feito em qualquer pele?", resposta: "A profissional avalia a sua pele antes e indica o peeling certo para você." }
      ],
      avaliacoes: [
        { nome: "Fernanda L.", tempo: "há 4 dias", texto: "A limpeza de pele deixou minha pele lisinha e renovada." },
        { nome: "Mariana S.", tempo: "há 2 semanas", texto: "Massagem modeladora ótima, já senti diferença nas medidas." },
        { nome: "Aline H.", tempo: "há 1 mês", texto: "Depilação sem dor e peeling que clareou minha pele, recomendo." }
      ]
    },
    "esmalteria": {
      tipo: "servicos",
      heroTitulo: "Unha bonita, mão e pé impecáveis.",
      heroSub: "Manicure, pedicure, esmaltação em gel e nail art com capricho de verdade — agende o seu horário.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de esmalteria com cuidado de verdade — nada de pressa nem esmalte borrado.",
      passosTitulo: "Do primeiro contato ao espelho em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você quer fazer hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Relaxe", texto: "Sente na cadeira, relaxe e saia daqui com a unha perfeita." }
      ],
      sobreTitulo: "Uma esmalteria de bairro, com carinho de sempre.",
      sobreTexto: "A {nome} cuida da sua unha com profissional que conhece cada cliente pelo nome. Aqui o atendimento é sem pressa, o esmalte é de qualidade e o acabamento é impecável, do jeito que você pediu.",
      revelacao: ["Não é só unha.", "É a mão bonita, o pé cuidado e a confiança lá em cima — toda semana."],
      selos: ["Profissional experiente", "Esmalte de qualidade", "Horário agendado"],
      heroImg: BASE + "esmalteria/hero.webp",
      produtos: [
        { nome: "Manicure", desc: "Unha limpa, lixada e esmaltada com capricho, na cor que você escolher.", img: BASE + "esmalteria/manicure.webp" },
        { nome: "Pedicure", desc: "Pé cuidado, unha lixada e esmaltação perfeita, do jeito que você gosta.", img: BASE + "esmalteria/pedicure.webp" },
        { nome: "Esmaltação em gel", desc: "Esmalte em gel com brilho intenso e duração de semanas, sem lascar.", img: BASE + "esmalteria/esmaltacao-em-gel.webp" },
        { nome: "Nail art", desc: "Desenho, pedra e detalhe na unha, com arte feita à mão para o seu estilo.", img: BASE + "esmalteria/nail-art.webp" }
      ],
      categorias: [
        { nome: "Manicure", img: BASE + "esmalteria/manicure.webp" },
        { nome: "Pedicure", img: BASE + "esmalteria/pedicure.webp" },
        { nome: "Esmalte em gel", img: BASE + "esmalteria/esmaltacao-em-gel.webp" },
        { nome: "Nail art", img: BASE + "esmalteria/nail-art.webp" }
      ],
      beneficios: [
        { titulo: "Profissional que conhece você", texto: "Quem atende sabe o seu gosto e a sua unha, sem precisar explicar tudo de novo." },
        { titulo: "Esmalte de qualidade", texto: "Só esmalte bom, que dura mais e não descasca no dia seguinte." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendida na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Sim, chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "Quanto tempo dura o esmalte em gel?", resposta: "Com os cuidados certos, dura semanas sem lascar." },
        { pergunta: "Vocês fazem nail art para festa?", resposta: "Sim, desenho e detalhe na unha para festa e eventos — agende com antecedência." },
        { pergunta: "A pedicure atende com esmaltação em gel também?", resposta: "Sim, a pedicure pode ser com esmalte comum ou em gel, você escolhe." }
      ],
      avaliacoes: [
        { nome: "Beatriz K.", tempo: "há 2 dias", texto: "Manicure caprichosa, esmalte sem borrar e unha perfeita." },
        { nome: "Larissa Q.", tempo: "há 1 semana", texto: "O gel durou semanas sem lascar, melhor esmaltação que já fiz." },
        { nome: "Renata J.", tempo: "há 3 semanas", texto: "Nail art linda para a festa, todo mundo elogiou minha unha." }
      ]
    },
    "massagem": {
      tipo: "servicos",
      heroTitulo: "Corpo relaxado, mente tranquila.",
      heroSub: "Massagem relaxante, terapêutica, drenagem linfática e pedras quentes com profissional que cuida de você — agende o seu horário.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de massagem com cuidado de verdade — nada de pressa nem toque sem técnica.",
      passosTitulo: "Do primeiro contato ao relaxamento em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu corpo precisa hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Relaxe", texto: "Deite na maca, solte o corpo e saia daqui renovado." }
      ],
      sobreTitulo: "Massagem de verdade, feita com calma e técnica.",
      sobreTexto: "A {nome} cuida do seu corpo com profissional que conhece cada cliente pelo nome. Aqui o atendimento é sem pressa, o ambiente é tranquilo e a massagem é do jeito que você pediu.",
      revelacao: ["Não é só massagem.", "É o corpo solto, a tensão indo embora e a noite de sono chegando — toda semana."],
      selos: ["Profissional experiente", "Ambiente tranquilo", "Horário agendado"],
      heroImg: BASE + "massagem/hero.webp",
      produtos: [
        { nome: "Massagem relaxante", desc: "Toque suave e ritmado que solta o corpo e acalma a mente.", img: BASE + "massagem/massagem-relaxante.webp" },
        { nome: "Massagem terapêutica", desc: "Massagem profunda para aliviar dor muscular e tensão acumulada.", img: BASE + "massagem/massagem-terapeutica.webp" },
        { nome: "Drenagem linfática", desc: "Toque leve que reduz o inchaço, ativa a circulação e deixa o corpo leve.", img: BASE + "massagem/drenagem-linfatica.webp" },
        { nome: "Pedras quentes", desc: "Pedras aquecidas que relaxam os músculos e aquecem o corpo inteiro.", img: BASE + "massagem/pedras-quentes.webp" }
      ],
      categorias: [
        { nome: "Relaxante", img: BASE + "massagem/massagem-relaxante.webp" },
        { nome: "Terapêutica", img: BASE + "massagem/massagem-terapeutica.webp" },
        { nome: "Drenagem", img: BASE + "massagem/drenagem-linfatica.webp" },
        { nome: "Pedras quentes", img: BASE + "massagem/pedras-quentes.webp" }
      ],
      beneficios: [
        { titulo: "Profissional experiente", texto: "Quem atende conhece o seu corpo e o seu limite, sem precisar explicar tudo de novo." },
        { titulo: "Ambiente tranquilo", texto: "Sala calma, luz suave e silêncio para você desligar de verdade." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendido na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Sim, chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "A massagem terapêutica dói?", resposta: "A pressão é ajustada ao seu limite — avise a profissional que ela adapta na hora." },
        { pergunta: "Quantas sessões de drenagem preciso?", resposta: "Depende do seu objetivo — a profissional avalia e monta o plano com você." },
        { pergunta: "Gestante pode fazer massagem?", resposta: "Sim, com técnica própria para gestante — avise no agendamento." }
      ],
      avaliacoes: [
        { nome: "Sônia I.", tempo: "há 3 dias", texto: "Saí da massagem relaxante leve como uma pluma, dormi como nunca." },
        { nome: "Ricardo X.", tempo: "há 2 semanas", texto: "A terapêutica aliviou a dor nas costas que me acompanhava há meses." },
        { nome: "Cláudia Y.", tempo: "há 1 mês", texto: "Drenagem maravilhosa, perna leve e inchaço sumindo, recomendo." }
      ]
    },
    "nutricao": {
      tipo: "servicos",
      heroTitulo: "Comer bem, viver melhor.",
      heroSub: "Consulta nutricional, plano alimentar, reeducação e acompanhamento com nutricionista — agende a sua consulta.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de nutrição com plano de verdade — nada de dieta pronta nem promessa milagrosa.",
      passosTitulo: "Do primeiro contato ao plano em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você precisa hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque a sua consulta." },
        { titulo: "03 · Siga o plano", texto: "Receba o plano alimentar e acompanhe os resultados com a gente." }
      ],
      sobreTitulo: "Nutrição de verdade, para a sua rotina e o seu corpo.",
      sobreTexto: "A {nome} monta o seu plano alimentar respeitando a sua rotina, o seu gosto e o seu objetivo. Aqui o atendimento é sem pressa, a orientação é clara e o acompanhamento é de perto.",
      revelacao: ["Não é só dieta.", "É o prato colorido, a energia de volta e o corpo respondendo — todos os dias."],
      selos: ["Nutricionista responsável", "Plano personalizado", "Acompanhamento de perto"],
      heroImg: BASE + "nutricao/hero.webp",
      produtos: [
        { nome: "Consulta nutricional", desc: "Avaliação completa da sua saúde, rotina e alimentação, com orientação clara.", img: BASE + "nutricao/consulta-nutricional.webp" },
        { nome: "Plano alimentar", desc: "Cardápio montado para o seu objetivo, com comida de verdade e do seu gosto.", img: BASE + "nutricao/plano-alimentar.webp" },
        { nome: "Reeducação alimentar", desc: "Aprenda a comer bem sem dieta maluca, mudando o hábito aos poucos.", img: BASE + "nutricao/reeducacao-alimentar.webp" },
        { nome: "Acompanhamento", desc: "Retorno e ajuste do plano, com resultado medido e orientação contínua.", img: BASE + "nutricao/acompanhamento.webp" }
      ],
      categorias: [
        { nome: "Consulta", img: BASE + "nutricao/consulta-nutricional.webp" },
        { nome: "Plano alimentar", img: BASE + "nutricao/plano-alimentar.webp" },
        { nome: "Reeducação", img: BASE + "nutricao/reeducacao-alimentar.webp" },
        { nome: "Acompanhamento", img: BASE + "nutricao/acompanhamento.webp" }
      ],
      beneficios: [
        { titulo: "Plano personalizado", texto: "Nada de dieta pronta: o plano é feito para a sua rotina, o seu gosto e o seu objetivo." },
        { titulo: "Nutricionista responsável", texto: "Atendimento com nutricionista, com avaliação e orientação profissional." },
        { titulo: "Acompanhamento de perto", texto: "O resultado é medido e o plano é ajustado a cada retorno." },
        { titulo: "Comida de verdade", texto: "Cardápio com comida de verdade, sem produto milagroso nem restrição maluca." }
      ],
      faq: [
        { pergunta: "Preciso agendar a consulta?", resposta: "Sim, chame no WhatsApp e marque a sua consulta." },
        { pergunta: "O plano alimentar é muito restritivo?", resposta: "Não, o plano é montado para a sua rotina e o seu gosto, com comida de verdade." },
        { pergunta: "Em quanto tempo vejo resultado?", resposta: "Depende do objetivo, mas o resultado é medido e acompanhado a cada retorno." },
        { pergunta: "Vocês atendem criança e idoso?", resposta: "Sim, o atendimento é para todas as idades — avise no agendamento." }
      ],
      avaliacoes: [
        { nome: "Eduardo U.", tempo: "há 2 semanas", texto: "O plano alimentar cabe na minha rotina, emagreci sem passar fome." },
        { nome: "Marta L.", tempo: "há 1 mês", texto: "A reeducação mudou meu jeito de comer, sem dieta maluca." },
        { nome: "Antônio Z.", tempo: "há 4 dias", texto: "Acompanhamento de perto, a nutricionista ajusta tudo a cada retorno." }
      ]
    },
    "fisioterapia": {
      tipo: "servicos",
      heroTitulo: "Movimento sem dor, vida sem limite.",
      heroSub: "Fisioterapia ortopédica, pilates, RPG e reabilitação com profissional que cuida de você — agende a sua avaliação.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de fisioterapia com tratamento de verdade — nada de sessão corrida nem exercício sem orientação.",
      passosTitulo: "Do primeiro contato à recuperação em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu corpo precisa hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque a sua avaliação." },
        { titulo: "03 · Recupere", texto: "Siga o tratamento e recupere o movimento com a gente." }
      ],
      sobreTitulo: "Fisioterapia séria, para você voltar a se mover sem dor.",
      sobreTexto: "A {nome} trata a sua dor com avaliação completa, plano de tratamento e acompanhamento de perto. Aqui o atendimento é sem pressa, o exercício é orientado e o resultado é medido sessão a sessão.",
      revelacao: ["Não é só exercício.", "É o joelho dobrando, a coluna soltando e a vida voltando ao normal — dia após dia."],
      selos: ["Fisioterapeuta responsável", "Plano de tratamento", "Acompanhamento de perto"],
      heroImg: BASE + "fisioterapia/hero.webp",
      produtos: [
        { nome: "Fisioterapia ortopédica", desc: "Tratamento para dor e lesão de joelho, ombro, coluna e articulações.", img: BASE + "fisioterapia/fisioterapia-ortopedica.webp" },
        { nome: "Pilates", desc: "Pilates com aparelho e no solo, para força, postura e flexibilidade.", img: BASE + "fisioterapia/pilates.webp" },
        { nome: "RPG", desc: "Reeducação postural global para corrigir a postura e aliviar a dor.", img: BASE + "fisioterapia/rpg.webp" },
        { nome: "Reabilitação", desc: "Reabilitação depois de cirurgia ou lesão, com retorno seguro ao movimento.", img: BASE + "fisioterapia/reabilitacao.webp" }
      ],
      categorias: [
        { nome: "Ortopédica", img: BASE + "fisioterapia/fisioterapia-ortopedica.webp" },
        { nome: "Pilates", img: BASE + "fisioterapia/pilates.webp" },
        { nome: "RPG", img: BASE + "fisioterapia/rpg.webp" },
        { nome: "Reabilitação", img: BASE + "fisioterapia/reabilitacao.webp" }
      ],
      beneficios: [
        { titulo: "Fisioterapeuta responsável", texto: "Tratamento com fisioterapeuta, com avaliação e plano profissional." },
        { titulo: "Plano de tratamento", texto: "Nada de sessão solta: o tratamento tem plano, meta e prazo." },
        { titulo: "Acompanhamento de perto", texto: "O resultado é medido sessão a sessão e o plano é ajustado sempre." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendido na hora, sem fila." }
      ],
      faq: [
        { pergunta: "Preciso agendar a avaliação?", resposta: "Sim, chame no WhatsApp e marque a sua avaliação." },
        { pergunta: "Preciso de encaminhamento médico?", resposta: "Não é obrigatório — a avaliação é feita na clínica. Traga os exames que tiver." },
        { pergunta: "Quantas sessões vou precisar?", resposta: "Depende da lesão e do objetivo — o plano é definido na avaliação." },
        { pergunta: "O pilates é só para quem tem dor?", resposta: "Não, o pilates também é para força, postura e prevenção — para todas as idades." }
      ],
      avaliacoes: [
        { nome: "José A.", tempo: "há 1 semana", texto: "Depois da cirurgia no joelho, a reabilitação me devolveu o movimento." },
        { nome: "Helena R.", tempo: "há 2 semanas", texto: "O pilates corrigiu minha postura e a dor nas costas sumiu." },
        { nome: "Caio S.", tempo: "há 3 dias", texto: "RPG com profissional sério, minha coluna agradece todo dia." }
      ]
    },
    "psicologia": {
      tipo: "servicos",
      heroTitulo: "Cuidar da mente é cuidar de você.",
      heroSub: "Terapia individual, de casal e infantil com psicólogo que escuta de verdade — agende a sua primeira sessão.",
      produtosTitulo: "Nossos serviços, com escuta de verdade.",
      produtosSub: "Atendimento psicológico com sigilo e acolhimento — nada de pressa nem consulta pela metade.",
      passosTitulo: "Do primeiro contato à sessão em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o atendimento que você precisa." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque a sessão no melhor dia e horário." },
        { titulo: "03 · Comece", texto: "Chegue no horário e converse com calma, no seu ritmo." }
      ],
      sobreTitulo: "Um consultório onde você é ouvido de verdade.",
      sobreTexto: "A {nome} atende terapia individual, de casal, infantil e avaliação psicológica com sigilo, acolhimento e escuta sem julgamento. Aqui cada sessão é no seu ritmo, com plano de atendimento feito para você.",
      revelacao: ["Não é só conversa.", "É a cabeça leve, o sono em dia e a vida andando — sessão por sessão."],
      selos: ["Atendimento sigiloso", "Escuta sem julgamento", "Primeira sessão sem compromisso"],
      heroImg: BASE + "psicologia/hero.webp",
      produtos: [
        { nome: "Terapia individual", desc: "Sessão individual para ansiedade, estresse, luto e autoconhecimento, no seu ritmo.", img: BASE + "psicologia/terapia-individual.webp" },
        { nome: "Terapia de casal", desc: "Atendimento para o casal conversar, se entender e fortalecer a relação.", img: BASE + "psicologia/terapia-de-casal.webp" },
        { nome: "Terapia infantil", desc: "Atendimento lúdico para a criança se expressar, com retorno para os pais.", img: BASE + "psicologia/terapia-infantil.webp" },
        { nome: "Avaliação psicológica", desc: "Avaliação com testes e entrevista, com laudo e devolutiva explicada com calma.", img: BASE + "psicologia/avaliacao-psicologica.webp" }
      ],
      categorias: [
        { nome: "Individual", img: BASE + "psicologia/terapia-individual.webp" },
        { nome: "Casal", img: BASE + "psicologia/terapia-de-casal.webp" },
        { nome: "Infantil", img: BASE + "psicologia/terapia-infantil.webp" },
        { nome: "Avaliação", img: BASE + "psicologia/avaliacao-psicologica.webp" }
      ],
      beneficios: [
        { titulo: "Sigilo garantido", texto: "Tudo o que é dito na sessão fica entre você e o psicólogo." },
        { titulo: "Escuta sem julgamento", texto: "Você fala com calma e é ouvido sem julgamento." },
        { titulo: "Atendimento no seu ritmo", texto: "Sessões no seu ritmo, com plano feito para você." },
        { titulo: "Agendamento fácil", texto: "Marque a sessão pelo WhatsApp, no melhor horário para você." }
      ],
      faq: [
        { pergunta: "Preciso agendar a sessão?", resposta: "Sim, chame no WhatsApp e marque o melhor dia e horário para você." },
        { pergunta: "A terapia é sigilosa?", resposta: "Sim, tudo o que é conversado na sessão é sigiloso." },
        { pergunta: "Quanto tempo dura cada sessão?", resposta: "A sessão dura em média 50 minutos — o tempo é combinado no agendamento." },
        { pergunta: "Vocês atendem criança?", resposta: "Sim, a terapia infantil é lúdica e inclui retorno para os pais." }
      ],
      avaliacoes: [
        { nome: "Camila R.", tempo: "há 2 semanas", texto: "A terapia me ajudou a dormir melhor e a lidar com a ansiedade." },
        { nome: "Bruno T.", tempo: "há 1 mês", texto: "A terapia de casal salvou nosso casamento, a gente se entende de novo." },
        { nome: "Patrícia N.", tempo: "há 3 dias", texto: "Minha filha adora as sessões, o atendimento é carinhoso e acolhedor." }
      ]
    },
    "veterinario": {
      tipo: "servicos",
      heroTitulo: "Seu pet saudável, feliz e bem cuidado.",
      heroSub: "Consulta, vacina, banho e tosa e exames com veterinário que ama animal — agende a consulta do seu pet.",
      produtosTitulo: "Nossos serviços, com carinho de verdade.",
      produtosSub: "Cuidado veterinário completo — nada de pressa nem consulta pela metade.",
      passosTitulo: "Do primeiro contato à consulta em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu pet precisa." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque a consulta no melhor horário." },
        { titulo: "03 · Traga o pet", texto: "Chegue no horário e deixe o seu pet ser atendido com calma e carinho." }
      ],
      sobreTitulo: "Uma clínica veterinária que trata o pet como família.",
      sobreTexto: "A {nome} atende consulta, vacinação, banho e tosa e exames com veterinário que escuta o tutor e explica tudo com calma. Aqui o pet é atendido sem pressa, com carinho e com retorno garantido.",
      revelacao: ["Não é só consulta.", "É o rabo abanando, a vacina em dia e o pet saudável — o ano todo."],
      selos: ["Atendimento com carinho", "Vacina em dia", "Retorno garantido"],
      heroImg: BASE + "veterinario/hero.webp",
      produtos: [
        { nome: "Consulta veterinária", desc: "Consulta completa com exame físico, orientação e plano de cuidado para o seu pet.", img: BASE + "veterinario/consulta-veterinaria.webp" },
        { nome: "Vacinação", desc: "Vacina para cão e gato, com carteirinha atualizada na hora.", img: BASE + "veterinario/vacinacao.webp" },
        { nome: "Banho e tosa", desc: "Banho, tosa e higienização com produto próprio para pet, feito com carinho.", img: BASE + "veterinario/banho-e-tosa.webp" },
        { nome: "Exames", desc: "Exame de sangue, ultrassom e raio-x, com resultado explicado para o tutor.", img: BASE + "veterinario/exames.webp" }
      ],
      categorias: [
        { nome: "Consultas", img: BASE + "veterinario/consulta-veterinaria.webp" },
        { nome: "Vacinação", img: BASE + "veterinario/vacinacao.webp" },
        { nome: "Banho e tosa", img: BASE + "veterinario/banho-e-tosa.webp" },
        { nome: "Exames", img: BASE + "veterinario/exames.webp" }
      ],
      beneficios: [
        { titulo: "Atendimento com carinho", texto: "Pet atendido sem pressa, com carinho e paciência." },
        { titulo: "Vacina em dia", texto: "Carteirinha atualizada e lembrete da próxima dose." },
        { titulo: "Resultado explicado", texto: "Exame explicado com calma, sem termo complicado." },
        { titulo: "Perto de casa", texto: "A clínica do bairro, sem precisar atravessar a cidade com o pet." }
      ],
      faq: [
        { pergunta: "Preciso agendar a consulta?", resposta: "Sim, chame no WhatsApp e marque o melhor dia e horário." },
        { pergunta: "Vocês vacinam cão e gato?", resposta: "Sim, vacinação para cão e gato, com carteirinha atualizada na hora." },
        { pergunta: "O banho e tosa é com agendamento?", resposta: "Sim, chame no WhatsApp e agende o banho e tosa do seu pet." },
        { pergunta: "Os exames são feitos na clínica?", resposta: "A coleta é feita na clínica e o resultado é explicado no retorno." }
      ],
      avaliacoes: [
        { nome: "Fernanda L.", tempo: "há 1 semana", texto: "Meu cachorro foi atendido com tanto carinho, voltou abanando o rabo." },
        { nome: "Carlos H.", tempo: "há 2 semanas", texto: "Vacinei meus dois gatos aqui, carteirinha atualizada na hora." },
        { nome: "Mariana S.", tempo: "há 3 dias", texto: "Banho e tosa perfeitos, meu pet voltou cheiroso e feliz." }
      ]
    },
    "lavanderia": {
      tipo: "servicos",
      heroTitulo: "Roupa limpa, cheirosa e sem trabalho.",
      heroSub: "Lavagem, lavagem a seco, passadoria e edredom com cuidado de verdade — deixe a roupa com a gente.",
      produtosTitulo: "Nossos serviços, com cuidado de verdade.",
      produtosSub: "Lavanderia completa para a roupa do dia a dia — nada de roupa mal lavada nem peça perdida.",
      passosTitulo: "Do primeiro contato à roupa limpa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua roupa precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Receba", texto: "Busque a roupa limpa e passada no prazo combinado." }
      ],
      sobreTitulo: "Uma lavanderia de bairro, com capricho de casa.",
      sobreTexto: "A {nome} lava, seca e passa a sua roupa com produto de qualidade e cuidado peça por peça. Aqui a roupa volta limpa, cheirosa e dobrada, no prazo combinado.",
      revelacao: ["Não é só roupa limpa.", "É o cheiro de roupa nova, o guarda-roupa em ordem e o fim de semana livre."],
      selos: ["Roupa cheirosa", "Prazo combinado", "Cuidado peça por peça"],
      heroImg: BASE + "lavanderia/hero.webp",
      produtos: [
        { nome: "Lavagem de roupa", desc: "Lavagem e secagem da roupa do dia a dia, dobrada e pronta para guardar.", img: BASE + "lavanderia/lavagem-de-roupa.webp" },
        { nome: "Lavagem a seco", desc: "Lavagem a seco para terno, vestido e peça delicada, sem estragar o tecido.", img: BASE + "lavanderia/lavagem-a-seco.webp" },
        { nome: "Passadoria", desc: "Roupa passada e sem vinco, pronta para vestir.", img: BASE + "lavanderia/passadoria.webp" },
        { nome: "Lavagem de edredom", desc: "Edredom e cobertor lavados e secos, cheirosos e fofinhos.", img: BASE + "lavanderia/lavagem-de-edredom.webp" }
      ],
      categorias: [
        { nome: "Lavagem", img: BASE + "lavanderia/lavagem-de-roupa.webp" },
        { nome: "A seco", img: BASE + "lavanderia/lavagem-a-seco.webp" },
        { nome: "Passadoria", img: BASE + "lavanderia/passadoria.webp" },
        { nome: "Edredom", img: BASE + "lavanderia/lavagem-de-edredom.webp" }
      ],
      beneficios: [
        { titulo: "Roupa cheirosa", texto: "Roupa lavada com produto de qualidade, limpa e cheirosa." },
        { titulo: "Prazo combinado", texto: "Roupa pronta no prazo combinado, sem atraso." },
        { titulo: "Cuidado peça por peça", texto: "Cada peça é tratada do jeito certo para o seu tecido." },
        { titulo: "Sem trabalho para você", texto: "Deixe a roupa com a gente e ganhe o fim de semana de volta." }
      ],
      faq: [
        { pergunta: "Vocês buscam e entregam a roupa?", resposta: "Chame no WhatsApp e combine a coleta e a entrega." },
        { pergunta: "Quanto tempo leva a lavagem?", resposta: "O prazo é combinado no pedido, conforme o serviço." },
        { pergunta: "Vocês lavam edredom?", resposta: "Sim, edredom e cobertor são lavados e secos com cuidado." },
        { pergunta: "Peça delicada pode lavar aqui?", resposta: "Sim, peça delicada vai para a lavagem a seco, sem estragar o tecido." }
      ],
      avaliacoes: [
        { nome: "Juliana P.", tempo: "há 4 dias", texto: "Roupa limpa, cheirosa e dobrada, no prazo certinho." },
        { nome: "Rafael M.", tempo: "há 2 semanas", texto: "Meu terno voltou da lavagem a seco perfeito, sem um vinco." },
        { nome: "Diego A.", tempo: "há 1 mês", texto: "Lavei o edredom aqui, voltou fofinho e cheiroso." }
      ]
    },
    "chaveiro": {
      tipo: "servicos",
      heroTitulo: "Chave na hora, porta aberta, problema resolvido.",
      heroSub: "Cópia de chave, abertura de porta, fechadura digital e chave codificada — atendimento rápido, na hora.",
      produtosTitulo: "Nossos serviços, na hora.",
      produtosSub: "Chaveiro de confiança para a hora do aperto — nada de espera longa nem porta arrombada.",
      passosTitulo: "Do primeiro contato à porta aberta em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e diga o que você precisa." },
        { titulo: "02 · Chame", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Resolva", texto: "O chaveiro atende na hora e deixa tudo funcionando." }
      ],
      sobreTitulo: "Um chaveiro de bairro, para a hora do aperto.",
      sobreTexto: "A {nome} faz cópia de chave, abre porta sem estragar a fechadura, instala fechadura digital e codifica chave de carro. Aqui o atendimento é rápido, o preço é combinado antes e o serviço é garantido.",
      revelacao: ["Não é só chave.", "É a porta aberta, a casa segura e a chave no bolso — sem susto."],
      selos: ["Atendimento rápido", "Sem estragar a fechadura", "Serviço garantido"],
      heroImg: BASE + "chaveiro/hero.webp",
      produtos: [
        { nome: "Cópia de chave", desc: "Cópia de chave de casa, cadeado e portão, feita na hora.", img: BASE + "chaveiro/copia-de-chave.webp" },
        { nome: "Abertura de porta", desc: "Abertura de porta trancada sem estragar a fechadura nem a porta.", img: BASE + "chaveiro/abertura-de-porta.webp" },
        { nome: "Fechadura digital", desc: "Fechadura digital com senha ou digital, instalada e configurada para você.", img: BASE + "chaveiro/fechadura-digital.webp" },
        { nome: "Chave codificada", desc: "Chave codificada de carro, com chip e controle, feita e testada na hora.", img: BASE + "chaveiro/chave-codificada.webp" }
      ],
      categorias: [
        { nome: "Cópias", img: BASE + "chaveiro/copia-de-chave.webp" },
        { nome: "Aberturas", img: BASE + "chaveiro/abertura-de-porta.webp" },
        { nome: "Fechaduras digitais", img: BASE + "chaveiro/fechadura-digital.webp" },
        { nome: "Chaves codificadas", img: BASE + "chaveiro/chave-codificada.webp" }
      ],
      beneficios: [
        { titulo: "Atendimento rápido", texto: "Chave feita na hora e porta aberta sem espera longa." },
        { titulo: "Sem estragar nada", texto: "Abertura sem estragar a fechadura nem a porta." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado antes de começar, sem surpresa." },
        { titulo: "Serviço garantido", texto: "Chave e fechadura com garantia do serviço." }
      ],
      faq: [
        { pergunta: "Vocês abrem porta trancada sem a chave?", resposta: "Sim, a abertura é feita sem estragar a fechadura nem a porta." },
        { pergunta: "A cópia de chave fica pronta na hora?", resposta: "Sim, a cópia é feita na hora, enquanto você espera." },
        { pergunta: "Vocês instalam fechadura digital?", resposta: "Sim, a fechadura digital é instalada e configurada para você." },
        { pergunta: "Vocês fazem chave codificada de carro?", resposta: "Sim, chave com chip e controle, feita e testada na hora." }
      ],
      avaliacoes: [
        { nome: "André L.", tempo: "há 3 dias", texto: "Tranquei a porta sem chave e ele abriu rapidinho, sem estragar nada." },
        { nome: "Beatriz K.", tempo: "há 2 semanas", texto: "Cópia da chave feita na hora, preço justo e atendimento ótimo." },
        { nome: "Felipe O.", tempo: "há 1 mês", texto: "Instalou a fechadura digital e me ensinou a usar, tudo funcionando." }
      ]
    },
    "vidracaria": {
      tipo: "servicos",
      heroTitulo: "Vidro sob medida, instalado com capricho.",
      heroSub: "Box de banheiro, espelho, janela e porta de vidro com medida certa e instalação garantida.",
      produtosTitulo: "Nossos serviços, sob medida.",
      produtosSub: "Vidro temperado e espelho com instalação garantida — nada de medida errada nem vidro mal instalado.",
      passosTitulo: "Do primeiro contato ao vidro instalado em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp, mande as medidas e peça o orçamento sem compromisso." },
        { titulo: "03 · Receba instalado", texto: "O vidro é cortado sob medida e instalado na sua casa." }
      ],
      sobreTitulo: "Uma vidraçaria de bairro, com medida certa.",
      sobreTexto: "A {nome} faz box de banheiro, espelho, janela e porta de vidro sob medida, com vidro temperado e instalação garantida. Aqui a medida é tirada no local, o corte é certo e o acabamento é caprichado.",
      revelacao: ["Não é só vidro.", "É o banheiro bonito, o quarto claro e a casa com outra cara."],
      selos: ["Medida certa", "Vidro temperado", "Instalação garantida"],
      heroImg: BASE + "vidracaria/hero.webp",
      produtos: [
        { nome: "Box de banheiro", desc: "Box de vidro temperado sob medida, com porta de correr ou de abrir.", img: BASE + "vidracaria/box-de-banheiro.webp" },
        { nome: "Espelho", desc: "Espelho sob medida para quarto, sala e banheiro, com acabamento caprichado.", img: BASE + "vidracaria/espelhos.webp" },
        { nome: "Janela de vidro", desc: "Janela de vidro temperado sob medida, com vedação e acabamento certo.", img: BASE + "vidracaria/janelas-de-vidro.webp" },
        { nome: "Porta de vidro", desc: "Porta de vidro temperado sob medida, de correr ou de abrir.", img: BASE + "vidracaria/portas-de-vidro.webp" }
      ],
      categorias: [
        { nome: "Box", img: BASE + "vidracaria/box-de-banheiro.webp" },
        { nome: "Espelhos", img: BASE + "vidracaria/espelhos.webp" },
        { nome: "Janelas", img: BASE + "vidracaria/janelas-de-vidro.webp" },
        { nome: "Portas", img: BASE + "vidracaria/portas-de-vidro.webp" }
      ],
      beneficios: [
        { titulo: "Medida certa", texto: "Medida tirada no local, vidro cortado sob medida." },
        { titulo: "Vidro temperado", texto: "Vidro temperado, mais resistente e seguro." },
        { titulo: "Instalação garantida", texto: "Instalação com garantia e acabamento caprichado." },
        { titulo: "Orçamento sem compromisso", texto: "Mande as medidas e receba o orçamento sem compromisso." }
      ],
      faq: [
        { pergunta: "Vocês tiram a medida no local?", resposta: "Sim, a medida é tirada no local para o vidro ficar certo." },
        { pergunta: "O vidro é temperado?", resposta: "Sim, trabalhamos com vidro temperado, mais resistente e seguro." },
        { pergunta: "Quanto tempo leva a instalação?", resposta: "O prazo é combinado no orçamento, conforme o serviço." },
        { pergunta: "Vocês fazem espelho sob medida?", resposta: "Sim, espelho sob medida para quarto, sala e banheiro." }
      ],
      avaliacoes: [
        { nome: "Roberto C.", tempo: "há 1 semana", texto: "Box instalado no prazo, medida certa e acabamento perfeito." },
        { nome: "Ana B.", tempo: "há 3 semanas", texto: "Espelho sob medida no quarto, ficou lindo e bem instalado." },
        { nome: "Sérgio V.", tempo: "há 5 dias", texto: "Porta de vidro de correr, instalação garantida e sem sujeira." }
      ]
    },
    "funilaria e pintura": {
      tipo: "servicos",
      heroTitulo: "Seu carro novo de novo.",
      heroSub: "Funilaria, pintura, martelinho de ouro e polimento com preço a combinar — mande a foto do veículo e receba a avaliação.",
      produtosTitulo: "Nossos serviços, com preço a combinar.",
      produtosSub: "Funilaria e pintura com avaliação por foto — nada de valor fixo sem ver o carro.",
      passosTitulo: "Do primeiro contato ao carro pronto em 3 passos.",
      passos: [
        { titulo: "01 · Mande a foto", texto: "Tire foto do veículo e mande no WhatsApp, mostrando o dano." },
        { titulo: "02 · Receba a avaliação", texto: "A gente analisa a foto e passa o valor aproximado, sem compromisso." },
        { titulo: "03 · Combine", texto: "O valor final é combinado na oficina, vendo o carro de perto." }
      ],
      sobreTitulo: "Uma oficina de funilaria e pintura de confiança.",
      sobreTexto: "A {nome} faz funilaria, pintura, martelinho de ouro e polimento com capricho e acabamento de fábrica. Aqui o preço é a combinar, conforme o estado do veículo, e o valor final só fecha vendo o carro de perto.",
      revelacao: ["Não é só pintura.", "É o carro brilhando, sem marca e com cara de novo — de novo."],
      selos: ["Preço a combinar", "Avaliação por foto", "Acabamento de fábrica"],
      heroImg: BASE + "funilaria-e-pintura/hero.webp",
      produtos: [
        { nome: "Funilaria", desc: "Reparo de amassado, batida e ferrugem, deixando a lata reta de novo.", img: BASE + "funilaria-e-pintura/funilaria.webp" },
        { nome: "Pintura", desc: "Pintura com tinta e verniz de qualidade, na cor exata do veículo.", img: BASE + "funilaria-e-pintura/pintura.webp" },
        { nome: "Martelinho de ouro", desc: "Amassado pequeno desamassado sem pintar, mantendo a pintura original.", img: BASE + "funilaria-e-pintura/martelinho-de-ouro.webp" },
        { nome: "Polimento", desc: "Polimento que tira risco leve e devolve o brilho da pintura.", img: BASE + "funilaria-e-pintura/polimento.webp" }
      ],
      categorias: [
        { nome: "Funilaria", img: BASE + "funilaria-e-pintura/funilaria.webp" },
        { nome: "Pintura", img: BASE + "funilaria-e-pintura/pintura.webp" },
        { nome: "Martelinho de ouro", img: BASE + "funilaria-e-pintura/martelinho-de-ouro.webp" },
        { nome: "Polimento", img: BASE + "funilaria-e-pintura/polimento.webp" }
      ],
      beneficios: [
        { titulo: "Preço a combinar", texto: "Sem valor fixo no site: o preço é conforme o estado do veículo." },
        { titulo: "Avaliação por foto", texto: "Mande a foto no WhatsApp e receba o valor aproximado." },
        { titulo: "Acabamento de fábrica", texto: "Pintura na cor exata, com acabamento de fábrica." },
        { titulo: "Martelinho sem repintura", texto: "Amassado pequeno sai sem pintar, mantendo a original." }
      ],
      faq: [
        { pergunta: "Como funciona o orçamento?", resposta: "Mande a foto do veículo no WhatsApp que a gente analisa e passa o valor aproximado, sem compromisso." },
        { pergunta: "O valor final é o da foto?", resposta: "Não, o valor final só fecha vendo o carro de perto, na oficina." },
        { pergunta: "Vocês fazem martelinho de ouro?", resposta: "Sim, amassado pequeno é desamassado sem pintar, mantendo a pintura original." },
        { pergunta: "Vocês atendem carro e caminhão?", resposta: "Chame no WhatsApp com a foto do veículo que a gente confirma o atendimento." }
      ],
      avaliacoes: [
        { nome: "Mauro P.", tempo: "há 2 semanas", texto: "Pintaram meu carro na cor exata, ficou com cara de novo." },
        { nome: "Helena R.", tempo: "há 1 mês", texto: "Martelinho tirou o amassado sem pintar nada, serviço perfeito." },
        { nome: "Caio S.", tempo: "há 4 dias", texto: "Polimento devolveu o brilho, meu carro parece que saiu da loja." }
      ]
    },
    "lava rapido": {
      tipo: "servicos",
      heroTitulo: "Seu carro limpo, brilhando de novo.",
      heroSub: "Lavagem, enceramento e higienização com capricho — chegue com o carro sujo e saia com ele novo.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de lava-rápido com capricho de verdade — nada de pressa nem lavagem pela metade.",
      passosTitulo: "Do primeiro contato ao carro limpo em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que o seu carro precisa hoje." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor horário para você." },
        { titulo: "03 · Pegue limpo", texto: "Deixe o carro com a gente e busque limpo, cheiroso e brilhando." }
      ],
      sobreTitulo: "Um lava-rápido de bairro, do jeito antigo.",
      sobreTexto: "A {nome} lava, encera e higieniza o seu carro com capricho, como se fosse o nosso. Aqui o serviço é sem pressa, o produto é de qualidade e o carro sai brilhando.",
      revelacao: ["Não é só lavagem.", "É o carro limpo, o cheiro bom por dentro e o brilho de carro novo — toda semana."],
      selos: ["Lavagem com capricho", "Produto de qualidade", "Horário agendado"],
      heroImg: BASE + "lava-rapido/hero.webp",
      produtos: [
        { nome: "Lavagem simples", desc: "Lavagem externa com shampoo neutro e secagem, para o dia a dia.", img: BASE + "lava-rapido/lavagem-simples.webp" },
        { nome: "Lavagem completa", desc: "Por fora e por dentro: lavagem, aspiração e limpeza dos vidros.", img: BASE + "lava-rapido/lavagem-completa.webp" },
        { nome: "Enceramento", desc: "Cera de proteção que dá brilho e protege a pintura por mais tempo.", img: BASE + "lava-rapido/enceramento.webp" },
        { nome: "Higienização interna", desc: "Limpeza profunda dos bancos, do painel e do carpete, tirando mancha e cheiro.", img: BASE + "lava-rapido/higienizacao-interna.webp" }
      ],
      categorias: [
        { nome: "Lavagem simples", img: BASE + "lava-rapido/lavagem-simples.webp" },
        { nome: "Lavagem completa", img: BASE + "lava-rapido/lavagem-completa.webp" },
        { nome: "Enceramento", img: BASE + "lava-rapido/enceramento.webp" },
        { nome: "Higienização", img: BASE + "lava-rapido/higienizacao-interna.webp" }
      ],
      beneficios: [
        { titulo: "Serviço com capricho", texto: "Cada carro é lavado com calma, sem pressa e com atenção aos detalhes." },
        { titulo: "Produto de qualidade", texto: "Shampoo neutro e cera de qualidade, que não mancham nem agridem a pintura." },
        { titulo: "Horário agendado", texto: "Você marca o horário e é atendido na hora, sem fila." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso agendar horário?", resposta: "Chame no WhatsApp e marque o melhor horário para você." },
        { pergunta: "A lavagem completa inclui o interior?", resposta: "Sim, inclui aspiração, limpeza dos vidros e do painel." },
        { pergunta: "Quanto tempo dura o enceramento?", resposta: "A cera protege a pintura por semanas — o prazo depende do uso do carro, pergunte no WhatsApp." },
        { pergunta: "A higienização tira cheiro do interior?", resposta: "Sim, a higienização limpa bancos e carpete e tira mancha e cheiro." }
      ],
      avaliacoes: [
        { nome: "Paulo H.", tempo: "há 3 dias", texto: "Lavagem completa caprichada, meu carro saiu parecendo novo." },
        { nome: "Camila R.", tempo: "há 2 semanas", texto: "A higienização tirou o cheiro do banco, interior limpinho e cheiroso." },
        { nome: "Marcos T.", tempo: "há 1 mês", texto: "Enceramento com brilho de verdade, recomendo demais." }
      ]
    },
    "serralheria": {
      tipo: "servicos",
      heroTitulo: "Ferro forte, acabamento caprichado.",
      heroSub: "Portão, grade, escada e estrutura metálica sob medida — feito na oficina, instalado na sua casa.",
      produtosTitulo: "Nossos serviços, sob medida.",
      produtosSub: "Serviço de serralheria com solda firme e acabamento de verdade — nada de ferro torto nem pintura descascando.",
      passosTitulo: "Do primeiro contato à instalação em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua casa precisa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp, mande as medidas e peça o orçamento sem compromisso." },
        { titulo: "03 · Receba instalado", texto: "A gente fabrica, leva e instala tudo no lugar, com acabamento." }
      ],
      sobreTitulo: "Uma serralheria de bairro, do jeito antigo.",
      sobreTexto: "A {nome} corta, solda e pinta o ferro sob medida, do portão da frente à escada do mezanino. Aqui o serviço é garantido e o acabamento é caprichado.",
      revelacao: ["Não é só ferro.", "É o portão que fecha certo, a grade que protege e a escada que dura — por muitos anos."],
      selos: ["Sob medida", "Solda garantida", "Instalação incluída"],
      heroImg: BASE + "serralheria/hero.webp",
      produtos: [
        { nome: "Portão de ferro", desc: "Portão de correr ou de abrir, sob medida, com pintura e trava.", img: BASE + "serralheria/portao-de-ferro.webp" },
        { nome: "Grade", desc: "Grade de janela, de porta e de sacada, para proteger sem fechar a vista.", img: BASE + "serralheria/grades.webp" },
        { nome: "Escada de ferro", desc: "Escada reta ou caracol, firme e segura, feita para o seu espaço.", img: BASE + "serralheria/escadas-de-ferro.webp" },
        { nome: "Estrutura metálica", desc: "Estrutura para telhado, mezanino e cobertura, calculada e soldada.", img: BASE + "serralheria/estruturas-metalicas.webp" }
      ],
      categorias: [
        { nome: "Portões", img: BASE + "serralheria/portao-de-ferro.webp" },
        { nome: "Grades", img: BASE + "serralheria/grades.webp" },
        { nome: "Escadas", img: BASE + "serralheria/escadas-de-ferro.webp" },
        { nome: "Estruturas", img: BASE + "serralheria/estruturas-metalicas.webp" }
      ],
      beneficios: [
        { titulo: "Feito sob medida", texto: "Cada peça é feita para o seu espaço, nas medidas certas." },
        { titulo: "Solda garantida", texto: "Solda firme e serviço garantido por escrito." },
        { titulo: "Instalação incluída", texto: "A gente fabrica, leva e instala tudo no lugar." },
        { titulo: "Acabamento caprichado", texto: "Pintura e acabamento que duram, sem ferrugem à toa." }
      ],
      faq: [
        { pergunta: "O orçamento é gratuito?", resposta: "Chame no WhatsApp, mande as medidas e receba o orçamento sem compromisso." },
        { pergunta: "Vocês fazem portão sob medida?", resposta: "Sim, portão de correr ou de abrir, feito nas medidas do seu vão." },
        { pergunta: "A instalação está incluída?", resposta: "Sim, a fabricação, o transporte e a instalação estão incluídos." },
        { pergunta: "O serviço tem garantia?", resposta: "Sim, solda e instalação com garantia." }
      ],
      avaliacoes: [
        { nome: "José M.", tempo: "há 2 semanas", texto: "Portão sob medida, fechando certinho e com pintura caprichada." },
        { nome: "Sônia L.", tempo: "há 1 mês", texto: "Grades das janelas ficaram lindas e a casa muito mais segura." },
        { nome: "Carlos A.", tempo: "há 5 dias", texto: "Escada de ferro firme e bem instalada, serviço garantido." }
      ]
    },
    "limpeza": {
      tipo: "servicos",
      heroTitulo: "Sua casa limpa, sem você se preocupar.",
      heroSub: "Limpeza residencial, pós-obra, estofado e vidro com equipe uniformizada e produto certo para cada lugar.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de limpeza com capricho de verdade — nada de pressa nem canto esquecido.",
      passosTitulo: "Do primeiro contato à casa limpa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que a sua casa precisa." },
        { titulo: "02 · Agende", texto: "Chame no WhatsApp e marque o melhor dia e horário para você." },
        { titulo: "03 · Chegue em casa limpa", texto: "A equipe chega com tudo e deixa a casa limpa, cheirosa e em ordem." }
      ],
      sobreTitulo: "Uma equipe de limpeza de confiança.",
      sobreTexto: "A {nome} limpa casa, apartamento e comércio com equipe uniformizada, produto certo para cada superfície e cuidado com os seus móveis.",
      revelacao: ["Não é só limpeza.", "É o chão brilhando, o sofá limpo e a casa cheirosa — sem você levantar um dedo."],
      selos: ["Equipe uniformizada", "Produto certo", "Horário agendado"],
      heroImg: BASE + "limpeza/hero.webp",
      produtos: [
        { nome: "Limpeza residencial", desc: "Limpeza completa da casa: quartos, banheiro, cozinha e sala, com capricho.", img: BASE + "limpeza/limpeza-residencial.webp" },
        { nome: "Limpeza pós-obra", desc: "Depois da obra ou da reforma: pó, resto de tinta e entulho fora, tudo limpo.", img: BASE + "limpeza/limpeza-pos-obra.webp" },
        { nome: "Limpeza de estofado", desc: "Sofá, poltrona e colchão limpos por dentro, tirando mancha, poeira e cheiro.", img: BASE + "limpeza/limpeza-de-estofado.webp" },
        { nome: "Limpeza de vidro", desc: "Janela, espelho e box sem mancha, com brilho de vidro novo.", img: BASE + "limpeza/limpeza-de-vidro.webp" }
      ],
      categorias: [
        { nome: "Residencial", img: BASE + "limpeza/limpeza-residencial.webp" },
        { nome: "Pós-obra", img: BASE + "limpeza/limpeza-pos-obra.webp" },
        { nome: "Estofado", img: BASE + "limpeza/limpeza-de-estofado.webp" },
        { nome: "Vidro", img: BASE + "limpeza/limpeza-de-vidro.webp" }
      ],
      beneficios: [
        { titulo: "Equipe de confiança", texto: "Equipe uniformizada, treinada e de confiança, que cuida da sua casa." },
        { titulo: "Produto certo", texto: "Produto certo para cada superfície, sem manchar móvel nem piso." },
        { titulo: "Horário agendado", texto: "Você marca o dia e o horário que combinam com a sua rotina." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no agendamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "Preciso estar em casa durante a limpeza?", resposta: "Combine no agendamento — a equipe trabalha com você em casa ou com a chave, como preferir." },
        { pergunta: "Vocês trazem o material de limpeza?", resposta: "Sim, a equipe chega com produto e equipamento, é só abrir a porta." },
        { pergunta: "A limpeza pós-obra tira o pó da reforma?", resposta: "Sim, é o serviço certo para depois da obra: pó, resto de tinta e sujeira pesada." },
        { pergunta: "A limpeza de estofado tira mancha?", resposta: "A limpeza profunda tira mancha, poeira e cheiro do sofá e do colchão." }
      ],
      avaliacoes: [
        { nome: "Fernanda C.", tempo: "há 4 dias", texto: "Casa limpa e cheirosa, equipe pontual e de confiança." },
        { nome: "Ricardo S.", tempo: "há 2 semanas", texto: "Pós-obra perfeito, depois da reforma a casa ficou nova." },
        { nome: "Juliana A.", tempo: "há 1 mês", texto: "Sofá limpo como novo, sem mancha e sem cheiro." }
      ]
    },
    "grafica": {
      tipo: "servicos",
      heroTitulo: "Impresso bonito, do cartão ao banner.",
      heroSub: "Cartão de visita, banner, adesivo e panfleto — impressão caprichada, pronta no prazo.",
      produtosTitulo: "Nossos serviços, impressos com qualidade.",
      produtosSub: "Impressão com cor e papel de verdade — nada de cor desbotada nem papel fino.",
      passosTitulo: "Do pedido à impressão em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha o que você precisa imprimir." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp e peça o orçamento sem compromisso." },
        { titulo: "03 · Retire ou receba", texto: "Busque na gráfica ou receba no endereço combinado." }
      ],
      sobreTitulo: "Uma gráfica de bairro, do jeito antigo.",
      sobreTexto: "A {nome} imprime cartão de visita, banner, adesivo e panfleto com cor viva e acabamento caprichado, no prazo combinado.",
      revelacao: ["Não é só impressão.", "É o cartão na mão do cliente, o banner na rua e o nome da empresa em todo lugar."],
      selos: ["Cor viva", "Acabamento caprichado", "Prazo combinado"],
      heroImg: BASE + "grafica/hero.webp",
      produtos: [
        { nome: "Cartão de visita", desc: "Cartão bonito e legível, que o cliente guarda e lembra de você.", img: BASE + "grafica/cartao-de-visita.webp" },
        { nome: "Banner", desc: "Banner grande e colorido, para a fachada, a feira ou o evento.", img: BASE + "grafica/banners.webp" },
        { nome: "Adesivo", desc: "Adesivo resistente, para embalagem, vitrine ou carro.", img: BASE + "grafica/adesivos.webp" },
        { nome: "Panfleto", desc: "Panfleto com a oferta clara, para entregar no bairro e na feira.", img: BASE + "grafica/panfletos.webp" }
      ],
      categorias: [
        { nome: "Cartões", img: BASE + "grafica/cartao-de-visita.webp" },
        { nome: "Banners", img: BASE + "grafica/banners.webp" },
        { nome: "Adesivos", img: BASE + "grafica/adesivos.webp" },
        { nome: "Panfletos", img: BASE + "grafica/panfletos.webp" }
      ],
      beneficios: [
        { titulo: "Cor viva", texto: "Impressão com cor viva, sem desbotar." },
        { titulo: "Acabamento caprichado", texto: "Corte e acabamento feitos com capricho." },
        { titulo: "Prazo combinado", texto: "Prazo combinado antes de começar, sem surpresa." },
        { titulo: "Quantidade do seu jeito", texto: "Do pouco ao muito, na quantidade que você precisa." }
      ],
      faq: [
        { pergunta: "Vocês fazem a arte ou só imprimem?", resposta: "A gente imprime e também ajuda com a arte — chame no WhatsApp e conte o que precisa." },
        { pergunta: "Qual a quantidade mínima?", resposta: "Depende do material — chame no WhatsApp que a gente confirma." },
        { pergunta: "Em quanto tempo fica pronto?", resposta: "O prazo é combinado no orçamento, antes de imprimir." },
        { pergunta: "Vocês entregam?", resposta: "Sim, retire na gráfica ou receba no endereço combinado." }
      ],
      avaliacoes: [
        { nome: "Márcio N.", tempo: "há 3 dias", texto: "Cartão com cor viva e papel bom, ficou profissional." },
        { nome: "Tatiane E.", tempo: "há 2 semanas", texto: "Banner grande e colorido, chegou no prazo para a feira." },
        { nome: "José R.", tempo: "há 1 mês", texto: "Panfleto bem impresso, distribui no bairro e trouxe cliente." }
      ]
    },
    "autoescola": {
      tipo: "servicos",
      heroTitulo: "Sua CNH, do começo ao fim.",
      heroSub: "Aula teórica, aula prática e prova com instrutor paciente — da primeira habilitação à renovação.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de autoescola com instrutor paciente e carro em dia — nada de pressa nem aula cancelada.",
      passosTitulo: "Do primeiro contato à CNH em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha: primeira habilitação, renovação ou aula avulsa." },
        { titulo: "02 · Matricule-se", texto: "Chame no WhatsApp e faça a matrícula com os documentos." },
        { titulo: "03 · Dirija", texto: "Faça as aulas com o instrutor e saia daqui habilitado." }
      ],
      sobreTitulo: "Uma autoescola de bairro, do jeito antigo.",
      sobreTexto: "A {nome} ensina a dirigir com calma e paciência, do primeiro dia na sala de aula até a prova. Aqui o instrutor explica tudo, o carro está em dia e ninguém é deixado para trás.",
      revelacao: ["Não é só aula.", "É a primeira volta no quarteirão, a prova passada e a liberdade de dirigir — para sempre."],
      selos: ["Instrutor paciente", "Carro em dia", "Horário flexível"],
      heroImg: BASE + "autoescola/hero.webp",
      produtos: [
        { nome: "Aulas teóricas", desc: "Legislação, direção defensiva e primeiros socorros, com professor que explica de verdade.", img: BASE + "autoescola/aulas-teoricas.webp" },
        { nome: "Aulas práticas", desc: "Aula de direção com instrutor paciente, no carro da autoescola, no seu ritmo.", img: BASE + "autoescola/aulas-praticas.webp" },
        { nome: "CNH primeira habilitação", desc: "Do exame médico à prova prática, a gente acompanha você em cada etapa.", img: BASE + "autoescola/cnh-primeira-habilitacao.webp" },
        { nome: "Renovação de CNH", desc: "Renovação com exame médico e orientação para não perder o prazo.", img: BASE + "autoescola/renovacao-de-cnh.webp" }
      ],
      categorias: [
        { nome: "Teóricas", img: BASE + "autoescola/aulas-teoricas.webp" },
        { nome: "Práticas", img: BASE + "autoescola/aulas-praticas.webp" },
        { nome: "1ª habilitação", img: BASE + "autoescola/cnh-primeira-habilitacao.webp" },
        { nome: "Renovação", img: BASE + "autoescola/renovacao-de-cnh.webp" }
      ],
      beneficios: [
        { titulo: "Instrutor paciente", texto: "Instrutor que explica com calma, sem pressa e sem bronca." },
        { titulo: "Carro em dia", texto: "Carro da autoescola revisado e em dia, pronto para a aula e para a prova." },
        { titulo: "Horário flexível", texto: "Aula no horário que cabe na sua rotina, de manhã, à tarde ou à noite." },
        { titulo: "Acompanhamento completo", texto: "Do exame médico à prova, a gente acompanha cada etapa com você." }
      ],
      faq: [
        { pergunta: "Quais documentos preciso para me matricular?", resposta: "Chame no WhatsApp que a gente passa a lista completa de documentos." },
        { pergunta: "Nunca dirigi, consigo aprender?", resposta: "Sim, o instrutor começa do zero, no seu ritmo, com paciência." },
        { pergunta: "Como funciona a renovação da CNH?", resposta: "A gente orienta o exame médico e o processo todo — chame no WhatsApp." },
        { pergunta: "Posso marcar aula avulsa?", resposta: "Sim, aula avulsa para treinar antes da prova ou para perder o medo de dirigir." }
      ],
      avaliacoes: [
        { nome: "Lucas F.", tempo: "há 1 semana", texto: "Passei de primeira, instrutor paciente e aula no meu ritmo." },
        { nome: "Patrícia S.", tempo: "há 3 semanas", texto: "Renovei a CNH sem dor de cabeça, me orientaram em tudo." },
        { nome: "Gabriel T.", tempo: "há 1 mês", texto: "Nunca tinha dirigido e aprendi com calma, recomendo demais." }
      ]
    },
    "escola de idiomas": {
      tipo: "servicos",
      heroTitulo: "Fale outra língua, abra o mundo.",
      heroSub: "Inglês, espanhol e francês com professor de verdade — na sala de aula ou online, no seu ritmo.",
      produtosTitulo: "Nossos cursos, do seu jeito.",
      produtosSub: "Curso de idioma com professor de verdade — nada de aplicativo sozinho nem aula gravada sem ninguém.",
      passosTitulo: "Do primeiro contato à primeira conversa em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os cursos e escolha o idioma e o nível para começar." },
        { titulo: "02 · Matricule-se", texto: "Chame no WhatsApp e faça a matrícula, presencial ou online." },
        { titulo: "03 · Fale", texto: "Comece as aulas e fale desde o primeiro dia, sem medo de errar." }
      ],
      sobreTitulo: "Uma escola de idiomas de bairro, do jeito antigo.",
      sobreTexto: "A {nome} ensina inglês, espanhol e francês com turma pequena, professor que conhece cada aluno e aula com conversa de verdade. Aqui ninguém decora sozinho: todo mundo fala desde o primeiro dia.",
      revelacao: ["Não é só aula.", "É a primeira frase sem travar, a viagem sem medo e o emprego que pedia o idioma."],
      selos: ["Turma pequena", "Professor de verdade", "Presencial e online"],
      heroImg: BASE + "escola-de-idiomas/hero.webp",
      produtos: [
        { nome: "Inglês", desc: "Do básico ao avançado, com conversação desde o primeiro dia.", img: BASE + "escola-de-idiomas/ingles.webp" },
        { nome: "Espanhol", desc: "Espanhol para viagem, trabalho e prova, com professor que explica de verdade.", img: BASE + "escola-de-idiomas/espanhol.webp" },
        { nome: "Francês", desc: "Francês com pronúncia certa e cultura, do básico à conversação.", img: BASE + "escola-de-idiomas/frances.webp" },
        { nome: "Aula online", desc: "Aula ao vivo pelo computador, com professor de verdade, no horário que cabe na sua rotina.", img: BASE + "escola-de-idiomas/aulas-online.webp" }
      ],
      categorias: [
        { nome: "Inglês", img: BASE + "escola-de-idiomas/ingles.webp" },
        { nome: "Espanhol", img: BASE + "escola-de-idiomas/espanhol.webp" },
        { nome: "Francês", img: BASE + "escola-de-idiomas/frances.webp" },
        { nome: "Online", img: BASE + "escola-de-idiomas/aulas-online.webp" }
      ],
      beneficios: [
        { titulo: "Turma pequena", texto: "Turma pequena, todo mundo fala e o professor conhece cada aluno." },
        { titulo: "Professor de verdade", texto: "Aula com professor de verdade, ao vivo, que corrige e incentiva." },
        { titulo: "Presencial e online", texto: "Na sala de aula ou pelo computador, no horário que cabe na sua rotina." },
        { titulo: "Conversação desde o dia 1", texto: "Ninguém decora sozinho: a conversa começa no primeiro dia." }
      ],
      faq: [
        { pergunta: "Nunca estudei o idioma, posso começar do zero?", resposta: "Sim, tem turma de iniciante para quem nunca estudou o idioma." },
        { pergunta: "A aula online é ao vivo?", resposta: "Sim, aula ao vivo com professor de verdade, pelo computador." },
        { pergunta: "Como sei o meu nível?", resposta: "Chame no WhatsApp e faça uma avaliação de nível sem compromisso." },
        { pergunta: "Tem certificado no fim do curso?", resposta: "Pergunte no WhatsApp sobre o certificado do seu curso e nível." }
      ],
      avaliacoes: [
        { nome: "Amanda P.", tempo: "há 2 semanas", texto: "Comecei do zero no inglês e já estou conversando, professor ótimo." },
        { nome: "Thiago R.", tempo: "há 1 mês", texto: "Aula online no meu horário, sem sair de casa, e com professor de verdade." },
        { nome: "Beatriz L.", tempo: "há 3 dias", texto: "O espanhol aqui é com conversa de verdade, aprendi rápido." }
      ]
    },
    "transporte": {
      tipo: "servicos",
      heroTitulo: "Sua mudança e sua carga no destino certo.",
      heroSub: "Mudança residencial, frete e transporte de carga com caminhão próprio e equipe que carrega com cuidado.",
      produtosTitulo: "Nossos serviços, do seu jeito.",
      produtosSub: "Serviço de transporte com caminhão próprio e cuidado de verdade — nada de atraso nem carga batida.",
      passosTitulo: "Do primeiro contato à entrega em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Veja os serviços e escolha: mudança, frete, carga ou entrega expressa." },
        { titulo: "02 · Peça o orçamento", texto: "Chame no WhatsApp, conte a origem e o destino e peça o orçamento sem compromisso." },
        { titulo: "03 · Receba", texto: "A equipe carrega, transporta e entrega tudo no lugar combinado." }
      ],
      sobreTitulo: "Um transporte de confiança, do bairro para onde precisar.",
      sobreTexto: "A {nome} faz mudança, frete e transporte de carga com caminhão próprio, equipe treinada e cuidado com cada caixa e cada móvel.",
      revelacao: ["Não é só frete.", "É o sofá inteiro, a caixa certa e a entrega no prazo — sem susto no caminho."],
      selos: ["Caminhão próprio", "Equipe treinada", "Entrega no prazo"],
      heroImg: BASE + "transporte/hero.webp",
      produtos: [
        { nome: "Mudança residencial", desc: "Mudança completa: a equipe embala, carrega, transporta e descarrega tudo.", img: BASE + "transporte/mudanca-residencial.webp" },
        { nome: "Frete", desc: "Frete de móvel, eletrodoméstico e material, com caminhão do tamanho certo.", img: BASE + "transporte/fretes.webp" },
        { nome: "Transporte de carga", desc: "Carga para comércio e indústria, com nota e entrega no prazo combinado.", img: BASE + "transporte/transporte-de-carga.webp" },
        { nome: "Entrega expressa", desc: "Entrega rápida no mesmo dia, para encomenda que não pode esperar.", img: BASE + "transporte/entrega-expressa.webp" }
      ],
      categorias: [
        { nome: "Mudanças", img: BASE + "transporte/mudanca-residencial.webp" },
        { nome: "Fretes", img: BASE + "transporte/fretes.webp" },
        { nome: "Cargas", img: BASE + "transporte/transporte-de-carga.webp" },
        { nome: "Expressa", img: BASE + "transporte/entrega-expressa.webp" }
      ],
      beneficios: [
        { titulo: "Caminhão próprio", texto: "Caminhão próprio, do tamanho certo para a sua mudança ou carga." },
        { titulo: "Equipe que carrega com cuidado", texto: "Equipe treinada que embala e carrega sem bater móvel nem caixa." },
        { titulo: "Entrega no prazo", texto: "Prazo combinado antes de sair, sem atraso e sem desculpa." },
        { titulo: "Preço combinado antes", texto: "O valor é combinado no orçamento, sem surpresa na hora de pagar." }
      ],
      faq: [
        { pergunta: "O orçamento é gratuito?", resposta: "Chame no WhatsApp, conte a origem e o destino e receba o orçamento sem compromisso." },
        { pergunta: "Vocês embalam os móveis da mudança?", resposta: "Sim, a equipe embala, carrega, transporta e descarrega tudo." },
        { pergunta: "Fazem frete para outra cidade?", resposta: "Chame no WhatsApp com a origem e o destino que a gente confirma." },
        { pergunta: "A entrega expressa é no mesmo dia?", resposta: "Depende da distância e do horário — combine no WhatsApp antes de fechar." }
      ],
      avaliacoes: [
        { nome: "André C.", tempo: "há 1 semana", texto: "Mudança completa, equipe cuidadosa e tudo chegou inteiro." },
        { nome: "Mariana V.", tempo: "há 2 semanas", texto: "Frete no prazo, preço combinado antes, sem surpresa." },
        { nome: "Roberto D.", tempo: "há 1 mês", texto: "Entrega expressa no mesmo dia, salvou minha encomenda." }
      ]
    },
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
     1) chave exata; 2) apelido exato; 3) trecho de até 3 palavras do
     texto que seja chave do catálogo ou apelido (o trecho mais longo
     ganha: "material de construção" -> material de construcao e não
     construcao; "pet shop do zé" -> pet shop). Fora disso, null. */
  function resolver(texto) {
    var t = norm(texto);
    if (!t) return null;
    if (CONTEUDO_NICHO[t]) return t;
    if (ALIASES[t]) return ALIASES[t];
    var palavras = t.split(" ");
    for (var n = 3; n >= 1; n--) {
      for (var i = 0; i + n <= palavras.length; i++) {
        var p = palavras.slice(i, i + n).join(" ");
        if (CONTEUDO_NICHO[p]) return p;
        if (ALIASES[p]) return ALIASES[p];
      }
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
