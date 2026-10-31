ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS impressao_codigos boolean NOT NULL DEFAULT false;
UPDATE public.sites SET impressao_codigos = true WHERE slug = 'rosa-de-saron';