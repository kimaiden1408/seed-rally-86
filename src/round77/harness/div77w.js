// Round 77: where two builds' runs of the same stage crew part ways - the stage AI driving one stage (as pen77), the car's
// state hashed every step; prints the first step whose state differs from the other build's, with what each wheel was
// doing over the steps before it (the deepest press, the rim's overflow, the ground's slope under it, the sudden rises).
// usage: node harness/div77.js PAGE_A PAGE_B seed:type [ft]
const L = require('./lib46');
(async () => {
  const [PA, PB, ST, FT] = process.argv.slice(2), KS = +(process.env.KSTOP || 0), run = async PAGE => { const H = await L.open(PAGE, { net: false, w: 480, h: 300 }), page = H.page;
    await page.waitForFunction(() => typeof StageAI === 'object' && typeof stepCar === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 1500));
    await page.evaluate(k => { window.__K0 = k[0]; window.__K1 = k[1]; }, (process.env.KWIN || '0,0').split(',').map(Number)); const r = await page.evaluate((st, ft, KS) => { let sd0 = 4242; Math.random = () => { sd0 = (sd0 * 16807) % 2147483647; return sd0 / 2147483647; }; const [seed, type] = st.split(':'), T = dressRoad(generateStage(seed, { type }), { time: 'midday', wx: 'clear', wet: 0 }, REGIONS[type] || REGIONS.fast, 12); buildGround(T); resetStones(T);
      const base = CARS[0], env = { surface: T.surface, air: T.air != null ? T.air : 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env); if (ft) ftPrep(S);
      const a = StageAI.make(T, S, { pace: 0.95, err: 0, aggr: 0.5 }, 'off', mulberry32(7)); a.ev = []; a.pace = 0.95; const c = a.c, dt = STAGE_AI.dt; let thinkT = 0; const hs = [], info = [];
      for (let k = 0; k < (KS || 240 * 600); k++) { const I = StageAI.drive(a, dt), I2 = driveHelp(c, S, I, a.H, dt, a.A); stepCar(c, S, I2, dt, T, ft ? { ft: true } : {}); c.ev.length = 0; a.t += dt; if ((thinkT -= dt) <= 0) { thinkT = 0.1; StageAI.think(a, 0.1); }
        hs.push(c.x * 1e6 + c.yb * 1e3 + c.z); { const w = Math.hypot(c.Wv[0], c.Wv[1], c.Wv[2]); if (w > 3 || (k >= +(window.__K0 || 0) && k <= +(window.__K1 || 0))) (window.__w77 = window.__w77 || []).push([k, Math.round(w * 100) / 100, c.w.map(q => [Math.round((q.sa || 0) * 100) / 100, Math.round((q.sc || 0) * 100) / 100, Math.round((q.pen || 0) * 1000), Math.round((q.Fz || 0) / 100)])]); } info.push([k].concat(c.w.map(w => [Math.round((w.pen || 0) * 1000), Math.round((w.ov77 || 0) * 1000), Math.round(w.Fz / 100), w.n ? Math.round(Math.acos(Math.min(1, w.n[1])) * 57.3) : 0, Math.round((w.g || 0) * 100), Math.round(w.L * 1000)]))); if (info.length > 12) info.shift();
        if (c.hint >= T.finishIdx) break; }
      return { hs: KS ? [] : hs, info, t: a.t, w77: window.__w77 || [] }; }, ST, FT === 'ft', KS); await H.close(); return r; };
  const A = await run(PA), B = await run(PB); if (KS) { console.log("B w", JSON.stringify((B.w77 || []).filter(e => e[0] >= +process.env.KWIN.split(",")[0]))); console.log('A w', JSON.stringify((A.w77 || []).slice(-40))); for (let j = 0; j < A.info.length; j++) { console.log('A', JSON.stringify(A.info[j])); console.log('B', JSON.stringify(B.info[j])); } process.exit(0); } let k = 0; while (k < A.hs.length && k < B.hs.length && A.hs[k] === B.hs[k]) k++;
  const sumW = W => { const runs = []; let cur = null; for (const [k, w] of W) { if (cur && k === cur.e + 1) { cur.e = k; cur.mx = Math.max(cur.mx, w); } else { cur = { s: k, e: k, mx: w }; runs.push(cur); } } return runs.map(r => (r.s / 240).toFixed(2) + 's+' + (r.e - r.s + 1) + ':' + r.mx.toFixed(1)); }; console.log('A spins over 3 rad/s', JSON.stringify(sumW(A.w77))); console.log('B spins over 3 rad/s', JSON.stringify(sumW(B.w77)));
  console.log('A steps', A.hs.length, 't', A.t.toFixed(1), 'B steps', B.hs.length, 't', B.t.toFixed(1), 'first different step', k, '(' + (k / 240).toFixed(2) + ' s)');
  if (k < Math.min(A.hs.length, B.hs.length)) console.log('(the per-wheel trace is kept for the last 240 steps only; rerun to the step if needed)');
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
