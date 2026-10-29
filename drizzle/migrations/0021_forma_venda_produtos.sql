ALTER TABLE public.produtos ADD COLUMN IF NOT EXISTS forma_venda text;
ALTER TABLE public.produtos ADD COLUMN IF NOT EXISTS peso_unidade_g integer;
ALTER TABLE public.produtos ADD CONSTRAINT produtos_forma_venda_chk CHECK (forma_venda IS NULL OR forma_venda IN ('unidade','quilo','fracionado','unidade_peso'));
ALTER TABLE public.produtos ADD CONSTRAINT produtos_peso_unidade_chk CHECK (peso_unidade_g IS NULL OR (peso_unidade_g > 0 AND peso_unidade_g <= 20000));
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS aviso_sem_foto boolean NOT NULL DEFAULT false;
COMMENT ON COLUMN public.produtos.forma_venda IS 'How the product is sold: unidade, quilo (whole kg), fracionado (grams), unidade_peso (units with approximate weight, price per kg). NULL = derived from unidade.';