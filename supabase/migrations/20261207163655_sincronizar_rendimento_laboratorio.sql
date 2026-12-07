do $$
begin
  if not exists (select from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'lab_master_progress') then
    alter publication supabase_realtime add table public.lab_master_progress;
  end if;
end;
$$;
