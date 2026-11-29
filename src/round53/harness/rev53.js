// Round 53: a real circuit driven backwards from its start, as a player would: the stage started, the countdown over, the
// brake held (the car goes into reverse) and kept on, steering to follow the road behind. Four times a second: where the
// physics finds the car (its run point, the canonical one, across the road), the ground it gives each wheel, and the
// road as drawn under the car (a ray down onto the road's own meshes); then how far apart they were.
// usage: PAGE=... COURSE=Inje SECS=40 node rev53.js OUT.json
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site52/index.html', { offline: true, w: 960, h: 640 }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  await page.evaluate(() => { localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 1 })); COND.time = 'midday'; COND.wx = 'clear'; COND.dyn = 'fixed'; });
  await page.click('#mode_real'); await sleep(1500);
  const course = process.env.COURSE || 'Inje';
  await page.evaluate(n => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes(n)); b.click(); }, course);
  await page.waitForFunction(n => G.T && G.T.real && (G.T.label || '').includes(n), { timeout: 240000 }, course); await sleep(2000);
  await page.evaluate(() => { const b = document.querySelector('#rLaps, #real_lp_1'); if (b) b.click(); }); await page.waitForFunction(() => G.T && G.T.rwLaps === 1, { timeout: 240000 }); await sleep(1500);
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 }); await sleep(500);
  if (process.env.GRIDSLOT) await page.evaluate(k => { const keep = { phase: MP.phase, slot: MP.slot, rc: MP.rc }; try { MP.phase = 'race'; MP.rc = { fm: 'side', gd: null }; MP.slot = k; MP.placeCar(); } finally { MP.phase = keep.phase; MP.slot = keep.slot; MP.rc = keep.rc; } if (G.mesh) G.mesh.root.visible = true; }, +process.env.GRIDSLOT); // (the car put on a Race friends grid's place, as the race would)
  const info0 = await page.evaluate(() => ({ start: G.T.startIdx, fin: G.T.finishIdx, n: G.T.pts.length, cN: G.T.cN, M: G.T.rwLoopM, hint: G.car.hint }));
  // (the road as drawn under a place: a ray straight down onto the road's own meshes)
  await page.evaluate(() => { const rc = new THREE.Raycaster(), dn = new THREE.Vector3(0, -1, 0), o = new THREE.Vector3(), mats = new Set(G.roadMats || []);
    const roads = []; stageGroup.traverse(m => { if (m.isMesh && (Array.isArray(m.material) ? m.material.some(x => mats.has(x)) : mats.has(m.material))) roads.push(m); });
    window.__roadY = (x, z) => { o.set(x, 3000, z); rc.set(o, dn); rc.far = 6000; const h = rc.intersectObjects(roads, false); return h.length ? h[0].point.y : null; }; window.__roads = roads.length; });
  const S = [], secs = +(process.env.SECS || 40);
  // (the driver: the brake held at a standstill puts the car in reverse; then, in reverse, the brake pedal drives it - kept
  // to about SPD m/s - and the steering keeps its tail on the road's middle a little way back)
  await page.evaluate(fwd => { window.__fwd = fwd; }, !!process.env.FWD);
  await page.evaluate(spd => { window.__spd = spd; window.__drv = () => { const c = G.car, T = G.T; if (!c || G.state !== 'run') return; let best = -1, bd = 1e18; for (let i = 0; i < T.cN; i++) { const p = T.pts[i], d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2; if (d < bd) { bd = d; best = i; } }
      const M = T.rwLoopM || T.cN, fwd = window.__fwd, q = T.pts[((best + (fwd ? 5 : -5)) % M + M) % M], ax = q.x - c.x, az = q.z - c.z, back = fwd ? Math.atan2(ax, az) : Math.atan2(-ax, -az), d = wrapAngle(back - c.psi), sp = fwd ? c.u : -c.u;
      inp.sp = null; inp.steer = Math.max(-1, Math.min(1, (fwd ? d : -d) * (window.__k || 1.5))); /* (the wheel turned as asked: no steering model, no assists - see the hook) */ if (fwd) { inp.throttle = sp < window.__spd ? 0.5 : 0; inp.brake = sp > window.__spd + 2 ? 0.4 : 0; } else if (c.gear !== -1) { inp.brake = 1; inp.throttle = 0; } else { inp.brake = sp < window.__spd ? 0.55 : 0; inp.throttle = sp > window.__spd + 2 ? 0.4 : 0; } };
    const o = pollInput; window.pollInput = pollInput = function (dt) { o(dt); try { window.__drv(); } catch (e) { } }; window.driveHelp = driveHelp = (c, S, I) => I; }, +(process.env.SPD || 6));
  for (let k = 0; k < secs * 4; k++) {
    await sleep(250);
    // (steering to follow the road behind: the car's tail toward the road's middle a little way back)
    const s = await page.evaluate(() => { const c = G.car, I = c.info || {}, W = c.w || [], g = W.map(w => w.g).filter(v => v != null && isFinite(v)), ry = (() => { const T = G.T; let b = -1, bd = 1e18; for (let i = 0; i < T.cN; i++) { const p = T.pts[i], d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2; if (d < bd) { bd = d; b = i; } } const IR = locate(T, c.x, c.z, b); return Math.abs(IR.lat) <= IR.w / 2 + 1 ? surfaceY(T, IR, c.x, c.z) : null; })();
      return { t: Math.round(G.time * 100) / 100, x: Math.round(c.x * 10) / 10, z: Math.round(c.z * 10) / 10, y: Math.round((c.yb != null ? c.yb : c.y) * 100) / 100, u: Math.round(c.u * 10) / 10, gear: c.gear, hint: c.hint, ri: I.ri, i: I.i, s: I.s, lat: I.lat != null ? Math.round(I.lat * 10) / 10 : null, w: I.w != null ? Math.round(I.w * 10) / 10 : null,
        g: g.length ? Math.round(g.reduce((a, b) => a + b, 0) / g.length * 100) / 100 : null, gmax: g.length ? Math.round(Math.max(...g) * 100) / 100 : null, gmin: g.length ? Math.round(Math.min(...g) * 100) / 100 : null, road: ry == null ? null : Math.round(ry * 100) / 100, prog: G.prog, cut: !!G.cut, ...(() => { const T = G.T; let best = -1, bd = 1e18; for (let i = 0; i < T.cN; i++) { const p = T.pts[i], d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2; if (d < bd) { bd = d; best = i; } } return { cn: best, cd: Math.round(Math.sqrt(bd) * 10) / 10, cy: Math.round(T.pts[best].y * 100) / 100 }; })() }; });
    S.push(s);
  }
  const gap = S.filter(s => s.road != null && s.g != null).map(s => s.g - s.road), under = S.filter(s => s.road != null && s.y < s.road - 0.3);
  const res = { course, info0, roads: await page.evaluate(() => window.__roads), samples: S.length, maxAbove: gap.length ? Math.max(...gap) : null, maxBelow: gap.length ? Math.min(...gap) : null, under: under.length, firstUnder: under[0] || null, errors: H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5), S };
  console.log(JSON.stringify({ course, info0, roads: res.roads, samples: S.length, maxAbove: res.maxAbove, maxBelow: res.maxBelow, under: res.under, firstUnder: res.firstUnder, errors: res.errors }));
  for (const s of S.filter((s, k) => k % 8 === 0 || (s.road != null && s.g != null && Math.abs(s.g - s.road) > 0.3))) console.log(JSON.stringify(s));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
  await page.screenshot({ path: (process.argv[2] || '/tmp/rev53.json').replace(/\.json$/, '.png') });
  await H.close();
})();
