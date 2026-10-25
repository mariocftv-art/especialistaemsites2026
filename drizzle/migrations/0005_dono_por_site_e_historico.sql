ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'dono';

ALTER TABLE public.user_roles ADD COLUMN IF NOT EXISTS site_id uuid REFERENCES public.sites(id) ON DELETE CASCADE;
ALTER TABLE public.user_roles DROP CONSTRAINT IF EXISTS user_roles_user_id_role_key;
CREATE UNIQUE INDEX IF NOT EXISTS user_roles_unico ON public.user_roles (user_id, role, coalesce(site_id, '00000000-0000-0000-0000-000000000000'::uuid));

CREATE OR REPLACE FUNCTION public.pode_editar_site(_site_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles r
    WHERE r.user_id = auth.uid()
      AND ((r.role::text = 'admin' AND r.site_id IS NULL) OR (r.role::text = 'dono' AND r.site_id = _site_id))
  )
$$;

CREATE OR REPLACE FUNCTION public.meus_sites()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT site_id FROM public.user_roles WHERE user_id = auth.uid() AND role::text = 'dono' AND site_id IS NOT NULL
$$;

-- Dono: ler e alterar o próprio site (sem criar/apagar)
CREATE POLICY "dono le site" ON public.sites FOR SELECT TO authenticated USING (public.pode_editar_site(id));
CREATE POLICY "dono altera site" ON public.sites FOR UPDATE TO authenticated USING (public.pode_editar_site(id)) WITH CHECK (public.pode_editar_site(id));

-- Campos travados para quem não é agência
CREATE OR REPLACE FUNCTION public.travar_campos_site()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN RETURN NEW; END IF;
  IF NEW.slug IS DISTINCT FROM OLD.slug OR NEW.dominio_cliente IS DISTINCT FROM OLD.dominio_cliente
     OR NEW.status IS DISTINCT FROM OLD.status OR NEW.eh_modelo IS DISTINCT FROM OLD.eh_modelo
     OR NEW.tipo_card IS DISTINCT FROM OLD.tipo_card OR NEW.fixado IS DISTINCT FROM OLD.fixado
     OR NEW.url_externa IS DISTINCT FROM OLD.url_externa OR NEW.url_publicada IS DISTINCT FROM OLD.url_publicada THEN
    RAISE EXCEPTION 'Somente a agência pode alterar este campo.';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER sites_travar_campos BEFORE UPDATE ON public.sites FOR EACH ROW EXECUTE FUNCTION public.travar_campos_site();

-- Tabelas de conteúdo: dono faz tudo no próprio site
CREATE POLICY "dono tudo" ON public.produtos FOR ALL TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));
CREATE POLICY "dono tudo" ON public.fotos FOR ALL TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));
CREATE POLICY "dono tudo" ON public.avaliacoes FOR ALL TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));
CREATE POLICY "dono tudo" ON public.perguntas FOR ALL TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));
CREATE POLICY "dono tudo" ON public.secoes_texto FOR ALL TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));

-- Imagens: dono só na pasta do próprio site
CREATE POLICY "dono imagens ler" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'sites' AND (storage.foldername(name))[1] IN (SELECT s::text FROM public.meus_sites() s));
CREATE POLICY "dono imagens enviar" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'sites' AND (storage.foldername(name))[1] IN (SELECT s::text FROM public.meus_sites() s));
CREATE POLICY "dono imagens alterar" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'sites' AND (storage.foldername(name))[1] IN (SELECT s::text FROM public.meus_sites() s));
CREATE POLICY "dono imagens apagar" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'sites' AND (storage.foldername(name))[1] IN (SELECT s::text FROM public.meus_sites() s));

-- Histórico de alterações
CREATE TABLE public.historico (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  quando timestamptz NOT NULL DEFAULT now(),
  autor uuid,
  site_id uuid,
  area text NOT NULL,
  acao text NOT NULL,
  rotulo text
);
GRANT SELECT ON public.historico TO authenticated;
GRANT ALL ON public.historico TO service_role;
ALTER TABLE public.historico ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ler historico" ON public.historico FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin') OR (site_id IS NOT NULL AND public.pode_editar_site(site_id)));
CREATE INDEX historico_site_quando ON public.historico (site_id, quando DESC);

CREATE OR REPLACE FUNCTION public.registrar_historico()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r jsonb; sid uuid; acao text;
BEGIN
  r := to_jsonb(coalesce(NEW, OLD));
  IF TG_OP = 'DELETE' THEN r := to_jsonb(OLD); END IF;
  sid := CASE WHEN TG_TABLE_NAME = 'sites' THEN (r->>'id')::uuid ELSE (r->>'site_id')::uuid END;
  acao := CASE TG_OP WHEN 'INSERT' THEN 'criado' WHEN 'UPDATE' THEN 'alterado' ELSE 'excluído' END;
  INSERT INTO public.historico (autor, site_id, area, acao, rotulo)
  VALUES (auth.uid(), sid, TG_TABLE_NAME, acao, coalesce(r->>'nome', r->>'pergunta', r->>'autor', r->>'chave', r->>'legenda', r->>'tipo'));
  RETURN NULL;
END $$;

CREATE TRIGGER historico_sites AFTER INSERT OR UPDATE OR DELETE ON public.sites FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();
CREATE TRIGGER historico_produtos AFTER INSERT OR UPDATE OR DELETE ON public.produtos FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();
CREATE TRIGGER historico_fotos AFTER INSERT OR UPDATE OR DELETE ON public.fotos FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();
CREATE TRIGGER historico_avaliacoes AFTER INSERT OR UPDATE OR DELETE ON public.avaliacoes FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();
CREATE TRIGGER historico_perguntas AFTER INSERT OR UPDATE OR DELETE ON public.perguntas FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();
CREATE TRIGGER historico_secoes AFTER INSERT OR UPDATE OR DELETE ON public.secoes_texto FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();

-- Donos: adicionar, remover, listar (só agência ou dono do site)
CREATE OR REPLACE FUNCTION public.adicionar_dono(_email text, _site_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid;
BEGIN
  IF NOT public.pode_editar_site(_site_id) THEN RAISE EXCEPTION 'Sem permissão'; END IF;
  SELECT id INTO uid FROM auth.users WHERE lower(email) = lower(trim(_email));
  IF uid IS NULL THEN RETURN 'not_found'; END IF;
  IF EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = uid AND role::text = 'dono' AND site_id = _site_id) THEN RETURN 'already'; END IF;
  INSERT INTO public.user_roles (user_id, role, site_id) VALUES (uid, 'dono'::text::public.app_role, _site_id);
  INSERT INTO public.historico (autor, site_id, area, acao, rotulo) VALUES (auth.uid(), _site_id, 'administradores', 'criado', _email);
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.remover_dono(_user_id uuid, _site_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.pode_editar_site(_site_id) THEN RAISE EXCEPTION 'Sem permissão'; END IF;
  IF NOT public.has_role(auth.uid(), 'admin')
     AND (SELECT count(*) FROM public.user_roles WHERE role::text = 'dono' AND site_id = _site_id) <= 1 THEN RETURN 'last'; END IF;
  DELETE FROM public.user_roles WHERE user_id = _user_id AND role::text = 'dono' AND site_id = _site_id;
  INSERT INTO public.historico (autor, site_id, area, acao, rotulo) VALUES (auth.uid(), _site_id, 'administradores', 'excluído', _user_id::text);
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.listar_donos(_site_id uuid)
RETURNS TABLE (user_id uuid, email text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.user_id, u.email::text FROM public.user_roles r JOIN auth.users u ON u.id = r.user_id
  WHERE r.role::text = 'dono' AND r.site_id = _site_id AND public.pode_editar_site(_site_id)
$$;

REVOKE EXECUTE ON FUNCTION public.adicionar_dono(text, uuid), public.remover_dono(uuid, uuid), public.listar_donos(uuid) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.adicionar_dono(text, uuid), public.remover_dono(uuid, uuid), public.listar_donos(uuid), public.pode_editar_site(uuid), public.meus_sites() TO authenticated;