// Round 77: the tyres as drawn where they went wrong - a car stood with its wheels on one side down in the cedar
// mountains' concrete U-gutter (tilted, a tyre's side against the gutter's wall), looked at from beside it: as driven
// (live) and as a replay draws it (the replay's way of finding the ground: level before round 77, the car's own up and the
// recorded load since). Also each tyre's ground uniform (its normal in the tyre's frame and the hub's height over the
// ground) and the squash it gives, so the screenshots can be read with numbers.
// usage: node harness/vis77.js PAGE OUT_DIR [tag]
const L = require('./lib46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, OUT, TAG = 'b'] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { net: false, w: 960, h: 600 }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof WheelViz === 'object', { timeout: 240000 }); await sleep(2500);
  await page.evaluate(() => { Gfx.level = 'high'; FIRST.stage = false; COND.reg = 'cedar'; COND.time = 'midday'; COND.wx = 'clear'; setSeed('77', { force: true }); const S = CARS.find(c => c.id === 'tasman_6r') || CARS[0]; pickCar(S); WheelViz.on = true;
    const fr = WheelViz.frame; WheelViz.frame = function (rig, c, dt, rep) { return fr.call(this, rig, c, dt, window.__rep77 ? true : rep); }; });
  await page.evaluate(() => startRun()); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 }); await sleep(800);
  // the car into the gutter: a straight stretch with a U-gutter, its right-hand wheels over it
  const placed = await page.evaluate(() => { const T = G.T, c = G.car, S = G.phys || G.spec, K = carSetup(S);
    let i0 = -1; for (let i = T.startIdx + 40; i < T.finishIdx - 40; i++) { const a = T.pts[i], b = T.pts[i + 12]; if (a.dt === 1 && a.dd > 0.2 && Math.abs(wrapAngle(b.h - a.h)) < 0.03 && !a.kerb && !a.bridge) { i0 = i; break; } }
    if (i0 < 0) return { err: 'no U-gutter' }; const p = T.pts[i0], lat0 = locate(T, p.x, p.z, i0).lat, gx = locate(T, p.x + 0.5, p.z, i0).lat - lat0, gz = locate(T, p.x, p.z + 0.5, i0).lat - lat0, gl = Math.hypot(gx, gz), ex = gx / gl, ez = gz / gl;
    const latW = p.w / 2 + p.sh + p.dw / 2 + 0.05, latC = latW - K.track / 2; c.x = p.x + ex * (latC - lat0); c.z = p.z + ez * (latC - lat0); c.psi = p.h; c.Q = null; c._sync = null; c.u = 0; c.v = 0; c.r = 0; c.hint = i0; settleCar(c, S, T); bodySync(c);
    window.__i77 = i0; return { i0, xs: [p.w, p.sh, p.dw, p.dd, p.dt], latC }; });
  console.log('placed', JSON.stringify(placed));
  // pushed a little toward the gutter's wall and let settle
  await page.evaluate(() => { const c = G.car, T = G.T, i0 = window.__i77, p = T.pts[i0], lat0 = locate(T, p.x, p.z, i0).lat, gx = locate(T, p.x + 0.5, p.z, i0).lat - lat0, gz = locate(T, p.x, p.z + 0.5, i0).lat - lat0, gl = Math.hypot(gx, gz); c.V[0] += 1.5 * gx / gl; c.V[2] += 1.5 * gz / gl; });
  await sleep(4000);
  const look = async (name, rep, a) => {
    await page.evaluate((rep, a) => { Gfx.level = 'high'; Gfx.tick = () => { }; window.__rep77 = rep; Orbit.on = true; Orbit.ptrs.set(77, { x: 0, y: 0 }); Orbit.g = null; Orbit.zoom = 0.62; Orbit.idle = 0; const c = G.car; Orbit.a = c.psi + a; Orbit.cx = c.x; Orbit.cy = c.yb; Orbit.cz = c.z; }, rep, a);
    await sleep(1500);
    const u = await page.evaluate(() => { const m = G.mesh, V = m && m.wv; if (!V) return { no: true, lvl: Gfx.level, wvNo: !!(m && m.wvNo), on: WheelViz.on }; const c = G.car;
      return V.W.map((X, i) => { const g = X.uT.uG.value, nl = Math.max(Math.hypot(g.y, g.z), 0.2), hP = g.w / nl, R0 = X.R0, sq = Math.max(0, R0 - hP); return { i, n: [g.x, g.y, g.z].map(v => +v.toFixed(2)), h: +g.w.toFixed(3), squash: +sq.toFixed(3), sec: +X.H.toFixed(3), Fz: Math.round(c.w[i].Fz), pen: +(c.w[i].pen || 0).toFixed(3) }; }); });
    await page.screenshot({ path: path.join(OUT, `${TAG}_${name}.jpg`), type: 'jpeg', quality: 85 });
    console.log(name, JSON.stringify(u));
  };
  // (the side away from the road: where the gutter is, the camera that side, and from behind)
  for (const [nm, a] of [['side', Math.PI / 2], ['rear', Math.PI * 0.82]]) { await look('live_' + nm, false, a); await look('replay_' + nm, true, a); }
  // the failure itself, made on purpose: the game paused, the wheels drawn once from a copy of the car's state in which the
  // ground recorded under the near front wheel stands 5 cm over its hub (a replay's level ground beside a gutter's wall)
  // and, live, a tyre against a wall with its hub 3 cm into it - as the user's replay showed it
  const forced = async (name, rep, a) => {
    const u = await page.evaluate((rep, a) => { G.paused = true; window.__rep77 = false; const c = G.car, m = G.mesh, V = m.wv; Orbit.a = c.psi + a; Orbit.cx = c.x; Orbit.cy = c.yb; Orbit.cz = c.z;
      const fake = Object.assign({}, c, { w: c.w.map(w => Object.assign({}, w)) }); m.root.updateMatrixWorld(true);
      for (let i = 0; i < 4; i++) { const X = V.W[i], w = fake.w[i]; const e = new THREE.Vector3(); X.sp.getWorldPosition(e); w.Fz = 4000;
        if (rep) { w.x = e.x; w.z = e.z; w.g = e.y + 0.05; } else { w.n = [0.94, 0.34, 0]; w.x = e.x + 0.94 * 0.03; w.g = e.y + 0.34 * 0.03; w.z = e.z; } }
      WheelViz.frame(m, fake, 0.016, rep);
      return V.W.map((X, i) => { const g = X.uT.uG.value, nl = Math.max(Math.hypot(g.y, g.z), 0.2), hP = g.w / nl; return { i, n: [g.x, g.y, g.z].map(v => +v.toFixed(2)), h: +g.w.toFixed(3), squash: +Math.max(0, X.R0 - hP).toFixed(3), sec: +X.H.toFixed(3) }; }); }, rep, a);
    await sleep(900); await page.screenshot({ path: path.join(OUT, `${TAG}_${name}.jpg`), type: 'jpeg', quality: 85 }); console.log(name, JSON.stringify(u));
  };
  await forced('forced_replay', true, Math.PI / 2); await forced('forced_live', false, Math.PI / 2);
  await page.evaluate(() => { G.paused = false; });
  const st = await page.evaluate(() => { const c = G.car; return { roll: +(Math.atan2(-bodyAxes(c.Q, new Array(9))[1], bodyAxes(c.Q, new Array(9))[4]) * 57.3).toFixed(1), w: c.w.map(w => [+(w.g || 0).toFixed(2), Math.round(w.Fz), +(w.pen || 0).toFixed(3), (w.n || []).map(v => +v.toFixed(2))]) }; });
  console.log('state', JSON.stringify(st));
  const errs = H.errors.filter(e => !/WebSocket/.test(e)); console.log('errors', JSON.stringify(errs.slice(0, 3)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
