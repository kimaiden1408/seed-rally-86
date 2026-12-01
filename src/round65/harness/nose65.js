// Round 65: a blow where a car's cooling sits, and what the damage says of it: each car on a level plane (the game's
// physics, stepCar, Damage: Real) driven square into a wall at 45 km/h - nose first, or tail first for a car whose
// radiator or cooler sits behind its cabin - then the news, how badly its radiator or oil cooler is holed (D.rad), and
// what an air-cooled engine's cooler then sheds against an unhurt one's at 110 km/h (cool65Out at 100 °C oil).
// node harness/nose65.js [PAGE] [OUT.json]
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.argv[2] || 'work/site65/index.html', OUT = process.argv[3] || 'work/r65/results/nose65.json', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof stepCar === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', 'gp.json'), 'utf8');
  const R = await H.page.evaluate((txt) => {
    COND.time = 'midday'; COND.wx = 'clear'; const K0 = rwPackIn(txt), T = rwStageOf(K0); rwUseStage(T);
    const p0 = T.pts[T.startIdx + 5], Y0 = p0.y, orig = { surfaceY, roadSurfY, barrierAt, edgeAt, bodySolids, bodyCars, hedgeDrag, surfMix };
    surfaceY = function () { return Y0; }; roadSurfY = function () { return Y0; }; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; hedgeDrag = () => {};
    const sm0 = surfMix; surfMix = function (T2, surf, onR, dist, lat, w, MX, x, z) { return sm0(T2, 'tarmac', true, dist, 0, Math.max(w || 12, 12), MX, x, z, null); };
    const out = { runs: [] };
    try {
      for (const [tag, id, cls] of [['ketch', 'ketch_30', null], ['tasman', 'tasman_6r', null], ['vee', 'ballista_v10', 'vee'], ['katana', 'katana_evo', null], ['halberd', 'halberd_x4', null]]) {
        let S0 = CARS.find(q => q.id === id); if (cls) { S0 = cuRegister('cu_nose65' + tag, fm63Class(cuClean(cuStockBuild(S0)), cls), true); }
        const env = { surface: 'tarmac', air: 25, wet: 0, lay: null, safari: false }, S = setupSpec(S0, setupRec(S0, env), env), E = engLayout(S), dt = 1 / 240, back = S.epos === 'mid';
        barrierAt = () => null; const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('real'); initTyres(c, T, S, 0); c.psi = p0.h; const v0 = 45 / 3.6 * (back ? -1 : 1); c.u = v0; for (const w of c.w) w.omega = c.u / wheelOf(S).R;
        const x0 = c.x, z0 = c.z; for (let t = 0; t < 0.3; t += dt) stepCar(c, S, { steer: 0, throttle: 0, brake: 0, handbrake: false, auto: true }, dt, T, {});
        let fx = c.x - x0, fz = c.z - z0; const fl = Math.hypot(fx, fz); fx /= fl; fz /= fl;
        // (a wall square across its path, 3 m on; n out of the wall toward the car)
        const wx = c.x + fx * 3, wz = c.z + fz * 3, nx = -fx, nz = -fz, dW = (x, z) => (x - wx) * nx + (z - wz) * nz;
        barrierAt = function (T2, info, x, z, y, rad) { const d = dW(x, z) - (rad || 0); if (d >= 0 || d < -1.5) return null; return { n: [nx, 0, nz], pen: -d, kind: 'wall', e: 0.12, mu: 0.5 }; };
        for (let t = 0; t < 2.5; t += dt) { stepCar(c, S, { steer: 0, throttle: 0, brake: 0, handbrake: false, auto: true }, dt, T, {}); if (!isFinite(c.u)) break; }
        const D = c.dmg, o = { tag, cool: E.cool, epos: S.epos || null, rad: +D.rad.toFixed(3), cool_: +D.cool.toFixed(3), news: (D.news || []).slice(0, 8) };
        if (E.ac) { const es = { Tc: 100 }, cc = { rpm: 5500, y: Y0 }, D0 = newDamage('real'); D0.rad = 0; D0.cool = 1;
          const a = cool65Out(E, es, cc, T, D0, 110 / 3.6, 25, 25, 0, 0, 0), b = cool65Out(E, Object.assign({}, es), cc, T, D, 110 / 3.6, 25, 25, 0, 0, 0); o.shed = { unhurt: Math.round(a), now: Math.round(b), share: +(b / a).toFixed(3) }; }
        out.runs.push(o);
      }
    } catch (e) { out.err = String(e && e.stack || e).slice(0, 500); }
    finally { surfaceY = orig.surfaceY; roadSurfY = orig.roadSurfY; barrierAt = orig.barrierAt; edgeAt = orig.edgeAt; bodySolids = orig.bodySolids; bodyCars = orig.bodyCars; hedgeDrag = orig.hedgeDrag; surfMix = orig.surfMix; }
    return out; }, txt);
  R.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 3); for (const r of R.runs || []) console.log(JSON.stringify(r)); console.log(R.err || '', 'errors', JSON.stringify(R.errors));
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(R, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
