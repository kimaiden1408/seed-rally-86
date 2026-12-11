// (what the network has round a place: window._pt = [x, z] in the stage's frame; its roads' stretches there, their
// heights, flags, and the walls)
const [x, z] = window._pt, WS = W86.ways, F = W86F, out = { roads: [], walls: [] };
for (const e of W86.grid.get(Math.floor(x / 16) * 131072 + Math.floor(z / 16)) || []) { const R = WS[e >>> 16], k = e & 65535; out.roads.push([R.id, R.src.ref, R.m, k, R.n, +R.y[k].toFixed(2), +R.el[k].toFixed(2), +R.er[k].toFixed(2), R.f[k], R.br, R.tu]); }
for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const o of W86.wgrid.get((Math.floor(x / 16) + a) * 131072 + Math.floor(z / 16) + b) || []) { const d = Math.hypot((o.q[0] + o.q[2]) / 2 - x, (o.q[1] + o.q[3]) / 2 - z); if (d < 14) out.walls.push([o.q.slice(0, 4).map(v => Math.round(v * 10) / 10), +o.bot.toFixed(1), +o.top.toFixed(1), o.sl ? 'slab' : 'post']); }
const pt = rw84Pt(T, x, z); out.course = pt ? { i: pt.i, d: +pt.d.toFixed(1), y: +pt.p.y.toFixed(2), w: pt.p.w } : null;
const s = W86.surf(x, z, 1e9); out.top = s ? [s.R.id, s.k, +s.y.toFixed(2), +s.lat.toFixed(2)] : null;
return out;
