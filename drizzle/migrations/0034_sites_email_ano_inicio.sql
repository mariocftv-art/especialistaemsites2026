ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS ano_inicio smallint CHECK (ano_inicio IS NULL OR ano_inicio BETWEEN 1900 AND 2100);
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS orcamento_validade integer NOT NULL DEFAULT 7;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS orcamento_condicoes text;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS orcamento_garantia text;