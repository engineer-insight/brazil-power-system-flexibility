'use strict';
// Run offline from a trusted release with node --test verify.cjs
function verify() {
  const test = require('node:test');
  const assert = require('node:assert/strict');
  const fs = require('node:fs');
  const path = require('node:path');
  const vm = require('node:vm');
  const {createHash} = require('node:crypto');
  const read = file => fs.readFileSync(path.join(__dirname, file));
  const digest = (bytes, encoding = 'hex') => createHash('sha256').update(bytes).digest(encoding);
  const files = JSON.parse(read('version.json')).files;
  const dataset = JSON.parse(read('data/sin-v1.json'));
  const {cases, game, sources} = dataset;
  const seeds = [20261229, 20261230, 20261231, 20270101, 20270102];
  const dates = ['2026-08-30', '2025-09-19', '2026-07-05', '2026-05-01', '2026-06-24'];
  const spans = [720, 720, 60, 720, 100];
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' vs ' + b);
  function checked(file) {
    const bytes = read(file);
    assert.equal(digest(bytes), files[file].sha256, 'SHA-256 mismatch for ' + file);
    return bytes.toString('utf8');
  }
  function loadEngine(file) {
    const html = checked(file);
    const script = html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\r\n?/g, '\n');
    assert.ok(html.includes("script-src 'sha256-" + digest(script, 'base64') + "'"), 'CSP hash mismatch');
    // The first module contains the deterministic engine. Skip graphics, audio and UI.
    const end = script.indexOf('\n;\n');
    assert.ok(end > 0 && script.slice(0, end).includes('root.DuckArcade = engine;'));
    const context = {};
    vm.runInNewContext(script.slice(0, end), context, {timeout: 3000});
    return context.DuckArcade;
  }

  // Run the exact embedded code with simulated storage, time and network.
  function visitHarness(){
    const store=new Map(), requests=[], env={time:1800000000000, ok:true};
    const storage={
      getItem:k=>store.get(k)??null,
      setItem:(k,v)=>store.set(k,v)
    };
    let queue=Promise.resolve();
    const locks={request:(k,fn)=>{const done=queue.then(fn);queue=done.catch(()=>{});return done}};
    function open(en=false,options={}){
      const html=checked(en?'en/index.html':'index.html');
      const start=html.indexOf('(function countDuckVisits()');
      assert.ok(start>0);
      const src=html.slice(start,html.indexOf('</script>',start));
      const d={visibilityState:'visible',addEventListener:(k,v)=>d[k]=v,removeEventListener:k=>delete d[k]};
      const location={origin:'https://engineer-insight.github.io',pathname:'/brazil-power-system-flexibility/'+(en?'en/':''),search:''};
      const navigator={locks};
      Object.assign(d,options.document);Object.assign(location,options.location);Object.assign(navigator,options.navigator);
      const simulate=async(url,opts)=>{
        requests.push({url,opts});
        if(env.offline)throw Error('offline');
        return {ok:env.ok,status:env.ok?200:503,json:async()=>env.body??(opts.method==='POST'?true:{value:requests.length})};
      };
      vm.runInNewContext(src,{navigator,document:d,location,localStorage:options.storage||storage,
        Date:{now:()=>env.time},fetch:simulate,URLSearchParams,AbortController,setTimeout,clearTimeout},{timeout:1500});
      return d;
    }
    return {open,env,requests,store,flush:()=>new Promise(resolve=>setImmediate(resolve))};
  }
  test('PT + EN • shared visits, reloads, concurrent tabs and returns',async()=>{
    const {open,env,requests,store,flush}=visitHarness();
    open();open(true);await flush();
    assert.equal(requests.length,1);
    assert.deepEqual([...store.keys()],['pato.visit.v1']);
    env.time+=29*60000;
    open(true);await flush();
    assert.equal(requests.length,1);
    env.time+=29*60000;
    open();await flush();
    assert.equal(requests.length,1);
    env.time+=30*60000;
    open(true);await flush();
    assert.equal(requests.length,2);
    for(const {opts} of requests){
      assert.equal(opts.credentials,'omit');
      assert.equal(opts.referrerPolicy,'no-referrer');
      assert.equal(opts.cache,'no-store');
    }
    assert.deepEqual(requests.map(x=>JSON.parse(x.opts.body)),[{primeiro:true},{primeiro:false}]);
    assert.equal(requests[0].url,requests[1].url);
    for(const {url,opts} of requests){
      assert.match(url,/^https:\/\/[a-z0-9.-]+\/rest\/rpc\/pato_visita$/);
      assert.equal(opts.method,'POST');
      assert.deepEqual(Object.keys(opts.headers).sort(),['Content-Type','apikey']);
      assert.ok(opts.headers.apikey);
      assert.equal(opts.redirect,'error');
      for(const page of ['index.html','en/index.html']){
        const csp=checked(page).match(/connect-src ([^;]+)/)[1];
        assert.deepEqual(csp.split(' '),['https://api.github.com/repos/engineer-insight/brazil-power-system-flexibility/issues/5/comments',url]);
      }
    }
  });
  test('PT + EN • offline, blocked storage, server error and recovery',async()=>{
    const {open,env,requests,store,flush}=visitHarness();
    open(true,{storage:{getItem(){throw Error('blocked')}}});
    open(false,{storage:{getItem(){return null},setItem(){throw Error('quota')}}});
    await flush();assert.equal(requests.length,0);
    env.offline=true;open(true);await flush();
    env.offline=false;env.ok=false;open();await flush();
    assert.equal(requests.length,2);assert.equal(store.get('pato.visit.v1'),'0');
    env.ok=true;open(true,{navigator:{locks:null}});await flush();
    assert.equal(requests.length,3);assert.equal(store.get('pato.visit.v1'),String(env.time));
    open();await flush();assert.equal(requests.length,3);
  });
  test('PT + EN • visible production pages only, privacy signals and exclusions',async()=>{
    const {open,requests,flush}=visitHarness();
    for(const en of [false,true]){
      for(const location of [{search:'?contar=0'},{origin:'http://localhost:4173'},{origin:'null'},{pathname:'/other/'}])open(en,{location});
      for(const navigator of [{doNotTrack:'1'},{globalPrivacyControl:true},{webdriver:true}])open(en,{navigator});
    }
    const page=open(true,{document:{visibilityState:'hidden'}});
    await flush();assert.equal(requests.length,0);
    page.visibilityState='visible';page.visibilitychange();await flush();
    assert.equal(requests.length,1);assert.equal(page.visibilitychange,undefined);
  });
  test('AWS • a false response never marks a first visit as recorded', async()=>{
    const {open,env,requests,store,flush}=visitHarness();
    env.body=false;
    open();await flush();
    assert.equal(store.get('pato.visit.v1'),'0');
    assert.equal(requests.length,1);
    env.body=true;
    open(true);await flush();
    assert.deepEqual(requests.map(r=>JSON.parse(r.opts.body)),[{primeiro:true},{primeiro:true}]);
    assert.equal(store.get('pato.visit.v1'),String(env.time));
  });

  test('SIN v1 • 12 series, units, date ranges, source coverage and missing timestamps', () => {
    for (const file of ['data/sin-v1.json', 'verify.cjs']) if (files[file]) checked(file);
    assert.equal(dataset.schema, 'sin-v1');
    assert.equal(dataset.timeZone, 'America/Sao_Paulo');
    assert.equal(game.rotationAnchor, '2026-12-29');
    assert.equal(game.seconds, 25);
    assert.equal(game.internalMWPerGW, 0.5);
    assert.equal(game.displayUnit, 'GW');
    assert.equal(game.maxScore, 705);
    assert.deepEqual(game.rotation, ['week', 'water', 'norway', 'holiday', 'scotland']);
    assert.deepEqual(cases.map(c => c.id), game.rotation);
    assert.deepEqual(cases.map(c => c.series.length), [3, 2, 2, 3, 2]);
    assert.equal(sources.length, 3);
    assert.equal(new Set(sources.map(s => s.sha256)).size, 3);
    for (const [index, c] of cases.entries()) {
      const matches = sources.filter(s => s.cases.includes(c.id));
      assert.equal(matches.length, 1);
      const source = matches[0];
      assert.equal(source.publisher, 'ONS');
      assert.equal(source.nominalStepMinutes, spans[index] === 720 ? 60 : 5);
      assert.match(source.sha256, /^[0-9a-f]{64}$/);
      assert.equal(c.series.at(-1).date, dates[index]);
      for (const s of c.series) {
        assert.deepEqual(Object.keys(s).sort(), ['H', 'L', 'M', 'S', 'W', 'date']);
        assert.equal(s.date.slice(0, 4), String(source.year));
        assert.deepEqual(s.M, c.series[0].M);
        assert.equal(s.M.at(-1) - s.M[0], spans[index]);
        assert.ok(s.M.every(m => Number.isInteger(m) && m >= 0 && m < 1440));
        const missing = [];
        for (let m = s.M[0]; m <= s.M.at(-1); m += source.nominalStepMinutes) {
          if (!s.M.includes(m)) missing.push(new Date(m * 60000).toISOString().slice(11, 16));
        }
        assert.deepEqual(missing, source.missingLocalTimes?.[c.id] || []);
        assert.ok(s.M.every((m, j) => (!j || m > s.M[j-1]) && (m - s.M[0]) % source.nominalStepMinutes === 0));
        for (const key of ['L', 'S', 'W', 'H']) {
          assert.equal(s[key].length, s.M.length);
          assert.ok(s[key].every(x => Number.isFinite(x) && x >= 0 && x < 150));
        }
      }
    }
  });

  for (const file of ['index.html', 'en/index.html']) {
    test(file + ' • acknowledgments open by default, three equally styled names and article credit', () => {
      const html = checked(file), en = file.startsWith('en/');
      const readme = checked(en ? 'en/README.md' : 'README.md');
      const title = en ? 'Acknowledgments' : 'Agradecimentos';
      const anchor = en ? '#acknowledgments' : '#agradecimentos';
      const credits = html.split('<details class="credits" open>');
      assert.equal(credits.length, 2);
      const panel = credits[1].split('</details>')[0];
      assert.ok(panel.startsWith('<summary>' + title + '</summary>'));
      const names = [...panel.matchAll(/<strong>([^<]+)<\/strong>/g)].map(m => m[1]);
      assert.deepEqual(names, ['Mario Daher', 'Géremi Dranka', 'Edvaldo Santana']);
      assert.equal(panel.split('<p>').length, 4);
      for (const name of names) {
        const salutation = en ? 'To Professor' : 'Ao professor';
        assert.ok(panel.includes('<p>' + salutation + ' <strong>' + name + '</strong>'));
        assert.ok(readme.includes(name));
      }
      const edvaldo = panel.split('<strong>Edvaldo Santana</strong>')[1].split('</p>')[0];
      for (const term of en ? ['conversations', 'curtailment', 'consumers', 'article'] :
        ['conversas', 'cortes de geração', 'consumidor', 'artigo']) assert.ok(edvaldo.includes(term));
      for (const term of en ? ['World Cup','power system flexibility','Who foots the bill?'] :
        ['Copa do Mundo','flexibilidade dos sistemas elétricos','Quem paga o pato?']) assert.ok(panel.includes(term));
      assert.ok(html.includes(anchor) && readme.includes(anchor));
      assert.ok(html.includes('Você é o ‘pato’ do setor elétrico'));
    });
    test(file + ' • positive net load at hourly knots and event boundaries', () => {
      const E=loadEngine(file);
      for (const day of E.scenarios) {
        near(day.config.conventionalMin,25);
        for (let i=0;i<13;i++) {
          const f=E.sample(day.id,day.duration*i/12);
          assert.ok(f.residual>0);
          near(f.residual,f.demand-f.solar);
        }
      }
      for (const variant of ['classic','solar','dry']) for (const round of [1,2,3,4,6,8,10,18,32]) {
        for (const seed of [0,1,23,87,663,20261229,4294967295]) {
          const state=E.createRushState(round,3,seed,variant), day=E.getScenario(state);
          const times=day.hours.map((_,i)=>day.duration*i/12);
          for (const event of day.events) {
            times.push(event.time,event.time+event.rampIn,event.time+event.duration-event.rampOut,event.time+event.duration);
          }
          for (const t of times) {
            const f=E.sample(state,t);
            near(f.conventionalMin,25);
            near(f.residual,f.demand-f.solar);
            near(f.flexTarget,f.residual-f.conventionalMin);
            assert.ok(f.residual>0);
          }
        }
      }
    });
    test(file + ' • tutorial, curtailment, storage and fixed energy', () => {
      const E=loadEngine(file);
      for(const [id,h,load,sun,net,flex] of [
        ['equilibrio',8,53,4,49,24],['equilibrio',9,55,9,46,21],
        ['bateria',12,59,44,15,-10],['bateria',15,63,26,37,12],['bateria',17,64,2,62,37]
      ]) {
        const f=E.sample(id,E.getScenario(id).duration*(h-8)/12);
        near(f.demand,load);near(f.solar,sun);near(f.residual,net);near(f.flexTarget,flex);
      }
      const start=E.start(E.createState('bateria'));
      const noon={...start,hour:12,elapsed:30,hydroPower:0,hydroTarget:0};
      const idle=E.inspect(noon);
      near(idle.curtailed,10);near(idle.solarUsed,34);near(idle.supply,59);
      const charging=E.setControl(noon,{batteryMode:'charge'});
      for (const hydro of [0,1]) {
        const f=E.inspect({...charging,hydroPower:hydro,hydroTarget:hydro});
        near(f.conventionalMin+f.hydro+f.battery,15);
        near(f.supply,69+hydro);near(f.consumption,f.supply);
        near(f.charge,10+hydro);near(f.curtailed,0);
      }
      const next=E.step(charging,.25);
      near(next.totals.conventionalMin,next.lastFlow.dtHours*25);
      near(next.batteryEnergy-charging.batteryEnergy,.95*next.lastFlow.dtHours*10);
      const full=E.inspect({...charging,batteryEnergy:34});
      near(full.curtailed,10);near(full.unavoidableCut,10);near(full.charge,0);
    });
    test(file + ' • 25 MW minimum, signed battery power and second-round prompts', () => {
      const E = loadEngine(file), en = file.startsWith('en/');
      const html = checked(file), code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
      assert.ok(html.includes('name="game-version" content="1.3.0"'));
      assert.ok(code.includes("units=minimum+' MW'")&&code.includes('Y(minimum)'));
      assert.ok(code.includes(en?'minimum conventional generation':'mínimo de geração convencional'));
      const begin = code.indexOf('const floorMessages='), end = code.indexOf('function hud()', begin);
      assert.ok(begin > 0 && end > begin);
      const ctx = {E, tr:(pt,eng)=>en?eng:pt};
      vm.runInNewContext(code.slice(begin, end), ctx, {timeout:1000});
      function stateAt(hour, seed=23, batteryMode='idle') {
        let state = E.start(E.createRushState(2,3,seed,'classic'));
        const duration = E.getScenario(state).duration;
        near(duration,25);
        const stop = (hour-8)*duration/12;
        for (let step=0; state.elapsed<stop-1e-8; step++) {
          assert.ok(step<2000 && state.status==='running');
          state = E.step(E.setControl(state,{hydroTarget:Math.max(0,E.inspect(state).flexTarget),batteryMode}),Math.min(E.fixedStep,stop-state.elapsed));
        }
        assert.equal(state.status,'running');
        near(state.hour,hour);
        return state;
      }
      const guide = state => {
        Object.assign(ctx,{s:state,f:E.inspect(state),day:E.getScenario(state)});
        return ctx.floorMessage();
      };
      const cue = en?'Tap Charge':'Toque em Carregar';
      const noon = stateAt(12), f = E.inspect(noon), message = guide(noon);
      near(f.hydro,0);
      near(f.battery,0);
      assert.ok(f.residual>0 && f.residual<15 && f.danger.active);
      assert.equal(message[0],cue);
      assert.match(message[1],/25 MW/);
      assert.equal(ctx.cueText(),cue);
      const clear = E.setControl(noon,{batteryMode:'charge'}), g = E.inspect(clear);
      assert.notEqual(guide(clear)[0],cue);
      near(g.conventionalMin+g.hydro+g.battery,g.residual);
      near(g.charge+g.demand,g.conventionalMin+g.solarUsed);
      assert.ok(E.step(clear,E.fixedStep).batteryEnergy>clear.batteryEnergy);
      const small = stateAt(10.9);
      assert.ok(E.inspect(small).good && E.inspect(small).residual<25 && E.inspect(small).residual>0);
      assert.equal(guide(small)[0],cue);
      const full = stateAt(14,23,'charge');
      near(full.batteryEnergy,34);
      assert.equal(guide(E.setControl(full,{batteryMode:'idle'}))[0],en?'Battery full':'Bateria cheia');
      const capped = E.setControl(stateAt(12,87),{batteryMode:'charge'}), c = E.inspect(capped);
      near(c.charge,12);
      assert.ok(c.curtailed>.5);
      near(c.curtailed,c.unavoidableCut);
      assert.equal(guide(capped)[0],en?'Charging at limit':'Carga no limite');
      assert.equal(guide(stateAt(9)),null);
      assert.equal(guide(E.createDailyState(20261229)),null);
    });
    test(file + ' • SHA-256, CSP, embedded values, calendar and interpolation', () => {
      const E = loadEngine(file);
      assert.deepEqual(JSON.parse(JSON.stringify(E.dailyCases)), cases);
      assert.equal(E.dailyInfo(20261228).index, 4);
      assert.equal(E.dailyInfo(20270103).index, 0);
      assert.equal(E.dailyInfo(20270229), null);
      assert.equal((E.dailyInfo(20280228).index + 2) % 5, E.dailyInfo(20280301).index);
      for (const [index, seed] of seeds.entries()) {
        const s = E.createDailyState(seed), q = E.getScenario(s), info = E.dailyInfo(seed);
        const series = cases[index].series.at(-1);
        assert.equal(info.index, index);
        assert.equal(info.id, game.rotation[index]);
        assert.equal(info.date, dates[index]);
        assert.equal(info.scale, game.internalMWPerGW);
        assert.equal(q.duration, 25);
        assert.equal(q.events.length, 0);
        assert.equal(q.config.comboTolerance / info.scale, spans[index] === 720 ? 3 : 1.3);
        near(info.start * 60, series.M[0]);
        near(info.end * 60, series.M.at(-1));
        for (let j = 0; j < series.M.length - 1; j++) {
          for (const f of [0, 0.5, 1]) {
            const value = k => (1-f) * series[k][j] + f * series[k][j + 1];
            const point = E.sample(s, (value('M') - series.M[0]) * 25 / spans[index]);
            near(point.hour * 60, value('M'));
            near(point.conventionalMin,0);
            near(point.flexTarget,point.residual);
            assert.ok(point.residual>0);
            near(point.demand / info.scale, value('L'));
            near(point.solar / info.scale, value('S'));
            near(point.wind / info.scale, value('W'));
            near(point.residual / info.scale, value('L') - value('S') - value('W'));
          }
        }
      }
    });
    test(file + ' • 25 seconds at minimum, maximum and tracked output', () => {
      const E = loadEngine(file);
      for (const [index, seed] of seeds.entries()) {
        const data = cases[index].series.at(-1);
        const integral = key => data.M.slice(1).reduce((sum, m, i) =>
          sum + (m - data.M[i]) / 60 * (data[key][i] + data[key][i + 1]) / 2, 0);
        for (const target of [0, 45, 'track']) {
          let s = E.start(E.createDailyState(seed)), hours = 0;
          for (let tick = 0; tick < 100; tick++) {
            assert.equal(s.status, 'running');
            const hydroTarget = target === 'track' ? E.inspect(s).residual : target;
            s = E.step(E.setControl(s, {hydroTarget}), 0.25);
            assert.equal(s.lives, 3);
            hours += s.lastFlow.dtHours;
          }
          const t = s.totals;
          assert.equal(s.status, 'completed');
          assert.equal(s.elapsed, 25);
          assert.ok(s.hydroEnergy > 0);
          near(hours * 60, spans[index]);
          near(t.demand / game.internalMWPerGW, integral('L'));
          near(t.solarUsed / game.internalMWPerGW, integral('S'));
          near(t.wind / game.internalMWPerGW, integral('W'));
          near(t.demand + t.excess, t.solarUsed + t.wind + t.hydro + t.shortage);
          assert.equal(t.curtailed + t.thermal + t.charged + t.discharged + t.response, 0);
          if (target === 'track') assert.equal(E.result(s).score, game.maxScore);
          else assert.ok(E.result(s).score < game.maxScore);
        }
      }
    });
  }
}
verify();
