// Round 58 (harness/centre58.js): how far the course's middle lies from where it is meant to be where a survey counts
// (the measured white lines' middle moved toward the wider verge): e = rwlo + (vbL - vbR) / 2 by course point. node harness/centre58.js <pack>   env PAGE
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const name = process.argv[2], PAGE = process.env.PAGE || 'work/site58/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function', { timeout: 120000 });
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  const r = await H.page.evaluate((txt) => { const K = rwPackIn(txt), T = rwStageOf(K), out = [];
    T.pts.forEach((p, i) => { if (p.rwlo == null || !p.rwvb) return; out.push([i, Math.round((p.rwlo + (p.rwvb[0] - p.rwvb[1]) / 2) * 1000) / 1000, Math.round(p.rwlo * 1000) / 1000, p.rwvb.map(v => Math.round(v * 1000) / 1000), Math.round(p.w * 100) / 100, Math.round(p.x * 10) / 10, Math.round(p.z * 10) / 10]); });
    return out; }, txt);
  console.log(JSON.stringify(r)); await H.close();
})();
