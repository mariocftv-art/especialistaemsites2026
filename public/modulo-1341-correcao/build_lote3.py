# Constrói lote3.json (estilos 0100–0139) a partir do catalogo-1341.json
# + tokens.json oficiais do Codecrate (baixados em /tmp/lote3/).
# Regras derivadas do lote 2 (conferidas no 0056 Superr):
# - layout: atribuído por julgamento estrutural (família piloto mais próxima)
# - raio + display: herdados da família piloto (como no lote 2)
# - bg = surface.canvas; bg2 = surface.surface-tint
# - acento = cor mais saturada da paleta; texto = tinta mais escura (não preto puro)
# - acento_texto = carvão mais escuro; texto2 = cinza médio da paleta ou #737373
# - borda = bg2 misturado 8% em direção ao texto
import json, math, os, colorsys

BASE = os.path.dirname(os.path.abspath(__file__))
CAT = json.load(open(os.path.join(BASE, 'catalogo-1341.json')))
L3 = CAT[99:139]  # 0100-0139

LAYOUTS = {
    '0100': 'seline', '0101': 'teenage', '0102': 'dimension', '0103': 'agence',
    '0104': 'seline', '0105': 'structured', '0106': 'dimension', '0107': 'raycast',
    '0108': 'structured', '0109': 'seline', '0110': 'raycast', '0111': 'agence',
    '0112': 'teenage', '0113': 'seline', '0114': 'structured', '0115': 'seline',
    '0116': 'hyer', '0117': 'oryzo', '0118': 'wise', '0119': 'dimension',
    '0120': 'teenage', '0121': 'hyer', '0122': 'dimension', '0123': 'seline',
    '0124': 'hyer', '0125': 'linear', '0126': 'agence', '0127': 'linear',
    '0128': 'structured', '0129': 'agence', '0130': 'hyer', '0131': 'oryzo',
    '0132': 'structured', '0133': 'wise', '0134': 'hyer', '0135': 'wise',
    '0136': 'oryzo', '0137': 'wise', '0138': 'hyer', '0139': 'structured',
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
    '0100': ('Linguagem de produtividade em tela branca: o violeta como única voz da marca, cartões em tons pastéis e botões em pílula.',
             'Violeta único sobre branco, cartões pastéis e o quadro em destaque.',
             'O pão no quadro, tudo no lugar.',
             'Tela branca com violeta e cartões pastéis: o pão em destaque e o pedido organizado em um toque.'),
    '0101': ('Balcão de delicatessen mediterrânea sob o sol: creme quente, tinta verde-oliva como madeira envelhecida e estouros de verde ácido.',
             'Creme, verde-oliva e verde ácido: o azeite em destaque, direto ao pedido.',
             'Pão fresco com azeite da casa.',
             'Creme quente e verde-oliva com um toque de verde ácido: o pão em destaque e o pedido em um toque.'),
    '0102': ('Sala de projeção à meia-noite: tela quase preta, um único holofote azul e tipo display grande flutuando como título de filme.',
             'Preto de cinema com um azul de holofote e tipo gigante.',
             'Pão fresco sob o holofote.',
             'Tela escura com um azul de destaque: o pão em cena e o pedido em um toque.'),
    '0103': ('Parede de galeria em movimento: cinza pálido, tipografia gigante e uma pilha irregular de prévias que quebra a grade.',
             'Cinza de galeria com tipo enorme e as prévias em colagem.',
             'Pão fresco, emoldurado como arte.',
             'Cinza claro com tipo grande e prévias em colagem: o pão em destaque e o pedido em um toque.'),
    '0104': ('Verde-floresta como tela principal e lavagens pastéis: otimismo de saúde, com menta, lavanda e pêssego.',
             'Verde-floresta com pastéis suaves e o pedido como cuidado.',
             'Pão fresco, cuidado de verdade.',
             'Verde profundo com tons pastéis: o pão em destaque e o pedido em um toque.'),
    '0105': ('Dossiê técnico em branco: tipo preto exato, campos brancos expansivos e fotografia em tela cheia.',
             'Branco de documento com tipo preto exato e foto em tela cheia.',
             'Pão fresco, medido no ponto.',
             'Branco técnico com tipo preto exato: o pão em destaque e o pedido em um toque.'),
    '0106': ('Vazio quase preto onde a luz vira produto: carvão fosco, tipo pérola sussurrando e um único violeta prismático.',
             'Preto aveludado com luz violeta e tipo sussurrando.',
             'Pão fresco sob luz violeta.',
             'Carvão fosco com um violeta de aurora: o pão em destaque e o pedido em um toque.'),
    '0107': ('Terminal luminoso: espaço de trabalho quase preto, tipo branca precisa, bordas finas e luz espectral.',
             'Preto de terminal com tipo branca precisa e bordas finas.',
             'Pão fresco, no ponto exato.',
             'Preto de terminal com tipo branca e um brilho de sinal: o pão em destaque e o pedido em um toque.'),
    '0108': ('Mundo violeta suave: tela quase branca que sangra para seções violeta profundo, tudo em pílulas macias.',
             'Lavanda e violeta profundo em pílulas macias.',
             'Pão fresco com um toque violeta.',
             'Branco suave com violeta profundo: o pão em destaque e o pedido em um toque.'),
    '0109': ('Estufa botânica sobre papel creme: sálvia, verde-limão e painéis azul-ardósia que parecem uma estufa desenhada.',
             'Creme com sálvia e verde-limão, como uma estufa no papel.',
             'Pão fresco, direto da estufa.',
             'Creme com verde sálvia e um toque de limão: o pão em destaque e o pedido em um toque.'),
    '0110': ('Infraestrutura à noite: tela preta pura, tipo branca leve e um único laranja saturado que acende a ação.',
             'Preto puro com um laranja que acende tudo.',
             'Pão fresco, aceso na hora.',
             'Preto puro com um laranja de sinal: o pão em destaque e o pedido em um toque.'),
    '0111': ('Cartão de título de cinema sobre veludo preto: quase nada de cor, tipo branca e um único vermelho fazendo todo o trabalho.',
             'Preto de veludo com tipo branca e um vermelho só.',
             'Pão fresco, em cartaz.',
             'Preto de veludo com tipo branca e um vermelho de sinal: o pão em destaque e o pedido em um toque.'),
    '0112': ('Lookbook editorial sobre papel branco: a fotografia do produto é toda a linguagem, com tinta preta e quase nada de interface.',
             'Branco de papel com foto em destaque e tinta preta.',
             'Pão fresco, em editorial.',
             'Branco de papel com foto grande e tinta preta: o pão em destaque e o pedido em um toque.'),
    '0113': ('Janela de destino em panorama: foto de viagem em tela cheia com a navegação e a busca suspensas sobre ela.',
             'Foto de destino em tela cheia com a busca por cima.',
             'Pão fresco, direto do destino.',
             'Foto em tela cheia com controles brancos por cima: o pão em destaque e o pedido em um toque.'),
    '0114': ('Painel de aeroporto que vira torre de controle: branco nítido em cima, violeta da meia-noite com telas brilhando embaixo.',
             'Branco de painel que corta para violeta da meia-noite.',
             'Pão fresco, pronto pra decolar.',
             'Branco de painel com violeta da meia-noite: o pão em destaque e o pedido em um toque.'),
    '0115': ('Papel creme quente com acentos de grafite: superfícies planas em pedra sálvia e um único ponto verde vivo.',
             'Creme quente com grafite e um ponto verde vivo.',
             'Pão fresco, no papel certo.',
             'Creme quente com grafite e um verde de sinal: o pão em destaque e o pedido em um toque.'),
    '0116': ('Cinema doméstico silencioso: página editorial pálida que abre para cenas de filme, com rótulos minúsculos e pílulas monocromáticas.',
             'Página pálida com cenas de cinema e rótulos mínimos.',
             'Pão fresco, cena por cena.',
             'Branco editorial com cenas de filme: o pão em destaque e o pedido em um toque.'),
    '0117': ('Brasserie sob a luz de velas: telas verde-oliva escuras, comida como natureza-morta editorial e um clarão de amarelo-limão.',
             'Verde-oliva escuro com comida em still-life e amarelo-limão.',
             'Pão fresco, à luz de velas.',
             'Verde-oliva escuro com um amarelo-limão: o pão em destaque e o pedido em um toque.'),
    '0118': ('Promessa clínica em cinema: heróis de fotografia escura que viram superfícies brancas, com um laranja de nascer do sol.',
             'Foto escura que vira branco, com laranja de nascer do sol.',
             'Pão fresco, com energia total.',
             'Foto escura com branco nítido e laranja de sinal: o pão em destaque e o pedido em um toque.'),
    '0119': ('Espaço de trabalho cósmico: tela quase preta com uma aurora violeta-âmbar cortando o herói e uma grade quieta embaixo.',
             'Preto cósmico com aurora violeta-âmbar.',
             'Pão fresco, sob a aurora.',
             'Preto cósmico com aurora violeta e âmbar: o pão em destaque e o pedido em um toque.'),
    '0120': ('Cafeteria editorial impressa em tinta escarlate sobre papel de açougue: um único vermelho agressivo em cada superfície.',
             'Vermelho escarlate sobre papel quente, direto ao pedido.',
             'Pão fresco, tinta vermelha.',
             'Papel quente com vermelho escarlate: o pão em destaque e o pedido em um toque.'),
    '0121': ('Revista literária ao lado da fogueira: tela bege quente com ilustrações pintadas à mão e tipo editorial.',
             'Bege quente com ilustrações pintadas à mão.',
             'Pão fresco, contado como história.',
             'Bege quente com ilustrações à mão: o pão em destaque e o pedido em um toque.'),
    '0122': ('Observatório ao entardecer em névoa lavanda: tinta violeta profunda comandando sobre uma atmosfera lilás.',
             'Violeta profundo sobre névoa lavanda.',
             'Pão fresco, sob a névoa lilás.',
             'Lavanda suave com violeta profundo: o pão em destaque e o pedido em um toque.'),
    '0123': ('Plataforma de pesquisa sob o sol: tela bege quente com superfícies menta e blush, e serifada literária.',
             'Bege quente com menta e blush, tipo serifada.',
             'Pão fresco, ouvido de verdade.',
             'Bege quente com menta e blush: o pão em destaque e o pedido em um toque.'),
    '0124': ('Pergaminho quente impresso: tinta sobre papel osso, com o barro como único respiro de cor.',
             'Papel osso com tinta quente e um barro só.',
             'Pão fresco, escrito à mão.',
             'Pergaminho quente com tinta e barro: o pão em destaque e o pedido em um toque.'),
    '0125': ('Ferramenta de desenvolvedor quase monocromática: tela branca, texto carvão e zero ruído de cor.',
             'Branco clínico com texto carvão, sem cor.',
             'Pão fresco, sem ruído.',
             'Branco clínico com texto carvão: o pão em destaque e o pedido em um toque.'),
    '0126': ('Jornal de arquitetura sobre papel osso: grade tipográfica maximalista interrompida por uma seção índigo violenta.',
             'Papel osso com grade maximalista e índigo violento.',
             'Pão fresco, em página de jornal.',
             'Papel osso com tipo gigante e índigo: o pão em destaque e o pedido em um toque.'),
    '0127': ('Diagramas de infraestrutura: papel milimetrado quente, tipo laranja em destaque e numerais monoespaçados.',
             'Papel milimetrado com laranja de marca-texto.',
             'Pão fresco, marcado em laranja.',
             'Papel quente com laranja de destaque: o pão em destaque e o pedido em um toque.'),
    '0128': ('Estufa neobotânica de claro e escuro: seções verde-floresta profundo alternando com painéis branco-osso e neon verde.',
             'Verde-floresta que corta para branco-osso com neon.',
             'Pão fresco, direto da estufa.',
             'Verde-floresta com branco-osso e neon: o pão em destaque e o pedido em um toque.'),
    '0129': ('Portfólio editorial escuro: tela quase preta com manchetes gigantes e quietas e um único violeta vivo.',
             'Preto editorial com manchete gigante e violeta vivo.',
             'Pão fresco, em manchete.',
             'Preto editorial com tipo gigante e violeta: o pão em destaque e o pedido em um toque.'),
    '0130': ('Mural de polaroids sobre papel creme: tinta azul-marinho profunda em todo o texto e superfícies pastéis quentes.',
             'Papel creme com tinta azul-marinho e pastéis quentes.',
             'Pão fresco, guardado na memória.',
             'Papel creme com azul-marinho e pastéis: o pão em destaque e o pedido em um toque.'),
    '0131': ('Sessão privada depois do escuro: tela preta total com retratos quentes de cinema e uma única lâmpada quente.',
             'Preto total com retrato quente e uma lâmpada só.',
             'Pão fresco, sob a luz da sala.',
             'Preto total com retrato quente e luz de lâmpada: o pão em destaque e o pedido em um toque.'),
    '0132': ('Zine editorial quente: papel creme, pôsteres em serifada gigante, notas em mono e um marca-texto amarelo.',
             'Papel creme com serifada gigante e marca-texto amarelo.',
             'Pão fresco, em letras grandes.',
             'Papel creme com serifada gigante e amarelo: o pão em destaque e o pedido em um toque.'),
    '0133': ('Utilidade monocromática com toque humano: preto e branco precisos, tipografia amigável e formas arredondadas.',
             'Preto e branco preciso com formas arredondadas.',
             'Pão fresco, marcado na hora.',
             'Preto e branco com formas redondas: o pão em destaque e o pedido em um toque.'),
    '0134': ('Diário de cabana sobre papel creme: cada página um postal da mata, com foto ao lado do texto.',
             'Papel creme com foto de cabana ao lado do texto.',
             'Pão fresco, direto da cabana.',
             'Papel creme com foto ao lado do texto: o pão em destaque e o pedido em um toque.'),
    '0135': ('Caderno de contas em papel kraft sob lâmpada âmbar: papel creme, tinta espresso e um destaque quente.',
             'Papel creme com tinta espresso e destaque âmbar.',
             'Pão fresco, com as contas em dia.',
             'Papel creme com tinta espresso e âmbar: o pão em destaque e o pedido em um toque.'),
    '0136': ('Diário de boticário sobre pergaminho: serifada de autoridade quieta e papel creme quente.',
             'Pergaminho com serifada quieta e creme quente.',
             'Pão fresco, feito com calma.',
             'Pergaminho com serifada e creme quente: o pão em destaque e o pedido em um toque.'),
    '0137': ('Banco editorial monocromático: superfícies brancas, tinta grafite, divisórias finas e uma única fita azul.',
             'Branco e grafite com uma fita azul só.',
             'Pão fresco, sem complicação.',
             'Branco com grafite e uma fita azul: o pão em destaque e o pedido em um toque.'),
    '0138': ('Maquete arquitetônica sob o sol: precisão de planta com o calor da luz natural e muito espaço vazio.',
             'Papel quente com precisão de planta e luz natural.',
             'Pão fresco, desenhado com luz.',
             'Papel quente com precisão de planta: o pão em destaque e o pedido em um toque.'),
    '0139': ('Jornal clínico na luz da manhã: tela branca, verde-floresta contido e uma palavra verde ancorando a página.',
             'Branco clínico com verde-floresta e uma palavra só.',
             'Pão fresco, com a palavra certa.',
             'Branco clínico com verde-floresta: o pão em destaque e o pedido em um toque.'),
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
    def andar(d, prefix=''):
        for k, v in d.items():
            if isinstance(v, dict) and '$value' in v and isinstance(v['$value'], str) and v['$value'].startswith('#'):
                cores[prefix + k] = v['$value']
            elif isinstance(v, dict):
                andar(v, prefix + k + '.')
    for secao in ('color', 'surface'):
        andar(tok.get(secao, {}))
    return cores


STRICT_BRAND = ('brand', 'accent', 'marker', 'primary', 'iris', 'glow',
                'spotlight', 'hero', 'pop')
FUNCIONAL = ('syntax', 'code', 'token', 'success', 'error', 'warning', 'info')


def contraste(a, b):
    la, lb = lum(hex_rgb(a)), lum(hex_rgb(b))
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def derivar_tokens(slug, layout, tema, cores_catalogo):
    tok = json.load(open('/tmp/lote3/%s-tokens.json' % slug))
    cores = coletar_cores(tok)
    surf = tok.get('surface', {})
    items = [(n, h) for n, h in cores.items()]
    baixo_sat = [(n, h) for n, h in items if sat(hex_rgb(h)) < 0.25]
    escuro = (tema == 'escuro')
    # --- bg / bg2 (tema-aware; bg2 sempre superfície neutra) ---
    if escuro:
        canvas = [h for n, h in items if 'canvas' in n.lower()]
        bg = min(canvas, key=lambda h: lum(hex_rgb(h))) if canvas else None
        if not bg:
            escuros = [h for _, h in items if lum(hex_rgb(h)) > 0.001]
            bg = min(escuros, key=lambda h: lum(hex_rgb(h))) if escuros else '#000000'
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
        escuros = [h for _, h in items if lum(hex_rgb(h)) > 0.001]
        texto = min(escuros, key=lambda h: lum(hex_rgb(h))) if escuros else min(items, key=lambda x: lum(hex_rgb(x[1])))[1]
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
        br = [(n, h) for n, h in items if marca(n) and sat(hex_rgb(h)) > 0.3 and lum(hex_rgb(h)) > 0.08]
        if br:
            acento = max(br, key=lambda x: sat(hex_rgb(x[1])))[1]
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
    for s in L3:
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
    with open(os.path.join(BASE, 'lote3.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print('lote3.json: %d estilos' % len(saida))
    for e in saida:
        t = e['tokens']
        print('%s %-22s %-10s %-7s bg=%s bg2=%s acento=%s at=%s texto=%s texto2=%s borda=%s' % (
            e['numero'], e['nome'][:22], e['layout'], e['tema'], t['bg'], t['bg2'], t['acento'], t['acento_texto'], t['texto'], t['texto2'], t['borda']))


if __name__ == '__main__':
    main()

