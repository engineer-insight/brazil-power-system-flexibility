-- Run from the project administrator's SQL console.
select coalesce(sum(visitas),0)::bigint as visitas,
       coalesce(sum(novos),0)::bigint as novos_navegadores,
       coalesce(sum(visitas) filter (where dia=(now() at time zone 'America/Sao_Paulo')::date),0)::bigint as visitas_hoje,
       coalesce(sum(novos) filter (where dia=(now() at time zone 'America/Sao_Paulo')::date),0)::bigint as novos_hoje
from pato_stats.diario;
