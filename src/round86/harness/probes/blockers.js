// (the course's own solids - its boxes and props - standing on a drivable road of the network's, at its level: they
// block that road; counted by kind, with some listed)
const WS = W86.ways, S = W86C.cell, F = W86F, P = T.pts;
const surfs = (x, z, pad) => { const out = []; for (let a = Math.floor((x - pad) / S); a <= Math.floor((x + pad) / S); a++) for (let b = Math.floor((z - pad) / S); b <= Math.floor((z + pad) / S); b++) { const A = W86.grid.get(a * 131072 + b); if (!A) continue;
  for (const e of A) { const R = WS[e >>> 16], k = e & 65535; if (!(R.f[k] & F.DRV)) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez; if (L2 < 1e-6) continue; const L = Math.sqrt(L2), t = ((x - ax) * ex + (z - az) * ez) / L2; if (t < -pad / L || t > 1 + pad / L) continue;
    const tc = clamp(t, 0, 1), lat = ((x - ax) * ez - (z - az) * ex) / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * tc, er = R.er[k] + (R.er[k + 1] - R.er[k]) * tc; if (lat > el + pad || -lat > er + pad) continue;
    const ys = R.y[k] + (R.y[k + 1] - R.y[k]) * tc + (R.cs[k] + (R.cs[k + 1] - R.cs[k]) * tc) * clamp(lat, -er, el); out.push({ y: ys, R, k }); } } return out; };
const hitsY = (bot, top, x, z, pad) => surfs(x, z, pad).find(s => bot < s.y + 1.6 && top > s.y + 0.05);
const res = { boxes: {}, cols: {}, nBox: 0, nCol: 0, list: [] };
const seenB = new Set(); for (const L of T.boxAt || []) if (L) for (const b of L) { if (seenB.has(b)) continue; seenB.add(b); res.nBox++; const q = b.q, pts = [];
  for (let v = 0; v < 8; v += 2) pts.push([q[v], q[v + 1]]); const cx = (q[0] + q[2] + q[4] + q[6]) / 4, cz = (q[1] + q[3] + q[5] + q[7]) / 4; pts.push([cx, cz]); for (let v = 0; v < 8; v += 2) { const w = (v + 2) % 8; for (let f = 0.25; f < 1; f += 0.25) pts.push([q[v] + (q[w] - q[v]) * f, q[v + 1] + (q[w + 1] - q[v + 1]) * f]); }
  let h = null; for (const [x, z] of pts) { h = hitsY(b.bot, b.top, x, z, 0.1); if (h) break; }
  if (h) { const k = b.kind + (b.rw ? '/rw' : '') + (b.pitw ? '/pitw' : '') + (b.slw ? '/slw' : ''); res.boxes[k] = (res.boxes[k] || 0) + 1; if (res.list.length < 400) res.list.push(['box', k, b.i, Math.round(cx), Math.round(cz), b.top > 1e3 ? 'inf' : +b.top.toFixed(1), b.bot < -1e3 ? '-inf' : +b.bot.toFixed(1), h.R.id, h.R.ref, +h.y.toFixed(1), +P[b.i].y.toFixed(1)]); } }
const seenC = new Set(); for (const L of T.colAt || []) if (L) for (const col of L) { if (seenC.has(col) || col.end) continue; seenC.add(col); res.nCol++; let h = null;
  for (const o of solidsOf(T, col)) { const top = o.H != null ? o.g + o.H : o.top, bot = o.bot != null ? o.bot : o.H != null ? o.g : -1e4; h = hitsY(bot, top, o.x, o.z, (o.R || 0.2)); if (h) break; }
  if (h) { const k = col.kind || col.type || '?'; res.cols[k] = (res.cols[k] || 0) + 1; if (res.list.length < 400) { const pt = rw84Pt(T, col.x, col.z), inf = pt ? locate(T, col.x, col.z, pt.i) : null; res.list.push(['col', k, col.i, Math.round(col.x), Math.round(col.z), h.R.id, h.R.ref, +h.y.toFixed(1), +P[clamp(col.i | 0, 0, P.length - 1)].y.toFixed(1), Object.keys(col).join(','), col.r, col.mat || '', inf ? +inf.lat.toFixed(1) : null, inf ? +inf.w.toFixed(1) : null, !!(h.R.f[h.k] & F.DRV), h.R.tu ? 'tu' : '']); } } }
return JSON.stringify(res);
