const J = T.j85; if (!J) return 'no plan';
const out = ['cj ' + J.cj.length + ' lanes ' + J.lanes + ' skipped ' + JSON.stringify(J.skipped) + ' hwL ' + (T.hwL || []).length];
for (const c of J.cj.slice(0, 40)) out.push(JSON.stringify({ k: c.kind, at: +(c.i0 / T.pts.length).toFixed(4), i0: c.i0, iN: c.iNose, sd: c.sd, sSep: c.sSep, sN: c.sNose, wR: c.wR, wl: c.wl, own: c.own, V: c.V, weave: !!c.weave, id: c.L.id, hw: c.L.hw }));
out.push('stats ' + JSON.stringify(T.rwStats && T.rwStats.hw85));
return out.join('\n');
