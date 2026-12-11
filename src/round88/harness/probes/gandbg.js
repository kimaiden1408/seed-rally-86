const W = W86, WS = W.ways, F = W86F, ins = new Map(), outs = new Map(), push = (M, k, v) => { let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); };
for (const R of WS) { if (R.n1) push(ins, R.n1, R); if (R.n0) push(outs, R.n0, R); }
const st = { nodes: outs.size, o2: 0, i1: 0, i1drv: 0, drvL: 0, len: 0, kdrv: 0, boards: 0, insHist: {}, outHist: {} };
for (const [nd, O] of outs) { const I0 = ins.get(nd) || []; st.insHist[I0.length] = (st.insHist[I0.length] || 0) + 1; st.outHist[O.length] = (st.outHist[O.length] || 0) + 1; if (O.length < 2) continue; st.o2++; if (I0.length !== 1) continue; st.i1++; const I = I0.filter(R => R.f[R.n - 2] & F.DRV); if (I.length !== 1) continue; st.i1drv++; }
return st;
