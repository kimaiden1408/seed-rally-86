// Round 59: a close look at what the round draws, one picture per kind: up to six of the course's things of that kind
// nearest the course, each from 14 m off on the side the traffic sees it from (a sign, a signal: from its approach), a
// little above eye height; a building from above at 60 m. Tiled 3 x 2 into work/r59/gallery/<pack>_<kind>.jpg.
// node harness/gallery59.js <pack> [kinds...]   env PAGE (default work/site59/index.html)
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [name, ...kinds0] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site59/index.html', OUT = 'work/r59/gallery'; fs.mkdirSync(OUT, { recursive: true });
  const kinds = kinds0.length ? kinds0 : ['signals', 'sign', 'stop', 'giveway', 'lamp', 'bus', 'bollard', 'lift', 'gate', 'bench', 'hydrant', 'postbox', 'pole', 'tower', 'wt', 'lm', 'l2', 'stand', 'fuel', 'pk'];
  const H = await L.open(PAGE, { w: 640, h: 400, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await sleep(2000);
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(320, 200); await H.page.evaluate(() => startRun()); await sleep(6000);
  const sets = await H.page.evaluate((kinds) => {
    const T = G.T, C = T.real, P = T.pts, gy = (x, z) => rw59FarY(T, x, z, (a, b) => groundY(T, a, b) || 0), out = {};
    const nearD = (x, z) => { let bd = 1e18; for (let i = 0; i < P.length; i += 3) bd = Math.min(bd, (P[i].x - x) ** 2 + (P[i].z - z) ** 2); return Math.sqrt(bd); };
    const pick = (L, xz, n) => L.map(o => [o, nearD(...xz(o))]).sort((a, b) => a[1] - b[1]).filter((e, k, A) => !A.slice(0, k).some(f => Math.hypot(xz(f[0])[0] - xz(e[0])[0], xz(f[0])[1] - xz(e[0])[1]) < 40)).slice(0, n).map(e => e[0]);
    for (const k of kinds) { const V = [];
      if (k === 'wt') { for (const w of pick(C.wt || [], w => [w.x, w.z], 6)) { const y = gy(w.x, w.z), d = w.rd * 1.6; V.push({ x: w.x + d, z: w.z + d * 0.4, y: y + w.hh * 0.7, tx: w.x, tz: w.z, ty: y + w.hh * 0.6, fov: 55, nofog: 1, lab: Math.round(w.hh) + ' m hub, ' + Math.round(w.rd) + ' m rotor' }); } }
      else if (k === 'lm') { for (const m of pick(C.lm || [], m => [m.x, m.z], 6)) { const y = gy(m.x, m.z), d = m.h * 0.9 + 20; V.push({ x: m.x + d, z: m.z + d * 0.5, y: y + m.h * 0.5, tx: m.x, tz: m.z, ty: y + m.h * 0.5, fov: 55, nofog: 1, lab: m.k + ' ' + Math.round(m.h) + ' m' }); } }
      else if (k === 'l2') { const U = (C.l2 || []).filter(u => !rw59L2Skip(C, u)); for (const u of pick(U, u => u.c, 6)) { const y = gy(u.c[0], u.c[1]), d = Math.sqrt(u.a || 100) * 1.5 + 25; V.push({ x: u.c[0] + d * 0.7, z: u.c[1] + d * 0.7, y: y + (u.h || 8) + d * 0.5, tx: u.c[0], tz: u.c[1], ty: y + (u.h || 8) * 0.4, fov: 50, nofog: 1, lab: 'fn ' + u.f + ' roof ' + u.rt + ' ' + (u.h || 0) + ' m' }); } }
      else if (k === 'stand' || k === 'fuel') { for (const b of pick((C.bld || []).filter(b => b.u === k && !b.l2c && !b._pf), b => [b.cx, b.cz], 6)) { const y = gy(b.cx, b.cz), d = Math.sqrt(b.a) * 1.3 + 15; V.push({ x: b.cx + d * 0.7, z: b.cz + d * 0.7, y: y + d * 0.6, tx: b.cx, tz: b.cz, ty: y, fov: 55, nofog: 1, lab: (b.name || k) + ' ' + Math.round(b.a) + ' m2' }); } }
      else if (k === 'pk') { for (const p of pick(C.pk || [], p => [p.x[0], p.z[0]], 6)) { let cx = 0, cz = 0; for (let q = 0; q < p.x.length; q++) { cx += p.x[q]; cz += p.z[q]; } cx /= p.x.length; cz /= p.x.length; const y = gy(cx, cz), d = Math.sqrt(p.a) * 0.9 + 20; V.push({ x: cx + d * 0.6, z: cz + d * 0.6, y: y + d * 0.7, tx: cx, tz: cz, ty: y, fov: 55, nofog: 1, lab: (p.sf || 'surface ?') + ' ' + Math.round(p.a) + ' m2' }); } }
      else { const L = (C.pt || []).filter(o => o.k === k); for (const o of pick(L, o => [o.x, o.z], 6)) { const y = gy(o.x, o.z), hs = k === 'pole' || k === 'tower' ? 1 : 0;
          // (from the side the traffic comes: a sign's or signal's approach, else from the course's side)
          let h = 0; if (typeof rw59Approaches === 'function' && /^(sign|stop|giveway|signals|bus)$/.test(k)) h = rw59Approaches(T, o)[0]; else { const g = T.fieldAt(o.x, o.z); h = g && g.np ? Math.atan2(o.x - g.np.x, o.z - g.np.z) + Math.PI : 0; }
          const d = hs ? (k === 'tower' ? 45 : 16) : 12, cx = o.x - Math.sin(h) * d + Math.cos(h) * d * 0.25, cz = o.z - Math.cos(h) * d - Math.sin(h) * d * 0.25;
          V.push({ x: cx, z: cz, y: gy(cx, cz) + (hs ? (k === 'tower' ? 12 : 4) : 1.8), tx: o.x, tz: o.z, ty: y + (hs ? (k === 'tower' ? 18 : 5) : 1.4), fov: 55, nofog: 1, lab: k + (o.ts ? ' ' + o.ts : '') + (o.lm ? ' ' + o.lm : '') + (o.h ? ' h ' + o.h : '') }); } }
      if (V.length) out[k] = V; }
    return out; }, kinds);
  for (const [k, V] of Object.entries(sets)) { const files = []; for (let j = 0; j < V.length; j++) { const f = `/tmp/g59_${name}_${k}_${j}.jpg`; await shot(H.page, V[j], f); files.push(f); }
    fs.writeFileSync(`/tmp/g59_${name}_${k}.json`, JSON.stringify(V.map(v => v.lab))); }
  console.log(Object.entries(sets).map(([k, V]) => k + ':' + V.length).join(' '), 'errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close();
  // (tiled, each labelled)
  const { execFileSync } = require('child_process');
  execFileSync('python3', ['-I', '-c', `
import json, glob, sys
from PIL import Image, ImageDraw
name = sys.argv[1]
for jf in glob.glob('/tmp/g59_%s_*.json' % name):
    k = jf[len('/tmp/g59_%s_' % name):-5]; labs = json.load(open(jf))
    ims = [Image.open('/tmp/g59_%s_%s_%d.jpg' % (name, k, j)) for j in range(len(labs))]
    w, h = ims[0].size; G = Image.new('RGB', (w * 3 + 8, h * 2 + 4), (255, 255, 255))
    for j, im in enumerate(ims):
        d = ImageDraw.Draw(im); d.rectangle([0, 0, w, 16], fill=(0, 0, 0)); d.text((4, 2), labs[j][:90], fill=(255, 255, 255)); G.paste(im, ((j % 3) * (w + 4), (j // 3) * (h + 4)))
    G.save('${OUT}/%s_%s.jpg' % (name, k), quality=85)
`, name]);
})();
