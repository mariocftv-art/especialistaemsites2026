create table public.site_valores (
  site_id uuid primary key,
  valor_real numeric(12,2),
  valor_promocional numeric(12,2),
  a_partir_de boolean not null default false,
  mostrar_publico boolean not null default false,
  atualizado_em timestamptz not null default now()
);
grant select, insert, update, delete on public.site_valores to authenticated;
grant all on public.site_valores to service_role;
alter table public.site_valores enable row level security;
create policy "Agencia gerencia valores" on public.site_valores for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create or replace function public.valor_site_publico(_slug text)
returns table(valor_real numeric, valor_promocional numeric, a_partir_de boolean)
language sql stable security definer set search_path = public as $$
  select v.valor_real, v.valor_promocional, v.a_partir_de from public.site_valores v
  join public.sites s on s.id = v.site_id
  where s.slug = _slug and v.mostrar_publico and v.valor_real is not null
$$;
grant execute on function public.valor_site_publico(text) to anon, authenticated;