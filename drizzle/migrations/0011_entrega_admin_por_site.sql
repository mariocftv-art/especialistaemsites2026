ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS gestao text NOT NULL DEFAULT 'agencia';
ALTER TABLE public.sites ADD CONSTRAINT sites_gestao_chk CHECK (gestao IN ('agencia','cliente'));
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS dono_nome text;
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS dono_telefone text;
-- Sites that already have owners keep giving them access.
UPDATE public.sites s SET gestao = 'cliente' WHERE EXISTS (SELECT 1 FROM public.user_roles r WHERE r.site_id = s.id AND r.role::text = 'dono');

CREATE OR REPLACE FUNCTION public.pode_editar_site(_site_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles r
    WHERE r.user_id = auth.uid()
      AND ((r.role::text = 'admin' AND r.site_id IS NULL)
        OR (r.role::text = 'dono' AND r.site_id = _site_id
            AND EXISTS (SELECT 1 FROM public.sites s WHERE s.id = _site_id AND s.gestao = 'cliente')))
  )
$$;

CREATE OR REPLACE FUNCTION public.travar_campos_site()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN RETURN NEW; END IF;
  IF NEW.slug IS DISTINCT FROM OLD.slug OR NEW.dominio_cliente IS DISTINCT FROM OLD.dominio_cliente
     OR NEW.status IS DISTINCT FROM OLD.status OR NEW.eh_modelo IS DISTINCT FROM OLD.eh_modelo
     OR NEW.tipo_card IS DISTINCT FROM OLD.tipo_card OR NEW.fixado IS DISTINCT FROM OLD.fixado
     OR NEW.url_externa IS DISTINCT FROM OLD.url_externa OR NEW.url_publicada IS DISTINCT FROM OLD.url_publicada
     OR NEW.gestao IS DISTINCT FROM OLD.gestao OR NEW.dono_nome IS DISTINCT FROM OLD.dono_nome
     OR NEW.dono_telefone IS DISTINCT FROM OLD.dono_telefone THEN
    RAISE EXCEPTION 'Somente a agência pode alterar este campo.';
  END IF;
  RETURN NEW;
END $$;