const W = W86, WS = W.ways, F = W86F, N = W.net, out = [], ins = new Map(), outs = new Map(), names = new Map(), push = (M, k, v) => { let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); };
for (const R of WS) { if (R.n1) push(ins, R.n1, R); if (R.n0) push(outs, R.n0, R); }
for (const [wi, k, nm] of N.names || []) { const R = WS[wi]; if (R) push(names, R, { k, nm }); }
const onTo = (R, d) => { if (R.src.ref) return R; if (d > 3) return null; for (const R2 of outs.get(R.n1) || []) { const r = onTo(R2, d + 1); if (r) return r; } return null; };
const named = (R, d) => { const A = names.get(R); if (A && A.length) return A.slice().sort((a, b) => a.k - b.k)[0].nm; if (d > 2) return null; for (const R2 of outs.get(R.n1) || []) { const r = named(R2, d + 1); if (r) return r; } return null; };
const drv = R => !!((R.f[0] & F.DRV) || (R.n > 4 && (R.f[3] & F.DRV)));
const st = { cand: 0, L: 0, len: 0, kdrv: 0, b2: 0, noname: 0, ex: [] };
for (const [nd, O] of outs) { const I = (ins.get(nd) || []).filter(R => R.f[R.n - 2] & F.DRV); if (I.length !== 1) continue; st.cand++; const Rin = I[0], L = O.filter(drv); if (L.length < 2 || L.length > 3) { if (st.ex.length < 6) st.ex.push(['L', O.map(R => [R.id, R.n, Array.from(R.f.slice(0, 5))])]); continue; } st.L++;
  const sEnd = Rin.s[Rin.n - 1]; if (sEnd < 70) continue; st.len++; const sg = Math.max(8, sEnd - W86D.gan); let k = 0; while (k + 2 < Rin.n && Rin.s[k + 1] < sg) k++; if (!(Rin.f[k] & F.DRV)) continue; st.kdrv++;
  let nb = 0; for (const R of L) { if (onTo(R, 0)) { nb++; continue; } if (named(R, 0)) nb++; else st.noname++; } if (nb >= 2) st.b2++; }
return st;
