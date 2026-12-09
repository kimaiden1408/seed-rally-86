// what is over (and under) the course at given points: every network deck within its footprint, as drawn
const C = T.real, P = T.pts, list = (C._ov && C._ov.list) || [], n = rw85N(T), out = [];
const I = (globalThis.II85 || '1054,1191,2594,3429,4226').split(',').map(Number);
for (const i0 of I) { const rows = [];
  for (let i = i0; i < i0 + 40; i += 4) { const p = P[i];
    for (const o of list) { if (o.kind !== 'net') continue; const L = o.L, Lw = Math.max(3, L.w || 4);
      // nearest sample of this deck to the point
      let best = null; for (let s = 0; s <= o.len; s += 2) { const [x, z] = rwAlong(o, s), d = Math.hypot(x - p.x, z - p.z); if (d < 25 && (!best || d < best.d)) best = { s, d, x, z }; }
      if (!best) continue; const lat = rw85Lat(p, best.x, best.z), tl = rw85Tr(o, best.s, 1), tr = rw85Tr(o, best.s, -1), cl = L.clip85 && rw85Clipped(L, best.s);
      const y = L.y ? rw84Ys(L, o.cum, best.s) : null, ov = p.w / 2 + (Lw - tl - tr) / 2 - Math.abs(lat); if (ov < 0) continue;
      rows.push({ i, id: L.id, hw: L.hw, s: best.s, lat: +lat.toFixed(1), ov: +ov.toFixed(1), dy: y == null ? null : +(y - p.y).toFixed(1), adj: +(rw85Adj(L, best.s)).toFixed(1), tl: +tl.toFixed(1), tr: +tr.toFixed(1), cl: !!cl, ly: L.ly }); } }
  const seen = new Map(); for (const r of rows) { const k = r.id; const e = seen.get(k); if (!e) seen.set(k, Object.assign({ n: 1, dyMin: r.dy, dyMax: r.dy }, r)); else { e.n++; e.dyMin = Math.min(e.dyMin, r.dy); e.dyMax = Math.max(e.dyMax, r.dy); } }
  out.push(i0 + ': ' + [...seen.values()].map(r => JSON.stringify({ id: r.id, hw: r.hw, ly: r.ly, n: r.n, lat: r.lat, ov: r.ov, dy: [r.dyMin, r.dyMax], adj: r.adj, tl: r.tl, tr: r.tr, cl: r.cl })).join('\n    ')); }
return out.join('\n');
