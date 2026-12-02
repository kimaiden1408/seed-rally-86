// Round 68: as fm63phys, the steady circle read only while the car's body slips less than 8 degrees (a spin's yaw is not
// cornering): each speed's [km/h, the most lateral g held, the body's slip there in degrees, the steering at which it spun or null].
// Round 63: a build of the single-seater (env BUILD: {cls} a class, {b} choices over it) measured as round 62's car was -
// braking from nine tenths of its top speed, its tyres at their rubber's own working temperature.
// Round 62: the single-seater's figures on a level plane (the game's physics, stepCar, on the ground made flat: surfaceY
// and roadSurfY answer a plane; a real course only places the car): from rest flat out, the shifts left to the gearbox
// (times to 100, 200 and 300 km/h, top speed and where it levels off, the revs and gear, the wheels' slip, the coolant's
// temperature); braking flat out from the top speed (the most deceleration, the distance to 100 and to rest, wheels
// locked); and on a steady circle at speeds from 60 to 250 km/h, the most lateral acceleration it holds.
// node harness/fm63phys.js   env PAGE (default work/site63/index.html), CAR (default ballista_v10), PACK (gp)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site68/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', (process.env.PACK || 'gp') + '.json'), 'utf8');
  const BUILD = process.env.BUILD ? JSON.parse(process.env.BUILD) : null;
  const R = await H.page.evaluate((txt, id, BUILD) => {
    COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const p0 = T.pts[T.startIdx + 5], Y0 = p0.y, orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, hedgeDrag, surfMix };
    surfaceY = function () { return Y0; }; roadSurfY = function () { return Y0; }; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; hedgeDrag = () => {}; // (nothing beside the plane to strike)
    const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); }; // (and all of it dry tarmac, as the road's middle)
    let S0 = CARS.find(q => q.id === id); if (BUILD) { let B = cuClean(cuStockBuild(S0)); if (BUILD.cls) B = fm63Class(B, BUILD.cls); if (BUILD.b) B = cuClean(Object.assign({}, B, BUILD.b)); S0 = cuRegister('cu_phys63', B, true); if (!S0) throw new Error('no build'); }
    const env = { surface: 'tarmac', air: 20, wet: 0, lay: null, safari: false }, su = setupRec(S0, env), S = setupSpec(S0, su, env);
    const WARM = S.tyDesign && typeof TY61_RUB !== 'undefined' && TY61_RUB[S.tyDesign[1].rub] && TY61_RUB[S.tyDesign[1].rub].Topt || 85;
    const out = { spec: { warm: WARM, hp: Math.round(Math.max(...Array.from({ length: 80 }, (_, i) => { const r = 1000 + i * 250; return r <= S.redline ? engineTorque(S, r, 1) * r / 7127 : 0; }))), red: S.redline, wb: S.wb, lever: S.lever, drive: S.driveType || S.drive, mass: S.mass, R: S.tyRAx, comp: S.tyreC && S.tyreC.name, aero: S.aero, gears: S.gears, final: S.final } };
    const dt = 1 / 240, g = 9.81;
    const mkCar = (u, warm) => { const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h; c.u = u; for (const w of c.w) w.omega = u / wheelOf(S).R;
      if (warm) for (const ty of c.tyre) { ty.T = warm; if (ty.Ts) ty.Ts.fill(warm); if (ty.Tb) ty.Tb.fill ? ty.Tb.fill(warm) : 0; } return c; };
    try {
      // ---- from rest, flat out ----
      { const c = mkCar(0, WARM), A = { t100: null, t200: null, t300: null }, log = []; let vmax = 0, tv = 0, slipMax = 0, Tc = [], gearAt = [];
        let thr = 1, st = 0;
        for (let t = 0; t < 60; t += dt) { const srr = c.u > 2 ? c.w[2].omega * (S.tyRAx ? S.tyRAx[1] : wheelOf(S).R) / c.u - 1 : 0; thr = clamp(thr + (srr > 0.12 ? -6 : 3) * dt, 0.05, 1); // (a driver's foot: no more wheelspin than about 12%)
          st = clamp(-wrapAngle(c.psi - p0.h) * 2 - (c.r || 0) * 0.3, -0.2, 0.2); // (and hands: the car kept pointing down the plane)
          stepCar(c, S, { steer: st, throttle: thr, brake: 0, handbrake: false, auto: true }, dt, T, {}); const v = Math.hypot(c.u, c.v) * 3.6;
          if (!isFinite(v)) { out.nan = 'accel ' + t; break; }
          if (A.t100 == null && v >= 100) A.t100 = +t.toFixed(2); if (A.t200 == null && v >= 200) A.t200 = +t.toFixed(2); if (A.t300 == null && v >= 300) A.t300 = +t.toFixed(2);
          if (v > vmax + 0.05) { vmax = v; tv = t; } const sr = c.w[2].omega * (S.tyRAx ? S.tyRAx[1] : wheelOf(S).R) / Math.max(1, c.u) - 1; if (c.u > 3) slipMax = Math.max(slipMax, sr);
          if (Math.round(t * 240) % 480 === 0) log.push([Math.round(t), Math.round(v), c.gear, Math.round(c.rpm), c.es ? Math.round(c.es.Tc) : null, +thr.toFixed(2), +wrapAngle(c.psi - p0.h).toFixed(2)]); }
        out.accel = Object.assign(A, { vmax: Math.round(vmax), tVmax: +tv.toFixed(1), slipMax: +slipMax.toFixed(3), log }); }
      // ---- braking flat out from 300 km/h (tyres and brakes warm) ----
      { const V0 = Math.min(300, Math.round(out.accel.vmax * 0.9 / 10) * 10), c = mkCar(V0 / 3.6, WARM); out.V0 = V0; let t = 0, dmax = 0, d = 0, d100 = null, lock = 0, aw = [], bp = 1; const v0 = V0 / 3.6;
        for (; t < 15; t += dt) { const u0 = c.u, lk = c.w.some(w => Math.abs(w.omega) * 0.33 < c.u * 0.85); bp = clamp(bp + (lk ? -8 : 4) * dt, 0.2, 1); // (a driver's foot: off the pedal as a wheel locks)
          const st = clamp(-wrapAngle(c.psi - p0.h) * 2 - (c.r || 0) * 0.3, -0.2, 0.2); stepCar(c, S, { steer: st, throttle: 0, brake: bp, handbrake: false, auto: true }, dt, T, {}); aw.push((u0 - c.u) / dt / g); if (aw.length > 24) aw.shift(); const a = aw.reduce((x, y) => x + y, 0) / aw.length; d += c.u * dt; if (c.u > 5 && aw.length === 24) dmax = Math.max(dmax, a);
          if (d100 == null && c.u * 3.6 <= 100) d100 = +d.toFixed(1); if (c.w.some(w => Math.abs(w.omega) < 0.5) && c.u > 5) lock++; if (c.u < 0.3) break; }
        out.brake = { from: out.V0, gMax: +dmax.toFixed(2), d100, dStop: +d.toFixed(1), tStop: +t.toFixed(2), lockedSteps: lock }; }
      // ---- steady circles: the steering raised slowly at a held speed until the car will turn no tighter ----
      out.circle = [];
      for (const kmh of [60, 100, 150, 200, 250].filter(k => k < out.accel.vmax * 0.92)) { const c = mkCar(kmh / 3.6, WARM), v0 = kmh / 3.6; let steer = 0, aMax = 0, aW = [], spun = null, bAt = 0;
        for (let t = 0; t < 14; t += dt) { steer = Math.min(1, t / 14); const sp = Math.hypot(c.u, c.v), thr = clamp((v0 - sp) * 0.5 + 0.25, 0, 1), br = sp > v0 + 1 ? 0.2 : 0;
          stepCar(c, S, { steer: steer * 0.6, throttle: thr, brake: br, handbrake: false, auto: true }, dt, T, {}); const lat = Math.abs(c.r || 0) * sp / g, beta = Math.atan2(Math.abs(c.v), Math.abs(c.u)); if (beta > 0.5 && spun == null) spun = +(steer * 0.6).toFixed(2); aW.push(beta < 0.14 ? lat : -1); if (aW.length > 120) aW.shift(); if (aW.length === 120 && Math.abs(sp - v0) < 4 && Math.min(...aW) >= 0) { const m = aW.reduce((x, y) => x + y, 0) / 120; if (m > aMax) { aMax = m; bAt = beta; } }
          if (!isFinite(sp)) { out.nan = 'circle ' + kmh; break; } }
        out.circle.push([kmh, +aMax.toFixed(2), +(bAt * 57.3).toFixed(1), spun]); }
    } finally { surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; hedgeDrag = orig.hedgeDrag; surfMix = orig.surfMix; }
    return out; }, txt, process.env.CAR || 'ballista_v10', BUILD);
  console.log(JSON.stringify(R)); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})().catch(e => { console.error(e); process.exit(1); });
