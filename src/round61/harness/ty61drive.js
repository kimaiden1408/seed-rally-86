// Round 61: a Workshop build on tyres of its own design, driven round a real circuit by a steady driver, as the game's
// physics runs it (stepCar; FT=1 the flexible ring as the player's car runs it, after ftPrep): for each design, one lap
// driven by the game's own crew driver (StageAI, its pace planned on the car's tyres: stagePace),
// and what came of it - the lap's time, the most lateral acceleration held over a second, how far it ran wide, its tyres'
// tread temperatures (mean and most, each axle), their wear and running pressures, each axle's wheels' rolling speed
// against the car's (their radius, as built), and anything not a number.
// node harness/ty61drive.js [pack] [out.json]   env PAGE (default work/site61/index.html), FT, LAPS, BODY, ONLY (names)
const L = require('./lib46'), fs = require('fs'), path = require('path');
const A = (con, W, AR, rim, rw, pat, td, rub, whl) => [con, W, AR, rim, rw, pat, td, rub, whl].join(',');
const LIST = [
  // name, front, rear (null: as front), the lateral acceleration aimed at (g)
  ['rally sets (the game\'s own)', null, null, 1.15],
  ['vintage cord 30 x 3½ (light car)', A('hpcord', 75, 100, 24, 1.75, 'nonskid', 8, 'natB', 'wood'), A('hpcord', 90, 100, 23, 2, 'nonskid', 8, 'natB', 'wood'), 0.62, 'lugger_18'],
  ['rally sets, light car', null, null, 1.15, 'lugger_18'],
  ['balloon 6.00-16 (light car)', A('balloon', 152, 105, 16, 4, 'nonskid', 9.5, 'natB', 'steel'), null, 0.66, 'lugger_18'],
  ['1950s GP 5.50-16 / 6.50-16 (light car)', A('xply', 140, 95, 16, 4, 'rib', 8, 'race30', 'wirea'), A('xply', 165, 95, 16, 4.5, 'rib', 8, 'race30', 'wirea'), 0.76, 'lugger_18'],
  ['road summer 225/45 R17', A('radS', 225, 45, 17, 7.5, 'road', 8, 'road', 'cast'), null, 0.95],
  ['semi-slick 255/40 R17', A('radS', 255, 40, 17, 9, 'tarmac', 6, 'semi', 'forged'), null, 1.08],
  ['GT3 slicks 30/68-18 / 31/71-18', A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), A('race', 310, 41, 18, 13, 'slick', 4, 'slkM', 'forged'), 1.25],
  ['1975 F1 slicks 20.0 x 9.2-13 / 26.0 x 16.2-13', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 18, 'slick', 4, 'race70', 'castmg'), 1.15],
  // (the game's rally tarmac tyres copied as designs: in the Carrack's own tarmac sizes, and the Workshop's 235/40 R18 -
  // against the rally sets above, what a design's own sheet does where the tyre is the same)
  ['rally tarmac copy, the Carrack\'s sizes 235/45 R15 / 285/40 R15', A('rally', 235, 45, 15, 8, 'tarmac', 7, 'rallyS', 'forged'), A('rally', 285, 40, 15, 10, 'tarmac', 7, 'rallyS', 'forged'), 1.15, 'carrack_24', 'copy'],
  ['rally tarmac copy, 235/40 R18 (on BODY)', A('rally', 235, 40, 18, 8, 'tarmac', 7, 'rallyS', 'forged'), null, 1.15, null, 'copy'],
  ['rally sets on BODY', null, null, 1.15, null, 'copy'],
  // (four-wheel drive with a viscous centre: tyres of one size and of two; the centre coupling should carry next to nothing on a straight)
  ['4WD: rally sets', null, null, 1.15, 'halberd_x4'],
  ['4WD: GT3 slicks, 679 / 711 mm', A('race', 300, 37, 18, 12.5, 'slick', 4, 'slkM', 'forged'), A('race', 310, 41, 18, 13, 'slick', 4, 'slkM', 'forged'), 1.25, 'halberd_x4'],
  ['4WD: 1975 F1 slicks, 510 / 660 mm', A('xply', 235, 38, 13, 10, 'slick', 4, 'race70', 'castmg'), A('xply', 410, 40, 13, 18, 'slick', 4, 'race70', 'castmg'), 1.15, 'halberd_x4']
];
(async () => {
  const pack = process.argv[2] || 'inje', PAGE = process.env.PAGE || 'work/site61/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof ty61Code === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), only = process.env.ONLY ? process.env.ONLY.split('|') : null, out = [];
  for (const [name, f, r, Alat, bodyOf, tag] of LIST) { if (only ? !only.some(o => name.includes(o)) : tag === 'copy') continue;
    const R = await H.page.evaluate((txt, name, f, r, Alat, FT, laps, body, pace2) => {
      COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const S0 = cuBody(body), B = cuStockBuild(S0); B.name = 'Tyre test'; B.tyd = f ? ty61Code([ty61Axle(f), ty61Axle(r || f)]) : '';
      const S = cuRegister('cu_t61' + Math.floor(Math.random() * 1e6), B), env = { surface: T.surface, air: 20, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false };
      const su = setupRec(S, env), E = setupSpec(S, su, env); if (FT) ftPrep(E);
      const P = T.pts, N = T.cN || P.length, dt = STAGE_AI.dt, g = 9.81, fi = T.finishIdx, s0 = T.startIdx;
      // (two laps from the start: the first at an easier pace, warming the tyres - a racing tyre is driven into its window
      // - the second as the crew drives a stage, its tyres as the first left them)
      let a = null, c = null, t = 0, wide = 0, nan = 0, latW = [], latMax = 0, rollChk = [], cenT = [], spMax = 0, prI = s0, warmT = null, warm = null;
      const RX = E.tyRAx || [wheelOf(E).R, wheelOf(E).R], Tmax = [0, 0], log = [];
      for (const [pace, last] of [[0.8, false], [pace2, true]]) {
        resetStones(T); const R = mulberry32(61); a = StageAI.make(T, E, { pace, aggr: 0.4, err: 0 }, 'real', R); c = a.c; a.ev = []; a.pace = pace; let thinkT = 0; prI = s0;
        if (warm) c.tyre = warm;
        latW = []; latMax = 0; wide = 0; spMax = 0; rollChk = []; cenT = []; Tmax[0] = Tmax[1] = 0;
        while (a.t < 900) {
          const I = StageAI.drive(a, dt), I2 = driveHelp(c, E, I, a.H, dt, a.A); stepCar(c, E, I2, dt, T, FT ? { ft: true } : {}); c.ev.length = 0; a.t += dt; t = a.t;
          if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
          if (c.hint > prI && c.hint <= prI + 30) prI = c.hint;
          const sp = Math.hypot(c.u, c.v); spMax = Math.max(spMax, sp);
          if (!isFinite(c.x) || !isFinite(c.u) || c.w.some(w => !isFinite(w.omega) || (w.Fx != null && !isFinite(w.Fx)))) { nan++; log.push(['nan', t]); break; }
          // (the lateral acceleration: the car's speed across its heading's turning, averaged over a second)
          latW.push(sp > 6 && Math.abs(Math.atan2(c.v, Math.abs(c.u))) < 0.15 ? Math.abs(c.r || 0) * sp / g : 0); if (latW.length > 240) latW.shift(); if (latW.length === 240) latMax = Math.max(latMax, latW.reduce((x, y) => x + y, 0) / 240);
          const L0 = locate(T, c.x, c.z, c.hint | 0); if (Math.abs(L0.lat) > L0.w / 2 + 0.5) wide += dt;
          // (rolling: each axle's tread speed against the car's, on a straight at a steady speed)
          if (sp > 25 && Math.abs(c.r || 0) < 0.01 && rollChk.length < 300 && Math.round(t * 240) % 24 === 0) { rollChk.push([c.w[0].omega * RX[0] / sp, c.w[2].omega * RX[1] / sp]); cenT.push(Math.abs((c.dfT || [0, 0, 0])[2])); }
          for (let w = 0; w < 4; w++) { const tw = c.tyre[w]; Tmax[w < 2 ? 0 : 1] = Math.max(Tmax[w < 2 ? 0 : 1], tw.T); }
          if (Math.round(t * 240) % (240 * 10) === 0) log.push([last ? 'L2' : 'L1', Math.round(t), Math.round(sp * 3.6), Math.round((c.tyre[0].T + c.tyre[1].T) / 2), Math.round((c.tyre[2].T + c.tyre[3].T) / 2)]);
          if (c.dmg && c.dmg.dead) break; if (a.rec > STAGE_AI.maxRec) break; if (prI >= fi) break; }
        if (!last) { warmT = +(a.t + a.pen).toFixed(2); warm = c.tyre.map(q => JSON.parse(JSON.stringify(q, (k, v) => v instanceof Float64Array ? Array.from(v) : v))); for (const q of warm) for (const k of ['Ts', 'Tb', 'wz']) if (q[k]) q[k] = Float64Array.from(q[k]); } }
      const done = prI >= fi, lapT = [warmT, done ? +(a.t + a.pen).toFixed(2) : null], prog = prI - s0;
      const ty = c.tyre, ax = j => [ty[2 * j], ty[2 * j + 1]], av = (a, k) => a.reduce((s, x) => s + x[k], 0) / a.length, rc = rollChk.length ? [av(rollChk, 0), av(rollChk, 1)].map(v => +v.toFixed(4)) : null;
      const hs = E.tySh || [], r3 = v => Math.round(v * 1000) / 1000;
      return { name, ft: !!FT, laps: lapT, t: +t.toFixed(1), done, km: +(prog * STEP / 1000).toFixed(2), vmaxKmh: Math.round(spMax * 3.6), rec: a.rec, latMax: +latMax.toFixed(3), wide: +wide.toFixed(1), nan, compound: E.tyreC.name, dims: hs.map(h => h.dim), radii: RX.map(v => +v.toFixed(3)),
        rolling: rc, tread: [0, 1].map(j => Math.round(av(ax(j), 'T'))), treadMax: Tmax.map(Math.round), window: (E.tyreCx || [E.tyreC, E.tyreC]).map(C => C.Topt + '±' + Math.round(C.win)),
        wear: [0, 1].map(j => r3(av(ax(j), 'w'))), pHot: [0, 1].map(j => +av(ax(j), 'p').toFixed(2)), pCold: [su.pF, su.pR], pOpt: E.pOptAx || [E.pOpt, E.pOpt], centreNm: cenT.length ? Math.round(cenT.reduce((x, y) => x + y, 0) / cenT.length) : null, centreHeat: c.dfE ? Math.round(c.dfE[1]) : null, fs: E.fs, damage: (c.dmg.news || []).slice(0, 6), log };
    }, txt, name, f, r, Alat, process.env.FT === '1', +(process.env.LAPS || 1), bodyOf || process.env.BODY || 'carrack_24', +(process.env.PACE || 0.94));
    out.push(R); console.log(JSON.stringify(R)); }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(out.errors.slice(0, 4)));
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ runs: out, errors: out.errors }, null, 1)); await H.close();
})().catch(e => { console.error(e); process.exit(1); });
