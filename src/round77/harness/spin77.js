const L = require('./lib46');
(async () => { const H = await L.open(process.argv[2], { w: 480, h: 300 }); const page = H.page;
  await page.waitForFunction(() => typeof generateStage === 'function' && typeof stepCar === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  const r = await page.evaluate((FW) => { window.__fixW = FW; const out = [], T = dressRoad(generateStage('5', { type: 'fast' }), { time: 'midday', wx: 'clear', wet: 0 }, REGIONS.fast, 12);
    for (const id of ['ballista_v10', 'ardent_5t']) for (const W0 of [[2, 3, 1], [6, 8, 4], [10, 14, 8]]) { const S = CARS.find(c => c.id === id), K = carSetup(S), Ib = K.Ib || (K.Ib = [K.Ip, K.Izz, K.Ir]);
      const c = makeCar(S, T, T.startIdx + 20); c.yb += 400; bodySync(c); c.V = [0, 0, 0]; c.Wv = W0.slice(); const dt = 1 / 240;
      const E = () => { const M = bodyAxes(c.Q, new Array(9)), W = c.Wv, bx = M[0] * W[0] + M[1] * W[1] + M[2] * W[2], by = M[3] * W[0] + M[4] * W[1] + M[5] * W[2], bz = M[6] * W[0] + M[7] * W[1] + M[8] * W[2];
        const Lx = M[0] * Ib[0] * bx + M[3] * Ib[1] * by + M[6] * Ib[2] * bz, Ly = M[1] * Ib[0] * bx + M[4] * Ib[1] * by + M[7] * Ib[2] * bz, Lz = M[2] * Ib[0] * bx + M[5] * Ib[1] * by + M[8] * Ib[2] * bz;
        return [0.5 * (Ib[0] * bx * bx + Ib[1] * by * by + Ib[2] * bz * bz), Math.hypot(Lx, Ly, Lz), Math.hypot(W[0], W[1], W[2])]; };
      const e0 = E(); let eMax = e0[0];
      const sv = AE66.on; AE66.on = false; // (no air: a free tumble)
      let bad = null; for (let k = 0; k < 240 * 1.0; k++) { if (!isFinite(c.Wv[0] + c.Wv[1] + c.Wv[2]) || Math.hypot(...c.Wv) > 1e4) { bad = k; break; } c.yb = Math.max(c.yb, T.pts[T.startIdx + 20].y + 300); c.V = [0, 0, 0]; stepCar(c, S, { steer: 0, throttle: 0, brake: 0, hand: 0, clutch: 0 }, dt, T, {}); if (window.__fixW) for (let i = 0; i < 4; i++) { c.w[i].L = K.W[i].lst; c.w[i].Ld = 0; } const e = E(); if (e[0] > eMax) eMax = e[0]; }
      AE66.on = sv; const e1 = E();
      out.push({ bad, car: id, W0, E0: Math.round(e0[0]), L0: Math.round(e0[1]), E1: Math.round(e1[0]), L1: Math.round(e1[1]), Emax: Math.round(eMax), w1: +e1[2].toFixed(1) }); }
    return out; }, !!process.env.FIXW);
  for (const l of r) console.log(JSON.stringify(l)); await H.close(); process.exit(0); })();
