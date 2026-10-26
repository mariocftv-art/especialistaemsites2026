ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS impressao_termica boolean NOT NULL DEFAULT true, ADD COLUMN IF NOT EXISTS impressao_auto boolean NOT NULL DEFAULT false;

CREATE TABLE public.pedidos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid NOT NULL REFERENCES public.sites(id) ON DELETE CASCADE,
  codigo text NOT NULL,
  criado_em timestamptz NOT NULL DEFAULT now(),
  tipo text NOT NULL DEFAULT 'pedido',
  cliente_nome text NOT NULL,
  cliente_telefone text NOT NULL DEFAULT '',
  itens jsonb NOT NULL DEFAULT '[]'::jsonb,
  total text NOT NULL DEFAULT '',
  extra jsonb NOT NULL DEFAULT '[]'::jsonb,
  mensagem text NOT NULL DEFAULT '',
  atendido boolean NOT NULL DEFAULT false,
  atendido_em timestamptz
);
CREATE INDEX pedidos_site_criado ON public.pedidos(site_id, criado_em DESC);
GRANT INSERT ON public.pedidos TO anon;
GRANT SELECT, INSERT, UPDATE ON public.pedidos TO authenticated;
GRANT ALL ON public.pedidos TO service_role;
ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cliente envia pedido" ON public.pedidos FOR INSERT TO anon, authenticated
  WITH CHECK (atendido = false AND length(cliente_nome) BETWEEN 1 AND 120 AND length(mensagem) < 20000
    AND EXISTS (SELECT 1 FROM public.sites s WHERE s.id = site_id AND s.status IN ('previa','fechado')));
CREATE POLICY "loja le pedidos" ON public.pedidos FOR SELECT TO authenticated USING (public.pode_editar_site(site_id));
CREATE POLICY "loja marca atendido" ON public.pedidos FOR UPDATE TO authenticated USING (public.pode_editar_site(site_id)) WITH CHECK (public.pode_editar_site(site_id));
ALTER PUBLICATION supabase_realtime ADD TABLE public.pedidos;