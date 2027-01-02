// Local only. Run with @electric-sql/pglite installed. No network or AWS credentials.
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import vm from 'node:vm';
const get=path=>readFileSync(new URL(path,import.meta.url),'utf-8');
const schema=get('amplify/migrations/20270102150000_contador.sql');
const totals=get('totais.sql');
const op='SELECT public.pato_visita($1) AS ok';
const db=new PGlite();
const one=async(sql,params=[])=>(await db.query(sql,params)).rows[0];
const reset=async()=>{await db.exec('RESET ROLE; TRUNCATE pato_stats.diario; RESET ALL;')};
test('Private daily counter on PostgreSQL', async t=>{
  try{
    await db.exec('CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN; CREATE ROLE amplify_admin NOLOGIN; GRANT CREATE ON SCHEMA public TO amplify_admin;');
    // PGlite uses template1. Only the bootstrap role creates the schema in this fixture.
    const split=schema.indexOf('revoke all on schema');
    assert.ok(split>0);
    await db.exec('BEGIN; '+schema.slice(0,split)+' ALTER SCHEMA pato_stats OWNER TO amplify_admin; SET ROLE amplify_admin; '+schema.slice(split)+' COMMIT; RESET ROLE;');
    await t.test('Only the increment is visible to anonymous clients',async()=>{
      for(const role of ['anon','authenticated']){
        await db.exec('SET ROLE '+role);
        await assert.rejects(one('SELECT * FROM pato_stats.diario'),{code:'42501'});
        await assert.rejects(db.exec('UPDATE pato_stats.diario SET visitas=5'),{code:'42501'});
        await assert.rejects(db.exec('DELETE FROM pato_stats.diario'),{code:'42501'});
        await assert.rejects(db.exec("INSERT INTO pato_stats.diario VALUES(current_date,1,1)"),{code:'42501'});
        if(role==='authenticated')await assert.rejects(one(op,[true]),{code:'42501'});
        await db.exec('RESET ROLE');
      }
      assert.equal((await one(totals)).visitas,0);
    });
    await t.test('First and repeat visits update the same day with no request metadata',async()=>{
      await reset();
      await db.exec('SET ROLE anon');
      for(const value of [true,false,true])assert.deepEqual(await one(op,[value]),{ok:true});
      assert.deepEqual(await one(op,[null]),{ok:false});
      await db.exec('SET ROLE amplify_admin');
      assert.deepEqual(await one(totals),{visitas:3,novos_navegadores:2,visitas_hoje:3,novos_hoje:2});
      assert.equal((await one('SELECT count(*) AS n FROM pato_stats.diario')).n,1);
    });
    await t.test('Rejects wrong origin and method when supplied',async()=>{
      await reset();
      await db.exec("SET ROLE anon; SET request.method='GET';");
      assert.equal((await one(op,[true])).ok,false);
      await db.exec("SET request.method='POST';");
      for(const origin of ['https://example.org','https://engineer-insight.github.io']){
        await one("SELECT set_config('request.headers',$1,false)",[JSON.stringify({origin})]);
        assert.equal((await one(op,[true])).ok,origin!=='https://example.org');
      }
      await db.exec('RESET ROLE');
      assert.equal((await one(totals)).visitas,1);
    });
    await t.test('Previous dates separate from today in Brasília',async()=>{
      await reset();
      await db.exec("INSERT INTO pato_stats.diario VALUES ((now() AT TIME ZONE 'America/Sao_Paulo')::date-1,5,2); SET ROLE anon;");
      await one(op,[false]);await db.exec("SET ROLE amplify_admin;");
      assert.deepEqual(await one(totals),{visitas:6,novos_navegadores:2,visitas_hoje:1,novos_hoje:0});
    });
    await t.test('Bilingual game scripts reach PostgreSQL through a simulated HTTP adapter',async()=>{
      await reset();
      const saved=new Map();
      let now=1800000000000;
      async function visit(lang){
        const html=get('../build-visitas/'+lang+'index.html');
        const start=html.indexOf('(function countDuckVisits()');
        const code=html.slice(start,html.indexOf('</script>',start));
        let pending,err;
        const navigator={locks:{request(name,fn){pending=fn();return pending}}};
        const document={visibilityState:'visible',addEventListener(){},removeEventListener(){}};
        const location={origin:'https://engineer-insight.github.io',pathname:'/brazil-power-system-flexibility/'+lang,search:''};
        const localStorage={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v)};
        const fetch=async(url,opts)=>{
          try{
            assert.equal(new URL(url).pathname,'/rest/rpc/pato_visita');
            const arg=JSON.parse(opts.body);
            assert.deepEqual(Object.keys(arg),['primeiro']);
            await db.exec("SET ROLE anon");
            const row=await one(op,[arg.primeiro]);
            await db.exec('RESET ROLE');
            return {ok:true,json:async()=>row.ok};
          }catch(e){err=e;throw e}
        };
        vm.runInNewContext(code,{navigator,location,document,localStorage,URLSearchParams,fetch,Date:{now:()=>now},AbortController,setTimeout,clearTimeout});
        await pending;
        if(err)throw err;
      }
      await visit('');await visit('en/');await visit('');
      now+=31*60*1000;await visit('en/');
      await db.exec('SET ROLE amplify_admin');
      assert.deepEqual(await one(totals),{visitas:2,novos_navegadores:1,visitas_hoje:2,novos_hoje:1});
    });
  }finally{await db.close()}
});
