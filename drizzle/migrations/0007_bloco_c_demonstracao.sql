CREATE TABLE public.demonstracao (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  ativa boolean NOT NULL DEFAULT true,
  titulo text NOT NULL DEFAULT 'Criamos o site do seu negócio',
  subtitulo text NOT NULL DEFAULT 'Escolha um modelo pronto, veja ele funcionando de verdade e peça o seu pelo WhatsApp.',
  assinatura text NOT NULL DEFAULT 'Site criado por Link MR Store · @linkmrstore',
  texto_valores text NOT NULL DEFAULT '',
  texto_planos text NOT NULL DEFAULT '',
  whatsapp text NOT NULL DEFAULT ''
);
GRANT SELECT ON public.demonstracao TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.demonstracao TO authenticated;
GRANT ALL ON public.demonstracao TO service_role;
ALTER TABLE public.demonstracao ENABLE ROW LEVEL SECURITY;
CREATE POLICY "publico le" ON public.demonstracao FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin tudo" ON public.demonstracao FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
INSERT INTO public.demonstracao (id, whatsapp) SELECT 1, coalesce(regexp_replace(whatsapp,'\D','','g'),'') FROM public.configuracoes WHERE id = 1;
INSERT INTO public.demonstracao (id) VALUES (1) ON CONFLICT DO NOTHING;

CREATE TABLE public.demonstracao_sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid NOT NULL UNIQUE REFERENCES public.sites(id) ON DELETE CASCADE,
  ordem int NOT NULL DEFAULT 0,
  estilo text NOT NULL DEFAULT 'outro' CHECK (estilo IN ('feminino','masculino','outro'))
);
GRANT SELECT ON public.demonstracao_sites TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.demonstracao_sites TO authenticated;
GRANT ALL ON public.demonstracao_sites TO service_role;
ALTER TABLE public.demonstracao_sites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "publico le" ON public.demonstracao_sites FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin tudo" ON public.demonstracao_sites FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.limitar_demonstracao() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF (SELECT count(*) FROM public.demonstracao_sites) >= 6 THEN RAISE EXCEPTION 'A demonstração aceita no máximo 6 sites.'; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER limitar_demonstracao BEFORE INSERT ON public.demonstracao_sites FOR EACH ROW EXECUTE FUNCTION public.limitar_demonstracao();