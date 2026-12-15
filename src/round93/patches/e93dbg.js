// ---- round 93's test hooks in the worker: the time each stage of a square's making takes (inclusive, summed over
// calls) - asked for by the tests' own 'times' message, nothing else reads them ----
const T93 = {};
for (const name of ['buildTile', 'buildRoadModel', 'transTile', 'smoothLand', 'n91Dtm', 'demEnsure', 'n92Place', 'n91Covered', 'n91Profile', 'n92Clear', 'structHeights', 'n92Pins', 'r90Prep0', 'r90Bld', 'r90Infra', 'r90Road', 'r90Junction', 'n91Widths', 'n93Apart', 'n91Net', 'n91Finish', 'n91Arms', 'r90Crossings', 'n91Surface', 'structMesh', 'r90Junctions', 'n91Area', 'n91Outline']) {
  const f = self[name]; if (typeof f !== 'function') continue; const rec = T93[name] = [0, 0];
  self[name] = function (...a) { const t0 = performance.now(); rec[1]++; let r; try { r = f.apply(this, a); } catch (e) { rec[0] += performance.now() - t0; throw e; }
    if (r && typeof r.then === 'function') return r.then(v => { rec[0] += performance.now() - t0; return v; }, e => { rec[0] += performance.now() - t0; throw e; });
    rec[0] += performance.now() - t0; return r; }; }
async function n93Times(q) { const out = {}; for (const k in T93) { out[k] = [Math.round(T93[k][0]), T93[k][1]]; if (q.reset) T93[k][0] = T93[k][1] = 0; } return { k: 'times', out }; }
// (how many connectors of its own a square's road ends were given: n93Join)
async function n93Joins(q) { const M = await roadModel(q.x, q.y, q.kB); return { k: 'joins', n: M.n93j || 0 }; }
// (the road ends within r of a point of a square: each road's name, which end, its height, kind and level there, its
// connector)
async function n93EndsAt(q) { const M = await roadModel(q.x, q.y, q.kB), out = [];
  for (const R of M.roads) for (const e of [0, 1]) { const k = e ? R.np - 1 : 0, d = Math.hypot(R.x[k] - q.lx, R.z[k] - q.lz); if (d > (q.r || 3)) continue;
    out.push({ i: R.i, name: R.name || R.cls, e, d: +d.toFixed(2), h: +R.h[k].toFixed(2), kd: R.kd[e ? R.np - 2 : 0], lv: R.lv[e ? R.np - 2 : 0], cid: R.ends[e] ? String(R.ends[e]).slice(0, 8) : null, np: R.np, L: Math.round(R.s[R.np - 1]) }); }
  return { k: 'endsAt', out }; }
