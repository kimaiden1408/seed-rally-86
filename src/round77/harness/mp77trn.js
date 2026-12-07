// Round 77: two cars meeting as Race friends has them meet - each stepped by the game's own physics with the other as its
// rival (the other's place, axes, motion, spec and weight, as its page would last have said: at the start of the step,
// or some steps late and carried forward at its speed, as the network leaves it) - on a level plane with nothing else
// to strike: side by side wheel to wheel, one wheel behind another's (interlocked), nose into a rear wheel, nose into a
// side. Each run: how fast either car ever went up, how high either rose, the most either's energy grew in a step, and
// the speed either gained.
// usage: node harness/mp77.js PAGE [car id] [lag steps]
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 640, h: 360 }), page = H.page, CAR = process.argv[3] || 'ballista_v10', LAG = +(process.argv[4] || 0);
  await page.waitForFunction(() => typeof generateStage === 'function' && typeof stepCar === 'function' && typeof bodyCars === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  const TRN = process.env.TRN || ''; const out = await page.evaluate((CAR, LAG, TRN) => { const TRL = []; let cur = ''; const bc0 = bodyContacts; bodyContacts = function (c) { const hs = bc0.apply(this, arguments); c._hits77 = (hs || []).filter(h => h.kind === 'car' || h.ground || h.w77 != null).slice(0, 8).map(h => [h.kind, Math.round(h.pen * 1000) / 1000, h.n.map(v => Math.round(v * 1000) / 1000), Math.round((h.vn0 || 0) * 100) / 100, Math.round(h.J || 0), h.sv ? h.sv.map(v => Math.round(v * 100) / 100) : null]); return hs; };
    const res = [], R2 = v => Math.round(v * 100) / 100;
    const T = dressRoad(generateStage('77mp', { type: 'fast' }), { time: 'midday', wx: 'clear', wet: 0 }, REGIONS.fast, 12), p0 = T.pts[T.startIdx + 30], Y0 = p0.y;
    const keep = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, hedgeDrag, solidUnder, aeOn: AE66.on };
    surfaceY = function () { return Y0; }; roadSurfY = function () { return Y0; }; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; hedgeDrag = () => {};
    solidUnder = function () { return { y: -Infinity, k: null, col: null, o: null, d: 0, t0: -Infinity }; }; AE66.on = 'solo';
    const rnd0 = Math.random; let seed = 4242; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    try {
      const S = CARS.find(q => q.id === CAR), K = carSetup(S), m = K.m, Ib = K.Ib || (K.Ib = [K.Ip, K.Izz, K.Ir]), tw = K.track, wb = S.wb;
      const mk = (x, z, psi, u, v) => { const c = makeCar(S, T, T.startIdx + 30); c.x = p0.x + x; c.z = p0.z + z; c.psi = psi; c.Q = null; c._sync = null; c.u = 0; c.v = 0; c.r = 0; settleCar(c, S, T); c.dmg = newDamage('real');
        bodySync(c); c.V[0] = Math.sin(psi) * u + Math.cos(psi) * v; c.V[2] = Math.cos(psi) * u - Math.sin(psi) * v; for (const w of c.w) w.omega = u / wheelOf(S).R; c.blows = []; return c; };
      const E = c => { const V = c.V, W = c.Wv, M = bodyAxes(c.Q, new Array(9)), bx = M[0] * W[0] + M[1] * W[1] + M[2] * W[2], by = M[3] * W[0] + M[4] * W[1] + M[5] * W[2], bz = M[6] * W[0] + M[7] * W[1] + M[8] * W[2];
        return 0.5 * m * (V[0] * V[0] + V[1] * V[1] + V[2] * V[2]) + 0.5 * (Ib[0] * bx * bx + Ib[1] * by * by + Ib[2] * bz * bz) + m * 9.81 * c.yb; };
      const snap = c => ({ x: c.x, yb: c.yb, z: c.z, Q: c.Q.slice(), V: c.V.slice(), W: c.Wv.slice() });
      const rv = (s, h) => { const M = bodyAxes(s.Q, new Array(9)); return { x: s.x + s.V[0] * h, yb: s.yb + s.V[1] * h, z: s.z + s.V[2] * h, M, V: s.V.slice(), W: s.W.slice(), S, m, kv: [0, 0, 0], peer: 'p' }; };
      const run = (name, A, B, inA, inB, t) => { cur = name;
        const dt = 1 / 240, N = Math.round((t || 2) * 240), hA = [], hB = []; let e0A = E(A), e0B = E(B), jA = 0, jB = 0, vyA = 0, vyB = 0, upA = 0, upB = 0, s0A = Math.hypot(...A.V), s0B = Math.hypot(...B.V), sA = s0A, sB = s0B, at = -1, contact = 0;
        const y0A = A.yb, y0B = B.yb;
        for (let k = 0; k < N; k++) {
          hA.push(snap(A)); hB.push(snap(B)); const sa = hA[Math.max(0, hA.length - 1 - LAG)], sb = hB[Math.max(0, hB.length - 1 - LAG)];
          A.rivals = [rv(sb, LAG * dt)]; B.rivals = [rv(sa, LAG * dt)];
          stepCar(A, S, inA, dt, T, {}); stepCar(B, S, inB, dt, T, {}); A.ev.length = 0; B.ev.length = 0; if (A.blows.length || B.blows.length) contact++; A.blows.length = 0; B.blows.length = 0;
          if (TRN && cur === TRN) { const R3 = v => Math.round(v * 1000) / 1000; TRL.push([k, R3(A.yb - y0A), A.V.map(R3), A.Wv.map(R3), R3(B.yb - y0B), B.V.map(R3), B.Wv.map(R3), A.w.map(w => [R3(w.pen || 0), Math.round((w.Fz || 0) / 100) / 10]), A._hits77 || [], B._hits77 || [], [R3(A.x - B.x), R3(A.z - B.z)]]); }
          const eA = E(A), eB = E(B), dA = (eA - e0A) / m, dB = (eB - e0B) / m; e0A = eA; e0B = eB; if (dA > jA) { jA = dA; at = k; } if (dB > jB) { jB = dB; at = k; }
          vyA = Math.max(vyA, A.V[1]); vyB = Math.max(vyB, B.V[1]); upA = Math.max(upA, A.yb - y0A); upB = Math.max(upB, B.yb - y0B); sA = Math.max(sA, Math.hypot(...A.V)); sB = Math.max(sB, Math.hypot(...B.V));
          if (!isFinite(A.yb) || !isFinite(B.yb)) { res.push({ name, bad: 'not finite at ' + k }); return; }
        }
        res.push({ name, vyA: R2(vyA), vyB: R2(vyB), upA: R2(upA), upB: R2(upB), eJumpA: R2(jA), eJumpB: R2(jB), at, gainA: R2(sA - s0A), gainB: R2(sB - s0B), contact });
      };
      const go = { steer: 0, throttle: 0.5, brake: 0, hand: 0, clutch: 0 };
      // side by side, wheel to wheel: A to the left of B (lat: +x is to the car's left for psi 0? measured both ways)
      for (const gap of [0.02, -0.05, -0.12]) for (const vc of [1, 3, 6]) for (const dz of [0, -wb / 2, -wb]) {
        const A = mk(-(tw + 0.3 + gap) / 2 - 0.0, 0, 0, 40, vc / 2), B = mk((tw + 0.3 + gap) / 2, dz, 0, 40, -vc / 2);
        run(`side gap${gap} close${vc} dz${R2(dz)}`, A, B, go, go); }
      // interlocked: A's front wheel behind B's rear wheel on the same line, A closing
      for (const dv of [3, 8, 15]) for (const lo of [0, 0.1, 0.2]) { const A = mk(0, -wb - 0.9, 0, 40 + dv, 0), B = mk(tw - lo, 0, 0, 40, 0); run(`wheel behind wheel dv${dv} overlap${lo}`, A, B, go, go); }
      // nose into the middle of the other's rear, A closing
      for (const dv of [5, 15]) { const A = mk(0, -5, 0, 40 + dv, 0), B = mk(0, 0, 0, 40, 0); run(`nose to tail dv${dv}`, A, B, go, go); }
      // nose into the other's side at its front wheel, square, at 10 and 20 m/s
      for (const u of [10, 20]) { const A = mk(-3.2, 0, Math.PI / 2, u, 0), B = mk(0, 0, 0, 30, 0); run(`nose into side u${u}`, A, B, go, go); }
      // wheel onto wheel: A's front wheel climbing B's rear wheel from behind, A a little higher (a car just landed)
      for (const dv of [5, 12]) { const A = mk(tw - 0.15, -wb - 0.75, 0, 40 + dv, 0), B = mk(0, 0, 0, 40, 0); A.yb += 0.25; run(`wheel onto wheel from above dv${dv}`, A, B, go, go); }
    } finally { Math.random = rnd0; surfaceY = keep.surfaceY; roadSurfY = keep.roadSurfY; barrierAt = keep.barrierAt; edgeAt = keep.edgeAt; bodySolids = keep.bodySolids; hedgeDrag = keep.hedgeDrag; solidUnder = keep.solidUnder; AE66.on = keep.aeOn; }
    return { res, TRL };
  }, CAR, LAG, TRN);
  for (const r of out.res) console.log(JSON.stringify(r)); for (const t of out.TRL) console.log('T ' + JSON.stringify(t));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
