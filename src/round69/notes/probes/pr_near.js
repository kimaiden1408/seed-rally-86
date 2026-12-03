// solids near the road between two places (absolute metres from point 0): kind, class, side, how far past the edge
window.PROBE69 = (T, arg) => { const [a, b] = (arg || '').split(',').map(Number), P = T.pts, out = [], seen = new Set();
  for (let i = Math.round(a / STEP); i <= Math.round(b / STEP); i++) for (const c of T.colAt[i] || []) { if (seen.has(c) || c.x == null) continue; seen.add(c); const p = P[c.i != null ? c.i : i], lat = (c.x - p.x) * Math.cos(p.h) - (c.z - p.z) * Math.sin(p.h);
    const gap = Math.abs(lat) - p.w / 2 - (c.kind === 'rock' ? c.b : c.r || 0); if (gap < 3) out.push([c.i * STEP, c.kind, c.cls || c.mat || '', +lat.toFixed(2), +gap.toFixed(2), c.H != null ? +c.H.toFixed(2) : '', c.a != null ? +c.a.toFixed(2) : ''].join(' ')); }
  const p = P[Math.round((a + b) / 2 / STEP)]; return { w: p.w, sh: p.sh, rl: p.rl, rr: p.rr, list: out }; };
