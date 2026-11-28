// Round 50: the crew (pace 0.9, as the rival crews drive) over a real course with three seeds of its mistakes, damage on:
// each run's time or where it went out and why. node harness/crew50.js pack...  env PAGE, PACKS, SEEDS (default 3,7,11)
const L = require('./lib50'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof runStageCrew === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const seeds = (process.env.SEEDS || '3,7,11').split(',').map(Number);
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync((process.env.PACKS || 'work/r50/packs') + '/' + name + '.json', 'utf8');
    const R = await H.page.evaluate((txt, seeds) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      return seeds.map(seed => { const res = runStageCrew(T, { seed, car: G.spec.id, D: { pace: 0.9, err: 0.05, aggr: 0.3 }, tMax: 2400, dmg: 'real' }); return res.t ? +res.t.toFixed(1) : 'out@' + Math.round((res.out.at || 0) * STEP) + 'm:' + res.out.why; }); }, txt, seeds);
    console.log(name.padEnd(12), JSON.stringify(R)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
