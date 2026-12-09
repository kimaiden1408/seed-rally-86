const C = T.real, P = T.pts, out = [], planned = new Set((T.j85 ? T.j85.cj : []).map(j => j.L.id));
for (const L of C.net || []) { if (L.own || !rw85Hw(L) || L.tu) continue; for (const end of [0, 1]) { const k = end ? L.x.length - 1 : 0, f = rw84Pt(T, L.x[k], L.z[k]); if (!f || f.d > 12) continue; const p = f.p, yL = L.y ? L.y[k] : null;
  out.push({ id: L.id, hw: L.hw, end, one: L.one, at: +(f.i / rw85N(T)).toFixed(4), d: +f.d.toFixed(1), yL: yL == null ? null : +yL.toFixed(1), yc: +p.y.toFixed(1), tag: p.tag || '-', w: L.w, planned: planned.has(L.id), len: Math.round(rw85Cum(L)[L.x.length - 1]) }); } }
out.sort((a, b) => a.at - b.at); return out.map(o => JSON.stringify(o)).join('\n');
