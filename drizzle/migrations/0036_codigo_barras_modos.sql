ALTER TABLE public.produtos ADD COLUMN IF NOT EXISTS codigo_barras text;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS codigo_barras_modo text NOT NULL DEFAULT 'pedido';
ALTER TABLE public.sites ADD CONSTRAINT sites_codigo_barras_modo_chk CHECK (codigo_barras_modo IN ('off','pedido','produto'));