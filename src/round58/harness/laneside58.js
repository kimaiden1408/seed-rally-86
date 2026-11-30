// Round 58: a pit lane's points k0..k1 as laid - its sides and what bounds each (why), merged or not, the course's point
// beside it (its width, a bridge, its barriers, a parapet left out, its verges) - and the pit wall's solid boxes by them.
// node harness/laneside58.js <pack> <one of the lane's map way ids> <k0> <k1>   env PAGE (default work/site58)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const [pack, wid, k0, k1] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site58/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function', { timeout: 120000 });
  const txt = fs.readFileSync(PAGE.replace('index.html', 'real/' + pack + '.json'), 'utf8');
  const r = await H.page.evaluate((txt, wid, k0, k1) => { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); const f = v => v == null ? null : Math.round(v * 100) / 100, out = [];
    const J = T.pitL.find(J => J.ids.includes(wid)); J.pts.forEach((q, k) => { if (k < k0 || k > k1) return; const p = T.pts[q.mi]; out.push([k, f(q.x), f(q.z), f(q.wl), f(q.wr), q.wL, q.wR, q.mg ? 1 : 0, q.mi, f(p.w), p.tag || '', p.wall ? 1 : 0, p.mb ? p.mb.map(m => m ? m.k + '@' + f(m.u) : null).join('|') : '', p.parOff || 0, p.rwvb ? p.rwvb.map(f).join('/') : '']); });
    const bx = []; for (const b of T.boxes) if (b.pitw) { let mx = 0, mz = 0; for (let k = 0; k < 4; k++) { mx += b.q[k * 2] / 4; mz += b.q[k * 2 + 1] / 4; } if (J.pts.slice(k0, k1 + 1).some(q => Math.hypot(mx - q.x, mz - q.z) < 15)) bx.push([f(mx), f(mz), b.i, f(Math.hypot(b.q[2] - b.q[0], b.q[3] - b.q[1])), f(Math.hypot(b.q[4] - b.q[2], b.q[5] - b.q[3]))]); }
    return { out, bx }; }, txt, +wid, +k0, +k1);
  for (const x of r.out) console.log(JSON.stringify(x)); console.log('pitw boxes', JSON.stringify(r.bx)); await H.close();
})();
