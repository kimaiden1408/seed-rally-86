// Round 51: a circuit's lap where it closes on itself. For each pack: what the canonical points carry either side of
// the canonical seam (canonical M, the copy of 0, and 0) and of the laid line's seam (the start line, canonical 9 and
// 10); then the surface as the physics finds it (locate, then surfaceY) walked along the run across every lap's seam and
// every crossing of the line, at several offsets across the road, listing each step between neighbouring samples
// (0.2 m apart) bigger than STEPMIN metres; and the boxes (walls, barriers) the physics has by the points there.
// node harness/seam51.js pack...   env PAGE (default work/site50/index.html), PACKS (default work/site50/real), STEPMIN (0.01)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync((process.env.PACKS || 'work/site50/real') + '/' + name + '.json', 'utf8');
    const R = await H.page.evaluate((txt, STEPMIN) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const P = T.pts, N = P.length, cN = T.cN, RR = T.rwRun || {}, M = RR.M, out = { name: K.name, kind: T.rwKind, cN, N, M, laps: RR.laps, start: T.startIdx, finish: T.finishIdx, stop: T.stopIdx, bankN: T.bank ? T.bank.length : 0, ampN: T.amp ? T.amp.length : 0, kbN: T.rwKb ? T.rwKb.n : 0, xsN: T.xs ? T.xs.length : 0 };
      if (!M) return out;
      const keys = ['x', 'z', 'h', 'w', 'y', 'rwm', 'rwv', 'surf', 'tag', 'rwlw', 'rwln', 'rwhw', 'rwro', 'rwrb', 'eL', 'eR', 'rl', 'rr', 'wall', 'nb', 'rwtu', 'rwsh', 'rwhide', 'rwshk', 'kerb', 'fi'];
      const val = v => typeof v === 'number' ? +v.toFixed(4) : Array.isArray(v) ? JSON.stringify(v) : v && typeof v === 'object' ? JSON.stringify(v).slice(0, 80) : v;
      out.cmp = {}; for (const k of keys) { const a = val(P[0][k]), b = val(P[M][k]); if (a !== b) out.cmp[k] = [a, b]; }
      const arr = (A, i) => A ? +(+A[Math.min(i, A.length - 1)]).toFixed(4) : null;
      const row = i => [i, P[i].rwm, +P[i].y.toFixed(3), arr(T.bank, i), +P[i].w.toFixed(2), arr(T.amp, i), T.crown ? arr(T.crown, i) : null, T.rwKb && i < T.rwKb.n ? T.rwKb.k[0][i] + '/' + T.rwKb.k[1][i] : '-'].join(' ');
      out.canon = { seam: [...Array(8).keys()].map(k => row(M - 7 + k)).concat([...Array(6).keys()].map(k => row(k))), line: [...Array(8).keys()].map(k => row(6 + k)) };
      // the surface along the run, across a seam or the line at run point r0 (from r0 - 6 to r0 + 6)
      const sweep = (r0, tag) => { const st = []; let mx = 0;
        for (const lat of [-7, -6, -4, -2, 0, 2, 4, 6, 7]) { let p1 = null, p2 = null;
          for (let r = r0 - 6; r < r0 + 6; r++) { if (r < 0 || r + 1 >= N) continue; const A = P[r], B = P[r + 1];
            for (let q = 0; q < 10; q++) { const t = q / 10, h = Math.atan2(B.x - A.x, B.z - A.z), lx = Math.cos(h), lz = -Math.sin(h), x = A.x + (B.x - A.x) * t + lx * lat, z = A.z + (B.z - A.z) * t + lz * lat;
              const I = locate(T, x, z, r), y = surfaceY(T, I, x, z), c = { y, yr: roadYAt(T, I.dist), bk: -bankAt(T, I.dist) * I.lat, bu: Math.abs(I.lat) <= I.w / 2 ? roadBump(T, I.dist, I.lat, I.w) : 0, kb: T.rwKb && Math.abs(I.lat) <= I.w / 2 ? rwKerbY(T, I.dist, I.lat) : 0, s: I.s, dist: I.dist, lat: I.lat, w: I.w };
              if (p2) { const d2 = (y - p1.y) - (p1.y - p2.y); mx = Math.max(mx, Math.abs(d2)); if (Math.abs(d2) > STEPMIN) st.push({ lat, r, t: +t.toFixed(1), d2: +d2.toFixed(3), s: p1.s + '>' + c.s, dist: +p1.dist.toFixed(1) + '>' + c.dist.toFixed(1), on: Math.abs(c.lat) <= c.w / 2 ? 1 : 0,
                  dyr: +((c.yr - p1.yr) - (p1.yr - p2.yr)).toFixed(3), dbk: +((c.bk - p1.bk) - (p1.bk - p2.bk)).toFixed(3), dbu: +((c.bu - p1.bu) - (p1.bu - p2.bu)).toFixed(3), dkb: +((c.kb - p1.kb) - (p1.kb - p2.kb)).toFixed(3) }); }
              p2 = p1; p1 = c; } } }
        st.sort((a, b) => Math.abs(b.d2) - Math.abs(a.d2));
        return { tag, r0, mx: +mx.toFixed(3), top: st.slice(0, 12), nSteps: st.length }; };
      out.sweeps = []; for (let k = 1; k <= RR.laps; k++) out.sweeps.push(sweep(k * M, 'seam' + k)); for (let k = 0; k <= RR.laps; k++) out.sweeps.push(sweep(10 + k * M, 'line' + k));
      // boxes by the points near the seam and the line
      const BA = T.boxAt || [], bx = []; for (const i of [M - 3, M - 2, M - 1, M, 0, 1, 2, 3, 8, 9, 10, 11, 12]) { for (const b of BA[i] || []) { const p = P[i], lx = Math.cos(p.h), lz = -Math.sin(p.h), fx = Math.sin(p.h), fz = Math.cos(p.h); let lo = 1e9, hi = -1e9, alo = 1e9, ahi = -1e9;
          for (let v = 0; v < 8; v += 2) { const dx = b.q[v] - p.x, dz = b.q[v + 1] - p.z, la = dx * lx + dz * lz, al = dx * fx + dz * fz; lo = Math.min(lo, la); hi = Math.max(hi, la); alo = Math.min(alo, al); ahi = Math.max(ahi, al); }
          bx.push([i, b.k || b.kind || '?', b.soft ? 'soft' : 'hard', 'lat ' + lo.toFixed(1) + '..' + hi.toFixed(1), 'along ' + alo.toFixed(1) + '..' + ahi.toFixed(1), 'y ' + (b.y0 != null ? (+b.y0).toFixed(2) : '') + '..' + (b.y1 != null ? (+b.y1).toFixed(2) : '')].join(' ')); } }
      out.boxes = bx;
      return out; }, txt, +(process.env.STEPMIN || 0.01));
    console.log(name, JSON.stringify(R, null, 1)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
