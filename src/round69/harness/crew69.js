// Round 69 (from crew67.js): as crew67, with PRE (env) run in the page first - a test's switches (RW69.dirt=false...).
// Round 67 (from crew56.js): a rival crew's run on each course (pace 0.9, damage on) with what it struck along the way,
// a circuit's for LAPS laps (default 1). node harness/crew67.js id-or-file...  env PAGE (default work/site67/index.html), SEEDS (default 3), LAPS
const L = require("./lib67"), fs = require("fs"), path = require("path");
(async () => {
  const PAGE = process.env.PAGE || 'work/site67/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof runStageCrew === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500)); if (process.env.PRE) await H.page.evaluate(c => { (0, eval)(c); }, process.env.PRE);
  const seeds = (process.env.SEEDS || '3').split(',').map(Number);
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
    const t0 = Date.now(), R = await H.page.evaluate((txt, seeds, LAPS) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt); if (K.kind === 'loop') K.laps = LAPS; const T = rwStageOf(K); rwUseStage(T);
      const orig = stepCar, log = []; window.stepCar = function (c) { const r = orig.apply(this, arguments); for (const e of c.ev || []) { const s = String(e); if (!/^(gear|shift|rev|land|air)/.test(s)) log.push(Math.round((c.hint | 0) * STEP) + ':' + s.slice(0, 24)); } return r; };
      const rnd = Math.random; try { return seeds.map(seed => { log.length = 0; let sd = 12345 + seed; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; const res = runStageCrew(T, { seed, car: G.spec.id, D: { pace: 0.9, err: 0.05, aggr: 0.3 }, tMax: 2400, dmg: 'real' });
        const sum = {}; for (const e of log) { const k = e.split(':')[1]; sum[k] = (sum[k] || 0) + 1; } return { t: res.t ? +res.t.toFixed(1) : 'out@' + Math.round((res.out.at || 0) * STEP) + 'm:' + res.out.why, ev: res.ev.map(e => e.k + '@' + Math.round(e.i * STEP)), hits: sum, first: log.filter(e => !/scrape/.test(e)).slice(0, 14) }; }); }
      finally { window.stepCar = orig; Math.random = rnd; } }, txt, seeds, +(process.env.LAPS || 1));
    console.log(name.padEnd(14), Math.round((Date.now() - t0) / 1000) + 's', JSON.stringify(R)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
