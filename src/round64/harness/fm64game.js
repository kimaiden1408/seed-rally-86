// Round 64: the single-seater's wheels and suspension against a barrier, in the game as a player meets it: started on a
// real course with damage on, driven off the line with the keys and steered into the barrier beside the road; what each
// corner took, whether a wheel came off, and pictures of the car before and after (the torn corner seen close).
// node harness/fm64game.js [pack] [OUT] [seconds flat out] [key: ArrowRight|ArrowLeft]   env PAGE
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const pack = process.argv[2] || 'spa', OUT = process.argv[3] || 'work/r64/pics', TF = +(process.argv[4] || 5), KEY = process.argv[5] || 'ArrowRight', PAGE = process.env.PAGE || 'work/site64/index.html'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function' && typeof fm63Class === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2500));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8'), out = {}, wait = ms => new Promise(r => setTimeout(r, ms));
  const camAt = async () => H.page.evaluate(() => { const m = G.mesh && G.mesh.root; m.updateMatrixWorld(true); const e = m.matrixWorld.elements, p = m.position; return { x: p.x, y: p.y, z: p.z, fx: e[8], fz: e[10], lx: e[0], lz: e[2] }; });
  const pics = async tag => { const C = await camAt();
    for (const [n, sx, f, d, h] of [['fr', -1, 1, 2.6, 0.9], ['fl', 1, 1, 2.6, 0.9], ['top', 0, 0.2, 0.01, 5.5]])
      await shot(H.page, { x: C.x + C.lx * sx * d + C.fx * (f * 2.2 + 0.6), y: C.y + h, z: C.z + C.lz * sx * d + C.fz * (f * 2.2 + 0.6), tx: C.x + C.fx * 1.0, ty: C.y + 0.3, tz: C.z + C.fz * 1.0, fov: 44, nofog: 1 }, `${OUT}/torn64_${tag}_${n}.jpg`); };
  out.start = await H.page.evaluate((txt) => {
    if (G.state !== 'menu') toMenu();
    Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T);
    if (typeof SET !== 'undefined' && SET.damage != null) SET.damage = 'real';
    pickCar(CARS.find(q => q.id === 'ballista_v10')); startRun();
    return { state: G.state, spec: G.phys && G.phys.id, dmg: G.car && G.car.dmg && G.car.dmg.mode };
  }, txt); await wait(3500);
  await H.page.waitForFunction(() => G.state === 'run', { timeout: 90000, polling: 100 }).catch(() => {});
  out.mode = await H.page.evaluate(() => { if (!G.car.dmg || G.car.dmg.mode !== 'real') G.car.dmg = newDamage('real'); return G.car.dmg.mode; });
  await pics('before');
  await H.page.evaluate(() => { const q = window.__g64 = { log: [], t0: G.time, vmax: 0 };
    window.__g64t = setInterval(() => { if (!G.car) return; const c = G.car, D = c.dmg, kmh = Math.hypot(c.u, c.v) * 3.6; q.vmax = Math.max(q.vmax, kmh);
      const st = D.w.map(w => (w.off ? 'off' : w.broke ? 'broke' : w.arm.toFixed(2))).join(' '); if (!q.log.length || q.log[q.log.length - 1][2] !== st) q.log.push([+(G.time - q.t0).toFixed(2), Math.round(kmh), st, G.state]); }, 20); });
  await H.page.keyboard.down('ArrowUp'); await wait(TF * 1000);
  await H.page.keyboard.down(KEY); await H.page.waitForFunction(() => { const D = G.car && G.car.dmg; return !D || D.w.some(w => w.off || w.broke) || G.state !== 'run' || G.time - window.__g64.t0 > 30; }, { timeout: 120000, polling: 50 }).catch(() => {});
  await H.page.keyboard.up(KEY); await H.page.keyboard.up('ArrowUp'); await H.page.keyboard.down('ArrowDown'); await wait(1200); await H.page.screenshot({ path: `${OUT}/torn64_chase.jpg`, type: 'jpeg', quality: 85 }); await wait(2800); await H.page.keyboard.up('ArrowDown');
  out.hit = await H.page.evaluate(() => { clearInterval(window.__g64t); const c = G.car, D = c.dmg, m = G.mesh, M = m.mech; return { state: G.state, kmh: Math.round(Math.hypot(c.u, c.v) * 3.6), vmax: Math.round(window.__g64.vmax), log: window.__g64.log.slice(0, 30),
    w: D.w.map(w => ({ arm: +w.arm.toFixed(2), broke: !!w.broke, off: !!w.off, rim: +(w.rim || 0).toFixed(2) })), out: D.out || null, lost: m.dv && Array.from(m.dv.lost), torn: M && M.torn, hid: M ? M.P.filter(p => p.hid).length : null, stubs: M ? M.P.filter(p => p.a0).length : null, parts: M ? M.P.length : null }; });
  await pics('after');
  // (if nothing came off in the drive: the same corner's wheel taken off by hand, to see the drawing; and put back)
  out.forced = await H.page.evaluate(() => { const D = G.car.dmg, i = D.w.findIndex(w => w.off); if (i >= 0) return null; D.w[1].broke = 1; D.w[1].off = 1; return 1; });
  if (out.forced) { await wait(1500); await pics('forced'); out.forcedSt = await H.page.evaluate(() => { const M = G.mesh.mech; return { lost: Array.from(G.mesh.dv.lost), torn: M.torn, hid: M.P.filter(p => p.hid).length, stubs: M.P.filter(p => p.a0).length }; }); }
  out.back = await H.page.evaluate(() => { const m = G.mesh, M = m.mech; for (let i = 0; i < 4; i++) m.dv.lost[i] = 0; fm64Torn(m, M); return { torn: M.torn, hid: M.P.filter(p => p.hid).length, stubs: M.P.filter(p => p.a0).length }; });
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'torn64.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out).slice(0, 3000)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
