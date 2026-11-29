// FTire comparison (29 November 2026): the flexible-ring tyre measured on its own rig where FTire's documentation and
// real tyres give figures to compare with - its load and deflection at several pressures, its footprint and ground
// pressure, its standing stiffnesses, its modes (from its own parameters, rim fixed, unloaded), its rolling resistance
// by speed, its response to a cleat and to a step of slip angle, and its heat (FTire's identification runs: a steady
// slip at 25, 50 and 100% of 200 km/h, temperatures and pressure against time).
// node harness/ftev.js   env PAGE (default work/site54/index.html), EXP (static,modal,roll,cleat,relax,heat), OUT (json)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof ftRigRun === 'function' && typeof stepCar === 'function' && typeof tyreSheet === 'function', { timeout: 120000 });
  await new Promise(r => setTimeout(r, 1500));
  const EXP = (process.env.EXP || 'static,modal,roll,cleat,relax,heat').split(',');
  if (process.env.VS) await H.page.evaluate(v => { window.__VS = v; }, process.env.VS.split(',').map(Number));
  const R = await H.page.evaluate(EXP => {
    const out = {}, dt = 1 / 240;
    const mk = (id, surface, air) => { const base = CARS.find(s => s.id === id), env = { surface, air, wet: 0, lay: null, safari: false }, S = setupSpec(base, setupRec(base, env), env); ftPrep(S);
      const TBs = tyreBuild(S), WH = wheelOf(S), pD = tyrePoptOf(S.tyreC), F = ftRing(TBs[0], WH, pD), Fs = S.mass * 9.81 * (S.wf || 0.55) / 2;
      return { id, surface, S, TB: TBs[0], WH, pD, F, sh: S.tySh ? S.tySh[0] : null, key: S.tyreKey, TC: S.tyreC, Fs }; };
    const Qs = { gravel: mk('vireo_4t', 'gravel', 15), tarmac: mk('vireo_4t', 'tarmac', 15) };
    const ct0 = TB => TB.G * 1e6 * (1 - TB.void) * TB.blk / (TB.h0 + 0.003);
    // (a hard road under the tyre, as its own surface gives it: the game's friction for this tyre there, ftFric's way)
    const MXof = k => ({ n: 1, k: [k], w: [1], wet: 0, pool: 0 });
    const fricOn = (Q, surf, P, w) => { const TPx = Object.assign({}, TP), MX = MXof(surf); tyreSurf(TPx, Q.TB, Q.TC.fam, MX, Q.TC.wet, 1, 1, 1, w || 0, 0); P = P || ftFricNew(FTY); ftFric(P, TPx, Q.TB, Q.F, Q.TC.fam, MX, 1, w || 0); return { P, TPx }; };
    const plainP = Q => { const P = ftFricNew(FTY); P.ct.fill(ct0(Q.TB)); P.mu0 = 1.0; P.r = 0.8; P.vd = 7; P.pref = Q.F.pref; P.ep = FT_EP; P.hw = 1; P.lw = 0; P.gz.fill(1); return P; };
    const rigO = (p, y) => ({ p, V: 0, om: 0, al: 0, y, x: 0, dx: 0 });
    // the deflection at a load (standing, flat plane)
    const press = (Q, P, p, Fz) => { const F = Q.F, R0 = F.R, ft = ftNew(FTX, FTY), o = rigO(p, 0);
      const at = d => { ftClear(ft, null); o.y = R0 - d; o.x = 0; o.V = 0; o.om = 0; o.dx = 0; return ftRigRun(F, P, ft, o, 10).F[1]; };
      let d0 = Fz / 250000, d1 = d0 * 1.15, f0 = at(d0) - Fz, f1 = at(d1) - Fz;
      for (let i = 0; i < 14 && Math.abs(f1) > 0.5; i++) { const d2 = clamp(d1 - f1 * (d1 - d0) / ((f1 - f0) || 1), 0.25 * d0, 8 * d0); d0 = d1; f0 = f1; d1 = d2; f1 = at(d1) - Fz; }
      return { d: d1, F: f1 + Fz, ft, o };
    };
    if (EXP.includes('static')) {
      out.static = {};
      for (const k in Qs) { const Q = Qs[k], F = Q.F, P = plainP(Q), sh = Q.sh, pD = Q.pD, R0 = F.R, o = {};
        o.tyre = { dim: sh && sh.dim, D: sh && +(sh.D * 1000).toFixed(0), tw: sh && +(sh.tw * 1000).toFixed(0), td: sh && +(sh.td * 1000).toFixed(1), pD, Fz0: Math.round(Q.TB.Fz0), Fs: Math.round(Q.Fs), mass: sh && +sh.mass.toFixed(1), kzSheet: sh && Math.round(sh.kz), d2: sh && +(sh.d2 * 1000).toFixed(1), Fz2: sh && Math.round(sh.Fz2), rimDist: sh && +(sh.rimDist * 1000).toFixed(1), clat: sh && Math.round(sh.clat), clong: sh && Math.round(sh.clong), shore: sh && sh.shore, Ey: sh && +sh.E.toFixed(2), G: Q.TB.G, crr: sh && sh.crr, ext: sh && sh.ext, dynK: sh && sh.dynK };
        o.params = { R: F.R, bt: F.bt, rhoA: +F.rhoA.toFixed(3), kr: Math.round(F.kr), kt: Math.round(F.kt), ky: Math.round(F.ky), EA: Math.round(F.EA), EI: F.EI, EIy: F.EIy, GJ: F.GJ, es: F.es, gs: +F.gs.toFixed(4), gb: +F.gb.toFixed(4), gt: +F.gt.toFixed(4), cv: F.cv, ktf: +F.ktf.toFixed(3), kxf: +F.kxf.toFixed(3), gap: F.gap, kfl: F.kfl, ps: F.ps, Sd: F.Sd, Td: F.Td, pref: Math.round(F.pref) };
        // load against deflection at five pressures
        o.ld = [];
        for (const pk of [0.25, 0.5, 0.75, 1, 1.25]) { const p = pD * pk, row = { p: +p.toFixed(2), pts: [] };
          for (const Fz of [500, 1000, 2000, 3000, 4000, 6000, 8000, 10000]) { const r = press(Q, P, p, Fz); row.pts.push([Fz, +(r.d * 1000).toFixed(2)]); }
          // (stiffness: the secant at the nominal load and the tangent there)
          const a = press(Q, P, p, Q.TB.Fz0 * 0.9), b = press(Q, P, p, Q.TB.Fz0 * 1.1); row.kTan = Math.round(0.2 * Q.TB.Fz0 / (b.d - a.d)); row.kSec = Math.round(Q.TB.Fz0 / press(Q, P, p, Q.TB.Fz0).d);
          o.ld.push(row); }
        // the footprint at the nominal load, the car's static load and twice the nominal, at the working pressure
        o.fp = [];
        for (const Fz of [Q.TB.Fz0, Q.Fs, 2 * Q.TB.Fz0]) { const r = press(Q, P, pD, Fz), ft = r.ft, nx = ft.nx, ny = ft.ny, Ab = ft.Rt * ft.dth * F.bt / ny;
          let nOn = 0, colL = new Array(ny).fill(0), rowL = new Array(nx).fill(0), qs = 0, qmax = 0; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const q = ft.q[i * ny + j]; if (q > 0) { nOn++; colL[j] += q; rowL[i] += q; qs += q; qmax = Math.max(qmax, q); } }
          let cols = 0; for (let j = 0; j < ny; j++) if (colL[j] > 0) cols++;
          const len = r.o.O.len, area = len * F.bt * cols / ny, mean = Fz / area / 1e5;
          o.fp.push({ Fz: Math.round(Fz), defl: +(r.d * 1000).toFixed(1), len: +(len * 1000).toFixed(0), width: +(F.bt * cols / ny * 1000).toFixed(0), gross: +(area * 1e4).toFixed(0), meanBar: +mean.toFixed(2), meanOverP: +(mean / pD).toFixed(2), netBar: +(mean / (1 - Q.TB.void)).toFixed(2), peakBlockBar: +(qmax / Ab / 1e5).toFixed(2), cols: colL.map(v => +(v / qs).toFixed(3)), rows: rowL.map(v => +(v / qs).toFixed(3)), chord: +(2 * Math.sqrt(2 * R0 * r.d - r.d * r.d) * 1000).toFixed(0) }); }
        // standing lateral and longitudinal stiffness (the rim moved 1 mm against its patch held), as ftCal measures them
        { const ft = ftNew(FTX, FTY), d = press(Q, P, pD, Q.TB.Fz0).d, o2 = rigO(pD, R0 - d);
          ftClear(ft, null); ftRigRun(F, P, ft, o2, 6); o2.dx = 0.0002; ftRigRun(F, P, ft, o2, 5); o2.dx = 0; o.clat = Math.round(-ftRigRun(F, P, ft, o2, 3).F[0] / 0.001);
          const o3 = rigO(pD, R0 - d); ftClear(ft, null); ftRigRun(F, P, ft, o3, 6); o3.V = 0.048; ftRigRun(F, P, ft, o3, 5); o3.V = 0; o.clong = Math.round(-ftRigRun(F, P, ft, o3, 3).F[2] / 0.001); }
        out.static[k] = o; }
    }
    if (EXP.includes('modal')) {
      // the ring's modes, rim fixed, unloaded, not turning: in plane (radial w, round the rim v) by wave number n, out of
      // plane (sideways y; its twist taken as it settles, the ring's own way: the twist has no inertia in the model)
      out.modal = {};
      const eig2 = (a, b, d, m) => { const tr = (a + d) / m, det = (a * d - b * b) / (m * m), dis = Math.sqrt(Math.max(0, tr * tr / 4 - det)); return [tr / 2 - dis, tr / 2 + dis].map(w2 => +(Math.sqrt(Math.max(0, w2)) / (2 * Math.PI)).toFixed(1)); };
      for (const k in Qs) { const F = Qs[k].F, o = {};
        for (const pk of [0.5, 1]) { const p = Qs[k].pD * pk, s = ftAt(F, p), R0 = F.R, R2 = R0 * R0, R4 = R2 * R2, rA = F.rhoA, EAR = F.EA / R2, eY = F.EIy / R4, row = {};
          row.f1_rot = +(Math.sqrt(s.kt / rA) / (2 * Math.PI)).toFixed(1); row.breath = +(Math.sqrt((s.kr + EAR + s.EI / R4) / rA) / (2 * Math.PI)).toFixed(1);
          for (const n of [1, 2, 3]) { const n2 = n * n, eb = s.EI * (n2 - 1) * (n2 - 1) / R4; row['ip' + n] = eig2(s.kr + eb + EAR + s.T0 * (n2 - 1) / R2, -n * EAR, s.kt + n2 * EAR, rA); }
          for (const n of [0, 1, 2]) { const n2 = n * n, gj = F.GJ * n2 / R2, cN = F.nc > 0 ? 1 / (1 + n2 / (F.nc * F.nc)) : 1, yy = eY * n2 * n2 + gj * cN * cN / R2, yb2 = cN * (eY * n2 * R0 + gj / R0), bb = eY * R2 * cN * cN + gj;
            const KY = s.ky + yy + s.T0 * n2 / R2, KB = s.kb + bb + s.T0 * F.bt * F.bt / 12 * n2 / R2, Ke = KY - yb2 * yb2 / KB;
            row['op' + n] = +(Math.sqrt(Math.max(0, Ke) / rA) / (2 * Math.PI)).toFixed(1); row['op' + n + '_noTwist'] = +(Math.sqrt(KY / rA) / (2 * Math.PI)).toFixed(1); }
          row.T0 = Math.round(s.T0); row.kr = Math.round(s.kr); row.kt = Math.round(s.kt); row.ky = Math.round(s.ky);
          o['p' + p.toFixed(2)] = row; }
        out.modal[k] = o; }
    }
    // free rolling at a speed: the slip with no torque on the wheel, and the drag then
    const freeRoll = (Q, P, V, al, p) => { const F = Q.F, R0 = F.R, ft = ftNew(FTX, FTY), d = press(Q, P, p || Q.pD, Q.Fs).d, o = rigO(p || Q.pD, R0 - d);
      const run = (kap, n) => { ftClear(ft, null); o.V = V; o.al = al || 0; o.om = V * Math.cos(al || 0) * (1 + kap) / R0; o.x = 0; o.dx = 0; return ftRigRun(F, P, ft, o, n); };
      let k0 = 0.0, k1 = 0.006, m0 = run(k0, 48).M[0], m1 = run(k1, 48).M[0], O = o.O;
      for (let i = 0; i < 8 && Math.abs(k1 - k0) > 1e-6; i++) { const k2 = clamp(k1 - m1 * (k1 - k0) / ((m1 - m0) || 1e-9), -0.03, 0.04); k0 = k1; m0 = m1; k1 = k2; O = run(k1, 48); m1 = O.M[0]; }
      return { kap: k1, crr: -O.F[2] / O.F[1], Fz: O.F[1], len: O.len, Fy: -O.F[0], O, ft, o, d };
    };
    if (EXP.includes('roll')) {
      out.roll = {};
      for (const k in Qs) { const Q = Qs[k], { P } = fricOn(Q, 'tarmac'), rows = [];
        for (const V of [2, 5, 10, 20, 30, 40, 55.6]) { const r = freeRoll(Q, P, V); rows.push({ V, kmh: Math.round(V * 3.6), crr: +r.crr.toFixed(5), kap: +r.kap.toFixed(5), Fz: Math.round(r.Fz), len: +(r.len * 1000).toFixed(0), sheet: +((Q.TB.crr0 || 0.014) * (1 + 0.15 * (V / 27.8) * (V / 27.8))).toFixed(5) }); }
        // (the belt's growth at 200 km/h, free of the road)
        const mo = ftModal(Q.F, Q.pD, -55.6 / Q.F.R), mo0 = ftModal(Q.F, Q.pD, 0); rows.push({ growth200_mm: +((mo.w0 - mo0.w0) * 1000).toFixed(2), growthPct: +((mo.w0 - mo0.w0) / Q.F.R * 100).toFixed(2), sheetExt: Q.sh && Q.sh.ext });
        out.roll[k] = rows; }
    }
    if (EXP.includes('rollx')) {
      // rolling resistance against load (20 m/s) and, for the tarmac tyre, finely against speed about 108 km/h
      out.rollx = {};
      const freeAt = (Q, P, V, Fz) => { const F = Q.F, R0 = F.R, ft = ftNew(FTX, FTY), d = press(Q, P, Q.pD, Fz).d, o = rigO(Q.pD, R0 - d);
        const run = (kap, n) => { ftClear(ft, null); o.V = V; o.al = 0; o.om = V * (1 + kap) / R0; o.x = 0; o.dx = 0; return ftRigRun(F, P, ft, o, n); };
        let k0 = 0.0, k1 = 0.006, m0 = run(k0, 48).M[0], m1 = run(k1, 48).M[0], O = o.O;
        for (let i = 0; i < 8 && Math.abs(k1 - k0) > 1e-6; i++) { const k2 = clamp(k1 - m1 * (k1 - k0) / ((m1 - m0) || 1e-9), -0.03, 0.04); k0 = k1; m0 = m1; k1 = k2; O = run(k1, 48); m1 = O.M[0]; }
        return { crr: +(-O.F[2] / O.F[1]).toFixed(5), Fz: Math.round(O.F[1]), len: +(O.len * 1000).toFixed(0), kap: +k1.toFixed(5), dth: +ft.dth.toFixed(4), nact: ft.q.reduce((s, q) => s + (q > 0 ? 1 : 0), 0) }; };
      for (const k in Qs) { const Q = Qs[k], { P } = fricOn(Q, 'tarmac'), rows = [];
        for (const Fz of [1500, Q.TB.Fz0, Q.Fs, 5000, 7000]) rows.push(Object.assign({ V: 20, target: Math.round(Fz) }, freeAt(Q, P, 20, Fz)));
        if (k === 'tarmac') for (const V of (typeof window.__VS !== 'undefined' ? window.__VS : [22, 24, 26, 28, 29, 30, 31, 32, 34, 36, 38])) rows.push(Object.assign({ V, target: Math.round(Q.Fs) }, freeAt(Q, P, V, Q.Fs)));
        out.rollx[k] = rows; }
    }
    if (EXP.includes('cleat')) {
      // FTire's cleat test: the axle held at the height of its static load on a flat drum, rolling at V, over a cleat 20 mm
      // high and 20 mm long across the drum; the forces at the axle every step (240 Hz)
      out.cleat = {};
      for (const k of ['tarmac', 'gravel']) { const Q = Qs[k], F = Q.F, R0 = F.R, P = plainP(Q), d = press(Q, P, Q.pD, Q.Fs).d, res = {};
        for (const V of [5.56, 11.1, 16.7]) { const ft = ftNew(FTX, FTY), G = { k: 1, y: 0, cl: { x0: 3, w: 0.02, hh: 0.02, r: 0.002 } };
          const B = { C: [0, R0 - d, 0], V: [V, 0, 0], om: 0, uw: [0, 1, 0], fw: [1, 0, 0], aw: [0, 0, -1], Wb: [0, 0, 0], n: [0, 1, 0], tl: [1, 0, 0], tt: [0, 0, -1], p: Q.pD }, O = ftAcc(FTY);
          // (free rolling: the spin that leaves no torque on the wheel, found first on the flat)
          const fr = freeRoll(Q, P, V); B.om = V * (1 + fr.kap) / R0;
          const tr = []; B.C[0] = 0; for (let s = 0; s < Math.round((6 / V) * 240); s++) { ftRun(ft, F, P, { k: 1, y: 0, cl: B.C[0] > 1.5 ? G.cl : null }, B, dt, O); tr.push([+(B.C[0] - 3).toFixed(4), Math.round(O.F[1]), Math.round(O.F[0]), Math.round(O.M[2])]); B.C[0] += V * dt; }
          // (where the cleat is: from 0.4 m before to 1.2 m after; the settling after it, the largest swing about the flat-road value
          // once the cleat is 0.3 m behind the patch's centre)
          const flat = tr.filter(r => r[0] < -0.5 && r[0] > -1.5), fz0 = flat.reduce((s, r) => s + r[1], 0) / flat.length, fx0 = flat.reduce((s, r) => s + r[2], 0) / flat.length;
          const win = tr.filter(r => r[0] > -0.4 && r[0] < 1.2), after = tr.filter(r => r[0] > 0.3 && r[0] < 1.2);
          res['v' + Math.round(V * 3.6)] = { fz0: Math.round(fz0), fx0: Math.round(fx0), fzMax: Math.max(...win.map(r => r[1])), fzMin: Math.min(...win.map(r => r[1])), fxMax: Math.max(...win.map(r => r[2])), fxMin: Math.min(...win.map(r => r[2])),
            afterFz: Math.round(Math.max(...after.map(r => Math.abs(r[1] - fz0)))), afterFx: Math.round(Math.max(...after.map(r => Math.abs(r[2] - fx0)))), trace: win.filter((r, i) => i % 2 === 0) }; }
        out.cleat[k] = res; }
    }
    if (EXP.includes('relax')) {
      // a step of slip angle (0 to 1 degree at once) at 20 m/s on the tyre's own surface's friction: the side force against
      // distance rolled; the relaxation length is where it reaches 63% of its settled value
      out.relax = {};
      for (const k in Qs) { const Q = Qs[k], F = Q.F, R0 = F.R, { P } = fricOn(Q, 'tarmac'), res = {};
        for (const V of [10, 20, 40]) { const fr = freeRoll(Q, P, V), ft = fr.ft, o = fr.o; ftClear(ft, null); o.al = 0; o.V = V; o.om = V * (1 + fr.kap) / R0; o.x = 0; o.dx = 0; ftRigRun(F, P, ft, o, 60);
          const al = Math.PI / 180, tr = []; o.al = al; o.om = V * Math.cos(al) * (1 + fr.kap) / R0;
          for (let s = 0; s < 240; s++) { const O = ftRigRun(F, P, ft, o, 1); tr.push(-O.F[0]); }
          const fin = tr[tr.length - 1]; let i63 = tr.findIndex(v => v >= 0.632 * fin); const d63 = (i63 + 1) * V * dt;
          res['v' + V] = { Fy1deg: Math.round(fin), CyPerDeg: +(fin / Q.Fs).toFixed(3), relax_m: +d63.toFixed(3), sigmaFromStiff: +((fin / al) / (o.O && 1) / (out.static && out.static[k] ? out.static[k].clat : NaN)).toFixed(3) }; }
        out.relax[k] = res; }
    }
    if (EXP.includes('heat')) {
      // FTire's thermal identification, on the ring: steady slip angle at 25, 50 and 100% of 200 km/h at the car's static
      // load, from ambient (15 C), the heat chain as stepCar runs it (the sliding work's tread share into the skins, the
      // rubber's hysteresis into the bodies and the carcass, the cooling as on a dry road, the pressure from the air inside)
      out.heat = {};
      const runHeat = (Q, surf, V, alDeg, tEnd, aT, pCold) => {
        const F = Q.F, TB = Q.TB, TC = Q.TC, R0 = F.R, MX = MXof(surf), fr = fricOn(Q, surf), P = fr.P, TPx = fr.TPx, al = alDeg * Math.PI / 180;
        // (on round 55's build, the same split as the wheel's step: the losses scaled by the load, and the slip's work that the
        // blocks' own sliding missed counted as friction, not as hysteresis)
        const r55 = typeof FT_HK !== 'undefined'; if (r55) P.hq = Math.exp(Math.round(Math.log(clamp(Math.pow(TB.Fz0 / Math.max(Q.Fs, 0.2 * TB.Fz0), FT_HK), 0.25, 4)) * 8) / 8);
        const tw = { T: aT, w: 0, P: 0, p: hotP(pCold, aT, aT) }; ftHeatInit(tw, FTY);
        const free = freeRoll(Q, P, V, 0), ft = free.ft, o = free.o; ftClear(ft, null); o.V = V; o.al = al; o.om = V * Math.cos(al) * (1 + free.kap) / R0; o.x = 0; o.dx = 0;
        const Pc = new Float64Array(FTY), ld = new Float64Array(FTY), pwj = new Float64Array(FTY), wearK = TPx.abr * TC.wear / TYRE_LIFE, kzE = Q.sh ? Q.sh.kz : 230000, rec = []; let Ph = 0, Fz = 0, Fy = 0, pwT = 0, t = 0, nextRec = 0;
        while (t < tEnd) {
          ftColumns(P, tw, TC, TB, Q.pD, FTY); ftFric(P, TPx, TB, F, TC.fam, MX, 1, tw.w); o.p = tw.p;
          const O = ftRigRun(F, P, ft, o, 2); Fz = O.F[1]; Fy = -O.F[0];
          let sq = 0; for (let j = 0; j < FTY; j++) { let s = 0; for (let i = 0; i < ft.nx; i++) s += ft.q[i * FTY + j]; ld[j] = s; sq += s; }
          const Ptot = Math.max(0, -O.M[0] * o.om - (O.F[0] * o.V * Math.sin(al) + O.F[2] * o.V * Math.cos(al))), Pslip = Math.max(0, -O.F[0] * o.V * Math.sin(al)), Pex = r55 ? Math.max(0, Math.min(Ptot, Pslip) - O.pw) : 0;
          for (let j = 0; j < FTY; j++) { ld[j] = sq > 0 ? ld[j] / sq : 1 / FTY; pwj[j] = O.Pc[j] / dt + Pex * ld[j]; Pc[j] = pwj[j] * TPx.heat; }
          pwT = O.pw + Pex; Ph = r55 ? Math.max(0, Ptot - Math.max(Pslip, O.pw)) : Math.max(0, Ptot - O.pw);
          o.y += clamp((Fz - Q.Fs) / kzE, -0.002, 0.002); // (the load held at the car's static load as the pressure changes)
          const hA = 18 + 1.6 * (V + 1);
          for (let s = 0; s < 24; s++) { ftHeat(tw, FTY, Pc, Ph, ld, hA, aT, TYRE_CAP, aT, dt); tw.p = hotP(pCold, tw.Tg, aT);
            for (let j = 0; j < FTY; j++) tw.wz[j] = Math.min(1, tw.wz[j] + dt * pwj[j] * wearK * FTY * (1 + Math.max(0, tw.Tb[j] - TC.Topt - 10) / 15)); }
          t += 24 * dt;
          if (t >= nextRec) { nextRec += t < 120 ? 5 : 30; const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
            rec.push({ t: Math.round(t), Ts: +mean(tw.Ts).toFixed(1), Tb: +mean(tw.Tb).toFixed(1), TsIn: +tw.Ts[FTY - 1].toFixed(1), TsOut: +tw.Ts[0].toFixed(1), Tc: +tw.Tc.toFixed(1), Tg: +tw.Tg.toFixed(1), p: +tw.p.toFixed(3), Fz: Math.round(Fz), Fy: Math.round(Fy), Ph: Math.round(Ph), Pslide: Math.round(pwT), Pheat: Math.round(Pc.reduce((x, y) => x + y, 0)), w: +(mean(tw.wz) * 100).toFixed(3) }); } }
        // (time to 63% of the rise for each node, and the wear rate per km)
        const last = rec[rec.length - 1], t63 = key => { const tgt = aT + 0.632 * (last[key] - aT); const r = rec.find(x => x[key] >= tgt); return r ? r.t : null; };
        return { V, alDeg, surf, Fz: last.Fz, Fy: last.Fy, Ph: last.Ph, Pslide: last.Pslide, Pheat: last.Pheat, end: last, t63: { Ts: t63('Ts'), Tb: t63('Tb'), Tc: t63('Tc'), Tg: t63('Tg') }, wearPctPerKm: +(last.w / (V * last.t / 1000)).toFixed(5), pCold, rec };
      };
      const aT = 15;
      for (const k of ['tarmac', 'gravel']) { const Q = Qs[k], pCold = coldFor(Q.key, aT, Q.S), res = { key: Q.key, Topt: Q.TC.Topt, win: Q.TC.win, pCold, pOpt: Q.pD };
        for (const [V, al, T] of [[13.9, 2, 1800], [27.8, 2, 1800], [55.6, 2, 1800], [27.8, 0, 1800], [27.8, 4, 600]]) res['v' + Math.round(V * 3.6) + '_a' + al] = runHeat(Q, 'tarmac', V, al, T, aT, pCold);
        out.heat[k] = res; }
    }
    return out;
  }, EXP);
  const file = process.env.OUT || 'work/ftev/ftev.json'; fs.writeFileSync(file, JSON.stringify(R, null, 1));
  const brief = JSON.parse(JSON.stringify(R)); if (brief.cleat) for (const k in brief.cleat) for (const v in brief.cleat[k]) delete brief.cleat[k][v].trace; if (brief.heat) for (const k in brief.heat) for (const c in brief.heat[k]) if (brief.heat[k][c] && brief.heat[k][c].rec) brief.heat[k][c].rec = brief.heat[k][c].rec.filter((r, i, a) => i % 6 === 0 || i === a.length - 1);
  console.log(JSON.stringify(brief, null, 0).slice(0, 200000));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
