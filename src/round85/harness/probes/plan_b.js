globalThis.FR85='0.3640,0.3780';
// the course and the network's roads round given places: lines, widths, layers and laid heights, for plan pictures
const C = T.real, P = T.pts, n = rw85N(T), F = (globalThis.FR85 || '0.1501,0.3724,0.6005,0.8186,0.9549').split(',').map(Number), R = +(globalThis.R85 || 260), out = [];
for (const f of F) { const i0 = Math.round(f * n), c = P[i0], cx = c.x, cz = c.z, crs = [], ways = [];
  for (let i = 0; i < n; i++) { const p = P[i]; if (Math.hypot(p.x - cx, p.z - cz) < R) crs.push([+p.x.toFixed(1), +p.z.toFixed(1), +p.y.toFixed(1), +p.w.toFixed(1), i]); }
  for (const L of C.net || []) { if (L.foot) continue; let near = false; for (let k = 0; k < L.x.length; k++) if (Math.hypot(L.x[k] - cx, L.z[k] - cz) < R) { near = true; break; } if (!near) continue; const cum = rw85Cum(L), ys = []; for (let k = 0; k < L.x.length; k++) ys.push(L.y ? +rw84Ys(L, cum, cum[k]).toFixed(1) : null);
    const cl = []; for (let k = 0; k + 1 < L.x.length; k++) cl.push(L.clip85 && rw85Clipped(L, (cum[k] + cum[k + 1]) / 2) ? 1 : 0); const ad = []; for (let k = 0; k < L.x.length; k++) ad.push(L.adj85 ? +rw85Adj(L, cum[k]).toFixed(1) : 0);
    ways.push({ cl, ad, id: L.id, hw: L.hw, own: L.own ? 1 : 0, ly: L.ly, br: L.br, tu: L.tu, w: L.w, one: L.one, x: L.x.map(v => +v.toFixed(1)), z: L.z.map(v => +v.toFixed(1)), y: ys, clip: !!L.clip85, nm: ((C.nt || {})[L.id] || {}).nm }); }
  out.push({ f, i0, cx, cz, course: crs, ways }); }
return JSON.stringify(out);
