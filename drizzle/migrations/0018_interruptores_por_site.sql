ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS mostrar_datas boolean NOT NULL DEFAULT true;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS mostrar_mapa boolean NOT NULL DEFAULT true;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS mostrar_assinatura boolean NOT NULL DEFAULT true;