const byId = new Map(); for (const L of (T.real && T.real.net) || []) byId.set(L.id, L);
const out = []; for (const id of (window._ids || [203873831, 23705286, 24372960, 276920911, 857789830, 199311812])) { const R = W86.ways.find(r => r.id === id); if (!R) { out.push([id, 'none']); continue; }
  let worst = 0, at = 0; for (let k = 0; k + 1 < R.n; k++) { const ds = R.s[k + 1] - R.s[k]; if (ds < 3) continue; const g = Math.abs(R.y[k + 1] - R.y[k]) / ds; if (g > worst) { worst = g; at = k; } }
  const L = byId.get(id), g = rw84Pt(T, R.x[at], R.z[at]), raw = W86.net.ways.find(w => w.id === id);
  out.push({ id, ref: R.src.ref, m: R.m, n: R.n, at, held: L ? (L.hold85 ? 'hold' : '') + (L.clip85 ? 'clip' : '') + (L.adj85 ? 'adj' : '') : 'notInPack', dCourse: g ? Math.round(g.d) : null,
    y: Array.from({ length: Math.min(R.n, at + 6) - Math.max(0, at - 5) }, (_, j) => +R.y[Math.max(0, at - 5) + j].toFixed(1)), yRaw: raw ? Array.from(raw.Y.slice(Math.max(0, at - 5), Math.min(R.n, at + 6)), v => +(v - W86.fr.Y0).toFixed(1)) : null, s: Array.from({ length: Math.min(R.n, at + 6) - Math.max(0, at - 5) }, (_, j) => Math.round(R.s[Math.max(0, at - 5) + j])), f: Array.from(R.f.slice(Math.max(0, at - 5), at + 6)).join(',') }); }
return out;
