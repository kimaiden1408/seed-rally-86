// (the edge of a packed place, in the artifact: the squares past the pack failed and the curtain drawn; the land's
// heights past it; then the car on the road nearest the edge, 120 m from it, driven at it with its own physics - how far
// past the edge it got, where it ended, what it hit; a camera left looking at the curtain)
const c = G.car, S = G.phys;
const settle = async n => { for (let k = 0; k < n; k++) { EARTH.tick(1 / 30); if (k % 10 === 0) await new Promise(r => setTimeout(r, 30)); } };
await settle(240); const hops = [];
// (no edge in reach of the start: the car put on a road in the packed square farthest out, again, till one is)
for (let h = 0; h < 4 && !EARTH.edgeN; h++) { let far = null; for (const t of EARTH.tiles.values()) { if (t.st !== 2) continue; const d = Math.hypot(t.px + t.W / t.isc / 2 - EARTH.spot.x, t.pz + t.W / t.isc / 2 - EARTH.spot.z); if (!far || d > far.d) far = { t, d }; }
  if (!far) break; const sp = EARTH.spotNear(far.t.px + far.t.W / far.t.isc / 2, far.t.pz + far.t.W / far.t.isc / 2); if (!sp) break; Object.assign(c, { x: sp.x, z: sp.z, psi: sp.h, u: 0, v: 0, r: 0 }); settleCar(c, G.phys, G.T); hops.push([far.t.key, Math.round(far.d)]); await settle(300); }
const TL = [...EARTH.tiles.values()], st = {}; for (const t of TL) st[t.st] = (st[t.st] || 0) + 1;
const curt = TL.filter(t => t.st === 3 && t.g && t.g.children.length).map(t => t.key + ':' + t.edgeSides);
// (the road point nearest the edge's side, heading at it: 120 m in)
const Wp = (t, R, k) => [t.px + R.x[k] / t.isc, t.pz + R.z[k] / t.isc]; let best = null;
for (const t of TL) { if (t.st !== 2 || !t.roads) continue; for (const R of t.roads) { if (R.hw < 2) continue; for (let k = 0; k + 1 < R.x.length; k++) { if (R.kd[k]) continue; const [ax, az] = Wp(t, R, k), [bx, bz] = Wp(t, R, k + 1), E = EARTH.edgeWall(ax, az, 400); if (!E || E.d < 100 || E.d > 140) continue; const h = Math.atan2(bx - ax, bz - az), fx = Math.sin(h), fz = Math.cos(h), cs = -(fx * E.n[0] + fz * E.n[2]); for (const [sg, cc] of [[1, cs], [-1, -cs]]) if (cc > 0.75 && (!best || cc > best.cc)) best = { x: ax, z: az, h: sg > 0 ? h : h + Math.PI, cc, d: E.d, n: E.n }; } } }
if (!best) return { st, edgeN: EARTH.edgeN, curt, hops, msg: 'no road heading at the edge' };
// (the land across the edge there: heights inside it and past it)
const hs = []; for (const s of [-20, 20, 100, 300, 600]) { const px = best.x - best.n[0] * (best.d + s), pz = best.z - best.n[2] * (best.d + s); hs.push([s, +EARTH.ground(px, pz).toFixed(1), EARTH.gz]); }
// (A: the car 6 m inside the edge, facing it, at 20 m/s, throttle on: how far past it it gets)
const nx = best.n[0], nz = best.n[2], ex = best.x - nx * best.d, ez = best.z - nz * best.d, hd = Math.atan2(-nx, -nz);
Object.assign(c, { x: ex + nx * 6, z: ez + nz * 6, psi: hd, u: 20, v: 0, r: 0 }); settleCar(c, G.phys, G.T); c.u = 20; G.camYaw = c.psi;
const hits = [], was = dmgHit; let t = 0; dmgHit = function (cc, kind, x, yy, z, a, b, d, dv) { if (cc === c && hits.length < 12) hits.push([kind, +(+dv).toFixed(1), +t.toFixed(2)]); return was.apply(this, arguments); };
let minD = 1e9, ns = 0; const dt = 1 / 240, sd = () => (c.x - ex) * nx + (c.z - ez) * nz;
try { for (; t < 3; t += dt) { stepCar(c, S, { steer: 0, throttle: 0.5, brake: 0, handbrake: false, auto: true }, dt, G.T, {}); minD = Math.min(minD, sd()); if ((ns & 7) === 0) EARTH.tick(1 / 30); ns++; } } finally { dmgHit = was; }
const A = { minD: +minD.toFixed(2), endD: +sd().toFixed(2), kphEnd: +(Math.hypot(c.u, c.v) * 3.6).toFixed(0), hits };
// (B: the car put 50 m past it: back on a road inside)
const rc = resetCar; let resets = 0; resetCar = function () { resets++; return rc.apply(this, arguments); };
Object.assign(c, { x: ex - nx * 50, z: ez - nz * 50, psi: hd, u: 0, v: 0, r: 0 }); settleCar(c, G.phys, G.T); EARTH.edgeT = 0;
try { for (let k = 0; k < 40; k++) EARTH.tick(1 / 30); } finally { resetCar = rc; }
const B = { resets, endD: +sd().toFixed(1), flash: document.getElementById('msg').textContent };
// (a look at the curtain: from 160 m inside, 35 m up)
const qx = ex + nx * 160 + nz * 30, qz = ez + nz * 160 - nx * 30, gy = EARTH.ground(qx, qz), gy2 = EARTH.ground(ex, ez); window.__co = { p: [qx, gy + 35, qz], l: [ex, gy2 + 8, ez] };
Object.assign(c, { x: qx, z: qz }); settleCar(c, G.phys, G.T);
for (let k = 0; k < 3000; k++) { EARTH.pump({ x: qx, y: gy + 35, z: qz, cx: qx, cz: qz }, 1 / 30, true); EARTH.tick(1 / 30); if (k > 60 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 40)); }
EARTH.edgeT = 0; EARTH.tick(1 / 30); if (EARTH.curtainMat) EARTH.curtainMat.visible = !window._noCurtain;
return { st, edgeN: EARTH.edgeN, curt: [...EARTH.tiles.values()].filter(t => t.st === 3 && t.g && t.g.children.length).map(t => t.key + ':' + t.edgeSides), hops, road: [Math.round(best.x), Math.round(best.z), +best.d.toFixed(0)], hs, A, B };
