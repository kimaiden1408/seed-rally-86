const C = T.real, list = (C._ov && C._ov.list) || [], out = [];
for (const o of list) { const L = o.L; if (!L.adj85) continue; let mx = 0, mn = 0, at = 0; L.adj85.a.forEach((v, k) => { if (v > mx) { mx = v; at = k * L.adj85.dd; } mn = Math.min(mn, v); }); if (mx < 6 && mn > -5) continue;
  const [x, z] = rwAlong(o, at), f = rw84Pt(T, x, z); out.push({ id: L.id, hw: L.hw, ly: L.ly, len: Math.round(o.len), up: +mx.toFixed(1), dn: +mn.toFixed(1), at: Math.round(at), y: +rw84Ys(L, o.cum, at).toFixed(1), d: f ? Math.round(f.d) : null, ci: f ? f.i : null, nm: ((C.nt || {})[L.id] || {}).nm }); }
out.sort((a, b) => b.up - a.up); return out.slice(0, 20).map(o => JSON.stringify(o)).join('\n');
