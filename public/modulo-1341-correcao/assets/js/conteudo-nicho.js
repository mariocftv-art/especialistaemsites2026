/* Conteúdo por nicho — Módulo 1341
   A ficha guarda só nome, ramo, WhatsApp e horários. O CONTEÚDO (textos
   e fotos) vem daqui, pelo ramo: quando a pessoa muda o ramo na ficha,
   a prévia inteira muda — textos E fotos — ao carregar a página.
   Ramo fora do catálogo cai no conteúdo da padaria (demo padrão), mas
   nome, ramo, WhatsApp e horários continuam vindo da ficha.
   Chave = ramo normalizado (minúsculo, sem acento). */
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
      ]
    },
    "tecnico em seguranca": {
      heroTitulo: "Proteção instalada, monitorada e garantida.",
      heroSub: "Projeto de segurança completo: câmeras, alarme, cerca e controle de acesso.",
      produtosTitulo: "Serviços de segurança para casa e empresa.",
      produtosSub: "Serviço com foto de verdade — nada de bloco de cor nem ícone genérico.",
      passosTitulo: "Do pedido à proteção em 3 passos.",
      passos: [
        { titulo: "01 · Escolha", texto: "Diga o que precisa proteger: casa, loja ou empresa." },
        { titulo: "02 · Peça", texto: "Chame no WhatsApp e agende a visita técnica." },
        { titulo: "03 · Protegido", texto: "Instalação, configuração e monitoramento funcionando." }
      ],
      sobreTitulo: "Um técnico de segurança que cuida de tudo.",
      sobreTexto: "A {nome} faz o projeto, instala e deixa o monitoramento funcionando, com suporte sempre que precisar.",
      revelacao: ["Não é só equipamento.", "É o projeto certo, a instalação limpa e o monitoramento ligado — sempre."],
      selos: ["Projeto completo", "Monitoramento", "Suporte sempre"],
      heroImg: BASE + "tecnico-seguranca/hero.webp",
      produtos: [
        { nome: "Instalação de câmeras", desc: "Câmeras no lugar certo, com imagem nítida e gravação.", img: BASE + "tecnico-seguranca/instalacao-de-cameras.webp" },
        { nome: "Alarme monitorado", desc: "Alarme ligado ao monitoramento, 24 horas por dia.", img: BASE + "tecnico-seguranca/alarme-monitorado.webp" },
        { nome: "Cerca elétrica", desc: "Cerca instalada e testada, com aviso de segurança.", img: BASE + "tecnico-seguranca/cerca-eletrica.webp" },
        { nome: "Controle de acesso", desc: "Porta e portão com senha, cartão ou digital.", img: BASE + "tecnico-seguranca/controle-de-acesso.webp" }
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
      ]
    }
  };

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
  }

  function aplicar() {
    var f = (window.FICHA_1341 && window.FICHA_1341.ler()) || {};
    var c = CONTEUDO_NICHO[norm(f.ramo)] || CONTEUDO_NICHO["padaria"];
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
      "produto-4-desc": c.produtos[3].desc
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
      "produto-4": { src: c.produtos[3].img, alt: "Foto de " + c.produtos[3].nome }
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
  document.addEventListener("DOMContentLoaded", aplicar);
})();
