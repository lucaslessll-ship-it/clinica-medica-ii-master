\set ON_ERROR_STOP on
\timing on
begin;
insert into auth.users(id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002');
insert into master_question_bank.questions(id,hash,content)
select ('10000000-0000-4000-8000-'||lpad(i::text,12,'0'))::uuid, lpad(to_hex(i),64,'0'),
  jsonb_build_object(
    'discipline','clinica_medica','period',case when i%2=0 then 'P1' else 'P2' end,
    'theme','tema-fixture','subtheme','subtema-fixture','difficulty','N2','origin','autoral_master',
    'stem','Registro sintético de teste '||i,'reviewed_answer','B','comment','Comentário fixture',
    'options','[{"id":"A","text":"Alternativa A","comment":"Comentário A"},{"id":"B","text":"Alternativa B","comment":"Comentário B"}]'::jsonb,
    'profiles','["estilo_fmp"]'::jsonb,'lesson_ids','["aula-fixture"]'::jsonb,'bibliography','["fixture"]'::jsonb,
    'revision_history','[{"by":"test","date":"2026-11-24","action":"fixture"}]'::jsonb,
    'medical_status',case when i=5002 then 'pendente' else 'validada' end,
    'rights_status',case when i=5003 then 'restrita' else 'autorizada' end,'rights_reference','fixture')
from generate_series(1,5003) i;
insert into master_question_bank.questions(id,hash,content)
select '10000000-0000-4000-8000-000000005004',lpad('5004',64,'0'),content || '{
  "origin":"banco_cm2","source_level":"R+","source_style":"estilo USP","number":"Q1","page":2,
  "reference":"PDF de teste, p. 2, Q1","original_answer":"B",
  "source_mentions":"Tema presente em outra prova","difficulty":"N3","lesson_ids":["tema-fixture"]
}'::jsonb
from master_question_bank.questions where id='10000000-0000-4000-8000-000000000001';
insert into master_question_bank.questions(id,hash,content)
select '10000000-0000-4000-8000-000000005005',lpad('5005',64,'0'),
  (content - 'options' - 'original_answer' - 'reviewed_answer')
    || '{"model_answer":"Resposta-modelo fixture","number":"Q2"}'::jsonb
from master_question_bank.questions where id='10000000-0000-4000-8000-000000005004';
insert into master_question_bank.questions(id,hash,content)
select '10000000-0000-4000-8000-000000005006',lpad('5006',64,'0'),
  content || '{"theme":"outro-tema"}'::jsonb
from master_question_bank.questions where id='10000000-0000-4000-8000-000000000001';

set local role anon;
do $$begin
  begin perform public.master_qb_catalog(); raise exception 'anonymous access succeeded';
  exception when insufficient_privilege then null; end;
  begin perform public.master_qb_record_batch('[]'); raise exception 'anonymous batch succeeded';
  exception when insufficient_privilege then null; end;
end$$;
reset role;

set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$
declare
  result jsonb;
  question constant uuid := '10000000-0000-4000-8000-000000000001';
  unpublished constant uuid := '10000000-0000-4000-8000-000000005002';
  submission constant uuid := '20000000-0000-4000-8000-000000000001';
begin
  begin perform content from master_question_bank.questions; raise exception 'raw answers accessible';
  exception when insufficient_privilege then null; end;
  begin perform public.master_qb_record(unpublished,'B',null,submission); raise exception 'pending item accessible';
  exception when invalid_parameter_value then null; end;
  result := public.master_qb_catalog('{"lesson":"aula-fixture","period":"P2","profile":"estilo_fmp","origin":"autoral_master","difficulty":"N2","subtheme":"subtema-fixture","theme":"tema-fixture"}',12);
  if (result->>'total')::int <> 2501 or jsonb_array_length(result->'items') <> 12
      or result #>> '{items,0,options,0,comment}' is not null
      or result #>> '{items,0,reviewed_answer}' is not null then
    raise exception 'combined filters or projection failed';
  end if;
  if (public.master_qb_catalog('{"lesson":"unrelated"}',0)->>'total')::int <> 0 then
    raise exception 'lesson linkage failed';
  end if;
  result := public.master_qb_catalog(
    '{"lesson":"tema-fixture_1","legacy_topic":"tema-fixture","origin":"bancos_e_provas","difficulty":"N3","format":"objective"}',12);
  if (result->>'total')::int <> 1 or result #>> '{items,0,origin}' is distinct from 'banco_cm2'
      or result #>> '{items,0,reference}' is distinct from 'PDF de teste, p. 2, Q1'
      or result #>> '{items,0,source_level}' is distinct from 'R+' then
    raise exception 'reconstructed source, topic fallback or grouped origin filter failed';
  end if;
  result := public.master_qb_catalog('{"format":"discursive"}',12);
  if (result->>'total')::int <> 1 or (result#>'{items,0}') ? 'model_answer'
      or result#>>'{items,0,discursive}' is distinct from 'true' then
    raise exception 'discursive catalog or answer visibility failed';
  end if;
  result := public.master_qb_record('10000000-0000-4000-8000-000000005005','discursive',null,submission);
  if result->>'model_answer' is distinct from 'Resposta-modelo fixture' or result->>'correct' is not null then
    raise exception 'discursive self-correction failed';
  end if;
  result := public.master_qb_catalog(
    '{"themes":["tema-fixture","outro-tema"],"period":"P2","format":"objective","random":true}',2);
  if (result->>'total')::int <> 2503 or jsonb_array_length(result->'items') <> 2
      or result#>>'{items,0,theme}' is not distinct from result#>>'{items,1,theme}' then
    raise exception 'multi-topic count or balanced sample failed';
  end if;
  if (public.master_qb_catalog('{"themes":["outro-tema","missing"]}',0)->>'total')::int <> 1 then
    raise exception 'multi-topic OR filter failed';
  end if;
  result := public.master_qb_record(question,'A',null,submission);
  if (result->>'correct')::boolean or result->>'answer'<>'B'
      or result #>> '{options,1,comment}' <> 'Comentário B' then
    raise exception 'grading failed';
  end if;
  perform public.master_qb_record_batch(jsonb_build_array(jsonb_build_object('qid',question,'choice','A','submission',submission)));
  perform public.master_qb_record(question,favorite_value=>true);
  result := public.master_qb_catalog('{"status":"favorites","performance":"wrong"}');
  if (result->>'total')::int <> 1 or (result->>'attempts')::int <> 1 then raise exception 'retry or favorite failed'; end if;
end$$;
select (public.master_qb_catalog('{}',100)->>'total')::int as visible_questions;

select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
do $$begin
  if (public.master_qb_catalog('{"status":"favorites"}',0)->>'total')::int <> 0
    or (public.master_qb_catalog('{"performance":"wrong"}',0)->>'total')::int <> 0
    or (public.master_qb_catalog('{}',0)->>'attempts')::int <> 0 then raise exception 'progress leaked'; end if;
end$$;
reset role;
insert into master_question_bank.questions(id,hash,content)
select '10000000-0000-4000-8000-000000005007',lpad('5007',64,'0'),
  content || '{"stem":"Registro sintético revisado","reviewed_answer":"A","subtheme":"subtema-revisao","medical_status":"pendente"}'::jsonb
from master_question_bank.questions where id='10000000-0000-4000-8000-000000000001';
insert into master_question_bank.question_replacements (previous_id,replacement_id)
values ('10000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000005007');

set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$begin
  if not ((public.master_qb_catalog('{"period":"P2","theme":"tema-fixture"}',12)->'items')
    @> '[{"id":"10000000-0000-4000-8000-000000000001"}]'::jsonb) then
    raise exception 'a pending revision hid an approved question';
  end if;
end$$;
reset role;
update master_question_bank.questions
set content = content || '{"medical_status":"validada"}'::jsonb
where id = '10000000-0000-4000-8000-000000005007';

set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$
declare
  previous_id constant uuid := '10000000-0000-4000-8000-000000000001';
  current_id constant uuid := '10000000-0000-4000-8000-000000005007';
  previous_key constant uuid := '20000000-0000-4000-8000-000000000001';
  catalog jsonb;
  old_attempt jsonb;
  new_attempt jsonb;
begin
  begin perform r.previous_id from master_question_bank.question_replacements r;
    raise exception 'raw revision table accessible';
  exception when insufficient_privilege then null; end;
  catalog := public.master_qb_catalog('{"lesson":"aula-fixture","period":"P2","theme":"tema-fixture"}',12);
  if (catalog->>'total')::int <> 2501
    or catalog->'items' @> jsonb_build_array(jsonb_build_object('id',previous_id)) then
    raise exception 'retired revision included in a new catalog';
  end if;
  catalog := public.master_qb_catalog('{"subtheme":"subtema-revisao"}',12);
  if (catalog->>'total')::int <> 1 or catalog#>>'{items,0,id}' is distinct from current_id::text
    or (catalog#>'{items,0}') ? 'reviewed_answer' then
    raise exception 'replacement missing or answer leaked';
  end if;
  old_attempt := public.master_qb_record(previous_id,'A',null,previous_key);
  if old_attempt->>'answer' is distinct from 'B' or old_attempt->>'correct' is distinct from 'false' then
    raise exception 'saved attempt no longer grades against the old version';
  end if;
  old_attempt := public.master_qb_record(previous_id,'B',null,'20000000-0000-4000-8000-000000000002');
  new_attempt := public.master_qb_record(current_id,'A',null,'20000000-0000-4000-8000-000000000003');
  if old_attempt->>'correct' is distinct from 'true'
    or new_attempt->>'correct' is distinct from 'true'
    or (public.master_qb_catalog('{"subtheme":"subtema-revisao"}',0)->>'attempts')::int <> 1 then
    raise exception 'draft from the old version or new revision cannot be graded';
  end if;
end$$;
reset role;
do $$begin
  if (select attempts from master_question_bank.progress where question_id='10000000-0000-4000-8000-000000000001') is distinct from 2
    or (select favorite from master_question_bank.progress where question_id='10000000-0000-4000-8000-000000000001') is distinct from true then
    raise exception 'previous activity was overwritten by the revised version';
  end if;
end$$;

rollback;
