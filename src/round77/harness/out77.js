// Round 77: a wide random search for the launch: cars dropped at random near the road's edge of many stage types -
// random place across the road (from the road to beyond the drain), heading, speed, slide and spin, wheels lost, flat or
// off the rim at random, the classic or the flexible-ring tyre - and stepped 2 s as the game steps them, a wheel torn
// off as it reaches the drain in a share of the runs. Flags a run where the energy (moving, turning, height) jumps in one
// step by more than an engine could give, the body rises faster than 6 m/s, or the speed grows by 5 m/s; prints the
// worst runs with what each wheel was doing at the worst step.
// usage: node harness/wheel77c.js PAGE N(per type) [types,comma] [seed]
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 640, h: 400 }), page = H.page, N = +process.argv[3] || 100;
  page.on('console', m => { const t = m.text(); if (t.startsWith('P77')) process.stderr.write(t + '\n'); });
  const TYPES = (process.argv[4] || 'cedar,mountain,alpine,coast,sweep,fast,twisty,forest,hedges,redearth,savanna,arctic').split(','), SEED = +process.argv[5] || 1, TR = process.env.TRACE || ''; // (TRACE=type:n - every step of that run)
  await page.waitForFunction(() => typeof generateStage === 'function' && typeof stepCar === 'function' && typeof CARS !== 'undefined', { timeout: 240000 });
  await new Promise(r => setTimeout(r, 1500));
  await page.evaluate(k => { window.__K0 = k[0]; window.__K1 = k[1]; }, (process.env.KWIN || '0,0').split(',').map(Number));
  const out = await page.evaluate((TYPES, N, SEED, TR, PROG) => {
    const res = [], R2 = v => Math.round(v * 100) / 100, R3 = v => Math.round(v * 1000) / 1000;
    let s1 = SEED * 7919 + 13; const rr = () => { s1 = (s1 * 48271) % 2147483647; return s1 / 2147483647; }, ru = (a, b) => a + (b - a) * rr();
    const rnd0 = Math.random; let seed = 777 + SEED; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    let runs = 0, flagged = 0, t0 = performance.now();
    try {
      for (const type of TYPES) {
        const T0 = generateStage('77c' + type + SEED, { type }), T = dressRoad(T0, { time: 'midday', wx: 'clear', wet: 0 }, REGIONS[T0.type.id] || REGIONS.fast, 12); buildGround(T); if (typeof resetStones === 'function') resetStones(T);
        const cand = []; for (let i = T.startIdx + 10; i < T.finishIdx - 10; i += 3) { const a = T.pts[i]; if (a.dw > 0.2 && !a.bridge && !a.ford && !a.kerb) cand.push(i); }
        if (!cand.length) { res.push({ type, err: 'no drains' }); continue; }
        for (let n = 0; n < N; n++) {
          if (PROG) console.log('P77 ' + type + ' ' + n); const i0 = cand[Math.floor(rr() * cand.length)], p = T.pts[i0], S = CARS[[0, 3, 1, 5, 7][Math.floor(rr() * 5)] || 0]; if (!S) continue;
          const K = carSetup(S), m = K.m, Ib = K.Ib || (K.Ib = [K.Ip, K.Izz, K.Ir]);
          const lat0 = locate(T, p.x, p.z, i0).lat, gx = locate(T, p.x + 0.5, p.z, i0).lat - lat0, gz = locate(T, p.x, p.z + 0.5, i0).lat - lat0, gl = Math.hypot(gx, gz), ex = gx / gl, ez = gz / gl;
          const side = rr() < 0.5 ? -1 : 1, latC = side * ru(p.w / 2 + 25, p.w / 2 + 400), yaw = rr() < 0.5 ? ru(-0.4, 0.4) : ru(-Math.PI, Math.PI);
          const c = makeCar(S, T, i0); c.x = p.x + ex * (latC - lat0); c.z = p.z + ez * (latC - lat0); c.psi = p.h + yaw; c.Q = null; c._sync = null; c.u = 0; c.v = 0; c.r = 0; settleCar(c, S, T);
          c.dmg = newDamage('real'); const lost = [], tear = rr() < 0.3;
          for (let k = 0; k < 4; k++) { const q = rr(); if (q < 0.18) { c.dmg.w[k].off = 1; lost.push('o' + k); } else if (q < 0.26) { c.dmg.w[k].flat = 1; lost.push('f' + k); } else if (q < 0.3) { c.dmg.w[k].flat = 1; c.dmg.w[k].deb = 1; lost.push('d' + k); } }
          bodySync(c); c.yb += ru(20, 160); const sp = ru(0, 45), dir = ru(-Math.PI, Math.PI) * (rr() < 0.6 ? 0.25 : 1), vh = c.psi + dir; c.V[0] = Math.sin(vh) * sp; c.V[2] = Math.cos(vh) * sp; c.V[1] = ru(-30, 40); c.Wv[1] = ru(-2, 2);
          const inp = { steer: ru(-1, 1), throttle: rr() < 0.5 ? ru(0, 0.6) : 0, brake: rr() < 0.2 ? ru(0, 1) : 0, hand: 0, clutch: 0 }, ft = rr() < 0.5;
          const E = () => { const V = c.V, W = c.Wv, M = bodyAxes(c.Q, new Array(9)), bx = M[0] * W[0] + M[1] * W[1] + M[2] * W[2], by = M[3] * W[0] + M[4] * W[1] + M[5] * W[2], bz = M[6] * W[0] + M[7] * W[1] + M[8] * W[2];
            return 0.5 * m * (V[0] * V[0] + V[1] * V[1] + V[2] * V[2]) + 0.5 * (Ib[0] * bx * bx + Ib[1] * by * by + Ib[2] * bz * bz) + m * 9.81 * c.yb; };
          const tr = TR === type + ':' + n ? [] : null; if (tr && PROG && !window.__bcW) { window.__bcW = 1; const bc0 = bodyContacts; window.__k77 = -1; bodyContacts = function (c_) { const V0 = c_.V.slice(), W0 = c_.Wv.slice(); const hs = bc0.apply(this, arguments); if (window.__k77 >= +(window.__K0 || 0) && window.__k77 <= +(window.__K1 || 0)) console.log('P77 bc k' + window.__k77 + ' dV ' + c_.V.map((v, i) => (v - V0[i]).toFixed(2)).join(',') + ' dW ' + c_.Wv.map((v, i) => (v - W0[i]).toFixed(2)).join(',') + ' hits ' + JSON.stringify(hs.map(h => [h.kind, h.w77 != null ? 'w' + h.w77 : h.wheel ? 'W' : h.ground ? 'g' : '', +(h.pen || 0).toFixed(3), h.n.map(v => +v.toFixed(2)), +(h.vn0 || 0).toFixed(2), Math.round(h.J || 0)]).slice(0, 12))); return hs; }; } const process_dbg = k => false; let e0 = E(), eMax = 0, eAt = -1, vy = -9, sp0 = Math.hypot(c.V[0], c.V[1], c.V[2]), spMax = sp0, worst = null, bad = null, tore = -1, fz = 0, wMax = 0;
          for (let k = 0; k < 480; k++) {
            if (tear && tore < 0) for (let wi = 0; wi < 4; wi++) { const w = c.w[wi]; if (c.dmg.w[wi].off || !w.x) continue; const la = Math.abs(locate(T, w.x, w.z, c.hint).lat); if (la > p.w / 2 + p.sh + 0.2 * p.dw && la < p.w / 2 + p.sh + 0.8 * p.dw) { c.dmg.w[wi].off = 1; c.dmg.w[wi].broke = 1; tore = k; lost.push('t' + wi); break; } }
            const pre = c.w.map((w, i) => [i, R3(w.pen || 0), Math.round(w.Fz), R3(w.g), R3(w.L), R2(w.Ld), c.dmg.w[i].off ? 1 : 0]); if (tr && PROG && k >= +(window.__K0 || 0) && k <= +(window.__K1 || 0)) console.log('P77 det ' + k + ' ' + JSON.stringify(c.w.map((w, i) => [R3(w.pen || 0), Math.round(w.Fz), R3(w.L), R2(w.Ld), (w.n || []).map(R2), R3(w.ov77 || 0), R2(w.g), w.surf, R2(w.Rw || 0), c.dmg.w[i].off ? 'OFF' : c.dmg.w[i].flat ? 'FLAT' : ''])) + ' V ' + c.V.map(R2) + ' W ' + c.Wv.map(R2)); if (tr && PROG) console.log('P77 step ' + k + ' x ' + c.x.toFixed(2) + ' y ' + c.yb.toFixed(2) + ' z ' + c.z.toFixed(2) + ' V ' + c.V.map(v => v.toFixed(2)).join(',') + ' pen ' + c.w.map(w => (w.pen || 0).toFixed(3)).join(',') + ' Fz ' + c.w.map(w => Math.round(w.Fz)).join(',') + ' ov ' + c.w.map(w => (w.ov77 || 0).toFixed(3)).join(','));
            if (tr) window.__k77 = k; try { stepCar(c, S, inp, 1 / 240, T, { ft }); } catch (er) { bad = 'throw ' + String(er).slice(0, 80) + ' at ' + k; break; }
            const s2 = Math.hypot(c.V[0], c.V[1], c.V[2]); if (!isFinite(s2) || !isFinite(c.yb)) { bad = 'not finite at ' + k; break; }
            const e1 = E(), de = (e1 - e0) / m; e0 = e1; if (s2 > spMax) spMax = s2; if (c.V[1] > vy) vy = c.V[1];
            if (tr && tr.length < 400) { const li = locate(T, c.x, c.z, c.hint), gy = surfaceY(T, li, c.x, c.z); tr.push([k, R2(locate(T, c.x, c.z, c.hint).lat), R2(c.yb - gy), c.V.map(R2).join(','), R2(de), c.w.map(w => [R2(w.pen || 0), Math.round(w.Fz / 1000), R2(w.g), R3(w.L), R2(w.Ld), w.n.map(R2).join(',')].join(' ')).join(' | ')]); }
            const wl = Math.hypot(c.Wv[0], c.Wv[1], c.Wv[2]); if (wl > wMax) wMax = wl; for (const w of c.w) if (w.Fz > fz) fz = w.Fz;
            if (de > eMax) { eMax = de; eAt = k; worst = { pre, post: c.w.map((w, i) => [i, R3(w.pen || 0), Math.round(w.Fz), R3(w.g), R3(w.L), R2(w.Ld), w.n.map(R2), w.surf, R2(w.Rw || 0)]), V: c.V.map(R2), W: c.Wv.map(R2), lat: R2(locate(T, c.x, c.z, c.hint).lat) }; }
          }
          runs++;
          const flag = !!bad || eMax > 3 || vy > 6 || spMax - sp0 > 5;
          if (tr) res.push({ trace: tr });
          if (flag) { flagged++; res.push({ type, n, car: S.id, i0, xs: [R2(p.w), R2(p.sh), R2(p.dw), R2(p.dd), p.dt], latC: R2(latC), yaw: R2(yaw), sp: R2(sp), dir: R2(dir), inp: [R2(inp.steer), R2(inp.throttle), R2(inp.brake)], ft, lost: lost.join(' '), tore, sp0: R2(sp0), spMax: R2(spMax), vyMax: R2(vy), wMax: R2(wMax), fzKN: R2(fz / 1000), eJump: R2(eMax), eAt, bad, worst }); }
        }
      }
    } finally { Math.random = rnd0; }
    res.push({ summary: { runs, flagged, s: Math.round((performance.now() - t0) / 1000) } });
    return res;
  }, TYPES, N, SEED, TR, !!process.env.PROG);
  for (const r of out) console.log(JSON.stringify(r));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
