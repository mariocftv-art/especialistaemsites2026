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
      ]
    },
    "eletronicos": {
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
      ]
    },
    "celulares": {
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
      ]
    },
    "eletricista": {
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
      ]
    },
    "seguranca": {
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
      ]
    },
    "mercadinho": {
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
      ]
    },
    "informatica": {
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
      ]
    },
    "confeitaria": {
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
      ]
    },
    "mercado": {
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
      ]
    },
    "restaurante": {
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
      ]
    },
    "lanchonete": {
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
      ]
    },
    "pizzaria": {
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
      ]
    },
    "acougue": {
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
      ]
    },
    "hortifruti": {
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
      ]
    },
    "sorveteria": {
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
      ]
    },
    "marmitaria": {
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
      "categoria-4-nome": c.categorias[3].nome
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
      "categoria-4": { src: c.categorias[3].img, alt: "Foto de " + c.categorias[3].nome }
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
  }

  window.CONTEUDO_NICHO = CONTEUDO_NICHO;
  window.RESOLVER_CHAVE = resolverChave;
  window.RESOLVER_TEXTO = resolver;
  document.addEventListener("DOMContentLoaded", aplicar);
})();
