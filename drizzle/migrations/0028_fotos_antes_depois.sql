ALTER TABLE public.fotos DROP CONSTRAINT IF EXISTS fotos_tipo_check;
ALTER TABLE public.fotos ADD CONSTRAINT fotos_tipo_check CHECK (tipo IN ('hero','sobre','galeria','print_maps','antes_depois'));