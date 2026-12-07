// Round 77: the wheel bugs reproduced in the page, physics only (no drawing): a car put at the road's edge beside each kind
// of drain (a V ditch, a concrete U-gutter, a paved gutter, an earth bank) and driven or slid into it - whole, and with
// a wheel already torn off - stepped as the game steps it (1/240 s). Each run: the most it ever went faster than it
// started (a car going into a ditch can only lose speed, bar the engine's push and the slope's), how high its body
// rose over the ground, its quickest spin, the biggest load any wheel took, and the step where the energy jumped most.
// Also, for the wheels' drawing: the hub's height over the contact plane along its normal (live) and over the level
// ground (as a replay has it), the inputs that, when they fall below zero, made the tyre's drawing explode.
// usage: node harness/wheel77.js PAGE [quick]
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 640, h: 400 }), page = H.page, quick = process.argv[3] === 'quick';
  await page.waitForFunction(() => typeof generateStage === 'function' && typeof stepCar === 'function' && typeof CARS !== 'undefined', { timeout: 240000 });
  await new Promise(r => setTimeout(r, 1500));
  const out = await page.evaluate(quick => {
    const res = [], R2 = v => Math.round(v * 100) / 100;
    const rnd0 = Math.random; let seed = 777; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    try {
      const TYPES = quick ? ['cedar', 'fast'] : ['cedar', 'fast', 'mountain', 'hedges', 'twisty'];
      for (const type of TYPES) {
        const T0 = generateStage('77' + type, { type }), T = dressRoad(T0, { time: 'midday', wx: 'clear', wet: 0 }, REGIONS[T0.type.id] || REGIONS.fast, 12);
        // a stretch fairly straight, its drain on both sides as the type has it
        let i0 = Math.floor(T.pts.length * 0.3); for (let i = i0; i < T.pts.length - 40; i++) { const a = T.pts[i], b = T.pts[i + 20]; if (Math.abs(wrapAngle(b.h - a.h)) < 0.05 && !a.kerb && a.dw > 0) { i0 = i; break; } }
        const p = T.pts[i0];
        for (const car of [0, 3]) for (const off of [-1, 0, 1]) for (const mode of quick ? ['drive', 'slide'] : ['drive', 'slide', 'crash']) for (const ft of [false, true]) {
          if (quick && (ft || car)) continue;
          const S = CARS[car]; if (!S) continue; const c = makeCar(S, T, i0), side = 1; // (to the right of the road)
          const lat = p.w / 2 + (p.sh || 0.4) - 0.2; c.x = p.x + Math.cos(p.h) * side * lat; c.z = p.z - Math.sin(p.h) * side * lat;
          const yaw = mode === 'drive' ? 0.3 : mode === 'crash' ? 0.6 : 1.3; c.psi = p.h + side * yaw; c.Q = null; c._sync = null; c.u = mode === 'drive' ? 16 : mode === 'crash' ? 26 : 3; c.v = mode === 'slide' ? -side * 12 : 0; c.r = 0;
          settleCar(c, S, T); c.dmg = newDamage('real'); if (off >= 0) c.dmg.w[side > 0 ? 1 : 0].off = 1; if (off > 0) c.dmg.w[side > 0 ? 3 : 2].off = 1; // (the right-hand wheels, nearest the drain)
          bodySync(c);
          const K = carSetup(S), m = K.m, g = 9.81, dt = 1 / 240, N = 240 * 3; let v0 = Math.hypot(c.V[0], c.V[1], c.V[2]), vMax = v0, up = 0, wMax = 0, fzMax = 0, bad = null, eMax = 0, eAt = -1, hLive = 9, hRep = 9, worst = null;
          const E = () => 0.5 * m * (c.V[0] * c.V[0] + c.V[1] * c.V[1] + c.V[2] * c.V[2]) + m * g * c.yb;
          let e0 = E();
          for (let k = 0; k < N; k++) {
            const L0 = c.w.map(w => w.L); stepCar(c, S, { steer: mode !== 'slide' ? -side * 0.25 : 0, throttle: mode !== 'slide' ? 0.4 : 0, brake: 0, hand: 0, clutch: 0 }, dt, T, { ft });
            const sp = Math.hypot(c.V[0], c.V[1], c.V[2]), e1 = E(), de = (e1 - e0) / m; e0 = e1;
            if (!isFinite(sp) || !isFinite(c.yb)) { bad = 'not finite at step ' + k; break; }
            if (sp > vMax) vMax = sp; if (de > eMax) { eMax = de; eAt = k; worst = c.w.map((w, i) => ({ i, Fz: Math.round(w.Fz), pen: R2(w.pen || 0), Rw: R2(w.Rw || 0), dL: R2((w.L || 0) - (L0[i] || 0)), comp: R2(w.comp || 0), n: w.n ? w.n.map(R2) : null, g: R2(w.g || 0), surf: w.surf, off: c.dmg.w[i].off })); }
            const gy = surfaceY(T, locate(T, c.x, c.z, c.hint), c.x, c.z); up = Math.max(up, c.yb - gy); wMax = Math.max(wMax, Math.hypot(c.Wv[0], c.Wv[1], c.Wv[2]));
            for (let i = 0; i < 4; i++) { const w = c.w[i]; if (w.Fz > fzMax) fzMax = w.Fz; if (!w.C || !w.n || c.dmg.w[i].off) continue;
              const hl = (w.C[0] - w.x) * w.n[0] + (w.C[1] - w.g) * w.n[1] + (w.C[2] - w.z) * w.n[2], hr = w.C[1] - w.g; if (w.Fz > 0) { hLive = Math.min(hLive, hl); hRep = Math.min(hRep, hr); } }
          }
          const wi = locate(T, c.x, c.z, c.hint); res.push({ type, car: S.id, off, mode, ft, lat: R2(wi.lat), lost: c.dmg.w.map(w => w.off ? 1 : 0).join(''), v0: R2(v0), vMax: R2(vMax), gain: R2(vMax - v0), up: R2(up), wMax: R2(wMax), fzMaxKN: R2(fzMax / 1000), eJump: R2(eMax), eAt, hLive: R2(hLive), hRep: R2(hRep), bad, worst: eMax > 20 ? worst : null });
        }
      }
    } finally { Math.random = rnd0; }
    return res;
  }, quick);
  for (const r of out) console.log(JSON.stringify(r));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
