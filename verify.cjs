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
    test(file + ' • 0 MW, signed battery power and second-round prompts', () => {
      const E = loadEngine(file), en = file.startsWith('en/');
      const html = checked(file), code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
      assert.ok(html.includes('name="game-version" content="1.1.1"'));
      assert.ok(code.includes("fillText('0 MW'"));
      assert.ok(code.includes(en?'dotted 0 MW line':'linha pontilhada de 0 MW'));
      const begin = code.indexOf('const zeroMessages='), end = code.indexOf('function hud()', begin);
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
          state = E.step(E.setControl(state,{hydroTarget:Math.max(0,E.inspect(state).residual),batteryMode}),Math.min(E.fixedStep,stop-state.elapsed));
        }
        assert.equal(state.status,'running');
        near(state.hour,hour);
        return state;
      }
      const guide = state => {
        Object.assign(ctx,{s:state,f:E.inspect(state),day:E.getScenario(state)});
        return ctx.zeroMessage();
      };
      const cue = en?'Tap Charge':'Toque em Carregar';
      const noon = stateAt(12), f = E.inspect(noon), message = guide(noon);
      near(f.hydro,0);
      near(f.battery,0);
      assert.ok(f.residual < -10 && f.danger.active);
      assert.equal(message[0],cue);
      assert.match(message[1],/0 MW/);
      assert.equal(ctx.cueText(),cue);
      const clear = E.setControl(noon,{batteryMode:'charge'}), g = E.inspect(clear);
      assert.notEqual(guide(clear)[0],cue);
      near(g.hydro+g.battery,g.residual);
      near(g.charge+g.demand,g.solarUsed);
      assert.ok(E.step(clear,E.fixedStep).batteryEnergy>clear.batteryEnergy);
      const small = stateAt(10.9);
      assert.ok(E.inspect(small).good && E.inspect(small).residual<0);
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
