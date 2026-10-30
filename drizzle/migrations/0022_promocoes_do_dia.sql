CREATE TABLE public.promocoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid NOT NULL REFERENCES public.sites(id) ON DELETE CASCADE,
  produto_nome text NOT NULL,
  preco_promo numeric NOT NULL CHECK (preco_promo > 0),
  mensagem text NOT NULL DEFAULT 'Oferta do dia!',
  inicio date NOT NULL DEFAULT ((now() AT TIME ZONE 'America/Sao_Paulo')::date),
  fim date NOT NULL DEFAULT ((now() AT TIME ZONE 'America/Sao_Paulo')::date),
  ativa boolean NOT NULL DEFAULT true,
  criado_em timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.promocoes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.promocoes TO authenticated;
GRANT ALL ON public.promocoes TO service_role;
ALTER TABLE public.promocoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "dono tudo" ON public.promocoes FOR ALL TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));
CREATE POLICY "public read" ON public.promocoes FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.sites s WHERE s.id = promocoes.site_id AND s.status IN ('previa','fechado')));
CREATE INDEX promocoes_site_idx ON public.promocoes(site_id);