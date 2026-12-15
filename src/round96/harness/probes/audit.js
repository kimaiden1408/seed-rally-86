// (round 96: where the surface found under the model's height + 0.5 m is another road far below - the model's height a
// little under its deck between two points - the road's own deck within 2.5 m is taken: Shanghai's '11 m step' on the
// Yan'an elevated road and Nairobi's '5.2 m step' were the roads below, the decks whole over them)
// (round 95: the circle walked is round the car's place when the audit starts - the car rolls while the squares are
// waited for (2.7 m/s on Moscow's Tverskaya), and a long wait had moved the circle 100 m; a junction is made of road ends
// of one square only, walked against that square's surfaces - a square's copy of a junction on its neighbour's ground,
// its roads' heights the copy's own, was walked over the neighbour's surfaces: Los Caracoles' J10, 215 'holes'; a hole is
// no road surface within 2.5 m of the road's height there, or land over it - a junction's eased arm over its model's
// straight line between points was counted a hole)
// (round 93: a bump counted only where one of its three samples is in the road's own square - a square's copy of a road
// in its neighbour's buffer, walked over the neighbour's surfaces, is not driven; 'off' counted at the middle samples only - a wide road's cross-slope at its edges is not a fault)
// (round 91: the Earth round the start audited as a driver meets it. Every road within window._R m (400) walked every
// metre along its middle and 1 m inside each edge: the surface the physics finds there against the road's own height -
// holes (no road where a bridge's or tunnel's should be; the land far from the road's height), bumps (the second
// difference of the surface over 1 m), the land over the road, walls inside the carriageway (buildings, props,
// parapets). Each junction crossed from every arm to every other the same way. What the scene costs to draw.)
const R0 = window._R || 400, c = { x: G.car.x, z: G.car.z }, sleep = ms => new Promise(r => setTimeout(r, ms)), t0 = performance.now();
// (the game's own drawing stopped while the audit runs - software rendering here - and one frame drawn at the end)
const R0R = window.__r0 || (window.__r0 = renderer.render.bind(renderer)); renderer.render = () => {};
// (everything round the car built: no piece asked for or waiting for a while)
let quiet = 0, k = 0; for (; k < 9000 && performance.now() - t0 < (window._wait || 150000); k++) { EARTH.tick(1 / 30); if (EARTH.jobs.size === 0 && EARTH.done.length === 0) quiet++; else quiet = 0; if (quiet > 90) break; await sleep(10); }
const waited = Math.round(performance.now() - t0);
const W = (t, R, i) => [t.px + R.x[i] / t.isc, t.pz + R.z[i] / t.isc];
const roads = []; for (const t of EARTH.tiles.values()) if (t.st === 2 && t.roads) for (const R of t.roads) { const n = R.x.length; let near = false; for (let i = 0; i < n; i += 3) { const [x, z] = W(t, R, i); if (Math.hypot(x - c.x, z - c.z) < R0) { near = true; break; } } if (near) roads.push({ t, R }); }
const S = { roads: roads.length, km: 0, samples: 0, holes: 0, bumps: 0, bigBumps: 0, landOver: 0, offModel: 0, walls: 0, maxBump: 0, ex: { hole: [], bump: [], wall: [], land: [], off: [] } };
const TC = {}, ALL = []; const ex = (k, v) => { const t = k + ':' + v[0]; TC[t] = (TC[t] || 0) + 1; if (S.ex[k].length < 6) S.ex[k].push(v); if (window._dump && ALL.length < 20000) ALL.push([k].concat(v)); };
const kinds = ['grade', 'bridge', 'tunnel', 'k3'];
// (one line walked: points (x, z, y model, kind), its surface's second difference, its walls)
function walk(P, tag, junc) {
  let y1 = null, y2 = null, j = 0, sk1 = -1, sk2 = -1, own1 = 1, own2 = 1;
  for (const p of P) {
    const [x, z, ym, kd, side] = p, tq = EARTH.tileAt(x, z); if (!tq || tq.st !== 2) { y1 = y2 = null; continue; } // (round 94: past the squares built - not yet driven there)
    let ys = EARTH.surf(x, z, ym + 0.5), sk = EARTH.sk; S.samples++;
    if (sk === 0 || Math.abs(ys - ym) > 2.5) { const y2 = EARTH.surf(x, z, ym + 2.5), sk2 = EARTH.sk; if (sk2 > 0 && Math.abs(y2 - ym) <= 2.5) { ys = y2; sk = sk2; } } /* (round 95: a road surface within 2.5 m of the model's, no land over it, is the road - off the model, not a hole; round 96: so too where the road found was another far under it) */ const own = !P.t || EARTH.tileAt(x, z) === P.t ? 1 : 0; S.foreign = (S.foreign || 0) + (1 - own);
    if (own && sk === 0) { const g = ys; if (kd !== 0 || Math.abs(g - ym) > 0.6) { S.holes++; ex('hole', [tag, kinds[kd], Math.round(x), Math.round(z), +ym.toFixed(1), +g.toFixed(1), own]); } }
    else if (own && sk > 0 && p[4] === 'mid' && Math.abs(ys - ym) > 0.35) { S.offModel++; ex('off', [tag, kinds[kd], Math.round(x), Math.round(z), +ym.toFixed(2), +ys.toFixed(2), own]); }
    if (own && kd === 0 && sk > 0) { const g = EARTH.ground(x, z); if (g > ys + 0.12 && EARTH.gz >= 17) { S.landOver++; ex('land', [tag, Math.round(x), Math.round(z), +(g - ys).toFixed(2), own]); } }
    if (y1 !== null && y2 !== null && (own || own1 || own2)) { const d2 = Math.abs(ys - 2 * y1 + y2); if (d2 > 0.08) { S.bumps++; if (d2 > 0.2) S.bigBumps++; if (d2 > S.maxBump) S.maxBump = d2; ex('bump', [tag, kinds[kd], Math.round(x), Math.round(z), +d2.toFixed(2), sk, own, sk1, sk2]); } }
    y2 = y1; y1 = ys; sk2 = sk1; sk1 = sk; own2 = own1; own1 = own;
    const w = EARTH.wall(x, z, ys + 0.45, 0.25, p[5] != null ? p[5] : x, p[6] != null ? p[6] : z); if (w && w.pen > 0.02) { S.walls++; ex('wall', [tag, Math.round(x), Math.round(z), +w.pen.toFixed(2), junc ? 'junction' : side, own]); }
    j++;
  }
}
// (a road's points every metre at an offset across it: + to the left of its direction)
function line(t, R, off, from, to) { // (off: across, in metres from the middle; where narrowed, kept within the road's own half width less a metre)
  const P = [], n = R.x.length; let carry = 0;
  for (let i = 0; i + 1 < n; i++) {
    const [ax, az] = W(t, R, i), [bx, bz] = W(t, R, i + 1), L = Math.hypot(bx - ax, bz - az); if (L < 1e-3) continue; const ux = (bx - ax) / L, uz = (bz - az) / L;
    for (let s = carry; s < L; s += 1) { const f = s / L, hwq = R.hwp ? (R.hwp[i] + (R.hwp[i + 1] - R.hwp[i]) * f) / t.isc : 1e9, o2 = off === 0 ? 0 : Math.sign(off) * Math.min(Math.abs(off), Math.max(0, hwq - 1.0)), x = ax + (bx - ax) * f - uz * o2, z = az + (bz - az) * f + ux * o2, y = R.h[i] + (R.h[i + 1] - R.h[i]) * f, kd = R.kd ? R.kd[i] : 0;
      P.push([x, z, y, kd & 3, off === 0 ? 'mid' : 'edge', ax + (bx - ax) * f, az + (bz - az) * f]); }
    carry = (carry - L) % 1; if (carry < 0) carry += 1;
  }
  P.t = t; return P;
}
for (const { t, R } of roads) {
  let L = 0; for (let i = 0; i + 1 < R.x.length; i++) { const [ax, az] = W(t, R, i), [bx, bz] = W(t, R, i + 1); L += Math.hypot(bx - ax, bz - az); } S.km += L / 1000;
  const tag = (R.name || 'r' + R.i).slice(0, 18) + '/' + R.rank;
  walk(line(t, R, 0), tag); if (R.hw > 2.2) { walk(line(t, R, R.hw - 1.0), tag); walk(line(t, R, -(R.hw - 1.0)), tag); }
}
// (the junctions: road ends within 1 m of each other; each arm's last 20 m into it, then another arm's first 20 m out)
const ends = []; for (const q of roads) { const n = q.R.x.length; for (const [i, d] of [[0, 1], [n - 1, -1]]) { const [x, z] = W(q.t, q.R, i); ends.push({ q, i, d, x, z }); } }
const J = []; const used = new Set();
for (let a = 0; a < ends.length; a++) { if (used.has(a)) continue; const G2 = [a]; for (let b = a + 1; b < ends.length; b++) if (!used.has(b) && ends[b].q.t === ends[a].q.t && Math.hypot(ends[a].x - ends[b].x, ends[a].z - ends[b].z) < 1.0) G2.push(b); if (G2.length >= 2) { for (const g of G2) used.add(g); J.push(G2.map(g => ends[g])); } }
function arm(e, inbound) { // (20 m of an arm, to or from its end)
  const { q, i, d } = e, t = q.t, R = q.R, P = []; let s = 0, k = i; const pts = []; while (k >= 0 && k < R.x.length && s < 22) { const [x, z] = W(t, R, k); pts.push([x, z, R.h[k], R.kd ? (R.kd[Math.min(k, R.x.length - 2)] & 3) : 0]); if (pts.length > 1) s += Math.hypot(x - pts[pts.length - 2][0], z - pts[pts.length - 2][1]); k += d; }
  return inbound ? pts.reverse() : pts;
}
const JS = { junctions: J.length, ends3: J.filter(g => g.length >= 3).length, pairs: 0, bad: 0, holes: 0, bumps: 0, walls: 0, ex: [] };
const before = { holes: S.holes, bumps: S.bumps, walls: S.walls };
for (const g of J) { let np = 0; for (const A of g) for (const B of g) { if (A === B || np >= 6) continue; np++; JS.pairs++;
    const pa = arm(A, true), pb = arm(B, false), pts = pa.concat(pb.slice(1)), P = [];
    for (let m = 0; m + 1 < pts.length; m++) { const [ax, az, ay, ak] = pts[m], [bx, bz, by, bk] = pts[m + 1], L = Math.hypot(bx - ax, bz - az); for (let s = 0; s < L; s += 0.5) { const f = s / L; P.push([ax + (bx - ax) * f, az + (bz - az) * f, ay + (by - ay) * f, Math.max(ak, bk), 'mid']); } }
    P.t = A.q.t; const h0 = S.holes, b0 = S.bumps, w0 = S.walls; walk(P, 'J' + g.length, true); const bad = S.holes > h0 || S.bumps > b0 || S.walls > w0; if (bad) { JS.bad++; if (JS.ex.length < 8) JS.ex.push([Math.round(pts[pts.length >> 1][0]), Math.round(pts[pts.length >> 1][1]), S.holes - h0, S.bumps - b0, S.walls - w0]); } } }
JS.holes = S.holes - before.holes; JS.bumps = S.bumps - before.bumps; JS.walls = S.walls - before.walls;
// (what the scene costs: one frame drawn from the chase camera)
let draw = null; try { renderer.info.autoReset = true; R0R(scene, camera); draw = { tri: renderer.info.render.triangles, calls: renderer.info.render.calls, geo: renderer.info.memory.geometries, tex: renderer.info.memory.textures }; } catch (e) { draw = String(e); }
let wms = 0, nt = 0; for (const t of EARTH.tiles.values()) if (t.st === 2) { wms += t.ms || 0; nt++; }
S.km = +S.km.toFixed(2); S.maxBump = +S.maxBump.toFixed(2);
S.top = Object.entries(TC).sort((a, b) => b[1] - a[1]).slice(0, 14); if (window._dump) S.all = ALL;
return { waited, ticks: k, tiles: nt, workerMsPerSquare: nt ? Math.round(wms / nt) : 0, roads: S, junctions: JS, draw };
