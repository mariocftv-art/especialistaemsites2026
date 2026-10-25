CREATE OR REPLACE FUNCTION public.limitar_demonstracao() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF (SELECT count(*) FROM public.demonstracao_sites) >= 10 THEN RAISE EXCEPTION 'A demonstração aceita até 10 sites. Remova um site para adicionar outro.'; END IF;
  RETURN NEW;
END $$;