// the points from d0 to d1: width, height, bridge, tag, and the map's tags there; the water the pack has near them
window.PROBE69 = (T, arg) => { const [d0, d1] = (arg || '').split(',').map(Number), P = T.pts, C = T.real, out = [];
  for (let i = T.startIdx + Math.round(d0 / STEP); i <= Math.min(P.length - 1, T.startIdx + Math.round(d1 / STEP)); i += 2) { const p = P[i], W = C.ways[C.r.w[Math.max(0, Math.min(C.r.w.length - 1, p.rwv | 0))]] || { t: {} }, t = W.t || {};
    const wl = typeof rwWaterAt === 'function' && C._rt ? rwWaterAt(C._rt, p.x, p.z) : null;
    out.push([(i - T.startIdx) * STEP, p.w.toFixed(1), p.y.toFixed(2), p.nb ? 'NB' : '', p.tag || '', t.bridge || '', t.highway || '', (t.name || '').slice(0, 12), wl == null ? '' : JSON.stringify(wl).slice(0, 60)].join(' ')); }
  return out; };
