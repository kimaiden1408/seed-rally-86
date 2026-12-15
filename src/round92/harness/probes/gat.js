const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
EARTH.noRebase = true;
const P = window._pts;
const t0 = performance.now(); while (performance.now() - t0 < 25000) { EARTH.pump({ x: P[0][0], y: EARTH.top(P[0][0], P[0][1]) + 30, z: P[0][1], cx: P[0][0], cz: P[0][1] }, 1 / 30, true); EARTH.tick(1 / 30); await new Promise(r => setTimeout(r, 30)); }
const out = [];
for (const [x, z] of P) { const [MX, MY] = EARTH.w2m(x, z), S = e89Tsz(14), tx = Math.floor((MX + E89.HALF) / S), ty = Math.floor((E89.HALF - MY) / S);
  const g = EARTH.ground(x, z), gz = EARTH.gz, s = EARTH.surf(x, z, g + 50), sk = EARTH.sk;
  const lat = Math.atan(Math.sinh(MY / 6378137)) * 180 / Math.PI, kB = Math.cos(lat * Math.PI / 180);
  const F = { MX0: -E89.HALF + tx * S, MY0: E89.HALF - ty * S }, lx = (MX - F.MX0) * kB, lz = (F.MY0 - MY) * kB;
  const r = await new Promise(res => EARTH.send({ k: "gradeAt", x: tx, y: ty, kB, pts: [[lx, lz]] }, m => res(m)));
  out.push({ x, z, tx, ty, ground: +g.toFixed(2), gz, surf: +s.toFixed(2), sk, w: r && { dsm: r.dsm, dtm: r.dtm, town: r.town, net: r.net, eg: r.eg, o: r.out && r.out[0] } }); }
return JSON.stringify(out);
