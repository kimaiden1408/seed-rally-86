// the map's barriers by the road between two points (canonical indices): their distance from the road's edge each side
window.PROBE69 = (T, arg) => { const [a, b] = (arg || '').split(',').map(Number), P = T.pts, out = [];
  for (let i = a; i <= b; i++) { const p = P[i], k = wrapAngle(P[i + 1].h - P[i - 1].h) / (2 * STEP), mb = p.mb || [], f = s => s ? +(s.u - p.w / 2).toFixed(2) + '/' + (s.k || '') : '-';
    out.push([i, i * STEP, +p.w.toFixed(2), +(1 / Math.max(1e-6, Math.abs(k))).toFixed(1), k > 0 ? 'L' : 'R', f(mb[0]), f(mb[1]), p.rl ? 'rl' : '', p.rr ? 'rr' : ''].join(' ')); }
  return out; };
