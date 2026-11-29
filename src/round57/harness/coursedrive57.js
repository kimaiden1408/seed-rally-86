// Round 57: a car driven along a stretch of a course's middle (course points i0 to i1, at SPEED km/h), as pitdrive57 drives
// a pit lane, on any build (PAGE): what it met. node harness/coursedrive57.js <pack> <i0> <i1>
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, i0, i1] = process.argv.slice(2); const PAGE = process.env.PAGE || 'work/site57/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  const R = await H.page.evaluate((txt, i0, i1, vmax) => { COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: T.surface, air: 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env);
    const P = T.pts, cN = T.cN || P.length, path = []; for (let i = i0; i <= (i1 < i0 ? i1 + cN : i1); i++) { const p = P[i % cN]; path.push([p.x, p.z, p.h]); }
    const c = makeCar(S, T, i0); c.dmg = newDamage('real'); initTyres(c, T, S, 0); const hits = [], was = dmgHit; dmgHit = function (cc, kind, x, yy, z, nx, ny, nz, dv) { if (cc === c) hits.push([kind, +(+dv).toFixed(1), Math.round(c.x), Math.round(c.z)]); return was.apply(this, arguments); };
    const dt = 1 / 240, Fzn = S.mass * 9.81 / 4; let t = 0, j = 0, steer = 0, peak = 0, peakAt = null;
    const curv = jj => { const p0 = path[Math.max(0, jj - 4)], p1 = path[Math.min(path.length - 1, jj + 4)]; return Math.abs(wrapAngle(p1[2] - p0[2])) / 16; };
    try { for (; t < 300; t += dt) { for (let q = j; q < Math.min(path.length, j + 20); q++) if ((path[q][0] - c.x) ** 2 + (path[q][1] - c.z) ** 2 < (path[j][0] - c.x) ** 2 + (path[j][1] - c.z) ** 2) j = q;
        if (j >= path.length - 3) break; const sp = Math.hypot(c.u, c.v), tg = path[Math.min(path.length - 1, j + Math.max(3, Math.round(sp * 0.5 / 2)))];
        const d = wrapAngle(Math.atan2(tg[0] - c.x, tg[1] - c.z) - c.psi); steer += (clamp(d * 2.5, -1, 1) - steer) * 0.5;
        let vt = vmax / 3.6; for (let q = j; q < Math.min(path.length - 1, j + 30); q += 2) { const kk = curv(q), dist = (q - j) * 2; if (kk > 1e-4) vt = Math.min(vt, Math.sqrt(3 / kk + 8 * dist)); }
        stepCar(c, S, { steer, throttle: sp < vt ? clamp((vt - sp) * 0.6, 0, 1) : 0, brake: sp > vt + 1 ? clamp((sp - vt) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, {});
        for (let w = 0; w < 4; w++) { const F = c.w[w].Fz || 0; if (F > peak) { peak = F; peakAt = [w, Math.round(c.x), Math.round(c.z), +sp.toFixed(1)]; } } if (c.dmg && c.dmg.dead) break; } } finally { dmgHit = was; }
    return { through: j >= path.length - 3, t: +t.toFixed(1), peakG: +(peak / Fzn).toFixed(2), peakAt, hits: hits.filter(h => h[0] !== 'scrape').slice(0, 6) }; }, txt, +i0, +i1, +(process.env.SPEED || 60));
  console.log(name, i0, i1, JSON.stringify(R)); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
