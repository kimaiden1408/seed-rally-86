// the course's points over the map's water (no bridge): where, and the water's level against the road's
window.PROBE69 = (T, arg) => { const P = T.pts, C = T.real, out = []; if (!C._rt) return 'no rt';
  for (let i = 0; i < (T.cN || P.length); i++) { const p = P[i], wl = rwWaterAt(C._rt, p.x, p.z); if (wl === null) continue; out.push([(i - T.startIdx) * STEP, p.nb ? 'NB' : '', p.tag || '', +wl.toFixed(2), +p.y.toFixed(2)].join(' ')); }
  return out.length > 40 ? out.slice(0, 20).concat(['...'], out.slice(-20)) : out; };
