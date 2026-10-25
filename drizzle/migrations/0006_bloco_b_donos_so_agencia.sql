CREATE OR REPLACE FUNCTION public.adicionar_dono(_email text, _site_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Somente a agência pode gerenciar donos.'; END IF;
  SELECT id INTO uid FROM auth.users WHERE lower(email) = lower(trim(_email));
  IF uid IS NULL THEN RETURN 'not_found'; END IF;
  IF EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = uid AND role::text = 'dono' AND site_id = _site_id) THEN RETURN 'already'; END IF;
  INSERT INTO public.user_roles (user_id, role, site_id) VALUES (uid, 'dono'::public.app_role, _site_id);
  INSERT INTO public.historico (autor, site_id, area, acao, rotulo) VALUES (auth.uid(), _site_id, 'donos', 'criado', lower(trim(_email)));
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.remover_dono(_user_id uuid, _site_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE em text;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Somente a agência pode gerenciar donos.'; END IF;
  SELECT email INTO em FROM auth.users WHERE id = _user_id;
  DELETE FROM public.user_roles WHERE user_id = _user_id AND role::text = 'dono' AND site_id = _site_id;
  INSERT INTO public.historico (autor, site_id, area, acao, rotulo) VALUES (auth.uid(), _site_id, 'donos', 'excluído', coalesce(em, _user_id::text));
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.trocar_dono(_email text, _site_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Somente a agência pode gerenciar donos.'; END IF;
  SELECT id INTO uid FROM auth.users WHERE lower(email) = lower(trim(_email));
  IF uid IS NULL THEN RETURN 'not_found'; END IF;
  DELETE FROM public.user_roles WHERE role::text = 'dono' AND site_id = _site_id AND user_id <> uid;
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = uid AND role::text = 'dono' AND site_id = _site_id) THEN
    INSERT INTO public.user_roles (user_id, role, site_id) VALUES (uid, 'dono'::public.app_role, _site_id);
  END IF;
  INSERT INTO public.historico (autor, site_id, area, acao, rotulo) VALUES (auth.uid(), _site_id, 'donos', 'transferido', lower(trim(_email)));
  RETURN 'ok';
END $$;

CREATE OR REPLACE FUNCTION public.listar_donos(_site_id uuid)
RETURNS TABLE (user_id uuid, email text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT r.user_id, u.email::text FROM public.user_roles r JOIN auth.users u ON u.id = r.user_id
  WHERE r.role::text = 'dono' AND r.site_id = _site_id AND public.has_role(auth.uid(), 'admin')
$$;

REVOKE EXECUTE ON FUNCTION public.trocar_dono(text, uuid) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.trocar_dono(text, uuid) TO authenticated;