const WS = W86.ways, F = W86F, N = W86.net, names = new Map(), outs = new Map(), push = (M, k, v) => { let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); };
for (const R of WS) if (R.n0) push(outs, R.n0, R);
for (const [wi, k, nm] of N.names || []) { const R = WS[wi]; if (R) push(names, R, { k, nm }); }
const onTo = (R, d) => { if (R.src.ref) return R; if (d > 3) return null; for (const R2 of outs.get(R.n1) || []) { const r = onTo(R2, d + 1); if (r) return r; } return null; };
const named = (R, d) => { const A = names.get(R); if (A && A.length) return A[0].nm; if (d > 2) return null; for (const R2 of outs.get(R.n1) || []) { const r = named(R2, d + 1); if (r) return r; } return null; };
// slip roads leaving a side: their own info
const ins = new Map(); for (const R of WS) if (R.n1) push(ins, R.n1, R);
let noInfo = 0, withRef = 0, withName = 0; const ex = [];
for (const R of WS) { if ((ins.get(R.n0) || []).length) continue; let d = false; for (let k = 0; k + 1 < R.n && R.s[k] < 250; k++) if (R.f[k] & F.DRV) { d = true; break; } if (!d) continue;
  const to = onTo(R, 0), nm = named(R, 0); if (to) withRef++; else if (nm) withName++; else { noInfo++; if (ex.length < 10) { let ends = 0; const walk = (Q, dd) => { if (dd > 6) return; const O = outs.get(Q.n1) || []; if (!O.length) ends++; for (const Q2 of O) walk(Q2, dd + 1); }; walk(R, 0); ex.push([R.id, R.m, R.n, Math.round(R.len), ends, (outs.get(R.n1) || []).map(Q => [Q.id, Q.src.ref, Q.m])]); } } }
return { withRef, withName, noInfo, names: N.names.length, ex };
