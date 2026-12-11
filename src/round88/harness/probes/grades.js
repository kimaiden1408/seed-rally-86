// (round 88: every road of the network's whose height leaps - a stretch steeper than window._g (0.12) over at least 3 m -
// how many, where, how high the leap)
const G0 = window._g || 0.12, out = []; let nW = 0, nM = 0;
for (const R of W86.ways) { let worst = 0, at = -1; for (let k = 0; k + 1 < R.n; k++) { const ds = R.s[k + 1] - R.s[k]; if (ds < 3 || !(R.f[k] & W86F.DRV)) continue; const g = Math.abs(R.y[k + 1] - R.y[k]) / ds; if (g > worst) { worst = g; at = k; } }
  if (worst > G0) { nW++; if (R.m) nM++; out.push([R.id, R.src.ref || '', R.m ? 'main' : 'slip', R.tu ? 'tun' : '', +worst.toFixed(2), at, Math.round(R.s[at]), Math.round(R.len), +R.y[at].toFixed(1), +R.y[at + 1].toFixed(1)]); } }
out.sort((p, q) => q[4] - p[4]);
return { ways: W86.ways.length, steep: nW, steepMain: nM, top: out.slice(0, 40) };
