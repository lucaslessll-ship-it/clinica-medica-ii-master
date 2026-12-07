begin;
-- Only educational material is published. The original catalog and private report retain their policies.
create table public.master_preparatorio_estudo(pos smallint primary key, material jsonb not null);
alter table public.master_preparatorio_estudo enable row level security;
revoke all on public.master_preparatorio_estudo from public, anon, authenticated;
grant select on public.master_preparatorio_estudo to authenticated;
create policy ler_material_de_estudo on public.master_preparatorio_estudo for select to authenticated using ((select auth.uid()) is not null);

with scrubbed as (
 select pos, regexp_replace(material::text,'https?://(app\.notion\.com|([a-z0-9-]+\.)?notion\.(so|site)|chatgpt\.com|drive\.google\.com|docs\.google\.com)/[^"]*','','gi')::jsonb m
 from public.master_preparatorio_catalogo
)
insert into public.master_preparatorio_estudo(pos,material)
select pos,case when pos=0 then jsonb_build_object(
 'HISTORY','[]'::jsonb,'HISTNOTES','[]'::jsonb,'HISTCOVER',m->'HISTCOVER','COVERAGE',m->'COVERAGE','COVERAGE_NOTE',m->'COVERAGE_NOTE',
 'HAC',jsonb_set((m->'HAC') - 'notion' - 'discussion','{aids}','[]')
) else jsonb_build_object('topic',m->'topic','questions',m->'questions','sources',m->'sources') end from scrubbed;

alter policy ler_estado_proprio on public.master_preparatorio_estado using (owner_id=(select auth.uid()));
alter policy salvar_estado_proprio on public.master_preparatorio_estado using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
grant insert(owner_id) on public.master_preparatorio_estado to authenticated;
create policy iniciar_proprio on public.master_preparatorio_estado for insert to authenticated with check(owner_id=(select auth.uid()));

create table public.master_final_aviso_v1(owner_id uuid primary key default auth.uid() references auth.users(id) on delete cascade);
alter table public.master_final_aviso_v1 enable row level security;
revoke all on public.master_final_aviso_v1 from public, anon, authenticated;
grant insert(owner_id),select(owner_id) on public.master_final_aviso_v1 to authenticated;
create policy registrar_aviso on public.master_final_aviso_v1 for insert to authenticated with check(owner_id=(select auth.uid()));
create policy consultar_aviso on public.master_final_aviso_v1 for select to authenticated using(owner_id=(select auth.uid()));
create function public.master_reivindicar_aviso_final() returns boolean language sql security invoker set search_path='' as $$
 with inscrito as (
  insert into public.master_final_aviso_v1(owner_id) values ((select auth.uid()))
  on conflict(owner_id) do nothing returning owner_id
 ) select exists(select 1 from inscrito)
$$;
revoke all on function public.master_reivindicar_aviso_final() from public,anon;
grant execute on function public.master_reivindicar_aviso_final() to authenticated;
commit;
