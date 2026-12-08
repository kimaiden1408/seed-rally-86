# Round 79: (1) other roads drawn where they meet a course's own road at grade - the map's network and Monza's old oval -
# no longer stand over the course's asphalt or step down to it: on the road they are kept under its surface, beside it
# eased to its edge's height (at Monza the old oval's ends and the Junior link were drawn across the start straight);
# (2) every real layout of the game's circuits that is on the map and drivable is a course of the game's own, listed
# under its circuit (see notes/r79/layouts.md). Applied to round 78's builds (artifact B40D, website 5FE1).
import sys, json

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

# ---------------- (1) other roads meeting the course at grade ----------------
def clip(st, rep):
    rep("// (a short covered way under the course's own map tag covered - not a tunnel: the old oval's banking over it at Monza -\n",
        "// (round 79) the course's own road nearest (x, z), by the lap's own points: [the point's index, how far it is]; [-1] when\n"
        "// none lies within r m. S: a stage, or layStage's list (see rwBoxes): its points, their grid, how many are the lap's own\n"
        "function r79Ix(S, x, z, r) { let bi = -1, bd = r * r; const n = S.cN || 1e9; if (S.grid) S.grid.query(x, z, r, o => { if (o.r || o.i == null || o.i < 0 || o.i >= n) return; const d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < bd) { bd = d; bi = o.i; } }); return [bi, Math.sqrt(bd)]; }\n"
        "// (round 79) the course's own road under or beside (x, z), as drawn: its surface's height there (at its edge when beside\n"
        "// it) and how far (x, z) lies beyond that edge (less than 0: on the road); null when more than 6 m clear of it\n"
        "function r79Cov(T, x, z) {\n"
        "  if (!T || !T.pts || !T.grid) return null; const [i, nd] = r79Ix(T, x, z, 30); if (i < 0 || !T.pts[i] || !(nd < T.pts[i].w / 2 + 8)) return null;\n"
        "  const I = locate(T, x, z, i); if (!I || !(I.w > 0)) return null; const hw = I.w / 2, d = Math.abs(I.lat) - hw;\n"
        "  return d > 6 ? null : { y: roadSurfY(T, I.dist, clamp(I.lat, -hw, hw), I.w, true), d };\n"
        "}\n"
        "// (round 79) a height h that something other than the course's own road - a road of the map's network, Monza's old oval -\n"
        "// is drawn at, at (x, z), where it meets the course at grade: on the course's road it is kept 30 cm under the road's\n"
        "// surface (the road is drawn over it, as the real one lies; deep enough that what is drawn between its points stays under\n"
        "// a road that falls across or along between them); for 1.5 m past the road's edge no higher than 3 cm under\n"
        "// the edge, and from there eased back to its own height by 5 m out - so it neither stands over the road nor steps down\n"
        "// to it, and nothing drawn between a point on the road and one beside it rises over the road's surface. Away from it,\n"
        "// or well over or under it (a deck, a bridge, a cutting: up, 2 m over by default), as it was\n"
        "function r79Adj(T, x, z, h, up) { const c = r79Cov(T, x, z); if (!c) return h; const dy = h - c.y; if (dy > (up || 2) || dy < -3) return h; if (c.d <= 0.15) return Math.min(h, c.y - 0.3); const e = Math.min(h, c.y - 0.03); if (c.d <= 1.5) return e; if (c.d < 5) return e + (h - e) * smooth(1.5, 5, c.d); return h; }\n"
        "// (whether a ribbon point at (x, z), hw m to either side, might meet the course's road: the quick test before r79Adj)\n"
        "function r79Near(T, x, z, hw) { if (!T || !T.pts || !T.grid) return false; const [i, nd] = r79Ix(T, x, z, hw + 26); return i >= 0 && !!T.pts[i] && nd < T.pts[i].w / 2 + hw + 8; }\n"
        "// (round 79) which of the plan points of a curve of Monza's old oval lie where its outer edge (o: its parapet, its wall,\n"
        "// their pilasters) or its foot (f: its apron and the apron's face) comes within 1.5 m of the course's road - its two\n"
        "// ends, where its road runs into the start straight at grade - each widened by two points (4 m) either way; none within\n"
        "// 90 m of a deck over the course, where the banking stands over the road. The same for its drawing and its solids\n"
        "function r79OvNear(S, c, w, out) {\n"
        "  const P = c.P, N = P.length, sd = c.sd, o = new Uint8Array(N), f = new Uint8Array(N), O = new Uint8Array(N), F = new Uint8Array(N);\n"
        "  const clr = (p, d) => { const [i, nd] = r79Ix(S, p.x + Math.cos(p.h) * sd * d, p.z - Math.sin(p.h) * sd * d, 30); return i < 0 || !S.pts[i] ? 1e9 : nd - S.pts[i].w / 2; };\n"
        "  for (let i = 0; i < N; i++) { const p = P[i]; if (c.open.some(q => q[2] && p.s > q[0] - 90 && p.s < q[1] + 90)) continue;\n"
        "    if (Math.min(clr(p, -out - R72OV.parT - 0.3), clr(p, -out)) < 1.5) o[i] = 1; if (Math.min(clr(p, w - out), clr(p, w - out + R72OV.apron)) < 1.5) f[i] = 1; }\n"
        "  for (let i = 0; i < N; i++) for (let j = Math.max(0, i - 2); j <= Math.min(N - 1, i + 2); j++) { if (o[j]) O[i] = 1; if (f[j]) F[i] = 1; }\n"
        "  return { o: O, f: F };\n"
        "}\n"
        "// (a short covered way under the course's own map tag covered - not a tunnel: the old oval's banking over it at Monza -\n")
    # the map's network: each ribbon's surface points eased to and kept under the course's road where they meet it
    rep("function rwNetRibbon(gY, L, w, lift, skip, step, mk) {", "function rwNetRibbon(gY, L, w, lift, skip, step, mk, T) {")
    rep("    for (const [q, e] of [[1, 'hR'], [3, 'hL']]) { const d = mx(q) + lift - (p.hC + p[e]) / 2; if (d > 0) { p.hC += d; p[e] += d; } } }\n  let prev = -1, pp = null;",
        "    for (const [q, e] of [[1, 'hR'], [3, 'hL']]) { const d = mx(q) + lift - (p.hC + p[e]) / 2; if (d > 0) { p.hC += d; p[e] += d; } }\n"
        "    // (round 79: where it meets the course's own road at grade, kept under its surface on it and eased to its edge beside it)\n"
        "    if (T && r79Near(T, p.x, p.z, p.hw)) { p.n79 = 1; p.hR = r79Adj(T, p.x - p.lx * p.hw, p.z - p.lz * p.hw, p.hR); p.hC = r79Adj(T, p.x, p.z, p.hC); p.hL = r79Adj(T, p.x + p.lx * p.hw, p.z + p.lz * p.hw, p.hL); } }\n"
        "  let prev = -1, pp = null;")
    rep("  if (mk && !L.foot && L.s === 'tarmac' && L.one != null) rwNetLines(st, L, w, mk);",
        "  if (mk && !L.foot && L.s === 'tarmac' && L.one != null) { mk.T79 = T; rwNetLines(st, L, w, mk); } // (round 79: T - its lines kept under the course's road too)")
    rep("      for (const dl of [-lw / 2, lw / 2]) { const l = clamp(lat + dl, -hw, hw), y = hAt(A, l) + (hAt(B, l) - hAt(A, l)) * t + 0.012; O.pos.push(x + lx * l, y, z + lz * l); O.col.push(C3[0], C3[1], C3[2]); }",
        "      for (const dl of [-lw / 2, lw / 2]) { const l = clamp(lat + dl, -hw, hw); let y = hAt(A, l) + (hAt(B, l) - hAt(A, l)) * t + 0.012; if ((A.n79 || B.n79) && mk.T79) y = r79Adj(mk.T79, x + lx * l, z + lz * l, y); O.pos.push(x + lx * l, y, z + lz * l); O.col.push(C3[0], C3[1], C3[2]); } // (round 79: where it meets the course's road: see r79Adj)")
    rep("    PB[k].push(rwNetRibbon(gYn, L, Math.max(1.2, L.w), L.foot ? 0.05 : 0.07, skip, lo ? 5 : L.foot ? 4 : 3, lo ? null : MK)); }",
        "    PB[k].push(rwNetRibbon(gYn, L, Math.max(1.2, L.w), L.foot ? 0.05 : 0.07, skip, lo ? 5 : L.foot ? 4 : 3, lo ? null : MK, T)); }")
    # Monza's old oval: its surface where it meets the course at its ends kept under the road and eased to its edge; its
    # parapet, wall, pilasters, apron and the apron's face not drawn - nor solid - where its edge or its foot comes within
    # 1.5 m of the course's road (see r79OvNear)
    rep("    const pt = (i, u, dy) => { const p = P[i], [x, z] = at(p, u - out); return [x, base[i] + r72OvRise(Math.min(Math.max(u, 0), w), w, rise, p.b) + (dy || 0), z]; };",
        "    // (round 79: where the course's road meets it at grade, kept under the road and eased to its edge - see r79Adj; fr: whether a\n"
        "    // cross-section lies near enough the course's road to look, worked out once for each)\n"
        "    const fr = new Uint8Array(N), NR = r79OvNear(T, c, w, out);\n"
        "    const pt = (i, u, dy) => { const p = P[i], [x, z] = at(p, u - out), y = base[i] + r72OvRise(Math.min(Math.max(u, 0), w), w, rise, p.b) + (dy || 0); if (!fr[i]) { const [cx, cz] = at(p, w * 0.5 - out); fr[i] = r79Ix(T, cx, cz, w * 0.5 + 26)[0] < 0 ? 1 : 2; } return [x, fr[i] === 2 ? r79Adj(T, x, z, y) : y, z]; };")
    rep("      const op = inOpen((P[a].s + P[b].s) / 2), yA = pt(a, 0), yB = pt(b, 0);",
        "      const op = inOpen((P[a].s + P[b].s) / 2), yA = pt(a, 0), yB = pt(b, 0), nO = NR.o[a] || NR.o[b], nF = NR.f[a] || NR.f[b]; // (round 79: nO, nF - by the course's road: see r79OvNear)")
    rep("      B.quad([yA[0], yA[1], yA[2]], [yB[0], yB[1], yB[2]], [yB[0], topB, yB[2]], [yA[0], topA, yA[2]], PAR, nIn(a, 1));",
        "      if (!nO) B.quad([yA[0], yA[1], yA[2]], [yB[0], yB[1], yB[2]], [yB[0], topB, yB[2]], [yA[0], topA, yA[2]], PAR, nIn(a, 1));")
    rep("      B.quad([yA[0], topA, yA[2]], [yB[0], topB, yB[2]], [pb[0], topB, pb[2]], [pa[0], topA, pa[2]], PAR, [0, 1, 0]);",
        "      if (!nO) B.quad([yA[0], topA, yA[2]], [yB[0], topB, yB[2]], [pb[0], topB, pb[2]], [pa[0], topA, pa[2]], PAR, [0, 1, 0]);")
    rep("      B.quad([pa[0], gA, pa[2]], [pb[0], gB, pb[2]], [pb[0], topB, pb[2]], [pa[0], topA, pa[2]], WAL.clone().multiplyScalar(sh), nIn(a, -1));",
        "      if (!nO) B.quad([pa[0], gA, pa[2]], [pb[0], gB, pb[2]], [pb[0], topB, pb[2]], [pa[0], topA, pa[2]], WAL.clone().multiplyScalar(sh), nIn(a, -1));")
    rep("      B.quad(fa, fb, eb, ea, APR.clone().multiplyScalar(sh), [0, 1, 0]);", "      if (!nF) B.quad(fa, fb, eb, ea, APR.clone().multiplyScalar(sh), [0, 1, 0]);")
    rep("      if (op || fa[1] - hA > 0.35 || fb[1] - hB > 0.35) B.quad(", "      if (!nF && (op || fa[1] - hA > 0.35 || fb[1] - hB > 0.35)) B.quad(")
    rep("      if (!op && Math.floor(P[a].s / 6) !== Math.floor(P[b].s / 6)) {", "      if (!op && !nO && Math.floor(P[a].s / 6) !== Math.floor(P[b].s / 6)) {")
    # its solids: point by point (they were every other point), none where its drawing has none
    rep("  for (const c of plan) { const P = c.P, sd = c.sd;\n    for (let i = 0; i + 2 < P.length; i += 2) { const A = P[i], B = P[i + 2], sm = (A.s + B.s) / 2; if (c.open.some(o => sm > o[0] - 2 && sm < o[1] + 2)) continue;\n      for (const d of [-out - R72OV.parT, w - out + R72OV.apron]) {",
        "  for (const c of plan) { const P = c.P, sd = c.sd, NR = r79OvNear(K, c, w, out); // (round 79: none where its edge or foot meets the course's road, as drawn: see r79OvNear; point by point)\n    for (let i = 0; i + 1 < P.length; i++) { const A = P[i], B = P[i + 1], sm = (A.s + B.s) / 2; if (c.open.some(o => sm > o[0] - 2 && sm < o[1] + 2)) continue;\n      for (const d of [-out - R72OV.parT, w - out + R72OV.apron]) { if (d < 0 ? NR.o[i] || NR.o[i + 1] : NR.f[i] || NR.f[i + 1]) continue;")

# ---------------- (1b) what else stood on the course's road: a thin building by the pit wall taken for garages (Imola), a
# map wall at a junction's mouth (Bathurst) ----------------
def pits(st, rep):
    # a face of a pit building faces a pit lane only where the lane - not the course - lies before it (a thin building
    # between the track and the pit lane, Imola's pit wall stands, had garages on its track side too, their insides out
    # over the track)
    rep("      let near = 0, tot = 0; for (let t = 0.1; t < 1; t += 0.2) { tot++; const o = laneNear(ax + ex * t + nx * 4, az + ez * t + nz * 4, 14); if (o && Math.abs(nx * Math.sin(o.h) + nz * Math.cos(o.h)) < 0.45) near++; } if (near / tot >= 0.6) faces.set(k, 0); }",
        "      let near = 0, tot = 0; for (let t = 0.1; t < 1; t += 0.2) { tot++; const px = ax + ex * t + nx * 4, pz = az + ez * t + nz * 4, o = laneNear(px, pz, 14); if (o && Math.abs(nx * Math.sin(o.h) + nz * Math.cos(o.h)) < 0.45 && !touch(px, pz, 0.5)) near++; } if (near / tot >= 0.6) faces.set(k, 0); } // (round 79: not where the course lies before it)")
    # an unflagged building is a pit lane's garages only if deep enough for a garage (4 m): a thin one is the map's own
    rep("    if (b.pit === undefined) { let Lf = 0; for (const k of faces.keys()) { const k2 = (k + 1) % m; Lf = Math.max(Lf, Math.hypot(b.x[k2] - b.x[k], b.z[k2] - b.z[k])); } if (Lf < 30) continue; }",
        "    if (b.pit === undefined) { let Lf = 0; for (const k of faces.keys()) { const k2 = (k + 1) % m; Lf = Math.max(Lf, Math.hypot(b.x[k2] - b.x[k], b.z[k2] - b.z[k])); } if (Lf < 30 || rwPitDepth(b) < 4) continue; } // (round 79: and deep enough for a garage)")
    # an open garage's inside no deeper than the building (it reached 7 m in, out of the far side of a thin one)
    rep("    for (let c = 0; c < nb; c++) { const t0 = c / nb, t1 = (c + 1) / nb, p0 = 0.35 / L, open = R() < 0.34,",
        "    const dIn = Math.min(7, rwPitDepth(b) - 0.4); // (round 79: an open garage's inside, no deeper than the building)\n"
        "    for (let c = 0; c < nb; c++) { const t0 = c / nb, t1 = (c + 1) / nb, p0 = 0.35 / L, open = R() < 0.34 && dIn >= 1.2,")
    rep("      else { const d = 7, bx2 = bx - nx * d,", "      else { const d = dIn, bx2 = bx - nx * d,")

def bars(st, rep):
    # the map's free walls, fences and rails: clear of the course's own road by its own points too - at a junction the
    # nearest road point may be the side road's, and a wall inside the course's edge passed as clear of it
    rep("else if (g.nd < p.w / 2 + (r || 1.2)) return false; } return !rwInTube(C, x, z, gY(x, z), (r || 1.2) + 2.5); };",
        "else if (g.nd < p.w / 2 + (r || 1.2)) return false; }\n"
        "    { const [ci, cd] = r79Ix(T, x, z, 30), q = ci >= 0 ? T.pts[ci] : null; if (q) { if (wl && q.pa && q.wl != null) { const lat = (x - q.x) * Math.cos(q.h) - (z - q.z) * Math.sin(q.h); if (Math.abs(lat) < (lat >= 0 ? q.wl : q.wr) - 0.05) return false; } else if (cd < q.w / 2 + (r || 1.2)) return false; } } // (round 79: the course's own road, whatever road point is nearest)\n"
        "    return !rwInTube(C, x, z, gY(x, z), (r || 1.2) + 2.5); };")

def spurs(st, rep):
    # a real course's closed side road, drawn as a straight strip out along its first heading from the junction: where the
    # course bends back under that strip past its mouth (a layout leaving its circuit's lap at a fork - Spielberg's South
    # circuit at the hill up to Turn 3, Brands Hatch's Indy circuit at the Grand Prix loop) the strip is kept under the
    # course's road and eased to its edge beside it, however high it stood (r79Adj), and no piece of it is drawn that
    # reaches well onto the road (0.3 m in) - such a piece, from under the road to the strip beside it, rose over the road's
    # edge. At its mouth, as it was (but kept under the road where well inside its edge). The wheels' side road (spurSurf)
    # is unchanged
    rep("      for (let c = 0; c < NC; c++) for (let j = 0; j <= NJ + 1; j++) { const l = XR[c] * hw, d = lineD(c, j), [x, z] = at(d, l), y = j > NJ ? yAt(dEnd, l) - 0.5 : yAt(d, l); L.pos.push(x, y, z); L.uv.push((1 - XR[c]) / 2, d / 14); L.ll.push(l, 99); }",
        "      // (round 79: adj79 - see above; in79, the strip's points well onto the course's road past the mouth, whose pieces are not drawn)\n"
        "      const in79 = [], adj79 = (d, c, x, z, y, k) => { if (!T.real) return y; const q = r79Cov(T, x, z); if (k != null && q && q.d < -0.3 && d > D0[c] + 0.5) in79[k] = 1; if (d > D0[c] + 0.5) return r79Adj(T, x, z, y, 1e9); return q && q.d < -0.3 && y - q.y > -3 ? Math.min(y, q.y - 0.3) : y; };\n"
        "      for (let c = 0; c < NC; c++) for (let j = 0; j <= NJ + 1; j++) { const l = XR[c] * hw, d = lineD(c, j), [x, z] = at(d, l), y = adj79(d, c, x, z, j > NJ ? yAt(dEnd, l) - 0.5 : yAt(d, l), c * (NJ + 2) + j); L.pos.push(x, y, z); L.uv.push((1 - XR[c]) / 2, d / 14); L.ll.push(l, 99); }")
    rep("        for (const [ll, yy] of [[l, y + 0.005], [l + sd * SPUR_SH, y - 0.45]]) { const [x, z] = at(d, ll); kpos.push(x, yy, z);",
        "        for (const [ll, yy0] of [[l, y + 0.005], [l + sd * SPUR_SH, y - 0.45]]) { const [x, z] = at(d, ll), yy = adj79(d, c, x, z, yy0); kpos.push(x, yy, z);")
    rep("      for (let c = 0; c < NC - 1; c++) for (let j = 0; j < R1 - 1; j++) { const A0 = rb + c * R1 + j, B0 = A0 + R1, C0 = A0 + 1, D1 = B0 + 1; L.idx.push(A0, C0, B0, B0, C0, D1); }",
        "      for (let c = 0; c < NC - 1; c++) for (let j = 0; j < R1 - 1; j++) { const A0 = rb + c * R1 + j, B0 = A0 + R1, C0 = A0 + 1, D1 = B0 + 1; if (in79[A0 - rb] || in79[B0 - rb] || in79[C0 - rb] || in79[D1 - rb]) continue; L.idx.push(A0, C0, B0, B0, C0, D1); } // (round 79: none reaching well onto the course's road)")

def under(st, rep):
    # where the map lays a course over another way (the course's way on a layer above it, the other a tunnel or on a layer
    # below) the land's model reads the way's cutting or floor as much as the course over it, on a lidar model too: the
    # Nürburgring's start straight (layer 1) dipped 2.5 m over the paddock tunnel, 220 to 260 m past the line, and rose
    # over a crest from +6.9 % to -3.9 % in 8 m beyond it, where a car at 120 km/h left the ground (the GP-Strecke, the
    # 24 Hours course and their layouts). So there the heights within 40 m of the crossing count for nothing on any model,
    # as round 72 made them on a coarse model for every crossing (on a coarse model, as before)
    rep("function r72CrossZone(C, CL, loop) {", "function r72CrossZone(C, CL, loop, below) {")
    rep("  for (const L of C.net || []) if (!L.own && L.x.length > 1 && (L.tu || L.br || (L.ly | 0) !== 0)) lines.push(L);\n  for (const L of C.rail || []) if (L.x.length > 1 && (L.tu || L.br)) lines.push(L);",
        "  for (const L of C.net || []) if (!L.own && L.x.length > 1 && (below ? L.tu || (L.ly | 0) < 0 : L.tu || L.br || (L.ly | 0) !== 0)) lines.push(L); // (round 79: below - only the ways under the course)\n"
        "  for (const L of C.rail || []) if (L.x.length > 1 && (below ? L.tu : L.tu || L.br)) lines.push(L);\n"
        "  const lyAt = m => { const R = C.r, t = (C.ways[R.w[Math.min(R.w.length - 1, CL.v ? CL.v[m] : 0)]] || {}).t || {}; return parseInt(t.layer, 10) || 0; }; // (round 79: the course's own way's layer there)")
    rep("      const t = ((ax - px) * (bz - az) - (az - pz) * (bx - ax)) / den, u = ((ax - px) * (qz - pz) - (az - pz) * (qx - px)) / den; if (t < 0 || t > 1 || u < 0 || u > 1) continue;\n      for (let j = m - pad;",
        "      const t = ((ax - px) * (bz - az) - (az - pz) * (bx - ax)) / den, u = ((ax - px) * (qz - pz) - (az - pz) * (qx - px)) / den; if (t < 0 || t > 1 || u < 0 || u > 1) continue;\n"
        "      if (below && lyAt(m) < 1) continue; // (round 79: on a fine model, only where the map lays the course itself above the way)\n"
        "      for (let j = m - pad;")
    rep("  if (rwCoarse(C)) { const Zf = r72CrossZone(C, CL, loop); if (Zf) for (let j = 0; j < n; j++) if (Zf[src(j)]) w0[j] = 0; } // (round 72: see r72CrossZone)",
        "  { const Zf = r72CrossZone(C, CL, loop, !rwCoarse(C)); if (Zf) for (let j = 0; j < n; j++) if (Zf[src(j)]) w0[j] = 0; } // (round 72: see r72CrossZone; round 79: on a fine model, where the course is laid over a way)")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    clip(st, rep); pits(st, rep); bars(st, rep); spurs(st, rep); under(st, rep)
    if len(sys.argv) > 5: exec(open(sys.argv[5]).read(), {'st': st, 'rep': rep, 'kind': kind, 'KM': json.load(open('work/r79/final/km.json.txt'))})  # (2) the layouts: patches/r79_lay.py, with the packs' lengths (tools/final79.py)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
