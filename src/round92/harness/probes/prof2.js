// (round 91: the physics' surface along the road nearest window._p ([x, z]) - every half metre for 30 m each way along
// its middle: the road's own height, the surface found, its kind, the land)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
const sleep = ms => new Promise(r => setTimeout(r, ms)); let quiet = 0; for (let k = 0; k < 6000; k++) { EARTH.tick(1 / 30); if (!EARTH.jobs.size && !EARTH.done.length) { if (++quiet > 60) break; } else quiet = 0; await sleep(10); }
const [X, Z] = window._p; let best = null; const W = (t, R, i) => [t.px + R.x[i] / t.isc, t.pz + R.z[i] / t.isc];
for (const t of EARTH.tiles.values()) if (t.st === 2 && t.roads) for (const R of t.roads) for (let i = 0; i + 1 < R.x.length; i++) { const [ax, az] = W(t, R, i), [bx, bz] = W(t, R, i + 1), ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9, u = Math.max(0, Math.min(1, ((X - ax) * ex + (Z - az) * ez) / L2)), d = Math.hypot(ax + ex * u - X, az + ez * u - Z); if (!best || d < best.d) best = { d, t, R, i, u }; }
const { t, R } = best; const P = []; for (let i = 0; i < R.x.length; i++) P.push(W(t, R, i));
const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
const s0 = S[best.i] + best.u * (S[best.i + 1] - S[best.i]), out = [];
for (let s = s0 - 30; s <= s0 + 30; s += 0.5) { if (s < 0 || s > S[S.length - 1]) continue; let i = 0; while (i + 2 < P.length && S[i + 1] < s) i++; const u = (s - S[i]) / ((S[i + 1] - S[i]) || 1), x = P[i][0] + (P[i + 1][0] - P[i][0]) * u, z = P[i][1] + (P[i + 1][1] - P[i][1]) * u, h = R.h[i] + (R.h[i + 1] - R.h[i]) * u;
  const y = EARTH.surf(x, z, h + 0.5), sk = EARTH.sk, g = EARTH.ground(x, z); out.push(x.toFixed(1) + ',' + z.toFixed(1) + '@' + s.toFixed(1) + ':' + h.toFixed(2) + '/' + y.toFixed(2) + 's' + sk + 'g' + g.toFixed(2)); }
return { name: R.name, hw: R.hw / t.isc, n: R.x.length, prof: out.join(' ') };
