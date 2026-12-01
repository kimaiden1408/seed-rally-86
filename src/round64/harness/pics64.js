// Round 64: classes' tyres on cars as the game draws them on a course: for each (car, class, tyre) the car at the start of
// a real course, its front wheel seen close (tread, sidewall band, wheel) and the whole car from a front three-quarter.
// node harness/pics64.js [pack] [OUT] [only: tag,tag]   env PAGE (default work/site64/index.html)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
const LIST = [
  ['f1_c3', 'ballista_v10', null, 'Formula One, 2022-25', 'C3'], ['f1_int', 'ballista_v10', null, 'Formula One, 2022-25', 'Intermediate'], ['f1_wet', 'ballista_v10', null, 'Formula One, 2022-25', 'Full wet'], ['f1_gp4', 'ballista_v10', null, 'Formula One, 1998-2008', 'Dry, grooved'],
  ['indy', 'ballista_v10', null, 'Indy car', 'Primary'], ['fe', 'ballista_v10', null, 'Formula E', 'All-weather'], ['ff', 'ballista_v10', 'ff', 'Formula Ford 1600', 'Control tyre'], ['hyper', 'halberd_x4', null, 'Le Mans Hypercar ·', 'Medium'],
  ['gt3', 'halberd_x4', null, 'GT3', 'Slick'], ['gt3wet', 'halberd_x4', null, 'GT3', 'Wet'], ['cup', 'halberd_x4', null, 'Stock car, Cup', 'Short track and road course'], ['stock15', 'halberd_x4', null, 'Stock car on 15-inch', 'Intermediate oval'],
  ['gravel', 'katana_evo', null, 'Rally1 and Rally2', 'Gravel, soft'], ['rrain', 'katana_evo', null, 'Rally1 and Rally2', 'Tarmac, rain'], ['snow', 'katana_evo', null, 'Rally1 and Rally2', 'Snow, 384 studs'], ['rx', 'katana_evo', null, 'Rallycross', 'Dry']
];
(async () => {
  const pack = process.argv[2] || 'spa', OUT = process.argv[3] || 'work/r64/pics/cars', ONLY = process.argv[4] ? process.argv[4].split(',') : null, PAGE = process.env.PAGE || 'work/site64/index.html'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 600, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function' && typeof TY64_SER !== 'undefined', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = [];
  for (const [tag, body, cls, ser, nm] of LIST) { if (ONLY && !ONLY.includes(tag)) continue;
    const P = await H.page.evaluate((txt, tag, body, cls, ser, nm) => {
      if (G.state !== 'menu') toMenu();
      Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
      let S0 = CARS.find(q => q.id === body), B = cuClean(cuStockBuild(S0)); if (cls) B = fm63Class(B, cls);
      const g = TY64_SER.find(s => s[0].startsWith(ser)), p = g && g[1].find(q => q[0] === nm); if (!p) return { err: 'no such tyre' };
      B = cuClean(Object.assign({}, B, { tyd: ty61Code([ty61Axle(ty61AxStr(p[1])), ty61Axle(ty61AxStr(p[2] || p[1]))]) })); B.name = 'Tyre test';
      const S = cuRegister('cu_p64' + tag.replace(/[^a-z0-9]/g, ''), B, true); if (!S) return { err: 'no build' }; pickCar(S); startRun();
      return { dims: G.phys.tyreSize, comp: (G.phys.tyreCx || [G.phys.tyreC]).map(c => c.name), state: G.state };
    }, txt, tag, body, cls, ser, nm);
    if (P.err) { console.log(tag, JSON.stringify(P)); continue; }
    await new Promise(r => setTimeout(r, 3500));
    const C = await H.page.evaluate(() => { const m = G.mesh, r = m.root; r.updateMatrixWorld(true); const e = r.matrixWorld.elements, p = r.position, v = new THREE.Vector3(), W = m.wheels.map(w => { w.piv.getWorldPosition(v); return [v.x, v.y, v.z, w.piv.position.x]; });
      return { x: p.x, y: p.y, z: p.z, fx: e[8], fz: e[10], lx: e[0], lz: e[2], W }; });
    const w = C.W[0], sd = Math.sign(w[3]) || 1;
    await shot(H.page, { x: w[0] + C.lx * sd * 1.25 + C.fx * 1.15, y: w[1] + 0.32, z: w[2] + C.lz * sd * 1.25 + C.fz * 1.15, tx: w[0], ty: w[1] - 0.02, tz: w[2], fov: 34, nofog: 1 }, `${OUT}/wheel_${tag}.jpg`);
    await shot(H.page, { x: C.x + C.fx * 4.6 + C.lx * sd * 2.8, y: C.y + 1.0, z: C.z + C.fz * 4.6 + C.lz * sd * 2.8, tx: C.x, ty: C.y + 0.35, tz: C.z, fov: 46, nofog: 1 }, `${OUT}/car_${tag}.jpg`);
    out.push(Object.assign({ tag, ser, nm }, P)); console.log(JSON.stringify(Object.assign({ tag }, P)));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6))); fs.writeFileSync(path.join(OUT, 'pics64.json'), JSON.stringify(out, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
