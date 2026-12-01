// Round 62: the single-seater in the game as a player meets it: picked from the list and started on a real course (the
// game's own loop, physics, camera, lights and sounds), driven off the line with the keys; pictures from the game's
// chase camera, the cockpit, beside and ahead of it on the grid, and at night (its rain light); what the game made of it
// (the damage model's parts, the detailed wheels, the lamps, the hull) and any error.
// node harness/fm62game.js [pack] [OUT]   env PAGE (default work/site62/index.html)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const pack = process.argv[2] || 'spa', OUT = process.argv[3] || 'work/r62/pics', PAGE = process.env.PAGE || 'work/site62/index.html'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function' && typeof fm62BuildRig === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = {}, wait = ms => new Promise(r => setTimeout(r, ms));
  const start = async (time) => H.page.evaluate((txt, time) => {
    if (G.state !== 'menu') toMenu();
    Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = time; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    const S = CARS.find(q => q.id === 'ballista_v10'); pickCar(S); startRun();
    const m = G.mesh; return { state: G.state, spec: G.phys && G.phys.id, R: G.phys && G.phys.tyRAx, dims: G.phys && G.phys.tyreSize, hull: G.phys && G.phys.hull, dv: !!(m && m.dv), fits: m && m.dv ? m.dv.fits.map(f => f.tag) : null, lamps: m && m.lamps ? m.lamps.map(l => l.kind) : null };
  }, txt, time);
  const camAt = async () => H.page.evaluate(() => { const m = G.mesh && G.mesh.root; m.updateMatrixWorld(true); const e = m.matrixWorld.elements, p = m.position; return { x: p.x, y: p.y, z: p.z, fx: e[8], fz: e[10], lx: e[0], lz: e[2] }; });
  out.day = await start('midday'); await wait(4000);
  let C = await camAt();
  await shot(H.page, { x: C.x + C.lx * 5.4, y: C.y + 0.6, z: C.z + C.lz * 5.4, tx: C.x, ty: C.y + 0.4, tz: C.z, fov: 42, nofog: 1 }, `${OUT}/game62_side.jpg`);
  await shot(H.page, { x: C.x + C.fx * 5.0 + C.lx * 2.8, y: C.y + 1.0, z: C.z + C.fz * 5.0 + C.lz * 2.8, tx: C.x, ty: C.y + 0.35, tz: C.z, fov: 44, nofog: 1 }, `${OUT}/game62_front.jpg`);
  await shot(H.page, { x: C.x - C.fx * 5.2 - C.lx * 2.6, y: C.y + 1.3, z: C.z - C.fz * 5.2 - C.lz * 2.6, tx: C.x, ty: C.y + 0.45, tz: C.z, fov: 44, nofog: 1 }, `${OUT}/game62_rear.jpg`);
  // (the driver close to, from beside and above the cockpit: the crew's model at the wheel)
  await shot(H.page, { x: C.x + C.lx * 1.5 + C.fx * 1.3, y: C.y + 1.25, z: C.z + C.lz * 1.5 + C.fz * 1.3, tx: C.x + C.fx * 0.2, ty: C.y + 0.42, tz: C.z + C.fz * 0.2, fov: 30, nofog: 1 }, `${OUT}/game62_driver.jpg`);
  // (driven: off the line flat out for four seconds, as the game's camera follows)
  await H.page.waitForFunction(() => G.state === 'run', { timeout: 90000, polling: 100 }).catch(() => {}); await H.page.keyboard.down('ArrowUp'); await wait(4000); await H.page.screenshot({ path: `${OUT}/game62_chase.jpg`, type: 'jpeg', quality: 85 });
  out.run = await H.page.evaluate(() => { const c = G.car; return { kmh: Math.round(Math.hypot(c.u, c.v) * 3.6), gear: c.gear, rpm: Math.round(c.rpm), wv: !!(G.mesh && G.mesh.wv), view: typeof Cam !== 'undefined' ? Cam.mode : null }; });
  await H.page.keyboard.up('ArrowUp'); await H.page.keyboard.down('ArrowDown'); await wait(1500); await H.page.keyboard.up('ArrowDown');
  // (the cockpit's view: the view key until the camera is in the driver's seat)
  for (let k = 0; k < 6; k++) { const v = await H.page.evaluate(() => G.camMode); if (v === 2) break; await H.page.keyboard.press('KeyC'); await wait(600); }
  await H.page.keyboard.down('ArrowUp'); await wait(1500); await H.page.screenshot({ path: `${OUT}/game62_cockpit.jpg`, type: 'jpeg', quality: 85 }); await H.page.keyboard.up('ArrowUp');
  const crewOf = () => H.page.evaluate(() => { const m = G.mesh, R = m && m.crewRig, nk = R && R.bones.find(b => b && b.name === 'CrewDNeck');
    return { view: G.camMode, lens: View.s.fov, fov: +camera.fov.toFixed(2), across: +View.across(camera.fov).toFixed(1), crew: !!R, crewAnim: !!(m && m.crewAnim), neckScale: nk ? nk.scale.x : null, crewErr: window.__crewErr || 0, wheelTurn: m && m.I.wheel ? +m.I.wheel.rotation.z.toFixed(3) : null }; });
  out.cockpit = await crewOf();
  // (the same view life-size, as the default was before: Auto)
  await H.page.evaluate(() => { View.s.fov = 'auto'; }); await wait(800); await H.page.screenshot({ path: `${OUT}/game62_cockpit_life.jpg`, type: 'jpeg', quality: 85 }); out.cockpitLife = await crewOf();
  await H.page.evaluate(() => { View.s.fov = 'driver'; });
  // (a rally car's driver's seat with the same default lens)
  out.rally = await H.page.evaluate((txt) => { toMenu(); const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); const S = CARS.find(q => q.cls === 'WRC') || CARS[0]; pickCar(S); startRun(); G.camMode = 2; return { id: S.id }; }, txt);
  await H.page.waitForFunction(() => G.state === 'run', { timeout: 90000, polling: 100 }).catch(() => {}); await H.page.keyboard.down('ArrowUp'); await wait(2000);
  await H.page.screenshot({ path: `${OUT}/game62_rally_cockpit.jpg`, type: 'jpeg', quality: 85 }); await H.page.keyboard.up('ArrowUp'); Object.assign(out.rally, await crewOf());
  // (at night: no lamps but the rain light at the back)
  out.night = await start('night'); await H.page.evaluate(() => { CarLights.fogMode = 'on'; G.camMode = 0; });
  await H.page.waitForFunction(() => G.state === 'run', { timeout: 90000, polling: 100 }).catch(() => {}); await wait(1500);
  await H.page.screenshot({ path: `${OUT}/game62_night_chase.jpg`, type: 'jpeg', quality: 85 });
  out.nightLamps = await H.page.evaluate(() => { const m = G.mesh; return { lamps: m.lamps.map(l => [l.kind, l.p.map(v => +v.toFixed(2))]), ok: m._ok || null, fog: CarLights.fogMode, st: Object.assign({}, CarLights.st) }; });
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'game62.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out).slice(0, 3000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
