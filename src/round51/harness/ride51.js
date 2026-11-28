// Round 51 (from ride49): the same steady driver, with the player's tyre - FT=1 the flexible ring as the player's car
// runs it (stepCar's opts.ft, after ftPrep), else the classic tyre as before - and what each wheel met: every blow
// (dmgHit) with the wheel, where along the run and across the road it fell; each wheel's hardest load (Fz) and where;
// the suspension's hardest closing speed into its bump stops (stopV) and where; the damage news (punctures, wheels off).
// LAT: metres off the road's line (left +), or 'race' for the rival crews' racing line (racingLine), or 'edge' for 1 m
// inside the road's left edge, '-edge' its right. FROM, TO: run points to drive between (default the start to the
// finish). SPEED km/h (default 90). REPS: laps of the whole thing (default 1).
// node harness/ride51.js pack...   env PAGE (default work/site50/index.html), PACKS (default work/site50/real)
const L = require('./lib46'), fs = require('fs');
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site50/index.html', { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  for (const name of process.argv.slice(2)) {
    const txt = fs.readFileSync((process.env.PACKS || 'work/site50/real') + '/' + name + '.json', 'utf8');
    const R = await H.page.evaluate((txt, vmax, LATM, FT, FROM, TO) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: T.surface, air: 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env);
      if (FT) ftPrep(S);
      const i0 = FROM != null ? FROM : T.startIdx, i1 = TO != null ? TO : T.finishIdx;
      const c = makeCar(S, T, i0); c.dmg = newDamage('real'); initTyres(c, T, S, 0);
      const hits = [], was = dmgHit; dmgHit = function (cc, kind, x, yy, z, nx, ny, nz, dv, w) { if (cc === c) { const I = locate(T, c.x, c.z, c.hint | 0); hits.push({ k: kind, dv: +(+dv).toFixed(1), w: w == null ? -1 : w, i: +cc.hint.toFixed(1), s: I.s, lat: +I.lat.toFixed(1), v: +Math.hypot(c.u, c.v).toFixed(1) }); } return was.apply(this, arguments); };
      const P = T.pts, N = P.length, dt = 1 / 240, RL = LATM === 'race' ? racingLine(T) : null; let t = 0, frames = 0, steer = 0, air = 0;
      const kap = i => { const a = P[Math.max(0, i - 4)], b = P[Math.min(N - 1, i + 4)]; return Math.abs(wrapAngle(b.h - a.h)) / (8 * STEP); };
      const Fzn = S.mass * 9.81 / 4, peakF = [0, 0, 0, 0].map(() => ({ F: 0, i: -1, lat: 0, v: 0 })), peakS = [0, 0, 0, 0].map(() => ({ v: 0, i: -1, lat: 0 })), big = [];
      const latAt = k => { if (RL) { const j = k - RL.a; return j >= 0 && j < RL.n ? RL.o[j] : 0; } const q = P[k]; if (LATM === 'edge') return q.w / 2 - 1; if (LATM === '-edge') return -(q.w / 2 - 1); return +LATM || 0; };
      try { for (; t < 3000 && c.hint < i1; t += dt) { const i = c.hint | 0, spd0 = Math.hypot(c.u, c.v), k = Math.min(N - 1, i + Math.max(4, Math.round(spd0 * 0.45 / STEP))), q = P[k], lt = latAt(k), qx = q.x + Math.cos(q.h) * lt, qz = q.z - Math.sin(q.h) * lt, want = Math.atan2(qx - c.x, qz - c.z), d = wrapAngle(want - c.psi);
          let vt = vmax / 3.6; for (let j = i; j < Math.min(N - 1, i + 60); j += 3) { const kk = kap(j), dist = (j - i) * STEP; if (kk > 1e-4) vt = Math.min(vt, Math.sqrt(3 / kk + 2 * 4 * dist)); }
          const sp = Math.hypot(c.u, c.v); steer += (clamp(d * 3, -1, 1) - steer) * 0.5;
          stepCar(c, S, { steer, throttle: sp < vt ? clamp((vt - sp) * 0.6, 0, 1) : 0, brake: sp > vt + 1 ? clamp((sp - vt) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, FT ? { ft: true } : {}); frames++;
          if (!c.grounded) air += dt;
          for (let w = 0; w < 4; w++) { const wh = c.w[w], F = wh.Fz || 0; if (F > peakF[w].F) { const I = locate(T, wh.x, wh.z, c.hint | 0); peakF[w] = { F: Math.round(F), i: +c.hint.toFixed(1), s: I.s, lat: +I.lat.toFixed(1), v: +sp.toFixed(1) }; }
            if ((wh.stopV || 0) > peakS[w].v) { const I = locate(T, wh.x, wh.z, c.hint | 0); peakS[w] = { v: +wh.stopV.toFixed(1), i: +c.hint.toFixed(1), s: I.s, lat: +I.lat.toFixed(1) }; }
            if (F > 4 * Fzn && big.length < 40) { const I = locate(T, wh.x, wh.z, c.hint | 0); big.push([w, Math.round(F / Fzn * 10) / 10, +c.hint.toFixed(1), I.s, +I.lat.toFixed(1), +sp.toFixed(1)].join(' ')); } }
          if (c.dmg && c.dmg.dead) break; } } finally { dmgHit = was; }
      const D = c.dmg, byK = {}; for (const h of hits) byK[h.k] = (byK[h.k] || 0) + 1;
      return { ft: !!FT, done: c.hint >= i1, t: +t.toFixed(1), km: +((Math.min(c.hint, i1) - i0) * STEP / 1000).toFixed(2), air: +air.toFixed(2), hits: byK, list: hits.filter(h => h.k !== 'scrape').slice(0, 40), peakF, peakS, big, news: D.news.slice(0, 20), tyres: D.w.map(w => ({ rim: +(w.rim || 0).toFixed(2), flat: w.flat ? 1 : 0, arm: +(w.arm == null ? 1 : w.arm).toFixed(2), off: w.off ? 1 : 0 })), dead: D.dead || null, Fzn: Math.round(Fzn) }; },
      txt, +(process.env.SPEED || 90), process.env.LAT || '0', process.env.FT === '1', process.env.FROM ? +process.env.FROM : null, process.env.TO ? +process.env.TO : null);
    console.log(name, JSON.stringify(R)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
