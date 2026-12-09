const t0 = performance.now(); const c0 = T.c85; T.c85 = null; rw85Clear(T); const t1 = performance.now(); T.c85 = c0;
const j0 = T.j85, h0 = T.hwL; T.j85 = null; const t2 = performance.now(); rw85Plan(T); const t3 = performance.now(); T.j85 = j0; T.hwL = h0;
return JSON.stringify({ clear: Math.round(t1 - t0), plan: Math.round(t3 - t2), props: T.rwStats && T.rwStats.ms });
