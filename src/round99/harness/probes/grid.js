// (round 99) the surface round window._c (x, z) on a grid 0.25 m apart, 8 m each way: the largest height difference
// between neighbours on road surfaces (a real step shows; a smooth bank's tilt is 2 cm at most)
await new Promise(r => setTimeout(r, 15000));
const [cx, cz] = window._c, Y0 = EARTH.top(cx, cz), N = 65, d = 0.25, Y = new Float64Array(N * N), K = new Int8Array(N * N);
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = cx + (i - 32) * d, z = cz + (j - 32) * d; let y = EARTH.surf(x, z, Y0 + 3); Y[j * N + i] = y; K[j * N + i] = EARTH.sk; }
let best = [0], hist = [0, 0, 0, 0];
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * N + i; if (K[a] !== 1) continue;
  for (const b of [i + 1 < N ? a + 1 : -1, j + 1 < N ? a + N : -1]) { if (b < 0 || K[b] !== 1) continue; const dd = Math.abs(Y[a] - Y[b]); hist[dd < 0.02 ? 0 : dd < 0.05 ? 1 : dd < 0.1 ? 2 : 3]++; if (dd > best[0]) best = [+dd.toFixed(3), +(cx + (i - 32) * d).toFixed(2), +(cz + (j - 32) * d).toFixed(2), b === a + 1 ? 'x' : 'z', +Y[a].toFixed(2), +Y[b].toFixed(2)]; } }
return JSON.stringify({ best, hist, y0: +Y0.toFixed(2) });
