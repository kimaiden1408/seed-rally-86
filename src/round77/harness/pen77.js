// Round 77: how far a tyre is pressed into the ground in ordinary driving - the stage AI (pace 0.95, no mistakes, damage
// off) driving whole stages of several kinds (forest jumps, fast crests, mountain hairpins, rallycross), classic tyre and
// flexible ring - so the limit put on a tyre's spring can sit above anything driving gives. Per run: the deepest press,
// the heaviest load, and how many steps pressed past each of a few depths.
// usage: node harness/pen77.js PAGE [stages seed:type,...] [ft]
const L = require('./lib46');
(async () => {
  const H = await L.open(process.argv[2], { net: false, w: 640, h: 360 }), page = H.page;
  const ST = (process.argv[3] || '11:forest,12:forest,13:fast,14:fast,15:mountain,16:twisty,17:arctic,18:cedar,19:hedges,20:redearth').split(','), FT = process.argv[4] === 'ft';
  await page.waitForFunction(() => typeof StageAI === 'object' && typeof stepCar === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
  for (const st of ST) {
    const r = await page.evaluate((st, FT, NOG) => {
      const [seed, type] = st.split(':'); const out = { st, type };
      try {
        const T = dressRoad(generateStage(seed, { type }), { time: 'midday', wx: 'clear', wet: 0 }, REGIONS[type] || REGIONS.fast, 12); if (!NOG) buildGround(T); resetStones(T);
        const base = CARS[0], env = { surface: T.surface, air: T.air != null ? T.air : 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env); if (FT && typeof ftPrep === 'function') ftPrep(S);
        const a = StageAI.make(T, S, { pace: 0.95, err: 0, aggr: 0.5 }, 'off', mulberry32(7)); a.ev = []; a.pace = 0.95; const c = a.c, dt = STAGE_AI.dt, fi = T.finishIdx; let prI = T.startIdx, thinkT = 0;
        const D = [0.07, 0.09, 0.1, 0.12, 0.14, 0.16, 0.2], cnt = D.map(() => 0); let pMax = 0, fMax = 0, steps = 0, air = 0, airMax = 0, vMax = 0;
        while (a.t < 900) { const I = StageAI.drive(a, dt), I2 = driveHelp(c, S, I, a.H, dt, a.A); stepCar(c, S, I2, dt, T, FT ? { ft: true } : {}); c.ev.length = 0; a.t += dt; steps++;
          if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
          for (const w of c.w) { const p = w.pen || 0; if (p > pMax) pMax = p; if (w.Fz > fMax) fMax = w.Fz; for (let k = 0; k < D.length; k++) if (p > D[k]) cnt[k]++; }
          if (!c.grounded) { air += dt; if (air > airMax) airMax = air; } else air = 0; vMax = Math.max(vMax, Math.hypot(c.u, c.v));
          if (c.hint > prI && c.hint <= prI + 30) prI = c.hint; if (prI >= fi || a.rec > STAGE_AI.maxRec) break; }
        Object.assign(out, { done: prI >= fi, t: Math.round(a.t), steps, pMax: Math.round(pMax * 1000) / 1000, fMaxKN: Math.round(fMax / 100) / 10, past: D.map((d, k) => d + ':' + cnt[k]).join(' '), airMax: Math.round(airMax * 100) / 100, vMax: Math.round(vMax * 3.6) });
      } catch (e) { out.err = String(e && e.stack || e).slice(0, 300); }
      return out; }, st, FT, !!process.env.NOG);
    console.log(JSON.stringify(r));
  }
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
