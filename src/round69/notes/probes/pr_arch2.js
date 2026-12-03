window.PROBE69 = (T, arg) => { const P = T.pts, x = -56, z = 200.52, out = [];
  for (let i = 0; i < P.length; i++) { const p = P[i], dx = x - p.x, dz = z - p.z; if (dx * dx + dz * dz > 100) continue; const al = dx * Math.sin(p.h) + dz * Math.cos(p.h), la = dx * Math.cos(p.h) - dz * Math.sin(p.h); out.push([i, +al.toFixed(2), +la.toFixed(2), p.w]); }
  const g = []; T.grid.query(x, z, 16, q => { g.push([q.i, q.r ? 'r' : '', q.spur ? 's' : '', +Math.hypot(q.x - x, q.z - z).toFixed(1)]); });
  return { near: out, grid: g.slice(0, 40), n: P.length }; };
