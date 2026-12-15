// (round 101) two squares' own surfaces about a point: for each built square whose physics covers it, its road surface
// height there (roadAt), every 0.5 m along x and z from window._c; and where the square boundary is
await new Promise(r => setTimeout(r, 15000));
const [cx, cz] = window._c, Y0 = EARTH.top(cx, cz), TT = [...EARTH.tiles.values()].filter(t => t.st === 2 && t.ph), out = [];
const own = (x, z) => { const t = EARTH.tileAt(x, z); return t ? t.key : '-'; };
for (const [dx, dz, lab] of [[1, 0, 'x'], [0, 1, 'z']]) { const rows = [];
  for (let s = -6; s <= 6.001; s += 0.5) { const x = cx + dx * s, z = cz + dz * s, r = [s.toFixed(1), own(x, z)];
    for (const t of TT) { const y = EARTH.roadAt(t, x, z, Y0 + 3); r.push(t.key + ':' + (y > -1e8 ? (y - Y0).toFixed(3) : '.')); } rows.push(r.join(' ')); }
  out.push(lab + '\n' + rows.join('\n')); }
return out.join('\n');
