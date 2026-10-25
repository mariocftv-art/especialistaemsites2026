ALTER TABLE public.demonstracao
  ADD COLUMN IF NOT EXISTS titulo_vantagens text NOT NULL DEFAULT 'Por que o seu negócio precisa de um site próprio?',
  ADD COLUMN IF NOT EXISTS titulo_como text NOT NULL DEFAULT 'Como funciona para ter o seu',
  ADD COLUMN IF NOT EXISTS titulo_inclui text NOT NULL DEFAULT 'O que vem no seu site',
  ADD COLUMN IF NOT EXISTS titulo_final text NOT NULL DEFAULT 'Pronto para ter o seu site?';