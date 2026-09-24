create type public.app_role as enum ('admin','user');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role app_role not null, unique(user_id, role));
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.user_roles where user_id=_user_id and role=_role) $$;

create or replace function public.handle_first_admin() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role='admin') then
    insert into public.user_roles(user_id, role) values (new.id,'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_first_admin after insert on auth.users for each row execute function public.handle_first_admin();

create table public.sites (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nome text not null,
  nicho text default '',
  slogan text default '',
  frase_marca text default '',
  descricao text default '',
  tipo text not null default 'pedido' check (tipo in ('pedido','agendamento')),
  status text not null default 'rascunho' check (status in ('rascunho','previa','fechado')),
  tipo_card text not null default 'interno' check (tipo_card in ('interno','externo')),
  url_externa text,
  fixado boolean not null default false,
  whatsapp text default '', instagram text default '', telegram text default '', facebook text default '',
  endereco text default '', link_maps text default '',
  horarios jsonb not null default '{}'::jsonb,
  entrega boolean not null default true, retirada boolean not null default true,
  formas_pagamento jsonb not null default '["Pix","Dinheiro","Cartão de crédito","Cartão de débito"]'::jsonb,
  nota_google numeric default 5, total_avaliacoes int default 0,
  modelo_visual text not null default 'brasa',
  fonte_titulo text, fonte_texto text,
  cor_principal text default '#C0261E', cor_destaque text default '#F0B429', cor_fundo_escuro text default '#2B1110',
  tema_padrao text not null default 'claro' check (tema_padrao in ('claro','escuro')),
  mostrar_personalizador boolean not null default false,
  bloquear_por_dia boolean not null default false,
  prefixo_pedido text default '',
  logo_url text, og_image_url text,
  videos jsonb not null default '[]'::jsonb,
  dominio_cliente text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create table public.produtos (id uuid primary key default gen_random_uuid(), site_id uuid not null references public.sites(id) on delete cascade, categoria text not null default 'Pratos', nome text not null, descricao text default '', preco numeric not null default 0, a_partir_de boolean not null default false, preco_texto text, tag text, dias int[] not null default '{}', foto_url text, ativo boolean not null default true, ordem int not null default 0);
create table public.avaliacoes (id uuid primary key default gen_random_uuid(), site_id uuid not null references public.sites(id) on delete cascade, texto text not null, autor text not null, quando text default 'há 2 semanas', estrelas int not null default 5);
create table public.fotos (id uuid primary key default gen_random_uuid(), site_id uuid not null references public.sites(id) on delete cascade, tipo text not null check (tipo in ('hero','sobre','galeria','print_maps')), url text not null, url_original text, legenda text, ordem int not null default 0);
create table public.secoes_texto (site_id uuid not null references public.sites(id) on delete cascade, chave text not null, valor text not null default '', primary key (site_id, chave));
create table public.perguntas (id uuid primary key default gen_random_uuid(), site_id uuid not null references public.sites(id) on delete cascade, pergunta text not null, resposta text not null, ordem int not null default 0);
create table public.configuracoes (id int primary key default 1 check (id=1), nome_agencia text default 'Especialista em Sites', whatsapp text default '', mensagem_envio text default 'Olá! Preparei uma prévia do site da {nome}. Dá uma olhada: {link}');
insert into public.configuracoes(id) values (1);

create or replace function public.touch_sites() returns trigger language plpgsql set search_path=public as $$ begin new.atualizado_em = now(); return new; end $$;
create trigger sites_touch before update on public.sites for each row execute function public.touch_sites();

grant select on public.sites, public.produtos, public.avaliacoes, public.fotos, public.secoes_texto, public.perguntas to anon;
grant select, insert, update, delete on public.sites, public.produtos, public.avaliacoes, public.fotos, public.secoes_texto, public.perguntas, public.configuracoes to authenticated;
grant all on public.sites, public.produtos, public.avaliacoes, public.fotos, public.secoes_texto, public.perguntas, public.configuracoes to service_role;

alter table public.sites enable row level security;
alter table public.produtos enable row level security;
alter table public.avaliacoes enable row level security;
alter table public.fotos enable row level security;
alter table public.secoes_texto enable row level security;
alter table public.perguntas enable row level security;
alter table public.configuracoes enable row level security;

create policy "public read published" on public.sites for select to anon, authenticated using (status in ('previa','fechado') and tipo_card='interno');
create policy "admin all" on public.sites for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin all" on public.configuracoes for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

do $$ declare t text; begin
  foreach t in array array['produtos','avaliacoes','fotos','secoes_texto','perguntas'] loop
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (exists (select 1 from public.sites s where s.id = site_id and s.status in (''previa'',''fechado'')))', t);
    execute format('create policy "admin all" on public.%I for all to authenticated using (public.has_role(auth.uid(),''admin'')) with check (public.has_role(auth.uid(),''admin''))', t);
  end loop;
end $$;

create policy "sites admin read" on storage.objects for select to authenticated using (bucket_id='sites' and public.has_role(auth.uid(),'admin'));
create policy "sites admin write" on storage.objects for insert to authenticated with check (bucket_id='sites' and public.has_role(auth.uid(),'admin'));
create policy "sites admin update" on storage.objects for update to authenticated using (bucket_id='sites' and public.has_role(auth.uid(),'admin'));
create policy "sites admin delete" on storage.objects for delete to authenticated using (bucket_id='sites' and public.has_role(auth.uid(),'admin'));

insert into public.sites (id, slug, nome, nicho, tipo, status, tipo_card, url_externa, fixado) values
 ('00000000-0000-0000-0000-00000000c0de','comida-de-mae','Marmitaria Comida de Mãe','Marmitaria','pedido','previa','externo','https://comidademae2026.lovable.app', true);

insert into public.sites (id, slug, nome, nicho, slogan, frase_marca, descricao, tipo, status, whatsapp, instagram, endereco, horarios, entrega, retirada, nota_google, total_avaliacoes, modelo_visual, cor_principal, cor_destaque, cor_fundo_escuro, tema_padrao, mostrar_personalizador, bloquear_por_dia, prefixo_pedido) values
 ('00000000-0000-0000-0000-000000000001','marmitaria-modelo','Marmitaria Modelo','Marmitaria',
  'Comida caseira, quentinha, do jeito que você gosta.',
  'Tempero de casa, na sua mesa todo dia.',
  'Começamos na cozinha de casa, fazendo marmita para os vizinhos. Hoje servimos o bairro inteiro com o mesmo cuidado: arroz soltinho, feijão temperado na hora e carne bem servida. Cardápio muda todo dia para você nunca enjoar.',
  'pedido','previa','5511900000000','marmitariamodelo','Rua das Flores, 123 - Centro, São Paulo - SP',
  '{"0":null,"1":["10:00","15:00"],"2":["10:00","15:00"],"3":["10:00","15:00"],"4":["10:00","15:00"],"5":["10:00","15:00"],"6":["10:00","15:00"]}'::jsonb,
  true,true,4.9,238,'brasa','#C0261E','#F0B429','#2B1110','claro',true,true,'MM');

insert into public.produtos (site_id, categoria, nome, preco, dias, ordem, tag, descricao) values
 ('00000000-0000-0000-0000-000000000001','Pratos','Filé de Frango',22,'{1,3,5}',1,'Mais pedido','Arroz, feijão, filé grelhado, salada e fritas.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Bife Acebolado',24,'{1,3,6}',2,null,'Bife macio com cebola dourada, arroz, feijão e salada.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Linguiça Toscana',22,'{1,4}',3,null,'Linguiça na brasa, arroz, feijão e vinagrete.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Calabresa Acebolada',22,'{2,5}',4,null,'Calabresa com cebola, arroz, feijão e farofa.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Omelete Premium',20,'{2,4}',5,null,'Omelete recheado, arroz, feijão e salada.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Parmegiana de Frango',26,'{2,6}',6,'Favorito','Frango empanado, molho, queijo gratinado, arroz e fritas.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Parmegiana de Carne',28,'{4}',7,null,'Carne empanada, molho, queijo gratinado, arroz e fritas.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Picadinho',24,'{3,6}',8,null,'Picadinho de carne com legumes, arroz e farofa.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Virado Paulista',26,'{5}',9,null,'Tutu, bisteca, couve, ovo, banana e torresmo.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Bife à Rolê',26,'{1,4}',10,null,'Bife recheado ao molho, arroz e purê.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Baião de Dois',24,'{2}',11,null,'Arroz, feijão verde, queijo coalho e carne seca.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Feijoada Completa',30,'{3,6}',12,'Mais pedido','Feijoada, arroz, couve, farofa, laranja e torresmo.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Carne de Panela',26,'{3}',13,null,'Carne desfiando com batata, arroz e feijão.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Panqueca de Carne',24,'{2,4}',14,null,'Panquecas ao molho com queijo, arroz e salada.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Strogonoff de Frango',24,'{3,5}',15,null,'Strogonoff cremoso, arroz e batata palha.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Tilápia Grelhada',28,'{5}',16,null,'Tilápia grelhada, arroz, purê e salada.'),
 ('00000000-0000-0000-0000-000000000001','Pratos','Costela com Mandioca',32,'{6}',17,null,'Costela desmanchando com mandioca cozida.'),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Coca-Cola Lata 350ml',6,'{}',20,null,''),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Coca-Cola 2L',12,'{}',21,null,''),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Guaraná Antarctica Lata 350ml',6,'{}',22,null,''),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Guaraná Antarctica 2L',12,'{}',23,null,''),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Fanta Laranja Lata 350ml',6,'{}',24,null,''),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Suco natural',8,'{}',25,null,'Laranja, limão ou maracujá.'),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Água mineral 500ml',4,'{}',26,null,''),
 ('00000000-0000-0000-0000-000000000001','Bebidas','Água com gás 500ml',4.5,'{}',27,null,'');

insert into public.avaliacoes (site_id, texto, autor, quando, estrelas) values
 ('00000000-0000-0000-0000-000000000001','Comida com gosto de casa de vó. A feijoada de quarta é imperdível.','Carla Mendes','há 2 semanas',5),
 ('00000000-0000-0000-0000-000000000001','Marmita bem servida e chega quentinha. Peço toda semana.','Rafael Lima','há 3 semanas',5),
 ('00000000-0000-0000-0000-000000000001','Atendimento rápido pelo WhatsApp e tempero excelente.','Juliana Costa','há 1 mês',5);

insert into public.perguntas (site_id, pergunta, resposta, ordem) values
 ('00000000-0000-0000-0000-000000000001','Até que horas posso pedir?','Recebemos pedidos das 10h às 14h30, de segunda a sábado.',1),
 ('00000000-0000-0000-0000-000000000001','Vocês entregam no meu bairro?','Entregamos no Centro e bairros vizinhos. Mande seu endereço pelo WhatsApp que confirmamos.',2),
 ('00000000-0000-0000-0000-000000000001','Quais formas de pagamento?','Pix, dinheiro e cartão de crédito ou débito na entrega.',3),
 ('00000000-0000-0000-0000-000000000001','Posso trocar um acompanhamento?','Pode sim. Escreva na observação do pedido.',4);

insert into public.secoes_texto (site_id, chave, valor) values
 ('00000000-0000-0000-0000-000000000001','diferenciais','Tempero de família|Receitas passadas de mãe para filha.
Fresquinha todo dia|Nada de comida do dia anterior.
Bem servida|Marmita que sustenta até o jantar.
Entrega ágil|Chega quentinha na sua porta.
Higiene e cuidado|Cozinha limpa e ingredientes selecionados.
Peça e retire|Passe aqui e leve sem esperar.'),
 ('00000000-0000-0000-0000-000000000001','anos','8'),
 ('00000000-0000-0000-0000-000000000001','clientes','12 mil');