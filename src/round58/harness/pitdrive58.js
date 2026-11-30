// Round 58: as round 57's pitdrive57.js, but the surface scan across each lane at its own sides (wl, wr: a lane whose line
// is not its middle - a pit stop area's - is scanned on its surface, not beyond its narrow side). Round 57: a car driven through each pit lane of a course, as a player would: on the track up to the pit entry, along the
// pit lane's middle at the pit lane's speed (SPEED km/h, default 60; slower where it bends), out over the pit exit and on
// along the track. The game's car and physics (stepCar, classic tyre unless FT=1), damage on. What it met: each blow
// (dmgHit: kind, speed, where), each wheel's hardest load against its static load, time in the air, every surface its
// wheels ran on (shares), how far it strayed from the lane's middle, and whether it got through. Also a scan of the
// surface the wheels find along each lane (groundY every 0.5 m at five places across it): steps over 3 cm.
// node harness/pitdrive57.js pack...   env PAGE (default work/site57/index.html), LANES (indices), SPEED, FT
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site57/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
    const R = await H.page.evaluate((txt, vmax, FT, only, TR, BASE) => { const W58 = true; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: T.surface, air: 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env); if (FT) ftPrep(S);
      const P = T.pts, out = [];
      (T.pitL || []).forEach((J, li) => { if (only && !only.includes(li)) return; const Q = J.pts, n = Q.length;
        // (the scan: the surface the wheels find, every 0.5 m along the lane at five places across it)
        // (the physics' own way, as scan51: one locate along with the hint carried on, the surface there - surfaceY - and a
        // kink the second difference: a step or a ledge, the grade taken out)
        let kinks = 0, worst = 0, wAt = null; for (const f of [-0.9, -0.45, 0, 0.45, 0.9]) { let p1 = null, p2 = null, hint = Q[0].mi;
          for (let u = 0; u < n - 1; u += 0.25) { const k = Math.floor(u), t = u - k, A = Q[k], B = Q[k + 1], h = A.h + wrapAngle(B.h - A.h) * t, l = f * (W58 ? (f >= 0 ? (A.wl ?? A.w / 2) + ((B.wl ?? B.w / 2) - (A.wl ?? A.w / 2)) * t : (A.wr ?? A.w / 2) + ((B.wr ?? B.w / 2) - (A.wr ?? A.w / 2)) * t) : (A.w + (B.w - A.w) * t) / 2), x = A.x + (B.x - A.x) * t + Math.cos(h) * l, z = A.z + (B.z - A.z) * t - Math.sin(h) * l;
            const info = locate(T, x, z, hint); hint = info.ri != null ? info.ri : info.i; const y = surfaceY(T, info, x, z);
            if (p2 != null) { const d2 = (y - p1) - (p1 - p2); if (Math.abs(d2) > 0.03) { kinks++; if (Math.abs(d2) > worst) { worst = Math.abs(d2); wAt = [k, f, +d2.toFixed(3)]; } } } p2 = p1; p1 = y; } }
        // (the path: from 40 m before the lane begins - on the track, or in the lane it leaves - along the lane's middle, and
        // on 60 m after it - on the track, or in the lane it joins; a lane that leads nowhere at an end is begun or ended there)
        const cN = T.cN || P.length, ci = i => P[((i % cN) + cN) % cN], endOf = q => { if (q.mg) return { k: 'course' };
          for (const J2 of T.pitL) if (J2 !== J) { const r = laneAt(J2, q.x, q.z, 0.3); if (r) return { k: 'lane', J: J2, at: Math.round(r.k) }; } return { k: 'none' }; };
        const E0 = endOf(Q[0]), E1 = endOf(Q[n - 1]), path = []; let a = 0, b = n - 1;
        if (E0.k === 'course') { while (a < n - 1 && Q[a].mg) a++; a = Math.max(0, a - 6); for (let i = Q[a].mi - 20; i < Q[a].mi; i++) { const p = ci(i); path.push([p.x, p.z, p.h, ((i % cN) + cN) % cN]); } }
        else if (E0.k === 'lane') { const R = E0.J.pts; for (let k = Math.max(0, E0.at - 20); k < E0.at; k++) path.push([R[k].x, R[k].z, R[k].h, R[k].mi]); }
        if (E1.k === 'course') { while (b > 0 && Q[b].mg) b--; b = Math.min(n - 1, b + 6); }
        for (let k = a; k <= b; k++) path.push([Q[k].x, Q[k].z, Q[k].h, Q[k].mi]);
        if (E1.k === 'course') for (let i = Q[b].mi + 1; i <= Q[b].mi + 30; i++) { const p = ci(i); path.push([p.x, p.z, p.h, i % cN]); }
        else if (E1.k === 'lane') { const R = E1.J.pts; for (let k = E1.at + 1; k < Math.min(R.length, E1.at + 31); k++) path.push([R[k].x, R[k].z, R[k].h, R[k].mi]); }
        if (BASE) { const f = path[0][3], l = path[path.length - 1][3], m = ((l - f) % cN + cN) % cN; path.length = 0; for (let k = 0; k <= m; k++) { const p = ci(f + k); path.push([p.x, p.z, p.h, (f + k) % cN]); } }
        // (the path made smooth - where it goes from the track's middle into a lane, or from one lane into another, it would
        // jump across: a driver eases over - then its headings again)
        for (let it = 0; it < 6; it++) { const X = path.map(q => q[0]), Z = path.map(q => q[1]); for (let k = 1; k + 1 < path.length; k++) { path[k][0] = (X[k - 1] + 2 * X[k] + X[k + 1]) / 4; path[k][1] = (Z[k - 1] + 2 * Z[k] + Z[k + 1]) / 4; } }
        for (let k = 0; k < path.length; k++) { const a0 = path[Math.max(0, k - 1)], a1 = path[Math.min(path.length - 1, k + 1)]; path[k][2] = Math.atan2(a1[0] - a0[0], a1[1] - a0[1]); }
        const i0 = path[0][3], c = makeCar(S, T, clamp(i0, 0, P.length - 1)); c.x = path[0][0]; c.z = path[0][1]; c.psi = path[0][2]; c.hint = i0; c.info = null; settleCar(c, S, T);
        c.dmg = newDamage('real'); initTyres(c, T, S, 0);
        // (the surface along the path as driven: every 0.25 m at the wheel tracks, 0.8 m either side of its middle - the
        // physics' own way - and the sharpest kinks: [path index, track, second difference, x, z, where])
        const pk = []; for (const f of [-0.8, 0, 0.8]) { let p1 = null, p2 = null, hint = path[0][3];
          for (let u = 0; u < path.length - 1; u += 0.125) { const k = Math.floor(u), t = u - k, A = path[k], Bp = path[k + 1], h = A[2] + wrapAngle(Bp[2] - A[2]) * t, x = A[0] + (Bp[0] - A[0]) * t + Math.cos(h) * f, z = A[1] + (Bp[1] - A[1]) * t - Math.sin(h) * f;
            const info = locate(T, x, z, hint); hint = info.ri != null ? info.ri : info.i; const y = surfaceY(T, info, x, z);
            if (p2 != null) { const d2 = (y - p1) - (p1 - p2); if (Math.abs(d2) > 0.02) { const r2 = jkAt(T, x, z, 0); pk.push([+u.toFixed(2), f, +d2.toFixed(3), Math.round(x), Math.round(z), r2 ? 'L' + T.pitL.indexOf(r2.ln) + (r2.ex > -0.3 ? 'edge' : '') : 'course']); } } p2 = p1; p1 = y; } }
        pk.sort((u, v) => Math.abs(v[2]) - Math.abs(u[2]));
        let barSrc = null; const wasBar = barrierAt; barrierAt = function (T2, info, x, z, y, rad, cx, cz) { const E = wasBar.apply(this, arguments); if (E && !barSrc && E.kind === 'wall' && Math.hypot(cx - c.x, cz - c.z) < 0.01) {
            const BQ = barrierQuads(T2); for (let k1 = info.i - 2; k1 <= info.i + 1 && !barSrc; k1++) for (let s2 = 0; s2 < 2; s2++) { const q = BQ.Q[k1 * 2 + s2]; if (q && ptQuad(x, z, q.q, rad) && !(y - rad > q.top || y + rad < q.bot)) { barSrc = ['strip', k1, s2, q.kind, +q.top.toFixed(2), +q.bot.toFixed(2), Array.from(q.q).map(v => +v.toFixed(1))]; break; } }
            const bx = T2.boxAt ? T2.boxAt[info.i] : null; if (!barSrc && bx) for (const b2 of bx) { if (!b2.soft && !(y - rad > b2.top || y + rad < b2.bot) && ptQuad(x, z, b2.q, rad)) { barSrc = ['box', b2.kind, b2.i, +b2.top.toFixed(2), +b2.bot.toFixed(2), b2.rw ? 'rw' : '', b2.pitw ? 'pitw' : '', b2.pitb ? 'pitb' : '', Array.from(b2.q).map(v => +v.toFixed(1))]; break; } }
            if (barSrc) barSrc.push('at', +x.toFixed(1), +z.toFixed(1), +y.toFixed(2), 'info', info.i, +info.lat.toFixed(1)); } return E; };
        const hits = [], was = dmgHit; dmgHit = function (cc, kind, x, yy, z, nx, ny, nz, dv) { if (cc === c) { hits.push([kind, +(+dv).toFixed(1), Math.round(c.x), Math.round(c.z), +(c.y).toFixed(1)]); if (kind !== 'scrape' && kind !== 'belly' && !c._hitWhat) { const Hh = carHull(S), cs = Math.cos(c.psi), sn = Math.sin(c.psi), what = [];
            for (const [a0, l0] of [[Hh.zf, Hh.hw], [Hh.zf, -Hh.hw], [Hh.zr, Hh.hw], [Hh.zr, -Hh.hw], [Hh.zf, 0]]) { const wx = c.x + sn * a0 + cs * l0, wz = c.z + cs * a0 - sn * l0, inf = locate(T, wx, wz, c.hint), bh = barrierAt(T, inf, wx, wz, c.y + 0.3, 0.15, c.x, c.z); if (bh) what.push([+wx.toFixed(1), +wz.toFixed(1), bh.kind, +bh.pen.toFixed(2), inf.i, +inf.lat.toFixed(1)]); }
            c._hitWhat = what; } } return was.apply(this, arguments); };
        const trace = [], tops = []; const dt = 1 / 240, Fzn = S.mass * 9.81 / 4, surf = {}; let t = 0, j = 0, steer = 0, air = 0, peak = 0, peakAt = null, off = 0, inLane = 0;
        const curv = jj => { const p0 = path[Math.max(0, jj - 4)], p1 = path[Math.min(path.length - 1, jj + 4)]; return Math.abs(wrapAngle(p1[2] - p0[2])) / 16; };
        try { for (; t < 300; t += dt) { for (let q = j; q < Math.min(path.length, j + 20); q++) if ((path[q][0] - c.x) ** 2 + (path[q][1] - c.z) ** 2 < (path[j][0] - c.x) ** 2 + (path[j][1] - c.z) ** 2) j = q;
            if (j >= path.length - 3) break; const sp = Math.hypot(c.u, c.v), ahead = Math.min(path.length - 1, j + Math.max(3, Math.round(sp * 0.5 / 2))), tg = path[ahead];
            const want = Math.atan2(tg[0] - c.x, tg[1] - c.z), d = wrapAngle(want - c.psi); steer += (clamp(d * 2.5, -1, 1) - steer) * 0.5;
            let vt = vmax / 3.6; for (let q = j; q < Math.min(path.length - 1, j + 30); q += 2) { const kk = curv(q), dist = (q - j) * 2; if (kk > 1e-4) vt = Math.min(vt, Math.sqrt(3 / kk + 8 * dist)); }
            stepCar(c, S, { steer, throttle: sp < vt ? clamp((vt - sp) * 0.6, 0, 1) : 0, brake: sp > vt + 1 ? clamp((sp - vt) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, FT ? { ft: true } : {});
            if (!c.grounded) air += dt; const r = jkAt(T, c.x, c.z, 0); if (r && r.ln === J) { inLane++; off = Math.max(off, Math.abs(r.lat - 0)); }
            for (let w = 0; w < 4; w++) { const wh = c.w[w], F = wh.Fz || 0; if (F > peak) { peak = F; peakAt = [w, Math.round(c.x), Math.round(c.z), +sp.toFixed(1)]; } if (F > 2.2 * Fzn) { const last = tops[tops.length - 1]; if (last && t - last[0] < 0.3) { if (F / Fzn > last[1]) { last[1] = +(F / Fzn).toFixed(2); last[2] = w; last[3] = Math.round(c.x); last[4] = Math.round(c.z); last[5] = +sp.toFixed(1); last[6] = r && r.ln === J ? 'lane' : (r ? 'lane' + T.pitL.indexOf(r.ln) : 'course'); } } else tops.push([t, +(F / Fzn).toFixed(2), w, Math.round(c.x), Math.round(c.z), +sp.toFixed(1), r && r.ln === J ? 'lane' : (r ? 'lane' + T.pitL.indexOf(r.ln) : 'course')]); } if (wh.surf) surf[wh.surf] = (surf[wh.surf] || 0) + 1; }
            if (TR && Math.abs(t / 0.5 - Math.round(t / 0.5)) < dt / 1.9) trace.push([+t.toFixed(1), j, Math.round(c.x), Math.round(c.z), +sp.toFixed(1), +c.y.toFixed(2), r && r.ln === J ? +r.lat.toFixed(1) : null, +steer.toFixed(2), c.info ? c.info.i : null, c.hint, c.w.map(wh => wh.gy != null ? +(+wh.gy).toFixed(2) : wh.yg != null ? +(+wh.yg).toFixed(2) : null).join('/'), trace.length ? '' : Object.keys(c.w[0]).join(',')]);
            if (c.dmg && c.dmg.dead) break; } } finally { dmgHit = was; barrierAt = wasBar; }
        const tot = Object.values(surf).reduce((u, v) => u + v, 0) || 1; for (const k in surf) surf[k] = +(surf[k] / tot).toFixed(3);
        const byK = {}; for (const h of hits) byK[h[0]] = (byK[h[0]] || 0) + 1;
        out.push({ lane: li, ids: J.ids.slice(0, 3), m: (n - 1) * 2, through: j >= path.length - 3, t: +t.toFixed(1), air: +air.toFixed(2), peakG: +(peak / Fzn).toFixed(2), peakAt, hits: byK, firstHits: hits.filter(h => h[0] !== 'scrape').slice(0, 6), surf, inLaneS: +(inLane * dt).toFixed(1), scan: { kinks, worst: +worst.toFixed(3), at: wAt }, news: c.dmg.news.slice(0, 6), trace: TR ? trace.slice(0, TR) : undefined, hitWhat: c._hitWhat, barSrc, pathKinks: pk.length, pathWorst: pk.slice(0, 6), pathXY: TR ? path.filter((q, k) => k % 3 === 0).map(q => [Math.round(q[0]), Math.round(q[1])]) : undefined, tops: tops.sort((u, v) => v[1] - u[1]).slice(0, 6).map(q => [+q[0].toFixed(1), ...q.slice(1)]), pathN: path.length, from: E0.k + (E0.J ? T.pitL.indexOf(E0.J) : ''), to: E1.k + (E1.J ? T.pitL.indexOf(E1.J) : '') }); });
      return out; }, txt, +(process.env.SPEED || 60), process.env.FT === '1', process.env.LANES ? process.env.LANES.split(',').map(Number) : null, +(process.env.TRACE || 0), process.env.BASE === '1');
    for (const r of R) console.log(name, JSON.stringify(r)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
