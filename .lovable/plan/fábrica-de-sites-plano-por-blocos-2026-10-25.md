# Fábrica de sites — plano por blocos

Nada é alterado até você aprovar cada bloco. "Risco" = chance de quebrar os 3 sites que já existem (Marmitaria Modelo, MF Auto Center e o site de exemplo).

## 1. Plano em blocos (na ordem)

1. **Bloco 0 — Padrão Thaty por escrito.** Leio o seu documento e comparo com o motor atual, item por item. Nada muda nos sites. Risco: nenhum.
2. **Bloco 1 — Assinatura no rodapé (E).** Duas linhas fixas no motor, que o cliente não pode editar. O @linkmrstore abre o seu Instagram. "Fale com a gente" abre o seu WhatsApp com "Vim pelo site <nome>". Nenhum número aparece na tela. Já existe: 0%. Risco: baixo.
3. **Bloco 2 — Botão "Como chegar" (F).** Fica no menu do topo, ao lado do endereço, e abre a rota do Google Maps numa aba nova. Se o endereço estiver vazio, o botão não aparece. Já existe: 40% (hoje só tem "Como chegar" lá embaixo, na seção Local). Risco: baixo.
4. **Bloco 3 — Regras do WhatsApp (C).** No computador, o WhatsApp abre no clique e depois aparece a pergunta "Sim, enviei". No celular, usa whatsapp:// e a reserva pelo wa.me é cancelada quando a página sai da tela. O carrinho só é limpo depois do "Sim, enviei". O app instalado nunca sai de si mesmo. Já existe: 50% (hoje o carrinho é limpo logo ao enviar). Risco: médio, porque mexe no pedido dos 3 sites. Testo em todos os 3.
5. **Bloco 4 — Tela de agradecimento (D).** A mensagem aparece letra por letra e uma caneta pena escreve a assinatura do nome da loja. O texto depende do ramo e pode ser trocado no painel. Respeita quem pediu menos movimento no celular. Já existe: 30% (a tela "Pedido feito"). Risco: baixo.
6. **Bloco 5 — Cupom para impressora térmica (G).** Uma página de impressão do pedido em 80 mm (com opção de 58 mm), com letra de largura fixa, sem cores, saindo pela impressão normal do navegador. Para isso, o pedido precisa ficar salvo (hoje ele só vai pelo WhatsApp). Já existe: 0%. Risco: baixo.
7. **Bloco 6 — Cores em claro e escuro (B).** Cada cor tem o nome do que a pessoa vê (Fundo, Cartões, Texto, Botão, Texto do botão, Destaque, Topo, Rodapé), uma versão para o claro e outra para o escuro. Aparece um aviso quando o contraste fica abaixo de 4.5:1. Só os sites novos ganham cores que não existiam; os 3 atuais continuam com as cores calculadas de hoje. Já existe: 40% (hoje são 3 cores, e o resto é calculado a partir delas). Risco: médio.
8. **Bloco 7 — Banco de dados com dono por site (ver item 2).** Risco: médio, porque mexe em quem pode ver o quê. Testo o seu acesso e o de um cliente de teste.
9. **Bloco 8 — Painel do cliente (A + I).** Fica em /painel no próprio endereço do site do cliente. Tem as abas: Aparência, Produtos, Categorias, Imagens, Textos da capa, WhatsApp, Horários, Assinatura, Mensagem de agradecimento, Administradores, Histórico e Minha senha. Ele reaproveita as telas do seu editor atual, mas só mostra o site daquele cliente. Já existe: 50% (o editor da agência). Risco: médio. Hoje o domínio do cliente bloqueia o painel de propósito, e isso precisa mudar.
10. **Bloco 9 — Histórico.** Cada alteração fica registrada com quem fez, quando e o quê. Já existe: 0%. Risco: baixo.
11. **Bloco 10 — App instalável (H).** Ícones de 192, 512 e maskable em arquivos separados, cada um a partir do logo. Revisão do service worker (já é feito à mão). Arquivo assetlinks para virar app Android. Já existe: 70%. Risco: baixo.
12. **Bloco 11 — "Produzir" com 50 modelos.** A ficha passa a ter CNPJ, e o botão Produzir cria o site completo. Já existe: 80% (o "Novo site" atual). Risco: baixo.

## 2. Banco de dados para o painel do cliente

- `user_roles` ganha `site_id`. Linha com papel `admin` e sem site = agência (você), que vê tudo. Linha com papel `dono` e um site = o cliente, que só vê aquele site.
- Nova função `pode_editar_site(site_id)`: diz sim para a agência ou para o dono daquele site.
- As regras de cada tabela (sites, produtos, fotos, avaliacoes, perguntas, secoes_texto, categorias e as novas pedidos e historico) passam a usar essa função para editar. O público continua só lendo sites publicados.
- A pasta de imagens ganha a mesma regra: o cliente só envia arquivos para a pasta do site dele.
- Os campos da assinatura e do modelo não podem ser mudados pelo cliente. Uma proteção no banco recusa a alteração quando quem tenta não é a agência.
- O cadastro aberto continua desligado. Você convida o cliente pelo painel, e ele recebe o link para criar a senha. A aba "Administradores" faz o mesmo convite para outras pessoas da loja.
- Tabelas novas: `pedidos` (para o cupom e a tela de agradecimento), `historico`, `categorias` (hoje a categoria é só um texto no produto).

## 3. Modelos com código próprio

- **Nenhum.** Os modelos são só dados: cores, fontes, raio dos cantos, tema e categoria. Todos passam pelo mesmo motor.
- Hoje são **51 entradas** na lista, e você fala em 50. Preciso saber qual sai, ou se a 51ª é o padrão.
- **Ponto de atenção:** o MF Auto Center tem ícones de oficina escolhidos pelo ramo, e isso está no motor, não no modelo. Está correto.
- **Ponto de atenção:** o campo `personalizacao` (CSS extra por site) vai continuar limitado a ajustes visuais. Assim, nenhum site carrega uma cópia do motor.

## 4. O que preciso de você antes de começar

1. O documento completo do padrão Thaty Confeitaria. Se der, o endereço do site também, para eu comparar.
2. O seu @ do Instagram e o número do WhatsApp da Link MR Store.
3. Textos de agradecimento por ramo, ou se eu escrevo um rascunho para você aprovar.
4. Se o cliente pode trocar o modelo (a roupa) ou só as cores.
5. Para o Android (assetlinks): o nome do pacote e a impressão digital SHA-256, se você for publicar na Play Store. Se não for, esse item sai.
6. Qual modelo sai da lista de 51.
7. Se o MF Auto Center e a Marmitaria já ganham um dono agora, e com quais e-mails.

## 5. Impressora térmica Bluetooth pelo celular (sem implementar)

- **Caminho 1, sem app:** Web Bluetooth no Chrome do Android, mandando comandos ESC/POS direto para a impressora. Limitações: não funciona no iPhone, só algumas impressoras usam Bluetooth LE, cada vez é preciso parear na mão, e acentos dependem da tabela de caracteres da impressora.
- **Caminho 2:** apps prontos como RawBT ou PrintNode. O site manda o cupom para o app. Funciona em mais impressoras, mas o cliente tem que instalar o app.
- **Caminho 3:** app Android próprio (a partir do app instalável). Imprime direto e sem perguntas, mas precisa de loja e de manutenção.
- **No iPhone:** só funciona com o app da marca da impressora ou com impressão pela rede (AirPrint ou Wi-Fi).

## Detalhes técnicos

- O motor continua em `src/components/site/*` e `src/lib/site/*`. Os modelos continuam só como dados em `modelos.ts`.
- As cores novas vão num campo JSON `cores` em `sites`, transformado em variáveis CSS. Quando o campo está vazio, vale o cálculo atual com color-mix, para não mudar os sites antigos.
- O painel do cliente é uma área `_dono` liberada no domínio do cliente, e a guarda é feita por `pode_editar_site`.
- O cupom fica numa rota de impressão com `@page { size: 80mm auto }`.
