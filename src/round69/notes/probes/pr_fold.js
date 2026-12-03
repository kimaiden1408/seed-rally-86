// the points round a fold: their width, heading, radius (from the points each side) and what they are
window.PROBE69 = (T, arg) => {
  const P = T.pts, a0 = T.startIdx, out = [], ds = (arg || '').split(',').map(Number);
  for (const d of ds) { const i0 = a0 + Math.round(d / STEP), rows = [];
    for (let i = Math.max(1, i0 - 6); i <= Math.min(P.length - 2, i0 + 6); i++) { const p = P[i], k = wrapAngle(P[i + 1].h - P[i - 1].h) / (2 * STEP), seg = Math.hypot(P[i + 1].x - p.x, P[i + 1].z - p.z);
      rows.push([(i - a0) * STEP, +p.w.toFixed(2), +(1 / Math.max(1e-6, Math.abs(k))).toFixed(2), +seg.toFixed(3), p.rwm, p.rwv, p.tag || '', p.rwhide ? 'H' : '', p.rwturn ? 'T' : '', p.rwtu ? 'tu' : '', p.nb ? 'br' : ''].join(' ')); }
    out.push({ d, rows }); }
  return { hp: T.real.hp69 || null, out };
};
