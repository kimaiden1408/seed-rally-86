const C = T.real, list = (C._ov && C._ov.list) || [], out = [];
for (const o of list) { const L = o.L; if (!L.clip85 && !L.adj85 && !o.tr85) continue; const hid = (L.clip85 || []).filter(r => r[2]).reduce((a, r) => a + Math.max(0, Math.min(o.len, r[1]) - Math.max(0, r[0])), 0); let mx = 0, mn = 0; if (L.adj85) for (const v of L.adj85.a) { mx = Math.max(mx, v); mn = Math.min(mn, v); }
  let tr = 0; if (o.tr85) for (let k = 0; k < o.tr85.l.length; k++) if (o.tr85.l[k] > 0 || o.tr85.r[k] > 0) tr++;
  const [x, z] = rwAlong(o, o.len / 2), f = rw84Pt(T, x, z); out.push({ id: L.id, hw: L.hw, len: Math.round(o.len), hid: Math.round(hid), up: +mx.toFixed(1), dn: +mn.toFixed(1), tr: tr * 2, at: f ? +(f.i / rw85N(T)).toFixed(4) : null, nm: ((C.nt || {})[L.id] || {}).nm }); }
out.sort((a, b) => b.hid - a.hid); return JSON.stringify(T.c85.dbg ? Object.assign({}, T.c85, { dbg: 0 }) : T.c85) + '\n' + out.slice(0, 45).map(o => JSON.stringify(o)).join('\n');
