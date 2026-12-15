// Round 91 workshop: the road network (e91net.js, as the built page's worker has it) run in Node on a square's road
// model exported by harness/e91model.js - no browser. What it reports: the network's size, its junctions, the surface's
// coverage along every road's middle (holes), where two pieces of it overlap at nearly one height, the bumps along the
// middles; and a JSON of the triangles and the junction outlines for tools/net91plot.py.
// usage: node tools/net91bench.js PAGE MODEL.json [OUT.json]
const fs = require('fs'), vm = require('vm');
const [PAGE, MODEL, OUT] = process.argv.slice(2);
const s = fs.readFileSync(PAGE, 'utf8'), a = s.indexOf('<script type="text/plain" id="sr86earthw">'), b = s.indexOf('</script>', a), W = s.slice(s.indexOf('>', a) + 1, b);
const ctx = { TextDecoder, TextEncoder, atob, btoa, Blob, fetch: () => Promise.reject(new Error('offline')), console, Math, Date, JSON, Map, Set, Array, Object, Float32Array, Float64Array, Int32Array, Uint8Array, Uint16Array, Uint32Array, Int8Array, Promise, setTimeout, postMessage: () => {}, self: {}, performance: { now: () => Date.now() } };
vm.createContext(ctx); vm.runInContext(W + '\n;this.__w = { n91Widths, n91Net, n91Finish, n91Arms, n91Surface, n91Y, n91, n91Hw, N91 };', ctx);
const w = ctx.__w, D = JSON.parse(fs.readFileSync(MODEL, 'utf8')), F = D.F, m = F.m;
// (the model as the worker has it)
const roads = D.roads.map(R => Object.assign({}, R, { x: Float32Array.from(R.x), z: Float32Array.from(R.z), s: Float32Array.from(R.s), kd: Uint8Array.from(R.kd), lv: Int8Array.from(R.lv), h: Float32Array.from(R.h), p90: R.urb ? { urb: true, sw: { s: Float32Array.from([R.s[0], R.s[R.s.length - 1]]), w: [Float32Array.from([2.2 * m, 2.2 * m]), Float32Array.from([2.2 * m, 2.2 * m])] }, zs: [], arms: [] } : { urb: false, sw: null, zs: [], arms: [] } }));
const cons = new Map(D.cons);
// (the buildings' walls in 8 m cells, as r90Bld makes them)
const CS = 8 * m, off = 90 * m, NC = Math.ceil((F.W + 2 * off) / CS), g = new Map(), S = Float32Array.from(D.bld || []);
for (let i = 0; i < S.length / 4; i++) { const ax = S[i * 4], az = S[i * 4 + 1], bx = S[i * 4 + 2], bz = S[i * 4 + 3]; const a0 = Math.floor((Math.min(ax, bx) + off) / CS), a1 = Math.floor((Math.max(ax, bx) + off) / CS), b0 = Math.floor((Math.min(az, bz) + off) / CS), b1 = Math.floor((Math.max(az, bz) + off) / CS); for (let p = Math.max(0, a0); p <= Math.min(NC - 1, a1); p++) for (let q = Math.max(0, b0); q <= Math.min(NC - 1, b1); q++) { const c = q * NC + p; let L = g.get(c); if (!L) g.set(c, L = []); L.push(i); } }
const M = { F, roads, cons, bld: S.length ? { g, S, CS, off, NC, nb: S.length / 16 } : null, town: S.length / 16 > 350, jun: [], rg: D.rg || {} };
const t0 = Date.now(); w.n91Widths(M); const t1 = Date.now(); w.n91Net(M); w.n91Finish(M); w.n91Arms(M); const t2 = Date.now(); w.n91Surface(M); const t3 = Date.now();
const net = M.net;
const narrowed = roads.filter(R => R.hwS).length;
// (along every road's middle every metre: covered? the surface there against the road's own height; its bumps)
let samples = 0, holes = 0, bumps = 0, big = 0, maxB = 0, overl = 0; const exH = [], exB = [], exO = [];
const T = net.ix.T.a, NT = net.ix.T.n / 9;
for (const R of roads) { if (R.np < 2) continue; let y1 = null, y2 = null; for (let k = 0; k + 1 < R.np; k++) { const L = R.s[k + 1] - R.s[k]; for (let d = 0; d < L; d += m) { const t = d / L, x = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t, h = R.h[k] + (R.h[k + 1] - R.h[k]) * t;
      if (x < 0 || z < 0 || x > F.W || z > F.W) { y1 = y2 = null; continue; } samples++;
      const y = w.n91Y(M, x, z, h + 1.5); if (y === null || y < h - 2) { holes++; if (exH.length < 8) exH.push([R.name || R.cls, Math.round(x), Math.round(z), R.kd[k]]); y1 = y2 = null; continue; }
      if (y1 !== null && y2 !== null) { const d2 = Math.abs(y - 2 * y1 + y2); if (d2 > 0.08) { bumps++; if (d2 > 0.2) big++; maxB = Math.max(maxB, d2); if (exB.length < 8) exB.push([R.name || R.cls, Math.round(x), Math.round(z), +d2.toFixed(2)]); } }
      y2 = y1; y1 = y;
      // (how many pieces cover it within 0.5 m of this height)
      const I = net.ix, cell = I.g.get(Math.floor((z + I.off) / I.CS) * I.NC + Math.floor((x + I.off) / I.CS)) || []; let c = 0; for (const o of cell) { const q = o * 9, ax = T[q], az = T[q + 2], bx = T[q + 3], bz = T[q + 5], cx = T[q + 6], cz = T[q + 8], dd = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(dd) < 1e-9) continue; const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / dd, w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / dd, w3 = 1 - w1 - w2; if (w1 < 0.01 || w2 < 0.01 || w3 < 0.01) continue; const hh = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (Math.abs(hh - y) < 0.5) c++; }
      if (c > 1) { overl++; if (exO.length < 8) exO.push([R.name || R.cls, Math.round(x), Math.round(z), c]); } } } }
// (the mesh's edges used once: the outline of the surface - a crack shows as such an edge inside it)
const ec = new Map(); const Tr = net.T; for (let q = 0; q < Tr.length; q += 6) for (const [u, v] of [[Tr[q], Tr[q + 1]], [Tr[q + 1], Tr[q + 2]], [Tr[q + 2], Tr[q]]]) { const k = u < v ? u + ',' + v : v + ',' + u; ec.set(k, (ec.get(k) || 0) + 1); }
let once = 0, thrice = 0; for (const c of ec.values()) { if (c === 1) once++; else if (c > 2) thrice++; }
const J = net.J, sizes = J.map(C => C.arms.length), hull = J.filter(C => C.out && C.out.hullUsed).length;
console.log(JSON.stringify({ ms: { widths: t1 - t0, net: t2 - t1, surface: t3 - t2 }, roads: roads.length, narrowed, edges: net.edges.length, inner: net.edges.filter(e => e.inner).length, junctions: J.length, arms: { 3: sizes.filter(k => k === 3).length, 4: sizes.filter(k => k === 4).length, more: sizes.filter(k => k > 4).length, two: sizes.filter(k => k === 2).length }, tris: Tr.length / 6, verts: net.V.length / 6, samples, holes, bumps, big, maxBump: +maxB.toFixed(2), overlaps: overl, edgesOnce: once, edgesShared3: thrice, ex: { holes: exH, bumps: exB, overlaps: exO } }));
if (OUT) { const V = net.V, tris = []; for (let q = 0; q < Tr.length; q += 6) tris.push([Tr[q], Tr[q + 1], Tr[q + 2], Tr[q + 3]]); fs.writeFileSync(OUT, JSON.stringify({ W: F.W, V: Array.from(V).map(v => +v.toFixed(2)), tris, roads: roads.map(R => ({ x: Array.from(R.x).map(v => +v.toFixed(1)), z: Array.from(R.z).map(v => +v.toFixed(1)), hw: R.hw })), J: J.map(C => ({ x: C.x, z: C.z, out: (C.out || []).map(p => [+p.x.toFixed(2), +p.z.toFixed(2)]), arms: C.arms.length })) })); }
