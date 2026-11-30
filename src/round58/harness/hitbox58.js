// Round 58: the solid boxes and the map's own lines (as left on their own) within reach of places, with the course's
// barriers beside them: what a car struck there. node harness/hitbox58.js <pack> <x,z> ...   (work/site58)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const [pack, ...xy] = process.argv.slice(2), PAGE = 'work/site58/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function', { timeout: 120000 });
  const txt = fs.readFileSync('work/site58/real/' + pack + '.json', 'utf8');
  const r = await H.page.evaluate((txt, xy) => { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); const f = v => Math.round(v * 100) / 100, out = [];
    const pts = xy.map(s => s.split(',').map(Number));
    for (const [x, z] of pts) { const near = [];
      for (const b of T.boxes || []) { const q = b.q; let mx = 0, mz = 0; for (let k = 0; k < 4; k++) { mx += q[k * 2] / 4; mz += q[k * 2 + 1] / 4; } const d = Math.hypot(mx - x, mz - z); if (d < 4) near.push({ d: f(d), kind: b.kind, pitw: b.pitw || 0, apr: b.apr || 0, rw: b.rw || 0, top: f(b.top), c: [f(mx), f(mz)], len: f(Math.hypot(q[2] - q[0], q[3] - q[1])), wid: f(Math.hypot(q[4] - q[2], q[5] - q[3])) }); }
      // which free line is it on
      const fl = []; for (const w of (T.real._mbFree || [])) for (let k = 0; k + 1 < w.x.length; k++) { const ax = w.x[k], az = w.z[k], ex = w.x[k + 1] - ax, ez = w.z[k + 1] - az, L2 = ex * ex + ez * ez || 1, t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / L2)), d = Math.hypot(ax + ex * t - x, az + ez * t - z); if (d < 3) fl.push({ k: w.k, d: f(d), src: w.src || w.src0 || '', h: w.h, n: w.x.length }); }
      const info = locate(T, x, z), p = T.pts[info.i]; out.push({ at: [x, z], lat: f(info.lat), w: f(info.w), mb: p.mb ? p.mb.map(m => m ? m.k + '@' + f(m.u) : null) : null, near: near.sort((a, b) => a.d - b.d).slice(0, 6), free: fl.slice(0, 5) }); }
    return out; }, txt, xy);
  console.log(JSON.stringify(r)); await H.close();
})();
