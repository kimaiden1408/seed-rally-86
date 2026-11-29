// Endurance on stages (29 November 2026): the stage AI (pace 0.9, no mistakes, damage off) drives the Vireo 4T through
// whole generated stages on the flexible-ring tyres (or the classic, CLASSIC=1), one after another on the same tyres
// (LOOP: how many times round the list), the tyres' heat, pressure and wear logged by distance: what a real loop of
// stages does to a rally tyre (its working temperature, its hot pressure, its tread left at the end).
// node harness/ftstage.js   env PAGE, STAGES (seed:type,...), LOOP (1), CLASSIC, OUT
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof StageAI === 'object' && typeof stepCar === 'function' && typeof ftPrep === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const stages = (process.env.STAGES || '11:fast,12:fast,13:fast').split(',').map(s => { const [seed, type] = s.split(':'); return { seed, type }; });
  const R = { runs: [] }; await H.page.evaluate(() => { window.__ft = { tyres: null, km0: 0 }; });
  for (let l = 0; l < +(process.env.LOOP || 1); l++) for (const st0 of stages) { const r1 = await H.page.evaluate((st, classic) => {
    const out = { runs: [] }, base = CARS.find(s => s.id === 'vireo_4t'); let tyres = window.__ft.tyres, km0 = window.__ft.km0;
    try {
    { const T = dressRoad(generateStage(st.seed, { type: st.type }), { time: 'midday', wx: 'clear', wet: 0 }, REGIONS[st.type] || REGIONS.fast, 12);
      const env = { surface: T.surface, air: T.air != null ? T.air : 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env); ftPrep(S); resetStones(T);
      const a = StageAI.make(T, S, { pace: 0.9, err: 0, aggr: 0.3 }, 'off', mulberry32(7)); a.ev = []; a.pace = 0.9;
      const c = a.c, dt = STAGE_AI.dt, fi = T.finishIdx, s0 = T.startIdx;
      // (the same tyres as the last stage, as they came off it, cooled to the air in between: carried on round a loop)
      if (tyres) for (let i = 0; i < 4; i++) { const tw = c.tyre[i], o = tyres[i]; tw.w = o.w; if (o.wz) { ftHeatInit(tw, FTY); for (let j = 0; j < FTY; j++) tw.wz[j] = o.wz[j]; } }
      let prI = s0, thinkT = 0, t = 0, nextLog = 0, dist = 0, lx = c.x, lz = c.z; const log = [], peak = { Ts: 0, Tb: 0, Tc: 0, Tg: 0, p: 0 }, E = [0, 1, 2, 3].map(() => ({ hys: 0, slide: 0, fz: 0, n: 0 }));
      while (a.t < 1500) {
        const I = StageAI.drive(a, dt), I2 = driveHelp(c, S, I, a.H, dt, a.A); stepCar(c, S, I2, dt, T, classic ? {} : { ft: true }); c.ev.length = 0; a.t += dt;
        if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
        if (!classic) for (let i = 0; i < 4; i++) { const wh = c.w[i]; if (!(wh.Fz > 0)) continue; E[i].hys += (wh.ftQ || 0) * dt; let pc = 0; for (let j = 0; j < FTY; j++) pc += FT_W[i].Pc[j]; E[i].slide += pc * dt; E[i].fz += wh.Fz * dt; E[i].n += dt; }
        if (c.hint > prI && c.hint <= prI + 30) prI = c.hint; dist += Math.hypot(c.x - lx, c.z - lz); lx = c.x; lz = c.z;
        if (a.t >= nextLog) { nextLog += 10; const ty = c.tyre, mean = q => q.reduce((x, y) => x + y, 0) / q.length;
          const row = { t: Math.round(a.t), km: +((km0 + dist) / 1000).toFixed(2), v: Math.round(Math.hypot(c.u, c.v) * 3.6) };
          for (let i = 0; i < 4; i++) { const tw = ty[i]; row['w' + i] = [Math.round(tw.Ts ? mean(tw.Ts) : tw.T), Math.round(tw.Tb ? mean(tw.Tb) : tw.T), Math.round(tw.Tc != null ? tw.Tc : tw.T), Math.round(tw.Tg != null ? tw.Tg : tw.T), +tw.p.toFixed(2), +(tw.w * 100).toFixed(2)];
            peak.Ts = Math.max(peak.Ts, tw.Ts ? Math.max(...tw.Ts) : tw.T); peak.Tb = Math.max(peak.Tb, tw.Tb ? Math.max(...tw.Tb) : tw.T); peak.Tc = Math.max(peak.Tc, tw.Tc != null ? tw.Tc : tw.T); peak.Tg = Math.max(peak.Tg, tw.Tg != null ? tw.Tg : tw.T); peak.p = Math.max(peak.p, tw.p); }
          log.push(row); }
        if (prI >= fi || a.rec > STAGE_AI.maxRec) break;
      }
      km0 += dist; const ty = c.tyre; tyres = ty.map(tw => ({ w: tw.w, wz: tw.wz ? Array.from(tw.wz) : null })); window.__ft.tyres = tyres; window.__ft.km0 = km0;
      const mean = q => q.reduce((x, y) => x + y, 0) / q.length;
      out.runs.push({ seed: st.seed, type: st.type, surface: T.surface, air: T.air, tyre: S.tyreKey, Topt: S.tyreC.Topt, win: S.tyreC.win, pCold: S.pCold[0], pOpt: S.pOpt, done: prI >= fi, t: +a.t.toFixed(1), km: +(dist / 1000).toFixed(2), kmTotal: +(km0 / 1000).toFixed(2),
        heat: E.map(e => ({ hysW: Math.round(e.hys / Math.max(1e-6, e.n)), slideW: Math.round(e.slide / Math.max(1e-6, e.n)), meanFz: Math.round(e.fz / Math.max(1e-6, e.n)) })),
        peak: { Ts: +peak.Ts.toFixed(1), Tb: +peak.Tb.toFixed(1), Tc: +peak.Tc.toFixed(1), Tg: +peak.Tg.toFixed(1), p: +peak.p.toFixed(2) },
        end: ty.map(tw => ({ T: +tw.T.toFixed(1), Tb: tw.Tb ? Array.from(tw.Tb).map(v => +v.toFixed(1)) : null, Tc: tw.Tc != null ? +tw.Tc.toFixed(1) : null, Tg: tw.Tg != null ? +tw.Tg.toFixed(1) : null, p: +tw.p.toFixed(2), w: +(tw.w * 100).toFixed(2), wz: tw.wz ? Array.from(tw.wz).map(v => +(v * 100).toFixed(2)) : null })), log });
    } } catch (e) { out.runs.push({ seed: st.seed, type: st.type, error: String(e && e.stack || e).slice(0, 600), log: [] }); }
    return out;
  }, st0, process.env.CLASSIC === '1'); R.runs.push(...r1.runs); }
  fs.writeFileSync(process.env.OUT || 'work/ftev/stage.json', JSON.stringify(R));
  for (const r of R.runs) { if (r.error) { console.log(r.seed + ':' + r.type, 'ERROR', r.error); continue; } console.log([r.seed + ':' + r.type, r.surface, 'air', r.air, r.tyre, 'Topt', r.Topt, 'win', r.win, 'pCold', r.pCold, 'done', r.done, 't', r.t, 'km', r.km, 'total', r.kmTotal, 'peak', JSON.stringify(r.peak), 'heat', JSON.stringify(r.heat)].join(' '));
    for (const e of r.end) console.log('   end', JSON.stringify(e)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
