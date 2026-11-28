# Módulo 1341 — Correção — RESUMO

Site estático completo do piloto corrigido, pronto para enviar ao GitHub
quando o acesso ao repositório liberar. Nada foi publicado no Lovable
e nada foi mexido no Lovable.

## Como ver

Na pasta do projeto, rodar `python3 -m http.server 8000` e abrir
`http://localhost:8000/` — ou abrir `index.html` direto no navegador.
Para gerar tudo de novo depois de editar os dados: `python3 gerar.py`.

## O que foi construído

- `index.html` — vitrine `/modulo-1341`: 10 cards com a captura oficial
  de cada estilo, número, nome, bolinhas de cor, categoria e tema;
  grade 4 por fileira no PC e 3 no celular; 10 pastas por categoria,
  cada uma com a quantidade (1) e o tema; filtros por categoria e por
  Claro/Escuro/Misto; busca por nome que filtra de verdade — digitar
  "Wise" mostra só o Wise (testado) — e as pastas NÃO somem: ficam
  visíveis só as pastas que têm resultado.
- `estilos/*.html` — uma página por estilo, com layout completo e
  DISTINTO, seguindo o DESIGN.md daquele estilo (não o template da
  fábrica). Todas com os dados da ficha dentro do layout, produtos
  com foto real, "Nossos produtos", "Como funciona", "Nossa história",
  "Como chegar", "Pedido para hoje" e botão "Quero este" para o
  WhatsApp da agência (5511956915920) com o nome e o número do estilo.
- `assets/js/ficha.js` — ficha única (Padaria Sol Nascente, ramo
  Padaria), preenchida uma vez só na vitrine, guardada no navegador
  (localStorage) e igual em todos os estilos. O link do WhatsApp é
  atualizado com o nome da ficha.
- `gerar.py` — gerador do site (vitrine + 10 prévias) a partir dos
  dados do Codecrate. É o arquivo que permite refazer tudo.

## De onde veio cada screenshot e cada token

Consultado em 28/11/2026 no https://codecrate.space — páginas de cada
estilo (DESIGN.md extended + tokens + componentes + Do's & Don'ts
lidos na página) e sitemap do site para achar as URLs. Screenshots
baixadas de `https://codecrate.space/styles/<id>/assets/screenshot.jpg`
(também existe `card-screenshot.jpg`, mesmo conteúdo):

| # | Estilo | Página Codecrate |
|---|--------|------------------|
| 012 | teenage engineering | https://codecrate.space/style/0012-teenage-engineering-aecf9dda/ |
| 017 | Agence Foudre | https://codecrate.space/style/0017-agence-foudre-c1534c74/ |
| 005 | ORYZO AI | https://codecrate.space/style/0005-oryzo-ai-1f204e95/ |
| 003 | Seline Analytics | https://codecrate.space/style/0003-seline-analytics-7967c6d9/ |
| 019 | Wise | https://codecrate.space/style/0019-wise-367c0c6e/ |
| 006 | Raycast | https://codecrate.space/style/0006-raycast-3b6a17f0/ |
| 022 | Linear | https://codecrate.space/style/0022-linear-90ce5883/ |
| 009 | Structured | https://codecrate.space/style/0009-structured-6c0b77d3/ |
| 020 | Hyer Aviation | https://codecrate.space/style/0020-hyer-aviation-f61cf515/ |
| 013 | Dimension | https://codecrate.space/style/0013-dimension-fbcf9cbb/ |

Os ZIPs dos kits (compact/DESIGN.md, theme.css, variables.css,
tokens.json, PROMPT.txt) NÃO foram baixados: o botão de download do
kit não expõe a URL na leitura da página. Os dados usados são os do
DESIGN.md extended e dos tokens exibidos na própria página do estilo,
que são o mesmo conteúdo do kit. Se quiser os ZIPs, baixar na página
de cada estilo e guardar em `assets/kits/<id>/`.

## Fotos geradas (produtos de padaria)

Geradas por IA, conferidas uma a uma na tela: foto limpa de catálogo,
produto centralizado, fundo branco, sem texto, sem pessoas, padrão
Ana Maria. Em `assets/img/produtos/`:

- `pao-frances.webp` — três pães franceses dourados (foto de catálogo)
- `bolo-chocolate.webp` — bolo de chocolate com cobertura brilhante e fatia
- `coxinha.webp` — três coxinhas douradas e crocantes
- `pao-doce.webp` — pão doce com açúcar cristalizado

Os 4 produtos aparecem com foto em TODAS as 10 prévias. Nenhum produto
usa bloco de cor nem ícone genérico.

## Como cada prévia é diferente da outra

- **teenage engineering (#012):** canvas cinza claro, faixa escura de
  vitrine full-bleed, grade de produtos em 3 colunas com regras
  hairline, raio zero, tipo fino.
- **Agence Foudre (#017):** giz claro, rosa batom, dois círculos rosa
  fixos, título display gigante ancorado embaixo, uma ideia por tela.
- **ORYZO AI (#005):** escuro quente, herói em tela cheia com foto do
  produto, palavra gigante em maiúsculas, divisores tracejados,
  seção de revelação em 3 colunas (texto / foto / texto).
- **Seline Analytics (#003):** papel quente, herói à esquerda com
  destaque ciano, botões em pílula, prévia flutuante com os 4 produtos.
- **Wise (#019):** branco, título gigante em caixa alta, botão lima em
  pílula, cartão escuro "Monte seu pedido" com a lista de produtos.
- **Raycast (#006):** meia-noite, barra flutuante em vidro, herói
  centralizado com losango coral, paleta de comando e cartões táteis.
- **Linear (#022):** meia-noite, herói à esquerda com link à direita,
  botão lima ácido, moldura de vitrine com barra mono.
- **Structured (#009):** papel massa, palavra gigante em serif,
  seção escura com fotos circulares dos produtos, cortes duros
  claro/escuro.
- **Hyer Aviation (#020):** branco, palavra gigante assimétrica,
  "Além / do pão.", foto flutuante e um cartão de argila em destaque.
- **Dimension (#013):** escuro, navegação flutuante fosca, herói em
  gradiente quente-para-frio, lista numerada 01 a 04.

## Língua — tudo em português

Todo o texto escrito por nós está em PT-BR. Verificado por busca
automática nas 11 páginas: as únicas ocorrências de palavras em
inglês são "Link MR Store" (marca do Rogério), "design" (palavra já
usada em PT-BR) e o selo "Screenshot · Codecrate" no card — selo
mantido com esse texto porque foi pedido assim na especificação, é a
atribuição da origem da captura. Os nomes próprios das marcas
(ORYZO AI, Wise, Raycast etc.) ficam como são.

Limite honesto: o texto em inglês que existe DENTRO da imagem da
captura oficial (ex.: o site original do Wise, do ORYZO) continua lá,
porque é a foto do site original. Por isso os produtos NÃO usam a
captura como imagem: usam as fotos de padaria geradas. O herói de
cada prévia usa foto de padaria, não a captura.

Outros limites: as fontes originais pagas não estão no kit — foram
usados substitutos livres indicados no próprio DESIGN.md (Inter,
Playfair Display, Archivo Black, DM Sans, com fallbacks do sistema).
Os vídeos e os renders 3D dos sites originais não fazem parte do kit
e não foram incluídos. As fotos dos produtos são geradas por IA, não
fotos reais da padaria do cliente — quando houver foto real, é só
trocar os arquivos em `assets/img/produtos/`.

## Validação feita

- Todas as 11 páginas passam no parser HTML sem erro e sem
  sobra de marcador de template.
- Todos os links locais (imagens, CSS, JS, páginas) resolvem.
- `ficha.js` passa na checagem de sintaxe.
- Busca simulada sobre os dados dos cartões: "Wise" mostra só #019,
  "oryzo" mostra só #005. Filtros cobrem as 10 categorias e os 3 temas.
- Fotos dos 4 produtos conferidas visualmente antes de entrar no site.

## O que ainda falta para enviar ao GitHub

1. **Acesso ao repositório.** O Lovable aponta o projeto
   Site Expert Studio para `mariocftv-art/especialistaemsites2026`,
   mas esse repositório dá 404 na API do GitHub conectado
   (mariocftv-art) — não existe, é privado sem acesso, ou foi
   apagado/renomeado. O Rogério precisa liberar o acesso a ele na
   instalação do GitHub App (Select repositories) ou dizer qual é o
   repositório certo.
2. **Enviar esta pasta** para o repositório do Especialista (de
   preferência numa branch separada, ex.: `modulo-1341-correcao`,
   sem tocar na `main` sem aprovação dele), no caminho do módulo
   dentro do projeto.
3. **Ligar a prévia:** confirmar se o Lovable está ligado ao GitHub
   para o push aparecer na prévia dele; se não estiver, publicar a
   prévia pela Vercel a partir do GitHub.
4. **Conferência final:** abrir a vitrine e 2 estilos bem diferentes
   (ORYZO AI e Wise) na prévia e confirmar com o Rogério. Nada foi
   publicado aqui.
