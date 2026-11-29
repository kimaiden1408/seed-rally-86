// Round 57: what the physics has around (X, Z) within R m, for a plan: the course (middle, edges), the pit lanes (middle,
// edges), the course's barrier strips (barrierQuads), the boxes (boxAt: walls, houses, posts), the round solids
// (colliders), and a car's path if given (a JSON file of [x, z] pairs). Writes work/r57/phys/<tag>.json; plot with
// harness/physplot57.py. node harness/physmap57.js <pack> <X> <Z> <R> <tag> [path.json]
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const [name, X, Z, R, tag, pf] = process.argv.slice(2); const PAGE = process.env.PAGE || 'work/site57/index.html', H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function', { timeout: 120000 });
  const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8');
  const r = await H.page.evaluate((txt, X, Z, R) => { const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); if (typeof buildGround === 'function') buildGround(T);
    const P = T.pts, near = (x, z) => Math.abs(x - X) < R && Math.abs(z - Z) < R, out = { course: [], lanes: [], bars: [], boxes: [], cols: [] };
    for (let i = 0; i < (T.cN || P.length); i++) { const p = P[i]; if (!near(p.x, p.z)) continue; const c = Math.cos(p.h), s = Math.sin(p.h), hw = p.w / 2; out.course.push([i, p.x, p.z, p.x + c * hw, p.z - s * hw, p.x - c * hw, p.z + s * hw, p.rwro || 0]); }
    (T.pitL || []).forEach((J, li) => { const o = []; for (const q of J.pts) { if (!near(q.x, q.z)) continue; const c = Math.cos(q.h), s = Math.sin(q.h), hw = q.w / 2; o.push([q.x, q.z, q.x + c * hw, q.z - s * hw, q.x - c * hw, q.z + s * hw, q.wL, q.wR, q.mg ? 1 : 0]); } if (o.length) out.lanes.push({ li, pts: o }); });
    const BQ = barrierQuads(T); for (let k = 0; k < BQ.Q.length; k++) { const q = BQ.Q[k]; if (!q || !q.q) continue; if (!near(q.q[0], q.q[1])) continue; out.bars.push({ k: Math.floor(k / 2), s: k % 2, kind: q.kind, q: Array.from(q.q).map(v => +v.toFixed(2)), top: +q.top.toFixed(2) }); }
    const seen = new Set(); for (const Lb of T.boxAt || []) if (Lb) for (const b of Lb) { if (seen.has(b) || !b.q) continue; seen.add(b); if (!near(b.q[0], b.q[1])) continue; out.boxes.push({ kind: b.kind, q: Array.from(b.q).map(v => +v.toFixed(2)), top: +(b.top || 0).toFixed(2), soft: !!b.soft, pitw: b.pitw || 0, pitb: b.pitb || 0 }); }
    for (const o of T.colliders || []) if (o.x != null && near(o.x, o.z)) out.cols.push({ kind: o.kind, x: +o.x.toFixed(2), z: +o.z.toFixed(2), r: +(o.r || 0).toFixed(2) });
    out.spurs = []; (T.spurs || []).forEach((sp, si) => { const o = []; for (const q of sp.pts) { if (!near(q.x, q.z)) continue; const c = Math.cos(q.h), s2 = Math.sin(q.h), hw = q.w / 2; o.push([q.x, q.z, q.x + c * hw, q.z - s2 * hw, q.x - c * hw, q.z + s2 * hw, +q.y.toFixed(2)]); } if (o.length) out.spurs.push({ si, rw: sp.rw || 0, pts: o }); });
    out.gapRec = (T.real && T.real._mbSt && T.real._mbSt.pitGapRec || []).filter(r => near(r[2], r[3])); return out; }, txt, +X, +Z, +R);
  r.X = +X; r.Z = +Z; r.R = +R; if (pf) r.path = JSON.parse(fs.readFileSync(pf, 'utf8'));
  fs.writeFileSync(`work/r57/phys/${tag}.json`, JSON.stringify(r)); console.log(tag, 'course', r.course.length, 'lanes', r.lanes.map(l => l.li + ':' + l.pts.length).join(' '), 'bars', r.bars.length, 'boxes', r.boxes.length, 'cols', r.cols.length); await H.close();
})();
