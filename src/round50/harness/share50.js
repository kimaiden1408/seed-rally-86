// Round 50: courses that drive a road again, laid and driven: how much of each is a later pass over road laid already
// (driven along again, or met and crossed), what is drawn, the side roads kept, and a car on the later pass found on the
// earlier road (the surface it is given against the earlier road's drawn surface there); then the crew drives it.
// node harness/share50.js pack...  env PACKS (default work/r50/test), RUNS=crew to drive, PAGE
const L = require('./lib50'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof runStageCrew === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync((process.env.PACKS || 'work/r50/test') + '/' + name + '.json', 'utf8');
    const R = await H.page.evaluate((txt, drive) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), t0 = performance.now(), T = rwStageOf(K), t1 = performance.now(); rwUseStage(T); const t2 = performance.now();
      const P = T.pts, cN = T.cN; let hid = 0, al = 0, cr = 0; for (let i = 0; i < cN; i++) if (P[i].rwhide) { hid++; if (P[i].rwshk === 1) al++; else cr++; }
      // (a car on each later pass's point, at its middle and 1.5 m either side: the surface it is given, against the earlier
      // road's own at that place - its drawn surface - and the canonical point it is found on)
      let n = 0, dmax = 0, onE = 0; for (let i = 0; i < cN; i += 3) { const p = P[i]; if (!p.rwhide || p.rwshk !== 1) continue; for (const l of [-1.5, 0, 1.5]) { const x = p.x + Math.cos(p.h) * l, z = p.z - Math.sin(p.h) * l, info = locate(T, x, z, i), y = surfaceY(T, info, x, z);
          // (the earlier road's surface at that place, from its own points)
          let bs = -1, bd = 1e18, bt = 0; for (let k = Math.max(0, p.rwsh - 8); k < Math.min(cN - 1, p.rwsh + 8); k++) { const A = P[k], B = P[k + 1], ex = B.x - A.x, ez = B.z - A.z, L2 = ex * ex + ez * ez || 1, t = clamp(((x - A.x) * ex + (z - A.z) * ez) / L2, 0, 1), d = (x - A.x - ex * t) ** 2 + (z - A.z - ez * t) ** 2; if (d < bd) { bd = d; bs = k; bt = t; } }
          const A = P[bs], B = P[bs + 1], h = Math.atan2(B.x - A.x, B.z - A.z), lat = (x - (A.x + (B.x - A.x) * bt)) * Math.cos(h) - (z - (A.z + (B.z - A.z) * bt)) * Math.sin(h), w = A.w + (B.w - A.w) * bt, ye = roadSurfY(T, (bs + bt) * STEP, lat, w);
          dmax = Math.max(dmax, Math.abs(y - ye)); if (Math.abs(info.i - p.rwsh) <= 3) onE++; n++; } }
      const out = { cN, run: P.length, hid, along: al, cross: cr, checked: n, onEarlier: n ? Math.round(100 * onE / n) : null, dyMax: +dmax.toFixed(3), spurs: (T.spurs || []).length, jn: (K.jn || []).length, feats: T.feats.filter(f => f.rw).map(f => f.type).join(','), msLay: Math.round(t1 - t0), msDraw: Math.round(t2 - t1), len: Math.round(T.length) };
      if (drive) { const res = runStageCrew(T, { seed: 7, car: G.spec.id, D: { pace: 0.9, err: 0.05, aggr: 0.3 }, tMax: 2400, dmg: 'real' }); out.crew = { t: res.t, out: res.out }; }
      return out; }, txt, process.env.RUNS === 'crew');
    console.log(name.padEnd(10), JSON.stringify(R)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
