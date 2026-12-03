// Round 69: one rival crew's run on one course (as crew67: pace 0.9, err 0.05, aggr 0.3, damage on), with the car's
// place across the road, its speed and its events logged between two points (canonical indices).
// node harness/crew69trace.js PAGE pack seed i0 i1   -> JSON lines
const L = require('./lib67'), fs = require('fs'), path = require('path');
(async () => {
  const [PAGE, name, seed, i0, i1] = process.argv.slice(2); const H = await L.open(PAGE, { w: 480, h: 270 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof runStageCrew === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  const R = await H.page.evaluate((txt, seed, i0, i1) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); const P = T.pts;
    const orig = stepCar, log = []; let n = 0; window.stepCar = function (c) { const r = orig.apply(this, arguments); const i = c.hint | 0; if (i >= i0 && i <= i1 && (n++ % 6 === 0 || (c.ev && c.ev.some(e => !/^(gear|shift|rev|land|air|up|down)/.test(String(e)))))) { const p = P[i], lat = (c.x - p.x) * Math.cos(p.h) - (c.z - p.z) * Math.sin(p.h);
      log.push([i, +lat.toFixed(2), +(Math.hypot(c.vx || 0, c.vz || 0) * 3.6).toFixed(1), (c.ev || []).filter(e => !/^(gear|shift|rev|land|air)/.test(String(e))).map(String).join('|')].join(' ')); } return r; };
    const rnd = Math.random; try { let sd = 12345 + seed; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; const res = runStageCrew(T, { seed, car: G.spec.id, D: { pace: 0.9, err: 0.05, aggr: 0.3 }, tMax: 2400, dmg: 'real' });
      return { t: res.t ? +res.t.toFixed(1) : 'out@' + Math.round((res.out.at || 0) * STEP), log }; } finally { window.stepCar = orig; Math.random = rnd; } }, txt, +seed, +i0, +i1);
  console.log(JSON.stringify(R.t)); for (const l of R.log) console.log(l); await H.close();
})();
