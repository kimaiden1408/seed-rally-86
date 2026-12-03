// solids standing in the road: each with its fields, to tell where it comes from
window.PROBE69 = (T, arg) => {
  const P = T.pts, N = P.length, out = [], seen = new Set();
  const segD = (o, p) => { // distance from the road's centre point p to the solid (a fence span: its segment)
    if (o.ax != null && o.bx != null) { const ex = o.bx - o.ax, ez = o.bz - o.az, L2 = ex * ex + ez * ez || 1, t = Math.max(0, Math.min(1, ((p.x - o.ax) * ex + (p.z - o.az) * ez) / L2)); return { x: o.ax + ex * t, z: o.az + ez * t }; }
    return { x: o.x, z: o.z }; };
  for (let i = 0; i < N; i++) { const L = T.colAt[i]; if (!L) continue;
    for (const o of L) { if (seen.has(o)) continue; seen.add(o); if (o.x == null) continue;
      // nearest road point to the solid (its own i first, then a scan of the run near it)
      const c = segD(o, P[o.i != null ? o.i : i]); const f = T.fieldAt(c.x, c.z); if (!f || !f.np || f.np.spur) continue; const q = f.np, hw = q.w / 2;
      const lat = (c.x - q.x) * Math.cos(q.h) - (c.z - q.z) * Math.sin(q.h), along = (c.x - q.x) * Math.sin(q.h) + (c.z - q.z) * Math.cos(q.h);
      const rr = o.ax != null ? 0.05 : (o.r || 0); if (Math.abs(along) > 2.5 || Math.abs(lat) - rr > hw - 0.15) continue;
      const keys = Object.keys(o).filter(k => !/^(rel|home|mk|bay)$/.test(k)).map(k => k + '=' + (typeof o[k] === 'number' ? +o[k].toFixed(2) : typeof o[k] === 'object' ? 'obj' : String(o[k]).slice(0, 12))).join(' ');
      out.push({ d: (q.i - T.startIdx) * STEP, qi: q.i, lat: +lat.toFixed(2), hw: +hw.toFixed(2), kind: o.kind, keys }); } }
  return out.slice(0, 60);
};
