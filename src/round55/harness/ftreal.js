// Real tyre against the flexible ring (29 November 2026): the TNO 205/60 R15 car tyre (MF-Tyre/MF-Swift 6.2 property
// file, measured on dry asphalt at 2.2 bar, 16.7 m/s) and the game's ring built to the same spec by the game's own
// pipeline (ftParams, ftCal against the data sheet: vertical stiffness and progressivity, standing lateral and longitudinal
// stiffness, rolling resistance, growth), then its cornering and slip stiffness and its grip level set to the measured
// tyre's at the nominal load. Everything else is the ring's own: compared with the measured tyre under the same
// conditions - load, pressure, speed, slip, camber.
// node harness/ftreal.js   env PAGE (default work/site54/index.html), TIR (property file), BT (tread width, m), PS (carcass share, bar), OUT
const L = require('./lib46'), fs = require('fs'), MF = require('./mf62');
(async () => {
  const P = MF.readTir(process.env.TIR || '/home/claude/opentire/sandbox/MFeval_to_C++/TNO_car205_60R15.tir'), M = MF.make(P);
  const R0 = M.R0, Fz0 = M.Fz0, p0b = M.p0 / 1e5, V0 = M.V0, d1 = M.defl(Fz0), d2 = 2 * d1;
  const kzSec = Fz0 / d1, crr20 = M.My(Fz0, 20) / (Fz0 * R0), ext = 100 * P.Q_V1 * Math.pow(55.56 / V0, 2);
  const spec = { R0, W: P.WIDTH, H: R0 - P.RIM_RADIUS, rimR: P.RIM_RADIUS, rw: P.RIM_WIDTH, pD: p0b, Fz0, mass: P.MASS, mBelt: P.BELT_MASS, kzSec, kzTan: P.VERTICAL_STIFFNESS, d1, d2, Fz2: M.Fz(d2), clat: P.LATERAL_STIFFNESS, clong: P.LONGITUDINAL_STIFFNESS, crr20, ext,
    Kya: Math.abs(M.Kya(Fz0)), Kxk: M.Fx0(0, Fz0).Kx, muy: Math.abs(M.Fy0(0.1, Fz0).muy), bt: +(process.env.BT || 0.16), ps: process.env.PS != null ? +process.env.PS : null, V0, variant: process.env.VAR ? JSON.parse(process.env.VAR) : null };
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof ftRigRun === 'function' && typeof ftCal === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const loads = [2000, 4000, 6000, 8000], alphas = [0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15], kaps = [0.01, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2, 0.3];
  const R = await H.page.evaluate((spec, loads, alphas, kaps) => {
    const out = { spec }, dt = 1 / 240, deg = Math.PI / 180, C = TYRE_C.rd, B0 = TYRE_BUILD.road;
    const TB = { fam: 'road', B: spec.W, bt: spec.bt, H: spec.H, h0: 0.008, void: B0.void, blk: B0.blk, ps: spec.ps != null ? spec.ps : B0.ps, studs: 0, sh: 0, G: C.G, Topt: C.Topt, Fz0: spec.Fz0,
      Cc0: 120000 * Math.pow(spec.W / 0.205, 1.5) * Math.sqrt(0.13 / spec.H), Ky0: 115000 * Math.pow(spec.W / 0.205, 0.6) * Math.pow(0.13 / spec.H, 1.6), kyK: 1, kxK: 1,
      kt: spec.kzSec, crr0: spec.crr20 / (1 + 0.15 * (20 / 27.8) * (20 / 27.8)), rK: 0, vdK: 1, EIk: 1, EIyk: 1, GJk: 1, mBelt: spec.mBelt,
      sheet: { clat: spec.clat, clong: spec.clong, Fz2: spec.Fz2, d2: spec.d2, ext: spec.ext, dynK: 0.1, vDyn: 60 / 3.6, cvQ: 0.05, mass: spec.mass } };
    const V = spec.variant || {}; if (V.nx || V.ny) ftSetQ(FT_DTH, V.nx || FTX, V.ny || FTY);
    const WH = { R: spec.R0, kt: spec.kzSec, ca: 1 }, pD = spec.pD, t0 = performance.now();
    // (a variant's own structure set before the game's fit, so the fit finds its sidewalls for it: the same sheet met)
    // (fricHys: the tread's hysteresis as a dry-friction band, as FTire's structural hysteresis is: a force of its own once
    // a block is pressed in, so its loss grows with how far it is pressed, not with its square)
    if (V.fricHys) { const src = ftNormal.toString(), a = 'if (d > 0) { const kb = kbA * P.ct[j]; ke = kb * Math.max(0.2, 1 + F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005); q = ke * d; }';
      if (!src.includes(a)) throw new Error('ftNormal changed');
      const b = 'if (d > 0) { const kb = kbA * P.ct[j], kv = kb * Math.max(0.2, 1 + F.cv * W.dl0r[k] / 0.005), dr = P.pref / ((F.kc || 3) * P.ct[j]), dt0 = 0.1 * dr, hb = F.gt * W.sg[k] * kb * dr; q = kv * d + (d < dt0 ? hb * d / dt0 : hb); if (q < 0.2 * kb * d) { q = 0.2 * kb * d; ke = 0.2 * kb; } else ke = kv + (d < dt0 ? hb / dt0 : 0); }';
      ftNormal = (0, eval)('(' + src.replace(a, b) + ')'); }
    // (hk: the tread's hysteresis and viscous loss scaled per wheel by its load, (Fz0 / Fz)^hk: the equivalent loss
    // factor of a dry-friction hysteresis falls as the deflection grows)
    if (V.hk != null) { const src = ftNormal.toString(), a = 'ke = kb * Math.max(0.2, 1 + F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005)';
      if (!src.includes(a)) throw new Error('ftNormal changed (hk)');
      ftNormal = (0, eval)('(' + src.replace(a, 'ke = kb * Math.max(0.2, 1 + (P.hk || 1) * (F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005))') + ')'); }
    // (hkAll: every loss of the ring - sidewalls, belt, tread, viscous - scaled per wheel by its load, (Fz0 / Fz)^hkAll,
    // in 10% steps, its kernels kept per step: the equivalent loss factor of a dry-friction hysteresis)
    if (V.hkAll != null) { const HK = () => window.__HK || 1;
      const pm = (fn, pairs) => { let src = fn.toString(); for (const [a, b] of pairs) { if (!src.includes(a)) throw new Error('changed: ' + a.slice(0, 40)); src = src.split(a).join(b); } return (0, eval)('(' + src + ')'); };
      ftModal = pm(ftModal, [['const key = Math.round(p * 50) * 2048 + ftOk(Om), C = F.mc', 'const hq = (window.__HK || 1), key = (Math.round(p * 50) * 2048 + ftOk(Om)) * 64 + Math.round(Math.log(hq) * 10) + 32, C = F.mc'],
        ['sg = Math.tanh(n * Oq / 0.4), hs = F.gs * sg, hb = F.gb * sg, vi = n * Oq * F.cv', 'sg = Math.tanh(n * Oq / 0.4), hs = F.gs * hq * sg, hb = F.gb * hq * sg, vi = n * Oq * F.cv * hq'],
        ['sg = n ? Math.tanh(n * Oq / 0.4) : 0, hs = F.gs * sg, hb = F.gb * sg, vi = n * Oq * F.cv', 'sg = n ? Math.tanh(n * Oq / 0.4) : 0, hs = F.gs * hq * sg, hb = F.gb * hq * sg, vi = n * Oq * F.cv * hq']]);
      ftKernel = pm(ftKernel, [['const key = (Math.round(p * 50) * 2048 + ftOk(Om)) * 1024', 'const key = ((Math.round(p * 50) * 2048 + ftOk(Om)) * 64 + Math.round(Math.log(window.__HK || 1) * 10) + 32) * 1024']]);
      ftNormal = pm(ftNormal, [['ke = kb * Math.max(0.2, 1 + F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005)', 'ke = kb * Math.max(0.2, 1 + (window.__HK || 1) * (F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005))']]); }
    let F; if (V.pre !== false && Object.keys(V).some(k => ['EIy', 'GJ', 'nc', 'EI', 'kbK', 'kk', 'kc', 'gtK', 'gsK', 'fricHys', 'hk'].includes(k))) { F = ftParams(TB, WH, pD);
      for (const k of ['EIy', 'GJ', 'nc', 'EI', 'kbK', 'kk', 'kc']) if (V[k] != null) F[k] = V[k]; if (V.gtK) F.gt *= V.gtK; if (V.gsK) { F.gs *= V.gsK; F.gb *= V.gsK; }
      F.cl = ftCal(F, TB, WH, pD); F.pref = F.cl.pref; F.cal++; } else F = ftRing(TB, WH, pD);
    out.fitMs = Math.round(performance.now() - t0);
    if (V.kyK) F.ky *= V.kyK; if (V.ktK) F.kt *= V.ktK; if (V.krK) F.kr *= V.krK; F.cal++;
    if (V.hysSplit != null) { F.gs *= V.hysSplit; F.gb *= V.hysSplit; F.gt *= V.tK || 1; }
    // (the rubber on dry asphalt, as the game's surface table gives a road tyre there; its level set below)
    const TPx = Object.assign({}, TP), MX = { n: 1, k: ['tarmac'], w: [1], wet: 0, pool: 0 }; tyreSurf(TPx, TB, 'road', MX, C.wet, 1, 1, 1, 0, 0);
    const P = ftFricNew(FTY); ftFric(P, TPx, TB, F, 'road', MX, 1, 0); P.gz.fill(1); P.ct.fill(TB.G * 1e6 * (1 - TB.void) * TB.blk / (TB.h0 + 0.003)); const mu00 = P.mu0;
    out.fric = { mu0: P.mu0, r: P.r, vd: P.vd, pref: P.pref, ep: P.ep };
    // a rig with load control, camber and pressure: the wheel's centre held at the height that gives Fz, rolling at V
    // with slip angle al (rad), slip kap and camber gam (rad); n steps after settling; the mean of the last m steps
    const ft = ftNew(FTX, FTY), O = ftAcc(FTY), G = { k: 1, y: 0, cl: null };
    const run = (o) => { const { Fz, V = spec.V0, al = 0, kap = 0, gam = 0, p = pD, n = 40, m = 8, fresh = true } = o; P.hk = spec.variant && spec.variant.hk != null ? clamp(Math.pow(spec.Fz0 / Fz, spec.variant.hk), 0.3, 3) : 1; if (ftModal.length === 4) P.hq = Math.exp(Math.round(Math.log(clamp(Math.pow(spec.Fz0 / Math.max(Fz, 0.2 * spec.Fz0), FT_HK), 0.25, 4)) * 8) / 8); window.__HK = spec.variant && spec.variant.hkAll != null ? Math.exp(Math.round(Math.log(clamp(Math.pow(spec.Fz0 / Fz, spec.variant.hkAll), 0.25, 4)) * 10) / 10) : 1;
      const cg = Math.cos(gam), sg = Math.sin(gam), B = { C: [0, F.R - Fz / spec.kzSec, 0], V: [V * Math.sin(al), 0, V * Math.cos(al)], om: V * Math.cos(al) * (1 + kap) / F.R, uw: [sg, cg, 0], fw: [0, 0, 1], aw: [cg, -sg, 0], Wb: [0, 0, 0], n: [0, 1, 0], tl: [0, 0, 1], tt: [1, 0, 0], p };
      if (fresh) ftClear(ft, null); if (o.y != null) B.C[1] = o.y;
      let acc = null;
      for (let it = 0; it < 5; it++) { let fz = 0, fx = 0, fy = 0, mz = 0, my = 0, len = 0, k = 0;
        for (let s = 0; s < (it === 0 ? n : 16); s++) { ftRun(ft, F, P, G, B, dt, O); B.C[0] += B.V[0] * dt; B.C[2] += B.V[2] * dt;
          if (s >= (it === 0 ? n : 16) - m) { fz += O.F[1]; fx += O.F[2]; fy += O.F[0]; mz += O.M[1]; my += O.M[0]; len += O.len; k++; } }
        fz /= k; fx /= k; fy /= k; mz /= k; my /= k; len /= k; acc = { Fz: fz, Fx: fx, Fy: fy, Mz: mz, My: my, len, y: B.C[1] };
        if (Math.abs(fz - Fz) < 0.004 * Fz) break; B.C[1] += (fz - Fz) / (spec.kzSec * 1.1); }
      // (Mz about the wheel's centre's vertical, the aligning moment as the contact gives it; My about the axle)
      return acc; };
    const latF = (Fz, al, extra) => -run(Object.assign({ Fz, al: al * deg }, extra || {})).Fy;
    // free rolling: the slip that leaves no torque on the wheel
    const freeK = (Fz, V, p) => { let k0 = 0, k1 = 0.006, m0 = run({ Fz, V, p, kap: k0 }).My, m1 = run({ Fz, V, p, kap: k1 }).My;
      for (let i = 0; i < 8 && Math.abs(k1 - k0) > 2e-6; i++) { const k2 = clamp(k1 - m1 * (k1 - k0) / ((m1 - m0) || 1e-9), -0.03, 0.04); k0 = k1; m0 = m1; k1 = k2; m1 = run({ Fz, V, p, kap: k1 }).My; } return k1; };
    const fit = (get, set, a0, want, sc) => { let y0 = get(); for (let it = 0; it < 7; it++) { const e = Math.log(y0 / want); if (Math.abs(e) < 0.004) break; const a1 = a0 * Math.exp(-sc * e); set(a1); const y1 = get(), sl = Math.log(y1 / y0) / Math.log(a1 / a0); a0 = a1 * Math.exp(-Math.log(y1 / want) / clamp(sl, 0.1, 3)); set(a0); y0 = get(); } return y0; };
    const bump = () => { F.cal++; ftClear(ft, null); };
    // the sheet's own figures as the game fitted them (before the measured tyre's stiffness and grip are set)
    const kf0 = freeK(spec.Fz0, 20); out.asFitted = { CyPerDeg: +(latF(spec.Fz0, 1, { V: 20, kap: kf0 }) / spec.Fz0).toFixed(4), crr20: +(-run({ Fz: spec.Fz0, V: 20, kap: kf0 }).Fx / spec.Fz0).toFixed(5), params: { kr: Math.round(F.kr), kt: Math.round(F.kt), ky: Math.round(F.ky), es: F.es, ktf: +F.ktf.toFixed(3), kxf: +F.kxf.toFixed(3), gs: +F.gs.toFixed(4), EA: Math.round(F.EA), rhoA: +F.rhoA.toFixed(3) } };
    // the measured tyre's cornering stiffness (0.5 deg), slip stiffness (+-0.5%) and rolling resistance at 20 m/s, and its grip
    const kf = freeK(spec.Fz0, spec.V0);
    for (let pass = 0; pass < 2; pass++) {
      fit(() => latF(spec.Fz0, 0.5, { kap: kf }), v => { F.ktf = v; bump(); }, F.ktf, spec.Kya * Math.tan(0.5 * deg), 1.3);
      fit(() => (run({ Fz: spec.Fz0, kap: kf + 0.005 }).Fx - run({ Fz: spec.Fz0, kap: kf - 0.005 }).Fx) / 0.01, v => { F.kxf = v; bump(); }, F.kxf, spec.Kxk, 1.3);
      const g0 = F.gs, b0 = F.gb, tt0 = F.gt, c0 = F.cv;
      fit(() => { const k = freeK(spec.Fz0, 20); return -run({ Fz: spec.Fz0, V: 20, kap: k }).Fx / spec.Fz0; }, v => { F.gs = g0 * v; F.gb = b0 * v; F.gt = tt0 * v; F.cv = c0 * v; bump(); }, 1, spec.crr20, 1);
    }
    const peakLat = (Fz, extra) => { let best = 0, at = 0; for (const a of [4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20]) { const v = latF(Fz, a, Object.assign({ kap: kf }, extra || {})); if (v > best) { best = v; at = a; } } return { mu: best / Fz, at }; };
    fit(() => peakLat(spec.Fz0).mu, v => { P.mu0 = v; }, P.mu0, spec.muy, 1);
    out.fitted = { ktf: +F.ktf.toFixed(3), kxf: +F.kxf.toFixed(3), hys: +(F.gs / out.asFitted.params.gs).toFixed(3), mu0: +P.mu0.toFixed(3), mu0Surf: +mu00.toFixed(3), kfree: +kf.toFixed(5) };
    // 1. load against deflection at three pressures (standing), and at 100 km/h
    out.vert = [];
    for (const p of [1.8, 2.2, 2.6]) for (const Fz of [1000, 2000, 4000, 6000, 8000]) { const r = run({ Fz, V: 0.001, p, n: 12, m: 4 }); out.vert.push({ p, Fz, d: +((F.R - r.y) * 1000).toFixed(2) }); }
    for (const Fz of [2000, 4000, 6000]) { const r = run({ Fz, V: 27.8, p: pD, kap: kf }); out.vert.push({ p: pD, Fz, V: 27.8, d: +((F.R - r.y) * 1000).toFixed(2) }); }
    // 2. contact patch length and width (standing), its ground pressure
    out.patch = [];
    for (const Fz of loads) { const r = run({ Fz, V: 0.001, n: 12, m: 4 }); let cols = 0; const ny = ft.ny; for (let j = 0; j < ny; j++) { let s = 0; for (let i = 0; i < ft.nx; i++) s += ft.q[i * ny + j]; if (s > 0) cols++; }
      out.patch.push({ Fz, len: +(r.len * 1000).toFixed(1), width: +(F.bt * cols / ny * 1000).toFixed(0), cols }); }
    // 3. standing lateral and longitudinal stiffness at three loads (the rim moved 1 mm, the patch held)
    out.stand = [];
    for (const Fz of [2000, 4000, 6000]) { const r0 = run({ Fz, V: 0.0, n: 10, m: 2 }), y = r0.y;
      const B = { C: [0, y, 0], V: [0, 0, 0], om: 0, uw: [0, 1, 0], fw: [0, 0, 1], aw: [1, 0, 0], Wb: [0, 0, 0], n: [0, 1, 0], tl: [0, 0, 1], tt: [1, 0, 0], p: pD };
      ftClear(ft, null); for (let s = 0; s < 6; s++) ftRun(ft, F, P, G, B, dt, O); for (let s = 0; s < 5; s++) { B.C[0] += 0.0002; ftRun(ft, F, P, G, B, dt, O); } for (let s = 0; s < 3; s++) ftRun(ft, F, P, G, B, dt, O); const cy = -O.F[0] / 0.001;
      B.C[0] = 0; ftClear(ft, null); for (let s = 0; s < 6; s++) ftRun(ft, F, P, G, B, dt, O); for (let s = 0; s < 5; s++) { B.C[2] += 0.0002; ftRun(ft, F, P, G, B, dt, O); } for (let s = 0; s < 3; s++) ftRun(ft, F, P, G, B, dt, O); const cx = -O.F[2] / 0.001;
      const Bz = Object.assign({}, B, { C: [0, y, 0], fw: [0, 0, 1], aw: [1, 0, 0] }); ftClear(ft, null); for (let s = 0; s < 6; s++) ftRun(ft, F, P, G, Bz, dt, O);
      for (let s = 0; s < 5; s++) { const th = 0.0005 * (s + 1); Bz.fw = [Math.sin(th), 0, Math.cos(th)]; Bz.aw = [Math.cos(th), 0, -Math.sin(th)]; ftRun(ft, F, P, G, Bz, dt, O); } for (let s = 0; s < 3; s++) ftRun(ft, F, P, G, Bz, dt, O);
      out.stand.push({ Fz, cy: Math.round(cy), cx: Math.round(cx), cpsi: Math.round(Math.abs(O.M[1]) / 0.0025) }); }
    // 4. pure side slip at four loads: Fy and the aligning moment
    out.lat = {}; const kfz = {}; for (const Fz of loads) kfz[Fz] = freeK(Fz, spec.V0);
    for (const Fz of loads) out.lat[Fz] = alphas.map(a => { const r = run({ Fz, al: a * deg, kap: kfz[Fz] }); return [a, Math.round(-r.Fy), +(r.Mz).toFixed(1)]; });
    // 5. pure slip (driving and braking) at four loads
    out.lon = {};
    for (const Fz of loads) out.lon[Fz] = kaps.map(k => [k, Math.round(run({ Fz, kap: kfz[Fz] + k }).Fx), Math.round(run({ Fz, kap: kfz[Fz] - k / (1 + k) * (1 + kfz[Fz]) }).Fx)]);
    out.kfz = kfz;
    // 6. camber thrust (no slip angle) at the nominal load: 2 and 4 degrees each way
    out.cam = [-4, -2, 2, 4].map(gd => { const r = run({ Fz: spec.Fz0, gam: gd * deg, kap: kf }); return [gd, Math.round(r.Fy), +(r.Mz).toFixed(1)]; });
    // 7. pressure: cornering stiffness, peak lateral grip, slip stiffness and the aligning moment at 1 deg, at 1.8 and 2.6 bar
    out.pres = [1.8, 2.2, 2.6].map(p => { const k = freeK(spec.Fz0, spec.V0, p); return { p, Fy05: Math.round(latF(spec.Fz0, 0.5, { p, kap: k })), Kx: Math.round((run({ Fz: spec.Fz0, p, kap: k + 0.005 }).Fx - run({ Fz: spec.Fz0, p, kap: k - 0.005 }).Fx) / 0.01), Mz1: +run({ Fz: spec.Fz0, p, al: deg, kap: k }).Mz.toFixed(1), pk: peakLat(spec.Fz0, { p }) }; });
    // 8. rolling resistance: speed, load and pressure; and the effective rolling radius at each load
    out.rr = [];
    for (const V of [5, 10, 16.7, 22.2, 30, 40, 55.6]) { const k = freeK(spec.Fz0, V); out.rr.push({ V, Fz: spec.Fz0, p: pD, crr: +(-run({ Fz: spec.Fz0, V, kap: k }).Fx / spec.Fz0).toFixed(5), Re: +(F.R / (1 + k)).toFixed(5) }); }
    for (const Fz of [2000, 3000, 6000, 8000]) { const k = freeK(Fz, spec.V0); out.rr.push({ V: spec.V0, Fz, p: pD, crr: +(-run({ Fz, kap: k }).Fx / Fz).toFixed(5), Re: +(F.R / (1 + k)).toFixed(5) }); }
    for (const p of [1.8, 2.6]) { const k = freeK(spec.Fz0, spec.V0, p); out.rr.push({ V: spec.V0, Fz: spec.Fz0, p, crr: +(-run({ Fz: spec.Fz0, p, kap: k }).Fx / spec.Fz0).toFixed(5) }); }
    // 8b. ISO 28580's rolling resistance test: 80 km/h, 80% of the load index's load (91: 615 kg), 210 kPa
    { const Fz = 0.8 * 615 * 9.81, k = freeK(Fz, 22.22, 2.1); out.iso = { Fz: Math.round(Fz), crr: +(-run({ Fz, V: 22.22, p: 2.1, kap: k }).Fx / Fz).toFixed(5) }; }
    // 9. relaxation: a 1 degree step at 16.7 m/s at the nominal load
    { const r0 = run({ Fz: spec.Fz0, kap: kf, n: 60 }), y = r0.y, B = { C: [0, y, 0], V: [0, 0, spec.V0], om: spec.V0 * (1 + kf) / F.R, uw: [0, 1, 0], fw: [0, 0, 1], aw: [1, 0, 0], Wb: [0, 0, 0], n: [0, 1, 0], tl: [0, 0, 1], tt: [1, 0, 0], p: pD };
      for (let s = 0; s < 40; s++) { ftRun(ft, F, P, G, B, dt, O); B.C[2] += B.V[2] * dt; }
      const a = deg; B.V[0] = spec.V0 * Math.sin(a); B.V[2] = spec.V0 * Math.cos(a); B.om = spec.V0 * Math.cos(a) * (1 + kf) / F.R; const tr = [];
      for (let s = 0; s < 200; s++) { ftRun(ft, F, P, G, B, dt, O); B.C[0] += B.V[0] * dt; B.C[2] += B.V[2] * dt; tr.push(-O.F[0]); }
      const fin = tr[tr.length - 1], i63 = tr.findIndex(v => v >= 0.632 * fin); out.relax = { fin: Math.round(fin), d63: +((i63 + 1) * spec.V0 * dt).toFixed(3), first: tr.slice(0, 12).map(v => Math.round(v)) }; }
    // 10. modes (rim fixed, unloaded, standing), from the ring's own parameters
    { const s = ftAt(F, pD), R2 = F.R * F.R, R4 = R2 * R2, rA = F.rhoA, EAR = F.EA / R2, eY = F.EIy / R4, f = w2 => +(Math.sqrt(Math.max(0, w2)) / (2 * Math.PI)).toFixed(1);
      const e2 = (a, b, d, m) => { const tr = (a + d) / m, det = (a * d - b * b) / (m * m), dis = Math.sqrt(Math.max(0, tr * tr / 4 - det)); return tr / 2 - dis; };
      const n1 = 1, eb1 = 0; const ip1 = e2(s.kr + eb1 + EAR, -EAR, s.kt + EAR, rA);
      const op = n => { const n2 = n * n, gj = F.GJ * n2 / R2, cN = F.nc > 0 ? 1 / (1 + n2 / (F.nc * F.nc)) : 1, yy = eY * n2 * n2 + gj * cN * cN / R2, yb = cN * (eY * n2 * F.R + gj / F.R), bb = eY * R2 * cN * cN + gj, KY = s.ky + yy + s.T0 * n2 / R2, KB = s.kb + bb + s.T0 * F.bt * F.bt / 12 * n2 / R2; return (KY - yb * yb / KB) / rA; };
      out.modes = { windup: f(s.kt / rA), long_vert: f(ip1), lat: f(op(0)), yaw_camber: f(op(1)), rhoA: +rA.toFixed(3), beltMass: +(rA * 2 * Math.PI * F.R).toFixed(2) }; }
    out.final = { kr: Math.round(F.kr), kt: Math.round(F.kt), ky: Math.round(F.ky), es: F.es, EA: Math.round(F.EA), gap: F.gap, R: F.R, bt: F.bt, ps: F.ps };
    return out;
  }, spec, loads, alphas, kaps);
  // the measured tyre (MF), same conditions
  const deg = Math.PI / 180, mf = { lat: {}, lon: {}, cam: null, pres: null, rr: [], vert: [], patch: [], stand: [] };
  const sy = (f, x) => (f(x) - f(-x)) / 2;
  for (const Fz of loads) { mf.lat[Fz] = alphas.map(a => [a, Math.round(-sy(x => M.Fy0(x, Fz).Fy, a * deg)), +sy(x => M.Mz0(x, Fz).Mz, a * deg).toFixed(1)]); mf.lon[Fz] = kaps.map(k => [k, Math.round(M.Fx0(k, Fz).Fx), Math.round(M.Fx0(-k / (1 + k), Fz).Fx)]); }
  // (camber: towards the lean positive; the ring's +gam leans its top to its left, +x, the measured tyre's ISO +gamma to its right)
  mf.cam = [-4, -2, 2, 4].map(g => [g, Math.round(-sy(x => M.Fy0(0, Fz0, M.p0, x).Fy, g * deg)), +(-sy(x => M.Mz0(0, Fz0, M.p0, x).Mz, g * deg)).toFixed(1)]);
  mf.pres = [1.8, 2.2, 2.6].map(p => { const pa = p * 1e5; let best = 0, at = 0; for (let a = 1; a <= 20; a += 0.25) { const v = -sy(x => M.Fy0(x, Fz0, pa).Fy, a * deg); if (v > best) { best = v; at = a; } } return { p, Fy05: Math.round(-sy(x => M.Fy0(x, Fz0, pa).Fy, 0.5 * deg)), Kx: Math.round(M.Fx0(0, Fz0, pa).Kx), Mz1: +sy(x => M.Mz0(x, Fz0, pa).Mz, deg).toFixed(1), pk: { mu: +(best / Fz0).toFixed(3), at } }; });
  for (const V of [5, 10, 16.7, 22.2, 30, 40, 55.6]) mf.rr.push({ V, Fz: Fz0, crr: +(M.My(Fz0, V) / (Fz0 * R0)).toFixed(5), Re: +M.Re(Fz0, V / R0).toFixed(5) });
  for (const Fz of [2000, 3000, 6000, 8000]) mf.rr.push({ V: V0, Fz, crr: +(M.My(Fz, V0) / (Fz * R0)).toFixed(5), Re: +M.Re(Fz, V0 / R0).toFixed(5) });
  for (const p of [1.8, 2.6]) mf.rr.push({ V: V0, Fz: Fz0, p, crr: +(M.My(Fz0, V0, p * 1e5) / (Fz0 * R0)).toFixed(5) });
  for (const p of [1.8, 2.2, 2.6]) for (const Fz of [1000, 2000, 4000, 6000, 8000]) mf.vert.push({ p, Fz, d: +(M.defl(Fz, p * 1e5) * 1000).toFixed(2) });
  for (const Fz of [2000, 4000, 6000]) mf.vert.push({ p: 2.2, Fz, V: 27.8, d: +(M.defl(Fz, M.p0, 27.8 / R0) * 1000).toFixed(2) });
  for (const Fz of loads) { const q = M.patch(Fz); mf.patch.push({ Fz, len: +(2 * q.a * 1000).toFixed(1), width: +(2 * q.b * 1000).toFixed(0) }); }
  for (const Fz of [2000, 4000, 6000]) { const c = M.cxy(Fz); mf.stand.push({ Fz, cy: Math.round(c.cy), cx: Math.round(c.cx), cpsi: P.YAW_STIFFNESS }); }
  mf.modes = { windup: P.FREQ_WINDUP, long_vert: P.FREQ_LONG, lat: P.FREQ_LAT, yaw_camber: P.FREQ_YAW, beltMass: P.BELT_MASS };
  mf.relax = { sigma_from_stiffness: +(spec.Kya / P.LATERAL_STIFFNESS).toFixed(3) };
  { const Fz = 0.8 * 615 * 9.81; mf.iso = { Fz: Math.round(Fz), crr: +(M.My(Fz, 22.22, 2.1e5) / (Fz * R0)).toFixed(5) }; }
  const res = { spec, ring: R, mf };
  fs.writeFileSync(process.env.OUT || 'work/ftev/real.json', JSON.stringify(res, null, 1));
  console.log(JSON.stringify({ spec, fitMs: R.fitMs, fric: R.fric, asFitted: R.asFitted, fitted: R.fitted, final: R.final, modes: [R.modes, mf.modes], relax: [R.relax, mf.relax], iso: [R.iso, mf.iso] }));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
