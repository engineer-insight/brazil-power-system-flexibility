-- Apply once as a versioned migration in the chosen Supabase project.
-- The browser may add one visit per request. No visitor-level records.
create schema pato_stats;
revoke all on schema pato_stats from public, anon, authenticated;
create table pato_stats.diario (
  dia date primary key,
  visitas bigint not null check (visitas > 0),
  novos bigint not null check (novos between 0 and visitas)
);
alter table pato_stats.diario enable row level security;
revoke all on table pato_stats.diario from public, anon, authenticated;

create function public.pato_visita(primeiro boolean)
returns boolean language plpgsql volatile security definer
set search_path = ''
as $$
begin
  if primeiro is null or
     current_setting('request.method', true) is distinct from 'POST' or
     (nullif(current_setting('request.headers', true), '')::jsonb ->> 'origin')
       is distinct from 'https://engineer-insight.github.io' then
    return false;
  end if;
  insert into pato_stats.diario as d (dia, visitas, novos)
  values ((now() at time zone 'America/Sao_Paulo')::date, 1, primeiro::int)
  on conflict (dia) do update
  set visitas = d.visitas + 1, novos = d.novos + excluded.novos;
  return true;
end;
$$;
revoke all on function public.pato_visita(boolean) from public, anon, authenticated;
grant execute on function public.pato_visita(boolean) to anon;
notify pgrst, 'reload schema';
