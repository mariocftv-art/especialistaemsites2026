# Constrói lote8.json (os 200 estilos MAIS BONITOS E COMPLETOS entre os
# 927 restantes, escolhidos por varredura com notas 0-10 sobre as capturas
# oficiais — decisão do Rogério 05/12: parar nos 600 no total)
# a partir do catalogo-1341.json + tokens.json oficiais do Codecrate
# (baixados em /tmp/lote8/).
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
# - Lote 8: + 'studio-orange' (Milanote 0610, "Filled sign-up buttons and
#   conversion moments"), 'amber-ink' (Capacities 0748, "Orange text accent
#   for links, tags"), 'ocean-drift' (Sleeve 0807, "Brand accent — section
#   labels, gradient anchor"), 'polished-gold' (Liquid Death 0827, "Accents,
#   special links"), 'sprout-green' (Sprout Social 1141, "Green action color
#   for filled buttons") — 5 acentos que caíam para a cor do texto. Nomes
#   ESPECÍFICOS, simulados um a um: cada um muda SÓ o estilo alvo, zero
#   efeito colateral. REJEITADOS na auditoria (descrição veta ou uso não é
#   ação): 'coral-ember' (Superlist 0438), 'ember-coral' (Suno 0625), 'amber'
#   (VSCO 0736), 'marigold'/'buttercup'/'terracotta' (Buymeacoffee 0886),
#   'link-blue' (Hugging Face 1037), 'link-green' (Free Podcast Hosting
#   1097), 'gold-leaf'/'muted-cobalt' (Warp 0912, sintaxe de código) e
#   'ember-lacquer'/'marquee-cobalt' (Symbol Audio 0995) — todos com "Do not
#   promote it to the primary CTA color" ou uso decorativo/sintaxe; e
#   'highlight-yellow' (Gumroad 0972) — mudaria também o School 0542 para
#   um amarelo pálido #f9f5a2. Os 33 acentos fracos restantes são fiéis
#   (estilos monocromáticos de verdade, sem cor de marca acionável).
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
L8_NUMS = [l.strip() for l in open(os.path.join(BASE, 'lote8-nums.txt'), encoding='utf-8') if l.strip()]
L8 = [s for s in CAT if s['numero'] in set(L8_NUMS)]  # 200 escolhidos por varredura (não é slice contíguo)

LAYOUTS = {
    '0415': 'agence',
    '0416': 'agence',
    '0421': 'linear',
    '0422': 'structured',
    '0425': 'agence',
    '0428': 'linear',
    '0430': 'structured',
    '0433': 'hyer',
    '0438': 'linear',
    '0441': 'dimension',
    '0449': 'dimension',
    '0452': 'teenage',
    '0455': 'agence',
    '0456': 'structured',
    '0459': 'agence',
    '0464': 'structured',
    '0470': 'structured',
    '0476': 'dimension',
    '0484': 'structured',
    '0488': 'dimension',
    '0492': 'structured',
    '0503': 'hyer',
    '0509': 'agence',
    '0511': 'structured',
    '0524': 'structured',
    '0532': 'raycast',
    '0538': 'seline',
    '0539': 'teenage',
    '0542': 'linear',
    '0543': 'agence',
    '0550': 'structured',
    '0552': 'dimension',
    '0562': 'dimension',
    '0564': 'structured',
    '0569': 'teenage',
    '0571': 'linear',
    '0575': 'dimension',
    '0580': 'dimension',
    '0581': 'dimension',
    '0583': 'agence',
    '0592': 'structured',
    '0593': 'raycast',
    '0594': 'linear',
    '0602': 'seline',
    '0603': 'linear',
    '0607': 'structured',
    '0608': 'hyer',
    '0610': 'dimension',
    '0613': 'raycast',
    '0615': 'structured',
    '0625': 'agence',
    '0626': 'structured',
    '0628': 'structured',
    '0630': 'agence',
    '0634': 'agence',
    '0638': 'dimension',
    '0644': 'teenage',
    '0646': 'dimension',
    '0647': 'raycast',
    '0651': 'linear',
    '0655': 'agence',
    '0668': 'linear',
    '0669': 'teenage',
    '0674': 'dimension',
    '0677': 'teenage',
    '0682': 'hyer',
    '0686': 'structured',
    '0689': 'structured',
    '0690': 'linear',
    '0695': 'agence',
    '0699': 'raycast',
    '0702': 'hyer',
    '0706': 'oryzo',
    '0715': 'seline',
    '0721': 'linear',
    '0725': 'dimension',
    '0726': 'teenage',
    '0731': 'agence',
    '0736': 'agence',
    '0737': 'raycast',
    '0741': 'dimension',
    '0743': 'hyer',
    '0744': 'agence',
    '0745': 'agence',
    '0748': 'wise',
    '0751': 'dimension',
    '0753': 'dimension',
    '0761': 'structured',
    '0769': 'raycast',
    '0774': 'dimension',
    '0782': 'agence',
    '0789': 'hyer',
    '0798': 'teenage',
    '0800': 'raycast',
    '0807': 'teenage',
    '0809': 'dimension',
    '0810': 'structured',
    '0822': 'dimension',
    '0827': 'hyer',
    '0833': 'structured',
    '0837': 'agence',
    '0838': 'structured',
    '0840': 'linear',
    '0848': 'structured',
    '0853': 'linear',
    '0861': 'structured',
    '0863': 'linear',
    '0867': 'dimension',
    '0870': 'agence',
    '0873': 'agence',
    '0875': 'agence',
    '0886': 'structured',
    '0891': 'linear',
    '0894': 'structured',
    '0907': 'dimension',
    '0912': 'raycast',
    '0916': 'dimension',
    '0918': 'agence',
    '0919': 'dimension',
    '0927': 'agence',
    '0929': 'structured',
    '0931': 'agence',
    '0937': 'agence',
    '0944': 'structured',
    '0949': 'raycast',
    '0960': 'linear',
    '0969': 'agence',
    '0972': 'structured',
    '0973': 'structured',
    '0974': 'linear',
    '0976': 'agence',
    '0978': 'structured',
    '0982': 'linear',
    '0984': 'dimension',
    '0989': 'structured',
    '0994': 'dimension',
    '0995': 'agence',
    '1001': 'dimension',
    '1004': 'linear',
    '1005': 'linear',
    '1010': 'structured',
    '1011': 'structured',
    '1017': 'dimension',
    '1018': 'structured',
    '1019': 'agence',
    '1021': 'linear',
    '1023': 'structured',
    '1026': 'linear',
    '1029': 'dimension',
    '1032': 'structured',
    '1036': 'structured',
    '1037': 'raycast',
    '1039': 'linear',
    '1040': 'agence',
    '1043': 'structured',
    '1048': 'hyer',
    '1049': 'linear',
    '1051': 'seline',
    '1056': 'dimension',
    '1059': 'agence',
    '1060': 'structured',
    '1062': 'seline',
    '1068': 'dimension',
    '1070': 'structured',
    '1075': 'linear',
    '1076': 'wise',
    '1079': 'agence',
    '1084': 'raycast',
    '1086': 'dimension',
    '1087': 'teenage',
    '1094': 'teenage',
    '1097': 'agence',
    '1098': 'wise',
    '1099': 'raycast',
    '1104': 'seline',
    '1117': 'agence',
    '1118': 'agence',
    '1122': 'teenage',
    '1124': 'teenage',
    '1130': 'linear',
    '1135': 'agence',
    '1137': 'structured',
    '1141': 'linear',
    '1142': 'hyer',
    '1143': 'seline',
    '1154': 'agence',
    '1160': 'dimension',
    '1165': 'wise',
    '1175': 'seline',
    '1224': 'teenage',
    '1245': 'structured',
    '1262': 'raycast',
    '1265': 'agence',
    '1278': 'raycast',
    '1280': 'dimension',
    '1285': 'hyer',
    '1291': 'agence',
    '1301': 'agence',
    '1334': 'structured',
    '1336': 'dimension',
}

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
    '0415': ('Estúdio escuro de cinema com tipografia branca gigante e foto azul de bastidor iluminado.', 'Estúdio escuro com letra branca gigante.', 'Pão fresco, no estúdio escuro.', 'Estúdio escuro com letra branca gigante: o pão em destaque e o pedido em um toque.'),
    '0416': ('Página branca de impacto com letras pretas enormes e o celular do banco no centro.', 'Letras pretas enormes sobre branco limpo.', 'Pão fresco, no banco que ousa.', 'Letras pretas enormes sobre branco limpo: o pão em destaque e o pedido em um toque.'),
    '0421': ('Saúde em casa sobre roxo profundo: linhas finas desenhadas e painel de dados em azul claro.', 'Roxo profundo com linhas finas de saúde.', 'Pão fresco, na saúde em roxo.', 'Roxo profundo com linhas finas de saúde: o pão em destaque e o pedido em um toque.'),
    '0422': ('Verde-escuro corporativo com destaques em verde-limão e foto de equipe de dados trabalhando.', 'Verde-escuro com verde-limão em destaque.', 'Pão fresco, na inteligência de dados.', 'Verde-escuro com verde-limão em destaque: o pão em destaque e o pedido em um toque.'),
    '0425': ('Preto chapado com nome branco gigante e um bloco vermelho de impacto no meio da página.', 'Preto chapado com bloco vermelho gigante.', 'Pão fresco, no estúdio em preto e vermelho.', 'Preto chapado com bloco vermelho gigante: o pão em destaque e o pedido em um toque.'),
    '0428': ('Azul-marinho financeiro com cartões de rendimento e números de taxa em verde e branco.', 'Azul-marinho com cartões de rendimento.', 'Pão fresco, no banco azul-marinho.', 'Azul-marinho com cartões de rendimento: o pão em destaque e o pedido em um toque.'),
    '0430': ('Página branca e leve com bonequinhos coloridos e frase de trabalhadores de IA em cinza elegante.', 'Branco leve com bonequinhos coloridos.', 'Pão fresco, com os bonequinhos coloridos.', 'Branco leve com bonequinhos coloridos: o pão em destaque e o pedido em um toque.'),
    '0433': ('Gradiente rosa e roxo de sonho com frase central e caixa de conversa flutuando sobre o brilho.', 'Gradiente rosa e roxo com brilho de sonho.', 'Pão fresco, no gradiente rosa e roxo.', 'Gradiente rosa e roxo com brilho de sonho: o pão em destaque e o pedido em um toque.'),
    '0438': ('Escuro de aplicativo com frase em branco e vermelho e a tela de planejamento brilhando embaixo.', 'Escuro de aplicativo com vermelho em destaque.', 'Pão fresco, no aplicativo escuro.', 'Escuro de aplicativo com vermelho em destaque: o pão em destaque e o pedido em um toque.'),
    '0441': ('Tênis rosa sobre um mar de flores cor-de-rosa, com faixa azul e frase de marca com propósito.', 'Tênis rosa sobre mar de flores.', 'Pão fresco, no jardim de flores rosas.', 'Tênis rosa sobre mar de flores: o pão em destaque e o pedido em um toque.'),
    '0449': ('Biblioteca de música escura com capas coloridas em grade, artistas redondos e barra roxa embaixo.', 'Escuro de música com capas em grade.', 'Pão fresco, na biblioteca de música.', 'Escuro de música com capas em grade: o pão em destaque e o pedido em um toque.'),
    '0452': ('Cinza sóbrio de vitrine com o console amarelo em destaque dizendo olá na tela.', 'Console amarelo sobre cinza sóbrio.', 'Pão fresco, com o console amarelo.', 'Console amarelo sobre cinza sóbrio: o pão em destaque e o pedido em um toque.'),
    '0455': ('Roxo e azul elétrico com letras gigantes distorcidas ocupando a tela inteira como pôster.', 'Letras gigantes distorcidas em roxo elétrico.', 'Pão fresco, nas letras roxas gigantes.', 'Letras gigantes distorcidas em roxo elétrico: o pão em destaque e o pedido em um toque.'),
    '0456': ('Branco limpo com frase preta de boas-vindas em letras grossas e celular verde-menta ao lado.', 'Branco limpo com celular verde-menta.', 'Pão fresco, no convite verde-menta.', 'Branco limpo com celular verde-menta: o pão em destaque e o pedido em um toque.'),
    '0459': ('Preto de fita cassete com a palavra gigante em amarelo e barras de equalizador vibrando embaixo.', 'Amarelo gigante com equalizador vibrando.', 'Pão fresco, no som amarelo da fita.', 'Amarelo gigante com equalizador vibrando: o pão em destaque e o pedido em um toque.'),
    '0464': ('Página clara de viagem corporativa com foto de executivos e cartões de gestão em lilás.', 'Claro de viagem com cartões em lilás.', 'Pão fresco, na viagem corporativa.', 'Claro de viagem com cartões em lilás: o pão em destaque e o pedido em um toque.'),
    '0470': ('Jornal clássico de papel com masthead serifado, colunas de texto e fotos em preto e branco.', 'Jornal clássico de papel e serifada.', 'Pão fresco, nas páginas do jornal.', 'Jornal clássico de papel e serifada: o pão em destaque e o pedido em um toque.'),
    '0476': ('Tela escura de streaming com fileiras de capas coloridas, rostos de artistas e destaques da semana.', 'Tela escura com fileiras de capas coloridas.', 'Pão fresco, na tela escura de música.', 'Tela escura com fileiras de capas coloridas: o pão em destaque e o pedido em um toque.'),
    '0484': ('Foto grande de equipe sorrindo no escritório com frase branca de retenção por cima do calor humano.', 'Foto de equipe com frase branca por cima.', 'Pão fresco, com a equipe sorrindo.', 'Foto de equipe com frase branca por cima: o pão em destaque e o pedido em um toque.'),
    '0488': ('Amarelo-creme de assinatura com título roxo escuro e cartões de planos empilhados embaixo.', 'Amarelo-creme com título roxo escuro.', 'Pão fresco, no amarelo da assinatura.', 'Amarelo-creme com título roxo escuro: o pão em destaque e o pedido em um toque.'),
    '0492': ('Página clara de céu azul com destaque laranja e foto de montanhas pixeladas em tons de outono.', 'Céu claro com montanhas pixeladas.', 'Pão fresco, nas montanhas pixeladas.', 'Céu claro com montanhas pixeladas: o pão em destaque e o pedido em um toque.'),
    '0503': ('Roxo profundo de tecnologia com frase branca central e fileira de logos de empresas famosas.', 'Roxo profundo com fileira de logos.', 'Pão fresco, no roxo da tecnologia.', 'Roxo profundo com fileira de logos: o pão em destaque e o pedido em um toque.'),
    '0509': ('Verde-limão elétrico com as palavras gigantes em verde-escuro tomando a tela inteira.', 'Verde-limão com letras gigantes escuras.', 'Pão fresco, no verde-limão gigante.', 'Verde-limão com letras gigantes escuras: o pão em destaque e o pedido em um toque.'),
    '0511': ('Foto escura de pôr do sol na janela do avião com frase branca curta e botão azul no canto.', 'Pôr do sol na janela do avião.', 'Pão fresco, voando no pôr do sol.', 'Pôr do sol na janela do avião: o pão em destaque e o pedido em um toque.'),
    '0524': ('Foto de multidão celebrando na bolsa de valores com frase grande e logo da marca em destaque.', 'Multidão celebrando com frase gigante.', 'Pão fresco, na festa da bolsa.', 'Multidão celebrando com frase gigante: o pão em destaque e o pedido em um toque.'),
    '0532': ('Azul profundo de desenvolvedor com frase branca e a tela do editor de código brilhando no centro.', 'Azul profundo com editor de código.', 'Pão fresco, no editor azul profundo.', 'Azul profundo com editor de código: o pão em destaque e o pedido em um toque.'),
    '0538': ('Branco de câmbio com cartão de troca no centro e bolinhas coloridas flutuando ao redor.', 'Branco limpo com bolinhas coloridas.', 'Pão fresco, na troca de moedas.', 'Branco limpo com bolinhas coloridas: o pão em destaque e o pedido em um toque.'),
    '0539': ('Ilustração pastel de vinhedo ao entardecer com garrafa laranja, borboleta e colinas suaves.', 'Pastel de vinhedo com garrafa laranja.', 'Pão fresco, no vinhedo ao entardecer.', 'Pastel de vinhedo com garrafa laranja: o pão em destaque e o pedido em um toque.'),
    '0542': ('Quadro branco de estúdio criativo com widgets, roda de cores e cartões de tarefas organizados.', 'Quadro branco com roda de cores.', 'Pão fresco, no estúdio criativo.', 'Quadro branco com roda de cores: o pão em destaque e o pedido em um toque.'),
    '0543': ('Foto de verão com dois modelos e a frase gigante em amarelo-limão atravessando a imagem.', 'Foto de verão com frase amarelo-limão.', 'Pão fresco, no verão amarelo-limão.', 'Foto de verão com frase amarelo-limão: o pão em destaque e o pedido em um toque.'),
    '0550': ('Branco de produtividade com laptop, tablet e celular laranja em fila e frase de área de transferência.', 'Aparelhos laranja em fila sobre branco.', 'Pão fresco, na prancheta laranja.', 'Aparelhos laranja em fila sobre branco: o pão em destaque e o pedido em um toque.'),
    '0552': ('Lilás claro de construtor de sites com telas de exemplo, cadeira azul e nome vermelho em destaque.', 'Lilás claro com telas de exemplo.', 'Pão fresco, no construtor lilás.', 'Lilás claro com telas de exemplo: o pão em destaque e o pedido em um toque.'),
    '0562': ('Cinema escuro com foto de casal na tela e fileira de pôsteres de filmes embaixo do texto branco.', 'Cinema escuro com fileira de pôsteres.', 'Pão fresco, na sessão de cinema.', 'Cinema escuro com fileira de pôsteres: o pão em destaque e o pedido em um toque.'),
    '0564': ('Couro marrom em close com frase branca de assinatura de móveis e logos de empresas embaixo.', 'Couro marrom com frase de assinatura.', 'Pão fresco, no couro marrom.', 'Couro marrom com frase de assinatura: o pão em destaque e o pedido em um toque.'),
    '0569': ('Azul vivo com uma flor gigante branca e laranja no centro, como cartaz de festival.', 'Azul vivo com flor gigante no centro.', 'Pão fresco, na flor gigante azul.', 'Azul vivo com flor gigante no centro: o pão em destaque e o pedido em um toque.'),
    '0571': ('Painel preto de hotelaria com título branco em caixa alta e tela de gestão ao lado em rosa.', 'Preto de hotelaria com rosa em destaque.', 'Pão fresco, no hotel de painel preto.', 'Preto de hotelaria com rosa em destaque: o pão em destaque e o pedido em um toque.'),
    '0575': ('Preto de cinema em casa com frase branca de filmes ilimitados e mosaico de capas ao fundo.', 'Preto de cinema com mosaico de capas.', 'Pão fresco, na noite de cinema em casa.', 'Preto de cinema com mosaico de capas: o pão em destaque e o pedido em um toque.'),
    '0580': ('Grade editorial de fotos de jardim, piscina e arquitetura com cartão rosa de nome serifado.', 'Grade editorial com cartão rosa serifado.', 'Pão fresco, no jardim editorial.', 'Grade editorial com cartão rosa serifado: o pão em destaque e o pedido em um toque.'),
    '0581': ('Laranja de coleção italiana com letras cursivas, pratos de cerâmica e mesa de verão.', 'Laranja italiano com pratos de cerâmica.', 'Pão fresco, na coleção italiana.', 'Laranja italiano com pratos de cerâmica: o pão em destaque e o pedido em um toque.'),
    '0583': ('Colina verde em movimento com céu azul e a frase branca gigante olhando para cima.', 'Colina verde com frase branca gigante.', 'Pão fresco, na colina verde.', 'Colina verde com frase branca gigante: o pão em destaque e o pedido em um toque.'),
    '0592': ('Céu azul de montanhas com janela colorida de aplicativo e frase de IA invisível em reuniões.', 'Céu azul com janela colorida de app.', 'Pão fresco, no céu azul das reuniões.', 'Céu azul com janela colorida de app: o pão em destaque e o pedido em um toque.'),
    '0593': ('Preto de voz com barras de áudio coloridas e botões laranja e verde para falar com a IA.', 'Preto de voz com barras coloridas.', 'Pão fresco, na voz colorida.', 'Preto de voz com barras coloridas: o pão em destaque e o pedido em um toque.'),
    '0594': ('Azul-noite de turno com painel de tarefas iluminado e ícones roxos flutuando ao redor.', 'Azul-noite com painel iluminado.', 'Pão fresco, no turno da noite.', 'Azul-noite com painel iluminado: o pão em destaque e o pedido em um toque.'),
    '0602': ('Branco de banco de dados com título preto em destaque e painéis de fluxo de trabalho embaixo.', 'Branco de dados com painéis de fluxo.', 'Pão fresco, no banco de dados.', 'Branco de dados com painéis de fluxo: o pão em destaque e o pedido em um toque.'),
    '0603': ('Branco de investimentos com gráficos verdes subindo e telas de aplicativo de ações em fileira.', 'Branco de investimentos com gráficos verdes.', 'Pão fresco, nos gráficos verdes.', 'Branco de investimentos com gráficos verdes: o pão em destaque e o pedido em um toque.'),
    '0607': ('Página clara de cartão com gradiente azul e rosa no plástico e frase de crescimento em serifada.', 'Cartão em gradiente azul e rosa.', 'Pão fresco, no cartão em gradiente.', 'Cartão em gradiente azul e rosa: o pão em destaque e o pedido em um toque.'),
    '0608': ('Céu azul com nuvens brancas e janela de e-mail flutuando sobre a frase de retomar a vida.', 'Céu azul com nuvens e janela de e-mail.', 'Pão fresco, nas nuvens do e-mail.', 'Céu azul com nuvens e janela de e-mail: o pão em destaque e o pedido em um toque.'),
    '0610': ('Azul-marinho de organização com colagem de quadros, fotos e blocos coloridos de ideias.', 'Azul-marinho com colagem de ideias.', 'Pão fresco, na colagem de ideias.', 'Azul-marinho com colagem de ideias: o pão em destaque e o pedido em um toque.'),
    '0613': ('Azul profundo financeiro com formas de vidro azul brilhando e frase branca de fronteira.', 'Azul profundo com vidro azul brilhando.', 'Pão fresco, no vidro azul financeiro.', 'Azul profundo com vidro azul brilhando: o pão em destaque e o pedido em um toque.'),
    '0615': ('Editorial branco de moda com título serifado, foto de modelo de couro e grade de looks.', 'Editorial branco com foto de couro.', 'Pão fresco, no editorial de moda.', 'Editorial branco com foto de couro: o pão em destaque e o pedido em um toque.'),
    '0625': ('Noite quente em gradiente de laranja e vinho: título branco gigante sobre música e faixa de logos embaixo.', 'Gradiente quente com título branco gigante.', 'Pão fresco, na noite quente da música.', 'Gradiente quente com título branco gigante: o pão em destaque e o pedido em um toque.'),
    '0626': ('Foto de ciclista pedalando na rua de pedra: título branco enorme sobre a foto, claro e direto.', 'Foto de ciclista com título branco enorme.', 'Pão fresco, pedalando pela rua de pedra.', 'Foto de ciclista com título branco enorme: o pão em destaque e o pedido em um toque.'),
    '0628': ('Página clara e limpa: celular com grafico de cripto ao lado do título, estatísticas grandes e código quadrado embaixo.', 'Celular com grafico e estatísticas grandes.', 'Pão fresco, no aplicativo de cripto.', 'Celular com grafico e estatísticas grandes: o pão em destaque e o pedido em um toque.'),
    '0630': ('Tipografia ilustrada verde-oliva sobre creme: letras gigantes entrelacadas com plantas e vasos, página lúdica e cheia de vida.', 'Letras gigantes entrelacadas com plantas.', 'Pão fresco, entre as plantas da página.', 'Letras gigantes entrelacadas com plantas: o pão em destaque e o pedido em um toque.'),
    '0634': ('Laranja queimado dominando tudo: nome gigante em branco com o livro inclinado no meio, impacto de cartaz.', 'Laranja queimado com título gigante.', 'Pão fresco, no cartaz laranja.', 'Laranja queimado com título gigante: o pão em destaque e o pedido em um toque.'),
    '0638': ('Grade densa de trabalhos de designers: herói branco com busca no topo e fileiras de projetos coloridos embaixo.', 'Grade densa de trabalhos de designers.', 'Pão fresco, na galeria dos designers.', 'Grade densa de trabalhos de designers: o pão em destaque e o pedido em um toque.'),
    '0644': ('Amarelo-sol vibrante com ilustração de paraquedas: numeros grandes de entregas e faixa amarela de estatísticas embaixo.', 'Amarelo-sol com ilustração de paraquedas.', 'Pão fresco, no amarelo-sol das mensagens.', 'Amarelo-sol com ilustração de paraquedas: o pão em destaque e o pedido em um toque.'),
    '0646': ('Noite escura de cinema: título branco sobre contar historias com uma grade rica de videos e cenas coloridas.', 'Noite escura com grade rica de videos.', 'Pão fresco, na noite de cinema.', 'Noite escura com grade rica de videos: o pão em destaque e o pedido em um toque.'),
    '0647': ('Preto profundo com tipografia branca forte: promessa de dados de blockchain em letras grandes e acento verde-limao nos logos.', 'Preto profundo com tipografia branca forte.', 'Pão fresco, no painel preto de dados.', 'Preto profundo com tipografia branca forte: o pão em destaque e o pedido em um toque.'),
    '0651': ('Escuro elegante de calendário: frase branca gigante sobre o tempo com a agenda aberta e o aplicativo ao lado.', 'Escuro elegante com a agenda aberta.', 'Pão fresco, na hora certa do calendário.', 'Escuro elegante com a agenda aberta: o pão em destaque e o pedido em um toque.'),
    '0655': ('Tipografia gigantesca branca sobre preto: formas verdes derretidas e um tomate vermelho no meio do nome da agência.', 'Tipografia gigantesca com formas verdes.', 'Pão fresco, na agência de letras gigantes.', 'Tipografia gigantesca com formas verdes: o pão em destaque e o pedido em um toque.'),
    '0668': ('Montanha escura sob ceu nublado: título branco sereno no alto e painel de código do produto embaixo.', 'Montanha escura com painel de código.', 'Pão fresco, na montanha escura.', 'Montanha escura com painel de código: o pão em destaque e o pedido em um toque.'),
    '0669': ('Branco limpo com personagens coloridos e redondos: título preto grande sobre movimento e recursos em fileira embaixo.', 'Personagens coloridos sobre branco limpo.', 'Pão fresco, entre os personagens coloridos.', 'Personagens coloridos sobre branco limpo: o pão em destaque e o pedido em um toque.'),
    '0674': ('Herói claro e arejado: título preto de criação de video com grade de criadores sorrindo e videos embaixo.', 'Herói claro com grade de criadores.', 'Pão fresco, no estúdio claro de video.', 'Herói claro com grade de criadores: o pão em destaque e o pedido em um toque.'),
    '0677': ('Amarelo vibrante de blocos de montar: aviao no ceu azul, boneco de capacete e fileira de produtos coloridos embaixo.', 'Amarelo vibrante com aviao e boneco.', 'Pão fresco, no mundo amarelo de blocos.', 'Amarelo vibrante com aviao e boneco: o pão em destaque e o pedido em um toque.'),
    '0682': ('Cartão preto central com bolo de aniversário azul e rosa: oferta doce de aniversário em letras brancas grandes.', 'Cartão preto com bolo de aniversário.', 'Pão fresco, na festa do cartão preto.', 'Cartão preto com bolo de aniversário: o pão em destaque e o pedido em um toque.'),
    '0686': ('Gradiente roxo suave sobre branco: título azul de pesquisa com inteligência artificial e faixa de logos de empresas embaixo.', 'Gradiente roxo com título azul de pesquisa.', 'Pão fresco, na pesquisa em gradiente roxo.', 'Gradiente roxo com título azul de pesquisa: o pão em destaque e o pedido em um toque.'),
    '0689': ('Estadio a noite visto de cima: cartão roxo em destaque e convite branco gigante para votar no nome da arena.', 'Estadio a noite com cartão roxo.', 'Pão fresco, no estadio roxo.', 'Estadio a noite com cartão roxo: o pão em destaque e o pedido em um toque.'),
    '0690': ('Verde-oliva profundo com mapas: título branco sereno no alto e painel escuro de mapas e dados embaixo.', 'Verde-oliva com painel escuro de mapas.', 'Pão fresco, no mapa verde-oliva.', 'Verde-oliva com painel escuro de mapas: o pão em destaque e o pedido em um toque.'),
    '0695': ('Vermelho intenso tomando a tela: rosto em sombra no fundo e nome da agência em branco, marca forte de estúdio.', 'Vermelho intenso com rosto em sombra.', 'Pão fresco, no vermelho intenso do estúdio.', 'Vermelho intenso com rosto em sombra: o pão em destaque e o pedido em um toque.'),
    '0699': ('Preto com grade geométrica em laranja e roxo: título branco de finanças em cadeia no alto, clima de console.', 'Preto com grade geométrica laranja e roxa.', 'Pão fresco, na grade escura de finanças.', 'Preto com grade geométrica laranja e roxa: o pão em destaque e o pedido em um toque.'),
    '0702': ('Azul vibrante de pagamento: título preto gigante, foto de mulher com chapéu e código quadrado no canto.', 'Azul vibrante com título gigante e código quadrado.', 'Pão fresco, no azul vibrante do pagamento.', 'Azul vibrante com título gigante e código quadrado: o pão em destaque e o pedido em um toque.'),
    '0706': ('Creme claro com arte geométrica Bauhaus: circulo laranja, xadrez preto e branco e olho colorido ao lado do título azul.', 'Arte Bauhaus com circulo laranja e xadrez.', 'Pão fresco, na arte geométrica Bauhaus.', 'Arte Bauhaus com circulo laranja e xadrez: o pão em destaque e o pedido em um toque.'),
    '0715': ('Roxo profundo de suporte: título branco sobre inteligência artificial com painel de chat e conversas a direita.', 'Roxo profundo com painel de chat.', 'Pão fresco, no suporte roxo.', 'Roxo profundo com painel de chat: o pão em destaque e o pedido em um toque.'),
    '0721': ('Vinho escuro de edicao: título branco de edicao de video por inteligência artificial com o editor aberto embaixo.', 'Vinho escuro com o editor aberto.', 'Pão fresco, na edicao em vinho escuro.', 'Vinho escuro com o editor aberto: o pão em destaque e o pedido em um toque.'),
    '0725': ('Preto de construtor de sites: título branco gigante no centro com miniaturas coloridas de sites embaixo.', 'Preto com miniaturas coloridas de sites.', 'Pão fresco, no construtor preto de sites.', 'Preto com miniaturas coloridas de sites: o pão em destaque e o pedido em um toque.'),
    '0726': ('Circulo arco-íris vibrante sobre preto: nome branco no centro do anel colorido, marca redonda e inesquecivel.', 'Circulo arco-íris vibrante sobre preto.', 'Pão fresco, dentro do circulo arco-íris.', 'Circulo arco-íris vibrante sobre preto: o pão em destaque e o pedido em um toque.'),
    '0731': ('Editorial de agência em creme: título preto gigantesco com foto de paisagem no canto, respiro de revista de design.', 'Título gigante de agência com foto em creme.', 'Pão fresco, no editorial em creme.', 'Título gigante de agência com foto em creme: o pão em destaque e o pedido em um toque.'),
    '0736': ('Editorial de fotografia em branco: título preto gigante de fotografos profissionais com foto forte de camera embaixo.', 'Título gigante com foto de fotografo.', 'Pão fresco, no editorial dos fotografos.', 'Título gigante com foto de fotografo: o pão em destaque e o pedido em um toque.'),
    '0737': ('Preto cósmico com circulo verde brilhante: nome gigante em branco sobre nuvens verdes, clima de eclipse.', 'Preto cósmico com circulo verde brilhante.', 'Pão fresco, no eclipse verde.', 'Preto cósmico com circulo verde brilhante: o pão em destaque e o pedido em um toque.'),
    '0741': ('Grade alegre de avatares tridimensionais coloridos: bonequinhos de chapéu e roupa em fileiras, clima de coleção divertida.', 'Grade alegre de avatares coloridos.', 'Pão fresco, na coleção de bonequinhos.', 'Grade alegre de avatares coloridos: o pão em destaque e o pedido em um toque.'),
    '0743': ('Ciano elétrico com arte em pixels: título preto forte de mídia generativa e formas geométricas amarelas e roxas.', 'Ciano elétrico com arte em pixels.', 'Pão fresco, na plataforma ciano de pixels.', 'Ciano elétrico com arte em pixels: o pão em destaque e o pedido em um toque.'),
    '0744': ('Azul-roxo vibrante com título branco gigantesco: promessa de mais pacientes em letras enormes e desenho simples no meio.', 'Azul-roxo com título branco gigantesco.', 'Pão fresco, no azul-roxo gigante.', 'Azul-roxo com título branco gigantesco: o pão em destaque e o pedido em um toque.'),
    '0745': ('Lilás ousado com título preto riscado e refeito: cacto verde em primeiro plano e mao segurando o celular com o banco.', 'Lilás ousado com cacto verde.', 'Pão fresco, no banco lilás do cacto.', 'Lilás ousado com cacto verde: o pão em destaque e o pedido em um toque.'),
    '0748': ('Creme suave de caderno digital: título preto sereno no centro com painel de notas e cartões ao redor.', 'Creme suave com painel de notas.', 'Pão fresco, no caderno creme de notas.', 'Creme suave com painel de notas: o pão em destaque e o pedido em um toque.'),
    '0751': ('Branco leve com livros flutuando: capas coloridas espalhadas em volta do título de descobrir e organizar leituras.', 'Livros flutuantes com capas coloridas.', 'Pão fresco, entre os livros flutuantes.', 'Livros flutuantes com capas coloridas: o pão em destaque e o pedido em um toque.'),
    '0753': ('Noite de streaming com grade de pôsteres: preço em destaque em ciano sobre os cartazes coloridos dos filmes.', 'Grade de pôsteres com preço em ciano.', 'Pão fresco, na noite de pôsteres.', 'Grade de pôsteres com preço em ciano: o pão em destaque e o pedido em um toque.'),
    '0761': ('Branco limpo de dados: título preto de ir ao mercado com brinquedos coloridos de montar e faixa de logos embaixo.', 'Branco limpo com brinquedos coloridos.', 'Pão fresco, no branco limpo dos dados.', 'Branco limpo com brinquedos coloridos: o pão em destaque e o pedido em um toque.'),
    '0769': ('Azul-marinho profundo de desenvolvedores: título branco sereno com botoes verdes e ondas de luz azul embaixo.', 'Azul-marinho com ondas de luz azul.', 'Pão fresco, no azul-marinho dos desenvolvedores.', 'Azul-marinho com ondas de luz azul: o pão em destaque e o pedido em um toque.'),
    '0774': ('Ação escura de jogo: soldado em destaque com título de lançamento e fileira de jogos com icones verdes embaixo.', 'Ação escura com fileira de jogos.', 'Pão fresco, na ação escura dos jogos.', 'Ação escura com fileira de jogos: o pão em destaque e o pedido em um toque.'),
    '0782': ('Amarelo gigante sobre pôr do sol: nome enorme em amarelo com frasco de perfume erguido contra o sol.', 'Amarelo gigante com frasco ao pôr do sol.', 'Pão fresco, no amarelo gigante ao pôr do sol.', 'Amarelo gigante com frasco ao pôr do sol: o pão em destaque e o pedido em um toque.'),
    '0789': ('Gradiente verde-azulado com borboletas: título branco gigante de dinheiro no máximo flutuando sobre o degradê colorido.', 'Gradiente colorido com borboletas e título gigante.', 'Pão fresco, no gradiente das borboletas.', 'Gradiente colorido com borboletas e título gigante: o pão em destaque e o pedido em um toque.'),
    '0798': ('Roxo vibrante de criação: pergunta branca no topo com icones coloridos flutuando e faixa de ferramentas embaixo.', 'Roxo vibrante com icones flutuando.', 'Pão fresco, no roxo vibrante da criação.', 'Roxo vibrante com icones flutuando: o pão em destaque e o pedido em um toque.'),
    '0800': ('Escuro de código com planetas coloridos: título branco de construir juntos com cadastro de e-mail e painel embaixo.', 'Escuro de código com planetas coloridos.', 'Pão fresco, no escuro de código.', 'Escuro de código com planetas coloridos: o pão em destaque e o pedido em um toque.'),
    '0807': ('Aplicativo colorido de música: cartão azul e verde com capa de disco e controles, nome grande em preto embaixo.', 'Cartão azul e verde com capa de disco.', 'Pão fresco, no aplicativo colorido de música.', 'Cartão azul e verde com capa de disco: o pão em destaque e o pedido em um toque.'),
    '0809': ('Branco de mercado criativo: título de ficar mais criativo com busca e fileira de cartões de projetos embaixo.', 'Branco com fileira de cartões de projetos.', 'Pão fresco, no mercado branco de criativos.', 'Branco com fileira de cartões de projetos: o pão em destaque e o pedido em um toque.'),
    '0810': ('Roxo de banco sem taxas: título preto de conta grátis com mulher segurando o celular e cartões coloridos de beneficios embaixo.', 'Roxo com cartões coloridos de beneficios.', 'Pão fresco, no banco roxo sem taxas.', 'Roxo com cartões coloridos de beneficios: o pão em destaque e o pedido em um toque.'),
    '0822': ('Colagem clara e colorida: título preto de fazer tudo possivel com recortes de telas e faixas amarelas em volta.', 'Colagem clara com recortes de telas.', 'Pão fresco, na colagem colorida.', 'Colagem clara com recortes de telas: o pão em destaque e o pedido em um toque.'),
    '0827': ('Provocação em amarelo e preto: casa de concurso e homem bebendo agua direto na torneira, humor ousado em letras grossas.', 'Amarelo e preto com homem na torneira.', 'Pão fresco, na casa amarela da sede.', 'Amarelo e preto com homem na torneira: o pão em destaque e o pedido em um toque.'),
    '0833': ('Branco limpo de conexao segura: título preto de plataforma para a era da inteligência artificial com cartões de recursos e produto embaixo.', 'Branco limpo com cartões de recursos.', 'Pão fresco, na conexao branca e segura.', 'Branco limpo com cartões de recursos: o pão em destaque e o pedido em um toque.'),
    '0837': ('Montanha escura ao fundo com tipografia branca gigante sobre ela: verde de floresta, branco de impacto e ar de manifesto.', 'Tipografia branca gigante sobre a montanha.', 'Pão fresco, no alto da montanha.', 'Tipografia branca gigante sobre a montanha: o pão em destaque e o pedido em um toque.'),
    '0838': ('Home de notícias densa e escura: logo vertical gigante, foto de foguete e uma coluna de manchetes lado a lado.', 'Logo vertical gigante e manchetes em coluna.', 'Pão fresco, na capa do jornal.', 'Logo vertical gigante e manchetes em coluna: o pão em destaque e o pedido em um toque.'),
    '0840': ('Editor claro e limpo: herói branco com frase azul serena e a tela do editor embaixo, tudo respirando.', 'Herói branco sereno com a tela do editor.', 'Pão fresco, no editor em branco.', 'Herói branco sereno com a tela do editor: o pão em destaque e o pedido em um toque.'),
    '0848': ('Título preto forte sobre branco, com uma colagem colorida de rostos e ícones de trabalho logo abaixo.', 'Título preto forte com colagem colorida.', 'Pão fresco, no escritório colorido.', 'Título preto forte com colagem colorida: o pão em destaque e o pedido em um toque.'),
    '0853': ('SaaS claro e completo: herói com título em itálico roxo, painel de dados ao lado e fileira de selos embaixo.', 'Itálico roxo com painel de dados ao lado.', 'Pão fresco, na mesa da startup.', 'Itálico roxo com painel de dados ao lado: o pão em destaque e o pedido em um toque.'),
    '0861': ('Herói branco com ilustração laranja de robô e engrenagens, título escuro e fileira de logos de empresas embaixo.', 'Ilustração laranja com fileira de logos.', 'Pão fresco, na automação laranja.', 'Ilustração laranja com fileira de logos: o pão em destaque e o pedido em um toque.'),
    '0863': ('Roxo elétrico com herói branco gigante, painel de acessibilidade embaixo e selo de preço em destaque.', 'Roxo elétrico com painel de acessibilidade.', 'Pão fresco, no roxo elétrico.', 'Roxo elétrico com painel de acessibilidade: o pão em destaque e o pedido em um toque.'),
    '0867': ('Blocos coloridos de verde, rosa e amarelo em grade, com o nome gigante em preto e branco no meio.', 'Blocos coloridos com nome gigante.', 'Pão fresco, entre os blocos coloridos.', 'Blocos coloridos com nome gigante: o pão em destaque e o pedido em um toque.'),
    '0870': ('Amarelo-sol tomando a tela com o nome gigante em preto e fotos de pessoas recortadas por cima.', 'Amarelo-sol com o nome gigante em preto.', 'Pão fresco, no amarelo do Bumble.', 'Amarelo-sol com o nome gigante em preto: o pão em destaque e o pedido em um toque.'),
    '0873': ('Verde-escuro profundo com frase grande em verde-claro e botão amarelo-limão no centro.', 'Verde profundo com botão amarelo-limão.', 'Pão fresco, no verde do encontro.', 'Verde profundo com botão amarelo-limão: o pão em destaque e o pedido em um toque.'),
    '0875': ('Pôr do sol laranja sobre montanhas com frase branca curta e fileira de logos de empresas embaixo.', 'Pôr do sol laranja sobre as montanhas.', 'Pão fresco, no pôr do sol laranja.', 'Pôr do sol laranja sobre as montanhas: o pão em destaque e o pedido em um toque.'),
    '0886': ('Herói claro com título preto centrado, cards de apoio ao redor e botão amarelo de ação em destaque.', 'Cards de apoio com botão amarelo.', 'Pão fresco, no café da comunidade.', 'Cards de apoio com botão amarelo: o pão em destaque e o pedido em um toque.'),
    '0891': ('Roxo profundo com frase branca e rosa, gráficos de horas embaixo e ilustrações de time ao lado.', 'Roxo profundo com gráficos de horas.', 'Pão fresco, no roxo do relógio.', 'Roxo profundo com gráficos de horas: o pão em destaque e o pedido em um toque.'),
    '0894': ('Azul-marinho com ilustração colorida de mãos e formas, frase branca grande e botão coral em destaque.', 'Azul-marinho com ilustração colorida.', 'Pão fresco, na casa azul-marinho.', 'Azul-marinho com ilustração colorida: o pão em destaque e o pedido em um toque.'),
    '0907': ('Preto de cinema com grade de pôsteres coloridos, logo branco no centro e seção de planos embaixo.', 'Grade de pôsteres com logo branco.', 'Pão fresco, no cinema de pôsteres coloridos.', 'Grade de pôsteres com logo branco: o pão em destaque e o pedido em um toque.'),
    '0912': ('Terminal escuro com janela de código aberta, frase branca curta e fundo de montanha ao entardecer.', 'Terminal escuro com janela de código.', 'Pão fresco, no terminal escuro.', 'Terminal escuro com janela de código: o pão em destaque e o pedido em um toque.'),
    '0916': ('Latas laranja vibrantes em close, com folhas e luz quente: página de produto que parece anúncio de revista.', 'Latas laranja vibrantes em close.', 'Pão fresco, entre as latas laranja.', 'Latas laranja vibrantes em close: o pão em destaque e o pedido em um toque.'),
    '0918': ('Preto absoluto com tipografia branca gigante e anéis vermelhos em órbita ao redor do nome do pacote.', 'Preto absoluto com anéis vermelhos.', 'Pão fresco, no pacote do caos.', 'Preto absoluto com anéis vermelhos: o pão em destaque e o pedido em um toque.'),
    '0919': ('Fundo preto com grade de miniaturas coloridas e neon, cada uma uma ferramenta diferente, como uma parede de pôsteres.', 'Grade neon de ferramentas coloridas.', 'Pão fresco, na parede de ferramentas.', 'Grade neon de ferramentas coloridas: o pão em destaque e o pedido em um toque.'),
    '0927': ('Amarelo vibrante com o nome em preto gigante, personagem de sol desenhado e tipografia torta e divertida.', 'Amarelo vibrante com sol desenhado.', 'Pão fresco, no sol amarelo.', 'Amarelo vibrante com sol desenhado: o pão em destaque e o pedido em um toque.'),
    '0929': ('Roxo espacial com ilustração de carteira flutuando, frase branca grande e estrelas ao fundo.', 'Roxo espacial com carteira flutuando.', 'Pão fresco, na carteira espacial.', 'Roxo espacial com carteira flutuando: o pão em destaque e o pedido em um toque.'),
    '0931': ('Azul-céu vibrante com latas coloridas sobre uma mesa amarela e frase azul grande e relaxada.', 'Azul-céu com latas sobre a mesa amarela.', 'Pão fresco, no céu azul da pausa.', 'Azul-céu com latas sobre a mesa amarela: o pão em destaque e o pedido em um toque.'),
    '0937': ('Colagem colorida de fotos, ilustrações e formas com o nome gigante em preto cortando a tela ao meio.', 'Colagem colorida com nome gigante.', 'Pão fresco, na colagem gigante.', 'Colagem colorida com nome gigante: o pão em destaque e o pedido em um toque.'),
    '0944': ('Colagem editorial ousada com foto de flor seca, retrato e o nome gigante em preto e branco no topo.', 'Colagem editorial com nome gigante.', 'Pão fresco, na revista ousada.', 'Colagem editorial com nome gigante: o pão em destaque e o pedido em um toque.'),
    '0949': ('Console escuro com terminal aberto, frase branca com palavra rosa em destaque e fileira de logos embaixo.', 'Console escuro com palavra rosa.', 'Pão fresco, no console escuro.', 'Console escuro com palavra rosa: o pão em destaque e o pedido em um toque.'),
    '0960': ('Roxo vibrante com frase branca grande, janela do produto embaixo e faixa de logos de clientes.', 'Roxo vibrante com janela do produto.', 'Pão fresco, no palco roxo.', 'Roxo vibrante com janela do produto: o pão em destaque e o pedido em um toque.'),
    '0969': ('Fundo creme com frase roxa gigante empilhada, letra por letra, e um botão preto pequeno no centro.', 'Frase roxa gigante sobre o creme.', 'Pão fresco, na casa roxa.', 'Frase roxa gigante sobre o creme: o pão em destaque e o pedido em um toque.'),
    '0972': ('Rosa claro com moedas rosa flutuando, título preto grande e cards de produtos em fileira embaixo.', 'Moedas rosa flutuando sobre o rosa.', 'Pão fresco, entre as moedas rosa.', 'Moedas rosa flutuando sobre o rosa: o pão em destaque e o pedido em um toque.'),
    '0973': ('Pôster de feira de design com piscina, palmeiras e o nome do salão em branco elegante sobre a foto.', 'Piscina e palmeiras com nome em branco.', 'Pão fresco, na beira da piscina.', 'Piscina e palmeiras com nome em branco: o pão em destaque e o pedido em um toque.'),
    '0974': ('Verde-escuro de floresta com frase branca grande, janela do produto ao lado e fileira de logos embaixo.', 'Verde de floresta com janela do produto.', 'Pão fresco, na floresta verde.', 'Verde de floresta com janela do produto: o pão em destaque e o pedido em um toque.'),
    '0976': ('Explosão de cores com foto amarela e verde, tipografia branca gigante e clima de pôster psicodélico.', 'Explosão de cores com tipo gigante.', 'Pão fresco, na explosão de cores.', 'Explosão de cores com tipo gigante: o pão em destaque e o pedido em um toque.'),
    '0978': ('Foto grande de banho com azulejo vinho, selo rosa de desconto e título vermelho em destaque.', 'Banho em vinho com selo rosa.', 'Pão fresco, no banho vinho.', 'Banho em vinho com selo rosa: o pão em destaque e o pedido em um toque.'),
    '0982': ('Roxo quase preto com frase branca grande, linha de luz magenta ondulando e gráfico de adoção em destaque.', 'Roxo quase preto com luz magenta.', 'Pão fresco, na luz magenta.', 'Roxo quase preto com luz magenta: o pão em destaque e o pedido em um toque.'),
    '0984': ('Fundo preto com logo branco estilizado, faixa laranja de oferta e grade de vídeos de aula embaixo.', 'Preto com faixa laranja e grade de vídeos.', 'Pão fresco, na sala de aula escura.', 'Preto com faixa laranja e grade de vídeos: o pão em destaque e o pedido em um toque.'),
    '0989': ('Azul vibrante com telefone verde de jogo da velha, frase amarela curta e corações flutuando ao redor.', 'Azul vibrante com telefone verde.', 'Pão fresco, no jogo azul.', 'Azul vibrante com telefone verde: o pão em destaque e o pedido em um toque.'),
    '0994': ('Ilustrações fortes e coloridas em grade, com retratos, flores e pôsteres vermelhos de marcas famosas.', 'Ilustrações fortes em grade colorida.', 'Pão fresco, na galeria ilustrada.', 'Ilustrações fortes em grade colorida: o pão em destaque e o pedido em um toque.'),
    '0995': ('Verde-escuro com o nome gigante em branco, foto de equipamento de som em madeira e clima de estúdio analógico.', 'Verde-escuro com nome gigante em branco.', 'Pão fresco, no estúdio analógico.', 'Verde-escuro com nome gigante em branco: o pão em destaque e o pedido em um toque.'),
    '1001': ('Tipografia serifada forte em preto sobre branco, com grade de cartões coloridos de projetos embaixo.', 'Serifada forte com cartões coloridos.', 'Pão fresco, no portfólio serifado.', 'Serifada forte com cartões coloridos: o pão em destaque e o pedido em um toque.'),
    '1004': ('Azul-marinho profundo com frase branca centrada, campo de e-mail e fileira de logos de clientes embaixo.', 'Azul-marinho com frase branca centrada.', 'Pão fresco, no círculo azul.', 'Azul-marinho com frase branca centrada: o pão em destaque e o pedido em um toque.'),
    '1005': ('Verde-teal marcante com frase branca grande, painel de conta ao lado e selo de QR no canto.', 'Verde-teal com painel de conta.', 'Pão fresco, no banco verde-teal.', 'Verde-teal com painel de conta: o pão em destaque e o pedido em um toque.'),
    '1010': ('Preto elegante com mão segurando o telefone, frase branca grande em espanhol e botão rosa em destaque.', 'Preto elegante com telefone na mão.', 'Pão fresco, no preto elegante.', 'Preto elegante com telefone na mão: o pão em destaque e o pedido em um toque.'),
    '1011': ('Ilustração roxa e azul de cidade futurista com palmeiras, diamante flutuando e boas-vindas em preto embaixo.', 'Cidade roxa com diamante flutuando.', 'Pão fresco, na cidade roxa.', 'Cidade roxa com diamante flutuando: o pão em destaque e o pedido em um toque.'),
    '1017': ('Grade viva de projetos com amarelo, rosa e verde, ilustrações, livros e latas lado a lado sem hierarquia rígida.', 'Grade viva de projetos coloridos.', 'Pão fresco, na grade de projetos.', 'Grade viva de projetos coloridos: o pão em destaque e o pedido em um toque.'),
    '1018': ('Rosa pêssego com fotos de pessoas sorrindo recortadas, frase preta e rosa grande e botão amarelo-limão.', 'Rosa pêssego com rostos sorrindo.', 'Pão fresco, no time rosa.', 'Rosa pêssego com rostos sorrindo: o pão em destaque e o pedido em um toque.'),
    '1019': ('Roxo vibrante com frase branca gigante, cartão verde flutuando e fitas coloridas ondulando ao redor.', 'Roxo vibrante com cartão verde.', 'Pão fresco, no roxo do cartão.', 'Roxo vibrante com cartão verde: o pão em destaque e o pedido em um toque.'),
    '1021': ('Roxo profundo com tablet mostrando o painel, frase branca grande e faixa amarela de aviso no topo.', 'Roxo profundo com tablet do painel.', 'Pão fresco, no painel roxo.', 'Roxo profundo com tablet do painel: o pão em destaque e o pedido em um toque.'),
    '1023': ('Espaço escuro com foguete colorido, elefante azul flutuando e planeta laranja ao fundo, tudo divertido.', 'Foguete e elefante no espaço.', 'Pão fresco, no foguete espacial.', 'Foguete e elefante no espaço: o pão em destaque e o pedido em um toque.'),
    '1026': ('Céu roxo e laranja com montanhas ao fundo, frase branca de agentes de IA e painel colorido embaixo.', 'Céu roxo e laranja com painel colorido.', 'Pão fresco, no céu roxo e laranja.', 'Céu roxo e laranja com painel colorido: o pão em destaque e o pedido em um toque.'),
    '1029': ('Fundo creme com frase preta grande e grade de mockups coloridos de telas, pôsteres e embalagens embaixo.', 'Grade de mockups coloridos sobre o creme.', 'Pão fresco, na mesa de mockups.', 'Grade de mockups coloridos sobre o creme: o pão em destaque e o pedido em um toque.'),
    '1032': ('Rosa claro com tucano em voo, frase serifada preta e captura do painel embaixo, clima leve e tropical.', 'Rosa claro com tucano em voo.', 'Pão fresco, com o tucano rosa.', 'Rosa claro com tucano em voo: o pão em destaque e o pedido em um toque.'),
    '1036': ('Colagem colorida de projetos e blog: cartões vibrantes, tipografia editorial e clima de estúdio criativo em festa.', 'Colagem colorida de projetos em festa.', 'Pão fresco, na colagem colorida do estúdio.', 'Colagem colorida de projetos em festa: o pão em destaque e o pedido em um toque.'),
    '1037': ('Comunidade de IA em painel escuro: amarelo sorridente, código e dados lado a lado no clima de console.', 'Painel escuro de IA com amarelo sorridente.', 'Pão fresco, no console escuro da comunidade.', 'Painel escuro de IA com amarelo sorridente: o pão em destaque e o pedido em um toque.'),
    '1039': ('Página clara de crescimento de aplicativo: título direto, números de receita e telas de celular em fileira.', 'Página clara de crescimento com telas de aplicativo.', 'Pão fresco, na página clara de crescimento.', 'Página clara de crescimento com telas de aplicativo: o pão em destaque e o pedido em um toque.'),
    '1040': ('Herói preto de aplicativo criativo: letras brancas gigantes e miniaturas coloridas de arte ao redor.', 'Herói preto com letras brancas gigantes.', 'Pão fresco, no herói preto criativo.', 'Herói preto com letras brancas gigantes: o pão em destaque e o pedido em um toque.'),
    '1043': ('Notas minimalistas em branco: título sereno, selo da loja de aplicativos e fotos de ursos polares embaixo.', 'Branco sereno com ursos polares embaixo.', 'Pão fresco, nas notas brancas e serenas.', 'Branco sereno com ursos polares embaixo: o pão em destaque e o pedido em um toque.'),
    '1048': ('Ilustração colorida e lúdica: herói lilás com desenho de criaturas e frase de código sem medo.', 'Ilustração lúdica lilás de código sem medo.', 'Pão fresco, na ilustração lilás sem medo.', 'Ilustração lúdica lilás de código sem medo: o pão em destaque e o pedido em um toque.'),
    '1049': ('Cartão verde-limão gigante sobre branco: frase de staking independente com desenhos de linha e selo escuro.', 'Verde-limão gigante com desenhos de linha.', 'Pão fresco, no cartão verde-limão gigante.', 'Verde-limão gigante com desenhos de linha: o pão em destaque e o pedido em um toque.'),
    '1051': ('Sistema de atendimento em branco e verde: título limpo sobre foto de campo verde e cartões de conversa.', 'Branco e verde com campo ao fundo.', 'Pão fresco, no sistema branco e verde.', 'Branco e verde com campo ao fundo: o pão em destaque e o pedido em um toque.'),
    '1056': ('Grade de produto em cinza de estúdio: tênis coloridos em fileira com selo Pantone e clima de catálogo.', 'Tênis coloridos em grade cinza de estúdio.', 'Pão fresco, na grade cinza de tênis.', 'Tênis coloridos em grade cinza de estúdio: o pão em destaque e o pedido em um toque.'),
    '1059': ('Nome gigante em lilás: tipografia preta enorme sobre lilás com pôsteres editoriais embaixo.', 'Tipografia preta enorme sobre lilás.', 'Pão fresco, no nome gigante lilás.', 'Tipografia preta enorme sobre lilás: o pão em destaque e o pedido em um toque.'),
    '1060': ('Plataforma criativa com foto grande: mulher de fones dourados, título branco forte e clima de estúdio de produção.', 'Foto grande com fones dourados e título branco.', 'Pão fresco, na foto grande de fones dourados.', 'Foto grande com fones dourados e título branco: o pão em destaque e o pedido em um toque.'),
    '1062': ('Página creme e pêssego com serifada elegante: frase sobre lembrar tudo e organizar nada, com selo laranja.', 'Creme e pêssego com serifada elegante.', 'Pão fresco, na página creme de serifada elegante.', 'Creme e pêssego com serifada elegante: o pão em destaque e o pedido em um toque.'),
    '1068': ('Colagem de arte em grade branca: rabiscos verdes, pôsteres e retratos com clima de arquivo de estúdio.', 'Colagem de arte com rabiscos verdes.', 'Pão fresco, na colagem de arte do estúdio.', 'Colagem de arte com rabiscos verdes: o pão em destaque e o pedido em um toque.'),
    '1070': ('Revista criativa colorida: grade de capas vibrantes com ilustrações e fotos, título delicado no topo.', 'Grade colorida de revista criativa.', 'Pão fresco, na revista colorida criativa.', 'Grade colorida de revista criativa: o pão em destaque e o pedido em um toque.'),
    '1075': ('Jornadas de marketing em painel escuro: título branco forte e painel de gráficos coloridos ao lado.', 'Painel escuro com gráficos coloridos.', 'Pão fresco, no painel escuro de jornadas.', 'Painel escuro com gráficos coloridos: o pão em destaque e o pedido em um toque.'),
    '1076': ('Mensageiro em azul claro: celulares flutuando com conversas e título direto de fala livre.', 'Azul claro com celulares flutuando.', 'Pão fresco, no azul claro de fala livre.', 'Azul claro com celulares flutuando: o pão em destaque e o pedido em um toque.'),
    '1079': ('Estúdio parisiense em serifada gigante: frase de direção de arte sobre fotos de moda e beleza.', 'Serifada gigante parisiense sobre moda.', 'Pão fresco, na serifada gigante parisiense.', 'Serifada gigante parisiense sobre moda: o pão em destaque e o pedido em um toque.'),
    '1084': ('Dados de música em verde escuro: cubo tridimensional e rede de nós brilhando no clima de laboratório.', 'Verde escuro com cubo tridimensional brilhante.', 'Pão fresco, no verde escuro do cubo brilhante.', 'Verde escuro com cubo tridimensional brilhante: o pão em destaque e o pedido em um toque.'),
    '1086': ('Blocos tridimensionais em branco: peças isométricas coloridas e título limpo com clima de construção.', 'Blocos isométricos coloridos em branco.', 'Pão fresco, nos blocos coloridos em branco.', 'Blocos isométricos coloridos em branco: o pão em destaque e o pedido em um toque.'),
    '1087': ('Amarelo vivo com bolhas laranja: título preto gigante e esferas flutuando no clima de energia.', 'Amarelo vivo com bolhas laranja flutuando.', 'Pão fresco, no amarelo vivo de bolhas laranja.', 'Amarelo vivo com bolhas laranja flutuando: o pão em destaque e o pedido em um toque.'),
    '1094': ('Gerador de fontes em preto e arco-íris: nome gigante e barras degradê amarelo, laranja e vermelho.', 'Barras degradê arco-íris sobre preto.', 'Pão fresco, nas barras arco-íris sobre preto.', 'Barras degradê arco-íris sobre preto: o pão em destaque e o pedido em um toque.'),
    '1097': ('Podcast em branco com verde gigante: título enorme em verde-escuro e cartões de plataformas embaixo.', 'Título verde gigante sobre branco.', 'Pão fresco, no título verde gigante.', 'Título verde gigante sobre branco: o pão em destaque e o pedido em um toque.'),
    '1098': ('Contratação global em roxo dividido: frase de contratar em qualquer lugar e celular com aplicativo ao lado.', 'Roxo dividido com celular ao lado.', 'Pão fresco, no roxo dividido global.', 'Roxo dividido com celular ao lado: o pão em destaque e o pedido em um toque.'),
    '1099': ('Mercado de capitais em escuro profundo: título branco sobre fundo azul-violeta com gráfico subindo.', 'Escuro profundo com gráfico subindo.', 'Pão fresco, no escuro profundo do mercado.', 'Escuro profundo com gráfico subindo: o pão em destaque e o pedido em um toque.'),
    '1104': ('JavaScript descomplicado em branco: título simples, botões verdes e ilustração fofa de cachorro à mesa.', 'Branco simples com cachorro ilustrado à mesa.', 'Pão fresco, no branco do cachorro à mesa.', 'Branco simples com cachorro ilustrado à mesa: o pão em destaque e o pedido em um toque.'),
    '1117': ('Moda urbana em preto com verde neon: letras pixeladas gigantes sobre colagem de rostos.', 'Verde neon pixelado sobre rostos em preto.', 'Pão fresco, no verde neon pixelado.', 'Verde neon pixelado sobre rostos em preto: o pão em destaque e o pedido em um toque.'),
    '1118': ('Agência em laranja e vermelho: tipografia itálica enorme em cartaz de design de comunicação.', 'Cartaz laranja com tipografia itálica enorme.', 'Pão fresco, no cartaz laranja itálico.', 'Cartaz laranja com tipografia itálica enorme: o pão em destaque e o pedido em um toque.'),
    '1122': ('Sites lúdicos em explosão de cor: leque roxo, rosa e azul com frase de criação desde 2012.', 'Leque roxo e rosa de sites lúdicos.', 'Pão fresco, no leque roxo de sites lúdicos.', 'Leque roxo e rosa de sites lúdicos: o pão em destaque e o pedido em um toque.'),
    '1124': ('Doces em laranja vibrante: rapaz comendo bala, frase de menos açúcar e botão verde de compra.', 'Laranja vibrante de doces com botão verde.', 'Pão fresco, no laranja vibrante de doces.', 'Laranja vibrante de doces com botão verde: o pão em destaque e o pedido em um toque.'),
    '1130': ('Ferramenta criativa em laranja e vermelho: herói de impulso criativo com painel e depoimentos embaixo.', 'Herói laranja de impulso criativo.', 'Pão fresco, no herói laranja criativo.', 'Herói laranja de impulso criativo: o pão em destaque e o pedido em um toque.'),
    '1135': ('Portfólio fotográfico em branco: nome gigante em laranja com colagem de retratos e cenas.', 'Nome laranja gigante com colagem de retratos.', 'Pão fresco, no nome laranja de retratos.', 'Nome laranja gigante com colagem de retratos: o pão em destaque e o pedido em um toque.'),
    '1137': ('Ferramenta de conhecimento em branco: título serifado elegante sobre escultura verde de musgo.', 'Branco serifado com escultura de musgo.', 'Pão fresco, no branco da escultura de musgo.', 'Branco serifado com escultura de musgo: o pão em destaque e o pedido em um toque.'),
    '1141': ('Gestão de redes sociais em preto: título branco forte e foto de mulher trabalhando com painéis.', 'Preto forte com foto de trabalho e painéis.', 'Pão fresco, no preto de gestão de redes.', 'Preto forte com foto de trabalho e painéis: o pão em destaque e o pedido em um toque.'),
    '1142': ('Criador de sites em branco com traço fino: ilustrações de pessoas em linha e frase de site sem código.', 'Traço fino com ilustrações de pessoas.', 'Pão fresco, no traço fino sem código.', 'Traço fino com ilustrações de pessoas: o pão em destaque e o pedido em um toque.'),
    '1143': ('Cultura de conhecimento em roxo escuro: título branco e painel de documentos com selos de empresas.', 'Roxo escuro com painel de documentos.', 'Pão fresco, no roxo escuro de conhecimento.', 'Roxo escuro com painel de documentos: o pão em destaque e o pedido em um toque.'),
    '1154': ('Fonte solidária em verde-menta: letras gigantes com fantasma e castelo, texto de doação embaixo.', 'Verde-menta com letras gigantes e fantasma.', 'Pão fresco, no verde-menta de letras gigantes.', 'Verde-menta com letras gigantes e fantasma: o pão em destaque e o pedido em um toque.'),
    '1160': ('Café editorial em preto e branco: olho gigante, nome enorme e grade de cartazes de café.', 'Olho gigante preto e branco de café.', 'Pão fresco, no olho gigante do café.', 'Olho gigante preto e branco de café: o pão em destaque e o pedido em um toque.'),
    '1165': ('Finanças em roxo vibrante: título branco sobre futuro do dinheiro e celular com saldo em destaque.', 'Roxo vibrante com celular de saldo em destaque.', 'Pão fresco, no roxo vibrante das finanças.', 'Roxo vibrante com celular de saldo em destaque: o pão em destaque e o pedido em um toque.'),
    '1175': ('Design em degradê roxo e azul: pergunta criativa gigante e janela de criação em lilás claro.', 'Degradê roxo e azul de criação.', 'Pão fresco, no degradê roxo de criação.', 'Degradê roxo e azul de criação: o pão em destaque e o pedido em um toque.'),
    '1224': ('Estúdio de padrões em rosa e laranja: ondas listradas com bolas verdes e nome branco gigante.', 'Ondas rosa e laranja com bolas verdes.', 'Pão fresco, nas ondas rosa de bolas verdes.', 'Ondas rosa e laranja com bolas verdes: o pão em destaque e o pedido em um toque.'),
    '1245': ('Arte têxtil em amarelo pálido: título laranja gigante e casaco de retalhos coloridos ao lado.', 'Amarelo pálido com casaco de retalhos.', 'Pão fresco, no amarelo pálido de retalhos.', 'Amarelo pálido com casaco de retalhos: o pão em destaque e o pedido em um toque.'),
    '1262': ('Streaming em preto cinematográfico: título branco de filmes ilimitados sobre colagem de cartazes.', 'Preto cinematográfico de filmes ilimitados.', 'Pão fresco, no preto cinematográfico de filmes.', 'Preto cinematográfico de filmes ilimitados: o pão em destaque e o pedido em um toque.'),
    '1265': ('Portfólio em preto com pílulas pastéis: frase de ideias cotidianas com botões rosa, laranja e verde.', 'Preto com pílulas pastéis coloridas.', 'Pão fresco, no preto de pílulas pastéis.', 'Preto com pílulas pastéis coloridas: o pão em destaque e o pedido em um toque.'),
    '1278': ('Gestão de riscos em azul-marinho: título branco sobre cidade isométrica com torres e astronautas.', 'Azul-marinho com cidade isométrica.', 'Pão fresco, no azul-marinho da cidade isométrica.', 'Azul-marinho com cidade isométrica: o pão em destaque e o pedido em um toque.'),
    '1280': ('Embalagens em explosão de cor: montanha de pacotes coloridos de doces e salgados sobre branco.', 'Explosão colorida de embalagens de doces.', 'Pão fresco, na explosão de embalagens coloridas.', 'Explosão colorida de embalagens de doces: o pão em destaque e o pedido em um toque.'),
    '1285': ('Ilustrador em grade colorida: retratos e cenas desenhadas com frase de não fazer coisas normais.', 'Grade colorida de ilustrações desenhadas.', 'Pão fresco, na grade colorida de ilustrações.', 'Grade colorida de ilustrações desenhadas: o pão em destaque e o pedido em um toque.'),
    '1291': ('Manifesto pop em laranja forte: título preto gigante com fotos sobre azul e clima de revista.', 'Laranja forte de manifesto pop.', 'Pão fresco, no laranja forte do manifesto pop.', 'Laranja forte de manifesto pop: o pão em destaque e o pedido em um toque.'),
    '1301': ('Experiências de marca em branco: tipografia preta gigante com símbolos e coração no meio das palavras.', 'Tipografia preta gigante com coração.', 'Pão fresco, na tipografia de coração.', 'Tipografia preta gigante com coração: o pão em destaque e o pedido em um toque.'),
    '1334': ('Sustentabilidade em amarelo pálido: frase de circularidade com garrafa preta gigante em silhueta.', 'Amarelo pálido com garrafa preta gigante.', 'Pão fresco, no amarelo pálido da garrafa preta.', 'Amarelo pálido com garrafa preta gigante: o pão em destaque e o pedido em um toque.'),
    '1336': ('Organização visual em branco: título de coisas para fazer com formas tridimensionais coloridas.', 'Branco com formas tridimensionais coloridas.', 'Pão fresco, no branco de formas coloridas.', 'Branco com formas tridimensionais coloridas: o pão em destaque e o pedido em um toque.'),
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
                'phosphor', 'studio-orange', 'amber-ink', 'ocean-drift',
                'polished-gold', 'sprout-green')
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
    tok = json.load(open('/tmp/lote8/tokens/%s-tokens.json' % slug))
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
    for s in L8:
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
    with open(os.path.join(BASE, 'lote8.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print('lote8.json: %d estilos' % len(saida))
    for e in saida:
        t = e['tokens']
        print('%s %-22s %-10s %-7s bg=%s bg2=%s acento=%s at=%s texto=%s texto2=%s borda=%s' % (
            e['numero'], e['nome'][:22], e['layout'], e['tema'], t['bg'], t['bg2'], t['acento'], t['acento_texto'], t['texto'], t['texto2'], t['borda']))


if __name__ == '__main__':
    main()
