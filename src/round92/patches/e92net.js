// ==== ROUND 92: THE EARTH WITHOUT FAULTS (the worker's part) ====
// ---- the roads' heights at grade, each from the land near it only. Round 91 bounded each road point by its class's
// steepest grade from every other point of the square's network: in São Paulo a street on the old town's hill was held
// 27 m under the hill by the valley's motorway half a kilometre off, and two squares, each with its own network, gave
// the same road heights 2-8 m apart where they meet. Now a point is bounded only by the points within 60 m of it along
// the network, by grades a road can really have (a motorway 7 %, a trunk 9, primary 12, secondary 15, tertiary 18, a
// slip road 10, a street 25; a path or steps none): a short spike cut down, the land's own shape kept ----
function n92Envelope(M, nodes, val) {
  const N = nodes.length, m = M.F.m, reach = 60 * m, U = new Float64Array(N), Lo = new Float64Array(N);
  // (adjacency as flat arrays: each neighbour, the way to it, its cost - the way times the grade)
  const off = new Int32Array(N + 1); for (let v = 0; v < N; v++) off[v + 1] = off[v] + nodes[v].adj.length;
  const to = new Int32Array(off[N]), dl = new Float64Array(off[N]), cs = new Float64Array(off[N]);
  for (let v = 0; v < N; v++) { let o = off[v]; for (const [w, d, c] of nodes[v].adj) { to[o] = w; dl[o] = d; cs[o] = c; o++; } }
  // (a point needs the search only where a grade is broken within reach of it: the rest keep their own heights)
  const bad = new Uint8Array(N); for (let v = 0; v < N; v++) for (let o = off[v]; o < off[v + 1]; o++) if (Math.abs(val[to[o]] - val[v]) > cs[o] + 1e-6) { bad[v] = 1; break; }
  const near = new Uint8Array(N), Q = []; for (let v = 0; v < N; v++) if (bad[v]) { near[v] = 1; Q.push([v, 0]); }
  for (let i = 0; i < Q.length; i++) { const [v, d] = Q[i]; for (let o = off[v]; o < off[v + 1]; o++) { const w = to[o], nd = d + dl[o]; if (nd <= reach && !near[w]) { near[w] = 1; Q.push([w, nd]); } } }
  const dist = new Float64Array(N).fill(Infinity), cost = new Float64Array(N), stamp = new Int32Array(N).fill(-1), H = [];
  for (let v = 0; v < N; v++) { if (!near[v]) { U[v] = Lo[v] = val[v]; continue; }
    let u = val[v], lo = val[v]; H.length = 0; dist[v] = 0; cost[v] = 0; stamp[v] = v; heapPush(H, 0, v, 0);
    while (H.length) { const [d, w, c] = heapPop(H); if (d > dist[w]) continue; u = Math.min(u, val[w] + c); lo = Math.max(lo, val[w] - c);
      for (let o = off[w]; o < off[w + 1]; o++) { const x = to[o], nd = d + dl[o]; if (nd > reach) continue; if (stamp[x] !== v) { stamp[x] = v; dist[x] = Infinity; } if (nd < dist[x]) { dist[x] = nd; cost[x] = c + cs[o]; heapPush(H, nd, x, c + cs[o]); } } }
    U[v] = u; Lo[v] = lo; }
  return [U, Lo];
}
const N92PATH = new Set(['footway', 'pedestrian', 'path', 'steps', 'cycleway', 'bridleway', 'track']);

// ---- where a road leaves its square: the height there worked out from the land within 12 m of it only - the same
// from the squares on both sides - and each square's own heights eased to it over the 60 m before it (120 m on a bridge
// or in a tunnel), so the road runs on from one square into the next without a step. A bridge's there: its clearance
// over what is under it (5.8 m over a road at grade, 1.6 m over land, 6.3 m more each level up), or the ramp from its
// end where that end is within 12 m; a tunnel's 7.5 m under the land, or its ramp ----
function n92Under(M, x, z) { const A = nearRoads(M, x, z); if (!A) return false; const m = M.F.m;
  for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1);
    if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + 3 * m) return true; } return false; }
function n92GradeAt(M, R, s) { const m = M.F.m, v = []; for (let j = -12; j <= 12; j++) { const q = n91At(R, clamp(s + j * m, R.s[0], R.s[R.np - 1])); v.push(M.Raw(q.x, q.z)); }
  const med = v.map((_, i) => { const w = v.slice(Math.max(0, i - 3), i + 4).sort((a, b) => a - b); return w[w.length >> 1]; });
  let S = 0, WS = 0; for (let i = 0; i < med.length; i++) { const d = i - 12, w = Math.exp(-d * d / 32); S += w * med[i]; WS += w; } return S / WS; }
function n92StructAt(M, R, s, kd) { const m = M.F.m; let need = kd === 2 ? Infinity : -Infinity;
  for (let j = -12; j <= 12; j += 2) { const ss = clamp(s + j * m, R.s[0], R.s[R.np - 1]), q = n91At(R, ss), g = M.Sat(q.x, q.z), r = M.Raw(q.x, q.z), k = Math.min(q.k, R.np - 2);
    if (kd === 2) need = Math.min(need, Math.min(g, r) - 7.5); else need = Math.max(need, Math.max(g, r) + (n92Under(M, q.x, q.z) ? 5.8 : 1.6) + 6.3 * (Math.max(1, R.lv[k] || 1) - 1)); }
  // (an end of it within 12 m: the ramp from there)
  for (let k = 0; k + 1 < R.np; k++) { const kd0 = k > 0 ? R.kd[k - 1] : null, kd1 = R.kd[k]; if (kd0 === null || (kd0 === 0) === (kd1 === 0)) continue; const d = Math.abs(R.s[k] - s) / m; if (d > 12) continue;
    const h0 = n92GradeAt(M, R, R.s[k]); const ramp = h0 + (kd === 2 ? -1 : 1) * 0.06 * d; need = kd === 2 ? Math.max(need, ramp) : Math.min(need, ramp); }
  return need; }
function n92Pins(M) { const m = M.F.m, W = M.F.W;
  for (const R of M.roads) { const n = R.np; if (n < 2) continue; const X = [];
    for (let k = 0; k + 1 < n; k++) { const ax = R.x[k], az = R.z[k], bx = R.x[k + 1], bz = R.z[k + 1];
      for (const [c, isX] of [[0, true], [W, true], [0, false], [W, false]]) { const a = isX ? ax : az, b = isX ? bx : bz; if (a === b || (a - c) * (b - c) > 0 || b === c) continue;
        const t = (c - a) / (b - a), o = isX ? az + (bz - az) * t : ax + (bx - ax) * t; if (t < 0 || t > 1 || o < -0.5 || o > W + 0.5) continue;
        X.push({ s: R.s[k] + (R.s[k + 1] - R.s[k]) * t, kd: R.kd[k] }); } }
    if (!X.length) continue;
    for (const c of X) c.pin = c.kd ? n92StructAt(M, R, c.s, c.kd) : n92GradeAt(M, R, c.s);
    const hAt = s => { const q = n91At(R, s), k = Math.min(q.k, n - 2), t = (s - R.s[k]) / ((R.s[k + 1] - R.s[k]) || 1); return R.h[k] + (R.h[k + 1] - R.h[k]) * clamp(t, 0, 1); };
    for (let it = 0; it < 3; it++) for (const c of X) { if (!isFinite(c.pin)) continue; const D = c.pin - hAt(c.s), Le = (c.kd ? 120 : 60) * m; if (Math.abs(D) < 0.002) continue;
      for (let k = 0; k < n; k++) { const d = Math.abs(R.s[k] - c.s); if (d >= Le) continue; const t = d / Le; R.h[k] += D * (1 - t * t * (3 - 2 * t)); } } }
}

// ---- a connector's ends at different levels - a tunnel or a bridge sharing a point with the road it passes under or
// over, a ramp's end joined in the data to the street far below it - are not one place: they part, each level its own
// node (a step of more than 1.5 m between levels), so no junction is made of them and no tunnel is buried in one ----
function n92Levels(nodes) {
  for (const [cid, N] of [...nodes]) { if (N.ends.length < 2) continue;
    const E = N.ends.map(o => ({ o, h: n91At(o.e.R, o.end ? o.e.sb : o.e.sa).h })).sort((a, b) => a.h - b.h), G = [[E[0]]];
    for (let i = 1; i < E.length; i++) { if (E[i].h - E[i - 1].h > 1.5) G.push([]); G[G.length - 1].push(E[i]); }
    if (G.length < 2) continue;
    N.ends = G[0].map(q => q.o);
    for (let g = 1; g < G.length; g++) { const id = cid + '#' + g, N2 = { cid: id, x: N.x, z: N.z, ends: G[g].map(q => q.o), cl: -1 };
      for (const { e, end } of N2.ends) { if (end) e.b = id; else e.a = id; } nodes.set(id, N2); } } }
// (an edge a junction may swallow, or be joined to another over: at grade all along, and its ends within 1 m, or 6 %
// of its length, of each other's height)
function n92Flat(e) { const R = e.R, k0 = n91At(R, e.sa).k, k1 = n91At(R, e.sb).k; for (let k = k0; k <= Math.min(k1, R.np - 2); k++) if (R.kd[k]) return false;
  return Math.abs(n91At(R, e.sa).h - n91At(R, e.sb).h) <= Math.max(1, 0.06 * e.L); }

// ---- a bridge's or tunnel's stretch of a segment is given as a share of the whole segment's length; a square holds
// only its own piece of a segment that runs on past it, and where that piece has fewer than two of the segment's
// connectors on it its whole length - and so where the stretch lies on it - was unknown, and the stretch was dropped:
// a bridge in one square, a road at grade in the next, a step of metres where they met. The piece is now placed by the
// pieces of the same segment in the squares it runs into, followed on from square to square (up to three away) until
// two of the segment's places are known: its connectors on them, or their ends that are the segment's own ends (where
// the data's connectors are missing - a square crowded with them drops some). The Gyeongbu expressway across
// Seocho-daero: its piece there had one connector, the segment's start two squares away - at grade, a step of half a
// metre where it crossed the road it bridges ----
const n92Clip = (x, y) => x <= -BUFU + 1 || y <= -BUFU + 1 || x >= E14 + BUFU - 1 || y >= E14 + BUFU - 1;
// (the nearest place on line P to (x, z): its distance, its way along P, and P's length - in the grid's units)
function n92Pos(P, x, z) { let bd = 1e9, bs = 0, acc = 0;
  for (let k = 0; k + 3 < P.length; k += 2) { const ex = P[k + 2] - P[k], ez = P[k + 3] - P[k + 1], L2 = ex * ex + ez * ez || 1e-9, l = Math.sqrt(L2), t = clamp(((x - P[k]) * ex + (z - P[k + 1]) * ez) / L2, 0, 1), d = Math.hypot(P[k] + ex * t - x, P[k + 1] + ez * t - z); if (d < bd) { bd = d; bs = acc + t * l; } acc += l; }
  return [bd, bs, acc]; }
// (a piece's ends that are the segment's own, as its places 0 and 1)
function n92TrueEnds(line, len, an, id) { const n = line.length;
  if (!n92Clip(line[0], line[1]) && !an.some(a => a[0] === 0)) an.push([0, 0, '^' + id]);
  if (!n92Clip(line[n - 2], line[n - 1]) && !an.some(a => a[0] === 1)) an.push([1, len, '$' + id]); }
function n92Ends(line, S, n, anc, id) { const b = []; n92TrueEnds(line, 1, b, id); for (const [at, , cid] of b) anc.push([at, at ? S[n - 1] : 0, cid]); }
// (a piece's known places in square T: [share of the segment, way along P, connector] - P in this square's grid, its own
// line lo in T's)
function n92Known(T, P, lo, cj, dx, dy, id) { const an = [];
  for (const c of cj) { const C = T.cons.get(c.connector_id); if (!C) continue; const [d, s] = n92Pos(P, C[0] + dx * E14, C[1] + dy * E14); if (d < 2) an.push([c.at, s, c.connector_id]); }
  n92TrueEnds(lo, n92Pos(P, P[0], P[1])[2], an, id); return an; }
// (for each piece of this square's segments with stretches given as shares, too little known on it: the places found
// on the pieces next door, as [share, metres along the piece, connector])
async function n92Place(tx, ty, D, u) { const out = new Map();
  for (const sg of D.segs) { if (!/between/.test(sg.flags) && !/between/.test(sg.lev)) continue; const cj = jparse(sg.cons) || [];
    for (const line of sg.lines) { const own = n92Known(D, line, line, cj, 0, 0, sg.id), ats = A => new Set(A.map(a => a[0])).size; if (ats(own) >= 2) continue;
      const extra = [];
      for (const e of [0, 1]) { let P = line, base = 0, dxc = 0, dyc = 0;
        for (let hop = 0; hop < 3 && ats(own.concat(extra)) < 2; hop++) { const n = P.length, ex = e ? P[n - 2] : P[0], ez = e ? P[n - 1] : P[1];
          if (!n92Clip(ex - dxc * E14, ez - dyc * E14)) break; const ndx = Math.floor(ex / E14), ndy = Math.floor(ez / E14); if (ndx === dxc && ndy === dyc) break;
          let T2 = null; try { T2 = await transTile(tx + ndx, ty + ndy); } catch (er) { T2 = null; } if (!T2) break;
          let best = null; for (const s2 of T2.segs) { if (s2.id !== sg.id) continue; for (const l2 of s2.lines) { const P2 = l2.map((v, i) => v + (i & 1 ? ndy : ndx) * E14), [d, bs] = n92Pos(P2, ex, ez); if (d < 3 && (!best || d < best.d)) best = { d, bs, P2, l2, s2 }; } }
          if (!best) break; const sE = (e ? n92Pos(P, ex, ez)[2] : 0) + base, base2 = sE - best.bs;
          for (const [at, s, cid] of n92Known(T2, best.P2, best.l2, jparse(best.s2.cons) || [], ndx, ndy, sg.id)) if (!own.some(a => a[2] === cid) && !extra.some(a => a[2] === cid)) extra.push([at, (s + base2) * u, cid]);
          P = best.P2; base = base2; dxc = ndx; dyc = ndy; } }
      if (extra.length) out.set(line, extra); } }
  return out; }

// ---- the land graded to the roads, every road near it having its say: a point beside one road but nearest another
// (between a hairpin's legs, beside a road with another just above it) is kept below each road it is near - never
// higher than a road's edge, more than 1 in 2 up from it - and only the nearest lifts it; before, only the nearest had
// its way, and the land beside a hairpin's lower leg rose to the upper one's height across the lower road's edge ----
function n92Bounds(M, x, z, lim, flat, k) { const ix = M.net && M.net.ix; if (!ix || !ix.eg) return null; const m = M.F.m, E = ix.E.a, r = Math.ceil(lim / ix.CS), a0 = Math.floor((x + ix.off) / ix.CS), b0 = Math.floor((z + ix.off) / ix.CS);
  let near = null, nd = lim, hi = Infinity;
  for (let a = a0 - r; a <= a0 + r; a++) for (let b = b0 - r; b <= b0 + r; b++) { if (a < 0 || b < 0 || a >= ix.NC || b >= ix.NC) continue; const L = ix.eg.get(b * ix.NC + a); if (!L) continue;
    for (const o of L) { const q = o * 6, ax = E[q], az = E[q + 2], bx = E[q + 3], bz = E[q + 5], ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-12, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), d = Math.hypot(ax + ex * t - x, az + ez * t - z); if (d > lim) continue;
      const y = E[q + 1] + (E[q + 4] - E[q + 1]) * t; hi = Math.min(hi, d <= flat ? y - 0.03 : y + (d - flat) / m * k); if (d < nd) { nd = d; near = { d, y }; } } }
  return near ? { near, hi } : null; }
// (a bridge's deck low over the land - near its ends, on its approaches - graded to as a road at grade is: the land
// cut down beside it, never through it)
function n92LowDeck(M, P) { return P[1] - M.Raw(P[0], P[2]) < 2.5; }

// ---- clearance over the roads under a bridge: a bridge stands 5.8 m over a road at grade under it, holding its ends at
// the roads at grade it meets and climbing from them no faster than 6 %. A short one could not get there - an overpass,
// its approaches on embankments and only its span marked as a bridge in the data: its deck lay a metre over the road
// under it (the Gyeongbu expressway over Seocho-daero), cars on that road driving into it. Now its approaches climb to
// it, at 5 % (8 % at most where a junction is near), each along its own road back to the first junction - the junction
// and the roads beyond it untouched - and the road under it dips under it, along it to its own junctions, by what is
// still short (3 m at most), as an underpass's road does ----
function n92UnderH(M, x, z) { const A = nearRoads(M, x, z); if (!A) return null; const m = M.F.m; let best = null;
  for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1);
    if (Math.hypot(ax + ex * t - x, az + ez * t - z) >= R.hw + 3 * m) continue; const h = R.h[k] + (R.h[k + 1] - R.h[k]) * t; if (best === null || h > best) best = h; }
  return best; }
const n92Grade = (R, k) => k <= 0 ? !R.kd[0] : k >= R.np - 1 ? !R.kd[R.np - 2] : (!R.kd[k] || !R.kd[k - 1]);
// (the height the roads at grade at a connector have there, on the average)
function n92ConH(M, C) { let s = 0, n = 0; for (const [ri, sp] of C.at) { const R = M.roads[ri], k = nearIdx(R, sp); if (!n92Grade(R, k)) continue; s += R.h[k]; n++; } return n ? s / n : null; }
// (the points of the roads that meet at each connector: point -> the others there)
function n92Links(M) { if (M.n92L) return M.n92L; const L = new Map();
  for (const C of M.cons.values()) { if (!C.at || C.at.length < 2) continue; const P = C.at.map(([ri, s]) => ri * 65536 + nearIdx(M.roads[ri], s));
    for (const a of P) { let A = L.get(a); if (!A) L.set(a, A = []); for (const b of P) if (b !== a && !A.includes(b)) A.push(b); } }
  return M.n92L = L; }
// (a road at grade followed from point k one way (dir), on into the road it runs on as at a connector of just the two,
// to the first junction (any other road meeting it there - the start too - or lying over it: a square, a road beside it
// on the same ground), a structure, its end, or Lm metres: its points [road, point, metres], and the junction's way and
// height if it met one)
function n92Over(M, R, k) { const A = nearRoads(M, R.x[k], R.z[k]); if (!A) return false; const x = R.x[k], z = R.z[k];
  for (const e of A) { const L = M.roads[Math.floor(e / 65536)], j = e % 65536; if (L === R || j + 1 >= L.np || L.kd[j]) continue; const ax = L.x[j], az = L.z[j], ex = L.x[j + 1] - ax, ez = L.z[j + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1);
    if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + L.hw - 0.3 * M.F.m) return true; }
  return false; }
function n92Chain(M, R, k, dir, Lm) { const L = n92Links(M), m = M.F.m, out = []; let d = 0, guard = 0;
  for (;;) { if (++guard > 4000) return { pts: out, end: 'far' }; const lk = L.get(R.i * 65536 + k) || [], atEnd = k === 0 || k === R.np - 1;
    if (!n92Grade(R, k)) return { pts: out, end: 'struct' };
    if ((lk.length && !(atEnd && lk.length === 1)) || (!lk.length && n92Over(M, R, k))) return { pts: out, end: 'junction', d, h: R.h[k] };
    out.push([R.i, k, d]); if (d > Lm) return { pts: out, end: 'far' };
    const nk = k + dir; if (nk >= 0 && nk < R.np) { d += Math.abs(R.s[nk] - R.s[k]) / m; k = nk; continue; }
    if (lk.length !== 1) return { pts: out, end: 'open' };
    const o = lk[0], R2 = M.roads[Math.floor(o / 65536)], k2 = o % 65536; if (R2 === R || (k2 !== 0 && k2 !== R2.np - 1)) return { pts: out, end: 'open' };
    if (out.length > 1) { const [pr, pk] = out[out.length - 2]; if (pr === R2.i && pk === k2) return { pts: out, end: 'open' }; } // (back where it came from)
    R = R2; k = k2; dir = k2 === 0 ? 1 : -1; } }
// (heights along a chain bounded by D -/+ g * (d - d0): up raises, else lowers; at 5 %, steeper (8 % at most) and less
// where a junction ends it sooner - the junction itself as it was. The bound it got to: h0 if none)
function n92Ramp(M, C, D, up, d0, h0) { let g = 0.05;
  if (C.end === 'junction') { const room = C.d - d0; if (room <= 1) return h0; const need = up ? D - C.h : C.h - D;
    if (need > 0.05 * room) { if (need > 0.08 * room) D = up ? C.h + 0.08 * room : C.h - 0.08 * room; g = Math.max(0.05, Math.min(0.08, (up ? D - C.h : C.h - D) / room)); } }
  if (up ? D <= h0 + 0.02 : D >= h0 - 0.02) return h0;
  for (const [ri, k, d] of C.pts) { const R = M.roads[ri], b = up ? D - g * Math.max(0, d - d0) : D + g * Math.max(0, d - d0); if (up ? b > R.h[k] : b < R.h[k]) R.h[k] = b; }
  return D; }
function n92Clear(M) { const roads = M.roads, m = M.F.m, G = 0.06, cross = (ax, az, bx, bz) => ax * bz - az * bx, runs = [];
  for (const R of roads) { const n = R.np; let k = 0;
    while (k < n - 1) { const kind = R.kd[k]; if (!kind) { k++; continue; } const a = k; while (k < n - 1 && R.kd[k] === kind) k++; const b = k; if (kind !== 1) continue;
      // (its ends that meet a road at grade - this road on past it, or the one road it runs on into at its connector - and
      // the way back along that road to its first junction; an end at a junction of roads at grade is held as it is)
      const ends = []; for (const [p, e] of [[a, 0], [b, 1]]) { const dir = e ? 1 : -1;
        if (e ? p < n - 1 : p > 0) { if (!R.kd[e ? p : p - 1]) ends.push({ p, h: R.h[p], ch: n92Chain(M, R, p, dir, 400) }); continue; }
        const C = M.cons.get(R.ends[e]); if (!C || !C.grade) continue; const gr = []; for (const [ri, sp] of C.at) { const R2 = roads[ri], k2 = nearIdx(R2, sp); if (R2 !== R && n92Grade(R2, k2)) gr.push([R2, k2]); }
        const h = n92ConH(M, C); if (h === null) continue; ends.push({ p, h, ch: gr.length === 1 && (gr[0][1] === 0 || gr[0][1] === gr[0][0].np - 1) ? n92Chain(M, gr[0][0], gr[0][1], gr[0][1] === 0 ? 1 : -1, 400) : null }); }
      if (!ends.length) continue;
      const hiAt = s => { let v = Infinity; for (const E of ends) v = Math.min(v, E.h + G * Math.abs(s - R.s[E.p] / m)); return v; }, cr = [];
      for (let q = a; q < b; q++) { const px = R.x[q], pz = R.z[q], dx = R.x[q + 1] - px, dz = R.z[q + 1] - pz, A = nearRoads(M, (px + R.x[q + 1]) / 2, (pz + R.z[q + 1]) / 2); if (!A) continue;
        for (const e of A) { const L = roads[Math.floor(e / 65536)], j = e % 65536; if (L === R || j + 1 >= L.np || L.kd[j]) continue; const qx = L.x[j], qz = L.z[j], fx = L.x[j + 1] - qx, fz = L.z[j + 1] - qz, d = cross(dx, dz, fx, fz); if (Math.abs(d) < 1e-9) continue;
          const t = cross(qx - px, qz - pz, fx, fz) / d, u = cross(qx - px, qz - pz, dx, dz) / d; if (t < 0 || t > 1 || u < 0 || u > 1) continue;
          const sb = (R.s[q] + t * (R.s[q + 1] - R.s[q])) / m, hl = L.h[j] + u * (L.h[j + 1] - L.h[j]), need = hl + 5.8 + 6.3 * (Math.max(1, R.lv[q] || 1) - 1), sn = Math.abs(d) / (Math.hypot(dx, dz) * Math.hypot(fx, fz) || 1);
          // (not a road that meets the bridge - at its end, or joined to it there - but one that runs under it)
          if (ends.some(E => Math.abs(sb - R.s[E.p] / m) < L.hw / m / Math.max(0.3, sn) + 1.5)) continue; let joined = false; for (const kk of [j, j + 1]) for (const o of (n92Links(M).get(L.i * 65536 + kk) || [])) if (Math.floor(o / 65536) === R.i) joined = true; if (joined) continue;
          if (!cr.some(c => c.L === L && Math.abs(c.sb - sb) < 3)) cr.push({ L, j, u, hl, need, sb, short: need - hiAt(sb), sl: (L.s[j] + u * (L.s[j + 1] - L.s[j])) / m, flat: R.hw / m / Math.max(0.3, sn) + 2 }); } }
      const D = Math.min(7, cr.reduce((v, c) => Math.max(v, c.short), 0)); if (D >= 0.05) runs.push({ R, ends, cr, D }); } }
  M.n92runs = runs.map(({ R, ends, cr, D }) => ({ name: R.name || R.cls, i: R.i, D: +D.toFixed(2), x: Math.round(R.x[0]), z: Math.round(R.z[0]), ends: ends.map(E => ({ p: E.p, h: +E.h.toFixed(2), ch: E.ch ? E.ch.end + ':' + E.ch.pts.length : null })), cr: cr.map(c => ({ L: c.L.name || c.L.cls, Li: c.L.i, short: +c.short.toFixed(2), hl: +c.hl.toFixed(2) })) }));
  for (const { R, ends, cr, D } of runs) { const up = D - Math.min(2.5, 0.4 * D);
    for (const E of ends) if (E.ch) E.h = n92Ramp(M, E.ch, E.h + up, true, 0, E.h);
    for (const c of cr) { let hi = Infinity; for (const E of ends) hi = Math.min(hi, E.h + 0.06 * Math.abs(c.sb - R.s[E.p] / m)); const dip = Math.min(3, c.need - hi); if (dip < 0.05) continue;
      const L = c.L, Ca = n92Chain(M, L, c.j, -1, 300), Cb = n92Chain(M, L, c.j + 1, 1, 300), da = c.sl - L.s[c.j] / m, db = L.s[c.j + 1] / m - c.sl;
      // (the dip's floor: no deeper than either way's junction allows)
      let bot = c.hl - dip; for (const [C, d1] of [[Ca, da], [Cb, db]]) if (C.end === 'junction') { const room = C.d + d1 - c.flat; bot = room <= 1 ? Infinity : Math.max(bot, C.h - 0.08 * room); }
      if (!(bot < c.hl - 0.05)) continue;
      for (const [C, d1] of [[Ca, da], [Cb, db]]) { const P = C.pts.map(([ri, k, d]) => [ri, k, d + d1]); n92Ramp(M, { pts: P, end: C.end, d: C.d + d1, h: C.h }, bot, false, c.flat, c.hl); } } } }

// ---- a connector's roads at grade and structures counted again once the covered passages are roads at grade (n91Covered):
// counted before, a tunnel's portal at a junction whose other roads had been "tunnels" under a building there was no
// portal - nothing held it at the junction's height, and it began 6.7 m below it (Samil-daero's underpass in Jongno) ----
function n92Regrade(M) { for (const C of M.cons.values()) { if (C.n < 2) continue; let g = 0, st = 0;
  for (const [ri, s] of C.at) { const R = M.roads[ri], k = nearIdx(R, s); if (R.kd[k] || (k > 0 && R.kd[k - 1])) st++; else g++; } C.grade = g; C.struct = st; } }

// (whether a road at grade or a railway not in a tunnel crosses over a run of tunnel - stretches k .. j-1 of R - away
// from its ends (8 m))
function n92Crossed(M, R, k, j) { const m = M.F.m, u = M.F.u, cross = (ax, az, bx, bz) => ax * bz - az * bx, sA = R.s[k] + 8 * m, sB = R.s[j] - 8 * m; if (sB <= sA) return false;
  const hit = (px, pz, dx, dz, qx, qz, fx, fz) => { const d = cross(dx, dz, fx, fz); if (Math.abs(d) < 1e-9) return -1; const t = cross(qx - px, qz - pz, fx, fz) / d, w = cross(qx - px, qz - pz, dx, dz) / d; return t >= 0 && t <= 1 && w >= 0 && w <= 1 ? t : -1; };
  for (let q = k; q < j; q++) { const px = R.x[q], pz = R.z[q], dx = R.x[q + 1] - px, dz = R.z[q + 1] - pz, A = nearRoads(M, px + dx / 2, pz + dz / 2);
    if (A) for (const e of A) { const L = M.roads[Math.floor(e / 65536)], i = e % 65536; if (L === R || i + 1 >= L.np || L.kd[i]) continue; const t = hit(px, pz, dx, dz, L.x[i], L.z[i], L.x[i + 1] - L.x[i], L.z[i + 1] - L.z[i]); if (t < 0) continue; const s = R.s[q] + t * (R.s[q + 1] - R.s[q]); if (s > sA && s < sB) return true; }
    for (const r of M.rail || []) { if (/is_tunnel/.test(r.flags) || /"value":-/.test(r.lev)) continue; const l = r.l;
      for (let i = 0; i + 3 < l.length; i += 2) { const ax = l[i] * u, az = l[i + 1] * u, bx = l[i + 2] * u, bz = l[i + 3] * u; if (Math.max(ax, bx) < Math.min(px, px + dx) - 1 || Math.min(ax, bx) > Math.max(px, px + dx) + 1 || Math.max(az, bz) < Math.min(pz, pz + dz) - 1 || Math.min(az, bz) > Math.max(pz, pz + dz) + 1) continue;
        const t = hit(px, pz, dx, dz, ax, az, bx - ax, bz - az); if (t < 0) continue; const s = R.s[q] + t * (R.s[q + 1] - R.s[q]); if (s > sA && s < sB) return true; } } }
  return false; }
