ALTER TABLE public.sites ADD COLUMN pwa_colunas smallint DEFAULT 3 CHECK (pwa_colunas IS NULL OR pwa_colunas IN (2,3));
UPDATE public.sites SET pwa_colunas = NULL WHERE slug IN ('rosa-de-saron','mf-auto-center') OR status = 'fechado';
COMMENT ON COLUMN public.sites.pwa_colunas IS 'Cards per row in the mobile app grid (2 or 3); NULL keeps the legacy mobile list (protected clients).';