const C = T.real, list = (C._ov && C._ov.list) || [], key = (x, z) => Math.round(x * 10) + ',' + Math.round(z * 10), out = [];
const by = id => list.find(o => o.L.id === id);
for (const [ia, ib] of [[316213226, 24402125], [4848762, 4848878], [4853804, 23297444], [44804643, 1102696827]]) { const A = by(ia), B = by(ib); if (!A || !B) { out.push(ia + ' ' + ib + ' missing ' + !!A + !!B); continue; }
  const ka = new Map(); A.L.x.forEach((x, v) => ka.set(key(x, A.L.z[v]), v)); const hits = []; B.L.x.forEach((x, v) => { const k = key(x, B.L.z[v]); if (ka.has(k)) hits.push([v, ka.get(k)]); });
  const ends = e => { const k = e ? B.L.x.length - 1 : 0; return [+B.L.x[k].toFixed(1), +B.L.z[k].toFixed(1)]; };
  let near = null; for (const e of [0, 1]) { const [x, z] = ends(e); for (let v = 0; v < A.L.x.length; v++) { const d = Math.hypot(A.L.x[v] - x, A.L.z[v] - z); if (!near || d < near.d) near = { e, v, d: +d.toFixed(2) }; } }
  out.push(JSON.stringify({ ia, ib, nA: A.L.x.length, nB: B.L.x.length, shared: hits, Bends: [ends(0), ends(1)], nearestAvertexToBend: near, yA: [A.L.y[0], A.L.y[A.L.y.length - 1]], yB: [B.L.y[0], B.L.y[B.L.y.length - 1]], oneA: A.L.one, oneB: B.L.one })); }
return out.join('\n');
