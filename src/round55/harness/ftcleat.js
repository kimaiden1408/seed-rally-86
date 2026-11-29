// Obstacle tests against measurement (29 November 2026): the 1999 FTire paper's Figs. 5 and 6 - a car tyre on a fixed
// spindle at about 2.95 kN, rolling at 40, 80 and 120 km/h over a flat triangle 10 mm high and 200 mm long, and over a
// cleat 28 mm long and 10 mm high (its top corners chamfered 5 mm), wheel load and fore-aft force measured against time.
// The game's ring built as the TNO 205/60 R15 (ftreal.js's way: the game's fit to the data sheet, then the measured tyre's
// cornering and slip stiffness, rolling resistance and grip), the spindle held, the wheel free to spin on its inertia,
// the road a flat drum; the obstacle given to the ring exactly (G.prof) or as the game samples a road (every 2.5 cm).
// node harness/ftcleat.js   env PAGE, TIR, IW (wheel inertia, kg m2: 1.0), OUT
const L = require('./lib46'), fs = require('fs'), MF = require('./mf62');
(async () => {
  const P = MF.readTir(process.env.TIR || '/home/claude/opentire/sandbox/MFeval_to_C++/TNO_car205_60R15.tir'), M = MF.make(P);
  const R0 = M.R0, Fz0 = M.Fz0, d1 = M.defl(Fz0), d2 = 2 * d1;
  const spec = { R0, W: P.WIDTH, H: R0 - P.RIM_RADIUS, pD: M.p0 / 1e5, Fz0, mass: P.MASS, mBelt: P.BELT_MASS, kzSec: Fz0 / d1, d2, Fz2: M.Fz(d2), clat: P.LATERAL_STIFFNESS, clong: P.LONGITUDINAL_STIFFNESS,
    crr20: M.My(Fz0, 20) / (Fz0 * R0), ext: 100 * P.Q_V1 * Math.pow(55.56 / M.V0, 2), Kya: Math.abs(M.Kya(Fz0)), Kxk: M.Fx0(0, Fz0).Kx, muy: Math.abs(M.Fy0(0.1, Fz0).muy), bt: 0.16, V0: M.V0, Iw: +(process.env.IW || 1.0) };
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof ftRigRun === 'function' && typeof ftCal === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(spec => {
    const out = {}, dt = 1 / 240, deg = Math.PI / 180, C = TYRE_C.rd, B0 = TYRE_BUILD.road;
    const TB = { fam: 'road', B: spec.W, bt: spec.bt, H: spec.H, h0: 0.008, void: B0.void, blk: B0.blk, ps: B0.ps, studs: 0, sh: 0, G: C.G, Topt: C.Topt, Fz0: spec.Fz0,
      Cc0: 120000 * Math.pow(spec.W / 0.205, 1.5) * Math.sqrt(0.13 / spec.H), Ky0: 115000 * Math.pow(spec.W / 0.205, 0.6) * Math.pow(0.13 / spec.H, 1.6), kyK: 1, kxK: 1,
      kt: spec.kzSec, crr0: spec.crr20 / (1 + 0.15 * (20 / 27.8) * (20 / 27.8)), rK: 0, vdK: 1, EIk: 1, EIyk: 1, GJk: 1, mBelt: spec.mBelt,
      sheet: { clat: spec.clat, clong: spec.clong, Fz2: spec.Fz2, d2: spec.d2, ext: spec.ext, dynK: 0.1, vDyn: 60 / 3.6, cvQ: 0.05, mass: spec.mass } };
    const WH = { R: spec.R0, kt: spec.kzSec, ca: 1 }, pD = spec.pD, F = ftRing(TB, WH, pD);
    const TPx = Object.assign({}, TP), MX = { n: 1, k: ['tarmac'], w: [1], wet: 0, pool: 0 }; tyreSurf(TPx, TB, 'road', MX, C.wet, 1, 1, 1, 0, 0);
    const P = ftFricNew(FTY); ftFric(P, TPx, TB, F, 'road', MX, 1, 0); P.gz.fill(1); P.ct.fill(TB.G * 1e6 * (1 - TB.void) * TB.blk / (TB.h0 + 0.003));
    // (the measured tyre's stiffness and grip, as ftreal.js finds them: kept from its run)
    F.ktf = spec.fit ? spec.fit.ktf : 0.565; F.kxf = spec.fit ? spec.fit.kxf : 1.414; P.mu0 = 1.133; F.cal++;
    // the obstacles: height against distance along the drum (m), and the ring's ground made of it - exactly, or sampled
    // every FTG as the game samples a road (three lines across, the same profile on each)
    const tri = x => x > 0 && x < 0.2 ? 0.01 * (x < 0.1 ? x / 0.1 : (0.2 - x) / 0.1) : 0;
    const cleat = x => { if (x <= 0 || x >= 0.028) return 0; const e = Math.min(x, 0.028 - x); return e >= 0.005 ? 0.01 : 0.005 + e; }; // (10 mm high, its top corners chamfered 5 mm)
    const ftH0 = ftH; let PROF = null, X0 = 0;
    ftH = function (G, x, z, o) { if (G.k !== 9) return ftH0(G, x, z, o); const u = x - X0, h = PROF(u), s = (PROF(u + 0.0005) - PROF(u - 0.0005)) / 0.001; o.h = h; o.gx = s; o.gz = 0; return o; };
    const sampled = f => { const g = FTG; return x => { const i = Math.floor(x / g), t = x / g - i; return f(i * g) * (1 - t) + f((i + 1) * g) * t; }; };
    const runObs = (prof, Vkmh, Fs) => { const V = Vkmh / 3.6, ft = ftNew(FTX, FTY), O = ftAcc(FTY), G = { k: 9 }; X0 = 1e9; // (the obstacle placed 0.3 s ahead once the spindle is set)
      const B = { C: [0, F.R - Fs / spec.kzSec, 0], V: [V, 0, 0], om: V / F.R, uw: [0, 1, 0], fw: [1, 0, 0], aw: [0, 0, -1], Wb: [0, 0, 0], n: [0, 1, 0], tl: [1, 0, 0], tt: [0, 0, -1], p: pD };
      // (the spindle's height for the static load, found rolling on the flat first)
      PROF = () => 0; for (let it = 0; it < 6; it++) { for (let s = 0; s < 30; s++) { ftRun(ft, F, P, G, B, dt, O); B.C[0] += V * dt; B.om += -O.M[2] * dt / spec.Iw; } B.C[1] += (O.F[1] - Fs) / (spec.kzSec * 1.1); }
      PROF = prof; X0 = B.C[0] + 0.3 * V; const tr = [];
      for (let s = 0; s < Math.round(0.42 * 240); s++) { ftRun(ft, F, P, G, B, dt, O); B.om += -O.M[2] * dt / spec.Iw; B.C[0] += V * dt; tr.push([+(s * dt - 0.3 + 0.02).toFixed(4), Math.round(O.F[1]), Math.round(O.F[0]), +B.om.toFixed(3)]); }
      return tr; };
    out.Fs = 2950; out.fit = { ktf: F.ktf, kxf: F.kxf, mu0: P.mu0 };
    out.tri = {}; out.cleat = {}; out.triS = {}; out.cleatS = {};
    for (const v of [40, 80, 120]) { out.tri[v] = runObs(tri, v, 2950); out.cleat[v] = runObs(cleat, v, 2950); out.triS[v] = runObs(sampled(tri), v, 2950); out.cleatS[v] = runObs(sampled(cleat), v, 2950); }
    ftH = ftH0; return out;
  }, spec);
  fs.writeFileSync(process.env.OUT || 'work/ftev/cleat.json', JSON.stringify(R));
  // (the measured curves' key points, read off the paper's Figs. 5 and 6: time of the obstacle's arrival about 0.02 s)
  for (const k of ['tri', 'cleat', 'triS', 'cleatS']) for (const v of [40, 80, 120]) { const tr = R[k][v].filter(r => r[0] >= 0 && r[0] <= 0.1); const fz = tr.map(r => r[1]), fx = tr.map(r => r[2]);
    console.log(k.padEnd(6), v, 'Fz max', Math.max(...fz), 'min', Math.min(...fz), ' Fx max', Math.max(...fx), 'min', Math.min(...fx), ' steps in 0..0.1 s', tr.length, ' Fz trace', tr.filter((r, i) => i % 2 === 0).map(r => r[1]).join(' ')); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
