// Round 62: the single-seater (or CAR) driven round a real circuit by the game's own crew driver (StageAI), as the game's
// physics runs it: a lap at an easier pace to warm its tyres, then one at PACE; its time, top speed, the most lateral
// acceleration held over a second, how far it ran wide, tyre temperatures, wear and pressures, anything not a number.
// node harness/fm62drive.js [pack] [out.json]   env PAGE (default work/site62/index.html), FT, PACE, CAR
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const pack = process.argv[2] || 'inje', PAGE = process.env.PAGE || 'work/site62/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function' && typeof fm62BuildRig === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), only = process.env.ONLY ? process.env.ONLY.split('|') : null, out = [];
  for (const [name, id] of [['single-seater', process.env.CAR || 'ballista_v10']]) {
    const R = await H.page.evaluate((txt, name, id, FT, laps, pace2, DET, TYD) => {
      COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      let S = CARS.find(q => q.id === id);
      // (round 64: on a class's tyre from the catalogue: TYD = [class starts with, tyre])
      if (TYD) { const g = TY64_SER.find(q => q[0].startsWith(TYD[0])), p = g && g[1].find(q => q[0] === TYD[1]); if (!p) throw new Error('no such tyre'); const B = cuClean(Object.assign({}, cuClean(cuStockBuild(S)), { tyd: ty61Code([ty61Axle(ty61AxStr(p[1])), ty61Axle(ty61AxStr(p[2] || p[1]))]) })); S = cuRegister('cu_drive64', B, true); }
      const env = { surface: T.surface, air: 20, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false };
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
          if (DET && !last && Math.round(t * 240) % 60 === 0) { const li = Math.round(a.li), Vt = a.V && a.V.v ? a.V.v[Math.min(a.V.v.length - 1, li)] : null; log.push(['D', +t.toFixed(2), li, Math.round(sp * 3.6), Vt != null ? Math.round(Vt * 3.6) : null, +a.lat.toFixed(2), +L0.lat.toFixed(1), +(L0.w / 2).toFixed(1), +I2.steer.toFixed(2), +I.throttle.toFixed(2) + '>' + I2.throttle.toFixed(2), +I2.brake.toFixed(2), c.gear, +(c.w[2].omega * (E.tyRAx ? E.tyRAx[1] : wheelOf(E).R) / Math.max(1, c.u) - 1).toFixed(3), Math.round(c.rpm), Math.abs(L0.lat) > L0.w / 2 + 0.5 ? 'W' : '', a.rec]); }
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
        wear: [0, 1].map(j => r3(av(ax(j), 'w'))), grain: [0, 1].map(j => r3(av(ax(j).map(q => ({ g: q.gr || 0 })), 'g'))), blister: [0, 1].map(j => r3(av(ax(j).map(q => ({ g: q.bl || 0 })), 'g'))), blanket: E.blanket || null, pHot: [0, 1].map(j => +av(ax(j), 'p').toFixed(2)), pCold: [su.pF, su.pR], pOpt: E.pOptAx || [E.pOpt, E.pOpt], centreNm: cenT.length ? Math.round(cenT.reduce((x, y) => x + y, 0) / cenT.length) : null, centreHeat: c.dfE ? Math.round(c.dfE[1]) : null, fs: E.fs, damage: (c.dmg.news || []).slice(0, 6), log };
    }, txt, name, id, process.env.FT === '1', +(process.env.LAPS || 1), +(process.env.PACE || 0.94), process.env.DET === '1', process.env.TYD ? JSON.parse(process.env.TYD) : null);
    out.push(R); console.log(JSON.stringify(R)); }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(out.errors.slice(0, 4)));
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ runs: out, errors: out.errors }, null, 1)); await H.close();
})().catch(e => { console.error(e); process.exit(1); });
