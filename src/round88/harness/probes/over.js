const P = T.pts, out = [], o2 = [];
for (const i of [900, 905, 910, 915, 920]) { const p = P[i]; for (const R of W86.ways) for (let k = 0; k + 1 < R.n; k++) { const d = Math.hypot(R.x[k] - p.x, R.z[k] - p.z); if (d < 45 && R.y[k] > p.y + 2.5) { out.push([i, R.id, R.src.ref, R.br, R.tu, k, R.f[k], Math.round(d), +R.y[k].toFixed(1), +R.g[k].toFixed(1), +p.y.toFixed(1)]); break; } } }
const C = T.real; for (const L of C.net || []) { if (L.x.length < 2) continue; for (let k = 0; k < L.x.length; k++) { const p = P[910]; const d = Math.hypot(L.x[k] - p.x, L.z[k] - p.z); if (d < 45) { o2.push([L.id, L.hw, L.br, L.tu, L._w86, L.y ? +L.y[k].toFixed(1) : null, Math.round(d), L.w]); break; } } }
return { out, o2, py: +P[910].y.toFixed(1), tag: P[910].tag, rwtu: !!P[910].rwtu };
