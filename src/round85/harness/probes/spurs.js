const out = [], S = T.spurs || (T.real && T.real.spurs) || [];
out.push('T keys with spur: ' + Object.keys(T).filter(k => /spur|jn|col/i.test(k)).join(','));
const sp = T.spurs || []; out.push('spurs ' + sp.length);
for (const s of sp.slice(0, 40)) { const p = T.pts[s.a]; const q0 = s.pts[0], qn = s.pts[s.pts.length - 1]; out.push(JSON.stringify({ a: s.a, at: +(s.a / T.pts.length).toFixed(4), side: s.s, n: s.pts.length, blk: s.blk, w: q0.w, y0: +q0.y.toFixed(1), yN: +qn.y.toFixed(1), py: +p.y.toFixed(1), tag: p.tag || '-', pit: !!s.pit })); }
const bales = (T.colliders || []).filter(c => c.kind === 'bale').length; out.push('bales ' + bales);
return out.join('\n');
