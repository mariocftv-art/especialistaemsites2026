ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS arte_pintura boolean NOT NULL DEFAULT false;
UPDATE public.sites SET arte_pintura = true WHERE slug = 'rafael-marques-de-nobrega';