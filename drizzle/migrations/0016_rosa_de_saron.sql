ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS estrutura_categorias jsonb NOT NULL DEFAULT '[]'::jsonb;

INSERT INTO public.sites (id, slug, nome, nicho, slogan, descricao, tipo, status, whatsapp, endereco, link_maps, horarios, entrega, retirada, formas_pagamento, nota_google, total_avaliacoes, modelo_visual, cor_principal, cor_destaque, cor_fundo_escuro, tema_padrao, prefixo_pedido, logo_url, estilo_capa, gestao, cnpj, razao_social, telefone_fixo, impressao_termica, impressao_auto, aceitar_encomendas, estrutura_categorias)
VALUES ('5a705a70-0000-4000-8000-000000000001', 'rosa-de-saron', 'Rosa de Saron', 'Mercado, Mercearia, Padaria e Açougue', 'Pães e Doces — Mercado', '', 'pedido', 'previa', '5511969158729',
 'Rua Dulce, 435 - Vila Carrão, São Paulo - SP, CEP 03427-040',
 'https://www.google.com/maps/search/?api=1&query=Rua+Dulce%2C+435+-+Vila+Carr%C3%A3o%2C+S%C3%A3o+Paulo+-+SP%2C+03427-040',
 '{"1": ["06:00", "20:30"]}'::jsonb, true, true, '["Dinheiro na loja", "Cartão na loja", "Pix na loja"]'::jsonb, NULL, 0,
 'glow', '#9E1B32', '#F0A020', '#2A0E14', 'claro', 'RS', 'storage:5a705a70-0000-4000-8000-000000000001/logo.webp', 'degrade', 'agencia',
 '67.687.272/0001-82', 'VOVÓ SANTA MINIMERCADO E PADARIA LTDA', '(11) 2093-2111', true, false, true,
 '[{"categoria":"Hortifruti","subcategorias":["Frutas","Legumes"]},{"categoria":"Padaria","subcategorias":["Pães","Frios","Doces"]},{"categoria":"Açougue","subcategorias":["Carne bovina","Frango","Outros tipos"]},{"categoria":"Bebidas","subcategorias":[]},{"categoria":"Mercearia","subcategorias":[]},{"categoria":"Limpeza","subcategorias":[]}]'::jsonb)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.fotos (site_id, tipo, url, legenda, ordem) VALUES
 ('5a705a70-0000-4000-8000-000000000001', 'hero', 'storage:5a705a70-0000-4000-8000-000000000001/fachada.webp', 'Fachada do Rosa de Saron', 0),
 ('5a705a70-0000-4000-8000-000000000001', 'galeria', 'storage:5a705a70-0000-4000-8000-000000000001/interior.webp', 'Por dentro do mercado', 0);

INSERT INTO public.secoes_texto (site_id, chave, valor) VALUES
 ('5a705a70-0000-4000-8000-000000000001', 'titulo_catalogo', 'Nossos produtos'),
 ('5a705a70-0000-4000-8000-000000000001', 'sub_catalogo', 'Escolha por categoria, monte o pedido e envie pelo WhatsApp. Pagamento na loja.');