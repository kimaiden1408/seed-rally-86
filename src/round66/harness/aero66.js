// Round 66: each car's aero sheet and how its parts answer the air, on the game's own code (ae66Sheet, ae66Step).
//  sheet: every car's parts (and the stock builds of the Workshop's single-seater classes), their sums against its figures
//  rest:  each car standing on a level plane: its parts' heights over the road against the heights they were drawn at
//  probe: the forces of a car's parts in set states, through ae66Step with a push that sums them (no stepping):
//         yaw sweeps, pitch and ride height sweeps, a crosswind
//  draft: a car following another (the same or another) at set gaps on a straight, both at a speed: the follower's drag,
//         downforce and each axle's, the leader's, against each alone; side by side at set gaps
// node harness/aero66.js MODE OUT.json   env PAGE, CARS (JSON list of ids, or of [id, leaderId]), U (m/s), GAPS (JSON)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const MODE = process.argv[2] || 'sheet', OUT = process.argv[3] || 'work/r66/results/aero_' + MODE + '.json', PAGE = process.env.PAGE || 'work/site66/index.html';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof stepCar === 'function' && typeof carSetup === 'function' && typeof rwStageOf === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const O = { mode: MODE, cars: JSON.parse(process.env.CARS || 'null'), U: +(process.env.U || 45), gaps: JSON.parse(process.env.GAPS || '[0.3,1,2.2,4.5,9,18,36,90]'), wind: +(process.env.WIND || 10) };
  const R = await H.page.evaluate(async (O) => {
    const out = { mode: O.mode, rows: [], errs: [] };
    const specs = () => { const L = CARS.filter(S => !(O.cars && !O.cars.some(x => (Array.isArray(x) ? x[0] : x) === S.id))); const extra = [];
      if (!O.cars || O.cars.some(x => /^vee|^fm_/.test(Array.isArray(x) ? x[0] : x))) { const S0 = CARS.find(q => q.id === 'ballista_v10'); for (const cls of ['vee', 'f3', 'f3000']) { try { const B = fm63Class(cuClean(cuStockBuild(S0)), cls); const S = cuRegister('cu_ae66' + cls, B, true); if (S) extra.push(S); } catch (e) { out.errs.push(cls + ': ' + e); } } }
      return L.concat(extra); };
    const r3 = v => Math.round(v * 1000) / 1000;
    // a car standing level on the road at its ride height, moving at V (world), its wheels' ground at y = 0
    const mkCar = (S, x, z, psi, U) => { const K = carSetup(S), c = { x, y: K.sp.hcg, yb: K.sp.hcg, z, psi, Q: quatOf(psi, 0, 0), V: [Math.sin(psi) * U, 0, Math.cos(psi) * U], Wv: [0, 0, 0], w: K.W.map(G => ({ g: 0 })), hint: 0, rivals: null };
      return { c, K }; };
    const T0 = { rho: 1.2, pts: [{ x: 0, z: 0 }] }, K0h = S => carSetup(S).sp.hcg;
    const forces = (S, c, K, T, dt, keep) => { const M = bodyAxes(c.Q, new Array(9)); const A = { FX: 0, FY: 0, FZ: 0, TX: 0, TY: 0, TZ: 0 };
      const push = (fx, fy, fz, rx, ry, rz) => { A.FX += fx; A.FY += fy; A.FZ += fz; A.TX += ry * fz - rz * fy; A.TY += rz * fx - rx * fz; A.TZ += rx * fy - ry * fx; };
      ae66Step(c, S, K, M, c.V, c.Wv, T, { i: 0 }, keep ? keep.DR : null, dt || 1 / 60, push);
      // (in the body's axes: along, across, up; the turns about the centre of gravity: pitch (about the side axis), yaw, roll)
      const fF = A.FX * M[6] + A.FY * M[7] + A.FZ * M[8], fL = A.FX * M[0] + A.FY * M[1] + A.FZ * M[2], fE = A.FX * M[3] + A.FY * M[4] + A.FZ * M[5];
      const tL = A.TX * M[0] + A.TY * M[1] + A.TZ * M[2], tE = A.TX * M[3] + A.TY * M[4] + A.TZ * M[5], tF = A.TX * M[6] + A.TY * M[7] + A.TZ * M[8];
      // (the front axle's share of the vertical load: the downforce and the pitch turn, as the axles take them)
      const down = -fE, Nf = (down * K.b + tL + fF * K.sp.hcg) / (K.a + K.b), Nr = down - Nf; // (as a wind tunnel's balance has it: the drag taken at the road)
      return { fF, fL, fE, tL, tE, tF, down, Nf, Nr, st: c.ae66 }; };
    if (O.mode === 'sheet') {
      for (const S of specs()) { try { const sh = ae66Sheet(S); out.rows.push({ id: S.id, name: S.name, cls: S.cls, formula: !!S.formula, aero: S.aero, sum: sh.sum.map(r3), kD: r3(sh.kD || 0), kL: r3(sh.kL || 0), Dm: r3(sh.Dm || 0), warn: sh.warn,
          prof: sh.P ? { A: r3(sh.P.A), As: r3(sh.P.As), L: r3(sh.P.L), W: r3(sh.P.W), Ht: r3(sh.P.Ht), phi: Math.round(sh.P.phi * 180 / Math.PI), notch: r3(sh.P.notch), base: r3(sh.P.base), ws: Math.round(sh.P.ws * 180 / Math.PI), nose: r3(sh.P.nose), zY: r3(sh.P.zY), zs: r3(sh.P.zs) } : null,
          side: { bY: r3(sh.bY), zY: r3(sh.zY), cfA: sh.cfA.map(r3), cfz: sh.cfz.map(r3), kb: r3(sh.kb), baseF: r3(sh.baseF), top: r3(sh.top) }, wake: { W: r3(sh.W), H: r3(sh.H), L: r3(sh.L), Af: r3(sh.Af), cdW: r3(sh.cdW), Q: Math.round(sh.Q / 1000) },
          C: sh.C.map(p => ({ nm: p.nm, k: p.k, z: r3(p.z), y: r3(p.y), h0: r3(p.h0), cd: r3(p.cd), cdi: r3(p.cdi), cl: r3(p.cl), gl: p.gl, gn: p.gn, ep: r3(p.ep), as: r3(p.as), src: p.src })) }); } catch (e) { out.errs.push(S.id + ': ' + String(e.stack || e).slice(0, 300)); } }
    }
    if (O.mode === 'rest') {
      // (each car let settle on a level plane of tarmac for 4 s, its engine off; then its parts' heights over the road)
      const COND0 = Object.assign({}, COND); COND.time = 'midday'; COND.wx = 'clear';
      const txt = await (await fetch('real/gp.json')).text(), T = rwStageOf(rwPackIn(txt)); rwUseStage(T); T.air = 20;
      const p0 = T.pts[T.startIdx + 5], Y0 = p0.y, orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, surfMix };
      surfaceY = () => Y0; roadSurfY = () => Y0; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); };
      try { for (const S0 of specs()) { const env = { surface: 'tarmac', air: 20, wet: 0, lay: null, safari: false }, S = setupSpec(S0, setupRec(S0, env), env), c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h;
          for (let k = 0; k < 4 * 240; k++) stepCar(c, S, { steer: 0, throttle: 0, brake: 1, handbrake: true, auto: true }, 1 / 240, T, { hold: true });
          const sh = ae66Sheet(S), K = carSetup(S), M = bodyAxes(c.Q, new Array(9)), hs = sh.C.map(p => { const py = c.yb + M[1] * p.x + M[4] * p.y + M[7] * p.z; return { nm: p.nm, h0: r3(p.h0), h: r3(py - Y0) }; });
          out.rows.push({ id: S.id, yb: r3(c.yb - Y0), hcg: K.sp.hcg, pitch: r3(Math.asin(clamp(M[7], -1, 1)) * 180 / Math.PI), hs: hs.filter(q => /floor|split|Lip|AirDam|Diff|skirt|Skirt|chin|Wing|body/.test(q.nm)) }); } }
      catch (e) { out.errs.push(String(e.stack || e).slice(0, 400)); }
      finally { Object.assign(window, orig); surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; surfMix = orig.surfMix; Object.assign(COND, COND0); }
    }
    if (O.mode === 'probe') {
      // (yaw: the car's motion turned off its heading; pitch: its nose up or down; height: the whole car raised or lowered)
      for (const S of specs()) { try { const U = O.U, row = { id: S.id, yaw: [], pitch: [], ride: [], wind: null };
          const base = (() => { const { c, K } = mkCar(S, 0, 0, 0, U); return forces(S, c, K, T0); })(), q = 0.5 * 1.2 * U * U;
          row.base = { cd: r3(-base.fF / q), cl: r3(base.down / q), Nf: r3(base.Nf / q), f: r3(base.Nf / Math.max(1e-6, base.down)), my: r3(base.tL / q) };
          for (const bd of [0, 2, 5, 10, 15, 20, 30, 45, 90]) { const b = bd * Math.PI / 180, { c, K } = mkCar(S, 0, 0, 0, 0); c.V = [U * Math.sin(b), 0, U * Math.cos(b)]; const f = forces(S, c, K, T0);
            row.yaw.push({ b: bd, cx: r3(-f.fF / q), cy: r3(f.fL / q), cl: r3(f.down / q), cn: r3(f.tE / q), xcp: Math.abs(f.fL) > 1e-3 ? r3(f.tE / f.fL) : null }); }
          for (const pd of [-3, -1.5, 0, 1.5, 3]) { const p = pd * Math.PI / 180, { c, K } = mkCar(S, 0, 0, 0, U); c.Q = quatOf(0, p, 0); const M = bodyAxes(c.Q, new Array(9));
            // (pitched about the centre of gravity: the axles' heights change with it)
            const f = forces(S, c, K, T0); row.pitch.push({ p: pd, ny: r3(M[7]), cl: r3(f.down / q), Nf: r3(f.Nf / q), cd: r3(-f.fF / q) }); }
          for (const dh of [-0.04, -0.02, 0, 0.02, 0.05, 0.3, 1.5]) { const { c, K } = mkCar(S, 0, 0, 0, U); c.yb += dh; c.y += dh; const f = forces(S, c, K, T0); row.ride.push({ dh, cl: r3(f.down / q), Nf: r3(f.Nf / q), cd: r3(-f.fF / q) }); }
          { const { c, K } = mkCar(S, 0, 0, 0, U); const T = Object.assign({}, T0, { windV: [O.wind, 0] }); windExposure._t = T; const ex = (() => { try { return windExposure; } catch (e) { return null; } })(); out._wx = !!ex; }
          out.rows.push(row); } catch (e) { out.errs.push(S.id + ': ' + String(e.stack || e).slice(0, 300)); } }
    }
    if (O.mode === 'dmg') {
      // (realistic damage: each fitting that can be torn off taken away in turn - D.gone66, as the damage view marks it -
      // and a dent at the nose and one at the tail, against the car whole)
      for (const S of specs()) { try { const sh = ae66Sheet(S), U = O.U, q = 0.5 * 1.2 * U * U, row = { id: S.id, parts: [] }, DET = DETACH;
          const at = DR => { const { c, K } = mkCar(S, 0, 0, 0, U); return forces(S, c, K, T0, 1 / 60, { DR }); }, base = at(Object.assign(newDamage('real'), { aero: 0 }));
          row.base = { cd: r3(-base.fF / q), cl: r3(base.down / q), Nf: r3(base.Nf / q), Nr: r3(base.Nr / q) };
          for (const src of [...new Set(sh.C.map(p => p.src).filter(t => t && (DET[t] || /^bumper/.test(t))))]) { const D = newDamage('real'); D.gone66 = { [src]: 1 }; const f = at(D); row.parts.push({ gone: src, cd: r3(-f.fF / q), cl: r3(f.down / q), Nf: r3(f.Nf / q), Nr: r3(f.Nr / q) }); }
          for (const [nm, z, y] of [['nose', sh.zf, 0.3], ['tail', sh.zr, 0.8]]) { const D = newDamage('real'); D.dents = [{ x: 0, y: y - K0h(S), z, d: 0.12, r: 0.45, nx: 0, ny: 0, nz: z > 0 ? -1 : 1 }]; D.ver = 1; D.aero = 0.12 * 0.22; const f = at(D); row.parts.push({ dent: nm, cd: r3(-f.fF / q), cl: r3(f.down / q), Nf: r3(f.Nf / q), Nr: r3(f.Nr / q) }); }
          out.rows.push(row); } catch (e) { out.errs.push(S.id + ': ' + String(e.stack || e).slice(0, 300)); } }
    }
    if (O.mode === 'draft') {
      // (both on a straight along +z at U; the leader's path kept by the follower over 4 s of 60 Hz steps before the forces
      // are read; gap: the follower's nose to the leader's tail)
      const pairs = (O.cars || ['ardent_5t']).map(x => Array.isArray(x) ? x : [x, x]);
      for (const [fid, lid] of pairs) { const SF = CARS.find(q => q.id === fid) || (fid.startsWith('cu_') ? carById(fid) : null), SL = CARS.find(q => q.id === lid) || carById(lid); if (!SF || !SL) { out.errs.push('no ' + fid + '/' + lid); continue; }
        const U = O.U, q = 0.5 * 1.2 * U * U, shF = ae66Sheet(SF), shL = ae66Sheet(SL), row = { f: fid, l: lid, U, gaps: [], side: [] };
        const solo = S => { const { c, K } = mkCar(S, 0, 0, 0, U); return forces(S, c, K, T0); }, F0 = solo(SF), L0 = solo(SL);
        row.solo = { f: { cd: r3(-F0.fF / q), cl: r3(F0.down / q), Nf: r3(F0.Nf / q), Nr: r3(F0.Nr / q) }, l: { cd: r3(-L0.fF / q), cl: r3(L0.down / q) } };
        const run = (dzL, dxL, secs) => { const A = mkCar(SF, 0, 0, 0, U), B = mkCar(SL, dxL, dzL, 0, U), rL = { x: dxL, yb: B.c.yb, z: dzL, M: bodyAxes(B.c.Q, new Array(9)), V: B.c.V, W: [0, 0, 0], S: SL, m: SL.mass }, rF = { x: 0, yb: A.c.yb, z: 0, M: bodyAxes(A.c.Q, new Array(9)), V: A.c.V, W: [0, 0, 0], S: SF, m: SF.mass };
          A.c.rivals = [rL]; B.c.rivals = [rF]; let fA = null, fB = null; const dt = 1 / 60;
          for (let k = 0; k < secs * 60; k++) { A.c.z += U * dt; B.c.z += U * dt; rL.z = B.c.z; rF.z = A.c.z; fA = forces(SF, A.c, A.K, T0, dt); fB = forces(SL, B.c, B.K, T0, dt); }
          return [fA, fB]; };
        for (const g of O.gaps) { const dz = shF.zf + g - shL.zr, [fa, fb] = run(dz, 0, 4);
          row.gaps.push({ g, gL: r3(g / shL.L), cd: r3(-fa.fF / q), cl: r3(fa.down / q), Nf: r3(fa.Nf / q), Nr: r3(fa.Nr / q), dr: r3(fa.fF / F0.fF), dl: Math.abs(F0.down) > 1 ? r3(fa.down / F0.down) : null, dNf: r3((fa.Nf - F0.Nf) / q), dNr: r3((fa.Nr - F0.Nr) / q), wk: r3(fa.st.wk), dT: r3(fa.st.dT), vc: r3(fa.st.vc),
            lcd: r3(-fb.fF / q), ldr: r3(fb.fF / L0.fF), ldl: Math.abs(L0.down) > 1 ? r3(fb.down / L0.down) : null, kb: r3(fb.st.kb) }); }
        for (const gl of [0.2, 0.5, 1, 2]) { const dx = 0.5 * (shF.W + shL.W) + gl, [fa] = run(0, dx, 1); row.side.push({ gl, cy: r3(fa.fL / q), cd: r3(-fa.fF / q), dr: r3(fa.fF / F0.fF), cn: r3(fa.tE / q) }); }
        out.rows.push(row); }
    }
    return out;
  }, O);
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  console.log(O.mode, R.rows.length, 'rows; errs', JSON.stringify(R.errs.slice(0, 6)), 'page errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
