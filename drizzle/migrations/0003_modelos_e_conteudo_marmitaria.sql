ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS eh_modelo boolean NOT NULL DEFAULT false;
ALTER TABLE public.produtos ADD COLUMN IF NOT EXISTS foto_exemplo boolean NOT NULL DEFAULT false;
UPDATE public.sites SET eh_modelo = true, og_image_url = '/seed/og-marmitaria.jpg' WHERE id = '00000000-0000-0000-0000-000000000001';
DELETE FROM public.fotos WHERE site_id = '00000000-0000-0000-0000-000000000001' AND tipo = 'galeria';
INSERT INTO public.fotos (site_id, tipo, url, legenda, ordem) VALUES
('00000000-0000-0000-0000-000000000001','galeria','/seed/galeria-cozinha.webp','Montagem das marmitas na nossa cozinha',0),
('00000000-0000-0000-0000-000000000001','galeria','/seed/galeria-feijoada.webp','Feijoada completa de quarta e sábado',1),
('00000000-0000-0000-0000-000000000001','galeria','/seed/strogonoff-de-frango.webp','Strogonoff de frango com batata palha',2),
('00000000-0000-0000-0000-000000000001','galeria','/seed/galeria-entrega.webp','Pedidos prontos para a entrega',3),
('00000000-0000-0000-0000-000000000001','galeria','/seed/bife-acebolado.webp','Bife acebolado',4),
('00000000-0000-0000-0000-000000000001','galeria','/seed/virado-paulista.webp','Virado à paulista de sexta',5);
INSERT INTO public.secoes_texto (site_id, chave, valor) VALUES
('00000000-0000-0000-0000-000000000001','titulo_catalogo','Cardápio'),
('00000000-0000-0000-0000-000000000001','sub_catalogo','Cada dia tem seus pratos. Escolha, monte o pedido e mande pelo WhatsApp.'),
('00000000-0000-0000-0000-000000000001','titulo_como','Como funciona'),
('00000000-0000-0000-0000-000000000001','titulo_sobre','Comida de casa, feita todo dia'),
('00000000-0000-0000-0000-000000000001','sobre','Começamos cozinhando para os vizinhos e hoje servimos o bairro inteiro. O feijão é feito na hora, o tempero é de família e cada marmita sai quentinha da nossa cozinha para a sua mesa.'),
('00000000-0000-0000-0000-000000000001','titulo_galeria','Da nossa cozinha'),
('00000000-0000-0000-0000-000000000001','titulo_avaliacoes','Quem come, volta'),
('00000000-0000-0000-0000-000000000001','titulo_local','Como chegar'),
('00000000-0000-0000-0000-000000000001','titulo_faq','Perguntas frequentes'),
('00000000-0000-0000-0000-000000000001','titulo_final','Bateu a fome?'),
('00000000-0000-0000-0000-000000000001','texto_final','Monte seu pedido e mande pelo WhatsApp. Sai quentinho.')
ON CONFLICT DO NOTHING;