ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS logo_sobre boolean NOT NULL DEFAULT false;
UPDATE public.sites
   SET logo_url = 'storage:9ce0ae6b-bf7e-49ba-862b-8215162ab467/logo-oficial-2026-11.webp',
       logo_titulo = true,
       logo_sobre = true
 WHERE id = '9ce0ae6b-bf7e-49ba-862b-8215162ab467';