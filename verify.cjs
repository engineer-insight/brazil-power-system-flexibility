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
