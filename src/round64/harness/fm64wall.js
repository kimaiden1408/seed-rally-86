// Round 64: the single-seater against a wall, on a level plane (the game's physics, stepCar, damage on): a straight wall
// set across its path at an angle, met at a speed; at the first touch, how far the nearest corner of the nearest tyre's
// footprint is from the wall (nought if the wall meets the tyre itself), which wheel took the blow, and what became of
// its corner (arm, broken, torn off) and the car; and its boxes for trees, posts and other cars, with points in the air
// beside the nose and between the wheels that struck things before.
// node harness/fm64wall.js [PAGE]
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site64/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof shellOf === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', 'gp.json'), 'utf8');
  const R = await H.page.evaluate((txt) => {
    COND.time = 'midday'; COND.wx = 'clear'; const K0 = rwPackIn(txt), T = rwStageOf(K0); rwUseStage(T);
    const p0 = T.pts[T.startIdx + 5], Y0 = p0.y, orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, hedgeDrag, surfMix };
    surfaceY = function () { return Y0; }; roadSurfY = function () { return Y0; }; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; hedgeDrag = () => {};
    const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); };
    const out = { runs: [] };
    try {
      const S0 = CARS.find(q => q.id === 'ballista_v10'), env = { surface: 'tarmac', air: 20, wet: 0, lay: null, safari: false }, S = setupSpec(S0, setupRec(S0, env), env), dt = 1 / 240, K = carSetup(S), sh = shellOf(S);
      out.boxes = sh.boxes.map(b => ({ x: [+b[0].toFixed(2), +b[3].toFixed(2)], z: [+b[2].toFixed(2), +b[5].toFixed(2)], y: [+(b[1] + sh.hc).toFixed(2), +(b[4] + sh.hc).toFixed(2)], cw: b.cw != null ? b.cw : undefined }));
      const inBox = (x, y, z) => sh.boxes.some(b => x >= b[0] && x <= b[3] && y - sh.hc >= b[1] && y - sh.hc <= b[4] && z >= b[2] && z <= b[5]), aF = S.wb * (1 - S.wf);
      out.air = { besideNose: inBox(0.85, 0.3, aF + 0.6), betweenWheels: inBox(0.9, 0.3, aF - 1.0), frontWheel: inBox(K.W[0].lx, 0.3, K.W[0].lz), sidepod: inBox(0.6, 0.3, aF - 1.6), wingTip: inBox(0.65, 0.15, aF + 0.7) };
      const Q = typeof fm63P === 'function' ? fm63P(S) : { tyF: { D: 0.648, W: 0.292 }, tyR: { D: 0.66, W: 0.381 } };
      for (const [kmh, deg] of [[40, 15], [60, 20], [80, 25], [100, 35], [60, 90]]) {
        barrierAt = () => null; const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('real'); initTyres(c, T, S, 0); c.psi = p0.h; c.u = kmh / 3.6; for (const w of c.w) w.omega = c.u / wheelOf(S).R;
        // (its heading on the plane, from where it goes)
        const x0 = c.x, z0 = c.z; for (let t = 0; t < 0.4; t += dt) stepCar(c, S, { steer: 0, throttle: 0.2, brake: 0, handbrake: false, auto: true }, dt, T, {});
        let fx = c.x - x0, fz = c.z - z0; const fl = Math.hypot(fx, fz); fx /= fl; fz /= fl; const lx = -fz, lz = fx, a = deg * Math.PI / 180;
        // (a wall on its left, its face turned a degrees toward the car's path; 90: square across it. n: out of the wall, toward the car)
        const nx = -lx * Math.cos(a) - fx * Math.sin(a), nz = -lz * Math.cos(a) - fz * Math.sin(a), wx = c.x + lx * 2.2 + fx * 3, wz = c.z + lz * 2.2 + fz * 3;
        const dW = (x, z) => (x - wx) * nx + (z - wz) * nz; let first = null;
        barrierAt = function (T2, info, x, z, y, rad) { const d = dW(x, z) - (rad || 0); if (d >= 0 || d < -1.5) return null; return { n: [nx, 0, nz], pen: -d, kind: 'wall', e: 0.12, mu: 0.5 }; };
        const news0 = c.dmg.news ? c.dmg.news.length : 0, vn0 = (kmh / 3.6) * Math.sin(a); let tHit = null, gap = null, who = null;
        for (let t = 0; t < 4; t += dt) { const vx0 = c.V ? c.V[0] : 0, vz0 = c.V ? c.V[2] : 0;
          // (where each tyre's footprint is before the step: the nearest corner of any to the wall)
          let m = 1e9, wi = -1; c.w.forEach((wh, i) => { if (!wh.C) return; const Ty = i < 2 ? Q.tyF : Q.tyR, R = Ty.D / 2, hw = Ty.W / 2;
            for (const s of [-1, 1]) for (const q of [-1, 1]) { const d = dW(wh.C[0] + s * R * fx + q * hw * lx, wh.C[2] + s * R * fz + q * hw * lz); if (d < m) { m = d; wi = i; } } });
          stepCar(c, S, { steer: 0, throttle: 0.15, brake: 0, handbrake: false, auto: true }, dt, T, {});
          // (the first blow: the first step the wall changes the car's motion toward it)
          if (tHit == null && c.V) { const dvn = (c.V[0] - vx0) * nx + (c.V[2] - vz0) * nz; if (dvn > 0.15) { tHit = +t.toFixed(3); gap = +m.toFixed(3); who = wi; } }
          if (!isFinite(c.u)) { out.nan = kmh + '@' + deg; break; } }
        const D = c.dmg; out.runs.push({ kmh, deg, vn: +vn0.toFixed(1), tHit, tyreGapAtFirstBlow: gap, nearest: who, w: D.w.map(w => ({ arm: +w.arm.toFixed(2), broke: w.broke || 0, off: w.off || 0, toe: +w.toe.toFixed(3) })), news: (D.news || []).slice(news0).map(n => typeof n === 'string' ? n : n.t || n.text || JSON.stringify(n)).slice(0, 6), dead: D.dead || null, kmhAfter: Math.round(Math.hypot(c.u, c.v) * 3.6) });
      }
    } catch (e) { out.err = String(e && e.stack || e).slice(0, 500); }
    finally { surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; hedgeDrag = orig.hedgeDrag; surfMix = orig.surfMix; }
    return out; }, txt);
  console.log(JSON.stringify(R.boxes)); console.log(JSON.stringify(R.air)); for (const r of R.runs || []) console.log(JSON.stringify(r)); console.log(R.err || '', R.nan || '', 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 3)));
  fs.writeFileSync('work/r64/results/wall_' + (PAGE.includes('63') ? '63' : '64') + '.json', JSON.stringify(R, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
