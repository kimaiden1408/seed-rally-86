// (the land's seams: where two shown nodes meet, the height of each along their shared side - the step a skirt hides,
// or shows. For every shown node and side: the most it differs from the shown node over the side; the worst ones)
for (let k = 0; k < 90; k++) { EARTH.tick(1 / 30); if (k % 10 === 0) await new Promise(r => setTimeout(r, 30)); }
const shown = [...EARTH.nodes.values()].filter(n => n.g && n.g.visible && n.hg), H = E89.HALF;
const at = (n, MX, MY) => { const fi = (MX - n.MX0) / n.cg, fj = (n.MY0 - MY) / n.cg; if (fi < -1e-6 || fj < -1e-6 || fi > n.nn + 1e-6 || fj > n.nn + 1e-6) return null; return EARTH.gridY(n, Math.min(fi, n.nn - 1e-6), Math.min(fj, n.nn - 1e-6)); };
const owner = (MX, MY, not) => { for (const q of shown) { if (q === not) continue; const S = e89Tsz(q.z); if (MX >= q.MX0 && MX <= q.MX0 + S && MY <= q.MY0 && MY >= q.MY0 - S) return q; } return null; };
const res = [], c = G.car, [CMX, CMY] = EARTH.w2m(c.x, c.z);
for (const n of shown) { const S = e89Tsz(n.z), e = S * 0.002;
  for (const [ax, ay, bx, by, ox, oy] of [[0, 0, 1, 0, 0, 1], [0, 1, 1, 1, 0, -1], [0, 0, 0, 1, -1, 0], [1, 0, 1, 1, 1, 0]]) { let worst = 0, wz = null;
    for (let i = 0; i <= 16; i++) { const f = i / 16, MX = n.MX0 + (ax + (bx - ax) * f) * S, MY = n.MY0 - (ay + (by - ay) * f) * S, q = owner(MX + ox * e, MY + oy * e, n); if (!q) continue; const h1 = at(n, MX, MY), h2 = at(q, MX, MY); if (h1 == null || h2 == null) continue; const d = h2 - h1; if (Math.abs(d) > Math.abs(worst)) { worst = d; wz = q.z; } }
    if (wz != null) res.push([+worst.toFixed(1), n.z, wz, Math.round(Math.hypot((n.MX0 + S / 2 - CMX), (n.MY0 - S / 2 - CMY)) * EARTH.A.k)]); } }
res.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])); const A = res.map(r => Math.abs(r[0])), q = f => A.length ? A[Math.min(A.length - 1, Math.floor(A.length * f))] : 0;
const byPair = {}; for (const r of res) { const k = r[1] + '|' + r[2]; byPair[k] = Math.max(byPair[k] || 0, Math.abs(r[0])); }
return { shown: shown.length, sides: res.length, p50: q(0.5), p90: q(0.9), max: A[0], over5: A.filter(v => v > 5).length, over15: A.filter(v => v > 15).length, worst: res.slice(0, 10), byPair };
