// Round 56: the map's barriers in the physics, where the car meets them - at each course's longest run of each kind, a
// point moved out across the road from inside the barrier's face to past its back, at 0.5 m above its foot and just over
// and under its top: where the first contact is (against the face the scenery draws there), what it is, and where it stops.
// node harness/phys56.js <pack>...  env PAGE (default work/site56/index.html)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site56/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
    await H.page.evaluate((txt) => { Gfx.pref = 'low'; Gfx.level = 'low'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt); await H.page.mouse.click(320, 180); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 4000));
    const R = await H.page.evaluate(() => { const T = G.T, P = T.pts, n = T.cN || P.length, B = barriers(T), best = {}, out = [];
      for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const m = P[i].mb && P[i].mb[s]; if (!m) continue; let j = i; while (j < n && P[j].mb && P[j].mb[s] && P[j].mb[s].k === m.k) j++; const k = m.k + (P[i].rwhw === 'raceway' ? '/race' : ''); if (!best[k] || j - i > best[k].len) best[k] = { k, i: (i + j) >> 1, s, len: j - i }; i = j; }
      for (const o of Object.values(best)) { const p = P[o.i], m = p.mb[o.s], sd = o.s ? -1 : 1, lx = Math.cos(p.h) * sd, lz = -Math.sin(p.h) * sd, q = o.i * 2 + o.s, L0 = B.L0[q], L1 = B.L1[q], top = B.top[q], base = top - (m.k === 'retain' ? 0 : m.D.H * 1);
        const scan = y => { let first = null, last = null, kind = null; for (let d = L0 - 0.6; d <= L1 + 0.5; d += 0.02) { const x = p.x + lx * d, z = p.z + lz * d, h = barrierAt(T, { i: o.i }, x, z, y, 0.02, p.x, p.z); if (h) { if (first == null) { first = d; kind = h.kind; } last = d; } } return { first: first == null ? null : +(first - L0).toFixed(2), last: last == null ? null : +(last - L0).toFixed(2), kind }; };
        out.push({ k: o.k, i: o.i, s: o.s, run: o.len * STEP, face: +L0.toFixed(2), depth: +(L1 - L0).toFixed(2), top: +(top - base).toFixed(2), mid: scan(base + Math.min(0.5, (top - base) / 2)), over: scan(top + 0.12), under: scan(top - 0.12), edge: +(L0 - p.w / 2).toFixed(2) }); }
      return out; });
    for (const r of R) console.log(name.padEnd(13), JSON.stringify(r));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
