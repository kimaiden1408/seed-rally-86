// (round 90: the Earth's course on its own - a route planned along the roads (OSRM), laid out as the race's course, the car
T = G.T;
// carried along it at window._v m/s with the course's own checks (locate, courseCheck) as a run makes them: its progress,
// its finish; the gates and the line drawn; a picture at the start)
const c = G.car, A = window._a || [46.5627, 8.3604], B = window._b || [46.5612, 8.3341], V = window._v || 22;
const t0 = performance.now(); let R; try { R = await e90Route(A, B); } catch (e) { return 'route: ' + e.message; }
const tr = Math.round(performance.now() - t0);
EARTH.noRebase = true;
EARTH.setCourse(T, R.ll.map(([la, lo]) => { const [MX, MY] = e89Merc(la, lo); return EARTH.m2w(MX, MY); }), { kind: 'race', a: R.a, b: R.b, L: R.L });
const P = T.pts, out = { route: { km: +(R.L / 1000).toFixed(2), pts: R.ll.length, a: R.a, b: R.b, ms: tr }, course: { n: P.length, startIdx: T.startIdx, finishIdx: T.finishIdx, cps: T.route.cps, wGrid: P.slice(T.startIdx - 20, T.startIdx + 1).map(p => +p.w.toFixed(1)).filter((v, i) => i % 5 === 0) } };
// (the car on the start line, as a run would have it)
Object.assign(c, { x: P[T.startIdx].x, z: P[T.startIdx].z, psi: P[T.startIdx].h, u: 0, v: 0, r: 0, hint: T.startIdx }); settleCar(c, G.phys, T); G.void86 = false; G.prog = T.startIdx; G.odo = 0; G.odoAtProg = 0; G.cut = null; G.penalty = 0; G.finished = false;
const info0 = locate(T, c.x, c.z, c.hint); out.info0 = { i: info0.i, lat: +info0.lat.toFixed(2), w: +info0.w.toFixed(1) };
for (let k = 0; k < 60; k++) { EARTH.tick(1 / 30); if (k % 10 === 0) await new Promise(r => setTimeout(r, 40)); }
let i = T.startIdx, f = 0, maxLat = 0, cuts = 0, fin = null, steps = 0, offN = 0; const dt = 1 / 30;
for (let t = 0; t < 900 && !fin; t += dt) {
  let rem = V * dt; while (rem > 0 && i < P.length - 1) { const a = P[i], b = P[i + 1], d = Math.hypot(b.x - a.x, b.z - a.z) * (1 - f); if (d > rem) { f += rem / Math.hypot(b.x - a.x, b.z - a.z); rem = 0; } else { rem -= d; i++; f = 0; } }
  const a = P[i], b = P[Math.min(P.length - 1, i + 1)], x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f;
  Object.assign(c, { x, z, psi: a.h, u: V, v: 0, r: 0 }); settleCar(c, G.phys, T);
  c.info = locate(T, c.x, c.z, c.hint); c.hint = c.info.i; maxLat = Math.max(maxLat, Math.abs(c.info.lat));
  const pen0 = G.penalty; courseCheck(c, T, dt); if (G.penalty > pen0) cuts++;
  EARTH.surf(x, z, (c.yb || 0) + 0.6); if (EARTH.sk === 0) offN++;
  if (G.prog >= T.finishIdx) fin = { t: +t.toFixed(1), prog: G.prog };
  if ((steps++ % 3) === 0) EARTH.tick(dt * 3); if (steps % 30 === 0) await new Promise(r => setTimeout(r, 1));
  if (i >= P.length - 1) break; }
out.run = { fin, prog: G.prog, maxLat: +maxLat.toFixed(2), cuts, penalty: G.penalty, offRoadFrames: offN, gates: T.route.gates ? T.route.gates.children.length : 0, rib: !!(T.route.rib && T.route.rib.visible) };
// (back to the start for a picture: the camera behind the start gate)
Object.assign(c, { x: P[T.startIdx - 15].x, z: P[T.startIdx - 15].z, psi: P[T.startIdx - 15].h, u: 0, v: 0, r: 0, hint: T.startIdx - 15 }); settleCar(c, G.phys, T); G.prog = T.startIdx - 15; G.camYaw = c.psi; snapCamera();
for (let k = 0; k < 400; k++) { EARTH.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: c.x, cz: c.z }, 1 / 30, true); EARTH.tick(1 / 30); if (k > 40 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 40)); }
T.route.gateT = 0; T.route.ribT = 0; EARTH.tick(1 / 30); G.state = 'run';
const cv = document.getElementById('hudMap') || document.querySelector('canvas#map') ; out.mapDrawn = !!cv;
return out;
