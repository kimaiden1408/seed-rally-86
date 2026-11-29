// Round 56: pictures of a real course's barriers - for each kind the map has along the course, the longest run of it:
// one view along the road from a driver's height toward it, one close to its face. The spots (road point, side) are
// printed, and SPOTS (that JSON) takes the same ones on another build (round 55's, for before and after).
// node harness/pics56.js <pack> [tag]   env PAGE (default work/site56/index.html), OUT (default work/r56/pics), SPOTS
const L = require('./lib46'), { shot } = require('./shot46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, tag] = process.argv.slice(2), PAGE = process.env.PAGE || 'work/site56/index.html', OUT = process.env.OUT || 'work/r56/pics'; fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 960, h: 540 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 2000));
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  await H.page.evaluate((txt) => { Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); }, txt);
  await H.page.mouse.click(480, 270); await H.page.evaluate(() => startRun()); await new Promise(r => setTimeout(r, 5000));
  const spots = process.env.SPOTS ? JSON.parse(process.env.SPOTS) : await H.page.evaluate(() => { const T = G.T, P = T.pts, n = T.cN || P.length, best = {};
    for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const m = P[i].mb && P[i].mb[s]; if (!m) continue; let j = i; while (j < n && P[j].mb && P[j].mb[s] && P[j].mb[s].k === m.k) j++; const k = m.k + (m.st ? ':' + m.st : '') + (P[i].rwhw === 'raceway' ? '/race' : '');
      if (!best[k] || j - i > best[k].len) best[k] = { k, i: (i + j) >> 1, s, len: j - i }; i = j; }
    return Object.values(best); });
  const views = await H.page.evaluate((spots) => { const T = G.T, P = T.pts; return spots.map(o => { const a = P[Math.max(0, o.i - 9)], p = P[o.i], b = P[Math.min(P.length - 1, o.i + 6)], sd = o.s ? -1 : 1, la = [Math.cos(a.h) * sd, -Math.sin(a.h) * sd], lp = [Math.cos(p.h) * sd, -Math.sin(p.h) * sd], lb = [Math.cos(b.h) * sd, -Math.sin(b.h) * sd];
      const m = p.mb && p.mb[o.s], u = m ? m.u : p.w / 2 + 1, ub = b.mb && b.mb[o.s] ? b.mb[o.s].u : u;
      return { along: { x: a.x + la[0] * (a.w / 2 - 1.2), y: a.y + 1.3, z: a.z + la[1] * (a.w / 2 - 1.2), tx: b.x + lb[0] * ub, ty: b.y + 0.4, tz: b.z + lb[1] * ub, fov: 60, nofog: 0 },
        close: { x: p.x + lp[0] * (u - 3.2) - Math.sin(p.h) * 2.2, y: p.y + 1.1, z: p.z + lp[1] * (u - 3.2) - Math.cos(p.h) * 2.2, tx: p.x + lp[0] * u, ty: p.y + 0.45, tz: p.z + lp[1] * u, fov: 55, nofog: 1 },
        w: +p.w.toFixed(1), u: m ? +m.u.toFixed(2) : null, hw: p.rwhw }; }); }, spots);
  for (let k = 0; k < spots.length; k++) { const o = spots[k], f = `${OUT}/${tag || name}_${o.k.replace(/[:/]/g, '-')}`; await shot(H.page, views[k].along, f + '_along.jpg'); await shot(H.page, views[k].close, f + '_close.jpg'); }
  if (process.env.FREE) { const fv = await H.page.evaluate((kinds) => { const T = G.T, out = [];
      for (const k of kinds) { let best = null, bl = 0; for (const b of rwBarFree(T.real)) { if (b.k !== k) continue; let L = 0; for (let q = 1; q < b.x.length; q++) L += Math.hypot(b.x[q] - b.x[q - 1], b.z[q] - b.z[q - 1]); const m = b.x.length >> 1, g = T.fieldAt(b.x[m], b.z[m]); if (L > bl && g && g.np && g.nd < 40) { bl = L; best = b; } }
        if (!best) continue; const m = Math.max(1, best.x.length >> 1), dx = best.x[m] - best.x[m - 1], dz = best.z[m] - best.z[m - 1], d = Math.hypot(dx, dz) || 1, rx = -dz / d, rz = dx / d, x = best.x[m], z = best.z[m], y = groundY(T, x, z);
        out.push({ k, len: +bl.toFixed(1), v: { x: x + rx * 5 - dx / d * 3, y: y + 1.4, z: z + rz * 5 - dz / d * 3, tx: x, ty: y + 0.4, tz: z, fov: 60, nofog: 1 } }); } return out; }, process.env.FREE.split(','));
    for (const f of fv) await shot(H.page, f.v, `${OUT}/${tag || name}_free_${f.k}.jpg`); console.log('free', JSON.stringify(fv.map(f => ({ k: f.k, len: f.len })))); }
  console.log(JSON.stringify(spots)); console.log(JSON.stringify(views.map(v => ({ w: v.w, u: v.u, hw: v.hw })))); console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
