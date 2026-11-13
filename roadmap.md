# Especialista em Sites — Roadmap

## Auditoria Rosa — pedido 94 (sem publicar)
- [x] Aviso discreto só no celular, remover talheres da mensagem/recibo, bloquear serviços na Rosa; MR Serviços preservado.
- [x] Salvar nome/telefone localmente só na Rosa; ícones PNG; menu desktop com direção de rolagem; manter grade desktop. Compra simulada sem gravação e sem WhatsApp real conferida.
- [x] Mapa expansível implementado somente no administrador.
- [ ] Conferência visual do mapa no administrador — aguardando confirmação de senha do usuário; proteção existente preservada.
- [x] Preparar correção das duas categorias sem aplicar: scripts/rosa-categorias-preparadas.sql; outros suspeitos listados, nenhum dado alterado.
- [x] Pedido 95: horários somente na prévia (seg–sáb 06:00–20:30; domingos/feriados 06:00–14:00); 5 testes passaram e aberto/fechado conferidos no computador/celular; cadastro compartilhado intocado, nada publicado; três nomes confirmados e BUFALO-AGUA SANITARIA 2L encontrado adicionalmente, nenhum produto movido.

## Rosa — pedidos 82/83
- [x] Pedido 92: Rosa omite barras/aviso dos itens sem código; recibo 58mm conferido na prévia com dados reais sem gravar pedido; lista entregue com 308 produtos, 179 nomes e motivos; nada publicado ou alterado no cadastro.
- [x] Carrinho lateral conforme referência, só Rosa; quantidade, lixeira, fotos e total conferidos no computador/celular; envio simulado sem gravar pedido real.
- [ ] Fotos Rosa: faltam 591 (Limpeza 27, Higiene 392, Utilidades 172); pedido 96 tentou retomar em 13/11/2026, mas a primeira geração retornou 402 por falta de créditos; nenhuma foto criada ou substituída. Aguardando recarga e novo pedido do dono.
- [x] Prints e vídeos do carrinho e confirmação na prévia; WhatsApp e gravação real interceptados para não enviar pedido à loja.

- [x] Recuperação de senha e mostrar/ocultar senha — solicitação aceita e link inválido bloqueado; sem erros na tela.
- [ ] Confirmar nova senha pelo link recebido — depende de publicar a página nova e o usuário abrir o e-mail; entrega na caixa de entrada não confirmada.

- [x] Etapa 1: motor do site público (/s/:slug, /encomenda), 10 modelos, 3D, temas, personalizador, checkout WhatsApp, PWA
- [x] Site de exemplo Marmitaria Modelo + Comida de Mãe fixada (externo)
- [x] Etapa 2: login, painel (Novo site, Meus sites, Sites prontos, Configurações), editor com visualização ao vivo
- [x] Etapa 3: IA — leitura de prints, textos, melhoria de fotos, "Reescrever com IA"
- [x] /login permite criar a conta de administrador só enquanto não existe nenhum admin
- [ ] Teste do painel logado — aguardando o usuário criar a conta (rogeriocftv.mr@gmail.com)
- [x] Domínio do cliente: site na raiz e /encomenda, sem painel/login; passo a passo de DNS no editor
- [x] Cadastro público desativado; RLS e armazenamento revisados
- [x] Miniaturas: envio próprio + cartão com nome em 3D
- [x] Acessibilidade/desempenho mobile de /s/marmitaria-modelo (0 violações WCAG AA, WebP, lazy)
- [ ] Ligar um domínio real de cliente — depende do domínio e DNS do cliente

## Instruções 10
- [x] Etapa 1: molde de todos os sites (tema escuro, marca, topo, galeria, preços, destaques, agendamento, data) + logo MF
- [ ] Serviços com poucos itens em cards largos / juntar em "Todos"
- [ ] Etapa 2: campo personalizacao + "Destaque do nome" no editor + botões "Pedir alteração" (site, todos, painel)

## Fábrica (padrão Thaty)
- [x] Bloco A: dono por site, regras por site, histórico com gatilhos (testado)
- [x] Bloco B: painel do cliente em /s/:slug/painel, donos só pela agência (testado)
- [ ] Mensagem de agradecimento editável pelo dono — fica para o bloco da tela de agradecimento
- [x] Bloco C: demonstração pública /demonstracao + aba Demonstração (testado)
- [x] Bloco C3: demonstração sem saídas, botões de envio, página de vendas (testado)
- [ ] Confeitaria Modelo — próximo bloco
- [ ] Logo da águia da Link MR Store — arquivo não existe no projeto, aguarda envio
- [x] Bloco F: fotos de exemplo da Confeitaria, demonstração premium, 8 testes (passaram)
- [x] Bloco H + H2: enviar site para cliente (Configurações), testado na tela
- [x] Demonstração: Confeitaria em 1º
- [ ] Bloco G — próximo
- [ ] Blocos D–I — aguardam aprovação e respostas (formato da mensagem, contagem no celular, Play Store, e-mails dos donos)

## Bloco I (instrucoes-31)
- [x] Parte 3: seletor "Estilo da imagem da capa" com 5 estilos (computador); no celular a capa segue tela cheia
- [ ] Parte 1 e 2: modelos com identidade própria, troca sem voltar, prévia ao vivo, logo com um clique
- [x] Parte 4: barra lateral por site (19 itens), barra Administrador no /painel, opção Agência/Cliente administra (testado como agência)
- [x] Parte 4 corrigida: /admin, /s/:slug/admin, Login do site no Novo site, 2 logins por site (7 testes na tela)
- [ ] Partes 5, 6 e 7: botão Atualizar, envio WhatsApp com emojis e foto, painel no celular

## Instruções 40
- [x] Parte 1: pasta de migração por site (ZIP) no /admin — testada com site de teste e Confeitaria
- [x] Parte 2: CNPJ, razão social, telefone fixo, unidade, preço promocional, data + "Mostrar data" — testados na tela
- [x] Parte 3: busca no catálogo — testada 390/1280
- [x] Parte 4 + adendo: importação CSV/lista colada com mapa de colunas, no /admin e no editor (aba Produtos) — regras com testes automáticos; confirmar na tela depende de login
- [x] Parte 5: imprimir pedido 58/80mm não fiscal — testado
- [ ] Prompt 2: site Rosa de Saron — próximo (dados em user-uploads instrucoes-40.md; fixo (11) 2093-2111 aguarda confirmação do dono; outros dias de horário, entrega/retirada a confirmar)
- [x] Adendo subcategorias (categoria → subcategoria → produto, ordem do dono, CSV) — testado na tela
- [ ] Rosa de Saron (corrigido): Padaria (Pães, Frios, Doces), Açougue (Carne bovina, Frango, Outros tipos — dono confirma), Hortifruti (Frutas, Legumes); demais sem subcategoria
- [x] Importação inteligente (sugestão só com categorias do site, sem certeza, correção 1 a 1 e em lote) — testes automáticos; tela depende de login
- [x] Pedidos salvos por site + aba Pedidos + impressão térmica liga/desliga + automático — pedido salvo e liga/desliga testados; tela de Pedidos depende de login

## Instruções 49
- [x] Segurança: painel pede login; administrador pede a senha de novo (15 min), conferido no servidor; Sair não volta pelo navegador
- [ ] Testes 3, 4 e 6 de segurança na tela — falta entrar com uma conta de teste (dono e agência); Link MR Store é outro projeto
- [ ] Criação de site em 7 passos com prévia ao vivo, rascunho, teste/cliente — próximo

## Rosa de Saron — lista CSV
- [x] Importação: aceita a lista do mercado (BOM, ";", Observacao, dúzia/trinta/bandeja/caixa, preço por kg), prévia com descrição, resultado contado no banco, foto automática por produto
- [x] 61 produtos já gravados ganharam foto própria; Alho/Queijo/Presunto por kg; categorias do CSV
- [ ] 4 itens que faltam + descrições (Observacao) — aguardando o arquivo lista_mercado_completa.csv
- [ ] Teste do Confirmar no admin na tela — aguardando saber com qual conta da agência entrar

## prompt-9 (admin completo) — aberto
- [x] Impressão térmica igual ao WhatsApp, margem segura 80/58mm
- [ ] Produto um por um no admin (adicionar/editar/mudar valor/tirar com confirmação)
- [ ] Aba "Promoções do Dia" com período, mensagem, liga/desliga
- [ ] Carrossel de promoções no site
- [ ] QR Code de Divulgação com campo de endereço
- [ ] Jornalzinho do Site (upload PDF/imagem, seção no site)

## prompt-10 (em sequência)
- [x] Produto um por um: adicionar no topo, preço antigo → novo, confirmação ao tirar
- [x] Promoções do Dia (aba no admin) + carrossel no site
- [ ] QR Code de Divulgação
- [ ] Jornalzinho do Site
- [ ] Cores: 29 paletas, abas Sol/Lua, cor de fundo, cor dos botões e mais campos
- [ ] Botão "Editar site" / "Ver site" no /painel + "Voltar para o Especialista"
- [x] Cores: 29 paletas, abas Sol/Lua, cor de fundo, botões, texto, cabeçalho, rodapé (prompt-11 parte 2)
- [x] "Editar site" / "Ver site" no painel; agência abre /s/slug/admin com editor completo; "Voltar para o Especialista"
- [ ] prompt-11 1.1 foto grande na lista de produtos; 1.2 categorias espaçadas; 1.3 Manual do usuário; 1.4 prévia do YouTube; 1.6 explicação da impressão; 1.7 login por funcionário + histórico de entrada
- [ ] prompt-11 parte 4: 4 modelos de capa (degradê, duas fotos, foto cheia com logo, carrossel) com posição e zoom

## MR Segurança Máxima (prompt-50/51)
- [x] Bloco 1: site em prévia /s/mr-seguranca-maxima, logo nova, 44 produtos da planilha, ícones de segurança
- [ ] Bloco 1b: profissão "segurança" (textos, aba Produtos sem talher), carrossel 5 banners, serviços R$130/câmera e cabos a partir de R$350, Rastrear MRE-XXXXXX, rodapé © 2011–2026
- [ ] Bloco 2: orçamento com PDF e assinatura na tela, aba Orçamentos no admin
- [ ] Bloco 3: modelo para vender + site de teste de outra empresa
- [x] Bloco 1b/2 feitos (prompt-52): ícone de segurança, Instalações como serviços, carrossel, Rastrear MRE-, rodapé 2011–2026, orçamento PDF + assinatura, aba Orçamentos
- [ ] Fotos "Trabalhos Realizados" (aguardando o dono enviar 6 fotos)
