if (typeof rw85Tr === 'undefined') { globalThis.rw85Tr = () => 0; globalThis.rw85Clipped = () => false; }
// one line per course: its junctions, the clearance pass's work, and the clashes left (deck samples against the course; deck pairs)
const C = T.real, P = T.pts, list = (C._ov && C._ov.list) || [], gY = (x, z) => groundY(T, x, z);
const topOf = o => { const len = o.len, at = s => rwAlong(o, s), [x0, z0] = at(0), [x1, z1] = at(len), y0 = gY(x0, z0), y1 = gY(x1, z1), lin = s => y0 + (y1 - y0) * s / len;
  const bumps = o.xs.map(c => { const add = !c.tu && P[c.ic].y - gY(c.x, c.z) > 4 ? 0 : Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - lin(c.s)); return { s: c.s, add, D: Math.max(c.s, len - c.s, 1) }; });
  const bumpsY = o.L.y ? o.xs.map(c => { const base = rw84Ys(o.L, o.cum, c.s); return { s: c.s, add: base > P[c.ic].y ? Math.max(0, P[c.ic].y + (c.tu ? (P[c.ic].rwTop || 6.8) + 0.9 : 5.6) - base) : 0, D: Math.max(12, Math.min(c.s, len - c.s, 60)) }; }) : [];
  return s => { const yl = o.L.y ? rw84Ys(o.L, o.cum, s) : null; let y = yl !== null ? yl : lin(s); for (const b of (yl !== null ? bumpsY : bumps)) y += b.add * Math.max(0, 1 - ((s - b.s) / b.D) ** 2); const [x, z] = at(s); return Math.max(y, gY(x, z) + 0.15); }; };
const cat = { A: 0, B: 0, C: 0 }, samp = [];
for (const o of list) { if (o.kind !== 'net' || o.len < 4) continue; const L = o.L, w = Math.max(3, L.w || 4), top = topOf(o), foot = /^(footway|path|pedestrian|cycleway|steps)$/.test(L.hw || '');
  for (let s = 1; s < o.len - 1; s += 2) { if (L.clip85 && rw85Clipped(L, s)) continue; const tl = rw85Tr(o, s, 1), tr = rw85Tr(o, s, -1); if (w - tl - tr < 1.6) continue; const [x0, z0, h] = rwAlong(o, s), x = x0 + Math.cos(h) * (tr - tl) / 2, z = z0 - Math.sin(h) * (tr - tl) / 2, y = top(s);
    samp.push({ o, x, z, y, w: w - tl - tr, foot });
    const f = rw84Pt(T, x, z); if (!f || foot) continue; const p = f.p, ov = p.w / 2 + (w - tl - tr) / 2 - f.d; if (ov < 1.5) continue; const dy = y - p.y; if (dy > 0.5 && dy < 5.7) cat.A++; else if (dy < -0.5 && dy > -5.7) cat.B++; else if (Math.abs(dy) <= 0.5) cat.C++; } }
const G = new Map(), K = (x, z) => Math.floor(x / 8) * 65536 + Math.floor(z / 8); for (const q of samp) { if (q.foot) continue; const k = K(q.x, q.z); let A = G.get(k); if (!A) G.set(k, A = []); A.push(q); }
let dd = 0, ddNear = 0; for (const q of samp) { if (q.foot) continue; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const r of G.get(K(q.x, q.z) + a * 65536 + b) || []) { if (r.o === q.o || r.o.L.id === q.o.L.id) continue; if (Math.hypot(q.x - r.x, q.z - r.z) > (q.w + r.w) / 2 - 1.5) continue; const dy = Math.abs(q.y - r.y); if (dy < 0.6 || dy > 5.7) continue; dd++; const f = rw84Pt(T, q.x, q.z); if (f && f.d < 40) ddNear++; } }
const c = T.c85 || {}, j = T.j85 || {};
return JSON.stringify({ cj: j.cj ? j.cj.length : 0, lanes: j.lanes || 0, sk: j.skipped || {}, c85: { ways: c.ways, up: c.up, dn: c.down, trim: c.trim, hide: c.hide, low: c.low, splits: c.splits, sides: c.sides, maxUp: c.maxUp, maxDn: c.maxDn }, clash: cat, deckPairs: dd, deckPairsNear: ddNear, decks: list.length });
