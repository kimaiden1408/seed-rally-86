// Round 56: each real course's barriers as laid - which sides of how much of the course have the map's barrier (by kind),
// how far its line stands from the road's edge (median and spread, by kind), whether any face is on the road, how many
// were pushed off it and by how much, how much of the map's lines became the course's and how much stands on its own, the
// game's own rails left (drop rule and motorway: rl/rr; a circuit's: rwrb), and what the scenery drew.
// node harness/bars56.js name...  env PAGE (default work/site56/index.html), PACKS (default: the page's real/)
const L = require('./lib46'), fs = require('fs'), path = require('path');
const PAGE = process.env.PAGE || 'work/site56/index.html', PACKS = process.env.PACKS || path.join(path.dirname(PAGE), 'real');
(async () => {
  const H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const all = {};
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync(path.join(PACKS, name + '.json'), 'utf8'), t0 = Date.now();
    await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
    await H.page.mouse.click(320, 180); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 4000));
    const R = await H.page.evaluate(() => {
      const T = G.T, P = T.pts, n = T.cN || P.length, C = T.real, out = { km: +(n * STEP / 1000).toFixed(2), st: C._mbSt || null, drawn: T.rwMbDrawn || null };
      let rl = 0, rr = 0, rb = 0, mbL = 0, mbR = 0, minClr = 1e9, onRoad = 0; const off = {};
      for (let i = 0; i < n; i++) { const p = P[i]; if (p.rl) rl++; if (p.rr) rr++; if (p.rwrb) rb += p.rwrb[0] + p.rwrb[1];
        if (p.mb) for (let s = 0; s < 2; s++) { const m = p.mb[s]; if (!m) continue; s ? mbR++ : mbL++; const clr = m.u - m.D.f - p.w / 2; minClr = Math.min(minClr, clr); if (clr < 0) onRoad++; (off[m.k] || (off[m.k] = [])).push(m.u - p.w / 2); } }
      const q = (A, f) => A.length ? +A[Math.min(A.length - 1, Math.floor(A.length * f))].toFixed(2) : null;
      out.off = {}; for (const k in off) { const A = off[k].sort((a, b) => a - b); out.off[k] = { pts: A.length, p10: q(A, 0.1), p50: q(A, 0.5), p90: q(A, 0.9) }; }
      out.cover = { left: +(mbL / n).toFixed(3), right: +(mbR / n).toFixed(3) }; out.ownRails = { rl, rr, circuit: rb }; out.minFaceClear = minClr < 1e8 ? +minClr.toFixed(3) : null; out.facesOnRoad = onRoad;
      // (the physics: the strips the car meets, by kind)
      if (typeof barriers === 'function') { const B = barriers(T), byK = {}; for (let o = 0; o < B.kind.length; o++) if (B.kind[o]) byK[B.kind[o]] = (byK[B.kind[o]] || 0) + 1; out.strips = byK; }
      const r = typeof renderer !== 'undefined' && renderer.info ? renderer.info.render : null; out.render = r ? { calls: r.calls, tris: r.triangles } : null;
      return out; });
    R.s = +((Date.now() - t0) / 1000).toFixed(1); all[name] = R; console.log(name.padEnd(13), JSON.stringify(R));
  }
  if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(all, null, 1));
  console.log('errors', JSON.stringify(H.errors.slice(0, 6)));
  await H.close();
})();
