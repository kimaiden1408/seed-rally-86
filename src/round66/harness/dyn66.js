// Round 66: the cars driven on the game's own physics (stepCar) on a level plane of dry tarmac (as cool65's plane), with
// the parts' air (AE66.on) or the old sum (off):
//  top:  flat out from a standstill, the gearbox on its automatic shifts: the speed reached, the time to it, the ride
//        heights and pitch at speed, the downforce and drag as areas; then a coast from top speed in neutral
//  wind: at a speed, held straight by a steering hand on the heading, a crosswind (WIND m/s from the side, gusting as the
//        stage's wind does): how far it pushes the car across and the steering it takes
//  tow:  two of a car flat out on the plane, one starting GAP m behind the other at a speed: the gap over time, with the
//        wakes (AE66.on true) and without (AE66.on 'solo')
// node harness/dyn66.js MODE OUT.json   env PAGE, CARS (JSON ids), SECS, U (km/h), WIND, GAP, OFF (1: the old sum)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const MODE = process.argv[2] || 'top', OUT = process.argv[3] || 'work/r66/results/dyn_' + MODE + '.json', PAGE = process.env.PAGE || 'work/site66/index.html';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof stepCar === 'function' && typeof rwStageOf === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', 'gp.json'), 'utf8');
  const O = { mode: MODE, cars: JSON.parse(process.env.CARS || '["ardent_5t","ballista_v10"]'), secs: +(process.env.SECS || 70), U: +(process.env.U || 150), wind: +(process.env.WIND || 12), gap: +(process.env.GAP || 12), modes: JSON.parse(process.env.MODES || '[true,false]') };
  const R = await H.page.evaluate((txt, O) => {
    const out = { mode: O.mode, rows: [], errs: [] }, r3 = v => Math.round(v * 1000) / 1000;
    COND.time = 'midday'; COND.wx = 'clear'; const T = rwStageOf(rwPackIn(txt)); rwUseStage(T); T.air = 20;
    const p0 = T.pts[T.startIdx + 5], Y0 = p0.y, orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, surfMix, hedgeDrag };
    surfaceY = () => Y0; roadSurfY = () => Y0; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; hedgeDrag = () => {};
    const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); };
    const spec = id => { let S0 = CARS.find(q => q.id === id); if (!S0 && /^vee|^f3/.test(id)) { const B = fm63Class(cuClean(cuStockBuild(CARS.find(q => q.id === 'ballista_v10'))), id.replace(/\d+$/, m => m)); S0 = cuRegister('cu_dyn66' + id, B, true); }
      const env = { surface: 'tarmac', air: 20, wet: 0, lay: null, safari: false }; return setupSpec(S0, setupRec(S0, env), env); };
    const dt = 1 / 240;
    // (a hand on the wheel: back to the heading it started on and the line it started along)
    const hand = (c, h0, x0, z0) => { const e = Math.atan2(Math.sin(c.psi - h0), Math.cos(c.psi - h0)), lat = (c.x - x0) * Math.cos(h0) - (c.z - z0) * Math.sin(h0); return clamp(-2.2 * e - 0.05 * lat - 0.25 * (c.Wv ? c.Wv[1] : 0), -1, 1); };
    const heights = (c, S) => { const sh = ae66Sheet(S), M = bodyAxes(c.Q, new Array(9)), o = {}; for (const p of sh.C) if (/^(bodyF|bodyR|floor|frontWing|chinLip|f2Splitter)$/.test(p.nm)) o[p.nm] = r3(c.yb + M[1] * p.x + M[4] * p.y + M[7] * p.z - Y0); o.pitch = r3(Math.asin(clamp(M[7], -1, 1)) * 180 / Math.PI); return o; };
    try {
      for (const id of O.cars) for (const on of O.modes) { AE66.on = on; const S = spec(id), row = { id, on, err: null };
        try {
          if (O.mode === 'top') { const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h; c.u = 0; const h0 = c.psi, x0 = c.x, z0 = c.z;
            let t = 0, vmax = 0, t200 = null, t100 = null, log = [];
            for (; t < O.secs; t += dt) { stepCar(c, S, { steer: hand(c, h0, x0, z0), throttle: 1, brake: 0, handbrake: false, auto: true }, dt, T, {}); const v = Math.hypot(c.V[0], c.V[2]) * 3.6;
              if (v > vmax) vmax = v; if (t100 == null && v >= 100) t100 = t; if (t200 == null && v >= 200) t200 = t; if (Math.abs(t % 5) < dt) log.push([Math.round(t), Math.round(v)]); if (!isFinite(c.x)) { row.err = 'nan'; break; } }
            row.vmax = Math.round(vmax * 10) / 10; row.t100 = t100 && r3(t100); row.t200 = t200 && r3(t200); row.h = heights(c, S); row.st = c.ae66 ? { cd: r3(c.ae66.cd), cl: r3(c.ae66.cl), clF: r3(c.ae66.clF) } : null; row.log = log;
            // (the coast: neutral, the brakes off, 15 s)
            const v0 = Math.hypot(c.V[0], c.V[2]); c.gear = 0; for (let k = 0; k < 15 / dt; k++) stepCar(c, S, { steer: hand(c, h0, x0, z0), throttle: 0, brake: 0, handbrake: false, auto: false }, dt, T, {});
            row.coast = [Math.round(v0 * 36) / 10, Math.round(Math.hypot(c.V[0], c.V[2]) * 36) / 10]; }
          if (O.mode === 'wind') { const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h; const h0 = c.psi, x0 = c.x, z0 = c.z, U = O.U / 3.6;
            c.V[0] = Math.sin(h0) * U; c.V[2] = Math.cos(h0) * U; for (const wh of c.w) wh.omega = U / wheelOf(S).R;
            const hold = { v: U }; let maxLat = 0, sumSt = 0, n = 0, yawMax = 0;
            T.windV = null; for (let k = 0; k < 3 / dt; k++) stepCar(c, S, { steer: hand(c, h0, x0, z0), throttle: clamp((U - Math.hypot(c.V[0], c.V[2])) * 0.4 + 0.3, 0, 1), brake: 0, handbrake: false, auto: true }, dt, T, {});
            const cx = c.x, cz = c.z; T.windV = [Math.cos(h0) * O.wind, -Math.sin(h0) * O.wind]; T.windG = 1; // (from the car's side)
            for (let k = 0; k < 8 / dt; k++) { const st = hand(c, h0, cx, cz) * 0 + 0; const inp = { steer: 0, throttle: clamp((U - Math.hypot(c.V[0], c.V[2])) * 0.4 + 0.3, 0, 1), brake: 0, handbrake: false, auto: true };
              stepCar(c, S, inp, dt, T, {}); const lat = (c.x - cx) * Math.cos(h0) - (c.z - cz) * Math.sin(h0); maxLat = Math.max(maxLat, Math.abs(lat)); yawMax = Math.max(yawMax, Math.abs(Math.atan2(Math.sin(c.psi - h0), Math.cos(c.psi - h0)))); }
            row.free = { lat: r3((c.x - cx) * Math.cos(h0) - (c.z - cz) * Math.sin(h0)), yaw: r3(Math.atan2(Math.sin(c.psi - h0), Math.cos(c.psi - h0)) * 180 / Math.PI), maxLat: r3(maxLat), yawMax: r3(yawMax * 180 / Math.PI) };
            T.windV = null; }
          if (O.mode === 'tow') { const U = O.U / 3.6, mk = (dz) => { const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h; c.x += Math.sin(p0.h) * dz; c.z += Math.cos(p0.h) * dz; c.V[0] = Math.sin(p0.h) * U; c.V[2] = Math.cos(p0.h) * U; for (const wh of c.w) wh.omega = U / wheelOf(S).R; return c; };
            const sh = ae66Sheet(S), lead = mk(O.gap + sh.L), foll = mk(0), h0 = p0.h, x0 = foll.x, z0 = foll.z, px = c => ({ x: c.x, yb: c.yb, z: c.z, M: bodyAxes(c.Q, new Array(9)), V: c.V, W: c.Wv, S, m: S.mass });
            const PL = px(lead), PF = px(foll); foll.rivals = [PL]; lead.rivals = [PF]; const log = [];
            for (let t = 0; t < O.secs; t += dt) { for (const [c, P] of [[lead, PL], [foll, PF]]) { P.x = c.x; P.yb = c.yb; P.z = c.z; bodyAxes(c.Q, P.M); }
              stepCar(lead, S, { steer: hand(lead, h0, x0, z0), throttle: 1, brake: 0, handbrake: false, auto: true }, dt, T, {}); stepCar(foll, S, { steer: hand(foll, h0, x0, z0), throttle: 1, brake: 0, handbrake: false, auto: true }, dt, T, {});
              if (Math.abs(t % 1) < dt) { const along = (lead.x - foll.x) * Math.sin(h0) + (lead.z - foll.z) * Math.cos(h0); log.push([Math.round(t), r3(along - sh.L), Math.round(Math.hypot(lead.V[0], lead.V[2]) * 36) / 10, Math.round(Math.hypot(foll.V[0], foll.V[2]) * 36) / 10, foll.ae66 ? r3(foll.ae66.dr) : null, foll.ae66 ? r3(foll.ae66.dl) : null]); }
              const along = (lead.x - foll.x) * Math.sin(h0) + (lead.z - foll.z) * Math.cos(h0); if (along - sh.L < 0.4) { log.push(['caught', r3(t)]); break; } }
            row.log = log; }
        } catch (e) { row.err = String(e && e.stack || e).slice(0, 400); }
        out.rows.push(row); }
    } finally { AE66.on = true; surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; surfMix = orig.surfMix; hedgeDrag = orig.hedgeDrag; }
    return out;
  }, txt, O);
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  for (const r of R.rows) console.log(JSON.stringify(r).slice(0, 700));
  console.log('errs', JSON.stringify(R.errs), 'page errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
