# Constrói lote4.json (estilos 0140–0180, pulando a Apple 0149) a partir do
# catalogo-1341.json + tokens.json oficiais do Codecrate (baixados em /tmp/lote4/).
# Mesmo método do build_lote3.py — regras derivadas do lote 2 (conferidas no 0056 Superr):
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
L4 = [s for s in CAT[139:181] if s['numero'] not in ('0149', '0181')]  # 0140-0180, sem a Apple 0149

LAYOUTS = {
    '0140': 'seline', '0141': 'agence', '0142': 'structured', '0143': 'agence',
    '0144': 'dimension', '0145': 'raycast', '0146': 'dimension', '0147': 'structured',
    '0148': 'raycast', '0150': 'hyer', '0151': 'raycast', '0152': 'agence',
    '0153': 'seline', '0154': 'linear', '0155': 'teenage', '0156': 'agence',
    '0157': 'linear', '0158': 'structured', '0159': 'hyer', '0160': 'agence',
    '0161': 'seline', '0162': 'agence', '0163': 'dimension', '0164': 'oryzo',
    '0165': 'raycast', '0166': 'structured', '0167': 'dimension', '0168': 'oryzo',
    '0169': 'structured', '0170': 'wise', '0171': 'structured', '0172': 'dimension',
    '0173': 'raycast', '0174': 'structured', '0175': 'seline', '0176': 'oryzo',
    '0177': 'structured', '0178': 'wise', '0179': 'seline', '0180': 'structured',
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
    '0140': ('Branco clínico com um só azul elétrico: tipo carvão precisa e o produto em destaque, sem ruído.',
             'Branco cirúrgico com um azul elétrico só.',
             'Pão fresco, em branco clínico.',
             'Branco clínico com um azul de sinal: o pão em destaque e o pedido em um toque.'),
    '0141': ('Tarde de papel quente: manchas orgânicas em terracota, lavanda e azul, com manchetes geométricas.',
             'Papel quente com manchas de cor e manchete geométrica.',
             'Pão fresco, feito à mão.',
             'Papel quente com terracota e lavanda: o pão em destaque e o pedido em um toque.'),
    '0142': ('Jornal financeiro impresso em verde: serifada monumental, rótulos miúdos e uma só voz de marca.',
             'Verde de jornal com serifada gigante e rótulos miúdos.',
             'Pão fresco, no jornal da casa.',
             'Verde de jornal com serifada monumental: o pão em destaque e o pedido em um toque.'),
    '0143': ('Galeria branca com palavra gigante: a foto emoldurada em grade solta e o nome como arquitetura.',
             'Galeria branca com palavra gigante e fotos emolduradas.',
             'Pão fresco, emoldurado como arte.',
             'Galeria branca com palavra gigante: o pão em destaque e o pedido em um toque.'),
    '0144': ('Observatório violeta à meia-noite: notas flutuando como constelações sobre um índigo quase preto.',
             'Índigo de observatório com notas em constelação violeta.',
             'Pão fresco, sob as estrelas.',
             'Índigo quase preto com violeta de constelação: o pão em destaque e o pedido em um toque.'),
    '0145': ('Terminal de negociação preto: tipo branca de papel e um só azul frio sinalizando tudo.',
             'Preto de terminal com um azul frio de sinal.',
             'Pão fresco, no terminal.',
             'Preto de terminal com um azul de sinal: o pão em destaque e o pedido em um toque.'),
    '0146': ('Vazio cósmico com um portal luminoso: o cromo sussurra e a cena grita, em preto total.',
             'Preto cósmico com um portal de luz só.',
             'Pão fresco, em outro mundo.',
             'Preto cósmico com um portal luminoso: o pão em destaque e o pedido em um toque.'),
    '0147': ('Luz da manhã sobre papel creme: uma frase de 96 pixels carrega a primeira tela inteira.',
             'Papel creme com uma frase gigante só.',
             'Pão fresco, dito em uma frase.',
             'Papel creme com tinta quase preta: o pão em destaque e o pedido em um toque.'),
    '0148': ('Terminal de dados à meia-noite: preto puro, métricas em violeta e verde, botões brancos em pílula.',
             'Preto de terminal com métricas em violeta e verde.',
             'Pão fresco, medido no ponto.',
             'Preto de terminal com violeta e verde: o pão em destaque e o pedido em um toque.'),
    '0150': ('Manhã litorânea em ferrugem: um campo terracota inunda o herói e dissolve em creme quente.',
             'Terracota de café litorâneo dissolvendo em creme.',
             'Pão fresco, com cheiro de mar.',
             'Terracota de ferrugem com creme quente: o pão em destaque e o pedido em um toque.'),
    '0151': ('Sala de controle neon: carvão profundo, violeta pulsando nos painéis e tipo branca de console.',
             'Carvão de controle com violeta neon pulsando.',
             'Pão fresco, no controle.',
             'Carvão profundo com violeta neon: o pão em destaque e o pedido em um toque.'),
    '0152': ('Galeria de retratos em papel quente: tipo monumental, foto cortada rente e pêssego pálido.',
             'Papel quente com tipo monumental e retrato cortado rente.',
             'Pão fresco, em retrato.',
             'Papel quente com tipo monumental e pêssego: o pão em destaque e o pedido em um toque.'),
    '0153': ('Clínica da manhã sob céu aberto: faixa azul suave sobre uma mesa branca e limpa.',
             'Azul de céu aberto sobre mesa branca de clínica.',
             'Pão fresco, com letra limpa.',
             'Azul de céu aberto com branco clínico: o pão em destaque e o pedido em um toque.'),
    '0154': ('Cofre violeta à meia-noite: tela quase preta, um verde de "vai" e um lavanda de sinal.',
             'Violeta de cofre com verde de "vai" e lavanda.',
             'Pão fresco, guardado a sete chaves.',
             'Violeta quase preto com verde de sinal: o pão em destaque e o pedido em um toque.'),
    '0155': ('Caderno de esboços em papel creme: verde-floresta fazendo o trabalho e um amarelo de ônibus escolar.',
             'Papel creme com verde-floresta e amarelo de lápis.',
             'Pão fresco, rabiscado à mão.',
             'Papel creme com verde-floresta e amarelo: o pão em destaque e o pedido em um toque.'),
    '0156': ('Pôster editorial gigante em papel creme: margens finas e tipo display que funciona como cartaz.',
             'Papel creme com tipo de cartaz gigante.',
             'Pão fresco, em letras enormes.',
             'Papel creme com tipo de cartaz: o pão em destaque e o pedido em um toque.'),
    '0157': ('Grade de planta sob lua preta: linhas fracas de grafite, tipo branca e uma faísca violeta.',
             'Preto de planta com grade fraca e faísca violeta.',
             'Pão fresco, desenhado na planta.',
             'Preto de planta com grade e violeta: o pão em destaque e o pedido em um toque.'),
    '0158': ('Revista pastoral em campo creme: verde-floresta ancorando e superfícies acolchoadas em pastel.',
             'Creme pastoral com verde-floresta e pastéis acolchoados.',
             'Pão fresco, direto do campo.',
             'Creme pastoral com verde-floresta e pastel: o pão em destaque e o pedido em um toque.'),
    '0159': ('Fundição brutalista ao entardecer: herói escuro de letras condensadas gigantes caindo em seções limpas.',
             'Tipo brutalista gigante caindo em preto e branco.',
             'Pão fresco, em tipo gigante.',
             'Preto brutalista com letras condensadas: o pão em destaque e o pedido em um toque.'),
    '0160': ('Circo neon na calçada de Nápoles: laranja-vermelho gritando, tipo amarelo-sol e rosa blush.',
             'Laranja-vermelho de circo com tipo amarelo-sol.',
             'Pão fresco, com grito de cor.',
             'Laranja-vermelho com amarelo-sol e blush: o pão em destaque e o pedido em um toque.'),
    '0161': ('Caderno de luz do dia: céu azul pálido, margens generosas e um só traço de caneta preta.',
             'Azul-céu pálido com um traço preto só.',
             'Pão fresco, anotado no caderno.',
             'Azul-céu pálido com traço preto: o pão em destaque e o pedido em um toque.'),
    '0162': ('Fogo de forja sobre calcário quente: laranja derretido e tipo comprimida em escala de arquitetura.',
             'Calcário quente com laranja de brasa e tipo enorme.',
             'Pão fresco, saído da forja.',
             'Calcário quente com laranja de brasa: o pão em destaque e o pedido em um toque.'),
    '0163': ('Museu impressionista atrás de vidro fosco: cartões brancos sobre fundos de tinta a óleo girando.',
             'Vidro fosco com tinta a óleo e cartões brancos.',
             'Pão fresco, pintado à mão.',
             'Vidro fosco com cores de óleo: o pão em destaque e o pedido em um toque.'),
    '0164': ('Laboratório bioluminescente à meia-noite: tela quase preta de verde frio e um lima que brilha no escuro.',
             'Preto de laboratório com lima bioluminescente.',
             'Pão fresco, sob luz de laboratório.',
             'Preto de laboratório com lima brilhante: o pão em destaque e o pedido em um toque.'),
    '0165': ('Sala de controle de planta à meia-noite: tela quase preta, fios de grade e um azul-centáurea vivo.',
             'Preto de controle com grade e azul-centáurea.',
             'Pão fresco, na sala de controle.',
             'Preto de controle com azul-centáurea: o pão em destaque e o pedido em um toque.'),
    '0166': ('Cartão de embarque em mármore preto: pretos dramáticos alternando com creme quente e um verde-floresta só.',
             'Mármore preto com creme quente e verde-floresta.',
             'Pão fresco, pronto pra embarcar.',
             'Mármore preto com creme e verde-floresta: o pão em destaque e o pedido em um toque.'),
    '0167': ('Convés cósmico virando ficha técnica: herói escuro com gradiente e um botão azul elétrico, embaixo papel claro.',
             'Herói cósmico que vira ficha clara com azul elétrico.',
             'Pão fresco, do espaço pra mesa.',
             'Cosmos escuro com ficha clara e azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0168': ('Vitrine de automóveis na tela: foto cinematográfica em tela cheia e interface mínima como placa.',
             'Foto cinematográfica em tela cheia, interface mínima.',
             'Pão fresco, em vitrine de luxo.',
             'Foto em tela cheia com interface mínima: o pão em destaque e o pedido em um toque.'),
    '0169': ('Galeria editorial em branco quente: manchetes serifadas enormes e letras geométricas monumentais.',
             'Branco quente com serifada enorme e formas geométricas.',
             'Pão fresco, na galeria da casa.',
             'Branco quente com serifada monumental: o pão em destaque e o pedido em um toque.'),
    '0170': ('Letreiro de leiteria na hora dourada: a foto do produto é o herói e o tipo gigante faz a marca.',
             'Creme de leiteria com foto em destaque e tipo gigante.',
             'Pão fresco, direto da fazenda.',
             'Creme de leiteria com foto grande: o pão em destaque e o pedido em um toque.'),
    '0171': ('Floresta escura de abeto encontrando papel creme: verdes quase pretos sobre calor de papel.',
             'Abeto escuro com papel creme por baixo.',
             'Pão fresco, no meio da mata.',
             'Abeto escuro com papel creme: o pão em destaque e o pedido em um toque.'),
    '0172': ('Luz prismática através de obsidiana: vazio cinematográfico quase preto e tipo quase branca.',
             'Obsidiana com luz prismática e tipo quase branca.',
             'Pão fresco, sob luz de prisma.',
             'Obsidiana com luz prismática: o pão em destaque e o pedido em um toque.'),
    '0173': ('Central de comando em vidro obsidiana: tipo branca precisa e um verde vivo marcando cada sinal.',
             'Obsidiana com verde neon marcando cada sinal.',
             'Pão fresco, com sinal verde.',
             'Obsidiana com verde neon: o pão em destaque e o pedido em um toque.'),
    '0174': ('Ateliê de tijolo quente na hora dourada: creme quente, réguas finas e serifada sussurrada.',
             'Creme quente com réguas finas e serifada sussurrada.',
             'Pão fresco, no ateliê da casa.',
             'Creme quente com réguas finas: o pão em destaque e o pedido em um toque.'),
    '0175': ('Fintech editorial sobre mármore quente: branco vasto, um laranja-vermelho cortante e tipo fazendo tudo.',
             'Mármore branco com laranja-vermelho cortante.',
             'Pão fresco, sem complicação.',
             'Branco de mármore com laranja-vermelho: o pão em destaque e o pedido em um toque.'),
    '0176': ('Guia de campo alpino em papel sálvia: foto de paisagem expansiva e um menta pálido de marca-texto.',
             'Papel sálvia com paisagem e menta de marca-texto.',
             'Pão fresco, no alto da montanha.',
             'Papel sálvia com menta de marca-texto: o pão em destaque e o pedido em um toque.'),
    '0177': ('Razão elétrico à meia-noite: documento branco com mundos azul-marinho e azul elétrico como sinal.',
             'Branco de documento com azul-marinho e azul elétrico.',
             'Pão fresco, com as contas em dia.',
             'Branco de documento com azul elétrico: o pão em destaque e o pedido em um toque.'),
    '0178': ('Retiro de bem-estar ao sol em papel quente: creme que respira, superfícies redondas e calma confiante.',
             'Papel quente ao sol com superfícies redondas e calma.',
             'Pão fresco, com calma e sol.',
             'Papel quente ao sol com formas redondas: o pão em destaque e o pedido em um toque.'),
    '0179': ('Console de pesquisa em papel glaciar: preto no branco, quase nada de cromo e cartões de dados em pastel.',
             'Papel glaciar com cartões de dados em pastel.',
             'Pão fresco, com tudo em ordem.',
             'Papel glaciar com pastéis de dados: o pão em destaque e o pedido em um toque.'),
    '0180': ('Aquarela de pôr do sol sobre mármore quente: uma paisagem pintada sobre um documento editorial quieto.',
             'Mármore quente com pôr do sol pintado só.',
             'Pão fresco, no pôr do sol.',
             'Mármore quente com pôr do sol pintado: o pão em destaque e o pedido em um toque.'),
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
    tok = json.load(open('/tmp/lote4/%s-tokens.json' % slug))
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
    for s in L4:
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
    with open(os.path.join(BASE, 'lote4.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print('lote4.json: %d estilos' % len(saida))
    for e in saida:
        t = e['tokens']
        print('%s %-22s %-10s %-7s bg=%s bg2=%s acento=%s at=%s texto=%s texto2=%s borda=%s' % (
            e['numero'], e['nome'][:22], e['layout'], e['tema'], t['bg'], t['bg2'], t['acento'], t['acento_texto'], t['texto'], t['texto2'], t['borda']))


if __name__ == '__main__':
    main()
