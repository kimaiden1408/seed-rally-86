// clashes, at the heights rwBridges draws (its bumps over the course included): network decks against the course and each other
const C = T.real, P = T.pts, list = (C._ov && C._ov.list) || [], gY = (x, z) => groundY(T, x, z), out = { course: [], decks: [] };
const topOf = o => { const len = o.len, at = s => rwAlong(o, s), [x0, z0] = at(0), [x1, z1] = at(len), y0 = gY(x0, z0), y1 = gY(x1, z1), lin = s => y0 + (y1 - y0) * s / len;
  const bumps = o.xs.map(c => { const add = !c.tu && P[c.ic].y - gY(c.x, c.z) > 4 ? 0 : Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - lin(c.s)); return { s: c.s, add, D: Math.max(c.s, len - c.s, 1) }; });
  const bumpsY = o.L.y ? o.xs.map(c => { const base = rw84Ys(o.L, o.cum, c.s); return { s: c.s, add: base > P[c.ic].y ? Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - base) : 0, D: Math.max(12, Math.min(c.s, len - c.s, 60)) }; }) : [];
  return s => { const yl = o.L.y ? rw84Ys(o.L, o.cum, s) : null; let y = yl !== null ? yl : lin(s); for (const b of (yl !== null ? bumpsY : bumps)) y += b.add * Math.max(0, 1 - ((s - b.s) / b.D) ** 2); const [x, z] = at(s); return Math.max(y, (typeof rw85Land === "function" && T.real.hw84 ? rw85Land(T, x, z) : gY(x, z)) + 0.15); }; };
const samp = [];
for (const o of list) { if (o.kind !== 'net') continue; const L = o.L, len = o.len, w = Math.max(3, L.w || 4); if (len < 4) continue; const top = topOf(o);
  for (let s = 1; s < len - 1; s += 2) { if (L.clip85 && rw85Clipped(L, s)) continue; const tl = rw85Tr(o, s, 1), tr = rw85Tr(o, s, -1); if (Math.max(3, L.w || 4) - tl - tr < 1.6) continue; const [x0, z0, h] = rwAlong(o, s), x = x0 + Math.cos(h) * (tr - tl) / 2, z = z0 - Math.sin(h) * (tr - tl) / 2; samp.push({ o, s, x, z, h, y: top(s), w: w - tl - tr, id: L.id, laid: !!L.y }); } }
const cat = { A: 0, B: 0, C: 0 }, ids = {};
for (const q of samp) { const f = rw84Pt(T, q.x, q.z); if (!f) continue; const p = f.p, ov = p.w / 2 + q.w / 2 - f.d; if (ov < 1.5) continue; const dy = q.y - p.y, c = dy > 0.5 && dy < (globalThis.TOP85 || 5.7) ? 'A' : dy < -0.5 && dy > -(globalThis.BOT85 || 5.7) ? 'B' : Math.abs(dy) <= 0.5 ? 'C' : null; if (!c) continue; cat[c]++;
  const ang = Math.abs(Math.atan2(Math.sin(q.h - p.h), Math.cos(q.h - p.h))), a2 = Math.min(ang, Math.PI - ang);
  const k = c + q.id; (ids[k] = ids[k] || { c, id: q.id, hw: q.o.L.hw, laid: q.laid, n: 0, s0: q.s, s1: q.s, at: +(f.i / rw85N(T)).toFixed(4), dy0: dy, dy1: dy, ang: 0, ov: 0, len: Math.round(q.o.len) }); const r = ids[k]; r.n++; r.s1 = q.s; r.dy0 = Math.min(r.dy0, dy); r.dy1 = Math.max(r.dy1, dy); r.ang = Math.max(r.ang, a2); r.ov = Math.max(r.ov, ov); }
const G = new Map(), K = (x, z) => Math.floor(x / 8) * 65536 + Math.floor(z / 8); for (const q of samp) { const k = K(q.x, q.z); let A = G.get(k); if (!A) G.set(k, A = []); A.push(q); }
const seen = new Map();
for (const q of samp) { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const r of G.get(K(q.x, q.z) + a * 65536 + b) || []) { if (r.o === q.o || r.id === q.id) continue; const key = q.id < r.id ? q.id + ':' + r.id : r.id + ':' + q.id; const dd = Math.hypot(q.x - r.x, q.z - r.z); if (dd > (q.w + r.w) / 2 - 1.5) continue; const dy = Math.abs(q.y - r.y); if (dy < 0.6 || dy > (globalThis.TOP85 || 5.7)) continue;
    const e = seen.get(key); if (e) { e.n++; continue; } seen.set(key, { a: q.id, b: r.id, ha: q.o.L.hw, hb: r.o.L.hw, dy: +dy.toFixed(1), x: Math.round(q.x), z: Math.round(q.z), n: 1 }); } }
const L2 = Object.values(ids).map(r => ({ ...r, dy0: +r.dy0.toFixed(1), dy1: +r.dy1.toFixed(1), ang: +(r.ang * 57.3).toFixed(0), ov: +r.ov.toFixed(1) })).sort((a, b) => a.at - b.at);
return JSON.stringify({ samples: samp.length, cat, ways: L2, decks: [...seen.values()] });
