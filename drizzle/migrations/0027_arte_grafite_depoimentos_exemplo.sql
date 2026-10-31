ALTER TABLE public.avaliacoes ADD COLUMN IF NOT EXISTS exemplo boolean NOT NULL DEFAULT false;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS arte_grafite jsonb;
