# Constrói lote6.json (estilos 0223–0264, pulando as Apples 0222, 0230, 0233)
# a partir do catalogo-1341.json + tokens.json oficiais do Codecrate
# (baixados em /tmp/lote6/).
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
L6 = [s for s in CAT[221:264] if 'apple' not in s['slug'].lower()]  # 0223-0264, sem as Apples 0222, 0230, 0233

LAYOUTS = {
    '0223': 'agence', '0224': 'dimension', '0225': 'dimension', '0226': 'seline',
    '0227': 'dimension', '0228': 'structured', '0229': 'teenage', '0231': 'dimension',
    '0232': 'linear', '0234': 'teenage', '0235': 'oryzo', '0236': 'dimension',
    '0237': 'seline', '0238': 'agence', '0239': 'structured', '0240': 'agence',
    '0241': 'raycast', '0242': 'seline', '0243': 'linear', '0244': 'linear',
    '0245': 'dimension', '0246': 'teenage', '0247': 'structured', '0248': 'dimension',
    '0249': 'oryzo', '0250': 'teenage', '0251': 'dimension', '0252': 'agence',
    '0253': 'dimension', '0254': 'dimension', '0255': 'linear', '0256': 'linear',
    '0257': 'oryzo', '0258': 'teenage', '0259': 'hyer', '0260': 'teenage',
    '0261': 'linear', '0262': 'structured', '0263': 'raycast', '0264': 'structured',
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
    '0223': ('Capa de revista de moda sobre linho branco: só tinta preta e papel branco, com nomes em serifada leve e um ARTWORLD gigante em preto.',
             'Preto e branco de capa de revista, só tipografia.',
             'Pão fresco, na capa da revista.',
             'Capa de revista em preto e branco: o pão em destaque e o pedido em um toque.'),
    '0224': ('Sala escura de palco com um só azul neon: fundo quase preto, capas de disco coloridas e o azul sinalizando cada link.',
             'Preto de palco com azul neon só.',
             'Pão fresco, no palco escuro.',
             'Preto de palco com azul neon: o pão em destaque e o pedido em um toque.'),
    '0225': ('Palco sonoro na beira do mar: foto de campanha varrendo a tela, tipo condensada preta e controles brancos de precisão.',
             'Foto de campanha com tipo preta e azul.',
             'Pão fresco, na beira do mar.',
             'Palco sonoro com azul de acorde: o pão em destaque e o pedido em um toque.'),
    '0226': ('Central de comando em lima elétrico sobre papel quente: creme, tinta quase preta e um lima que acende cada botão.',
             'Papel quente com lima elétrico.',
             'Pão fresco, com lima elétrico.',
             'Creme quente com lima elétrico: o pão em destaque e o pedido em um toque.'),
    '0227': ('Parede de galeria para metal esculpido: branco total, tipo cinza-grafite e o carro como única cor da página.',
             'Branco de galeria com o carro em destaque.',
             'Pão fresco, na galeria de carros.',
             'Branco de galeria com grafite: o pão em destaque e o pedido em um toque.'),
    '0228': ('Observatório editorial sobre papel creme: serifada contemporânea, tinta morena e um sussurro de verde-amarelado só.',
             'Creme de jornal com serifada e verde suave.',
             'Pão fresco, no observatório.',
             'Papel creme com serifada: o pão em destaque e o pedido em um toque.'),
    '0229': ('Botica retrô em creme de sol: verde-floresta segurando cada título, latas em tons pastel e um vermelho-vinho de selo.',
             'Creme de botica com verde-floresta e pastel.',
             'Pão fresco, na fonte de refrigerante.',
             'Creme de botica com verde-floresta: o pão em destaque e o pedido em um toque.'),
    '0231': ('Oficina de robôs ao entardecer: papel branco-quente com tipo preta e um herói escuro de máquina em destaque.',
             'Branco técnico com herói escuro de máquina.',
             'Pão fresco, na oficina de robôs.',
             'Branco técnico com preto de máquina: o pão em destaque e o pedido em um toque.'),
    '0232': ('Sala de mármore quente para arquitetos de cartão: creme, tinta terrosa e três acentos decididos — laranja, violeta e verde.',
             'Mármore quente com laranja, violeta e verde.',
             'Pão fresco, na sala de mármore.',
             'Mármore quente com laranja brasa: o pão em destaque e o pedido em um toque.'),
    '0234': ('Fliperama de videogame antigo flutuando sobre papel de céu: letras quadradas de jogo, laranja de brasa e uma janela de aplicativo no meio.',
             'Papel de céu com letras de jogo e laranja de brasa.',
             'Pão fresco, no fliperama.',
             'Céu de papel com laranja de brasa: o pão em destaque e o pedido em um toque.'),
    '0235': ('Manhã de surfe sobre prateleira de produtos: céu branco-quente, foto de oceano e um azul-marinho segurando cada texto.',
             'Branco de manhã com azul-marinho e mar.',
             'Pão fresco, na manhã de surfe.',
             'Branco de manhã com azul-marinho: o pão em destaque e o pedido em um toque.'),
    '0236': ('Vitrine de galeria preta: produtos flutuando no vazio escuro, iluminados como peças de museu, sem mais nenhuma cor.',
             'Preto de galeria com produto flutuando.',
             'Pão fresco, na galeria escura.',
             'Preto de museu com produto em destaque: o pão em destaque e o pedido em um toque.'),
    '0237': ('Centro de comando no cume ao entardecer: índigo da meia-noite, horizonte de montanha e um azul elétrico com um amarelo só.',
             'Índigo da meia-noite com azul elétrico.',
             'Pão fresco, no cume ao entardecer.',
             'Índigo da meia-noite com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0238': ('Retrato editorial nórdico: página de revista com olhar de modelo, letreiro gigante em serifada condensada e névoa azul-clara.',
             'Branco nórdico com letreiro gigante.',
             'Pão fresco, na capa nórdica.',
             'Branco nórdico com tinta profunda: o pão em destaque e o pedido em um toque.'),
    '0239': ('Parede de galeria editorial em mármore branco: só papel e tinta, com uma serifada sob medida carregando a voz da marca.',
             'Mármore branco com tinta e serifada só.',
             'Pão fresco, na galeria de moda.',
             'Mármore branco com tinta preta: o pão em destaque e o pedido em um toque.'),
    '0240': ('Cartaz de parque vintage sobre papel creme: herói verde-floresta com montanhas desenhadas e um verde vivo com amarelo-sol.',
             'Verde-floresta de cartaz com amarelo-sol.',
             'Pão fresco, no parque.',
             'Verde-floresta de cartaz com amarelo: o pão em destaque e o pedido em um toque.'),
    '0241': ('Centro de comando no espaço profundo: preto quase total, tipo branca flutuando e diagramas concêntricos em verde-água.',
             'Preto espacial com verde-água e menta.',
             'Pão fresco, no espaço profundo.',
             'Preto espacial com menta: o pão em destaque e o pedido em um toque.'),
    '0242': ('Caderno de linho quente sob a luz da manhã: creme, superfícies brancas e um só laranja vivo pontuando cada ação.',
             'Linho quente com laranja vivo só.',
             'Pão fresco, no caderno de linho.',
             'Linho quente com laranja vivo: o pão em destaque e o pedido em um toque.'),
    '0243': ('Piso de negociação à meia-noite: ardósia fria quase preta, linhas finas no escuro e uma só brasa laranja acesa.',
             'Abismo à meia-noite com brasa só.',
             'Pão fresco, no pregão da meia-noite.',
             'Abismo com brasa laranja: o pão em destaque e o pedido em um toque.'),
    '0244': ('Observatório lilás sob vidro: branco quente e macio, bordas em violeta profundo e cartões em tons pastel de espécime.',
             'Branco quente com violeta profundo.',
             'Pão fresco, no observatório lilás.',
             'Branco quente com violeta: o pão em destaque e o pedido em um toque.'),
    '0245': ('Ateliê editorial monocromático sobre papel osso: creme, fotografia de moda em tela cheia e a grade como única decoração.',
             'Papel osso com foto de moda em tela cheia.',
             'Pão fresco, no ateliê de moda.',
             'Papel osso com preto de ateliê: o pão em destaque e o pedido em um toque.'),
    '0246': ('Mostruário sueco ao sol: tipo preta sobre branco quente e painéis amarelos planos funcionando como zonas de ação.',
             'Branco sueco com amarelo plano.',
             'Pão fresco, no mostruário sueco.',
             'Branco quente com amarelo sueco: o pão em destaque e o pedido em um toque.'),
    '0247': ('Conservatório botânico sobre pergaminho quente: creme com espécimes verdes vivos e um só cômodo de floresta escura.',
             'Pergaminho quente com verde-floresta.',
             'Pão fresco, no conservatório.',
             'Pergaminho com verde-floresta: o pão em destaque e o pedido em um toque.'),
    '0248': ('Mostruário cinematográfico em monocromo: preto, branco e cinza, com tipografia gigante de produto e foto escura em tela cheia.',
             'Monocromo de cinema com tipo gigante.',
             'Pão fresco, no mostruário de cinema.',
             'Monocromo de cinema: o pão em destaque e o pedido em um toque.'),
    '0249': ('Chão de fábrica em planta sobre velino quente: creme, tipografia carvão em peso leve e foto industrial em tela cheia.',
             'Velino quente com foto de fábrica.',
             'Pão fresco, no chão de fábrica.',
             'Velino quente com carvão: o pão em destaque e o pedido em um toque.'),
    '0250': ('Revista da meia-noite com um marca-texto amarelo: página preta, tipo branca e um limão vivo dizendo "aperte aqui".',
             'Preto de revista com amarelo marca-texto.',
             'Pão fresco, na revista da meia-noite.',
             'Preto com amarelo marca-texto: o pão em destaque e o pedido em um toque.'),
    '0251': ('Ateliê de escultor sobre mármore branco: superfícies monolíticas, tipo minúscula em caixa-baixa e um só faísca cobalto.',
             'Mármore branco com faísca cobalto.',
             'Pão fresco, no ateliê de escultor.',
             'Mármore branco com cobalto elétrico: o pão em destaque e o pedido em um toque.'),
    '0252': ('Monólito editorial em branco-mármore: tipo preta gigante com confiança total e um só clarão de amarelo elétrico.',
             'Branco-mármore com amarelo elétrico só.',
             'Pão fresco, no monólito.',
             'Branco-mármore com amarelo elétrico: o pão em destaque e o pedido em um toque.'),
    '0253': ('Galeria cinematográfica em preto e branco: drama de escala e contraste, com fotografia em tela cheia no lugar de cor.',
             'Preto e branco de cinema, só escala.',
             'Pão fresco, na galeria de cinema.',
             'Preto e branco de cinema: o pão em destaque e o pedido em um toque.'),
    '0254': ('Pílula laranja quente sobre branco frio: um só objeto, um só acento e uma só fonte, como produto fotografado ao sol.',
             'Branco frio com laranja quente só.',
             'Pão fresco, ao sol da manhã.',
             'Branco frio com laranja quente: o pão em destaque e o pedido em um toque.'),
    '0255': ('Grade de quadradinhos violeta sobre papel de desenho: canvas quase branco, tipo ardósia e um só violeta saturado em cada ação.',
             'Branco de desenho com violeta saturado.',
             'Pão fresco, na prancheta.',
             'Branco com violeta: o pão em destaque e o pedido em um toque.'),
    '0256': ('Papel creme ao sol com pulso cobalto: canvas quente de papel, tipo calma e um só azul elétrico em cada botão.',
             'Creme ao sol com cobalto elétrico.',
             'Pão fresco, no escritório ao sol.',
             'Creme ao sol com cobalto: o pão em destaque e o pedido em um toque.'),
    '0257': ('Tipo monumental flutuando em céu de gradiente: fotografia de aviação em tela cheia e um azul jato como único acento.',
             'Céu de gradiente com azul jato.',
             'Pão fresco, nas nuvens.',
             'Céu com azul jato: o pão em destaque e o pedido em um toque.'),
    '0258': ('Doce de arco-íris flutuando no céu de algodão-doce: letras redondas, acentos de bala e mascotes 3D em fundo pastel.',
             'Céu pastel com doce de arco-íris.',
             'Pão fresco, no céu de algodão-doce.',
             'Céu pastel com laranja doce: o pão em destaque e o pedido em um toque.'),
    '0259': ('Amarelo de cautela em alta voltagem sobre aço da meia-noite: preto profundo com um amarelo vivo que é atmosfera e acento.',
             'Aço da meia-noite com amarelo de cautela.',
             'Pão fresco, em alta voltagem.',
             'Aço da meia-noite com amarelo: o pão em destaque e o pedido em um toque.'),
    '0260': ('Painel rosa com adesivos humanos: rosa saturado no topo, tipo quase preta e fotos recortadas como figurinhas.',
             'Rosa de painel com amarelo sinal.',
             'Pão fresco, no painel rosa.',
             'Rosa de painel com amarelo: o pão em destaque e o pedido em um toque.'),
    '0261': ('Quadro branco iluminado por lâmpada coral: tipo preta autoritária sobre branco respirando, com um clarão coral e um azul-marinho.',
             'Branco de quadro com coral quente.',
             'Pão fresco, no quadro branco.',
             'Branco com coral quente: o pão em destaque e o pedido em um toque.'),
    '0262': ('Papel de revista sobre creme quente: canvas osso, fotografia editorial em tela cheia e um só lima vivo com serifada.',
             'Creme de revista com lima vivo.',
             'Pão fresco, na revista.',
             'Creme de revista com lima: o pão em destaque e o pedido em um toque.'),
    '0263': ('Terminal de fósforo na sala de servidores: canvas quase preto, tipo verde-pálida e um só lima vivo como LED de status.',
             'Preto de servidor com lima fósforo.',
             'Pão fresco, no terminal.',
             'Preto de servidor com lima: o pão em destaque e o pedido em um toque.'),
    '0264': ('Jornal de creme com câmaras de veludo escuro: serifada gigante em peso leve, verde-floresta profundo e um âmbar quente.',
             'Creme de jornal com verde-floresta e âmbar.',
             'Pão fresco, no jornal.',
             'Creme de jornal com verde-floresta: o pão em destaque e o pedido em um toque.'),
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
                'highlighter', 'volt', 'tangerine', 'hot-pink')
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
    tok = json.load(open('/tmp/lote6/%s-tokens.json' % slug))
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
    for s in L6:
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
    with open(os.path.join(BASE, 'lote6.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print('lote6.json: %d estilos' % len(saida))
    for e in saida:
        t = e['tokens']
        print('%s %-22s %-10s %-7s bg=%s bg2=%s acento=%s at=%s texto=%s texto2=%s borda=%s' % (
            e['numero'], e['nome'][:22], e['layout'], e['tema'], t['bg'], t['bg2'], t['acento'], t['acento_texto'], t['texto'], t['texto2'], t['borda']))


if __name__ == '__main__':
    main()
