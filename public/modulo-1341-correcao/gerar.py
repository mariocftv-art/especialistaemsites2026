# -*- coding: utf-8 -*-
"""Gerador do Módulo 1341 corrigido — Especialista em Sites.
Gera a vitrine (index.html) e uma página por estilo (estilos/*.html)
a partir dos dados reais extraídos das páginas do Codecrate em 28/11/2026.
Rodar: python3 gerar.py   (na pasta do projeto)
"""
import json, os, urllib.parse

BASE = os.path.dirname(os.path.abspath(__file__))
WHATS_PHONE = "5511956915920"
BASE_URL = "https://especialista-em-sites.vercel.app"

PRODUTOS = [
    {"nome": "Pão Francês", "img": "../assets/img/produtos/pao-frances.webp",
     "desc": "Crocante por fora, macio por dentro. Assado na hora, todos os dias."},
    {"nome": "Bolo de Chocolate", "img": "../assets/img/produtos/bolo-chocolate.webp",
     "desc": "Cobertura brilhante e fatia generosa. O queridinho da casa."},
    {"nome": "Coxinha", "img": "../assets/img/produtos/coxinha.webp",
     "desc": "Dourada e crocante, com recheio de frango. Feita na hora."},
    {"nome": "Pão Doce", "img": "../assets/img/produtos/pao-doce.webp",
     "desc": "Macio, com açúcar cristalizado. Perfeito com um café passado."},
]

CATEGORIAS = [
    ("ecommerce", "Loja virtual"), ("agency", "Agência"), ("design", "Design"),
    ("saas", "Software"), ("fintech", "Finanças"), ("productivity", "Produtividade"),
    ("devtools", "Ferramentas"), ("crypto", "Cripto"), ("other", "Outros"), ("ai", "Inteligência artificial"),
    ("media", "Mídia"),
]
CAT_LABEL = dict(CATEGORIAS)

# Dados extraídos das páginas do Codecrate (DESIGN.md extended + tokens).
# Fonte de cada um: https://codecrate.space/style/<id>/ — ver RESUMO.md.
STYLES = [
    {"numero": "012", "slug": "0012-teenage-engineering-aecf9dda", "nome": "teenage engineering",
     "categoria": "ecommerce", "tema": "claro", "layout": "teenage",
     "codecrate": "https://codecrate.space/style/0012-teenage-engineering-aecf9dda/",
     "cores": [("#f6f8f7", "Canvas"), ("#0f0e12", "Carbon"), ("#000000", "Tinta"), ("#e5e5e5", "Aço"), ("#b2b2b2", "Grafite")],
     "fonte": "'Inter', system-ui, sans-serif",
     "hero_titulo": "Pão fresco, feito como instrumento.",
     "hero_sub": "Catálogo industrial sob luz de estúdio. O produto é o único objeto rico da página — todo o resto é sussurrado ao redor dele.",
     "destaque": "Grade de produtos em 3 colunas, regras hairline e faixa escura de vitrine.",
     "descricao_pt": "Grade de produtos em 3 colunas, regras hairline e faixa escura de vitrine."},
    {"numero": "017", "slug": "0017-agence-foudre-c1534c74", "nome": "Agence Foudre",
     "categoria": "agency", "tema": "claro", "layout": "agence",
     "codecrate": "https://codecrate.space/style/0017-agence-foudre-c1534c74/",
     "cores": [("#db3c8a", "Magenta"), ("#00522d", "Verde"), ("#fce5df", "Blush"), ("#fff8f6", "Giz"), ("#f29ebd", "Chiclete")],
     "fonte": "'Archivo Black', 'Arial Black', sans-serif",
     "hero_titulo": "PADARIA SOL NASCENTE",
     "hero_sub": "Página de revista em rosa batom. Uma ideia por tela, tipografia gigante e espaço para respirar.",
     "destaque": "Tipografia display massiva, dois círculos rosa e uma ideia por tela.",
     "descricao_pt": "Tipografia display massiva, dois círculos rosa e uma ideia por tela."},
    {"numero": "005", "slug": "0005-oryzo-ai-1f204e95", "nome": "ORYZO AI",
     "categoria": "design", "tema": "escuro", "layout": "oryzo",
     "codecrate": "https://codecrate.space/style/0005-oryzo-ai-1f204e95/",
     "cores": [("#ffedd7", "Creme"), ("#100904", "Nogueira"), ("#382416", "Casca"), ("#dc5000", "Brasa"), ("#40372e", "Cortiça")],
     "fonte": "'Inter', 'Söhne', system-ui, sans-serif",
     "hero_titulo": "PADARIA SOL NASCENTE",
     "hero_sub": "Editorial de produto em quarto escuro. Um só objeto flutuando na escuridão quente, tipografia creme como única decoração.",
     "destaque": "Tela cheia, divisores tracejados e o produto como peça de museu.",
     "descricao_pt": "Tela cheia, divisores tracejados e o produto como peça de museu."},
    {"numero": "003", "slug": "0003-seline-analytics-7967c6d9", "nome": "Seline Analytics",
     "categoria": "saas", "tema": "claro", "layout": "seline",
     "codecrate": "https://codecrate.space/style/0003-seline-analytics-7967c6d9/",
     "cores": [("#fafaf9", "Pedra"), ("#ffffff", "Branco"), ("#0c0a09", "Tinta"), ("#3ba6f1", "Ciano"), ("#e8e6e5", "Borda")],
     "fonte": "'Inter Tight', 'Inter', system-ui, sans-serif",
     "hero_titulo": "Simples e direto, como pão na chapa.",
     "hero_sub": "A mesa tranquila do analista sobre papel quente. Títulos calmos, um só destaque ciano e a vitrine flutuando.",
     "destaque": "Papel quente, botões em pílula e prévia flutuante em largura total.",
     "descricao_pt": "Papel quente, botões em pílula e prévia flutuante em largura total."},
    {"numero": "019", "slug": "0019-wise-367c0c6e", "nome": "Wise",
     "categoria": "fintech", "tema": "claro", "layout": "wise",
     "codecrate": "https://codecrate.space/style/0019-wise-367c0c6e/",
     "cores": [("#163300", "Mata"), ("#9fe870", "Lima"), ("#ffffff", "Papel"), ("#454745", "Carvão"), ("#e2f6d5", "Linho")],
     "fonte": "'Inter', system-ui, sans-serif",
     "hero_titulo": "PÃO FRESCO PARA TODO O BAIRRO.",
     "hero_sub": "Verde mata com lima elétrico. Tipo display gigante anunciando cada passo, com ritmo de seções claras e escuras.",
     "destaque": "Título gigante, botão lima em pílula e cartão escuro de pedido.",
     "descricao_pt": "Título gigante, botão lima em pílula e cartão escuro de pedido."},
    {"numero": "006", "slug": "0006-raycast-3b6a17f0", "nome": "Raycast",
     "categoria": "productivity", "tema": "escuro", "layout": "raycast",
     "codecrate": "https://codecrate.space/style/0006-raycast-3b6a17f0/",
     "cores": [("#040506", "Vazio"), ("#ff6363", "Coral"), ("#e6e6e6", "Névoa"), ("#111214", "Obsidiana"), ("#9c9c9d", "Cinza")],
     "fonte": "'Inter', system-ui, sans-serif",
     "hero_titulo": "Tudo da padaria num só comando.",
     "hero_sub": "Central de comando à meia-noite, coral neon. Navegação flutuante em vidro e cartões com sombra de tecla.",
     "destaque": "Herói em tela cheia, barra flutuante e cartões táteis.",
     "descricao_pt": "Herói em tela cheia, barra flutuante e cartões táteis."},
    {"numero": "022", "slug": "0022-linear-90ce5883", "nome": "Linear",
     "categoria": "devtools", "tema": "escuro", "layout": "linear",
     "codecrate": "https://codecrate.space/style/0022-linear-90ce5883/",
     "cores": [("#08090a", "Vazio"), ("#0f1011", "Carbono"), ("#e4f222", "Lima ácido"), ("#d0d6e0", "Névoa"), ("#8a8f98", "Fumaça")],
     "fonte": "'Inter', system-ui, sans-serif",
     "hero_titulo": "Precisão de instrumento, pão de verdade.",
     "hero_sub": "Instrumento de precisão à meia-noite. Título grande à esquerda, um só botão lima e bordas finas no lugar de sombras.",
     "destaque": "Herói à esquerda, botão lima ácido e moldura de vitrine.",
     "descricao_pt": "Herói à esquerda, botão lima ácido e moldura de vitrine."},
    {"numero": "009", "slug": "0009-structured-6c0b77d3", "nome": "Structured",
     "categoria": "crypto", "tema": "misto", "layout": "structured",
     "codecrate": "https://codecrate.space/style/0009-structured-6c0b77d3/",
     "cores": [("#c4c3b6", "Massa"), ("#000000", "Tinta"), ("#e7e5e4", "Osso"), ("#dfdcd5", "Velino"), ("#ffffff", "Papel")],
     "fonte": "'Playfair Display', Georgia, serif",
     "hero_titulo": "Structured",
     "hero_sub": "Galeria renascentista sobre papel massa. O pão tratado como exposição de arte, com palavra gigante e pinturas em círculo.",
     "destaque": "Palavra gigante em serif, seções claras e escuras em cortes duros.",
     "descricao_pt": "Palavra gigante em serif, seções claras e escuras em cortes duros."},
    {"numero": "020", "slug": "0020-hyer-aviation-f61cf515", "nome": "Hyer Aviation",
     "categoria": "other", "tema": "misto", "layout": "hyer",
     "codecrate": "https://codecrate.space/style/0020-hyer-aviation-f61cf515/",
     "cores": [("#000d10", "Tinta"), ("#ffffff", "Branco"), ("#bc7155", "Argila"), ("#0f0f1c", "Casco"), ("#8e8e95", "Cinza")],
     "fonte": "'Helvetica Neue', 'Inter', system-ui, sans-serif",
     "hero_titulo": "Além do pão.",
     "hero_sub": "Crepúsculo de cabine sobre pergaminho. Palavra gigante do tamanho de uma fuselagem e um só acento quente de argila.",
     "destaque": "Herói assimétrico, palavra gigante e um cartão de argila.",
     "descricao_pt": "Herói assimétrico, palavra gigante e um cartão de argila."},
    {"numero": "013", "slug": "0013-dimension-fbcf9cbb", "nome": "Dimension",
     "categoria": "ai", "tema": "escuro", "layout": "dimension",
     "codecrate": "https://codecrate.space/style/0013-dimension-fbcf9cbb/",
     "cores": [("#0a0a0a", "Vazio"), ("#161616", "Grafite"), ("#ededed", "Osso"), ("#6b62f2", "Violeta"), ("#ffffff", "Neve")],
     "fonte": "'DM Sans', 'Inter', system-ui, sans-serif",
     "hero_titulo": "A padaria em outra dimensão.",
     "hero_sub": "Ateliê ao entardecer com painéis de vidro fosco. Navegação flutuante, gradiente quente para frio e lista numerada.",
     "destaque": "Herói em gradiente, vidro fosco e lista numerada 01 a 04.",
     "descricao_pt": "Herói em gradiente, vidro fosco e lista numerada 01 a 04."},
]

def wa_link(numero, nome, empresa="Minha empresa"):
    texto = "Olá! Quero este estilo: #%s %s. Empresa: %s." % (numero, nome, empresa)
    return "https://api.whatsapp.com/send?phone=%s&text=%s" % (WHATS_PHONE, urllib.parse.quote(texto))

def dots(style):
    return "".join(
        '<span class="bolinha" style="background:%s" title="%s %s"></span>' % (hex_, nome, hex_)
        for hex_, nome in style["cores"])

def card(style):
    tema_label = {"claro": "Claro", "escuro": "Escuro", "misto": "Misto"}[style["tema"]]
    cat_label = CAT_LABEL[style["categoria"]]
    desc_pt = style.get("descricao_pt", "")
    busca = "%s %s %s %s %s" % (style["nome"].lower(), style["numero"], cat_label, tema_label, desc_pt)
    href = "estilos/%s.html" % style["slug"]
    url = "https://especialista-em-sites.vercel.app/" + href
    qr = "https://api.qrserver.com/v1/create-qr-code/?size=120x120&margin=4&data=" + urllib.parse.quote(url, safe="")
    zap = "https://wa.me/?text=" + urllib.parse.quote("Veja este estilo de site: " + url, safe="")
    wa_card = wa_link(style["numero"], style["nome"])
    return """<article class="cartao reveal" data-numero="%(numero)s" data-nome="%(nome_lower)s" data-categoria="%(categoria)s" data-tema="%(tema)s" data-busca="%(busca)s">
  <a class="cartao-link" href="%(href)s">
    <div class="capa"><img src="assets/img/capas/%(slug)s.jpg" alt="Prévia do estilo %(nome)s" loading="lazy">
    <span class="selo-categoria">%(cat)s</span></div>
  </a>
  <div class="cartao-corpo"><span class="selo">Screenshot · Codecrate</span>
    <div class="cartao-topo"><span class="cartao-numero">#%(numero)s</span><span class="cartao-tema">%(tema_label)s</span></div>
    <h3 class="cartao-nome"><a class="cartao-nome-link" href="%(href)s">%(nome)s</a></h3>
    <div class="cartao-cores">%(dots)s</div>
    <p class="cartao-desc">%(desc)s</p>
    <div class="cartao-acoes"><div class="cartao-acoes-topo"><img class="cartao-qr" src="%(qr)s" alt="QR code para abrir o estilo %(nome_lower)s" loading="lazy" width="72" height="72"><div class="cartao-botoes-topo"><a class="cartao-ver" href="%(href)s">Ver site</a></div></div><a class="cartao-quero" data-quero data-numero="%(numero)s" data-slug="%(slug)s" data-nome="%(nome)s" data-categoria="%(categoria)s" data-categoria-rotulo="%(cat)s" href="%(wa_card)s">Quero este</a><button class="cartao-copiar" type="button" data-link="%(url)s">Copiar link</button><a class="cartao-zap" href="%(zap)s" target="_blank" rel="noopener">Enviar no WhatsApp</a></div>
  </div>
</article>""" % {
        "numero": style["numero"], "nome_lower": style["nome"].lower(), "nome": style["nome"],
        "categoria": style["categoria"], "tema": style["tema"], "slug": style["slug"],
        "tema_label": tema_label, "dots": dots(style), "cat": cat_label,
        "busca": busca, "href": href, "desc": desc_pt, "url": url, "qr": qr, "zap": zap,
        "wa_card": wa_card}

VITRINE_CSS = """
:root{--dourado:#c9a24b;--escuro:#141210;--texto:#1c1917;--suave:#78716c;--borda:#e8e6e5;--fundo:#fafaf9}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:var(--fundo);color:var(--texto);line-height:1.5}
a{color:inherit}
.topo{background:var(--escuro);color:#fff;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.topo .marca{font-weight:800;letter-spacing:.02em}
.topo .marca span{color:var(--dourado)}
.topo .selo-modulo{font-size:12px;border:1px solid var(--dourado);color:var(--dourado);border-radius:999px;padding:4px 10px}
main{max-width:1200px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:30px;line-height:1.15;margin:8px 0 4px}
.sub{color:var(--suave);max-width:640px;margin-bottom:20px}
.ficha{background:#fff;border:1px solid var(--borda);border-radius:14px;padding:18px;margin-bottom:24px}
.ficha h2{font-size:17px;margin-bottom:4px}
.ficha p{color:var(--suave);font-size:14px;margin-bottom:12px}
.ficha form{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.ficha label{font-size:12px;font-weight:600;display:block;margin-bottom:4px}
.ficha input{width:100%;padding:10px 12px;border:1px solid var(--borda);border-radius:8px;font:inherit}
.ficha button{grid-column:1/-1;background:var(--escuro);color:#fff;border:0;border-radius:999px;padding:12px;font:inherit;font-weight:600;cursor:pointer}
.ficha button:hover{background:#000}
#ficha-aviso{font-size:13px;color:#166534;margin-top:8px;min-height:18px}
.busca{margin-bottom:14px}
.busca input{width:100%;padding:13px 14px;border:1px solid var(--borda);border-radius:999px;font:inherit;background:#fff}
.nav-flutuante{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;gap:8px;align-items:center;padding:8px 10px;background:var(--fundo);border-bottom:1px solid var(--borda);transform:translateY(-120%);transition:transform .25s ease;overflow-x:auto}
.nav-flutuante.visivel{transform:translateY(0)}
.nav-flutuante #nav-topo{flex:none;border:1px solid var(--borda);background:var(--dourado);color:#141210;font:inherit;font-size:14px;font-weight:700;border-radius:999px;padding:8px 14px;cursor:pointer;white-space:nowrap}
.nav-flutuante #nav-busca{flex:1;min-width:120px;padding:9px 12px;border:1px solid var(--borda);border-radius:999px;font:inherit;background:var(--entrada);color:var(--texto)}
.nav-flutuante .nav-cats{display:flex;gap:6px;flex:none}
.nav-flutuante .nav-cats button{border:1px solid var(--borda);background:var(--superficie);color:var(--texto);border-radius:999px;padding:8px 12px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.nav-flutuante .nav-cats button.ativo{background:var(--dourado);color:#141210;border-color:var(--dourado);font-weight:700}
.filtros{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.filtros button{border:1px solid var(--borda);background:#fff;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer}
.filtros button.ativo{background:var(--escuro);color:#fff;border-color:var(--escuro)}
.contagem{font-size:14px;color:var(--suave);margin:6px 0 16px}
.pastas{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:26px}
.pasta{background:#fff;border:1px solid var(--borda);border-radius:12px;padding:14px;display:flex;gap:10px;align-items:center;text-align:left;font:inherit;cursor:pointer;width:100%}
.pasta:hover{border-color:var(--dourado)}
.pasta.ativo{border-color:var(--escuro);box-shadow:0 0 0 1px var(--escuro)}
.pasta .icone{font-size:20px}
.pasta b{display:block;font-size:15px}
.pasta span{font-size:13px;color:var(--suave)}
.pasta.vazia{opacity:.45}
.grade{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
@media(min-width:760px){.grade{grid-template-columns:repeat(4,1fr)}.pastas{grid-template-columns:repeat(5,1fr)}.ficha form{grid-template-columns:repeat(4,1fr)}}
.cartao{background:#fff;border:1px solid var(--borda);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.cartao:hover{transform:translateY(-4px);border-color:#c9a24b;box-shadow:0 0 0 1px #c9a24b,0 12px 32px rgba(201,162,75,.25)}
.cartao-link{text-decoration:none;display:block}
.capa{position:relative;height:0;padding-top:50%;overflow:hidden;background:#eee;margin:12px 12px 0;border-radius:12px}
.capa img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;object-position:center;display:block;transition:transform .25s ease}
.cartao:hover .capa img{transform:scale(1.03)}
.selo{display:block;font-size:11px;color:var(--suave)}
.selo-categoria{position:absolute;left:8px;top:8px;background:var(--dourado);color:#141210;font-size:11px;font-weight:700;border-radius:999px;padding:3px 9px}
@media(max-width:759px){.cartao-acoes-topo{flex-direction:column;align-items:center}.cartao-botoes-topo{width:100%}.cartao-corpo{padding:14px}.cartao-nome{font-size:16px}}
.cartao-corpo{padding:20px;display:flex;flex-direction:column;flex:1}
.cartao-topo{display:flex;justify-content:space-between;font-size:12px;color:var(--suave);margin-bottom:4px}
.cartao-nome{font-size:20px;line-height:1.25;font-weight:700;overflow-wrap:break-word}
.cartao-nome-link{color:inherit;text-decoration:none}
.cartao-nome-link:hover{text-decoration:underline}
.cartao-cores{display:flex;gap:5px;margin:8px 0 6px}
.bolinha{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.15);display:inline-block}
.cartao-desc{font-size:14px;color:var(--suave);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.cartao-rodape{margin-top:auto;padding-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.cartao-ver{font-size:14px;font-weight:700;color:var(--texto);text-decoration:none}
.cartao-ver:hover{text-decoration:underline}
.cartao-quero{display:flex;align-items:center;justify-content:center;width:100%;background:var(--dourado);color:#141210;font-size:14px;font-weight:700;text-decoration:none;border-radius:999px;padding:10px;white-space:nowrap}
.cartao-quero:hover{filter:brightness(1.08)}
.reveal{opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease}
.reveal.visible{opacity:1;transform:translateY(0)}
.cartao.reveal{transition:opacity .6s ease,transform .6s ease,box-shadow .25s ease,border-color .25s ease}
.cartao.reveal.entrou{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
@media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}.capa img{transition:none}}
.vagalumes{position:fixed;top:0;left:0;right:0;bottom:0;z-index:0;pointer-events:none;overflow:hidden}
.vagalumes i{position:absolute;width:8px;height:8px;border-radius:50%;background:radial-gradient(circle,#ffe9a8 0%,rgba(201,162,75,.85) 35%,rgba(201,162,75,0) 70%);opacity:.35;animation:flutuar 9s ease-in-out infinite alternate}
.vagalumes i:nth-child(1){left:4%;top:22%;width:6px;height:6px;animation-duration:7s;animation-delay:-1s}
.vagalumes i:nth-child(2){left:12%;top:64%;width:8px;height:8px;animation-duration:11s;animation-delay:-3s}
.vagalumes i:nth-child(3){left:20%;top:12%;width:5px;height:5px;animation-duration:8s;animation-delay:-2s}
.vagalumes i:nth-child(4){left:28%;top:78%;width:9px;height:9px;animation-duration:13s;animation-delay:-5s}
.vagalumes i:nth-child(5){left:36%;top:30%;width:6px;height:6px;animation-duration:9s}
.vagalumes i:nth-child(6){left:44%;top:8%;width:4px;height:4px;animation-duration:6s;animation-delay:-4s}
.vagalumes i:nth-child(7){left:52%;top:56%;width:8px;height:8px;animation-duration:12s;animation-delay:-2s}
.vagalumes i:nth-child(8){left:60%;top:20%;width:5px;height:5px;animation-duration:7s;animation-delay:-6s}
.vagalumes i:nth-child(9){left:68%;top:70%;width:10px;height:10px;animation-duration:14s;animation-delay:-1s}
.vagalumes i:nth-child(10){left:76%;top:38%;width:6px;height:6px;animation-duration:10s;animation-delay:-3s}
.vagalumes i:nth-child(11){left:84%;top:14%;width:7px;height:7px;animation-duration:8s;animation-delay:-5s}
.vagalumes i:nth-child(12){left:90%;top:60%;width:5px;height:5px;animation-duration:9s}
.vagalumes i:nth-child(13){left:16%;top:44%;width:7px;height:7px;animation-duration:10s;animation-delay:-4s}
.vagalumes i:nth-child(14){left:48%;top:88%;width:6px;height:6px;animation-duration:12s;animation-delay:-2s}
.vagalumes i:nth-child(15){left:72%;top:86%;width:8px;height:8px;animation-duration:11s;animation-delay:-6s}
.vagalumes i:nth-child(16){left:94%;top:32%;width:6px;height:6px;animation-duration:7s;animation-delay:-1s}
@keyframes flutuar{from{transform:translate(0,0);opacity:.2}to{transform:translate(14px,-22px);opacity:.85}}
.brilho-mouse{position:fixed;left:0;top:0;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;pointer-events:none;z-index:2;background:radial-gradient(circle,rgba(201,162,75,.13) 0%,rgba(201,162,75,.05) 45%,rgba(201,162,75,0) 70%);opacity:0;transition:opacity .5s ease}
.brilho-mouse.aceso{opacity:1}
main,header.topo{position:relative;z-index:1}
.cartao-acoes{margin-top:auto;padding-top:14px;display:flex;flex-direction:column;gap:8px}
.cartao-acoes-topo{display:flex;gap:10px;align-items:stretch}
.cartao-qr{width:72px;height:72px;flex:none;border:1px solid var(--borda);border-radius:8px;background:#fff}
.cartao-botoes-topo{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
.cartao-botoes-topo .cartao-ver{flex:1;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;padding:9px 10px;border-radius:999px;text-decoration:none;text-align:center}
.cartao-botoes-topo .cartao-ver{color:var(--texto);background:#fff;border:1px solid var(--borda)}
.cartao-copiar,.cartao-zap{display:block;width:100%;text-align:center;font-size:14px;font-weight:700;padding:10px;border-radius:999px;text-decoration:none}
.cartao-copiar{background:#fff;color:var(--texto);border:1px solid var(--borda);font:inherit;cursor:pointer}
.cartao-zap{background:#25d366;color:#fff}
@media (prefers-reduced-motion:reduce){.vagalumes i{animation:none;opacity:.3}.brilho-mouse{display:none}}
.sem-resultado{display:none;text-align:center;color:var(--suave);padding:32px 0}
.rodape-vitrine{margin-top:40px;border-top:1px solid var(--borda);padding-top:16px;font-size:13px;color:var(--suave)}
.rodape-vitrine b{color:var(--texto)}
"""

def render_vitrine():
    pastas = []
    for cat, rotulo in CATEGORIAS:
        estilos = [s for s in STYLES if s["categoria"] == cat]
        n = len(estilos)
        tema = estilos[0]["tema"] if estilos else ""
        tema_label = {"claro": "Claro", "escuro": "Escuro", "misto": "Misto"}.get(tema, "")
        pastas.append(
            '<button class="pasta" data-pasta-categoria="%s" data-pasta-tema="%s">'
            '<span class="icone">📁</span><span><b>%s (%d)</b><span>%s %d</span></span></button>'
            % (cat, tema, rotulo, n, tema_label, n))
    botoes_cat = ['<button data-filtro-cat="todas" class="ativo">Todas 10</button>'] + [
        '<button data-filtro-cat="%s">%s %d</button>' % (cat, rotulo, len([s for s in STYLES if s["categoria"] == cat]))
        for cat, rotulo in CATEGORIAS]
    botoes_tema = ['<button data-filtro-tema="claro">Claro</button>',
                   '<button data-filtro-tema="escuro">Escuro</button>']
    botoes_nav = ['<button data-filtro-cat="todas" class="ativo">Todas</button>'] + [
        '<button data-filtro-cat="%s">%s</button>' % (cat, rotulo)
        for cat, rotulo in CATEGORIAS]
    cartoes = "\n".join(card(s) for s in STYLES)
    return """<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vitrine de estilos — Módulo 1341</title>
<meta name="description" content="Vitrine de estilos do Módulo 1341: 10 modelos de site prontos para a sua empresa.">
<style>%s</style>
</head>
<body>
<div class="vagalumes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<div class="brilho-mouse" id="brilho-mouse" aria-hidden="true"></div>
<header class="topo"><div class="marca">Link <span>MR Store</span> · Especialista em Sites</div><div class="selo-modulo">Módulo 1341 · Piloto com 10 estilos</div></header>
<main>
<nav class="nav-flutuante" id="nav-flutuante" aria-label="Navegação rápida"><button type="button" id="nav-topo">↑ Topo</button><input id="nav-busca" type="search" placeholder="Buscar…" aria-label="Buscar estilo"><div class="nav-cats" id="nav-cats">%s</div></nav>
<h1>Vitrine de estilos</h1>
<p class="sub">Toque num estilo para ver o site funcionando com os dados da sua empresa. Trocar de estilo não apaga a ficha.</p>

<section class="ficha" aria-label="Ficha da empresa">
<h2>Ficha da empresa — preencha uma vez só</h2>
<p>Estes dados aparecem em todos os estilos, na hora. Nada é enviado para servidor nenhum.</p>
<form id="form-ficha">
<div><label for="ficha-nome">Nome da empresa</label><input id="ficha-nome" type="text"></div>
<div><label for="ficha-ramo">Ramo / nicho</label><input id="ficha-ramo" type="text" list="lista-ramos" placeholder="Escolha ou digite o ramo"></div>
<p id="ramo-aviso" role="status" style="display:none">Este ramo ainda não tem conteúdo próprio — mostrando a demonstração de padaria.</p>
<datalist id="lista-ramos">
<option value="Padaria"></option>
<option value="Confeitaria"></option>
<option value="Mercado"></option>
<option value="Mercadinho"></option>
<option value="Restaurante"></option>
<option value="Lanchonete"></option>
<option value="Pizzaria"></option>
<option value="Açougue"></option>
<option value="Hortifruti"></option>
<option value="Sorveteria"></option>
<option value="Marmitaria"></option>
<option value="Doceria"></option>
<option value="Café"></option>
<option value="Eletrônicos"></option>
<option value="Celulares"></option>
<option value="Informática"></option>
<option value="Loja de roupas"></option>
<option value="Calçados"></option>
<option value="Cosméticos"></option>
<option value="Farmácia"></option>
<option value="Papelaria"></option>
<option value="Floricultura"></option>
<option value="Pet shop"></option>
<option value="Móveis"></option>
<option value="Decoração"></option>
<option value="Brinquedos"></option>
<option value="Esporte"></option>
<option value="Ótica"></option>
<option value="Autopeças"></option>
<option value="Eletricista"></option>
<option value="Segurança"></option>
<option value="Segurança eletrônica"></option>
<option value="Técnico em segurança"></option>
<option value="Oficina mecânica"></option>
<option value="Salão de beleza"></option>
<option value="Barbearia"></option>
<option value="Academia"></option>
<option value="Clínica"></option>
<option value="Odontologia"></option>
<option value="Advocacia"></option>
<option value="Contabilidade"></option>
<option value="Imobiliária"></option>
<option value="Construção"></option>
<option value="Marcenaria"></option>
</datalist>
<div><label for="ficha-logo">Logo da empresa</label><input id="ficha-logo" type="file" accept="image/*"><img id="ficha-logo-mini" alt="Logo da empresa"><button type="button" id="ficha-logo-remover">Remover logo</button></div>
<div><label for="ficha-endereco">Endereço</label><input id="ficha-endereco" type="text" placeholder="Rua, número, bairro, cidade"></div>
<div><label for="ficha-cnpj">CNPJ / CPF</label><input id="ficha-cnpj" type="text" placeholder="00.000.000/0001-00"></div>
<div><label for="ficha-whatsapp">WhatsApp</label><input id="ficha-whatsapp" type="text"></div>
<div><label for="ficha-horarios">Horários</label><input id="ficha-horarios" type="text"></div>
<button type="submit">Salvar ficha</button>
</form>
<p id="ficha-aviso" role="status"></p>
</section>

<div class="busca"><input id="busca" type="search" placeholder="Buscar em tudo — nome, categoria ou estilo…" aria-label="Buscar em tudo — nome, categoria ou estilo"></div>
<div class="filtros" id="filtros-cat">%s</div>
<div class="filtros" id="filtros-tema">%s</div>
<p class="contagem" id="contagem">Mostrando 10 de 10 estilos.</p>

<div class="pastas" id="pastas">%s</div>
<div class="grade" id="grade">%s</div>
<p class="sem-resultado" id="sem-resultado">Nenhum estilo encontrado para essa busca. Toque em “Todas” para ver os 10 de novo.</p>

<footer class="rodape-vitrine"><b>Site criado por Link MR Store</b> · Módulo 1341 — vitrine piloto com 10 estilos do Codecrate. As capturas são referências de design do Codecrate; o site do cliente é montado com os dados da ficha dele.</footer>
</main>
<script src="assets/js/ficha.js"></script>
<script>
(function(){
  var cat='todas', tema='todos', q='';
  var cartoes=Array.prototype.slice.call(document.querySelectorAll('.cartao'));
  var pastas=Array.prototype.slice.call(document.querySelectorAll('.pasta'));
  function normalizar(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');}
  function aplicar(){
    var visiveis=0, catsVisiveis={};
    cartoes.forEach(function(c){
      var okCat=(cat==='todas'||c.dataset.categoria===cat);
      var okTema=(tema==='todos'||c.dataset.tema===tema);
      var okQ=(!q||normalizar(c.dataset.busca||(c.dataset.nome+' '+c.dataset.numero)).indexOf(normalizar(q))!==-1);
      var ok=okCat&&okTema&&okQ;
      c.style.display=ok?'':'none';
      if(ok){visiveis++;catsVisiveis[c.dataset.categoria]=true;}
    });
    pastas.forEach(function(p){
      var tem=catsVisiveis[p.dataset.pastaCategoria];
      p.style.display=tem?'':'none';
      p.classList.toggle('vazia',!tem);
    });
    document.getElementById('contagem').textContent='Mostrando '+visiveis+' de 10 estilos.';
    document.getElementById('sem-resultado').style.display=visiveis?'none':'block';
    document.querySelectorAll('#nav-cats button').forEach(function(x){x.classList.toggle('ativo',x.dataset.filtroCat===cat);});
  }
  document.getElementById('busca').addEventListener('input',function(e){q=e.target.value.trim();aplicar();});
  document.getElementById('filtros-cat').addEventListener('click',function(e){
    var b=e.target.closest('[data-filtro-cat]');if(!b)return;
    cat=b.dataset.filtroCat;
    document.querySelectorAll('#filtros-cat button').forEach(function(x){x.classList.toggle('ativo',x===b);});
    aplicar();
  });
  document.getElementById('filtros-tema').addEventListener('click',function(e){
    var b=e.target.closest('[data-filtro-tema]');if(!b)return;
    if(b.classList.contains('ativo')){tema='todos';b.classList.remove('ativo');}
    else{tema=b.dataset.filtroTema;document.querySelectorAll('#filtros-tema button').forEach(function(x){x.classList.toggle('ativo',x===b);});}
    aplicar();
  });
  document.getElementById('pastas').addEventListener('click',function(e){
    var p=e.target.closest('.pasta');if(!p)return;
    cat=p.dataset.pastaCategoria;
    document.querySelectorAll('#filtros-cat button').forEach(function(x){x.classList.toggle('ativo',x.dataset.filtroCat===cat);});
    document.getElementById('grade').scrollIntoView({behavior:'smooth'});
    aplicar();
  });
  var nav=document.getElementById('nav-flutuante');
  if(nav){
    var navBusca=document.getElementById('nav-busca');
    var buscaEl=document.getElementById('busca');
    var ultimoY=window.scrollY||0, fundoY=0;
    window.addEventListener('scroll',function(){
      var y=window.scrollY||0;
      if(y>fundoY)fundoY=y;
      if(y>300&&(fundoY-y)>600){nav.classList.add('visivel');}
      else if(y<300||y>ultimoY){nav.classList.remove('visivel');}
      ultimoY=y;
    },{passive:true});
    document.getElementById('nav-topo').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
    navBusca.addEventListener('input',function(){buscaEl.value=navBusca.value;buscaEl.dispatchEvent(new Event('input',{bubbles:true}));});
    document.getElementById('nav-cats').addEventListener('click',function(e){
      var b=e.target.closest('[data-filtro-cat]');if(!b)return;
      var principal=document.querySelector('#filtros-cat button[data-filtro-cat="'+b.dataset.filtroCat+'"]');
      if(principal)principal.click();
      document.getElementById('grade').scrollIntoView({behavior:'smooth'});
    });
  }
  aplicar();
})();
</script>
<script>
(function(){
  var grade=document.getElementById('grade');if(!grade)return;
  grade.addEventListener('click',function(e){
    var b=e.target.closest('.cartao-copiar');if(!b)return;
    var link=b.getAttribute('data-link')||'';
    function ok(){var t=b.textContent;b.textContent='Link copiado';setTimeout(function(){b.textContent=t;},2000);}
    function fallback(){var ta=document.createElement('textarea');ta.value=link;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(err){}document.body.removeChild(ta);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(link).then(ok,function(){fallback();});}
    else{fallback();}
  });
})();
</script>
<script>
(function(){var brilho=document.getElementById('brilho-mouse');if(!brilho||!window.matchMedia||!window.matchMedia('(pointer:fine)').matches){return;}document.addEventListener('mousemove',function(e){brilho.style.left=e.clientX+'px';brilho.style.top=e.clientY+'px';brilho.classList.add('aceso');});document.addEventListener('mouseleave',function(){brilho.classList.remove('aceso');});})();
</script>
</body>
</html>
""" % (VITRINE_CSS, "".join(botoes_nav), "".join(botoes_cat), "".join(botoes_tema), "".join(pastas), cartoes)

TOKENS = {
    "012": {"bg": "#f6f8f7", "bg2": "#0f0e12", "texto": "#000000", "texto2": "#555555",
            "acento": "#0071bb", "acento_texto": "#ffffff", "borda": "#e5e5e5", "raio": "0px",
            "display": "'Inter', system-ui, sans-serif"},
    "017": {"bg": "#fff8f6", "bg2": "#fce5df", "texto": "#00522d", "texto2": "#00522d",
            "acento": "#db3c8a", "acento_texto": "#ffffff", "borda": "#f29ebd", "raio": "9999px",
            "display": "'Archivo Black', 'Arial Black', sans-serif"},
    "005": {"bg": "#100904", "bg2": "#382416", "texto": "#ffedd7", "texto2": "#c9b8a3",
            "acento": "#dc5000", "acento_texto": "#ffedd7", "borda": "#40372e", "raio": "12px",
            "display": "'Inter', system-ui, sans-serif"},
    "003": {"bg": "#fafaf9", "bg2": "#ffffff", "texto": "#0c0a09", "texto2": "#78716c",
            "acento": "#3ba6f1", "acento_texto": "#ffffff", "borda": "#e8e6e5", "raio": "10px",
            "display": "'Inter Tight', 'Inter', system-ui, sans-serif"},
    "019": {"bg": "#ffffff", "bg2": "#163300", "texto": "#454745", "texto2": "#6a6c6a",
            "acento": "#9fe870", "acento_texto": "#163300", "borda": "#e8ebe6", "raio": "28px",
            "display": "'Inter', system-ui, sans-serif"},
    "006": {"bg": "#040506", "bg2": "#111214", "texto": "#ffffff", "texto2": "#9c9c9d",
            "acento": "#ff6363", "acento_texto": "#ffffff", "borda": "#2f3031", "raio": "16px",
            "display": "'Inter', system-ui, sans-serif"},
    "022": {"bg": "#08090a", "bg2": "#0f1011", "texto": "#ffffff", "texto2": "#8a8f98",
            "acento": "#e4f222", "acento_texto": "#08090a", "borda": "#23252a", "raio": "12px",
            "display": "'Inter', system-ui, sans-serif"},
    "009": {"bg": "#c4c3b6", "bg2": "#000000", "texto": "#000000", "texto2": "#595855",
            "acento": "#000000", "acento_texto": "#ffffff", "borda": "#dfdcd5", "raio": "9px",
            "display": "'Playfair Display', Georgia, serif"},
    "020": {"bg": "#ffffff", "bg2": "#0f0f1c", "texto": "#000d10", "texto2": "#8e8e95",
            "acento": "#bc7155", "acento_texto": "#ffffff", "borda": "#d5d3d4", "raio": "1000px",
            "display": "'Helvetica Neue', 'Inter', system-ui, sans-serif"},
    "013": {"bg": "#0a0a0a", "bg2": "#161616", "texto": "#ededed", "texto2": "#c2c2c2",
            "acento": "#6b62f2", "acento_texto": "#161616", "borda": "#e5e5e5", "raio": "24px",
            "display": "'DM Sans', 'Inter', system-ui, sans-serif"},
}

def _lum(hexcolor):
    """Luminância relativa WCAG (0 = preto, 1 = branco)."""
    h = hexcolor.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
    def lin(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = lin(r), lin(g), lin(b)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def _contraste(a, b):
    """Razão de contraste WCAG entre duas cores hex."""
    la, lb = _lum(a), _lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)

def _cor_cartao(bg2, cor, claro):
    """Cor do texto dentro de um cartão com fundo bg2 (.passos li / .recurso).
    bg2 claro: mantém a cor de hoje, como o desenho original.
    bg2 escuro: mantém a cor se ela já lê bem (contraste >= 4.5);
    senão usa a cor clara (branco).
    Sem isso, em 4 estilos o texto escuro sumia no cartão escuro
    (Structured 009, Teenage 012, Wise 019, Hyer 020)."""
    if _lum(bg2) >= 0.25:
        return cor
    if _contraste(cor, bg2) >= 4.5:
        return cor
    return claro

def produtos_html(style):
    itens = []
    for i, p in enumerate(PRODUTOS, 1):
        itens.append("""<article class="produto reveal">
  <div class="produto-foto"><img data-foto="produto-%(i)d" src="%(img)s" alt="Foto do produto" loading="lazy"></div>
  <h3 data-nicho="produto-%(i)d-nome"></h3><p data-nicho="produto-%(i)d-desc"></p>
  <div class="produto-rodape"><span class="preco">Sob consulta</span><a class="ver" data-nicho="ver-produto" href="%(wa)s">Ver produto</a></div>
</article>""" % {"i": i, "img": p["img"], "wa": wa_link(style["numero"], style["nome"])})
    return '<div class="grade-produtos">%s</div>' % "".join(itens)

def categorias_html(style):
    """4 cartões de categoria, no mesmo visual dos cartões de produto.
    As fotos vêm do pacote do nicho (conteudo-nicho.js); o src inicial
    é o da padaria, como reserva — igual aos produtos."""
    imgs = ["../assets/img/produtos/pao-frances.webp",
            "../assets/img/produtos/bolo-chocolate.webp",
            "../assets/img/produtos/coxinha.webp",
            "../assets/img/produtos/pao-doce.webp"]
    itens = []
    for i in range(1, 5):
        itens.append("""<article class="produto categoria reveal">
  <div class="produto-foto"><img data-foto="categoria-%(i)d" src="%(img)s" alt="Foto da categoria" loading="lazy"></div>
  <h3 data-nicho="categoria-%(i)d-nome"></h3>
</article>""" % {"i": i, "img": imgs[i - 1]})
    return '<div class="grade-produtos">%s</div>' % "".join(itens)

def secoes_comuns(style):
    wa = wa_link(style["numero"], style["nome"])
    return """
<section id="produtos" class="secao">
  <p class="rotulo" data-nicho="produtos-rotulo">Nossos produtos</p>
  <h2 data-nicho="produtos-titulo"></h2>
  <p class="secao-sub" data-nicho="produtos-sub"></p>
  %(produtos)s
</section>
<section id="categorias" class="secao">
  <p class="rotulo">Categorias</p>
  <h2>Navegue por categoria.</h2>
  %(categorias)s
</section>
<section id="beneficios" class="secao">
  <p class="rotulo">Por que escolher a gente</p>
  <h2 data-nicho="beneficios-titulo">O melhor da casa, todos os dias.</h2>
  <div class="grade-beneficios">
    <article class="beneficio reveal"><h3 data-nicho="beneficio-1-titulo">Pão fresquinho</h3><p data-nicho="beneficio-1-texto">Assado na hora, todos os dias, do café da manhã ao lanche da tarde.</p></article>
    <article class="beneficio reveal"><h3 data-nicho="beneficio-2-titulo">Feito com carinho</h3><p data-nicho="beneficio-2-texto">Receitas de família, ingredientes frescos e aquele cheiro de pão no forno.</p></article>
    <article class="beneficio reveal"><h3 data-nicho="beneficio-3-titulo">Preço justo</h3><p data-nicho="beneficio-3-texto">Qualidade de padaria artesanal sem pesar no bolso.</p></article>
    <article class="beneficio reveal"><h3 data-nicho="beneficio-4-titulo">Perto de você</h3><p data-nicho="beneficio-4-texto">No coração do bairro, com atendimento de quem conhece cada cliente.</p></article>
  </div>
</section>
<section id="selos" class="secao selos-faixa">
  <div class="selos-faixa-itens"><span class="reveal" data-nicho="selo-1"></span><span class="reveal" data-nicho="selo-2"></span><span class="reveal" data-nicho="selo-3"></span></div>
</section>
<section id="como-funciona" class="secao">
  <p class="rotulo">Como funciona</p>
  <h2 data-nicho="passos-titulo"></h2>
  <ol class="passos">
    <li class="reveal"><b data-nicho="passo-1-titulo"></b><span data-nicho="passo-1-texto"></span></li>
    <li class="reveal"><b data-nicho="passo-2-titulo"></b><span data-nicho="passo-2-texto"></span></li>
    <li class="reveal"><b data-nicho="passo-3-titulo"></b><span data-nicho="passo-3-texto"></span></li>
  </ol>
</section>
<section id="avaliacoes" class="secao">
  <p class="rotulo">O que dizem nossos clientes</p>
  <h2 data-nicho="avaliacoes-titulo">Quem conhece, recomenda.</h2>
  <div class="grade-avaliacoes">
    <article class="avaliacao reveal"><span class="avatar-avaliacao" data-nicho="avaliacao-1-inicial">M</span><span class="estrelas" aria-label="5 de 5 estrelas">★★★★★</span><b data-nicho="avaliacao-1-nome">Maria Silva</b><span class="avaliacao-tempo" data-nicho="avaliacao-1-tempo">há 2 semanas</span><p data-nicho="avaliacao-1-texto">Pão fresquinho todos os dias, atendimento impecável. Virou parada obrigatória no caminho do trabalho.</p></article>
    <article class="avaliacao reveal"><span class="avatar-avaliacao" data-nicho="avaliacao-2-inicial">A</span><span class="estrelas" aria-label="5 de 5 estrelas">★★★★★</span><b data-nicho="avaliacao-2-nome">João Santos</b><span class="avaliacao-tempo" data-nicho="avaliacao-2-tempo">há 1 mês</span><p data-nicho="avaliacao-2-texto">O bolo de chocolate é o melhor do bairro. Encomendo toda semana e nunca decepciona.</p></article>
    <article class="avaliacao reveal"><span class="avatar-avaliacao" data-nicho="avaliacao-3-inicial">C</span><span class="estrelas" aria-label="5 de 5 estrelas">★★★★★</span><b data-nicho="avaliacao-3-nome">Ana Oliveira</b><span class="avaliacao-tempo" data-nicho="avaliacao-3-tempo">há 3 semanas</span><p data-nicho="avaliacao-3-texto">Qualidade e preço justo. A coxinha é crocante e o café passado na hora acompanha perfeito.</p></article>
  </div>
</section>
<section id="galeria" class="secao">
  <p class="rotulo">Galeria</p>
  <h2 data-nicho="galeria-titulo">Um pouco da nossa loja.</h2>
  <div class="grade-galeria">
    <img class="reveal" data-foto="galeria-1" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja" loading="lazy">
    <img class="reveal" data-foto="galeria-2" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja" loading="lazy">
    <img class="reveal" data-foto="galeria-3" src="../assets/img/produtos/bolo-chocolate.webp" alt="Foto da loja" loading="lazy">
    <img class="reveal" data-foto="galeria-4" src="../assets/img/produtos/coxinha.webp" alt="Foto da loja" loading="lazy">
    <img class="reveal" data-foto="galeria-5" src="../assets/img/produtos/pao-doce.webp" alt="Foto da loja" loading="lazy">
  </div>
</section>
<section id="historia" class="secao">
  <p class="rotulo">Nossa história</p>
  <h2 data-nicho="sobre-titulo"></h2>
  <p data-nicho="sobre-texto"></p>
</section>
<section id="faq" class="secao">
  <p class="rotulo">Perguntas frequentes</p>
  <h2 data-nicho="faq-titulo">Tire suas dúvidas.</h2>
  <div class="faq-item reveal"><h3 data-nicho="faq-1-pergunta">Vocês assam pão todos os dias?</h3><p data-nicho="faq-1-resposta">Sim, o pão sai do forno fresquinho várias vezes ao dia.</p></div>
  <div class="faq-item reveal"><h3 data-nicho="faq-2-pergunta">Posso encomendar bolo para festa?</h3><p data-nicho="faq-2-resposta">Sim, encomende pelo WhatsApp com pelo menos 2 dias de antecedência.</p></div>
  <div class="faq-item reveal"><h3 data-nicho="faq-3-pergunta">Vocês entregam em casa?</h3><p data-nicho="faq-3-resposta">Sim, combine a entrega pelo WhatsApp.</p></div>
  <div class="faq-item reveal"><h3 data-nicho="faq-4-pergunta">Quais as formas de pagamento?</h3><p data-nicho="faq-4-resposta">Aceitamos dinheiro, cartão e Pix.</p></div>
</section>
<section id="horarios" class="secao">
  <p class="rotulo">Horários de funcionamento</p>
  <p><span data-ficha="horarios">Seg a sáb 06:00–20:30 · Dom 06:00–14:00</span></p>
</section>
<section id="chegar" class="secao">
  <p class="rotulo">Como chegar</p>
  <h2>Estamos abertos agora.</h2>
  <p><b>Horários:</b> <span data-ficha="horarios">Seg a sáb 06:00–20:30 · Dom 06:00–14:00</span></p>
  <p><b>WhatsApp:</b> <span data-ficha="whatsapp">(11) 96915-8729</span> · <b>Ramo:</b> <span data-ficha="ramo">Padaria</span></p>
  <p data-linha="endereco"><b>Endereço:</b> <span data-ficha="endereco"></span></p>
  <div class="mapa"><iframe data-mapa src="" style="display:none" width="100%%" height="300" frameborder="0" loading="lazy" title="Mapa da loja"></iframe><p data-mapa-vazio>Adicione o endereço na ficha para ver o mapa aqui.</p></div>
  <a class="botao-pedido" data-nicho="cta-pedido" href="%(wa)s">Pedido para hoje</a>
</section>
<section class="cta-final">
  <h2>Pronto para começar?</h2>
  <a class="botao-pedido" href="%(wa)s">Chamar no WhatsApp</a>
</section>
<footer class="rodape">
  <p><b data-ficha="nome">Padaria Sol Nascente</b> · <span data-ficha="ramo">Padaria</span></p>
  <p data-linha="cnpj"><b>CNPJ/CPF:</b> <span data-ficha="cnpjCpf"></span></p>
  <a class="botao-quero" data-whats data-quero data-numero="%(numero)s" data-slug="%(slug)s" data-nome="%(nome)s" data-categoria="%(categoria)s" data-categoria-rotulo="%(cat)s" href="%(wa)s">Quero este</a>
  <p class="creditos">Site criado por <b>Link MR Store</b> · Estilo #%(numero)s %(nome)s · Referência de design: Codecrate</p>
  <p><a href="../index.html">← Voltar para a vitrine</a></p>
</footer>
""" % {"produtos": produtos_html(style), "categorias": categorias_html(style), "wa": wa, "numero": style["numero"], "nome": style["nome"], "slug": style["slug"], "categoria": style["categoria"], "cat": CAT_LABEL[style["categoria"]]}

def nav_html(style):
    wa = wa_link(style["numero"], style["nome"])
    return """<header class="nav">
  <a class="nav-marca" href="../index.html"><img data-ficha="logo" class="nav-logo" style="display:none" alt="Logo da empresa"><span data-ficha="nome">Padaria Sol Nascente</span></a>
  <nav class="nav-links"><a href="#produtos">Produtos</a><a href="#categorias">Categorias</a><a href="#beneficios">Benefícios</a><a href="#avaliacoes">Avaliações</a><a href="#galeria">Galeria</a><a href="#faq">FAQ</a><a href="#chegar">Como chegar</a></nav>
  <button class="lampada" id="lampada" type="button" aria-label="Trocar entre claro e escuro"><svg class="lampada-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="lampada-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:none"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><span id="lampada-rotulo">Escuro</span></button>
  <a class="nav-cta" data-whats data-quero data-numero="%(numero)s" data-slug="%(slug)s" data-nome="%(nome)s" data-categoria="%(categoria)s" data-categoria-rotulo="%(cat)s" href="%(wa)s">Quero este</a>
</header>
<p class="aviso-nicho" data-aviso-nicho style="display:none">Este ramo ainda não tem conteúdo próprio — mostrando a demonstração de padaria.</p>""" % {"wa": wa, "numero": style["numero"], "slug": style["slug"], "nome": style["nome"], "categoria": style["categoria"], "cat": CAT_LABEL[style["categoria"]]}

def hero_html(style):
    wa = wa_link(style["numero"], style["nome"])
    L = style["layout"]
    if L == "teenage":
        return nav_html(style) + """
<section class="hero">
  <div class="hero-faixa">
    <div class="hero-texto"><p class="rotulo">01 · Vitrine — <span data-ficha="ramo">Padaria</span></p>
    <h1 data-nicho="hero-titulo"></h1><p data-nicho="hero-sub"></p>
    <a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a></div>
    <div class="hero-foto"><img data-foto="hero" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja"></div>
  </div>
  <p class="hero-faixa-sub" data-nicho="produtos-lista"></p>
</section>""" % {"wa": wa}
    if L == "agence":
        return """<div class="circulo circulo-menu" aria-hidden="true">☰</div>
<div class="circulo circulo-marca" aria-hidden="true"></div>
""" + nav_html(style) + """
<section class="hero">
  <p class="rotulo">Agência · <span data-ficha="ramo">Padaria</span> · 2026</p>
  <h1 data-ficha="nome">Padaria Sol Nascente</h1>
  <p class="hero-sub" data-nicho="hero-sub"></p>
  <div class="selos"><span data-nicho="selo-1"></span><span data-nicho="selo-2"></span><span data-nicho="selo-3"></span></div>
  <a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a>
</section>""" % {"wa": wa}
    if L == "oryzo":
        return nav_html(style) + """
<section class="hero">
  <div class="hero-foto-fundo"><img data-foto="hero" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja"></div>
  <div class="hero-conteudo">
    <p class="hero-etiqueta">Feito para você, pensado para o dia.</p>
    <h1 data-nicho="hero-titulo"></h1>
    <div class="cartao-info"><p class="rotulo">Sobre a loja</p><p data-nicho="hero-sub"></p>
    <a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a></div>
  </div>
  <div class="etiqueta-lateral" aria-hidden="true"><span data-ficha="ramo">Padaria</span> · %(numero)s</div>
</section>
<section class="revelacao">
  <p class="rev-texto" data-nicho="revelacao-1"></p>
  <div class="rev-foto"><img data-foto="produto-2" src="../assets/img/produtos/bolo-chocolate.webp" alt="Foto do produto"></div>
  <p class="rev-texto" data-nicho="revelacao-2"></p>
</section>""" % {"wa": wa, "numero": style["numero"]}
    if L == "seline":
        return nav_html(style) + """
<section class="hero">
  <p class="rotulo">Software · <span data-ficha="ramo">Padaria</span> · Simples</p>
  <h1 data-nicho="hero-titulo"></h1>
  <p class="hero-sub" data-nicho="hero-sub"></p>
  <div class="hero-botoes"><a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a><a class="botao-fantasma" href="#produtos" data-nicho="ver-produtos">Ver produtos</a></div>
  <p class="confianca">★ 4,9 · mais de 2.000 clientes no bairro</p>
  <div class="previa-flutuante"><p class="rotulo">Prévia da vitrine</p>
    <div class="previa-mini">%(minis)s</div>
  </div>
</section>""" % {"wa": wa,
        "minis": "".join('<img data-foto="produto-%d" src="%s" alt="Foto do produto">' % (i + 1, p["img"]) for i, p in enumerate(PRODUTOS))}
    if L == "wise":
        return nav_html(style) + """
<section class="hero">
  <h1 data-nicho="hero-titulo"></h1>
  <p class="hero-sub" data-nicho="hero-sub"></p>
  <div class="hero-botoes"><a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a><a class="link-texto" href="#produtos" data-nicho="ver-produtos">Ver produtos →</a></div>
</section>
<section class="cartao-pedido">
  <h2>Monte seu pedido</h2>
  <p>Escolha os produtos e confirme no WhatsApp. Preço sob consulta.</p>
  %(linhas)s
  <a class="botao-pedido" href="%(wa)s">Confirmar no WhatsApp</a>
</section>""" % {"wa": wa,
        "linhas": "".join('<div class="linha-pedido"><span data-nicho="produto-%d-nome"></span><span>Sob consulta</span></div>' % (i + 1) for i, p in enumerate(PRODUTOS))}
    if L == "raycast":
        return nav_html(style) + """
<section class="hero">
  <p class="diamante" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" transform="rotate(45 12 12)"/></svg></p>
  <h1 data-nicho="hero-titulo"></h1>
  <p class="hero-sub" data-nicho="hero-sub"></p>
  <div class="paleta"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><input type="text" placeholder="Buscar produto..." aria-label="Buscar produto"></div>
  <div class="recursos">
    <div class="recurso"><b data-nicho="passo-1-titulo"></b><span data-nicho="passo-1-texto"></span></div>
    <div class="recurso"><b data-nicho="passo-2-titulo"></b><span data-nicho="passo-2-texto"></span></div>
    <div class="recurso"><b data-nicho="passo-3-titulo"></b><span data-nicho="passo-3-texto"></span></div>
  </div>
</section>"""
    if L == "linear":
        return nav_html(style) + """
<section class="hero">
  <div class="hero-linha">
    <h1 data-nicho="hero-titulo"></h1>
    <a class="link-texto" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje →</a>
  </div>
  <p class="hero-sub" data-nicho="hero-sub"></p>
  <div class="moldura">
    <p class="moldura-barra"><span data-ficha="nome">Padaria Sol Nascente</span> — vitrine <span>● ao vivo</span></p>
    <img data-foto="hero" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja">
  </div>
  <p class="meta">vitrine · %(numero)s · <span data-ficha="ramo">Padaria</span> · atualizado hoje</p>
</section>""" % {"wa": wa, "numero": style["numero"]}
    if L == "structured":
        return nav_html(style) + """
<section class="hero">
  <p class="rotulo"><span data-ficha="ramo">Padaria</span> · Desde cedo · Todos os dias</p>
  <p class="hero-stats"><span><b>06:00</b> abre</span><span><b>4</b> produtos</span><span><b>7</b> dias por semana</span></p>
  <a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a>
  <h1 class="palavra-gigante" data-ficha="nome">Padaria Sol Nascente</h1>
</section>""" % {"wa": wa}
    if L == "hyer":
        return nav_html(style) + """
<section class="hero">
  <p class="palavra-gigante"><span data-ficha="nome">Padaria Sol Nascente</span><sup>®</sup></p>
  <h1 data-nicho="hero-titulo"></h1>
  <div class="hero-foto-flutuante"><img data-foto="hero" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja"></div>
  <p class="hero-sub" data-nicho="hero-sub"></p>
  <a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a>
</section>
<section class="cartao-argila">
  <p class="rotulo">Destaque da semana</p>
  <h2 data-nicho="produto-2-nome"></h2>
  <p data-nicho="produto-2-desc"></p>
  <img data-foto="produto-2" src="../assets/img/produtos/bolo-chocolate.webp" alt="Foto do produto">
</section>""" % {"wa": wa}
    if L == "dimension":
        return nav_html(style) + """
<section class="hero">
  <div class="hero-esquerda">
    <h1 data-nicho="hero-titulo"></h1>
    <ul class="lista-recursos"><li>✓ <span data-nicho="produto-1-nome"></span></li><li>✓ <span data-nicho="produto-2-nome"></span></li><li>✓ <span data-nicho="produto-3-nome"></span></li></ul>
    <a class="botao-pedido" href="%(wa)s" data-nicho="cta-pedido">Pedido para hoje</a>
  </div>
  <div class="hero-direita"><img data-foto="hero" src="../assets/img/produtos/pao-frances.webp" alt="Foto da loja"></div>
</section>
<section class="lista-numerada">
  <p class="rotulo">O que a loja resolve para você</p>
  %(itens)s
</section>""" % {"wa": wa,
        "itens": "".join('<div class="item-numerado"><span data-nicho="produto-%d-nome"></span><span class="num">%02d</span></div>' % (i + 1, i + 1) for i, p in enumerate(PRODUTOS))}
    return nav_html(style) + "<section class='hero'><h1 data-nicho=\"hero-titulo\"></h1><p data-nicho=\"hero-sub\"></p></section>"

BASE_CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:%(fonte)s;background:%(bg)s;color:%(texto)s;line-height:1.5}
a{color:inherit}
img{max-width:100%%;display:block}
.nav{max-width:1200px;margin:0 auto;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.nav-marca{font-weight:700;text-decoration:none;font-size:17px}
.nav-logo{display:inline-block;vertical-align:middle;max-height:36px;max-width:170px;width:auto}
.nav-links{display:flex;gap:14px;flex-wrap:wrap}
.nav-links a{text-decoration:none;font-size:14px;color:%(texto2)s}
@media(max-width:759px){.nav-links{gap:10px}.nav-links a{font-size:13px}}
.aviso-nicho{background:%(bg2)s;color:%(card_texto)s;text-align:center;font-size:13px;padding:10px 16px;border-bottom:1px solid %(borda)s}
.nav-cta{background:%(acento)s;color:%(acento_texto)s;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:%(raio)s}
.lampada{display:inline-flex;align-items:center;gap:8px;border:1px solid %(borda)s;background:transparent;color:%(texto)s;border-radius:999px;padding:8px 13px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.lampada svg{width:16px;height:16px;flex:none}
html.modo-invertido{filter:invert(1) hue-rotate(180deg)}
html.modo-invertido img{filter:invert(1) hue-rotate(180deg)}
.hero{max-width:1200px;margin:0 auto;padding:40px 20px}
.hero h1{font-size:44px;line-height:1.05;margin:12px 0}
.rotulo{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:%(texto2)s}
.hero-sub{color:%(texto2)s;max-width:560px;margin:10px 0 18px}
.botao-pedido{display:inline-block;background:%(acento)s;color:%(acento_texto)s;text-decoration:none;font-weight:600;padding:13px 26px;border-radius:%(raio)s}
.botao-fantasma{display:inline-block;border:1px solid %(borda)s;text-decoration:none;padding:13px 26px;border-radius:%(raio)s}
.link-texto{font-weight:600;text-decoration:underline;text-underline-offset:4px}
.secao{max-width:1200px;margin:0 auto;padding:56px 20px}
.secao h2{font-size:30px;line-height:1.15;margin:8px 0}
.secao-sub{color:%(texto2)s;max-width:560px;margin-bottom:22px}
/* Linguagem de card estilo ziligz (reforma visual Módulo 1341):
   entrada fade + subida, mesma receita da vitrine. O stagger vem do
   JS (setTimeout por ordem de aparição). Fica ANTES das regras dos
   cards de propósito: a transição de cada card (que inclui opacity
   .6s) vence o empate de especificidade e o hover segue em .25s. */
.reveal{opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease}
.reveal.visible{opacity:1;transform:translateY(0)}
.grade-produtos{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
@media(min-width:760px){.grade-produtos{grid-template-columns:repeat(4,1fr)}}
.produto{background:%(bg2)s;border:1px solid %(borda)s;border-radius:16px;overflow:hidden;padding:20px;display:flex;flex-direction:column;transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease,opacity .6s ease}
.produto:hover{border-color:%(acento)s;box-shadow:0 10px 28px rgba(0,0,0,.12),0 0 0 1px %(acento)s;transform:translateY(-4px)}
.produto-foto{aspect-ratio:4/3;overflow:hidden;background:#fff;border-radius:12px}
.produto-foto img{width:100%%;height:100%%;object-fit:cover;transition:transform .25s ease}
.produto:hover .produto-foto img{transform:scale(1.03)}
.produto h3{font-size:16px;font-weight:700;padding:14px 0 0}
.produto p{font-size:14px;color:%(texto2)s;padding:6px 0 12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.produto.categoria h3{padding-bottom:0}
.produto-rodape{display:flex;flex-direction:column;align-items:stretch;gap:8px;margin-top:auto;padding-top:12px}
.preco{font-weight:700;font-size:15px}
.ver{display:block;text-align:center;background:%(acento)s;color:%(acento_texto)s;font-size:14px;font-weight:700;padding:10px;border-radius:999px;text-decoration:none}
.passos{list-style:none;display:grid;gap:14px;margin-top:18px}
@media(min-width:760px){.passos{grid-template-columns:repeat(3,1fr)}}
.passos li{border:1px solid %(borda)s;border-radius:16px;padding:20px;background:%(bg2)s;transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease,opacity .6s ease}
.passos li:hover{border-color:%(acento)s;box-shadow:0 10px 28px rgba(0,0,0,.12),0 0 0 1px %(acento)s;transform:translateY(-4px)}
.passos b{display:block;margin-bottom:6px;color:%(card_texto)s}
.passos span{color:%(card_texto2)s;font-size:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#historia p{max-width:640px;margin-top:10px}
#chegar p{margin-top:8px}
#chegar .botao-pedido{margin-top:18px}
.rodape{max-width:1200px;margin:0 auto;padding:40px 20px 56px;border-top:1px solid %(borda)s;text-align:center}
.rodape p{margin:8px 0}
.botao-quero{display:inline-block;background:%(acento)s;color:%(acento_texto)s;text-decoration:none;font-weight:700;padding:14px 34px;border-radius:%(raio)s;margin:10px 0}
.creditos{font-size:13px;color:%(texto2)s}
.grade-beneficios{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:18px}
@media(min-width:760px){.grade-beneficios{grid-template-columns:repeat(4,1fr)}}
.beneficio{border:1px solid %(borda)s;border-radius:16px;padding:20px;background:%(bg2)s;transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease,opacity .6s ease}
.beneficio:hover{border-color:%(acento)s;box-shadow:0 10px 28px rgba(0,0,0,.12),0 0 0 1px %(acento)s;transform:translateY(-4px)}
.beneficio h3{font-size:16px;font-weight:700;margin-bottom:6px;color:%(card_texto)s}
.beneficio p{font-size:14px;color:%(card_texto2)s;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.selos-faixa{padding-top:28px;padding-bottom:28px}
.selos-faixa-itens{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.selos-faixa-itens span{display:inline-block;border:1px solid %(borda)s;background:%(bg2)s;color:%(card_texto)s;border-radius:9999px;padding:8px 16px;font-size:14px;font-weight:600;transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease,opacity .6s ease}
.selos-faixa-itens span:hover{border-color:%(acento)s;box-shadow:0 8px 20px rgba(0,0,0,.12),0 0 0 1px %(acento)s;transform:translateY(-4px)}
.grade-avaliacoes{display:grid;gap:14px;margin-top:18px}
@media(min-width:760px){.grade-avaliacoes{grid-template-columns:repeat(3,1fr)}}
.avaliacao{border:1px solid %(borda)s;border-radius:16px;padding:20px;background:%(bg2)s;transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease,opacity .6s ease}
.avaliacao:hover{border-color:%(acento)s;box-shadow:0 10px 28px rgba(0,0,0,.12),0 0 0 1px %(acento)s;transform:translateY(-4px)}
.avatar-avaliacao{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%%;background:%(acento)s;color:%(acento_texto)s;font-weight:700;font-size:18px}
.estrelas{display:block;color:%(acento)s;font-size:15px;letter-spacing:2px;margin:10px 0 4px}
.avaliacao b{display:block;color:%(card_texto)s}
.avaliacao-tempo{font-size:13px;color:%(card_texto2)s}
.avaliacao p{font-size:14px;color:%(card_texto2)s;margin-top:8px}
.grade-galeria{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:18px}
@media(min-width:760px){.grade-galeria{grid-template-columns:repeat(5,1fr)}}
.grade-galeria img{border:1px solid %(borda)s;border-radius:12px;aspect-ratio:2/1;object-fit:cover;width:100%%;height:100%%;transition:border-color .25s ease,box-shadow .25s ease,opacity .6s ease}
.grade-galeria img:hover{border-color:%(acento)s;box-shadow:0 10px 28px rgba(0,0,0,.12),0 0 0 1px %(acento)s}
.faq-item{border:1px solid %(borda)s;border-radius:16px;padding:20px;margin-top:14px;background:%(bg2)s;transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease,opacity .6s ease}
.faq-item:hover{border-color:%(acento)s;box-shadow:0 10px 28px rgba(0,0,0,.12),0 0 0 1px %(acento)s;transform:translateY(-4px)}
.faq-item h3{font-size:16px;color:%(card_texto)s}
.faq-item p{font-size:14px;color:%(card_texto2)s;margin-top:6px}
#horarios p{margin-top:10px;font-size:18px}
.mapa{margin-top:18px}
.mapa iframe{border:0;border-radius:%(raio)s;width:100%%}
.mapa p{color:%(texto2)s;font-size:14px}
.cta-final{max-width:1200px;margin:0 auto;padding:56px 20px;text-align:center;background:%(bg2)s}
.cta-final h2{font-size:30px;line-height:1.15;color:%(card_texto)s;margin-bottom:18px}
"""

LAYOUT_CSS = {
"teenage": """
body{font-weight:300}
.nav{border-bottom:1px solid %(borda)s;max-width:none}
.hero{max-width:none;padding:0}
.hero-faixa{background:%(bg2)s;color:#f6f8f7;display:grid;gap:24px;padding:48px 20px}
@media(min-width:760px){.hero-faixa{grid-template-columns:1fr 1fr;align-items:center;padding:64px 40px}}
.hero-faixa h1{font-weight:300;font-size:40px}
.hero-faixa .rotulo{color:#b2b2b2}
.hero-faixa p{color:#e5e5e5}
.hero-faixa .botao-pedido{background:#f6f8f7;color:#0f0e12;border-radius:0}
.hero-foto img{border:1px solid #333}
.hero-faixa-sub{text-align:center;padding:14px;color:%(texto2)s;font-size:13px;border-bottom:1px solid %(borda)s}
.grade-produtos{grid-template-columns:repeat(3,1fr);gap:0}
@media(max-width:759px){.grade-produtos{grid-template-columns:repeat(2,1fr)}}
.produto{border:0;border-right:1px solid %(borda)s;border-radius:0;background:transparent}
.produto h3{font-weight:300;font-size:13px}
.produto .preco{font-weight:300}
""",
"agence": """
body{font-family:'Inter',system-ui,sans-serif}
.nav{position:relative;z-index:2}
.circulo{position:fixed;width:50px;height:50px;border-radius:50%%;background:%(acento)s;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;z-index:3}
.circulo-menu{top:16px;left:16px}
.circulo-marca{top:16px;right:16px;font-size:12px}
.hero{min-height:80vh;display:flex;flex-direction:column;justify-content:flex-end}
.hero h1{font-family:%(display)s;font-size:clamp(64px,14vw,200px);line-height:.75;color:%(acento)s;word-break:break-word;text-transform:uppercase}
.hero-sub{font-size:20px;max-width:60ch}
.selos{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
.selos span{border:1px solid %(borda)s;background:%(bg2)s;color:%(texto)s;border-radius:9999px;padding:7px 15px;font-size:13px}
.hero .botao-pedido{border-radius:9999px;align-self:flex-start}
.secao h2{font-family:%(display)s;font-size:clamp(34px,6vw,64px);line-height:.85}
.produto{border-radius:0}
""",
"oryzo": """
body{text-transform:none}
.nav{position:absolute;top:0;left:0;right:0;max-width:none;z-index:2;background:transparent}
.nav *{color:%(texto)s}
.nav-cta{border:1px solid %(texto)s;background:transparent;border-radius:36px}
.hero{position:relative;max-width:none;min-height:100vh;padding:0;overflow:hidden}
.hero-foto-fundo{position:absolute;inset:0}
.hero-foto-fundo img{width:100%%;height:100%%;object-fit:cover;filter:brightness(.55)}
.hero-conteudo{position:relative;z-index:1;padding:120px 24px 40px;min-height:100vh;display:flex;flex-direction:column}
.hero-etiqueta{font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.hero h1{font-size:clamp(48px,9vw,110px);line-height:.9;font-weight:500;text-transform:uppercase;max-width:900px}
.cartao-info{margin-top:auto;max-width:420px;background:rgba(16,9,4,.72);border:1px dashed %(borda)s;border-radius:12px;padding:18px}
.cartao-info p{font-size:14px}
.cartao-info .botao-pedido{margin-top:12px;background:%(bg2)s;border-radius:36px}
.etiqueta-lateral{position:absolute;right:14px;top:50%%;transform:translateY(-50%%) rotate(90deg);transform-origin:center;font-size:11px;letter-spacing:.2em;z-index:1}
.revelacao{display:grid;gap:18px;align-items:center;padding:80px 20px;border-top:1px dashed %(borda)s;border-bottom:1px dashed %(borda)s}
@media(min-width:760px){.revelacao{grid-template-columns:1fr 1.4fr 1fr}}
.rev-texto{font-size:26px;line-height:1.2;font-weight:500;text-transform:uppercase}
.rev-foto img{width:100%%;border-radius:12px}
.secao h2{text-transform:uppercase;font-weight:500;font-size:34px}
.produto .botao-pedido,.botao-pedido{border-radius:36px}
""",
"seline": """
.hero h1{font-size:52px;font-weight:400;line-height:1.05;max-width:640px}
.destaque-texto{color:%(acento)s;background:#c1e1f7;border-radius:9999px;padding:0 12px}
.hero-botoes{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}
.hero .botao-pedido{border-radius:9999px;padding:10px 20px}
.botao-fantasma{border-radius:9999px;padding:10px 20px}
.confianca{font-size:13px;color:%(texto2)s}
.previa-flutuante{background:#fff;border:1px solid %(borda)s;border-radius:16px;box-shadow:0 12px 45px rgba(17,12,46,.12);padding:16px;margin-top:28px}
.previa-mini{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}
.previa-mini img{border-radius:8px;aspect-ratio:1;object-fit:cover;filter:grayscale(1) contrast(.94)}
.secao h2{font-weight:400;font-size:32px}
.produto{border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.05)}
""",
"wise": """
.hero{text-align:center;padding-top:64px}
.hero h1{font-family:%(display)s;font-weight:900;font-size:clamp(48px,9vw,100px);line-height:.9;letter-spacing:-.03em;color:#0e0f0c;text-transform:uppercase}
.hero-sub{margin:18px auto;color:%(texto)s;max-width:560px}
.hero-botoes{display:flex;gap:16px;justify-content:center;align-items:center;flex-wrap:wrap}
.hero .botao-pedido{border-radius:9999px;padding:12px 26px}
.cartao-pedido{max-width:1200px;margin:0 auto 20px;padding:40px 20px;background:%(bg2)s;color:#fff;border-radius:28px}
.cartao-pedido h2{color:%(acento)s;font-size:30px;margin-bottom:6px}
.cartao-pedido p{color:#e2f6d5}
.linha-pedido{display:flex;justify-content:space-between;gap:12px;background:#fff;color:#163300;border-radius:10px;padding:14px 16px;margin:10px 0}
.cartao-pedido .botao-pedido{margin-top:14px}
.secao h2{font-weight:900;letter-spacing:-.02em}
""",
"raycast": """
.nav{position:sticky;top:12px;z-index:5;background:rgba(17,18,20,.75);backdrop-filter:blur(16px);border:1px solid #363739;border-radius:12px;max-width:1100px}
.nav *{color:%(texto)s}
.nav-cta{background:#e6e6e6;color:#454647;border-radius:8px}
.hero{text-align:center;padding-top:80px}
.diamante{color:%(acento)s;line-height:0}
.diamante svg{display:block;margin:0 auto}
.hero h1{font-size:56px;font-weight:400;letter-spacing:.01em}
.paleta{max-width:520px;margin:26px auto;display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.05);border:1px solid %(borda)s;border-radius:8px;padding:10px 14px}
.paleta svg{flex:none}
.paleta input{flex:1;background:transparent;border:0;color:#fff;font:inherit;outline:none}
.recursos{display:grid;gap:14px;margin-top:44px;text-align:left}
@media(min-width:760px){.recursos{grid-template-columns:repeat(3,1fr)}}
.recurso{border:1px solid %(borda)s;border-radius:16px;padding:24px;background:%(bg2)s;box-shadow:inset 0 1px 0 rgba(255,255,255,.05),inset 0 -2px 0 rgba(0,0,0,.2)}
.recurso b{display:block;margin-bottom:6px;color:%(card_texto)s}
.recurso span{color:%(card_texto2)s;font-size:14px}
.produto .botao-pedido,.botao-pedido{background:#e6e6e6;color:#454647;border-radius:8px}
""",
"linear": """
.nav{border-bottom:1px solid %(borda)s;max-width:none}
.hero-linha{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}
.hero h1{font-size:clamp(44px,7vw,72px);font-weight:500;letter-spacing:-.02em;max-width:640px}
.moldura{margin-top:28px;border:1px solid %(borda)s;border-radius:12px;overflow:hidden;background:%(bg2)s;padding:24px}
.moldura-barra{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:%(texto2)s;margin-bottom:14px}
.moldura-barra span{color:%(acento)s}
.moldura img{border-radius:8px;width:100%%}
.meta{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:%(texto2)s;margin-top:14px}
.secao h2{font-size:32px;font-weight:500;letter-spacing:-.02em}
.botao-pedido{background:%(acento)s;color:%(acento_texto)s;border-radius:6px;padding:10px 16px}
""",
"structured": """
.nav{border-bottom:1px solid %(borda)s}
.hero{text-align:center;padding:64px 20px 0}
.hero-stats{display:flex;gap:28px;justify-content:center;flex-wrap:wrap;margin:18px 0}
.hero-stats span{font-size:14px;color:%(texto2)s}
.hero-stats b{color:%(texto)s;font-size:18px}
.hero .botao-pedido{background:#000;color:#fff;border-radius:28.8px;padding:9px 17px;font-size:12px}
.palavra-gigante{font-family:%(display)s;font-weight:500;font-size:clamp(72px,18vw,300px);line-height:.84;letter-spacing:-.03em;margin-top:30px;white-space:nowrap;overflow:hidden}
#produtos{background:#000;color:#fff}
#produtos .rotulo,#produtos .secao-sub{color:#c4c3b6}
#produtos h2{color:#fff;font-family:%(display)s;font-size:clamp(40px,8vw,94px);text-align:center}
#produtos .produto{background:transparent;border:0}
#produtos .produto h3{color:#fff;font-family:%(display)s;font-size:22px;text-align:center}
#produtos .produto p{color:#c4c3b6;text-align:center}
#produtos .produto-foto img{border-radius:50%%;aspect-ratio:1}
#produtos .produto-foto{aspect-ratio:1}
#produtos .preco{color:#fff}
#produtos .ver{color:#fff}
.secao h2{font-family:%(display)s;font-size:52px}
""",
"hyer": """
.nav{background:transparent}
.nav-cta{border-radius:1000px}
.hero{position:relative;padding-top:20px}
.palavra-gigante{font-size:clamp(64px,13vw,131px);font-weight:700;letter-spacing:-.02em;line-height:.8}
.palavra-gigante sup{font-size:.25em}
.hero h1{font-size:clamp(40px,6vw,63px);font-weight:700;line-height:1;margin:26px 0 12px}
.hero-foto-flutuante{max-width:720px;margin:26px auto}
.hero-foto-flutuante img{border-radius:8px;width:100%%}
.hero-sub{max-width:480px}
.cartao-argila{max-width:1200px;margin:0 auto 20px;padding:53px 40px;background:%(acento)s;color:#fff;border-radius:0}
.cartao-argila h2{font-size:32px;margin:8px 0}
.cartao-argila .rotulo{color:#fff}
.cartao-argila img{margin-top:18px;border-radius:0;max-width:420px}
.secao h2{font-size:32px;font-weight:700}
""",
"dimension": """
.nav{position:sticky;top:16px;z-index:5;background:rgba(22,22,22,.8);backdrop-filter:blur(4px);border:1px solid %(borda)s;border-radius:19px;max-width:1100px}
.nav *{color:%(texto)s}
.nav-cta{background:#fff;color:#161616;border-radius:9999px}
.hero{display:grid;gap:28px;align-items:center;background:linear-gradient(100deg,#f59e0b 0%%,#f97362 30%%,#6b62f2 70%%,#2563eb 100%%);border-radius:24px;color:#fff}
@media(min-width:760px){.hero{grid-template-columns:1fr 1fr}}
.hero h1{font-family:%(display)s;font-size:clamp(40px,6vw,72px);font-weight:500;letter-spacing:-.04em;line-height:1}
.hero-sub{color:#fff}
.lista-recursos{list-style:none;margin:16px 0}
.lista-recursos li{margin:8px 0;font-size:16px}
.hero .botao-pedido{background:#fff;color:#161616;border-radius:9999px}
.hero-direita img{border-radius:16px;width:100%%}
.lista-numerada{max-width:1200px;margin:0 auto;padding:40px 20px}
.item-numerado{display:flex;justify-content:space-between;padding:18px 4px;border-bottom:1px solid %(borda)s;font-size:18px}
.item-numerado .num{color:%(texto2)s}
.produto{background:rgba(212,212,212,.1);backdrop-filter:blur(4px);border-radius:24px}
""",
}

MOBILE_CSS = """
@media(max-width:759px){
.nav{padding:10px 14px;gap:8px 10px}
.nav-marca{font-size:14px}
.nav-links{flex-wrap:nowrap;overflow-x:auto;flex-basis:100%%;order:3;gap:12px;padding-bottom:2px;scrollbar-width:none}
.nav-links::-webkit-scrollbar{display:none}
.nav-links a{white-space:nowrap;font-size:13px}
.lampada{padding:6px 9px;font-size:12px}
.nav-cta{padding:7px 12px;font-size:13px}
.hero{padding:24px 16px}
.hero h1{font-size:32px}
.secao{padding:36px 16px}
.secao h2{font-size:24px}
.produto{padding:14px}
}
"""

def render_estilo(style):
    t = TOKENS[style["numero"]]
    card_texto = _cor_cartao(t["bg2"], t["texto"], "#ffffff")
    card_texto2 = _cor_cartao(t["bg2"], t["texto2"], "#ffffff")
    css = (BASE_CSS + LAYOUT_CSS[style["layout"]] + MOBILE_CSS) % {
        "fonte": style["fonte"], "bg": t["bg"], "bg2": t["bg2"], "texto": t["texto"],
        "texto2": t["texto2"], "acento": t["acento"], "acento_texto": t["acento_texto"],
        "borda": t["borda"], "raio": t["raio"], "display": t["display"],
        "card_texto": card_texto, "card_texto2": card_texto2}
    wa = wa_link(style["numero"], style["nome"])
    js = """
<script src="../assets/js/ficha.js"></script>
<script src="../assets/js/conteudo-nicho.js"></script>
<script src="../assets/js/solicitacao.js"></script>
<script>
document.addEventListener('DOMContentLoaded',function(){
  var f=(window.FICHA_1341&&window.FICHA_1341.ler())||{};
  var urlPrevia='https://especialista-em-sites.vercel.app/estilos/%s.html';
  var texto='Olá! Quero este estilo: #%s %s. Empresa: '+(f.nome||'')+'. Ramo: '+(f.ramo||'')+'. WhatsApp: '+(f.whatsapp||'')+'. Horários: '+(f.horarios||'')+'. Prévia: '+urlPrevia;
  var url='https://api.whatsapp.com/send?phone=%s&text='+encodeURIComponent(texto);
  document.querySelectorAll('[data-whats]').forEach(function(a){a.href=url;});
  /* "Quero este" salva a escolha na fábrica e abre o Zap do Rogério.
     Sem o script, o href do wa_link abre o Zap com a mensagem curta. */
  document.querySelectorAll('[data-quero]').forEach(function(b){
    b.addEventListener('click',function(ev){
      if(!window.QUERO_ESTE_1341){return;}
      ev.preventDefault();
      window.QUERO_ESTE_1341.queroEste({numero:b.dataset.numero,slug:b.dataset.slug,nome:b.dataset.nome,categoria:b.dataset.categoria,categoriaRotulo:b.dataset.categoriaRotulo,url:'https://especialista-em-sites.vercel.app/estilos/'+b.dataset.slug+'.html'});
    });
  });
});
/* Entrada dos cards (receita da vitrine): IntersectionObserver adiciona
   .visible com leve stagger (60ms por posição, em grupos de 6).
   Listener separado do WhatsApp de propósito: se a lógica do WhatsApp
   falhar, a animação continua funcionando — e vice-versa. */
document.addEventListener('DOMContentLoaded',function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('visible');});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      var el=entry.target;
      io.unobserve(el);
      var idx=Array.prototype.indexOf.call(els,el);
      setTimeout(function(){el.classList.add('visible');},(idx%%6)*60);
    });
  },{threshold:0.1});
  els.forEach(function(el){io.observe(el);});
});
/* Lâmpada claro/escuro: o mesmo botão de sol/lua da vitrine, em todo site.
   Vira o estilo para o inverso (claro vira escuro, escuro vira claro) e
   a escolha fica guardada — vale para todas as prévias. As fotos voltam
   ao normal sozinhas (o CSS desfaz a inversão só nas imagens). */
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.getElementById('lampada');
  if(!btn){return;}
  var raiz=document.documentElement;
  var sol=btn.querySelector('.lampada-sol'), lua=btn.querySelector('.lampada-lua'), rotulo=document.getElementById('lampada-rotulo');
  function luminancia(cor){var m=/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(cor||'');if(!m){return 1;}var r=+m[1]/255,g=+m[2]/255,b=+m[3]/255;return 0.2126*r+0.7152*g+0.0722*b;}
  var naturalClaro=luminancia(getComputedStyle(document.body).backgroundColor)>0.5;
  function mostrar(){
    var invertido=raiz.classList.contains('modo-invertido');
    var alvoEscuro=invertido?!naturalClaro:naturalClaro;
    if(sol){sol.style.display=alvoEscuro?'none':'';}
    if(lua){lua.style.display=alvoEscuro?'':'none';}
    if(rotulo){rotulo.textContent=alvoEscuro?'Escuro':'Claro';}
  }
  try{if(localStorage.getItem('lampada-previa')==='invertido'){raiz.classList.add('modo-invertido');}}catch(e){}
  mostrar();
  btn.addEventListener('click',function(){
    raiz.classList.toggle('modo-invertido');
    try{localStorage.setItem('lampada-previa',raiz.classList.contains('modo-invertido')?'invertido':'original');}catch(e){}
    mostrar();
  });
});
</script>""" % (style["slug"], style["numero"], style["nome"], WHATS_PHONE)
    return """<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prévia — Estilo #%(numero)s %(nome)s</title>
<meta name="description" content="Prévia do estilo %(nome)s do Módulo 1341 com os dados da sua empresa.">
<style>%(css)s</style>
</head>
<body>
%(hero)s
%(secoes)s
%(js)s
</body>
</html>
""" % {"numero": style["numero"], "nome": style["nome"],
       "css": css, "hero": hero_html(style), "secoes": secoes_comuns(style), "js": js}

def carregar_estilos():
    """Todos os estilos publicados: 10 do piloto (STYLES) + 40 do lote 1
    + 40 do lote 2 + 40 do lote 3 + 40 do lote 4 + 40 do lote 5 + 40 do lote 6 + 150 do lote 7 + 200 do lote 8
    (os 200 mais bonitos e completos entre os 927 restantes, escolhidos por varredura — decisão 05/12: parar nos 600).
    Os lotes vivem em lote1.json / lote2.json / lote3.json / lote4.json / lote5.json / lote6.json / lote7.json / lote8.json com tokens e layout
    por estilo.
    ATENÇÃO: este gerador NÃO reescreve index.html — a vitrine é
    editada à mão (cards, datalist de nichos) e precisa ser preservada."""
    estilos = list(STYLES)
    for arquivo in ("lote1.json", "lote2.json", "lote3.json", "lote4.json", "lote5.json", "lote6.json", "lote7.json", "lote8.json"):
        caminho = os.path.join(BASE, arquivo)
        with open(caminho, encoding="utf-8") as f:
            lote = json.load(f)
        for e in lote:
            fontes = e.get("fontes") or ["Inter"]
            estilos.append({
                "numero": e["numero"], "slug": e["slug"], "nome": e["nome"],
                "categoria": e["categoria"], "tema": e["tema"], "layout": e["layout"],
                "fonte": "'%s', 'Inter', system-ui, sans-serif" % fontes[0],
                "hero_titulo": e.get("hero_titulo", ""), "hero_sub": e.get("hero_sub", ""),
            })
            TOKENS[e["numero"]] = e["tokens"]
    return estilos

def main():
    os.makedirs(os.path.join(BASE, "estilos"), exist_ok=True)
    estilos = carregar_estilos()
    for style in estilos:
        caminho = os.path.join(BASE, "estilos", style["slug"] + ".html")
        with open(caminho, "w", encoding="utf-8") as f:
            f.write(render_estilo(style))
    print("OK: %d estilos (index.html NÃO tocado)" % len(estilos))

if __name__ == "__main__":
    main()
