# Constrói lote5.json (estilos 0181–0221, pulando a Apple 0218) a partir do
# catalogo-1341.json + tokens.json oficiais do Codecrate (baixados em /tmp/lote5/).
# Mesmo método do build_lote4.py — regras derivadas do lote 2 (conferidas no 0056 Superr):
# - layout: atribuído por julgamento estrutural (família piloto mais próxima)
# - raio + display: herdados da família piloto (como no lote 2)
# - bg = surface.canvas; bg2 = surface.surface-tint
# - acento = cor mais saturada da paleta; texto = tinta mais escura (não preto puro)
# - acento_texto = carvão mais escuro; texto2 = cinza médio da paleta ou #737373
# - borda = bg2 misturado 8% em direção ao texto
# - guarda de luminosidade do acento (lum>0.08), que corrigiu o Frame.io 0102
import json, math, os, colorsys

BASE = os.path.dirname(os.path.abspath(__file__))
CAT = json.load(open(os.path.join(BASE, 'catalogo-1341.json')))
L5 = [s for s in CAT[180:221] if s['numero'] != '0218']  # 0181-0221, sem a Apple 0218

LAYOUTS = {
    '0181': 'dimension', '0182': 'raycast', '0183': 'structured', '0184': 'structured',
    '0185': 'linear', '0186': 'seline', '0187': 'seline', '0188': 'raycast',
    '0189': 'wise', '0190': 'raycast', '0191': 'teenage', '0192': 'agence',
    '0193': 'teenage', '0194': 'linear', '0195': 'seline', '0196': 'agence',
    '0197': 'agence', '0198': 'structured', '0199': 'seline', '0200': 'linear',
    '0201': 'structured', '0202': 'dimension', '0203': 'seline', '0204': 'linear',
    '0205': 'agence', '0206': 'dimension', '0207': 'raycast', '0208': 'seline',
    '0209': 'linear', '0210': 'raycast', '0211': 'teenage', '0212': 'seline',
    '0213': 'linear', '0214': 'dimension', '0215': 'hyer', '0216': 'agence',
    '0217': 'hyer', '0219': 'dimension', '0220': 'oryzo', '0221': 'seline',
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
    '0181': ('Vazio aeroespacial quase preto com um só azul elétrico: o produto emerge da sombra e o resto abre numa grade editorial cinza-clara.',
             'Preto aeroespacial com um azul elétrico só.',
             'Pão fresco, saído da sombra.',
             'Preto aeroespacial com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0182': ('Planta riscada em obsidiana: tipo e fios finos esculpem o branco do preto puro, com um flash ocasional.',
             'Obsidiana com tipo esculpida em luz.',
             'Pão fresco, esculpido na luz.',
             'Obsidiana com fios de luz: o pão em destaque e o pedido em um toque.'),
    '0183': ('Caderno toscano de vista para o mar sobre linho cru: papel quente, areia e sal.',
             'Papel toscano com vista para o mar.',
             'Pão fresco, com vista para o mar.',
             'Linho cru com areia e sal: o pão em destaque e o pedido em um toque.'),
    '0184': ('Ateliê editorial quente: papel creme, tinta carvão e um só ponto laranja-brasa de ênfase.',
             'Papel creme com tinta carvão e brasa.',
             'Pão fresco, no ateliê da casa.',
             'Papel creme com tinta carvão e brasa: o pão em destaque e o pedido em um toque.'),
    '0185': ('Palco berinjela com holofotes brancos: roxo profundo em trechos escuros e um canvas quase branco.',
             'Berinjela com holofotes brancos.',
             'Pão fresco, no palco.',
             'Berinjela com branco de holofote: o pão em destaque e o pedido em um toque.'),
    '0186': ('Sala de leitura reservada: branco aberto ao redor de texto grafite decisivo, com pequenos sinais violeta.',
             'Branco de leitura com texto grafite e violeta.',
             'Pão fresco, na sala de leitura.',
             'Branco aberto com grafite e violeta: o pão em destaque e o pedido em um toque.'),
    '0187': ('Editorial arquitetônico sobre mármore branco: quase branco, quase preto e um cobalto vivo só.',
             'Mármore branco com cobalto vivo.',
             'Pão fresco, sobre mármore.',
             'Mármore branco com cobalto vivo: o pão em destaque e o pedido em um toque.'),
    '0188': ('Cofre da meia-noite com fechaduras de menta: cacau quase preto com um menta que perfura a superfície.',
             'Cofre escuro com brilho de menta.',
             'Pão fresco, guardado no cofre.',
             'Cacau da meia-noite com menta: o pão em destaque e o pedido em um toque.'),
    '0189': ('Etiquetas neon espalhadas sobre um cofre da meia-noite: preto quieto com etiquetas cor de doce.',
             'Preto da meia-noite com etiquetas doces.',
             'Pão fresco, com as contas em dia.',
             'Preto da meia-noite com etiquetas coloridas: o pão em destaque e o pedido em um toque.'),
    '0190': ('Planta sobre mesa de desenho iluminada: tudo é desenho de arame no negativo, com uma anotação pervinca só.',
             'Preto de planta com anotação pervinca.',
             'Pão fresco, desenhado na planta.',
             'Preto de planta com pervinca: o pão em destaque e o pedido em um toque.'),
    '0191': ('Passaporte brincalhão de conexão global: céus em gradiente vivo, saudações em bolha e bandeiras redondas.',
             'Gradiente vivo com saudações em bolha.',
             'Pão fresco, de volta ao mundo.',
             'Gradiente vivo com bolhas: o pão em destaque e o pedido em um toque.'),
    '0192': ('Díptico editorial ao sol: fotografia de campanha quente com tipografia de galeria e ferrugem.',
             'Sol de editorial com ferrugem de galeria.',
             'Pão fresco, ao sol da galeria.',
             'Editorial ao sol com ferrugem: o pão em destaque e o pedido em um toque.'),
    '0193': ('Diorama de livrinho de histórias numa tarde de sol: cenas desenhadas à mão, casas de canal e nuvens brancas.',
             'Livrinho de histórias desenhado à mão.',
             'Pão fresco, de livrinho de histórias.',
             'Tarde de sol desenhada à mão: o pão em destaque e o pedido em um toque.'),
    '0194': ('Planta de engenharia com borda de confete: canvas branco limpo cortado por painéis editoriais azul-marinho.',
             'Branco de oficina com azul-marinho e confete.',
             'Pão fresco, na oficina.',
             'Branco limpo com azul-marinho: o pão em destaque e o pedido em um toque.'),
    '0195': ('Sala de controle de sinais ao nascer do sol: cinza-branco quieto com um horizonte de quatro cores.',
             'Cinza quieto com horizonte de nascer do sol.',
             'Pão fresco, ao nascer do sol.',
             'Cinza-branco com horizonte colorido: o pão em destaque e o pedido em um toque.'),
    '0196': ('Monumento de obsidiana com sinal carmesim: preto vazio onde um só comprimido vermelho é a única cor.',
             'Preto de monumento com vermelho só.',
             'Pão fresco, em monumento.',
             'Obsidiana com carmesim só: o pão em destaque e o pedido em um toque.'),
    '0197': ('Bilhetes de cuidado em sol vermelho: faixas vermelhas largas ao redor de branco, blush e creme.',
             'Vermelho de sol com creme e blush.',
             'Pão fresco, com carinho.',
             'Vermelho de sol com creme: o pão em destaque e o pedido em um toque.'),
    '0198': ('Biblioteca de nuvens no crepúsculo sobre pergaminho quente: serifada flutuando sobre cartões creme.',
             'Pergaminho de crepúsculo com serifada.',
             'Pão fresco, no crepúsculo.',
             'Pergaminho quente com violeta e coral: o pão em destaque e o pedido em um toque.'),
    '0199': ('Terminal de dados de botânico: canvas verde-cinza com gráficos, linhas pontilhadas e diagramas de herbário.',
             'Verde-cinza de herbário com dados.',
             'Pão fresco, no herbário.',
             'Verde-cinza com gráficos de botânico: o pão em destaque e o pedido em um toque.'),
    '0200': ('Espaço de trabalho ao sol com confetes espalhados: branco quente, respiro generoso e tinta quase preta.',
             'Branco ao sol com confete espalhado.',
             'Pão fresco, ao sol do escritório.',
             'Branco quente com confete: o pão em destaque e o pedido em um toque.'),
    '0201': ('Manuscrito editorial sobre mesa de desenho: canvas branco, superfícies quase monocromáticas e uma serifada só.',
             'Branco de manuscrito com serifada só.',
             'Pão fresco, escrito à mão.',
             'Branco de manuscrito com serifada: o pão em destaque e o pedido em um toque.'),
    '0202': ('Galeria monocromática de performance: paredes brancas, produto como arte e cromo dissolvido no fundo.',
             'Preto e branco de galeria com produto em destaque.',
             'Pão fresco, na galeria.',
             'Monocromático de galeria: o pão em destaque e o pedido em um toque.'),
    '0203': ('Planta sobre mármore branco: superfície técnica em tinta índigo com um só azul vivo.',
             'Mármore branco com tinta índigo e azul.',
             'Pão fresco, na planta.',
             'Mármore branco com índigo: o pão em destaque e o pedido em um toque.'),
    '0204': ('Jardim de nuvens sobre mesa de vidro: céu desenhado à mão e um só verde vivo no branco total.',
             'Branco de nuvem com um verde vivo só.',
             'Pão fresco, no jardim de nuvens.',
             'Branco com verde vivo só: o pão em destaque e o pedido em um toque.'),
    '0205': ('Balcão de cozinha ao sol da hora dourada: superfícies creme quentes com um só estalo de coral.',
             'Creme de cozinha com coral de sol.',
             'Pão fresco, no balcão da cozinha.',
             'Creme quente com coral: o pão em destaque e o pedido em um toque.'),
    '0206': ('Observatório de robôs depois da meia-noite: telas pretas de galeria com tipo editorial pálida e ciano luminoso.',
             'Preto de observatório com ciano luminoso.',
             'Pão fresco, no observatório.',
             'Preto de galeria com ciano: o pão em destaque e o pedido em um toque.'),
    '0207': ('Lima ácido através de vidro preto: páginas cinza quietas cortadas por faixas pretas e um lima de conversão.',
             'Cinza quieto com preto e lima ácido.',
             'Pão fresco, com lima ácido.',
             'Cinza com preto e lima ácido: o pão em destaque e o pedido em um toque.'),
    '0208': ('Mesa de pesquisa ao sol: superfícies de papel quente, controles carvão e janelas de pesquisa flutuando.',
             'Papel ao sol com janelas flutuando.',
             'Pão fresco, na mesa de pesquisa.',
             'Papel quente com carvão: o pão em destaque e o pedido em um toque.'),
    '0209': ('Nascer do sol sobre prado digital: um céu em gradiente segurando um espaço quieto de tinta sobre papel.',
             'Gradiente de nascer do sol com tinta.',
             'Pão fresco, ao nascer do sol.',
             'Gradiente de amanhecer com tinta: o pão em destaque e o pedido em um toque.'),
    '0210': ('Deck de comando industrial: folha de controle impressa em tinta preta e um vermelhão cirúrgico só.',
             'Preto industrial com vermelhão cirúrgico.',
             'Pão fresco, no deck de comando.',
             'Preto e branco com vermelhão: o pão em destaque e o pedido em um toque.'),
    '0211': ('Ateliê de conformidade em flor silvestre ao sol: creme quente, amarelo vivo, tinta azul-marinho e manchas orgânicas.',
             'Creme ao sol com amarelo e azul-marinho.',
             'Pão fresco, no jardim.',
             'Creme ao sol com manchas coloridas: o pão em destaque e o pedido em um toque.'),
    '0212': ('Estação de sinal no fundo do oceano: deck azul-marinho profundo contra névoa branca, com um azul vivo só.',
             'Azul-marinho profundo com névoa branca.',
             'Pão fresco, no fundo do mar.',
             'Azul-marinho com névoa e azul vivo: o pão em destaque e o pedido em um toque.'),
    '0213': ('Mostruário neutro com uma etiqueta de preço quente: cada superfície num tom de branco, com um laranja só.',
             'Branco de mostruário com laranja de etiqueta.',
             'Pão fresco, no mostruário.',
             'Branco neutro com laranja: o pão em destaque e o pedido em um toque.'),
    '0214': ('Santuário esmeralda vivo: cofre de floresta profunda onde um brilho menta respira entre formas orgânicas.',
             'Verde-floresta com brilho menta.',
             'Pão fresco, na floresta.',
             'Verde-floresta com menta luminosa: o pão em destaque e o pedido em um toque.'),
    '0215': ('Fotograma de cinema em preto e branco: um só modelo sob uma só marca, nada mais permitido.',
             'Preto e branco de cinema, nada mais.',
             'Pão fresco, em preto e branco.',
             'Cinema em preto e branco: o pão em destaque e o pedido em um toque.'),
    '0216': ('Terminal de campo topográfico à meia-noite: superfície escura com tipo editorial gigante e um lima neon só.',
             'Preto de campo com tipo gigante e lima.',
             'Pão fresco, no campo.',
             'Preto topográfico com lima neon: o pão em destaque e o pedido em um toque.'),
    '0217': ('Folheto de spa sobre papel velino: interface calma e monocromática com um violeta fazendo todo o trabalho.',
             'Velino de spa com violeta só.',
             'Pão fresco, no spa.',
             'Papel velino com violeta: o pão em destaque e o pedido em um toque.'),
    '0219': ('Laboratório de performance à meia-noite: bancadas brancas de laboratório sob um vazio teatral preto, com violeta.',
             'Preto teatral com bancada branca e violeta.',
             'Pão fresco, no laboratório.',
             'Preto teatral com branco de laboratório: o pão em destaque e o pedido em um toque.'),
    '0220': ('Brilho de aurora sobre terminal da meia-noite: canvas quase preto com dois brilhos de aurora violeta.',
             'Preto de terminal com aurora violeta.',
             'Pão fresco, sob a aurora.',
             'Preto da meia-noite com aurora: o pão em destaque e o pedido em um toque.'),
    '0221': ('Observatório de floresta ao amanhecer: verde-floresta profundo sobre papel creme, com um LED menta só.',
             'Creme de amanhecer com verde-floresta e menta.',
             'Pão fresco, na floresta ao amanhecer.',
             'Creme com verde-floresta e menta: o pão em destaque e o pedido em um toque.'),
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
STRICT_BRAND = ('brand', 'accent', 'marker', 'primary', 'iris', 'glow',
                'spotlight', 'hero', 'pop', 'signal', 'neon', 'prism',
                'surgical', 'pulse', 'mint', 'lavender', 'dusk', 'plasma',
                'voltage', 'electric')
FUNCIONAL = ('syntax', 'code', 'token', 'success', 'error', 'warning', 'info')


def contraste(a, b):
    la, lb = lum(hex_rgb(a)), lum(hex_rgb(b))
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def derivar_tokens(slug, layout, tema, cores_catalogo):
    tok = json.load(open('/tmp/lote5/%s-tokens.json' % slug))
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
        # 'wash' na descrição = lavagem de fundo, não acento de ação
        # (vetou o verde #00c950 do Websmith 0147, que é só uma lavagem
        # decorativa num estilo monocromático de tinta quase preta).
        br = [(n, h) for n, h in items if marca(n) and sat(hex_rgb(h)) > 0.3 and lum(hex_rgb(h)) > 0.08
              and 'wash' not in descs.get(n, '').lower()]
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
    for s in L5:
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
    with open(os.path.join(BASE, 'lote5.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print('lote5.json: %d estilos' % len(saida))
    for e in saida:
        t = e['tokens']
        print('%s %-22s %-10s %-7s bg=%s bg2=%s acento=%s at=%s texto=%s texto2=%s borda=%s' % (
            e['numero'], e['nome'][:22], e['layout'], e['tema'], t['bg'], t['bg2'], t['acento'], t['acento_texto'], t['texto'], t['texto2'], t['borda']))


if __name__ == '__main__':
    main()
