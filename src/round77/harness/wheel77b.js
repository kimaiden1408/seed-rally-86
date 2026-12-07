// Round 77: the gutter launch, looked for in earnest. A car stood parallel to the road with its wheels on one side right
// over that side's drain (a U-gutter, a paved V gutter, a V ditch, a bank, a table drain), whole or with the wheels on that
// side torn off (their hubs left), then set moving - out of the drain toward the road, into its far side, along it - and
// also a car run off the road into the drain whose wheel is torn off the moment it is over the drain. Every step: the
// energy (moving, turning and height) against the last step's; a jump of more than an engine could give in a step is the
// physics putting energy in. Prints each run, and the worst steps' wheel states.
// usage: node harness/wheel77b.js PAGE [types,comma] [cars,comma]
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 640, h: 400 }), page = H.page;
  const TYPES = (process.argv[3] || 'cedar,mountain,fast,hedges,redearth').split(','), CARS_ = (process.argv[4] || '0,3').split(',').map(Number);
  await page.waitForFunction(() => typeof generateStage === 'function' && typeof stepCar === 'function' && typeof CARS !== 'undefined', { timeout: 240000 });
  await new Promise(r => setTimeout(r, 1500));
  const out = await page.evaluate((TYPES, CARS_) => {
    const res = [], R2 = v => Math.round(v * 100) / 100, R3 = v => Math.round(v * 1000) / 1000;
    const rnd0 = Math.random; let seed = 777; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    try {
      for (const type of TYPES) {
        const T0 = generateStage('77b' + type, { type }), T = dressRoad(T0, { time: 'midday', wx: 'clear', wet: 0 }, REGIONS[T0.type.id] || REGIONS.fast, 12); buildGround(T); if (typeof resetStones === 'function') resetStones(T);
        let i0 = -1; for (let i = Math.floor(T.pts.length * 0.25); i < T.pts.length - 40; i++) { const a = T.pts[i], b = T.pts[i + 15]; if (Math.abs(wrapAngle(b.h - a.h)) < 0.04 && !a.kerb && a.dw > 0.2 && a.dd > 0.08 && !a.bridge && !a.ford) { i0 = i; break; } }
        if (i0 < 0) { res.push({ type, err: 'no straight with a drain' }); continue; }
        const p = T.pts[i0];
        // the road's own frame here: which way lat grows (unit vector in plan)
        const lat0 = locate(T, p.x, p.z, i0).lat, e = 0.5, gx = locate(T, p.x + e, p.z, i0).lat - lat0, gz = locate(T, p.x, p.z + e, i0).lat - lat0, gl = Math.hypot(gx, gz), ex = gx / gl, ez = gz / gl;
        const xs = { w: p.w, sh: p.sh, dw: p.dw, dd: p.dd, dt: p.dt };
        for (const ci of CARS_) {
          const S = CARS[ci]; if (!S) continue; const K = carSetup(S), m = K.m;
          const mk = (latC, yawOff, u, vOut, lost, flat) => { // (vOut: speed across the road, + out toward the drain's far side)
            const c = makeCar(S, T, i0); c.x = p.x + ex * (latC - lat0); c.z = p.z + ez * (latC - lat0); c.psi = p.h + yawOff; c.Q = null; c._sync = null; c.u = 0; c.v = 0; c.r = 0;
            settleCar(c, S, T); c.dmg = newDamage('real');
            // which wheels stand on the drain's side (furthest out across the road)
            const lw = c.w.map(w => locate(T, w.x, w.z, c.hint).lat), side = Math.sign(latC), order = [0, 1, 2, 3].sort((a, b) => side * (lw[b] - lw[a])), outer = order.slice(0, 2).sort();
            for (const k of lost) if (outer[k] != null) c.dmg.w[outer[k]].off = 1;
            for (const k of flat || []) if (outer[k] != null) c.dmg.w[outer[k]].flat = 1;
            bodySync(c); const fx = Math.sin(c.psi), fz = Math.cos(c.psi); c.V[0] = fx * u + ex * side * vOut; c.V[2] = fz * u + ez * side * vOut; c.V[1] = 0;
            return { c, outer, lw: lw.map(R2) };
          };
          const E = c => { const V = c.V, W = c.Wv, Ib = K.Ib || (K.Ib = [K.Ip, K.Izz, K.Ir]), M = bodyAxes(c.Q, new Array(9)); const bx = M[0] * W[0] + M[1] * W[1] + M[2] * W[2], by = M[3] * W[0] + M[4] * W[1] + M[5] * W[2], bz = M[6] * W[0] + M[7] * W[1] + M[8] * W[2];
            return 0.5 * m * (V[0] * V[0] + V[1] * V[1] + V[2] * V[2]) + 0.5 * (Ib[0] * bx * bx + Ib[1] * by * by + Ib[2] * bz * bz) + m * 9.81 * c.yb; };
          const run = (name, st, opt) => {
            const c = st.c, dt = 1 / 240, N = Math.round(240 * (opt.t || 2.5)); let e0 = E(c), eMax = 0, eAt = -1, vy = 0, up = 0, sp0 = Math.hypot(c.V[0], c.V[1], c.V[2]), spMax = sp0, fz = 0, worst = null, bad = null, tore = -1;
            const y0 = c.yb, trace = [];
            for (let k = 0; k < N; k++) {
              if (opt.tearAt && tore < 0) { const wi = st.outer[0], w = c.w[wi], la = Math.abs(locate(T, w.x, w.z, c.hint).lat); if (la > p.w / 2 + p.sh + 0.25 * p.dw) { c.dmg.w[wi].off = 1; tore = k; } }
              const pre = c.w.map((w, i) => ({ i, pen: R3(w.pen || 0), Fz: Math.round(w.Fz), g: R3(w.g), L: R3(w.L), Ld: R2(w.Ld), off: c.dmg.w[i].off ? 1 : 0, Rw: R2(w.Rw || 0) }));
              stepCar(c, S, { steer: opt.steer || 0, throttle: opt.thr || 0, brake: 0, hand: 0, clutch: 0 }, dt, T, { ft: !!opt.ft });
              const sp = Math.hypot(c.V[0], c.V[1], c.V[2]); if (!isFinite(sp) || !isFinite(c.yb)) { bad = 'not finite at ' + k; break; }
              const e1 = E(c), de = (e1 - e0) / m; e0 = e1; if (sp > spMax) spMax = sp; if (c.V[1] > vy) vy = c.V[1]; if (c.yb - y0 > up) up = c.yb - y0;
              for (const w of c.w) if (w.Fz > fz) fz = w.Fz;
              if (opt.trace && k < 600 && (k % 4 === 0 || de > 2)) trace.push([k, R2(c.V[1]), R2(c.yb - y0), R2(de), c.w.map(w => Math.round(w.Fz / 100) / 10).join('/'), c.w.map(w => R3(w.pen || 0)).join('/')]);
              if (de > eMax) { eMax = de; eAt = k; worst = { pre, post: c.w.map((w, i) => ({ i, pen: R3(w.pen || 0), Fz: Math.round(w.Fz), g: R3(w.g), n: w.n.map(R2), L: R3(w.L), Ld: R2(w.Ld), surf: w.surf })), V: c.V.map(R2), W: c.Wv.map(R2) }; }
            }
            res.push({ type, car: S.id, name, xs, outer: st.outer, lw: st.lw, sp0: R2(sp0), spMax: R2(spMax), vyMax: R2(vy), up: R2(up), fzMaxKN: R2(fz / 1000), eJump: R2(eMax), eAt, tore, bad, worst: eMax > 3 ? worst : null, trace: opt.trace ? trace : null });
          };
          const latW = p.w / 2 + p.sh + p.dw / 2, tw = K.tw || 0.75, latC = latW - tw; // (the drain-side wheels over the drain's middle)
          for (const lost of [[], [0], [0, 1]]) {
            const tag = lost.length ? 'lost' + lost.length : 'whole';
            for (const [u, vo, st] of [[0, -3, 0], [0, 3, 0], [0, -8, 0], [0, 8, 0], [10, -3, 0.3], [10, 3, -0.3], [20, -6, 0.4], [20, 6, -0.4], [5, 0, 0], [15, 0, 0]])
              run(tag + ' u' + u + ' v' + vo + ' st' + st, mk(latC, 0, u, vo, lost), { steer: st, thr: u > 0 ? 0.3 : 0 });
            // (yawed across the drain, its nose in it)
            for (const yw of [0.6, -0.6]) run(tag + ' yaw' + yw + ' u8', mk(latC, yw, 8, 0, lost), { thr: 0.3 });
          }
          // run off the road into the drain, the outer front wheel torn off as it gets there
          for (const [yw, u] of [[0.25, 15], [0.5, 15], [0.5, 25], [1.0, 12], [1.4, 8]]) run('tear yaw' + yw + ' u' + u, mk(latW - tw - 1.5, yw, u, 0, []), { tearAt: true, thr: 0.3, t: 3 });
        }
      }
    } finally { Math.random = rnd0; }
    return res;
  }, TYPES, CARS_);
  for (const r of out) { const t = r.trace; delete r.trace; console.log(JSON.stringify(r)); if (t && r.eJump > 3) console.log('  trace', JSON.stringify(t)); }
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
