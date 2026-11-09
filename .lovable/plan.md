# Auditoria — como os sites ficam guardados (nada foi alterado)

Fontes conferidas: pasta src/routes, src/lib/site/site.functions.ts, src/lib/admin.ts, EditorSite.tsx e consulta somente-leitura no banco.

## 1. A Rosa de Saron é separada?
- Não. Ela faz parte deste projeto e não tem código próprio. Todos os sites usam o mesmo código ("motor único").
- Código compartilhado: src/routes/s.$slug.tsx, s.$slug.index.tsx, s.$slug.encomenda.tsx, s.$slug.rastrear.tsx, s.$slug.servicos.tsx, s.$slug.orcamento.*, s.$slug.termos.tsx, s.$slug.privacidade.tsx, s.$slug_.painel.tsx (painel do dono), s.$slug_.admin.tsx, além de src/components/site/* e src/lib/site/*. O ícone e o app no celular vêm de src/routes/api/public/manifest.$slug.ts, icone.$slug.ts e img.$.ts (fotos).
- Nome "Rosa" no código: aparece só em comentários (profissao.ts linha 42, Topo.tsx linha 279). Não existe nenhum arquivo só dela.
- Rota: /s/rosa-de-saron (painel do dono em /s/rosa-de-saron/painel).
- Dados: linha da tabela `sites` com id 5a705a70-0000-4000-8000-000000000001, slug rosa-de-saron, status "previa", gestao "agencia", domínio do cliente vazio. Ligados a ela por site_id: `produtos` (6.001 linhas), `pedidos` (6), `fotos` (2), e também `secoes_texto`, `perguntas`, `avaliacoes`, `promocoes`, `orcamentos`, `site_valores`, `user_roles` (dono), `historico`. As imagens ficam no armazenamento privado "sites".

## 2. Cada site foi feito separado?
- Não do jeito de "um projeto por site". O que existe é separação por dados: cada site é uma linha em `sites` e tudo o mais tem `site_id`. Cada um é editado sozinho no painel, e o dono do cliente só vê o próprio site (regra pode_editar_site + papel "dono" em user_roles).
- Não existe código separado por site, nem banco separado. Tirar um site daqui não é "copiar uma pasta".

## 3. Dá para extrair só a Rosa para a Vercel?
- Não é possível hoje sem um trabalho grande. O código é de todos os sites, e o banco é deste projeto (Lovable Cloud). Na Vercel seria preciso: copiar o projeto inteiro, criar banco próprio, recriar todas as tabelas, regras de acesso e funções, exportar só as linhas da Rosa (site_id acima), copiar as fotos do armazenamento, criar de novo as contas de login e configurar as chaves.
- O que quebraria se só copiar o código: painel do dono (login e permissões ficam neste banco), pedidos e rastreio, impressão automática (depende de aviso em tempo real do banco), fotos (servidas por /api/public/img), ícone/app no celular (manifest.$slug), login da agência e as edições feitas aqui. O WhatsApp em si funciona (é só link), mas a mensagem do pedido depende do pedido ser salvo.
- Também não consigo confirmar daqui se a Vercel roda as funções de servidor deste tipo de projeto sem ajustes.

## 4. Alternativa (recomendada): domínio próprio continuando aqui
- Já existe: campo "Domínio do cliente" no editor (EditorSite.tsx, aba Empresa), coluna `sites.dominio_cliente`, e o código já abre o site certo pelo endereço digitado (site.functions.ts, linha 59, só para sites publicados).
- Passos: publicar o site da Rosa (hoje está "previa"), ligar o domínio dela em Configurações do projeto → Domínios (precisa plano pago), e preencher "Domínio do cliente" com o mesmo endereço.
- Ainda não testei isso com um domínio de verdade; fica para conferir quando for ligado.

## 5. O banco é compartilhado?
- Sim, um banco só para todos os 10 sites. Produtos e pedidos da Rosa ficam nas mesmas tabelas que os dos outros, separados pela coluna site_id. As regras de acesso impedem que o dono de um site veja os dados de outro.
- O dono pode conferir em Cloud → Banco de dados, tabela `sites` (procure rosa-de-saron) e nas tabelas `produtos`/`pedidos`, filtrando pelo site_id.

Este documento é só a resposta. Aprovar não muda nada no app.
