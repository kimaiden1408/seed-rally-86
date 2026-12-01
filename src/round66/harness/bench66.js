// Round 66: what the parts' air costs a step: one car on the level plane stepped 24,000 times, alone (the old sum, the
// parts' air) and with eleven other cars near it (their wakes, the push, the pull), and the sheet's first build.
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site66/index.html', H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof stepCar === 'function' && typeof rwStageOf === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', 'gp.json'), 'utf8');
  const R = await H.page.evaluate((txt) => {
    COND.time = 'midday'; COND.wx = 'clear'; const T = rwStageOf(rwPackIn(txt)); rwUseStage(T); T.air = 20; const out = {};
    const p0 = T.pts[T.startIdx + 5], Y0 = p0.y; surfaceY = () => Y0; roadSurfY = () => Y0; barrierAt = () => null; edgeAt = () => null; bodySolids = () => {}; bodyCars = () => {}; hedgeDrag = () => {};
    const S0 = CARS.find(q => q.id === 'katana_4t'), env = { surface: 'tarmac', air: 20, wet: 0, lay: null, safari: false }, S = setupSpec(S0, setupRec(S0, env), env);
    { const t0 = performance.now(); AE66_SH.delete(S); ae66Sheet(S); out.sheetMs = +(performance.now() - t0).toFixed(2); }
    const run = (on, nR) => { AE66.on = on; const c = makeCar(S, T, T.startIdx + 5); c.dmg = newDamage('off'); initTyres(c, T, S, 0); c.psi = p0.h; c.V[0] = Math.sin(p0.h) * 40; c.V[2] = Math.cos(p0.h) * 40;
      const R = []; for (let k = 0; k < nR; k++) R.push({ x: c.x + Math.sin(p0.h) * (8 + 7 * k) + (k % 2 ? 2.5 : -2.5) * Math.cos(p0.h), yb: c.yb, z: c.z + Math.cos(p0.h) * (8 + 7 * k), M: bodyAxes(c.Q, new Array(9)), V: [Math.sin(p0.h) * 40, 0, Math.cos(p0.h) * 40], W: [0, 0, 0], S, m: S.mass });
      c.rivals = nR ? R : null; const n = 24000, dt = 1 / 240; let t0 = performance.now();
      for (let k = 0; k < n; k++) { for (const r of R) { r.x += r.V[0] * dt; r.z += r.V[2] * dt; } stepCar(c, S, { steer: 0, throttle: 0.6, brake: 0, handbrake: false, auto: true }, dt, T, {}); }
      return +((performance.now() - t0) / n * 1000).toFixed(2); };
    out.oldSolo = run(false, 0); out.newSolo = run(true, 0); out.oldSolo2 = run(false, 0); out.newSolo2 = run(true, 0); out.new11 = run(true, 11); out.old11 = run(false, 11); AE66.on = true;
    return out;
  }, txt);
  console.log('microseconds per step', JSON.stringify(R)); fs.writeFileSync('work/r66/results/bench66.json', JSON.stringify(R, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
