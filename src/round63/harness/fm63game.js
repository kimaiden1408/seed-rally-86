// Round 63: builds of the single-seater in the game as a player meets them: a class (or the car as first built) made a
// car of the player's own, started on a real course and driven off the line with the keys; pictures beside it on the
// grid, from the chase camera and from the driver's seat (the dash working: its display or dials as the game feeds
// them), what the game made of it and any error.
// node harness/fm63game.js [pack] [OUT] [classes: gp,ff,...]   env PAGE (default work/site63/index.html)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const pack = process.argv[2] || 'spa', OUT = process.argv[3] || 'work/r63/pics', PAGE = process.env.PAGE || 'work/site63/index.html', CLS = (process.argv[4] || 'gp,ff,vee').split(','); fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function' && typeof fm63Class === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = {}, wait = ms => new Promise(r => setTimeout(r, ms));
  const camAt = async () => H.page.evaluate(() => { const m = G.mesh && G.mesh.root; m.updateMatrixWorld(true); const e = m.matrixWorld.elements, p = m.position; return { x: p.x, y: p.y, z: p.z, fx: e[8], fz: e[10], lx: e[0], lz: e[2] }; });
  for (const cls of CLS) { const o = out[cls] = {};
    o.start = await H.page.evaluate((txt, cls) => {
      if (G.state !== 'menu') toMenu();
      Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      const S0 = CARS.find(q => q.id === 'ballista_v10'), B = fm63Class(cuClean(cuStockBuild(S0)), cls); B.name = 'Test ' + cls; const S = cuRegister('cu_game63' + cls, B, true); pickCar(S); startRun();
      const m = G.mesh; return { state: G.state, spec: G.phys && G.phys.id, mass: G.phys.mass, lever: G.phys.lever, fm: G.phys.fm && { susp: G.phys.fm.susp, dash: G.phys.fm.dash, lever: G.phys.fm.lever }, display: m && m.display ? m.display.kind : null, crew: !!(m && m.crewRig), dv: !!(m && m.dv) };
    }, txt, cls); await wait(3500);
    let C = await camAt();
    await shot(H.page, { x: C.x + C.lx * 5.0, y: C.y + 0.6, z: C.z + C.lz * 5.0, tx: C.x - C.fx * 0.3, ty: C.y + 0.4, tz: C.z - C.fz * 0.3, fov: 42, nofog: 1 }, `${OUT}/game63_${cls}_side.jpg`);
    await H.page.waitForFunction(() => G.state === 'run', { timeout: 90000, polling: 100 }).catch(() => {});
    // (off the line flat out: the gearbox's shifts left to the game; the gears it went through, the lever's and the left foot's movement seen)
    await H.page.evaluate(() => { const q = window.__g63 = { gears: new Set(), t0: G.time, log: [], hand: { L: [9, -9], R: [9, -9] }, foot: [9, -9], t100: null }, inv = new THREE.Matrix4(), v = new THREE.Vector3();
      window.__g63t = setInterval(() => { if (G.state !== 'run' || !G.car) return; const c = G.car, kmh = Math.hypot(c.u, c.v) * 3.6, t = G.time - q.t0; q.gears.add(c.gear); if (q.t100 == null && kmh >= 100) q.t100 = +t.toFixed(2); if (!q.log.length || t - q.log[q.log.length - 1][0] >= 1) q.log.push([+t.toFixed(1), Math.round(kmh), c.gear, Math.round(c.rpm)]);
        const m = G.mesh, R = m && m.crewRig; if (!R) return; m.root.updateMatrixWorld(true); inv.copy(m.root.matrixWorld).invert();
        for (const [k, n] of [['L', 'CrewDHandL'], ['R', 'CrewDHandR']]) { const b = R.bones.find(b => b && b.name === n); if (!b) continue; v.setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv); q.hand[k][0] = Math.min(q.hand[k][0], v.x); q.hand[k][1] = Math.max(q.hand[k][1], v.x); }
        const f = R.bones.find(b => b && b.name === 'CrewDFootL'); if (f) { v.setFromMatrixPosition(f.matrixWorld).applyMatrix4(inv); q.foot[0] = Math.min(q.foot[0], v.z); q.foot[1] = Math.max(q.foot[1], v.z); } }, 30); });
    await H.page.keyboard.down('ArrowUp'); await H.page.waitForFunction(() => G.time - window.__g63.t0 >= 9 || G.state !== 'run', { timeout: 240000, polling: 200 }).catch(() => {}); await H.page.screenshot({ path: `${OUT}/game63_${cls}_chase.jpg`, type: 'jpeg', quality: 85 });
    for (let k = 0; k < 6; k++) { const v = await H.page.evaluate(() => G.camMode); if (v === 2) break; await H.page.keyboard.press('KeyC'); await wait(600); }
    await wait(1500); await H.page.screenshot({ path: `${OUT}/game63_${cls}_cockpit.jpg`, type: 'jpeg', quality: 88 });
    o.run = await H.page.evaluate(() => { clearInterval(window.__g63t); const c = G.car, m = G.mesh; let scr = null; m.root.traverse(n => { if (n.name === 'DashScreen' && n.material && n.material.map) { const cv = n.material.map.image, g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let lit = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 150) lit++; scr = { w: cv.width, h: cv.height, lit, url: cv.toDataURL('image/png') }; } });
      const q = window.__g63, r2 = a => a.map(x => +x.toFixed(3)); return { kmh: Math.round(Math.hypot(c.u, c.v) * 3.6), gear: c.gear, rpm: Math.round(c.rpm), gears: [...q.gears].sort(), t100: q.t100, log: q.log, handL: r2(q.hand.L), handR: r2(q.hand.R), footL: r2(q.foot), bones: G.mesh.crewRig ? G.mesh.crewRig.bones.filter(b => b && /Hand|Foot/.test(b.name)).map(b => b.name) : null, view: G.camMode, lens: View.s.fov, crewErr: window.__crewErr || 0, scr }; });
    if (o.run.scr) { fs.writeFileSync(`${OUT}/game63_${cls}_dash.png`, Buffer.from(o.run.scr.url.split(',')[1], 'base64')); delete o.run.scr.url; }
    await H.page.keyboard.up('ArrowUp'); await H.page.keyboard.down('ArrowDown'); await wait(2500); await H.page.keyboard.up('ArrowDown');
    o.stop = await H.page.evaluate(() => ({ kmh: Math.round(Math.hypot(G.car.u, G.car.v) * 3.6) }));
    await H.page.evaluate(() => { G.camMode = 0; }); }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'game63.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out).slice(0, 3000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
