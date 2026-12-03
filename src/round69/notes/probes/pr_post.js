// steel posts in the road: the sign each holds (its face), where it stands and the course point it belongs to
window.PROBE69 = (T, arg) => { const P = T.pts, out = [], seen = new Set();
  for (let i = 0; i < P.length; i++) for (const c of T.colAt[i] || []) { if (seen.has(c) || c.kind !== 'post' || c.mat !== 'steel') continue; seen.add(c);
    const f = T.fieldAt(c.x, c.z); if (!f || !f.np || f.np.spur) continue; const q = f.np, lat = (c.x - q.x) * Math.cos(q.h) - (c.z - q.z) * Math.sin(q.h);
    if (Math.abs(lat) - c.r < q.w / 2 - 0.02) out.push({ d: (q.i - T.startIdx) * STEP, own: (c.i - T.startIdx) * STEP, lat: +lat.toFixed(2), w: q.w, face: c.rel && c.rel[0] ? c.rel[0].face : null, yb: c.rel && c.rel[0] ? +c.rel[0].yb.toFixed(2) : null }); }
  return out; };
