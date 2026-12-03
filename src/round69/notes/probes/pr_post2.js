// steel posts in the road (by the course's own points, as the inspector finds them): the sign each holds
window.PROBE69 = (T, arg) => { const P = T.pts, out = [], seen = new Set();
  for (let i = 0; i < P.length; i++) for (const c of T.colAt[i] || []) { if (seen.has(c) || c.kind !== 'post' || c.mat !== 'steel') continue; seen.add(c);
    if (rw69OnRoad(T, c.x, c.z, -0.02)) { const pan = c.rel && c.rel[0]; out.push({ own: (c.i - T.startIdx) * STEP, x: +c.x.toFixed(1), z: +c.z.toFixed(1), face: pan ? pan.face : null, w: pan ? pan.w : null, yb: pan ? +pan.yb.toFixed(1) : null, th: pan ? +pan.th.toFixed(2) : null }); } }
  return out; };
