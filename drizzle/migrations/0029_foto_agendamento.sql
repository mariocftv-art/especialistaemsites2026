ALTER TABLE public.pedidos ADD COLUMN IF NOT EXISTS foto_url text;
CREATE POLICY "cliente envia foto do agendamento" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (
  bucket_id = 'sites'
  AND (storage.foldername(name))[1] = 'agendamentos'
  AND EXISTS (SELECT 1 FROM public.sites s WHERE s.id::text = (storage.foldername(name))[2] AND s.status IN ('previa','fechado') AND s.tipo = 'agendamento')
);