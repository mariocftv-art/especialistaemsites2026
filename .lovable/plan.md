# Bloco 0: Padrão Thaty comparado com o motor atual

Nenhum arquivo dos sites foi alterado. Os 3 sites atuais são: Marmitaria Modelo, MF Auto Center e o site de exemplo.

## 1. O que já existe, o que está diferente e o que falta

**Já existe (igual ou melhor):**
- Mesma ordem de página: topo, capa, faixa de destaques, catálogo, sobre, galeria, avaliações, contato/local e rodapé.
- Catálogo por categorias, com produtos ligados e desligados e dias disponíveis.
- Carrinho guardado no aparelho.
- Formulário com nome, WhatsApp com máscara, entrega ou retirada, endereço, data, pagamento, troco e observação.
- Relógio no fuso de São Paulo e selo Aberto/Fechado. Na Thaty o selo está desligado.
- Tema claro e escuro.
- App instalável, com service worker feito à mão e aviso "Atualizar".
- Fotos em pasta privada, servidas pelo nosso próprio caminho. Não usa links assinados de 10 anos.
- Primeira conta vira administradora.

**Existe, mas está diferente:**
- **Cores:** aqui são 3 (principal, destaque, fundo escuro) e o resto é calculado a partir delas. A Thaty tem 35 cores com nome, em claro e escuro, com aviso de contraste.
- **Mensagem do WhatsApp:** o formato aqui é outro. A Thaty usa molduras ╭├╰, emoji por categoria e "PEDIDO ENVIADO PELO SITE".
- **Número do pedido:** aqui é gerado no aparelho. Na Thaty vem de um contador no banco, no formato PREFIXO-MM/DD-HHMM-XXX.
- **Abertura do WhatsApp e limpeza do carrinho:** aqui o carrinho é limpo logo ao enviar. A Thaty só limpa com prova de envio: "Sim, enviei" no computador e a página saindo da tela no celular.
- **Confirmação:** aqui aparece o cartão "Pedido feito". A Thaty tem a tela animada, com texto digitado e pena.
- **Painel:** aqui só existe o da agência. A Thaty tem 20 abas para a dona.
- **Ícones do app:** aqui é um SVG gerado a partir do logo. A Thaty usa PNG 192, 512 e maskable separados, mais as telas de abertura do iPhone.
- **Rodapé:** aqui não tem a assinatura da Link MR Store.

**Falta criar:**
- Histórico "Meus pedidos anteriores" no aparelho, com os 10 últimos pedidos.
- Tela de agradecimento animada.
- Painel do cliente.
- Histórico de alterações, com gatilhos ligados de verdade.
- Administradores por site, com convite e remoção.
- Aba "Minha senha".
- Diferenciais e posts do Instagram como listas editáveis.
- Antecedência mínima do pedido.
- Assinatura do rodapé.
- Botão "Como chegar" no topo.
- Cupom para impressora térmica.
- Atalhos do app.
- Arquivo assetlinks.

**Recursos de confeitaria, que viram opcionais ligados na ficha:**
- Coleções sazonais, como Páscoa e Natal. Viram "coleções" genéricas com nome livre.
- Recheios e sabores, com acréscimo de preço.
- Meio a meio.
- Escolha de chocolate. Vira "opção de escolha" genérica.
- Venda por peso.
- Pacotes.
- Emojis por categoria.
- Data da encomenda com antecedência mínima.

## 2. O que eu faria diferente da Thaty

1. **Nenhum texto com a marca escrito no código.** Na Thaty, o Sobre, "Olá, Thaty!", "THATY CONFEITARIA" e "TC-" estão fixos no código. Aqui tudo vem da ficha, com textos prontos por ramo. Sem isso, a fábrica não funciona.
2. **Número da assinatura fora do site.** "Fale com a gente" passa por um endereço nosso (/api/public/fale?s=slug), que manda para o seu WhatsApp. Assim o seu número não vai junto com os dados que o navegador baixa. A mensagem inclui o nome da loja e o código do site, por exemplo [#mf-auto-center].
3. **Histórico com gatilho ligado** em cada tabela, testado: crio um produto e confiro se a linha aparece no histórico.
4. **Manifest único e gerado por site**, apontando só para arquivos que existem de verdade. Sem manifest.json duplicado.
5. **Coleções genéricas** com nome livre, no lugar de "Páscoa" e "Natal" fixos.
6. **Celular sem contagem obrigatória de 5 s.** O WhatsApp abre direto pelo toque em "Enviar". A contagem fica como opção no painel, para não perder pedido em navegador que bloqueia.
7. **Cores com valor reserva calculado.** Sites que não definirem as 35 cores continuam como estão hoje. Isso protege os 3 sites atuais.

## 3. Banco de dados para o painel do cliente

- `user_roles` ganha `site_id`. Papel `admin` sem site = agência, que vê tudo. Papel novo `dono` com site = cliente, que vê só aquele site.
- Função `pode_editar_site(site_id)`: diz sim para a agência ou para o dono daquele site. Todas as regras de escrita passam a usá-la: sites, produtos, fotos, avaliacoes, perguntas, secoes_texto e as tabelas novas.
- Proteção no banco: o dono não consegue mudar slug, domínio, status nem os campos da assinatura. O modelo e as cores ele pode mudar, como você decidiu.
- Pasta de imagens: o dono só envia arquivos para a pasta do site dele.
- Tabelas novas:
  - `pedidos`, com contador por site, para o cupom e o número oficial do pedido.
  - `historico`, alimentado por gatilho.
  - `diferenciais`.
  - `instagram_posts`.
  - `colecoes`.
  - `opcoes_produto`, para sabores, recheios e escolhas.
- Funções: `convidar_dono(email, site)`, `remover_dono`, `listar_donos(site)`, `proximo_pedido(site)`.
- O cadastro aberto continua desligado. O cliente entra por convite, com link para criar a senha.

## 4. Modelos com código próprio

Nenhum. Os 51 modelos são só dados: cores, fontes, raio dos cantos, tema e categoria. Todos passam pelo mesmo motor.

## 5. Plano em blocos (os que mexem em site no ar ficam no fim)

1. **Bloco A: banco do dono por site e histórico com gatilhos.** Nada muda na tela. Risco: baixo, desde que eu teste o seu acesso de agência depois.
2. **Bloco B: painel do cliente.** Abas: Aparência, Produtos, Categorias, Imagens, Textos da capa, WhatsApp, Horários, Mensagem de agradecimento, Administradores, Histórico e Minha senha. Funciona em /painel, no endereço do próprio site. Risco: baixo para os sites; médio para o seu painel.
3. **Bloco C: 35 cores em claro e escuro, com aviso de contraste.** Quando a cor não está definida, vale o cálculo atual. Risco: baixo.
4. **Bloco D: recursos opcionais**, ligados na ficha: coleções, opções e recheios, meio a meio, peso, pacotes, emojis e antecedência. Todos começam desligados. Risco: baixo.
5. **Bloco E: cupom térmico** de 80 mm, com opção de 58 mm, a partir dos pedidos salvos. Risco: baixo.
6. **Bloco F: app**, com ícones PNG separados, telas de abertura do iPhone, atalhos e assetlinks. Risco: baixo. Quem já instalou o app pode precisar reinstalar.
7. **Bloco G, já mexe nos sites no ar:** assinatura do rodapé com código de rastreio, e "Como chegar" no topo. Risco: baixo.
8. **Bloco H, já mexe nos sites no ar:** pedido no padrão Thaty, com molduras, número pelo banco, "Sim, enviei", celular com reserva pelo wa.me, carrinho limpo só com prova e "Meus pedidos anteriores". Risco: médio, porque é o coração do pedido. Testo nos 3 sites, no computador e no celular.
9. **Bloco I, já mexe nos sites no ar:** tela de agradecimento com digitação e pena. Respeita "reduzir movimento". Risco: baixo.

## 6. O que preciso de você

1. Se a nova mensagem do pedido no formato Thaty (molduras e emojis) vale para todos os sites, inclusive para a Marmitaria e o MF Auto Center.
2. Se a contagem no celular fica desligada por padrão, como sugeri, ou ligada com 5 s, como na Thaty.
3. O nome do pacote Android e a impressão SHA-256, se você for colocar na Play Store. Se não for, o assetlinks sai.
4. Os e-mails dos donos da Marmitaria e do MF Auto Center, se já quiser convidá-los.

## Impressora térmica Bluetooth pelo celular (sem implementar)

- **Chrome no Android, sem app:** usa Web Bluetooth com comandos ESC/POS. Não funciona no iPhone. Só atende impressoras Bluetooth LE. É preciso parear toda vez, e os acentos dependem da tabela de caracteres da impressora.
- **App ponte (RawBT):** funciona em mais impressoras, mas o cliente precisa instalar o app.
- **No iPhone:** só funciona pelo app do fabricante da impressora ou por impressão na rede.
