const WS = W86.ways, F = W86F; let drv = 0, hid = 0, sup = 0, other = 0, wHid = 0;
for (const R of WS) { let h = 0; for (let k = 0; k + 1 < R.n; k++) { const f = R.f[k]; if (f & F.DRV) drv++; else if (f & F.HID) { hid++; h++; } else if (f & F.SUP) sup++; else other++; } if (h === R.n - 1) wHid++; }
const ins = new Map(), outs = new Map(), push = (M, k, v) => { let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); };
for (const R of WS) { if (R.n1) push(ins, R.n1, R); if (R.n0) push(outs, R.n0, R); }
const ex = []; let n = 0;
for (const [nd, O] of outs) { if (O.length < 2) continue; const I = ins.get(nd) || []; if (I.length !== 1) continue; n++; if (ex.length < 12) ex.push(O.map(R => [R.id, R.src.ref, R.m, R.n, Array.from(R.f.slice(0, 6)).join(',')]).concat([['in', I[0].id, I[0].src.ref, Array.from(I[0].f.slice(-4)).join(',')]])); }
return { drv, hid, sup, other, wHid, ways: WS.length, n, ex };
