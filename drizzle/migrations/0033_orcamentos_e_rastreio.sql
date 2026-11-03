CREATE TABLE public.orcamentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid NOT NULL REFERENCES public.sites(id) ON DELETE CASCADE,
  codigo text NOT NULL,
  criado_em timestamptz NOT NULL DEFAULT now(),
  cliente_nome text NOT NULL,
  cliente_telefone text NOT NULL DEFAULT '',
  cliente_email text NOT NULL DEFAULT '',
  servico text NOT NULL DEFAULT '',
  mensagem text NOT NULL DEFAULT '',
  itens jsonb NOT NULL DEFAULT '[]'::jsonb,
  total numeric NOT NULL DEFAULT 0,
  condicoes text NOT NULL DEFAULT '',
  garantia text NOT NULL DEFAULT '',
  validade_dias integer NOT NULL DEFAULT 7,
  assinatura text,
  assinado_nome text,
  assinado_em timestamptz,
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','aprovado','recusado','substituido')),
  versao integer NOT NULL DEFAULT 1,
  anterior_id uuid REFERENCES public.orcamentos(id) ON DELETE SET NULL
);
CREATE INDEX orcamentos_site_idx ON public.orcamentos(site_id, criado_em DESC);
GRANT SELECT, INSERT, UPDATE ON public.orcamentos TO authenticated;
GRANT INSERT ON public.orcamentos TO anon;
GRANT ALL ON public.orcamentos TO service_role;
ALTER TABLE public.orcamentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cliente envia orcamento" ON public.orcamentos FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'pendente' AND versao = 1 AND anterior_id IS NULL
    AND length(cliente_nome) BETWEEN 1 AND 120 AND length(mensagem) < 5000
    AND (assinatura IS NULL OR (length(assinatura) < 400000 AND assinado_nome IS NOT NULL AND assinado_em IS NOT NULL))
    AND EXISTS (SELECT 1 FROM public.sites s WHERE s.id = orcamentos.site_id AND s.status IN ('previa','fechado')));
CREATE POLICY "loja le orcamentos" ON public.orcamentos FOR SELECT TO authenticated USING (public.pode_editar_site(site_id));
CREATE POLICY "loja cria versao" ON public.orcamentos FOR INSERT TO authenticated WITH CHECK (public.pode_editar_site(site_id));
CREATE POLICY "loja altera orcamento" ON public.orcamentos FOR UPDATE TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));

CREATE OR REPLACE FUNCTION public.ver_orcamento(_id uuid)
RETURNS SETOF public.orcamentos LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT o.* FROM public.orcamentos o JOIN public.sites s ON s.id = o.site_id
  WHERE o.id = _id AND s.status IN ('previa','fechado');
$$;
GRANT EXECUTE ON FUNCTION public.ver_orcamento(uuid) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.assinar_orcamento(_id uuid, _nome text, _assinatura text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF length(coalesce(_nome,'')) < 3 OR length(coalesce(_assinatura,'')) < 100 OR length(_assinatura) > 400000 THEN RETURN false; END IF;
  UPDATE public.orcamentos SET assinatura = _assinatura, assinado_nome = _nome, assinado_em = now()
   WHERE id = _id AND assinatura IS NULL AND status = 'pendente';
  RETURN FOUND;
END $$;
GRANT EXECUTE ON FUNCTION public.assinar_orcamento(uuid, text, text) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.rastrear_pedido(_site_id uuid, _codigo text)
RETURNS TABLE(codigo text, tipo text, criado_em timestamptz, atendido boolean, atendido_em timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.codigo, p.tipo, p.criado_em, p.atendido, p.atendido_em FROM public.pedidos p
  JOIN public.sites s ON s.id = p.site_id
  WHERE p.site_id = _site_id AND upper(p.codigo) = upper(trim(_codigo)) AND s.status IN ('previa','fechado')
  LIMIT 1;
$$;
GRANT EXECUTE ON FUNCTION public.rastrear_pedido(uuid, text) TO anon, authenticated;

CREATE TRIGGER registrar_historico_orcamentos AFTER INSERT OR UPDATE OR DELETE ON public.orcamentos
  FOR EACH ROW EXECUTE FUNCTION public.registrar_historico();