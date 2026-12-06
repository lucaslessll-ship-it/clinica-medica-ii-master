create table public.master_preparatorio_catalogo (
  pos smallint primary key, material jsonb not null
);
alter table public.master_preparatorio_catalogo enable row level security;
revoke all on public.master_preparatorio_catalogo from public, anon, authenticated;
grant select on public.master_preparatorio_catalogo to authenticated;
create policy leitura_privada on public.master_preparatorio_catalogo for select to authenticated using
 (exists(select 1 from public.master_private_final p where p.owner_id=(select auth.uid())));

create table public.master_preparatorio_estado (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0,
  estado jsonb not null default '{}'::jsonb
);
alter table public.master_preparatorio_estado enable row level security;
revoke all on public.master_preparatorio_estado from public, anon, authenticated;
grant select, update(estado, revision) on public.master_preparatorio_estado to authenticated;
create policy ler_estado_proprio on public.master_preparatorio_estado for select to authenticated using (owner_id=(select auth.uid()) and exists(select 1 from public.master_private_final p where p.owner_id=(select auth.uid())));
create policy salvar_estado_proprio on public.master_preparatorio_estado for update to authenticated using (owner_id=(select auth.uid()) and exists(select 1 from public.master_private_final p where p.owner_id=(select auth.uid()))) with check (owner_id=(select auth.uid()));
insert into public.master_preparatorio_estado(owner_id) select owner_id from public.master_private_final;
