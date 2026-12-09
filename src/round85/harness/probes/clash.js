// clashes: the network's decks (as rwBridges draws them) against the course and against each other
const C = T.real, P = T.pts, list = (C._ov && C._ov.list) || [], gY = (x, z) => groundY(T, x, z), out = { course: [], decks: [] };
const samp = [];
for (const o of list) { if (o.kind !== 'net') continue; const L = o.L, len = o.len, w = Math.max(3, L.w || 4);
  for (let s = 1; s < len - 1; s += 2) { if (L.clip85 && rw85Clipped(L, s)) continue; const [x, z, h] = rwAlong(o, s), yl = L.y ? rw84Ys(L, o.cum, s) : null; if (yl == null) continue; samp.push({ o, s, x, z, h, y: yl, w, id: L.id }); } }
// against the course
const cat = { A: 0, B: 0, C: 0 };
for (const q of samp) { const f = rw84Pt(T, q.x, q.z); if (!f) continue; const p = f.p, ov = p.w / 2 + q.w / 2 - f.d; if (ov < 1.5) continue; const dy = q.y - p.y, c = dy > 0.5 && dy < 4.8 ? 'A' : dy < -0.5 && dy > -3 ? 'B' : Math.abs(dy) <= 0.5 ? 'C' : null; if (!c) continue; cat[c]++;
  out.course.push({ c, id: q.id, hw: q.o.L.hw, s: Math.round(q.s), at: +(f.i / rw85N(T)).toFixed(4), i: f.i, ov: +ov.toFixed(1), dy: +dy.toFixed(1) }); }
out.cat = cat;
// against each other (cells of 8 m)
const G = new Map(), K = (x, z) => Math.floor(x / 8) * 65536 + Math.floor(z / 8); for (const q of samp) { const k = K(q.x, q.z); let A = G.get(k); if (!A) G.set(k, A = []); A.push(q); }
const seen = new Set();
for (const q of samp) { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const r of G.get(K(q.x, q.z) + a * 65536 + b) || []) { if (r.o === q.o) continue; const key = q.id < r.id ? q.id + ':' + r.id : r.id + ':' + q.id; const dd = Math.hypot(q.x - r.x, q.z - r.z); if (dd > (q.w + r.w) / 2 - 1.5) continue; const dy = Math.abs(q.y - r.y); if (dy < 0.6 || dy > 4.8) continue; // (level: a junction; far apart: stacked clear)
    if (seen.has(key)) continue; seen.add(key); out.decks.push({ a: q.id, b: r.id, dy: +dy.toFixed(1), x: Math.round(q.x), z: Math.round(q.z) }); } }
return JSON.stringify({ samples: samp.length, cat: out.cat, course: out.course.length, courseList: out.course.filter((c, k, A) => k === 0 || Math.abs(c.i - A[k - 1].i) > 10 || c.id !== A[k - 1].id).slice(0, 30), decks: out.decks.length, deckList: out.decks.slice(0, 25) });
