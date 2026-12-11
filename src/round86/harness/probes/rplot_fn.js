window._plot = async function () { const T = G.T;
// (a top-down picture of the network as laid round the stage, round window._pt = [x, z] (stage frame), window._R metres:
// drivable stretches grey, held ones blue, the course's own left out dark red, the course's clip orange; walls black;
// the course yellow; window._path (a list of [x, z]) red. Returned as a PNG data URL)
const [X0, Z0] = window._pt, R = window._R || 150, S = 1000, sc = S / (2 * R), cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
g.fillStyle = '#f8f8f2'; g.fillRect(0, 0, S, S); const P = (x, z) => [(x - X0) * sc + S / 2, (z - Z0) * sc + S / 2], F = W86F;
const segs = []; for (const Rw of W86.ways) for (let k = 0; k + 1 < Rw.n; k++) { if (Math.abs(Rw.x[k] - X0) > R + 40 || Math.abs(Rw.z[k] - Z0) > R + 40) continue; segs.push([(Rw.y[k] + Rw.y[k + 1]) / 2, Rw, k]); }
segs.sort((a, b) => a[0] - b[0]);
const TP = T.pts; g.strokeStyle = 'rgba(240,190,0,.9)'; g.lineWidth = 3; g.beginPath(); let pen = false; for (const p of TP) { if (Math.abs(p.x - X0) > R + 40 || Math.abs(p.z - Z0) > R + 40) { pen = false; continue; } const [a, b] = P(p.x, p.z); if (!pen) { g.moveTo(a, b); pen = true; } else g.lineTo(a, b); } g.stroke();
for (const p of TP) { if (Math.abs(p.x - X0) > R || Math.abs(p.z - Z0) > R) continue; const lx = Math.cos(p.h), lz = -Math.sin(p.h), [a, b] = P(p.x + lx * p.w / 2, p.z + lz * p.w / 2), [c, d] = P(p.x - lx * p.w / 2, p.z - lz * p.w / 2); g.strokeStyle = 'rgba(240,190,0,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
for (const [ym, Rw, k] of segs) { const h = Math.atan2(Rw.x[k + 1] - Rw.x[k], Rw.z[k + 1] - Rw.z[k]), ox = Math.cos(h), oz = -Math.sin(h), f = Rw.f[k];
  const q = [P(Rw.x[k] + ox * Rw.el[k], Rw.z[k] + oz * Rw.el[k]), P(Rw.x[k + 1] + ox * Rw.el[k + 1], Rw.z[k + 1] + oz * Rw.el[k + 1]), P(Rw.x[k + 1] - ox * Rw.er[k + 1], Rw.z[k + 1] - oz * Rw.er[k + 1]), P(Rw.x[k] - ox * Rw.er[k], Rw.z[k] - oz * Rw.er[k])];
  const gr = Math.round(Math.max(110, Math.min(225, 225 - ym * 2.5))); g.fillStyle = f & F.SUP ? 'rgba(150,30,30,.35)' : f & F.PCL ? 'rgba(240,140,40,.55)' : f & F.HID ? 'rgba(150,190,240,.8)' : Rw.tu ? `rgb(${gr - 40},${gr - 40},${gr})` : Rw.m ? `rgb(${gr},${gr},${gr})` : `rgb(${gr},${gr - 25},${gr - 60})`;
  g.beginPath(); q.forEach(([a, b], j) => j ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.fill();
  g.strokeStyle = '#111'; g.lineWidth = 2.5; if (f & F.WL) { g.beginPath(); g.moveTo(...q[0]); g.lineTo(...q[1]); g.stroke(); } if (f & F.WR) { g.beginPath(); g.moveTo(...q[3]); g.lineTo(...q[2]); g.stroke(); }
  g.strokeStyle = 'rgba(60,60,60,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(...P(Rw.x[k], Rw.z[k])); g.lineTo(...P(Rw.x[k + 1], Rw.z[k + 1])); g.stroke(); }
{ const TP2 = T.pts; g.strokeStyle = 'rgba(255,200,0,.85)'; g.lineWidth = 2; for (const sd of [1, -1]) { g.beginPath(); let pn = false; for (const p of TP2) { if (Math.abs(p.x - X0) > R + 40 || Math.abs(p.z - Z0) > R + 40) { pn = false; continue; } const lx = Math.cos(p.h), lz = -Math.sin(p.h), [a, b] = P(p.x + lx * sd * p.w / 2, p.z + lz * sd * p.w / 2); if (!pn) { g.moveTo(a, b); pn = true; } else g.lineTo(a, b); } g.stroke(); }
  if (T.hwL) for (const J of T.hwL) { g.strokeStyle = 'rgba(160,60,220,.9)'; g.lineWidth = 2; g.beginPath(); J.pts.forEach((q, j) => { const lx = Math.cos(q.h), lz = -Math.sin(q.h), [a, b] = P(q.x + lx * J.sd * q.w / 2, q.z + lz * J.sd * q.w / 2); j ? g.lineTo(a, b) : g.moveTo(a, b); }); g.stroke(); } }
if (window._path) { g.strokeStyle = '#e02020'; g.lineWidth = 2; g.beginPath(); window._path.forEach(([x, z], j) => { const [a, b] = P(x, z); j ? g.lineTo(a, b) : g.moveTo(a, b); }); g.stroke(); }
if (window._dots) for (const [x, z, col] of window._dots) { const [a, b] = P(x, z); g.fillStyle = col || '#e02020'; g.beginPath(); g.arc(a, b, 5, 0, 7); g.fill(); }
for (const o of W86.ft.cushions) { const [a, b] = P(o.x, o.z); g.fillStyle = '#d00'; g.fillRect(a - 4, b - 4, 8, 8); }
for (const o of W86.ft.close) { const [a, b] = P(o.x, o.z); g.fillStyle = '#c0c'; g.fillRect(a - 4, b - 4, 8, 8); }
return cv.toDataURL('image/png');

};
