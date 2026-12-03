# Constrói lote7.json (estilos 0265–0414, zero Apples neste intervalo)
# a partir do catalogo-1341.json + tokens.json oficiais do Codecrate
# (baixados em /tmp/lote7/).
# Mesmo método do build_lote5.py — regras derivadas do lote 2 (conferidas no 0056 Superr):
# - layout: atribuído por julgamento estrutural (família piloto mais próxima)
# - raio + display: herdados da família piloto (como no lote 2)
# - bg = surface.canvas; bg2 = surface.surface-tint
# - acento = cor mais saturada da paleta; texto = tinta mais escura (não preto puro)
# - acento_texto = carvão mais escuro; texto2 = cinza médio da paleta ou #737373
# - borda = bg2 misturado 8% em direção ao texto
# - guarda de luminosidade do acento (lum>0.08), que corrigiu o Frame.io 0102
# Acertos de método do lote 6 (levar para os próximos lotes):
# - STRICT_BRAND estendida (chord, chartreuse, fountain, highlighter,
#   volt, tangerine, hot-pink): corrige o acento de 0225, 0228, 0229, 0250,
#   0255 e 0258, que caía para a cor do texto ou para uma lavagem.
#   ('teal' NÃO entra: o OLIPOP 0229 já casa por 'fountain', e 'teal'
#   faria o Craft 0247 pegar o verde-quieto de dados #0e634f em vez do
#   verde de ação #26d862.)
# - Lote 7: + 'reactor' (Aaru 0305), 'ember-red' (Giga 0335),
#   'hot-magenta' (beehiiv 0386), 'vivid-teal' (Zoox 0378), 'amber-tag'
#   (mishmash 0284), 'buy-green' (FRANKY'S 0328), 'cobalt-ink'
#   (Sackville 0275), 'aubergine' (Udemy 0278), 'phosphor' (Oxide 0343)
#   — 9 acentos que caíam para a cor do texto/branco. Nomes ESPECÍFICOS,
#   não genéricos: 'ember'/'amber'/'magenta'/'marquee'/'cobalt'/'teal'
#   aparecem em dezenas de tokens decorativos, de dados ou de lavagem
#   neste lote (ex.: xAI 0276 ember é bolinha de semáforo; Axiom 0311
#   ember diz "Do not promote"; Dia 0298 marquee é gradiente) e mudariam
#   acentos certos. Simulado antes de aplicar: cada nome novo muda SÓ o
#   estilo alvo, zero efeito colateral. ('cobalt' genérico mudaria também
#   o Airtable 0326 para #1b61c9 — o token diz "Do not promote it to the
#   primary CTA color", e a capa mostra os botões pretos; o pêssego
#   #fcab79 fica como destaque quente do mockup.)
# - veto de lavagem por NOME (wash/mist/tint), não por descrição: "wash for
#   highlight" é texto-padrão do Codecrate e está na descrição do acento
#   verdadeiro (0237, 0241, 0228); o veto por descrição os matava.
# - desempate do acento: maior saturação, depois menor luminosidade
#   (0237 empatava electric-blue com chartreuse #ffff00).
# - bg escuro aceita preto puro quando o token se descreve como "page
#   canvas" / "dominant background" (Promova 0250 saía cinza #595959).
import json, math, os, colorsys

BASE = os.path.dirname(os.path.abspath(__file__))
CAT = json.load(open(os.path.join(BASE, 'catalogo-1341.json')))
L7 = CAT[264:414]  # 0265-0414, zero Apples neste intervalo

LAYOUTS = {
    '0265': 'structured',
    '0266': 'dimension',
    '0267': 'raycast',
    '0268': 'linear',
    '0269': 'agence',
    '0270': 'dimension',
    '0271': 'dimension',
    '0272': 'linear',
    '0273': 'structured',
    '0274': 'linear',
    '0275': 'structured',
    '0276': 'agence',
    '0277': 'structured',
    '0278': 'oryzo',
    '0279': 'raycast',
    '0280': 'dimension',
    '0281': 'oryzo',
    '0282': 'structured',
    '0283': 'structured',
    '0284': 'dimension',
    '0285': 'oryzo',
    '0286': 'teenage',
    '0287': 'dimension',
    '0288': 'teenage',
    '0289': 'linear',
    '0290': 'teenage',
    '0291': 'agence',
    '0292': 'structured',
    '0293': 'teenage',
    '0294': 'linear',
    '0295': 'raycast',
    '0296': 'dimension',
    '0297': 'structured',
    '0298': 'agence',
    '0299': 'agence',
    '0300': 'linear',
    '0301': 'dimension',
    '0302': 'dimension',
    '0303': 'wise',
    '0304': 'hyer',
    '0305': 'raycast',
    '0306': 'linear',
    '0307': 'dimension',
    '0308': 'dimension',
    '0309': 'oryzo',
    '0310': 'seline',
    '0311': 'seline',
    '0312': 'agence',
    '0313': 'seline',
    '0314': 'structured',
    '0315': 'linear',
    '0316': 'linear',
    '0317': 'seline',
    '0318': 'agence',
    '0319': 'teenage',
    '0320': 'structured',
    '0321': 'teenage',
    '0322': 'dimension',
    '0323': 'structured',
    '0324': 'linear',
    '0325': 'structured',
    '0326': 'seline',
    '0327': 'structured',
    '0328': 'dimension',
    '0329': 'structured',
    '0330': 'structured',
    '0331': 'agence',
    '0332': 'oryzo',
    '0333': 'structured',
    '0334': 'dimension',
    '0335': 'hyer',
    '0336': 'agence',
    '0337': 'dimension',
    '0338': 'linear',
    '0339': 'teenage',
    '0340': 'seline',
    '0341': 'structured',
    '0342': 'dimension',
    '0343': 'raycast',
    '0344': 'hyer',
    '0345': 'structured',
    '0346': 'raycast',
    '0347': 'dimension',
    '0348': 'seline',
    '0349': 'agence',
    '0350': 'seline',
    '0351': 'agence',
    '0352': 'hyer',
    '0353': 'oryzo',
    '0354': 'agence',
    '0355': 'agence',
    '0356': 'dimension',
    '0357': 'oryzo',
    '0358': 'dimension',
    '0359': 'structured',
    '0360': 'dimension',
    '0361': 'linear',
    '0362': 'linear',
    '0363': 'oryzo',
    '0364': 'wise',
    '0365': 'teenage',
    '0366': 'oryzo',
    '0367': 'dimension',
    '0368': 'seline',
    '0369': 'dimension',
    '0370': 'linear',
    '0371': 'agence',
    '0372': 'wise',
    '0373': 'teenage',
    '0374': 'linear',
    '0375': 'teenage',
    '0376': 'structured',
    '0377': 'dimension',
    '0378': 'hyer',
    '0379': 'dimension',
    '0380': 'teenage',
    '0381': 'oryzo',
    '0382': 'dimension',
    '0383': 'structured',
    '0384': 'agence',
    '0385': 'dimension',
    '0386': 'linear',
    '0387': 'dimension',
    '0388': 'linear',
    '0389': 'hyer',
    '0390': 'dimension',
    '0391': 'teenage',
    '0392': 'dimension',
    '0393': 'raycast',
    '0394': 'teenage',
    '0395': 'wise',
    '0396': 'linear',
    '0397': 'dimension',
    '0398': 'seline',
    '0399': 'dimension',
    '0400': 'structured',
    '0401': 'dimension',
    '0402': 'teenage',
    '0403': 'teenage',
    '0404': 'dimension',
    '0405': 'teenage',
    '0406': 'dimension',
    '0407': 'oryzo',
    '0408': 'agence',
    '0409': 'structured',
    '0410': 'agence',
    '0411': 'wise',
    '0412': 'hyer',
    '0413': 'dimension',
    '0414': 'linear',
}

# raio + display herdados do piloto (conferido: lote 2 usa 1 raio/display por layout)
PILOTO = {
    'teenage': ('0px', "'Inter', system-ui, sans-serif"),
    'agence': ('9999px', "'Archivo Black', 'Arial Black', sans-serif"),
    'oryzo': ('12px', "'Inter', system-ui, sans-serif"),
    'seline': ('10px', "'Inter Tight', 'Inter', system-ui, sans-serif"),
    'wise': ('28px', "'Inter', system-ui, sans-serif"),
    'raycast': ('16px', "'Inter', system-ui, sans-serif"),
    'linear': ('12px', "'Inter', system-ui, sans-serif"),
    'structured': ('9px', "'Playfair Display', Georgia, serif"),
    'hyer': ('1000px', "'Helvetica Neue', 'Inter', system-ui, sans-serif"),
    'dimension': ('24px', "'DM Sans', 'Inter', system-ui, sans-serif"),
}

TEXTOS = {
    '0265': ('Sala branca de galeria com objetos flutuando no vazio: papel quente, tinta preta e silêncio como decoração.',
             'Branco de galeria com objetos flutuando.',
             'Pão fresco, na galeria em silêncio.',
             'Branco de galeria com objetos flutuando: o pão em destaque e o pedido em um toque.'),
    '0266': ('Manhã ensolarada de mercado sobre branco puro: telefones lado a lado com gráficos coloridos e um laranja vivo puxando o olhar.',
             'Branco de mercado com laranja vivo e verde fresco.',
             'Pão fresco, no mercado ensolarado.',
             'Branco de mercado com laranja vivo: o pão em destaque e o pedido em um toque.'),
    '0267': ('Câmara escura quase preta com uma só linha de brasa terrosa: botões pílula vazados e tipo em caixa alta flutuando no vazio.',
             'Preto de vazio com brasa terrosa só.',
             'Pão fresco, na câmara escura.',
             'Preto de vazio com brasa terrosa: o pão em destaque e o pedido em um toque.'),
    '0268': ('Palco de suporte à meia-noite: preto profundo, painéis de carvão e telas de atendimento brilhando na parte de baixo.',
             'Preto de console com telas de atendimento.',
             'Pão fresco, no console de suporte.',
             'Preto de console com telas brilhando: o pão em destaque e o pedido em um toque.'),
    '0269': ('Gazeta de viagem em papel quente: um letreiro gigante preto tomando a tela e uma foto de casa tropical embaixo.',
             'Letreiro gigante preto com foto tropical.',
             'Pão fresco, na gazeta de viagem.',
             'Letreiro gigante com foto tropical: o pão em destaque e o pedido em um toque.'),
    '0270': ('Ateliê quente de aveia sob luz suave: foto do anel em tela cheia, creme, carvão e tipo elegante em itálico.',
             'Creme de ateliê com foto do anel em tela cheia.',
             'Pão fresco, no ateliê de aveia.',
             'Creme de ateliê com foto em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0271': ('Díptico de creme e vazio preto: de um lado o vídeo com o cachorro no estúdio, do outro o acesso em botões claros.',
             'Creme e preto em díptico com vídeo em destaque.',
             'Pão fresco, no díptico de cinema.',
             'Creme e preto em díptico: o pão em destaque e o pedido em um toque.'),
    '0272': ('Centro de comando em veludo preto: tipo branca gigante, um azul claro aceso no botão e três pastéis brilhando no escuro.',
             'Preto de comando com pastéis acesos.',
             'Pão fresco, no centro de comando.',
             'Preto de comando com azul aceso: o pão em destaque e o pedido em um toque.'),
    '0273': ('Estúdio criativo ao sol: herói amarelo-sol com serifada escura e painéis brancos de trabalho embaixo.',
             'Amarelo-sol com serifada escura.',
             'Pão fresco, no estúdio ao sol.',
             'Amarelo-sol com serifada escura: o pão em destaque e o pedido em um toque.'),
    '0274': ('Console de satélite à meia-noite: preto total com o mapa brilhando como instrumento aceso no meio da tela.',
             'Preto de console com mapa brilhando.',
             'Pão fresco, no console de mapas.',
             'Preto de console com mapa aceso: o pão em destaque e o pedido em um toque.'),
    '0275': ('Zine editorial em papel creme: ilustração azul-cobalto desenhada à mão de um lado e uma pergunta gigante em azul do outro.',
             'Creme de zine com azul-cobalto desenhado.',
             'Pão fresco, no zine azul.',
             'Creme de zine com azul-cobalto: o pão em destaque e o pedido em um toque.'),
    '0276': ('Laboratório em branco quente: manchetes enormes em preto, respiro generoso e uma pílula preta como único botão.',
             'Branco quente com manchete gigante preta.',
             'Pão fresco, no laboratório branco.',
             'Branco quente com manchete gigante: o pão em destaque e o pedido em um toque.'),
    '0277': ('Ateliê de livro de receitas em papel creme: serifada elegante, marrom quase preto e a capa verde do livro em destaque.',
             'Creme de livro de receitas com serifada.',
             'Pão fresco, no livro de receitas.',
             'Creme de livro de receitas: o pão em destaque e o pedido em um toque.'),
    '0278': ('Quadro branco de sala de aula: branco calmo, cartões com objetos coloridos em três dimensões e um violeta com laranja só.',
             'Branco de sala de aula com violeta e laranja.',
             'Pão fresco, na sala de aula.',
             'Branco de sala de aula com violeta: o pão em destaque e o pedido em um toque.'),
    '0279': ('Oficina de terminal em azul-noite: preto profundo, tipo branca gigante e um verde elétrico aceso no título e no código.',
             'Azul-noite de terminal com verde elétrico.',
             'Pão fresco, na oficina de terminal.',
             'Azul-noite com verde elétrico: o pão em destaque e o pedido em um toque.'),
    '0280': ('Cozinha quente de domingo de manhã: creme, batedeira bege, bolo de aniversário e serifada escura com um botão coral.',
             'Creme de cozinha com coral e bolo.',
             'Pão fresco, na cozinha de domingo.',
             'Creme de cozinha com coral: o pão em destaque e o pedido em um toque.'),
    '0281': ('Parede de galeria em branco silencioso: ícone azul flutuando no centro e um só azul vivo puxando o olhar.',
             'Branco de galeria com azul vivo só.',
             'Pão fresco, na galeria branca.',
             'Branco de galeria com azul vivo: o pão em destaque e o pedido em um toque.'),
    '0282': ('Diário de campo ao entardecer: painel verde-oliva com serifada itálica em verde-claro e cartões de painel em branco.',
             'Verde-oliva editorial com serifada itálica.',
             'Pão fresco, no diário de campo.',
             'Verde-oliva com serifada itálica: o pão em destaque e o pedido em um toque.'),
    '0283': ('Clínica quente em creme: círculos coloridos de rosa, verde e laranja, rostos sorrindo e serifada escura no centro.',
             'Creme de clínica com círculos coloridos.',
             'Pão fresco, na clínica quente.',
             'Creme de clínica com círculos coloridos: o pão em destaque e o pedido em um toque.'),
    '0284': ('Loja de papelaria em preto e branco: foto de agendas coloridas e anel em destaque, com a cor toda na fotografia.',
             'Preto e branco de papelaria com foto colorida.',
             'Pão fresco, na papelaria.',
             'Preto e branco com foto colorida: o pão em destaque e o pedido em um toque.'),
    '0285': ('Papel de desenho em branco quente: manchetes pretas enormes e centralizadas, com um só violeta elétrico aceso.',
             'Branco quente com violeta elétrico só.',
             'Pão fresco, no papel de desenho.',
             'Branco quente com violeta elétrico: o pão em destaque e o pedido em um toque.'),
    '0286': ('Painel azul-marinho de lançamento: coelho astronauta em foguete, estrelas laranja e um botão laranja aceso.',
             'Azul-marinho espacial com coelho em foguete.',
             'Pão fresco, na órbita do coelho.',
             'Azul-marinho espacial com laranja: o pão em destaque e o pedido em um toque.'),
    '0287': ('Arquivo de arquitetura à luz de vela: foto escura de prédio em tela cheia sobre creme quente e uma linha branca de tipo flutuando.',
             'Creme de arquivo com foto escura em tela cheia.',
             'Pão fresco, no arquivo de arquitetura.',
             'Creme de arquivo com foto escura: o pão em destaque e o pedido em um toque.'),
    '0288': ('Mesa ensolarada de cartas: painéis brancos arredondados, tipo gigante em violeta e salmão e um botão rosa de trinta dias.',
             'Branco de cartas com violeta e salmão.',
             'Pão fresco, na mesa de cartas.',
             'Branco de cartas com violeta e salmão: o pão em destaque e o pedido em um toque.'),
    '0289': ('Terminal de servidor no escuro: preto quase total, bordas finas esverdeadas e um só botão verde aceso.',
             'Preto de terminal com verde aceso só.',
             'Pão fresco, no terminal escuro.',
             'Preto de terminal com verde aceso: o pão em destaque e o pedido em um toque.'),
    '0290': ('Marca-texto neon sobre verde-lima: tipo branca condensada gigante e uma barra de busca branca no meio do brilho.',
             'Verde-lima neon com tipo branca gigante.',
             'Pão fresco, no neon verde-lima.',
             'Verde-lima neon com tipo gigante: o pão em destaque e o pedido em um toque.'),
    '0291': ('Museu editorial em papel quente: tipo preta gigante em peso leve e fotos de produto em tela cheia fazendo todo o resto.',
             'Papel quente com tipo gigante e foto cheia.',
             'Pão fresco, no museu editorial.',
             'Papel quente com tipo gigante: o pão em destaque e o pedido em um toque.'),
    '0292': ('Pôr do sol editorial em gradiente: céu azul virando violeta e coral, serifada branca e uma janela de produto flutuando.',
             'Pôr do sol em gradiente com serifada branca.',
             'Pão fresco, no pôr do sol.',
             'Pôr do sol em gradiente: o pão em destaque e o pedido em um toque.'),
    '0293': ('Zine de café em terracota: letreiro preto enorme e saltitante, selo branco de frete grátis e faixas de cor terrosa.',
             'Terracota de zine com letreiro preto gigante.',
             'Pão fresco, no zine de café.',
             'Terracota de zine com letreiro preto: o pão em destaque e o pedido em um toque.'),
    '0294': ('Motor de automação à meia-noite: roxo-preto profundo, um raio de fogo laranja rasgando a tela e tipo branca calma.',
             'Roxo-preto da meia-noite com raio de fogo.',
             'Pão fresco, no motor da meia-noite.',
             'Roxo-preto com raio de fogo: o pão em destaque e o pedido em um toque.'),
    '0295': ('Centro de comando em obsidiana: preto fosco, tipo branca leve e um só sussurro de violeta nas telas de terminal.',
             'Preto obsidiana com violeta sussurrado.',
             'Pão fresco, no comando em obsidiana.',
             'Preto obsidiana com violeta: o pão em destaque e o pedido em um toque.'),
    '0296': ('Monólito geológico em ágata escura: foto circular em tela cheia, tipo branca gigante e um botão laranja brasa.',
             'Ágata escura com laranja brasa.',
             'Pão fresco, no monólito de ágata.',
             'Ágata escura com laranja brasa: o pão em destaque e o pedido em um toque.'),
    '0297': ('Cantinho de leitura em verde-floresta: ilustração de leitora com livros, capas coloridas em fileira e serifada creme.',
             'Verde-floresta de leitura com capas coloridas.',
             'Pão fresco, no cantinho de leitura.',
             'Verde-floresta com capas coloridas: o pão em destaque e o pedido em um toque.'),
    '0298': ('Sala escura de cinema com um rosto gritando: preto total, letreiro branco gigante e um botão branco de baixar.',
             'Preto de cinema com rosto gritando.',
             'Pão fresco, na sala escura de cinema.',
             'Preto de cinema com letreiro branco: o pão em destaque e o pedido em um toque.'),
    '0299': ('Folha de herbário em areia quente: tipo preta gigante sobre o fundo e o verde vivo de uma planta no centro.',
             'Areia quente com tipo preta gigante.',
             'Pão fresco, no herbário de areia.',
             'Areia quente com tipo gigante: o pão em destaque e o pedido em um toque.'),
    '0300': ('Sala de controle atrás de vidro fosco: painéis pretos foscos, tipo leve em branco e telas de agentes em grade.',
             'Preto de sala de controle com grade de telas.',
             'Pão fresco, na sala de controle.',
             'Preto de sala de controle: o pão em destaque e o pedido em um toque.'),
    '0301': ('Museu flutuante de curiosidades: objetos em três dimensões e artefatos impressos flutuando sobre placa cinza.',
             'Cinza de museu com objetos flutuando.',
             'Pão fresco, no museu de curiosidades.',
             'Cinza de museu com objetos flutuando: o pão em destaque e o pedido em um toque.'),
    '0302': ('Boticário antigo ao entardecer: lata verde-oliva gigante com taça de martini sobre preto e serifada dourada de letreiro.',
             'Preto de boticário com lata gigante.',
             'Pão fresco, no boticário antigo.',
             'Preto de boticário com lata gigante: o pão em destaque e o pedido em um toque.'),
    '0303': ('Porto de céu azul sobre papel creme: veleiro, nuvens e um telefone com moedas douradas, tudo em azul-céu e branco.',
             'Creme de porto com azul-céu e veleiro.',
             'Pão fresco, no porto azul.',
             'Creme de porto com azul-céu: o pão em destaque e o pedido em um toque.'),
    '0304': ('Mármore preto cinematográfico: carro desfocado em movimento, vermelho-sinal só no detalhe e data branca no rodapé.',
             'Preto cinematográfico com vermelho-sinal.',
             'Pão fresco, no mármore preto.',
             'Preto cinematográfico com vermelho-sinal: o pão em destaque e o pedido em um toque.'),
    '0305': ('Observatório de partículas à meia-noite: campo de pontos brancos sobre preto puro e uma faixa amarela fina no topo.',
             'Preto de observatório com campo de partículas.',
             'Pão fresco, no observatório da meia-noite.',
             'Preto de observatório com partículas: o pão em destaque e o pedido em um toque.'),
    '0306': ('Prancheta de arquitetura em preto e branco: painel escuro com manchete branca e um documento claro ao lado, com lima elétrico.',
             'Preto e branco de prancheta com lima elétrico.',
             'Pão fresco, na prancheta de arquitetura.',
             'Preto e branco com lima elétrico: o pão em destaque e o pedido em um toque.'),
    '0307': ('Boticário clínico sob luz verde-água: corpo humano em malha luminosa, frasco branco com tampa menta e bolhas de fundo.',
             'Verde-água clínico com frasco em destaque.',
             'Pão fresco, no boticário clínico.',
             'Verde-água clínico com menta: o pão em destaque e o pedido em um toque.'),
    '0308': ('Vitrine de museu para couro artesanal: fotos grandes de mãos com carteiras, papel branco e uma faixa cinza de liquidação.',
             'Branco de vitrine com foto de couro.',
             'Pão fresco, na vitrine de couro.',
             'Branco de vitrine com foto de couro: o pão em destaque e o pedido em um toque.'),
    '0309': ('Diário botânico em pergaminho quente: tinta verde-floresta, cartões pastel de espécime e um painel verde-lima embaixo.',
             'Pergaminho quente com verde-floresta.',
             'Pão fresco, no diário botânico.',
             'Pergaminho quente com verde-floresta: o pão em destaque e o pedido em um toque.'),
    '0310': ('Planta técnica em branco de papel: tipo preta grande, palavras em gradiente violeta e painéis de gráficos ao lado.',
             'Branco de planta técnica com violeta.',
             'Pão fresco, na planta técnica.',
             'Branco de planta com violeta: o pão em destaque e o pedido em um toque.'),
    '0311': ('Janela de terminal à meia-noite: preto plano, texto em fonte de código e um botão laranja com gráfico azul embaixo.',
             'Preto de terminal com laranja e gráfico azul.',
             'Pão fresco, no terminal da meia-noite.',
             'Preto de terminal com laranja: o pão em destaque e o pedido em um toque.'),
    '0312': ('Mesa de desenho com grade cinza: letreiro preto gigante e cartões de foto espalhados como polaroides sobre o papel.',
             'Grade cinza com letreiro gigante e polaroides.',
             'Pão fresco, na mesa de desenho.',
             'Grade cinza com letreiro gigante: o pão em destaque e o pedido em um toque.'),
    '0313': ('Planta de engenharia em branco: tipo preta confiante, lavanda suave no botão e painel de números embaixo.',
             'Branco de engenharia com lavanda suave.',
             'Pão fresco, na planta de engenharia.',
             'Branco de engenharia com lavanda: o pão em destaque e o pedido em um toque.'),
    '0314': ('Sequência de abertura em preto puro: títulos de filmes em branco empilhados e um letreiro pequeno no topo.',
             'Preto de cinema com títulos em branco.',
             'Pão fresco, na abertura de cinema.',
             'Preto de cinema com títulos em branco: o pão em destaque e o pedido em um toque.'),
    '0315': ('Vazio preto total com tipo branca gigante flutuando: só um botão em pílula e o nome da marca no canto.',
             'Preto de galeria com tipo branca só.',
             'Pão fresco, no vazio preto.',
             'Preto de galeria com tipo branca: o pão em destaque e o pedido em um toque.'),
    '0316': ('Sala de comando à meia-noite: preto quase total, violeta elétrico e um lima vivo piscando como luz de painel entre cadeados.',
             'Preto de comando com violeta e lima.',
             'Pão fresco, na sala de comando.',
             'Preto de comando com lima vivo: o pão em destaque e o pedido em um toque.'),
    '0317': ('Manhã lavanda sobre branco quase puro: cartões brancos flutuando e um só azul-violeta segurando cada botão.',
             'Branco lavanda com azul-violeta só.',
             'Pão fresco, na manhã lavanda.',
             'Branco lavanda com azul-violeta: o pão em destaque e o pedido em um toque.'),
    '0318': ('Monografia de instrumento em foto escura: teclado de sintetizador em tela cheia e um letreiro gigante em branco sobre o preto.',
             'Foto escura de instrumento com letreiro gigante.',
             'Pão fresco, na vitrine do instrumento.',
             'Foto escura com letreiro gigante: o pão em destaque e o pedido em um toque.'),
    '0319': ('Sala de aula de papel recortado: formas planas em amarelo, vermelho e verde sobre azul bem claro e tipo preta redonda.',
             'Papel recortado colorido sobre azul claro.',
             'Pão fresco, na sala de papel recortado.',
             'Papel recortado com cores de bala: o pão em destaque e o pedido em um toque.'),
    '0320': ('Editorial de perfumaria em creme quente: fotografia rosada em tela cheia, serifada leve e silêncio em volta de cada frasco.',
             'Creme de perfumaria com foto rosada.',
             'Pão fresco, na perfumaria.',
             'Creme quente com foto rosada: o pão em destaque e o pedido em um toque.'),
    '0321': ('Sorveteria retrô em foto de tela cheia: letras brancas empilhadas gigantes sobre o picolé e um vermelho-cereja só no topo.',
             'Foto de sorvete com letreiro branco gigante.',
             'Pão fresco, na sorveteria retrô.',
             'Foto de sorvete com vermelho-cereja: o pão em destaque e o pedido em um toque.'),
    '0322': ('Galeria de concreto para o carro elétrico: foto cinematográfica em tela cheia, rua ao fundo e um só amarelo-sol no botão.',
             'Foto de carro em tela cheia com amarelo-sol.',
             'Pão fresco, na galeria do carro.',
             'Foto de rua com amarelo-sol: o pão em destaque e o pedido em um toque.'),
    '0323': ('Ateliê de ilustração em selva desenhada: folhas verdes em tela cheia, pássaros coloridos e tipo branca de letreiro no meio.',
             'Selva ilustrada com tipo branca de letreiro.',
             'Pão fresco, no ateliê da selva.',
             'Selva ilustrada com tipo branca: o pão em destaque e o pedido em um toque.'),
    '0324': ('Prancheta de grafite sobre branco quente: só preto e branco, um letreiro preto gigante e uma janelinha escura de ferramenta no centro.',
             'Branco de prancheta com preto só.',
             'Pão fresco, na prancheta do desenhista.',
             'Branco de prancheta com preto grafite: o pão em destaque e o pedido em um toque.'),
    '0325': ('Diário de viagem em céu verde-claro: serifada grande e calma sobre névoa esverdeada e um campo de busca branco no centro.',
             'Céu verde com serifada de viagem.',
             'Pão fresco, no mapa do mundo.',
             'Céu verde com serifada calma: o pão em destaque e o pedido em um toque.'),
    '0326': ('Oficina quente em pergaminho creme: tipo preta serena e um painel escuro de fluxos de trabalho flutuando embaixo.',
             'Pergaminho creme com painel escuro.',
             'Pão fresco, na oficina de equipes.',
             'Pergaminho creme com painel escuro: o pão em destaque e o pedido em um toque.'),
    '0327': ('Caderno de desenho sobre papel quente: serifada gigante misturando reto e itálico, rabiscos finos e uma moldura azul em volta.',
             'Papel de caderno com serifada gigante.',
             'Pão fresco, no caderno de desenho.',
             'Papel quente com serifada gigante: o pão em destaque e o pedido em um toque.'),
    '0328': ('Quiosque retrô de bonés sobre xadrez preto e branco: foto do boné em destaque, grade de produtos e um verde de botão no rodapé.',
             'Xadrez retrô com grade de bonés.',
             'Pão fresco, no quiosque xadrez.',
             'Xadrez preto e branco com boné em destaque: o pão em destaque e o pedido em um toque.'),
    '0329': ('Anuário de criação em grade rígida: fotos em preto e branco lado a lado sobre papel quente, sem cor nenhuma entre as obras.',
             'Grade de fotos em preto e branco.',
             'Pão fresco, no anuário de criação.',
             'Grade de fotos em preto e branco: o pão em destaque e o pedido em um toque.'),
    '0330': ('Cofre em tons de azeitona escura: serifada clara e elegante ao lado de uma fita de papel enrolada como escultura.',
             'Azeitona escura com serifada e fita de papel.',
             'Pão fresco, no cofre de azeitona.',
             'Azeitona escura com serifada clara: o pão em destaque e o pedido em um toque.'),
    '0331': ('Estúdio à meia-noite com mural caleidoscópico: letras gigantes em vermelho, amarelo, azul e rosa sobre o preto total.',
             'Preto de estúdio com letras coloridas gigantes.',
             'Pão fresco, no estúdio da meia-noite.',
             'Preto de estúdio com letras coloridas: o pão em destaque e o pedido em um toque.'),
    '0332': ('Onda azul elétrica sobre papel branco: um gradiente líquido varrendo a tela de canto a canto e tipo preta flutuando no meio.',
             'Branco com onda azul elétrica.',
             'Pão fresco, na onda azul.',
             'Branco com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0333': ('Parede de galeria branca em silêncio: serifada preta em peso leve, muito espaço vazio e um só sinal verde de disponibilidade.',
             'Branco de galeria com serifada leve.',
             'Pão fresco, na parede da galeria.',
             'Branco de galeria com serifada leve: o pão em destaque e o pedido em um toque.'),
    '0334': ('Galeria monástica de perfume: frascos de vidro sobre pedestal branco, parede de pedra e uma só voz em peso leve.',
             'Pedra e vidro com frascos em destaque.',
             'Pão fresco, na galeria de perfume.',
             'Pedra e vidro com frasco em destaque: o pão em destaque e o pedido em um toque.'),
    '0335': ('Horizonte ao entardecer sobre preto fosco: montanhas em névoa azul, tipo fina e branca flutuando como anúncio de relógio de luxo.',
             'Preto fosco com horizonte ao entardecer.',
             'Pão fresco, no horizonte ao entardecer.',
             'Preto fosco com horizonte azul: o pão em destaque e o pedido em um toque.'),
    '0336': ('Prancheta suíça em branco quente: tipo preta gigante e seca, um só botão laranja e uma foto granulada embaixo.',
             'Branco suíço com tipo preta e laranja só.',
             'Pão fresco, na prancheta suíça.',
             'Branco suíço com laranja só: o pão em destaque e o pedido em um toque.'),
    '0337': ('Catálogo esportivo em foto de raquete em tela cheia: cinza de concreto, tipo lima elétrico e um botão lima no centro.',
             'Foto de raquete com lima elétrico.',
             'Pão fresco, na quadra de padel.',
             'Foto de raquete com lima elétrico: o pão em destaque e o pedido em um toque.'),
    '0338': ('Observatório à meia-noite em azul elétrico: tipo branca gelada sobre o preto com palavras azuis acendendo a frase.',
             'Preto de observatório com azul elétrico.',
             'Pão fresco, no observatório da meia-noite.',
             'Preto de observatório com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0339': ('Zine colado na geladeira: letreiro gigante em preto sobre linho quente, faixa vermelha-tomate e adesivos de papel rasgado.',
             'Linho quente com letreiro gigante e tomate.',
             'Pão fresco, no zine da geladeira.',
             'Linho quente com vermelho-tomate: o pão em destaque e o pedido em um toque.'),
    '0340': ('Mesa de trabalho bege com janela de sistema: ícones de arquivo nas laterais, uma janela branca no meio e desenho de ouriço colorido.',
             'Bege de mesa com janela de sistema.',
             'Pão fresco, na mesa de trabalho.',
             'Bege de mesa com janela branca: o pão em destaque e o pedido em um toque.'),
    '0341': ('Página de pergaminho quente com serifada morena: o título no centro e cartões de depoimento flutuando ao redor como papéis soltos.',
             'Pergaminho quente com serifada morena.',
             'Pão fresco, no pergaminho quente.',
             'Pergaminho com serifada morena: o pão em destaque e o pedido em um toque.'),
    '0342': ('Rótulo mediterrâneo em vinho e creme: garrafas de aperitivo em fila, tipo bordô gigante e botões coral de selo vintage.',
             'Vinho e creme com garrafas em fila.',
             'Pão fresco, no rótulo mediterrâneo.',
             'Vinho e creme com coral de selo: o pão em destaque e o pedido em um toque.'),
    '0343': ('Rack de servidores à meia-noite: preto quase total, linhas finas de terminal e um só verde de LED aceso nos gabinetes.',
             'Preto de servidor com verde de LED.',
             'Pão fresco, no rack de servidores.',
             'Preto de servidor com verde de LED: o pão em destaque e o pedido em um toque.'),
    '0344': ('Parede de galeria em mármore branco: foto de relógio em tela cheia, tipo branca pequena e nada mais competindo com a imagem.',
             'Foto de relógio em tela cheia.',
             'Pão fresco, na galeria do relógio.',
             'Foto de relógio em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0345': ('Pregão editorial à meia-noite: serifada clara sobre preto profundo e uma linha fina de gráfico subindo no rodapé.',
             'Preto de pregão com serifada clara.',
             'Pão fresco, no pregão da meia-noite.',
             'Preto de pregão com serifada clara: o pão em destaque e o pedido em um toque.'),
    '0346': ('Terminal criptografado com mãos em pontilhado: preto total, serifada branca e um só verde-lima acendendo a palavra-chave.',
             'Preto de terminal com lima só.',
             'Pão fresco, no terminal criptografado.',
             'Preto de terminal com lima só: o pão em destaque e o pedido em um toque.'),
    '0347': ('Editorial de beleza sob luz de galeria: foto de rosto em tela cheia, tipo fina como vidro e um cartaz laranja no centro.',
             'Foto de beleza com cartaz laranja.',
             'Pão fresco, na galeria de beleza.',
             'Foto de beleza com laranja vivo: o pão em destaque e o pedido em um toque.'),
    '0348': ('Console limpo em branco com verde-lima: cartões de projetos e gráficos flutuando ao lado do título, com faixa verde no topo.',
             'Branco de console com lima e gráficos.',
             'Pão fresco, no console de projetos.',
             'Branco de console com lima vivo: o pão em destaque e o pedido em um toque.'),
    '0349': ('Palco escuro com holofote magenta: retratos de professores em grade, letreiro branco em caixa alta e um botão rosa-choque.',
             'Preto de palco com retratos e magenta.',
             'Pão fresco, no palco escuro.',
             'Preto de palco com magenta: o pão em destaque e o pedido em um toque.'),
    '0350': ('Bancada ao sol em creme dourado: cartões brancos flutuando, relatórios com barras coloridas e uma só chama laranja.',
             'Creme ao sol com chama laranja.',
             'Pão fresco, na bancada ao sol.',
             'Creme ao sol com laranja vivo: o pão em destaque e o pedido em um toque.'),
    '0351': ('Cartaz retrô de viagem sobre papel creme: letreiro azul gigante, carro conversível desenhado e serifada fina de convite.',
             'Creme de cartaz com azul gigante.',
             'Pão fresco, no cartaz de verão.',
             'Creme de cartaz com azul gigante: o pão em destaque e o pedido em um toque.'),
    '0352': ('Galeria vazia no escuro com cubo luminoso: um só objeto brilhando no centro, reflexo no chão molhado e tipo branca em caixa alta.',
             'Preto de galeria com cubo luminoso.',
             'Pão fresco, na galeria escura.',
             'Preto de galeria com cubo luminoso: o pão em destaque e o pedido em um toque.'),
    '0353': ('Quiosque de trânsito em preto e branco: formulário de viagem ao lado de uma mala ilustrada em laranja e azul.',
             'Preto e branco de quiosque com mala.',
             'Pão fresco, no quiosque de viagem.',
             'Preto e branco de quiosque: o pão em destaque e o pedido em um toque.'),
    '0354': ('Revista de moda em foto de tela cheia: modelos em pé sobre listras, letreiro preto gigante atravessando a imagem e nada de moldura.',
             'Foto de moda com letreiro gigante.',
             'Pão fresco, na revista de moda.',
             'Foto de moda com letreiro gigante: o pão em destaque e o pedido em um toque.'),
    '0355': ('Galeria escura com grade de projetos: blocos de foto e cor lado a lado, tipo branca flutuando e um vermelho vivo dizendo o tamanho do pensamento.',
             'Preto de galeria com grade e vermelho.',
             'Pão fresco, na galeria de projetos.',
             'Preto de galeria com vermelho vivo: o pão em destaque e o pedido em um toque.'),
    '0356': ('Rótulo de beira de estrada em cacau e mel: letreiro gigante em creme, garrafa em forma de urso no centro e dourado de favo em volta.',
             'Cacau e mel com urso em destaque.',
             'Pão fresco, no rótulo de mel.',
             'Cacau e mel com urso em destaque: o pão em destaque e o pedido em um toque.'),
    '0357': ('Balcão claro de restaurante com índigo: tipo preta serena, botão azul-índigo no centro e uma faixa escura de marcas embaixo.',
             'Branco de balcão com índigo só.',
             'Pão fresco, no balcão do restaurante.',
             'Branco de balcão com índigo: o pão em destaque e o pedido em um toque.'),
    '0358': ('Paisagem de montanha ao entardecer sobre preto: foto dramática em tela cheia, tipo branca no centro e cartões de conversa flutuando.',
             'Montanha ao entardecer com cartões de conversa.',
             'Pão fresco, na montanha ao entardecer.',
             'Montanha ao entardecer com tipo branca: o pão em destaque e o pedido em um toque.'),
    '0359': ('Jornal de papel quente com foto de show em tela cheia: multidão sob luz âmbar e uma frase branca flutuando sobre o palco.',
             'Papel quente com foto de show.',
             'Pão fresco, no jornal do show.',
             'Papel quente com foto de show: o pão em destaque e o pedido em um toque.'),
    '0360': ('Ateliê terroso em foto de moda: duas modelos em tons de linho e caramelo, com um só vermelho-ferrugem no logotipo.',
             'Foto de moda terrosa com vermelho-ferrugem.',
             'Pão fresco, no ateliê terroso.',
             'Foto de moda com vermelho-ferrugem: o pão em destaque e o pedido em um toque.'),
    '0361': ('Sala de controle escura com aurora verde: preto quase total, painel de agentes flutuando e um só botão menta aceso.',
             'Preto de controle com aurora verde.',
             'Pão fresco, na sala de controle.',
             'Preto de controle com menta: o pão em destaque e o pedido em um toque.'),
    '0362': ('Prancheta de engenharia em preto e branco: desenho de tubulação à mão sobre branco, ponto verde de sinal e uma seção preta embaixo.',
             'Desenho de tubulação com ponto verde.',
             'Pão fresco, na prancheta de engenharia.',
             'Desenho de tubulação com verde de sinal: o pão em destaque e o pedido em um toque.'),
    '0363': ('Mesa de edição ao sol sob vidro fosco: branco com névoa azul-clara, cartões de vídeo coloridos e tipo carvão de editorial.',
             'Branco de edição com névoa azul.',
             'Pão fresco, na mesa de edição.',
             'Branco de edição com azul de ar: o pão em destaque e o pedido em um toque.'),
    '0364': ('Planta de banco em papel branco: formas geométricas em azul e verde-lima, janela de código escura e um cartão de transferência ao lado.',
             'Branco de banco com azul e lima.',
             'Pão fresco, na planta do banco.',
             'Branco de banco com azul e lima: o pão em destaque e o pedido em um toque.'),
    '0365': ('Cartaz esportivo de clube sobre ameixa escura: tipo lavanda ultracondensada gritando em letras gigantes, com dois botões pílula no meio da página.',
             'Ameixa escura com lavanda gritando em tipo gigante.',
             'Pão fresco, no cartaz do clube.',
             'Cartaz esportivo em ameixa e lavanda: o pão em destaque e o pedido em um toque.'),
    '0366': ('Página clara de beleza com ciência: porcelana quase branca, tinta índigo profunda e um violeta saturado marcando cada detalhe, com o celular fazendo a leitura do rosto.',
             'Porcelana clara com violeta de receita e leitura de rosto.',
             'Pão fresco, no consultório de beleza.',
             'Beleza com ciência em violeta sobre porcelana: o pão em destaque e o pedido em um toque.'),
    '0367': ('Vitrine de relógio sobre verde-azulado escuro: foto do relógio em tela cheia, tipo branca espaçada e a frase curta pedindo para retomar o tempo.',
             'Relógio em tela cheia sobre verde-azulado escuro.',
             'Pão fresco, na vitrine do relógio.',
             'Vitrine escura com relógio em destaque: o pão em destaque e o pedido em um toque.'),
    '0368': ('Mesa de trabalho editorial em creme quente: tinta quase preta, um laranja vivo marcando os momentos da marca e a tela do painel logo abaixo do título.',
             'Creme quente com laranja vivo e painel de trabalho.',
             'Pão fresco, na mesa de trabalho.',
             'Mesa editorial em creme com laranja: o pão em destaque e o pedido em um toque.'),
    '0369': ('Cinema escuro de missão espacial: preto absoluto, foto de Marte em tela cheia e tipo técnica branca com o lema de tornar a vida multiplanetária.',
             'Preto absoluto com Marte em tela cheia.',
             'Pão fresco, na missão espacial.',
             'Preto de missão com Marte em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0370': ('Terminal escuro de desenvolvedor: ardósia fosca, texto técnico discreto e um verde-lima aceso no botão, com ícones coloridos de tarefas na base.',
             'Terminal escuro com verde-lima aceso.',
             'Pão fresco, no terminal escuro.',
             'Terminal escuro com lima aceso: o pão em destaque e o pedido em um toque.'),
    '0371': ('Folha branca de alto contraste: tinta preta enorme, um azul elétrico fazendo todo o trabalho de cor e um botão azul chamando para a demonstração.',
             'Branco e preto com um só azul elétrico.',
             'Pão fresco, na folha em branco.',
             'Branco e preto com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0372': ('Livro-caixa silencioso sobre papel pergaminho: tinta preta, cartões em lavanda suave, verde-água e preto, e o celular mostrando a conversa com o dinheiro.',
             'Pergaminho quente com cartões em lavanda e verde-água.',
             'Pão fresco, no livro-caixa.',
             'Pergaminho quente com lavanda suave: o pão em destaque e o pedido em um toque.'),
    '0373': ('Tipografia em escala de prédio sobre concreto cinza: letras pretas gigantes ocupando a tela inteira e faixas coloridas de prédios na base.',
             'Tipo gigante de prédio sobre concreto cinza.',
             'Pão fresco, na fachada de concreto.',
             'Tipo gigante sobre concreto cinza: o pão em destaque e o pedido em um toque.'),
    '0374': ('Cofre noturno sob luz ultravioleta: preto quase total, um cartão branco flutuando no escuro e um feixe violeta riscando a página.',
             'Preto de cofre com violeta ultravioleta.',
             'Pão fresco, no cofre noturno.',
             'Cofre escuro com feixe violeta: o pão em destaque e o pedido em um toque.'),
    '0375': ('Revista social em preto e branco com rosa-choque: gradiente lilás e laranja no topo, título preto gigante e o celular com as conversas embaixo.',
             'Preto e branco com rosa-choque neon.',
             'Pão fresco, na revista social.',
             'Preto e branco com rosa-choque: o pão em destaque e o pedido em um toque.'),
    '0376': ('Página de livro de arte sobre papel creme: serifada branca enorme sobre foto quente e uma linha fina descendo pelo meio da capa.',
             'Serifada gigante sobre foto quente em creme.',
             'Pão fresco, no livro de arte.',
             'Livro de arte em creme com serifada gigante: o pão em destaque e o pedido em um toque.'),
    '0377': ('Galeria de arquitetura em foto de tela cheia: saguão luminoso com escultura branca pendurada, madeira escura e sofás claros embaixo.',
             'Foto de saguão em tela cheia, galeria de arquitetura.',
             'Pão fresco, no saguão da galeria.',
             'Galeria de arquitetura em foto de tela cheia: o pão em destaque e o pedido em um toque.'),
    '0378': ('Mostruário sereno em verde-sálvia: tela clara e espaçosa, título preto centralizado e um cartão pedindo para aceitar os avisos de privacidade.',
             'Verde-sálvia sereno com título preto centralizado.',
             'Pão fresco, no mostruário sereno.',
             'Verde-sálvia sereno com título central: o pão em destaque e o pedido em um toque.'),
    '0379': ('Galeria branca escandinava: foto de moda em tela cheia com a modelo deitada, tipo preta pequena e um cartão preto de boas-vindas à direita.',
             'Galeria branca com foto de moda em tela cheia.',
             'Pão fresco, na galeria escandinava.',
             'Galeria branca com foto de moda: o pão em destaque e o pedido em um toque.'),
    '0380': ('Terminal de giz de cera sobre papel creme: tipo de máquina em letras maiúsculas, botões azuis e um patinho desenhado perguntando pela demonstração ao vivo.',
             'Creme com tipo de máquina e patinho desenhado.',
             'Pão fresco, no terminal de giz de cera.',
             'Creme com tipo de máquina e patinho: o pão em destaque e o pedido em um toque.'),
    '0381': ('Estúdio claro de mesa de trabalho: branco espaçoso, tipo preta compacta e azul elétrico nos botões, com a tela do programa embaixo do título.',
             'Branco claro com azul elétrico e tela do programa.',
             'Pão fresco, no estúdio de captura.',
             'Branco claro com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0382': ('Editorial nórdico de bem-estar: foto de frascos dourados em tela cheia, nome gigante em serifada branca e a faixa azul com nomes de revistas embaixo.',
             'Frascos dourados com nome gigante em serifada branca.',
             'Pão fresco, no editorial nórdico.',
             'Editorial nórdico com frascos dourados: o pão em destaque e o pedido em um toque.'),
    '0383': ('Revista jurídica editorial sobre foto escura: retrato de advogado em terno, serifada branca dizendo que o direito ficou mais atraente e botões discretos embaixo.',
             'Foto escura com serifada branca de revista jurídica.',
             'Pão fresco, na revista jurídica.',
             'Revista jurídica em foto escura: o pão em destaque e o pedido em um toque.'),
    '0384': ('Cartaz gótico em preto e branco: letreiro condensado gigante anunciando os terrores da rede escura, com listas pequenas e uma ave de rapina desenhada.',
             'Cartaz gótico com letreiro gigante em preto e branco.',
             'Pão fresco, no cartaz gótico.',
             'Cartaz gótico em preto e branco: o pão em destaque e o pedido em um toque.'),
    '0385': ('Palco de mercado com foto em tela cheia: rapaz trabalhando no computador, barra de busca branca no meio e o verde vivo da marca no detalhe.',
             'Foto de trabalho em tela cheia com busca branca.',
             'Pão fresco, no palco do mercado.',
             'Palco de mercado com foto em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0386': ('Observatório da meia-noite com plasma neon: fundo quase preto com violeta, título branco com a palavra em rosa e painéis de dados flutuando à direita.',
             'Meia-noite com plasma neon em rosa e violeta.',
             'Pão fresco, no observatório da meia-noite.',
             'Meia-noite com plasma neon: o pão em destaque e o pedido em um toque.'),
    '0387': ('Cubo branco de moda: página quase sem cor, fotos de modelos em grade e o nome da marca em letras pretas espaçadas no topo.',
             'Branco de galeria com grade de fotos de moda.',
             'Pão fresco, na galeria de moda.',
             'Branco de galeria com fotos de moda: o pão em destaque e o pedido em um toque.'),
    '0388': ('Controle de missão em azul-marinho profundo: tipo branca flutuando, um azul elétrico como sinal e linhas de luz convergindo para o mascote no centro.',
             'Azul-marinho profundo com azul elétrico e linhas de luz.',
             'Pão fresco, no controle da missão.',
             'Azul-marinho profundo com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0389': ('Museu de porcelana azul: fone dourado flutuando como escultura sobre azul ultramarino escuro, com o nome da peça em tipo branca fina.',
             'Azul ultramarino com fone dourado flutuando.',
             'Pão fresco, no museu de porcelana.',
             'Azul ultramarino com peça dourada: o pão em destaque e o pedido em um toque.'),
    '0390': ('Festa de comércio em foto de multidão: torcida comemorando em tela cheia, título branco gigante e botões brancos de começar grátis.',
             'Multidão em festa com título branco gigante.',
             'Pão fresco, na festa do comércio.',
             'Festa de comércio com foto em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0391': ('Álbum de recortes criativo sobre creme quente: nome gigante em preto com formas coloridas — sol amarelo, rosa-choque e azul — espalhadas embaixo.',
             'Creme quente com nome gigante e formas coloridas.',
             'Pão fresco, no álbum de recortes.',
             'Álbum de recortes em creme com cores vivas: o pão em destaque e o pedido em um toque.'),
    '0392': ('Diorama cinematográfico de estrada aberta: foto de montanhas e campo em tela cheia, com duas frases brancas dividindo a paisagem.',
             'Paisagem de montanha em tela cheia com frases brancas.',
             'Pão fresco, na estrada aberta.',
             'Estrada aberta com foto de montanha: o pão em destaque e o pedido em um toque.'),
    '0393': ('Fliperama neon sobre preto total: tipo de máquina branca, rosa-choque elétrico e o celular com o jogo de cartas no meio da tela.',
             'Preto de fliperama com rosa-choque e tipo de máquina.',
             'Pão fresco, no fliperama neon.',
             'Fliperama neon com rosa-choque: o pão em destaque e o pedido em um toque.'),
    '0394': ('Mesa de adesivos sobre creme: nome preto enorme e arredondado cercado de explosões coloridas, selos e balões de fala tortos.',
             'Creme com adesivos coloridos e nome gigante.',
             'Pão fresco, na mesa de adesivos.',
             'Mesa de adesivos em creme com explosões: o pão em destaque e o pedido em um toque.'),
    '0395': ('Publicação editorial de finanças sobre branco quase puro: serifada leve no título, painéis de documento embaixo e um violeta preciso marcando cada ação.',
             'Branco editorial com serifada leve e violeta preciso.',
             'Pão fresco, na publicação de finanças.',
             'Branco editorial com violeta preciso: o pão em destaque e o pedido em um toque.'),
    '0396': ('Cofre de conhecimento em preto profundo: título branco afiado, botão violeta e a tela do programa com notas e grafos embaixo.',
             'Preto profundo com violeta e tela de notas.',
             'Pão fresco, no cofre de notas.',
             'Preto profundo com botão violeta: o pão em destaque e o pedido em um toque.'),
    '0397': ('Portal de jogo em mundo renderizado: mapa de fantasia em tela cheia com castelos e rios, título branco contornado e quase nenhuma cor na interface.',
             'Mundo de fantasia em tela cheia, só preto e branco na interface.',
             'Pão fresco, no mapa do mundo.',
             'Mundo de fantasia em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0398': ('Sala de servidores depois do escuro: preto total com barras de dados verdes brilhando como luz, título branco e botões claros embaixo.',
             'Preto de servidor com barras verdes brilhando.',
             'Pão fresco, na sala de servidores.',
             'Sala de servidores com verde brilhante: o pão em destaque e o pedido em um toque.'),
    '0399': ('Disco cromado flutuando sobre cinza frio: um só objeto no centro, linhas de laser verde cruzando a tela e um cartão branco de lista de espera embaixo.',
             'Cinza frio com disco cromado e laser verde.',
             'Pão fresco, no disco cromado.',
             'Cinza frio com disco cromado: o pão em destaque e o pedido em um toque.'),
    '0400': ('Papel editorial quente com retrato sorrindo: foto de pessoas em luz dourada, serifada branca enorme e o nome da marca no topo escuro.',
             'Retrato dourado com serifada branca enorme.',
             'Pão fresco, no retrato dourado.',
             'Retrato dourado com serifada branca: o pão em destaque e o pedido em um toque.'),
    '0401': ('Vitrine de museu em silêncio: caixa branca aberta com um anel sobre grama verde, tipo branca sussurrada e quase nenhuma cor.',
             'Branco de vitrine com anel sobre grama verde.',
             'Pão fresco, na vitrine do museu.',
             'Vitrine branca com anel em destaque: o pão em destaque e o pedido em um toque.'),
    '0402': ('Hora dourada da colheita sob as árvores: foto de floresta com sol vazando entre as folhas e o nome amarelo gigante e arredondado no topo.',
             'Floresta ao sol com nome amarelo gigante.',
             'Pão fresco, na hora dourada.',
             'Floresta ao sol com amarelo gigante: o pão em destaque e o pedido em um toque.'),
    '0403': ('Clínica de bairro cor-de-rosa: rosa claro, foto de moça brincando com o cachorro e botões pílula escuros chamando para comprar e para o teste.',
             'Rosa claro com foto de cachorro e botões pílula.',
             'Pão fresco, na clínica cor-de-rosa.',
             'Rosa claro com foto de cachorro: o pão em destaque e o pedido em um toque.'),
    '0404': ('Galeria de câmara escura: foto escura em tela cheia, título branco leve e uma faixa preta profunda embaixo.',
             'Foto escura em tela cheia com título branco leve.',
             'Pão fresco, na galeria escura.',
             'Galeria escura com foto em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0405': ('Pacote de adesivos em volume máximo sobre preto: tipo grossa branca gigante e cinco peças coloridas de ícones repetidas como um emblema.',
             'Preto com tipo grossa gigante e ícones coloridos.',
             'Pão fresco, no pacote de adesivos.',
             'Preto com tipo grossa e ícones coloridos: o pão em destaque e o pedido em um toque.'),
    '0406': ('Linha de chegada de maratona em foto de tela cheia: corredor correndo para o portal azul, com o nome gigante em cinza claro no topo.',
             'Corrida de rua em tela cheia com nome gigante.',
             'Pão fresco, na linha de chegada.',
             'Linha de chegada com foto em tela cheia: o pão em destaque e o pedido em um toque.'),
    '0407': ('Oficina iluminada de dados: branco arejado, título verde gigante em dois tons e cartões de produtos com um só verde-esmeralda aceso.',
             'Branco arejado com verde-esmeralda aceso.',
             'Pão fresco, na oficina de dados.',
             'Branco arejado com verde-esmeralda: o pão em destaque e o pedido em um toque.'),
    '0408': ('Quadro de espécimes em cinza: branco total, título preto enorme, um logotipo verde pequeno e a lista de marcas embaixo.',
             'Branco total com título preto enorme.',
             'Pão fresco, no quadro de espécimes.',
             'Branco total com título preto enorme: o pão em destaque e o pedido em um toque.'),
    '0409': ('Catedral de pedra do artesanato: foto escura de oficina com as mãos trabalhando, serifada branca espaçada e quase nenhum cromo de interface.',
             'Foto escura de oficina com serifada branca espaçada.',
             'Pão fresco, na oficina do artesão.',
             'Oficina escura com serifada branca: o pão em destaque e o pedido em um toque.'),
    '0410': ('Galeria tipográfica branca: título preto enorme em duas linhas, campo azul de cadastro e celulares com perfis embaixo.',
             'Branco com título preto enorme e celulares.',
             'Pão fresco, na galeria tipográfica.',
             'Branco com título preto enorme: o pão em destaque e o pedido em um toque.'),
    '0411': ('Cozinha ensolarada de finanças: creme quente, título preto grande e um verde-floresta profundo marcando o botão e os detalhes.',
             'Creme quente com verde-floresta profundo.',
             'Pão fresco, na cozinha ensolarada.',
             'Creme quente com verde-floresta: o pão em destaque e o pedido em um toque.'),
    '0412': ('Diário de viagem em papel de sol: creme claro, título roxo com verde, botões pílula em azul e o celular com a foto da montanha à direita.',
             'Papel de sol com roxo, azul e foto de montanha.',
             'Pão fresco, no diário de viagem.',
             'Diário de viagem com roxo e azul: o pão em destaque e o pedido em um toque.'),
    '0413': ('Monografia de arquitetura na hora dourada: fotos de árvores, capim e interiores em grade sobre creme, com o nome gigante em preto embaixo.',
             'Grade de fotos douradas com nome gigante em preto.',
             'Pão fresco, na monografia de arquitetura.',
             'Monografia dourada com grade de fotos: o pão em destaque e o pedido em um toque.'),
    '0414': ('Tela da meia-noite com filamento derretido: preto quase total, botão laranja vivo e a tela do programa com borda laranja embaixo do título.',
             'Preto da meia-noite com laranja derretido.',
             'Pão fresco, na tela da meia-noite.',
             'Meia-noite com laranja derretido: o pão em destaque e o pedido em um toque.'),
}


def hex_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


def lum(rgb):
    def lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (lin(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def sat(rgb):
    h, _, v = colorsys.rgb_to_hsv(*rgb)
    _, s, _ = colorsys.rgb_to_hsv(*rgb)
    return s


def misturar(a, b, t):
    ra, ga, ba = hex_rgb(a)
    rb, gb, bb = hex_rgb(b)
    return '#%02x%02x%02x' % tuple(round((ra + (rb - ra) * t) * 255)
                                  for ra, rb in ((ra, rb), (ga, gb), (ba, bb)))


def coletar_cores(tok):
    cores = {}  # nome -> hex
    descs = {}  # nome -> descrição (para o passo da cor de marca)
    def andar(d, prefix=''):
        for k, v in d.items():
            if isinstance(v, dict) and '$value' in v and isinstance(v['$value'], str) and v['$value'].startswith('#'):
                # Normaliza o hex: 8 dígitos (#rrggbbaa) -> 6; 3 dígitos -> 6;
                # qualquer outro tamanho (ex.: '#0e0e0' no LaunchDarkly 0151)
                # é cor inválida no CSS e é descartada, não adivinhada.
                h = v['$value'].lstrip('#')
                if len(h) == 8:
                    h = h[:6]
                elif len(h) == 3:
                    h = ''.join(c * 2 for c in h)
                elif len(h) != 6:
                    continue
                cores[prefix + k] = '#' + h
                descs[prefix + k] = (v.get('$description') or '')
            elif isinstance(v, dict):
                andar(v, prefix + k + '.')
    for secao in ('color', 'surface'):
        andar(tok.get(secao, {}))
    return cores, descs


# Nomes de cor de marca: a lista do lote 2/3 ('brand', 'accent', ...) não
# cobre os nomes que os tokens.json usam de verdade ('signal-blue',
# 'surgical-blue', 'neon-pulse', 'prism-red', 'mint-signal',
# 'lavender-pulse', 'dusk-violet', 'plasma-pink', 'voltage-blue').
# Sem eles o acento caía para branco ou para a cor do texto em 7 estilos.
# Lote 6: + 'chord' (Bose 0225), 'chartreuse' (Antimetal 0228, Index 0237),
# 'fountain' (OLIPOP 0229), 'highlighter' (Promova 0250),
# 'volt' (Lightdash 0255), 'tangerine'/'hot-pink' (Rainbow 0258) — sem eles
# o acento desses 7 estilos caía para a cor do texto ou para uma lavagem.
STRICT_BRAND = ('brand', 'accent', 'marker', 'primary', 'iris', 'glow',
                'spotlight', 'hero', 'pop', 'signal', 'neon', 'prism',
                'surgical', 'pulse', 'mint', 'lavender', 'dusk', 'plasma',
                'voltage', 'electric', 'chord', 'chartreuse', 'fountain',
                'highlighter', 'volt', 'tangerine', 'hot-pink',
                'reactor', 'ember-red', 'hot-magenta', 'vivid-teal',
                'amber-tag', 'buy-green', 'cobalt-ink', 'aubergine',
                'phosphor')
FUNCIONAL = ('syntax', 'code', 'token', 'success', 'error', 'warning', 'info')
WASH_NOMES = ('wash', 'mist', 'tint')
# Nomes de lavagem de fundo: a cor se chama wash/mist/tint, não é acento
# de ação — é a superfície onde o acento vive. (Lote 6: 'lavender-mist'
# #a1cbfd do Rainbow 0258 e 'prism-wash' #75e6ff; sem esse veto o
# acento do Rainbow caía na lavagem em vez do laranja #ff8a00.)


def contraste(a, b):
    la, lb = lum(hex_rgb(a)), lum(hex_rgb(b))
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def derivar_tokens(slug, layout, tema, cores_catalogo):
    tok = json.load(open('/tmp/lote7/tokens/%s-tokens.json' % slug))
    cores, descs = coletar_cores(tok)
    surf = tok.get('surface', {})
    items = [(n, h) for n, h in cores.items()]
    baixo_sat = [(n, h) for n, h in items if sat(hex_rgb(h)) < 0.25]
    escuro = (tema == 'escuro')
    # --- bg / bg2 (tema-aware; bg2 sempre superfície neutra) ---
    if escuro:
        canvas = [h for n, h in items if 'canvas' in n.lower()]
        bg = min(canvas, key=lambda h: lum(hex_rgb(h))) if canvas else None
        if not bg:
            # Preto puro como fundo: quando o canvas é preto de verdade, o
            # token se descreve como "page canvas" / "dominant background"
            # (Promova 0250: 'void' #000000 "Surface level 0: Page canvas —
            # the dominant background"). Sem isso o filtro lum>0.001
            # excluía o preto e o bg caía para o cinza #595959. A
            # descrição distingue do preto de texto (ex.: 'jet-black',
            # "Dark supporting neutral for text, icons..."). Exige "page
            # canvas" ou "dominant background" para não pegar o preto de
            # overlay (ex.: Index 0237 'abyss-black', "Deepest canvas —
            # modal overlays", que não tem essas frases e fica no fallback).
            fundo_preto = [h for n, h in items
                           if lum(hex_rgb(h)) <= 0.001
                           and any(p in descs.get(n, '').lower()
                                   for p in ('page canvas', 'dominant background',
                                             'primary page background', 'default page background'))]
            if fundo_preto:
                bg = fundo_preto[0]
            else:
                escuros = [h for _, h in items if lum(hex_rgb(h)) > 0.001]
                bg = min(escuros, key=lambda h: lum(hex_rgb(h))) if escuros else '#000000'
        if lum(hex_rgb(bg)) > 0.5:
            # Canvas claro num tema escuro (YSL 0215: canvas #ffffff, o
            # escuro está em 'inversion'): o bg tem que ser a cor mais escura.
            bg = min(items, key=lambda x: lum(hex_rgb(x[1])))[1]
        cand2 = [h for _, h in baixo_sat if lum(hex_rgb(h)) > lum(hex_rgb(bg)) and lum(hex_rgb(h)) < 0.12]
        bg2 = max(cand2, key=lambda h: lum(hex_rgb(h))) if cand2 else bg
        texto = max(items, key=lambda x: lum(hex_rgb(x[1])))[1]
        faixa2 = (0.45, 0.85)
        padrao2 = '#a3a3a3'
    else:
        canvas = [h for n, h in items if 'canvas' in n.lower() and lum(hex_rgb(h)) > 0.7]
        bg = max(canvas, key=lambda h: lum(hex_rgb(h))) if canvas else max(items, key=lambda x: lum(hex_rgb(x[1])))[1]
        lum_bg = lum(hex_rgb(bg))
        cand2 = [h for _, h in baixo_sat if h != bg and lum_bg - 0.25 <= lum(hex_rgb(h)) <= lum_bg]
        bg2 = max(cand2, key=lambda h: lum(hex_rgb(h))) if cand2 else bg
        texto = min(items, key=lambda x: lum(hex_rgb(x[1])))[1]
        faixa2 = (0.2, 0.6)
        padrao2 = '#737373'
    # --- texto2: cinza médio pouco saturado, diferente do texto ---
    meios = [(n, h) for n, h in baixo_sat if faixa2[0] <= lum(hex_rgb(h)) <= faixa2[1] and h != texto]
    if meios:
        texto2 = min(meios, key=lambda x: abs(lum(hex_rgb(x[1])) - sum(faixa2) / 2))[1]
    else:
        texto2 = padrao2
    # --- acento: 1) cores do catálogo 2) cor de marca do tokens.json 3) texto ---
    def marca(n):
        return any(p in n.lower() for p in STRICT_BRAND) and not any(p in n.lower() for p in FUNCIONAL)
    acento = None
    cat_sat = [(n, h) for n, h in cores_catalogo if sat(hex_rgb(h)) > 0.3 and lum(hex_rgb(h)) > 0.08]
    if cat_sat:
        acento = max(cat_sat, key=lambda x: sat(hex_rgb(x[1])) * (0.6 + 0.4 * lum(hex_rgb(x[1]))))[1]
    if not acento:
        # Veto por NOME, não por descrição: a cor se chama wash/mist/tint,
        # é lavagem de fundo, não acento de ação (vetou o verde #00c950 do
        # Websmith 0147, que é só uma lavagem decorativa num estilo
        # monocromático de tinta quase preta). O veto antigo era pela
        # descrição ('wash' em qualquer lugar) e estava errado: "wash for
        # highlight" é texto-padrão do Codecrate e aparece na descrição do
        # acento VERDADEIRO de vários estilos (Index 0237 electric-blue,
        # Cosmos 0241 signal-mint, Antimetal 0228 chartreuse-whisper) —
        # com ele esses 3 perdiam o acento. O nome não mente: lavagem se
        # chama wash, mist ou tint.
        # Desempate: maior saturação, depois MENOR luminosidade — sem isso
        # o Index 0237 empatava electric-blue #0067ff com chartreuse
        # #ffff00 (sat 1.00 nos dois) e podia pegar o amarelo raro.
        br = [(n, h) for n, h in items if marca(n) and sat(hex_rgb(h)) > 0.3 and lum(hex_rgb(h)) > 0.08
              and not any(p in n.lower() for p in WASH_NOMES)]
        if br:
            acento = max(br, key=lambda x: (sat(hex_rgb(x[1])), -lum(hex_rgb(x[1]))))[1]
    if not acento:
        acento = texto if not escuro else max(items, key=lambda x: lum(hex_rgb(x[1])))[1]
    # --- acento_texto: maior contraste (branco ou carvão) ---
    acento_texto = '#ffffff' if contraste(acento, '#ffffff') >= contraste(acento, '#121212') else '#121212'
    borda = misturar(bg2, texto, 0.08)
    raio, display = PILOTO[layout]
    return {'bg': bg, 'bg2': bg2, 'texto': texto, 'texto2': texto2,
            'acento': acento, 'acento_texto': acento_texto, 'borda': borda,
            'raio': raio, 'display': display}


def main():
    saida = []
    for s in L7:
        num = s['numero']
        layout = LAYOUTS[num]
        desc_pt, destaque, hero_t, hero_s = TEXTOS[num]
        saida.append({
            'numero': num, 'slug': s['slug'], 'nome': s['nome'],
            'categoria': s['categoria'], 'tema': s['tema'],
            'cores': s['cores'], 'descricao': s['descricao'],
            'descricao_pt': desc_pt, 'destaque': destaque,
            'fontes': s['fontes'], 'hero_sub': hero_s, 'hero_titulo': hero_t,
            'layout': layout, 'northStar': s['northStar'],
            'rank': int(num), 'tokens': derivar_tokens(s['slug'], layout, s['tema'],
                                                      [(c['nome'], c['hex']) for c in s['cores']]),
        })
    with open(os.path.join(BASE, 'lote7.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print('lote7.json: %d estilos' % len(saida))
    for e in saida:
        t = e['tokens']
        print('%s %-22s %-10s %-7s bg=%s bg2=%s acento=%s at=%s texto=%s texto2=%s borda=%s' % (
            e['numero'], e['nome'][:22], e['layout'], e['tema'], t['bg'], t['bg2'], t['acento'], t['acento_texto'], t['texto'], t['texto2'], t['borda']))


if __name__ == '__main__':
    main()
