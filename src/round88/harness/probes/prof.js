const R = W86.ways.find(r => r.id === window._way); const F = W86F;
const show = R => ({ id: R.id, ref: R.src.ref, m: R.m, n: R.n, len: Math.round(R.len), n0: R.n0, n1: R.n1, tu: R.tu ? 1 : 0, br: R.br ? 1 : 0, prof: Array.from({ length: R.n }, (_, j) => [j, Math.round(R.s[j]), +R.y[j].toFixed(1), +(R.el[j]).toFixed(1), +(R.er[j]).toFixed(1), R.f[j]]).filter((e, j) => j % 2 === 0 || j === R.n - 1) });
const prev = W86.ways.filter(r => r.n1 === R.n0).map(show), next = W86.ways.filter(r => r.n0 === R.n1).map(show);
const src = W86.net && W86.net.ways ? W86.net.ways.find(w => w.id === R.id) : null;
return { me: show(R), prev: prev.map(p => ({ id: p.id, ref: p.ref, m: p.m, len: p.len, end: p.prof.slice(-3) })), next: next.map(p => ({ id: p.id, ref: p.ref, m: p.m, len: p.len, start: p.prof.slice(0, 3) })), keys: Object.keys(R).join(',') };
