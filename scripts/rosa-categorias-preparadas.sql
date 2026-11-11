-- PREPARADO, NÃO EXECUTADO. Aplicar somente após autorização: banco compartilhado.
-- Mantém preço, nome, foto e pedido. Remove subcategoria incompatível com destino.
BEGIN;
UPDATE public.produtos p SET categoria = 'Mercearia', subcategoria = NULL
FROM public.sites s WHERE s.id = p.site_id AND s.slug = 'rosa-de-saron'
AND p.id IN ('3a84c65d-2302-4516-a566-4c8d2c07e3d4', '06c1f2c7-ac2e-448f-99b8-ce8c6dd1fe2d', '9a157cb5-1a3a-4994-9699-81d696e2d97c')
AND p.categoria = 'Utilidades' AND p.nome ILIKE 'ARROZ PRATO FINO%';
UPDATE public.produtos p SET categoria = 'Utilidades', subcategoria = NULL
FROM public.sites s WHERE s.id = p.site_id AND s.slug = 'rosa-de-saron'
AND p.id IN ('95e1001f-ab93-4a09-a4a7-d63d70403622', 'a34d0adf-2a1a-4f80-bab1-ee1a328f50bc')
AND p.categoria = 'Congelados e Sorvetes' AND p.nome ILIKE 'PRATO PAPEL LAMINADO%';
COMMIT;

-- Outros suspeitos, NÃO mover sem autorização:
-- AGUA SANITARIA SUPER CAN: Bebidas / Águas -> sugestão Limpeza
-- AGUA SANITARIA YPE 2L: Bebidas / Águas -> sugestão Limpeza
-- AMACIANTE COMFORT ENERG: Bebidas / Energéticos e isotônicos -> sugestão Limpeza