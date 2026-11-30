// Round 59: pictures of a course's buildings and what stands by its roads, the same views in round 58's build and round
// 59's: from above at the three places where most buildings stand near the course, a driver's view on the course past
// each; toward the turbines on the skyline; at a signal, a bus stop, a mapped sign, a car park, a power line where the
// course has them. node harness/pics59.js <pack> [tag]   env OUT (default work/r59/pics), ONLY (new|old)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function run(page0, name, views) {
  const H = await L.open(page0, { w: 1280, h: 720, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await sleep(2000);
  const txt = fs.readFileSync(path.join(path.dirname(page0), 'real', name + '.json'), 'utf8');
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(640, 360); await H.page.evaluate(() => startRun()); await sleep(6000);
  if (!views) views = await H.page.evaluate(() => {
    const T = G.T, C = T.real, P = T.pts, out = [], gY = (x, z) => rw59FarY(T, x, z, (x2, z2) => groundY(T, x2, z2) || 0);
    const nearI = (x, z) => { let bi = 0, bd = 1e18; for (let i = 0; i < P.length; i += 2) { const d = (P[i].x - x) ** 2 + (P[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } } return [bi, Math.sqrt(bd)]; };
    const air = (n, x, z, d, h) => { const [i] = nearI(x, z), p = P[i], ax = x - p.x, az = z - p.z, L = Math.hypot(ax, az) || 1, ux = L > 5 ? -ax / L : Math.sin(p.h + 0.6), uz = L > 5 ? -az / L : Math.cos(p.h + 0.6), y = gY(x, z);
      out.push({ n, x: x + ux * d, z: z + uz * d, y: y + h, tx: x, tz: z, ty: y, fov: 55, nofog: 1 }); };
    const drv = (n, i, look) => { const p = P[i], q = P[Math.min(P.length - 1, i + (look || 25))]; out.push({ n, x: p.x, z: p.z, y: p.y + 1.25, tx: q.x, tz: q.z, ty: q.y + 1.0, fov: 65, nofog: 1 }); };
    // (where most buildings stand near the course: cells of 150 m)
    const cell = new Map(), add = (x, z) => { const k = Math.floor(x / 150) + ',' + Math.floor(z / 150); cell.set(k, (cell.get(k) || 0) + 1); };
    for (const b of C.bld || []) add(b.cx, b.cz); for (const u of C.l2 || []) add(u.c[0], u.c[1]);
    const top = [...cell.entries()].sort((a, b) => b[1] - a[1]), used = [];
    for (const [k] of top) { if (used.length >= 3) break; const [cx, cz] = k.split(',').map(v => (+v + 0.5) * 150); if (used.some(([x, z]) => Math.hypot(x - cx, z - cz) < 600)) continue; used.push([cx, cz]); }
    used.forEach(([x, z], j) => { air('town' + j + '_air', x, z, 170, 90); const [i, d] = nearI(x, z); if (d < 250) drv('town' + j + '_drv', Math.max(2, i - 30), 40); });
    // (the turbines: from the course where it is nearest them, looking at them)
    if (C.wt && C.wt.length) { let best = null; for (const w of C.wt) { const [i, d] = nearI(w.x, w.z); if (!best || d < best.d) best = { w, i, d }; } const p = P[best.i];
      out.push({ n: 'turbines', x: p.x, z: p.z, y: p.y + 2, tx: best.w.x, tz: best.w.z, ty: gY(best.w.x, best.w.z) + best.w.hh * 0.6, fov: 50, nofog: 1 }); }
    // (one of each kind of thing near the course, from beside it)
    const one = (k, n, d, h) => { let best = null; for (const o of C.pt || []) { if (o.k !== k) continue; const [i, dd] = nearI(o.x, o.z); if (dd < 40 && (!best || dd < best.dd)) best = { o, i, dd }; } if (!best) return;
      const o = best.o, p = P[best.i], ax = p.x - o.x, az = p.z - o.z, L = Math.hypot(ax, az) || 1, ux = L > 1 ? ax / L : Math.cos(p.h), uz = L > 1 ? az / L : -Math.sin(p.h), y = gY(o.x, o.z);
      out.push({ n, x: o.x + ux * d - Math.sin(p.h) * d * 0.6, z: o.z + uz * d - Math.cos(p.h) * d * 0.6, y: y + h, tx: o.x, tz: o.z, ty: y + 1.5, fov: 55, nofog: 1 }); };
    one('signals', 'signals', 16, 3); one('bus', 'bus', 14, 2.5); one('sign', 'sign', 12, 2.2); one('lamp', 'lamp', 14, 3); one('bollard', 'bollard', 10, 2); one('lift', 'liftgate', 12, 2.5); one('hydrant', 'hydrant', 8, 1.8); one('bench', 'bench', 9, 2);
    if (C.pw && C.pw.length) { let best = null; for (const Lw of C.pw) for (let k = 0; k < Lw.x.length; k++) { const [i, d] = nearI(Lw.x[k], Lw.z[k]); if (!best || d < best.d) best = { x: Lw.x[k], z: Lw.z[k], i, d, hv: Lw.k === 'line' }; }
      if (best && best.d < 200) air('power', best.x, best.z, best.hv ? 80 : 35, best.hv ? 25 : 10); }
    if (C.pk && C.pk.length) { let best = null; for (const p of C.pk) { let cx = 0, cz = 0; for (let k = 0; k < p.x.length; k++) { cx += p.x[k]; cz += p.z[k]; } cx /= p.x.length; cz /= p.x.length; const [i, d] = nearI(cx, cz); if (p.a > 1500 && (!best || d < best.d)) best = { cx, cz, d, a: p.a }; }
      if (best) air('carpark', best.cx, best.cz, Math.sqrt(best.a) * 0.8 + 40, Math.sqrt(best.a) * 0.5 + 25); }
    return out; });
  const OUT = process.env.OUT || 'work/r59/pics'; fs.mkdirSync(OUT, { recursive: true });
  const tag = page0.includes('site58') ? 'old' : 'new';
  for (const v of views) await shot(H.page, v, `${OUT}/${name}_${v.n}_${tag}.jpg`);
  const err = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4); await H.close(); return { views, err };
}
(async () => {
  const [name] = process.argv.slice(2), only = process.env.ONLY;
  const A = await run('work/site59/index.html', name, null); console.log('new', A.views.map(v => v.n).join(' '), 'errors', JSON.stringify(A.err));
  if (only !== 'new') { const B = await run('work/site58/index.html', name, A.views); console.log('old errors', JSON.stringify(B.err)); }
  fs.writeFileSync(`${process.env.OUT || 'work/r59/pics'}/${name}_views.json`, JSON.stringify(A.views));
})();
