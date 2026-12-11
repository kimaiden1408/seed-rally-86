// (the course driven from window._back m before one of its junctions with the network - a slip road the course's
// junction holds (window._nth of them) - and on along the slip road onto the network: the run voided where the car left
// the course; then the car put back on the course before its start line, driven over it: a rolling start)
const WS = W86.ways, F = W86F, P = T.pts, held = WS.filter(R => R.f.some(f => f & F.PCL) && R.f.some(f => f & F.DRV));
const R0 = held[(window._nth || 0) % held.length]; if (!R0) return 'no held way';
const k0 = R0.f.findIndex((f, k) => (f & F.DRV) && k > 0 && (R0.f[k - 1] & F.PCL)) >= 0 ? R0.f.findIndex((f, k) => (f & F.DRV) && k > 0 && (R0.f[k - 1] & F.PCL)) : R0.f.findIndex(f => f & F.DRV);
const e0 = rw84Pt(T, R0.x[0], R0.z[0]), e = rw84Pt(T, R0.x[k0], R0.z[k0]); if (!e || !e0) return 'no course point by it'; // (e0: where the slip road leaves the course's line)
const dir = (() => { const k2 = Math.min(R0.n - 1, k0 + 3), h = Math.atan2(R0.x[k2] - R0.x[k0], R0.z[k2] - R0.z[k0]); return Math.cos(h - P[e.i].h) > 0 ? 1 : -1; })(); // (a diverge: the slip road runs on the course's way; a merge's comes in against it - skipped)
if (dir < 0) return 'a merge: ' + R0.id;
const path = []; const back = Math.round((window._back || 300) / STEP); for (let i = Math.max(T.startIdx + 2, e0.i - back); i <= e0.i; i++) path.push([P[i].x, P[i].z, P[i].h]);
// (then the slip road from its course nose on, and on along the network as drive.js does)
const byN0 = new Map(); for (const R of WS) { let A = byN0.get(R.n0); if (!A) byN0.set(R.n0, A = []); A.push(R); }
let R = R0, k = 0, km = 0; const used = new Set(); // (along the slip road from where it leaves the course's line: over the course's lane to the nose, then on)
while (R && km < 1500 && !used.has(R)) { used.add(R); for (let j = k; j < R.n; j++) { const h = Math.atan2(R.x[Math.min(R.n - 1, j + 1)] - R.x[Math.max(0, j - 1)], R.z[Math.min(R.n - 1, j + 1)] - R.z[Math.max(0, j - 1)]); const p0 = path[path.length - 1]; km += Math.hypot(R.x[j] - p0[0], R.z[j] - p0[1]); path.push([R.x[j], R.z[j], h]); } k = 0; const nx = (byN0.get(R.n1) || []).filter(r => !used.has(r)); nx.sort((a, b) => b.m - a.m); R = nx[0]; }
// (to the nose a driver keeps to the junction's lane beside the course, as the map's line need not: each point of the
// path before the nose held within the course's road and that lane, 1.4 m in from its outer edge)
window._clamp = [0, 0]; { const iN = path.findIndex(q => Math.hypot(q[0] - R0.x[k0], q[1] - R0.z[k0]) < 1.0); window._clamp[0] = iN; for (let q = 0; q < (iN > 0 ? iN : 0); q++) { const g = rw84Pt(T, path[q][0], path[q][1]); if (!g) continue; const info = locate(T, path[q][0], path[q][1], g.i), X = P[info.i].x85, sd = info.lat >= 0 ? 1 : -1, e = X ? X[sd > 0 ? 0 : 1] || 0 : 0, lim = info.w / 2 + e - 1.4;
    if (Math.abs(info.lat) > lim) { window._clamp[1]++; const p2 = P[info.i], l = sd * lim; path[q][0] = p2.x + Math.cos(p2.h) * l + Math.sin(p2.h) * info.t * STEP * 0; path[q][1] = p2.z - Math.sin(p2.h) * l; } } }
const base = CARS.find(s => s.id === G.spec.id) || CARS[0], env = { surface: T.surface, air: 15, wet: 0, lay: T.lay ? T.lay.sum : null, safari: false }, S = setupSpec(base, setupRec(base, env), env);
const c = makeCar(S, T, Math.max(T.startIdx + 2, e0.i - back)); c.dmg = newDamage('real'); initTyres(c, T, S, 0); settleCar(c, S, T); G.car = c; G.state = 'run'; G.finished = false; G.void86 = false; G.roll86 = false; W86.offT = 0; W86.lastD = NaN;
const srcs = new Map(), w0 = W86.wall.bind(W86), b0 = barrierAt0; W86.wall = function (x, z, y, rad, cx, cz) { const r = w0(x, z, y, rad, cx, cz); if (r && r.pen > 0.001) { const k = 'world'; srcs.set(k, (srcs.get(k) || 0) + 1); if (!srcs.has('w@')) srcs.set('w@', [Math.round(x), Math.round(z)]); } return r; };
window.barrierAt0 = function (T2, info, x, z, y, rad, cx, cz) { const r = b0(T2, info, x, z, y, rad, cx, cz); if (r && r.pen > 0.001) { srcs.set('course', (srcs.get('course') || 0) + 1); if (!srcs.has('c@')) { const BQ = barrierQuads(T2), Q = []; for (let k1 = info.i - 2; k1 <= info.i + 1; k1++) for (let s = 0; s < 2; s++) { const q = BQ.Q[k1 * 2 + s]; if (!q) continue; const h = ptQuad(x, z, q.q, rad); if (h) Q.push([k1, s, q.kind, +h.pen.toFixed(2), Array.from(q.q).map(v => +v.toFixed(1))]); } const bx = (T2.boxAt && T2.boxAt[info.i]) ? T2.boxAt[info.i].map(b => [b.kind, b.soft, Array.from(b.q || []).map(v => +v.toFixed(1))]) : null; srcs.set('c@', [Math.round(x), Math.round(z), info.i, +info.lat.toFixed(2), r.kind, +r.pen.toFixed(3), Q, bx]); } } return r; };
const hits = [], was = dmgHit; dmgHit = function (cc, kind, x, yy, z, nx, ny, nz, dv) { if (cc === c) hits.push([kind, +(+dv).toFixed(1), Math.round(c.x), Math.round(c.z)]); return was.apply(this, arguments); };
const dt = 1 / 240; let t = 0, j = 0, steer = 0, voidAt = null, vmax = 60 / 3.6, emax = -9, emin = 9;
const curv = jj => { const p0 = path[Math.max(0, jj - 3)], p1 = path[Math.min(path.length - 1, jj + 3)]; return Math.abs(wrapAngle(p1[2] - p0[2])) / Math.max(4, Math.hypot(p1[0] - p0[0], p1[1] - p0[1])); };
try { for (; t < 300; t += dt) { for (let q = j; q < Math.min(path.length, j + 20); q++) if ((path[q][0] - c.x) ** 2 + (path[q][1] - c.z) ** 2 < (path[j][0] - c.x) ** 2 + (path[j][1] - c.z) ** 2) j = q;
    if (j >= path.length - 3) break; const sp = Math.hypot(c.u, c.v); let la = j; while (la < path.length - 1 && Math.hypot(path[la][0] - c.x, path[la][1] - c.z) < Math.max(8, sp * 0.55)) la++; const tg = path[la];
    const d = wrapAngle(Math.atan2(tg[0] - c.x, tg[1] - c.z) - c.psi); steer += (clamp(d * 2.2, -1, 1) - steer) * 0.5;
    let vt = vmax; for (let q = j; q < Math.min(path.length - 1, j + 40); q++) { const kk = curv(q), dist = Math.hypot(path[q][0] - c.x, path[q][1] - c.z); if (kk > 1e-4) vt = Math.min(vt, Math.sqrt(3.5 / kk + 7 * dist)); }
    stepCar(c, S, { steer, throttle: sp < vt ? clamp((vt - sp) * 0.6, 0, 1) : 0, brake: sp > vt + 1 ? clamp((sp - vt) * 0.3, 0, 1) : 0, handbrake: false, auto: true }, dt, T, {});
    if (window._trace && Math.abs(t / 0.5 - Math.round(t / 0.5)) < 1e-3 && t < (window._trace || 0)) (window._tr || (window._tr = [])).push([+t.toFixed(1), Math.round(c.x * 10) / 10, Math.round(c.z * 10) / 10, +(c.yb || 0).toFixed(2), +Math.hypot(c.u, c.v).toFixed(1), c.info ? +c.info.lat.toFixed(1) : null, c.info ? c.info.i : null, j, +steer.toFixed(2)]);
    W86.runCheck(c, T, dt); if (G.void86 && !voidAt) voidAt = [+t.toFixed(1), Math.round(c.x), Math.round(c.z), j, +(c.info.lat).toFixed(1)];
    const r = W86.surf(c.x, c.z, c.yb + 0.6); if (r && t > 1 && G.void86) { const e2 = c.yb - r.y; emax = Math.max(emax, e2); emin = Math.min(emin, e2); }
    if (c.dmg && c.dmg.dead) break; } } finally { dmgHit = was; }
const fin = [Math.round(c.x), Math.round(c.z), +(c.yb || 0).toFixed(1), +Math.hypot(c.u, c.v).toFixed(1)];
const res = { fin, way: R0.id, nose: [Math.round(R0.x[k0]), Math.round(R0.z[k0])], courseI: e.i, pts: path.length, done: j >= path.length - 3, j, t: +t.toFixed(1), voidAt, over: [+emin.toFixed(2), +emax.toFixed(2)], hits: hits.filter(h => h[0] !== 'scrape').slice(0, 6), nHits: hits.length };
// (the rolling start: back on the course 150 m before its start line, driven over it)
const s0 = T.startIdx, ib = Math.max(0, s0 - 75), LP = colLP(T); let i1 = ib; if (LP && s0 < 75) i1 = s0 - 75 + LP; const pb = P[Math.max(0, i1)];
Object.assign(c, { x: pb.x, z: pb.z, psi: pb.h, u: 15, v: 0, r: 0 }); c.hint = Math.max(0, i1); settleCar(c, S, T); G.void86 = true; W86.lastD = NaN; let rolled = null;
for (let t2 = 0; t2 < 30; t2 += dt) { const i = c.hint, q = P[Math.min(P.length - 1, i + 8)], d = wrapAngle(Math.atan2(q.x - c.x, q.z - c.z) - c.psi); stepCar(c, S, { steer: clamp(d * 2, -1, 1), throttle: Math.hypot(c.u, c.v) < 16 ? 0.5 : 0, brake: 0, handbrake: false, auto: true }, dt, T, {}); W86.runCheck(c, T, dt); if (!G.void86) { rolled = [+t2.toFixed(1), G.roll86, G.time, Math.round(c.x), Math.round(c.z), c.hint, s0]; break; } }
res.rolling = rolled; res.clamp = window._clamp; res.tr = window._tr || null; res.srcs = Object.fromEntries(srcs); W86.wall = w0; window.barrierAt0 = b0; return res;
