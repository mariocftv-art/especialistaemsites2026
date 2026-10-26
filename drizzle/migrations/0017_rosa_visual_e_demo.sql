ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS fundo_neutro boolean NOT NULL DEFAULT false;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS logo_titulo boolean NOT NULL DEFAULT false;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS mostrar_demo boolean NOT NULL DEFAULT true;
ALTER TABLE public.sites DROP CONSTRAINT IF EXISTS sites_estilo_capa_check;
ALTER TABLE public.sites ADD CONSTRAINT sites_estilo_capa_check CHECK (estilo_capa = ANY (ARRAY['degrade','cartao','cheia','arredondado','dourada','imersiva']));
UPDATE public.sites SET fundo_neutro = true, logo_titulo = true, estilo_capa = 'imersiva', cor_principal = '#9E1B32', cor_destaque = '#F0A020', cor_fundo_escuro = '#111111' WHERE slug = 'rosa-de-saron';