-- A entrega de atualizações respeita as políticas SELECT por conta destas tabelas.
do $$
begin
  if not exists (select from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'master_progress') then
    alter publication supabase_realtime add table public.master_progress;
  end if;
  if not exists (select from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'master_preparatorio_estado') then
    alter publication supabase_realtime add table public.master_preparatorio_estado;
  end if;
end;
$$;
