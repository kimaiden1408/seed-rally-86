// (round 94: along the road nearest window._p, every metre for window._len m each way: the road's own height, the surface
// found and its kind, the land drawn, and the land's model under it - the ground the square made (raw) and the surface
// model as fetched (dsm) - from the square's grid at full resolution)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
const sleep = ms => new Promise(r => setTimeout(r, ms)); let quiet = 0; for (let k = 0; k < 6000; k++) { EARTH.tick(1 / 30); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 60) break; } else quiet = 0; await sleep(10); }
const [X, Z] = window._p, LEN = window._len || 60; let best = null; const W = (t, R, i) => [t.px + R.x[i] / t.isc, t.pz + R.z[i] / t.isc];
for (const t of EARTH.tiles.values()) if (t.st === 2 && t.roads) for (const R of t.roads) for (let i = 0; i + 1 < R.x.length; i++) { const [ax, az] = W(t, R, i), [bx, bz] = W(t, R, i + 1), ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9, u = Math.max(0, Math.min(1, ((X - ax) * ex + (Z - az) * ez) / L2)), d = Math.hypot(ax + ex * u - X, az + ez * u - Z); if (!best || d < best.d) best = { d, t, R, i, u }; }
const { t, R } = best; const P = []; for (let i = 0; i < R.x.length; i++) P.push(W(t, R, i));
const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
// (the square's land grid)
const S14 = e89Tsz(14), [MX, MY] = EARTH.w2m(X, Z), tx = Math.floor((MX + E89.HALF) / S14), ty = Math.floor((E89.HALF - MY) / S14), n = 512;
const G = await new Promise(res => EARTH.send({ k: 'rawGrid', x: tx, y: ty, n }, res));
const X0 = -E89.HALF + tx * S14, Y0 = E89.HALF - ty * S14;
const lg = (A, x, z) => { const [mx, my] = EARTH.w2m(x, z), fi = (mx - X0) / S14 * n - 0.5, fj = (Y0 - my) / S14 * n - 0.5, i = Math.max(0, Math.min(n - 2, Math.floor(fi))), j = Math.max(0, Math.min(n - 2, Math.floor(fj))), u = fi - i, v = fj - j; return (A[j * n + i] * (1 - u) + A[j * n + i + 1] * u) * (1 - v) + (A[(j + 1) * n + i] * (1 - u) + A[(j + 1) * n + i + 1] * u) * v; };
const s0 = S[best.i] + best.u * (S[best.i + 1] - S[best.i]), out = [];
for (let s = s0 - LEN; s <= s0 + LEN; s += (window._ds || 2)) { if (s < 0 || s > S[S.length - 1]) continue; let i = 0; while (i + 2 < P.length && S[i + 1] < s) i++; const u = (s - S[i]) / ((S[i + 1] - S[i]) || 1), x = P[i][0] + (P[i + 1][0] - P[i][0]) * u, z = P[i][1] + (P[i + 1][1] - P[i][1]) * u, h = R.h[i] + (R.h[i + 1] - R.h[i]) * u;
  const y = EARTH.surf(x, z, h + 0.5), sk = EARTH.sk, y6 = EARTH.surf(x, z, h + 6), sk6 = EARTH.sk, g = EARTH.ground(x, z);
  out.push([+s.toFixed(0), +x.toFixed(0), +z.toFixed(0), +h.toFixed(2), +y.toFixed(2), sk, +y6.toFixed(2), sk6, +g.toFixed(2), +lg(G.raw, x, z).toFixed(2), +lg(G.dsm, x, z).toFixed(2), R.kd ? R.kd[i] & 3 : 0]); }
return JSON.stringify({ name: R.name, cls: R.cls, hw: R.hw / t.isc, n: R.x.length, len: +S[S.length - 1].toFixed(0), s0: +s0.toFixed(0), dtm: G.dtm, rows: out });
