// the ground across the inside edge of a bend, at points i0..i1: height above the road's edge at lateral offsets
window.PROBE69 = (T, arg) => { const [i0, i1] = (arg || '').split(',').map(Number), P = T.pts, out = [], info = { s: 0, t: 0 };
  for (let i = i0; i <= i1; i++) { const p = P[i], k = wrapAngle(P[i + 1].h - P[i - 1].h), sd = k > 0 ? 1 : -1, lx = Math.cos(p.h) * sd, lz = -Math.sin(p.h) * sd, row = [i, sd > 0 ? 'L' : 'R'];
    const ye = roadSurfY(T, i * STEP, sd * (p.w / 2 - 0.01), p.w);
    for (const L of [2.6, 2.9, 3.0, 3.1, 3.3, 3.6, 4.0, 4.5]) { const x = p.x + lx * L, z = p.z + lz * L; let y = null; try { locate(T, x, z, i, info); y = surfaceY(T, info, x, z); } catch (e) { y = NaN; } row.push(L + ':' + (y - ye).toFixed(2)); }
    out.push(row.join(' ')); }
  return out; };
