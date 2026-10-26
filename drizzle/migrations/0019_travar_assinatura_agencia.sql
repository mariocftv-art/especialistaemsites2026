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
     OR NEW.dono_telefone IS DISTINCT FROM OLD.dono_telefone
     OR NEW.mostrar_assinatura IS DISTINCT FROM OLD.mostrar_assinatura THEN
    RAISE EXCEPTION 'Somente a agência pode alterar este campo.';
  END IF;
  RETURN NEW;
END $$;