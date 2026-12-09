// junction nodes along the course: name, ref, where (fraction), the course's height and tag there, links near
const C = T.real, P = T.pts, N = P.length, out = [];
const near = (x, z) => { let bi = -1, bd = 1e18; for (let i = 0; i < N; i++) { const d = (P[i].x - x) ** 2 + (P[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } } return { i: bi, d: Math.sqrt(bd) }; };
for (const q of C.sg || []) { if (q.k !== 'mj') continue; const n = near(q.x, q.z); if (n.d > 30) continue; const p = P[n.i];
  out.push({ nm: q.nm || '', rf: q.rf || '', at: +(n.i / N).toFixed(4), i: n.i, d: +n.d.toFixed(1), y: +p.y.toFixed(1), tag: p.tag || '-', tu: !!p.rwtu, w: +(p.w || 0).toFixed(1) }); }
out.sort((a, b) => a.at - b.at);
return 'N ' + N + ' net ' + (C.net || []).length + ' links ' + (C.net || []).filter(L => /_link$/.test(L.hw || '')).length + '\n' + out.map(o => JSON.stringify(o)).join('\n');
