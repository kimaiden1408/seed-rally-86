// Round 51: the road's surface as a car's wheels find it, the whole run of a course. A car's middle is walked along the
// run 0.2 m a step, at several offsets across the road (a share of the half width less a metre: -0.95 .. 0.95); at each
// step the physics' own way - one locate from the middle with the hint carried on, each wheel's place on the road from it
// (worldInfoTo: 1.3 m ahead and behind, 0.8 m either side) and the surface there (surfaceY). Each wheel's height is
// followed step by step; a kink in it (the second difference: a step or a ledge, the grade taken out) of more than
// KINK metres is listed - where (run point, canonical segment, offset), how big, and what changed with it (the canonical
// segment the middle was found on jumping, the road's own height, its crossfall, its bumps, a kerb, the ground off the
// road). Sorted by size, the biggest first; with a count per kind.
// node harness/scan51.js pack...   env PAGE (default work/site50/index.html), PACKS (default work/site50/real), KINK (0.03), FROM, TO (run points),
// FR (the offsets, shares of the half width less a metre: default -0.95,-0.6,-0.3,0,0.3,0.6,0.95)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync((process.env.PACKS || 'work/site50/real') + '/' + name + '.json', 'utf8');
    const R = await H.page.evaluate((txt, KINK, FROM, TO, FRS) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const P = T.pts, N = P.length, a0 = FROM != null ? FROM : Math.max(0, T.startIdx - 5), a1 = TO != null ? TO : Math.min(N - 2, T.finishIdx + 5), out = [], cnt = {}, WH = [[1.3, 0.8], [1.3, -0.8], [-1.3, 0.8], [-1.3, -0.8]];
      const comp = (wi, x, z) => { const on = Math.abs(wi.lat) <= wi.w / 2; return { yr: roadYAt(T, wi.dist), bk: -bankAt(T, wi.dist) * wi.lat, bu: on ? roadBump(T, wi.dist, wi.lat, wi.w) : 0, kb: T.rwKb && on ? rwKerbY(T, wi.dist, wi.lat) : 0, on }; };
      let nSamp = 0;
      for (const fr of FRS) {
        let hint = a0; const hist = [0, 1, 2, 3].map(() => []); let prevS = -1;
        for (let r = a0; r < a1; r++) { const A = P[r], B = P[r + 1];
          for (let q = 0; q < 10; q++) { const t = q / 10, hA = A.h, hB = hA + wrapAngle(B.h - hA), h = hA + (hB - hA) * t, lx = Math.cos(h), lz = -Math.sin(h), hw = Math.max(0, (A.w + (B.w - A.w) * t) / 2 - 1), off = fr * hw;
            const x = A.x + (B.x - A.x) * t + lx * off, z = A.z + (B.z - A.z) * t + lz * off, info = locate(T, x, z, hint); hint = info.ri; nSamp++;
            const jump = prevS >= 0 && Math.abs(info.s - prevS) > 1 ? prevS + '>' + info.s : null; prevS = info.s;
            const c = { x, z, psi: h }, fx = Math.sin(h), fz = Math.cos(h), o = { x: 0, z: 0, wi: {} };
            for (let w = 0; w < 4; w++) { const wx = x + fx * WH[w][0] + lx * WH[w][1], wz = z + fz * WH[w][0] + lz * WH[w][1]; worldInfoTo(info, c, wx, wz, o); const wi = Object.assign({}, o.wi), y = surfaceY(T, wi, wx, wz), C = comp(wi, wx, wz), Hh = hist[w];
              Hh.push({ y, C, s: info.s, dist: wi.dist, lat: wi.lat, jump }); if (Hh.length > 3) Hh.shift();
              if (Hh.length === 3) { const [p2, p1, p0] = Hh, d2 = (p0.y - p1.y) - (p1.y - p2.y);
                if (Math.abs(d2) > KINK) { const dd = k => +((p0.C[k] - p1.C[k]) - (p1.C[k] - p2.C[k])).toFixed(3), parts = { yr: dd('yr'), bk: dd('bk'), bu: dd('bu'), kb: dd('kb') }; const rest = d2 - parts.yr - parts.bk - parts.bu - parts.kb;
                  let kind = p0.jump || p1.jump ? 'seg-jump' : !p0.C.on || !p1.C.on || !p2.C.on ? 'off-road' : Math.abs(parts.kb) > Math.abs(d2) / 2 ? 'kerb' : Math.abs(parts.bk) > Math.abs(d2) / 2 ? 'crossfall' : Math.abs(parts.yr) > Math.abs(d2) / 2 ? 'height' : Math.abs(parts.bu) > Math.abs(d2) / 2 ? 'bumps' : 'other';
                  cnt[kind] = (cnt[kind] || 0) + 1; if (out.length < 4000) out.push({ kind, d2: +d2.toFixed(3), r: r + t, s: p0.s, jump: p0.jump || p1.jump, fr, w, lat: +p0.lat.toFixed(1), dist: +p0.dist.toFixed(1), parts, rest: +rest.toFixed(3) }); } } } } } }
      out.sort((p, q) => Math.abs(q.d2) - Math.abs(p.d2));
      // (the places: kinks within 10 m of each other on the run counted as one place, its biggest kink kept)
      const places = []; for (const k of out) { if (places.some(p => Math.abs(p.r - k.r) < 5)) continue; places.push(k); }
      return { name: K.name, N, cN: T.cN, M: T.rwRun && T.rwRun.M, laps: T.rwLaps, samples: nSamp, kinks: out.length, byKind: cnt, places: places.slice(0, 40) }; }, txt, +(process.env.KINK || 0.03), process.env.FROM ? +process.env.FROM : null, process.env.TO ? +process.env.TO : null, (process.env.FR || '-0.95,-0.6,-0.3,0,0.3,0.6,0.95').split(',').map(Number));
    console.log(name, JSON.stringify(R)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
