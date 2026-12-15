# Round 96: the Earth's faults round 95 left (claude/earth-fixes-2026-12.md, round 96 part). Applied after
# patches/r95.py (stamp D95A -> D96A; the website's page from its round 95 one). Each replacement must match exactly
# once. Earlier rounds' code in the page is changed here where it was wrong; round 96's own parts are in e96*.js.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

NET = rd('e96net.js')

def code(st, rep):
    # (round 96's own parts in the worker, before the square's meshes)
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 96 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")

def hooks(st, rep):
    # (a road's drawing slips - a hook at its end, a spike anywhere - dropped as its lines are read: e96net.js, n96Unhook)
    rep("    const L = geom(F).filter(l => l.length >= 4); if (!L.length) continue;",
        "    const cp = (jparse(p.connectors) || []).map(c => cons.get(c.connector_id)).filter(Boolean), L = geom(F).map(l => n96Unhook(l, cp)).filter(l => l.length >= 4); if (!L.length) continue; // (round 96: its hooks and spikes dropped)")

def tunnels(st, rep):
    # (a tunnel's fall from its portal by its road's class, and its walls and roof kept under the ground over it: see
    # e96net.js, n96TunG and n96Lid)
    rep("const nd = d + grade * len;", "const nd = d + (typeof grade === 'function' ? grade(w) : grade) * len; /* (round 96: by the road) */")
    rep("const hiE = dij(v => nodes[v].end ? nodes[v].h0 : null, 0.06), loE = dij(v => nodes[v].end ? -nodes[v].h0 : null, 0.06);",
        "const hiE = dij(v => nodes[v].end ? nodes[v].h0 : null, 0.06), loE = dij(v => nodes[v].end ? -nodes[v].h0 : null, w => nodes[w].kind === 2 ? n96TunG(roads[nodes[w].ri]) : 0.06); // (round 96: a tunnel's fall by its road's class)")
    rep("(kd === 2 ? -1 : 1) * 0.06 * d", "(kd === 2 ? -n96TunG(R) : 0.06) * d", 2)
    rep("face(tun, [pO[0], ya - 0.2, pO[1]], [qO[0], yb - 0.2, qO[1]], [qO[0], yb + Hh, qO[1]], [pO[0], ya + Hh, pO[1]], TUNW, [s0, 0, s1, 0, s1, 1, s0, 1]); wall(pO[0], pO[1], qO[0], qO[1], ya - 0.5, ya + Hh, 3); }",
        "const tA = n96Lid(M, pO[0], pO[1], ya, Hh), tB = n96Lid(M, qO[0], qO[1], yb, Hh); face(tun, [pO[0], ya - 0.2, pO[1]], [qO[0], yb - 0.2, qO[1]], [qO[0], tB, qO[1]], [pO[0], tA, pO[1]], TUNW, [s0, 0, s1, 0, s1, 1, s0, 1]); wall(pO[0], pO[1], qO[0], qO[1], Math.min(ya, yb) - 0.5, Math.min(tA, tB), 3); } /* (round 96: under the ground over it) */")
    rep("const L0 = [A[0][0] + nx[k] * wO, ya + Hh, A[0][2] + nz[k] * wO], R0 = [A[2][0] - nx[k] * wO, ya + Hh, A[2][2] - nz[k] * wO], L1 = [B[0][0] + nx[k + 1] * wO, yb + Hh, B[0][2] + nz[k + 1] * wO], R1 = [B[2][0] - nx[k + 1] * wO, yb + Hh, B[2][2] - nz[k + 1] * wO];",
        "const L0 = [A[0][0] + nx[k] * wO, ya + Hh, A[0][2] + nz[k] * wO], R0 = [A[2][0] - nx[k] * wO, ya + Hh, A[2][2] - nz[k] * wO], L1 = [B[0][0] + nx[k + 1] * wO, yb + Hh, B[0][2] + nz[k + 1] * wO], R1 = [B[2][0] - nx[k + 1] * wO, yb + Hh, B[2][2] - nz[k + 1] * wO];\n      for (const [P, y] of [[L0, ya], [R0, ya], [L1, yb], [R1, yb]]) P[1] = n96Lid(M, P[0], P[2], y, Hh); // (round 96: under the ground over it)")
    rep("const C0 = [(L0[0] + R0[0]) / 2, ya + Rf, (L0[2] + R0[2]) / 2], C1 = [(L1[0] + R1[0]) / 2, yb + Rf, (L1[2] + R1[2]) / 2];",
        "const C0 = [(L0[0] + R0[0]) / 2, ya + Rf, (L0[2] + R0[2]) / 2], C1 = [(L1[0] + R1[0]) / 2, yb + Rf, (L1[2] + R1[2]) / 2]; C0[1] = Math.max(Math.max(L0[1], R0[1]), n96Lid(M, C0[0], C0[2], ya, Rf)); C1[1] = Math.max(Math.max(L1[1], R1[1]), n96Lid(M, C1[0], C1[2], yb, Rf));")

def lanes(st, rep):
    # (round 95's second fit of a junction's plane dropped the pull of every arm two classes or more below the junction's
    # biggest - a service lane off an unclassified road too: London's lane off Craven Street, 0.3 m of room between two
    # junctions, then took a 0.8 m kink. Three classes or more below - a lane or a footway off a secondary road and up)
    rep("Math.max(1, x.hw) * (pass && e.R.rank > rk0 + 2 ? 1 : Math.min(25, (N91.ease * m / Lt) ** 2))]; }); // (round 93: weighted by how little room it has)",
        "Math.max(1, x.hw) * (pass && e.R.rank > rk0 + 3 ? 1 : Math.min(25, (N91.ease * m / Lt) ** 2))]; }); // (round 93: weighted by how little room it has; round 96: three classes below)")
    rep("let em = 0, minor = false; for (const a of A) { if (a.e.R.rank > rk0 + 2) { minor = true; continue; }",
        "let em = 0, minor = false; for (const a of A) { if (a.e.R.rank > rk0 + 3) { minor = true; continue; }")

def covered(st, rep):
    # (a covered run (round 92) was laid at grade only by the square it lies in: its neighbour, holding a copy of it in its
    # 38 m strip, kept it a tunnel - Buenos Aires' garage lane, at grade in one square and a tunnel in the next, so the
    # next square did not hold the garage ramp's portal at it and the ramp ran 5 m lower there, a 6.5 m step where the
    # squares met. Any square seeing the whole run - its ends portals or connectors, not where the strip cut it - decides,
    # where the run lies in one square; one across two squares' edge stays a tunnel in both, as neither may see it whole)
    rep("      let own = true; for (let q = k; q <= j; q++) if (R.x[q] < 0 || R.x[q] > M.F.W || R.z[q] < 0 || R.z[q] > M.F.W) { own = false; break; }",
        "      let nin = 0; for (let q = k; q <= j; q++) if (R.x[q] >= 0 && R.x[q] <= M.F.W && R.z[q] >= 0 && R.z[q] <= M.F.W) nin++; const own = (k > 0 || !!R.ends[0]) && (j < n - 1 || !!R.ends[1]) && (nin === 0 || nin === j - k + 1); // (round 96: the whole run seen, in one square)")

def cuts(st, rep):
    # (a junction's outline with each arm's cut laid in its own way round: the outline's points along a cut were replaced
    # by its five points in the order the outline ran along it - read from the first and last of those points, which,
    # where only one of them lay along the cut or two cuts nearly met, could not tell, and the cut went in backwards: the
    # outline crossed itself there, and its triangles left a wedge of the arm bare. Cape Town station's deck: its aisles a
    # junction every 8 m, every edge between them all cut, the land showing through beside each cut - 51 holes. The
    # outline is traced one way round - the junction on its left - so every cut runs the one way: its +normal end (p1)
    # first, back to p0 (its normal is the arm's way out turned left); reversed if the outline were ever traced the other)
    rep("  for (const cu of cuts) { const ex = cu.p1[0] - cu.p0[0], ez = cu.p1[1] - cu.p0[1], el = Math.hypot(ex, ez) || 1e-9, near = q => {",
        "  const osg = area(outer.map(p => [p.x, p.z])); // (round 96: which way round the outline runs - see the cuts below)\n  for (const cu of cuts) { const ex = cu.p1[0] - cu.p0[0], ez = cu.p1[1] - cu.p0[1], el = Math.hypot(ex, ez) || 1e-9, near = q => {")
    rep("    const first = near(outer[st]), last = near(outer[(st + len - 1) % n]), fwd = last >= first, x = cu.x, pts = [];",
        "    const fwd = osg > 0, x = cu.x, pts = []; /* (round 96: the way the outline runs, not the order of its points along the cut) */")
    # (an arm's trim as its edge was finally cut: a junction's arm kept the trim it asked for when the junction at the
    # edge's other end, cut later, scaled both back to share a short edge - the curbs' arcs reached past the cut)
    rep("    const A = C.arms; if (!A.length) continue;\n",
        "    const A = C.arms; if (!A.length) continue; for (const a of A) a.trim = a.e.t[a.end]; // (round 96: as the edge was finally cut)\n")

def under(st, rep):
    # (a road under a bridge let down under it where the bridge's own way at grade lies beside it: the dip under a deck
    # too low over a road at grade - followed along the road below to its first junction either way, no deeper than 8 %
    # from it - took any road lying beside the one below for a junction; the bridge's own road on the ground beside its
    # end was one, and a road under a short bridge had none of its dip. Temple Street's bridge in Los Angeles: its way at
    # grade 8 m from Figueroa Street where Figueroa passes under it (dug down in 1939 for it) - Figueroa held 1.4 m under
    # the deck. Now the bridge's own road is not the road beside it, and the dips go round twice, each one's junctions as
    # the others left them; and the ends of every bridge are raised before any road is let down)
    rep("function n92Over(M, R, k) { const A = nearRoads(M, R.x[k], R.z[k]); if (!A) return false; const x = R.x[k], z = R.z[k];\n  for (const e of A) { const L = M.roads[Math.floor(e / 65536)], j = e % 65536; if (L === R || j + 1 >= L.np || L.kd[j]) continue;",
        "function n92Over(M, R, k, ign) { const A = nearRoads(M, R.x[k], R.z[k]); if (!A) return false; const x = R.x[k], z = R.z[k];\n  for (const e of A) { const L = M.roads[Math.floor(e / 65536)], j = e % 65536; if (L === R || L === ign || j + 1 >= L.np || L.kd[j]) continue; /* (round 96: ign, a bridge over R, not beside it) */")
    rep("function n92Chain(M, R, k, dir, Lm) { const L = n92Links(M), m = M.F.m, out = []; let d = 0, guard = 0;",
        "function n92Chain(M, R, k, dir, Lm, ign) { const L = n92Links(M), m = M.F.m, out = []; let d = 0, guard = 0; // (round 96: ign - see n92Over)")
    rep("(!lk.length && n92Over(M, R, k))) return { pts: out, end: 'junction', d, h: R.h[k] };",
        "(!lk.length && n92Over(M, R, k, ign))) return { pts: out, end: 'junction', d, h: R.h[k] };")
    rep("""  for (const { R, ends, cr, D } of runs) { const up = D - Math.min(2.5, 0.4 * D);
    for (const E of ends) if (E.ch) E.h = n92Ramp(M, E.ch, E.h + up, true, 0, E.h);
    for (const c of cr) {""",
        """  for (const { ends, D } of runs) { const up = D - Math.min(2.5, 0.4 * D);
    for (const E of ends) if (E.ch) E.h = n92Ramp(M, E.ch, E.h + up, true, 0, E.h); }
  for (let pass = 0; pass < 2; pass++) for (const { R, ends, cr } of runs) { // (round 96: the ends first, then the dips twice)
    for (const c of cr) {""")
    rep("      const L = c.L, Ca = n92Chain(M, L, c.j, -1, 300), Cb = n92Chain(M, L, c.j + 1, 1, 300), da = c.sl - L.s[c.j] / m, db = L.s[c.j + 1] / m - c.sl;",
        "      const L = c.L, Ca = n92Chain(M, L, c.j, -1, 300, R), Cb = n92Chain(M, L, c.j + 1, 1, 300, R), da = c.sl - L.s[c.j] / m, db = L.s[c.j + 1] / m - c.sl;")
    # (a crossing no deck could clear laid at grade: e96net.js, n96AtGrade - the runs found again once any is cut)
    rep("function n92Clear(M) { const roads = M.roads, m = M.F.m, G = 0.06, cross = (ax, az, bx, bz) => ax * bz - az * bx, runs = [];",
        "function n92Clear(M, again) { const roads = M.roads, m = M.F.m, G = 0.06, cross = (ax, az, bx, bz) => ax * bz - az * bx, runs = []; let cut = false; // (round 96: again, cut)")
    rep("      const D = Math.min(7, cr.reduce((v, c) => Math.max(v, c.short), 0)); if (D >= 0.05) runs.push({ R, ends, cr, D }); } }",
        "      if (!again && cr.length && n96AtGrade(M, R, a, b, ends, cr)) { cut = true; continue; } // (round 96)\n      const D = Math.min(7, cr.reduce((v, c) => Math.max(v, c.short), 0)); if (D >= 0.05) runs.push({ R, ends, cr, D }); } }\n  if (cut) return n92Clear(M, true);")
    # (a road under a bridge let down as much as 4.5 m, not 3: Figueroa Street under Temple Street was dug 5 m down)
    rep("const dip = Math.min(3, c.need - hi); if (dip < 0.05) continue;", "const dip = Math.min(4.5, c.need - hi); if (dip < 0.05) continue; /* (round 96: 4.5 m, not 3) */")

def ground(st, rep):
    # (the ground under a district of towers on a low plain opened over 500 m, not 60: the surface model's buildings came
    # down only to the streets between them within 60 m, and where no street within 60 m reaches the ground in a 30 m
    # model - Hong Kong's Wan Chai, Causeway Bay, Tsim Sha Tsui - the "ground" was the towers' lower floors: Hennessy
    # Road 33 m over the sea on reclaimed land 4-6 m over it, Lockhart Road 34, Electric Road 38, Percival Street 28. The
    # 500 m opening keeps every slope and takes away a rise narrower than 1 km. It is taken in only where all three hold:
    # towers stand there (buildings whose own data gives them 30 m or more: their bulk within 150 m - footprints by
    # heights, over the land - more than 2 m, all from 8 m); the 60 m opening stands 10 m or more over it (all from 16 m) -
    # a district's worth of towers, not a road's embankment; and the land under it lies low, under 30 m (all under 20) -
    # a coastal or river plain, where a rise of towers is not a hill. And by no more than 4 times the towers' bulk. A hill
    # with towers on it (Sao Paulo's old centre, Hong Kong's Mid-Levels) and a town whose towers came after its surface
    # model was flown (Dubai's: the model is its ground) keep their land as before. Central's core, its towers one rise
    # with the hill behind them in a 30 m model, keeps some 10-25 m of them)
    rep("  const S = tsz(ZD), lat = latOfMY(MY0 - S / 2), gm = g * Math.cos(lat * D2R), c = 2, r = Math.max(2, Math.round(60 / (gm * c))), sgc = 25 / (gm * c), E = Mg + c * (2 * r + Math.ceil(2.5 * sgc) + 3), NE = Math.ceil((512 + 2 * E) / c) + 1;",
        "  const S = tsz(ZD), lat = latOfMY(MY0 - S / 2), gm = g * Math.cos(lat * D2R), c = 2, r = Math.max(2, Math.round(60 / (gm * c))), r2 = Math.max(r + 1, Math.round(500 / (gm * c))), sgc = 25 / (gm * c), E = Mg + c * (2 * r2 + Math.ceil(2.5 * sgc) + 3), NE = Math.ceil((512 + 2 * E) / c) + 1; // (round 96: r2, and the margin for it)")
    rep("  const op = n91Gauss(n91Open(ext, NE, r), NE, sgc); // (round 92: smoothed)",
        "  const op = n91Gauss(n91Open(ext, NE, r), NE, sgc); // (round 92: smoothed)\n  const op2 = n91Gauss(n91Open(ext, NE, r2), NE, sgc); // (round 96: for districts of towers - see below)")
    rep("  const cov = new Uint8Array(NE * NE), xs = [];",
        "  const cov = new Uint8Array(NE * NE), hv = new Float32Array(NE * NE), xs = []; // (round 96: hv, the towers' heights)")
    rep("    for (const Fe of Bl.feats) for (const poly of polys(Fe)) { const rg = poly[0], n = rg.length / 2; let y0 = 1e9, y1 = -1e9; const P = new Float32Array(rg.length);",
        "    for (const Fe of Bl.feats) { const pq = props(Bl, Fe), Hk = pq.is_underground ? 0 : (pq.height || (pq.num_floors ? pq.num_floors * 3.1 + 1.2 : 0)), Hb = Hk >= 30 ? Math.min(Hk, 640) : 0; for (const poly of polys(Fe)) { const rg = poly[0], n = rg.length / 2; let y0 = 1e9, y1 = -1e9; const P = new Float32Array(rg.length);")
    rep("        xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let cx = Math.max(0, Math.ceil(xs[k])); cx <= Math.min(NE - 1, Math.floor(xs[k + 1])); cx++) cov[cy * NE + cx] = 1; } } }",
        "        xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let cx = Math.max(0, Math.ceil(xs[k])); cx <= Math.min(NE - 1, Math.floor(xs[k + 1])); cx++) { cov[cy * NE + cx] = 1; if (Hb > hv[cy * NE + cx]) hv[cy * NE + cx] = Hb; } } } } }")
    rep("    const t = clamp((sh - 0.06) / 0.16, 0, 1); dw[j * NE + i] = t * t * (3 - 2 * t); }",
        "    const t = clamp((sh - 0.06) / 0.16, 0, 1); dw[j * NE + i] = t * t * (3 - 2 * t); }\n  { const rv = Math.max(1, Math.round(150 / (gm * c))), SV = new Float64Array((NE + 1) * (NE + 1)); // (round 96: the towers' bulk within 150 m, and so the 500 m opening's share)\n    for (let j = 0; j < NE; j++) { let s = 0; for (let i = 0; i < NE; i++) { s += hv[j * NE + i]; SV[(j + 1) * (NE + 1) + i + 1] = SV[j * (NE + 1) + i + 1] + s; } }\n    const dl = new Float32Array(NE * NE); // (the lowering each cell asks for, smoothed over 80 m before it is taken: no step where the conditions change)\n    for (let j = 0; j < NE; j++) for (let i = 0; i < NE; i++) { const k = j * NE + i; if (!(op2[k] < op[k])) continue; const a0 = Math.max(0, i - rv), a1 = Math.min(NE, i + rv + 1), b0 = Math.max(0, j - rv), b1 = Math.min(NE, j + rv + 1), V = (SV[b1 * (NE + 1) + a1] - SV[b0 * (NE + 1) + a1] - SV[b1 * (NE + 1) + a0] + SV[b0 * (NE + 1) + a0]) / ((a1 - a0) * (b1 - b0)), X = op[k] - op2[k], ss = u => { const t = clamp(u, 0, 1); return t * t * (3 - 2 * t); }; dl[k] = ss((V - 2) / 6) * ss((X - 10) / 6) * ss((30 - op2[k]) / 10) * Math.min(X, 4 * V); }\n    const dg = n91Gauss(dl, NE, 80 / (gm * c)); for (let k = 0; k < NE * NE; k++) if (dg[k] > 0.01) op[k] -= Math.min(dg[k], Math.max(0, op[k] - op2[k])); }")

def ysplit(st, rep):
    # (a road split in two at a shallow angle, each branch from its own side of it: e96net.js, n96Ysplit - before the
    # junctions' areas are made, so they and everything drawn after take the branches where they now lie)
    rep("  // ---- each junction's area ----\n  for (const C of J) n91Area(M, C, ptE, hwE);",
        "  // ---- each junction's area ----\n  try { n96Ysplit(M, J, ptE, hwE); } catch (e) { r90Err(e); } // (round 96)\n  for (const C of J) n91Area(M, C, ptE, hwE);")

def popguard(st, rep):
    # (the land under the car swapped for a finer one: the car set back on it where it changed under a car on the land -
    # not left inside it to be thrown out, nor over the old one in the air. A node of the land is built while the car
    # drives; until it is, the physics has the finest one built over the point - at the start of Col de Turini, before
    # the land round the start was in, a zoom 9 one 115 m under the road. The test's autopilot ran off the road there,
    # the car fell towards that land, and when the land came in, 10 m over the falling car, it was thrown out of it at
    # 214 km/h and flew 600 m. Now, as a node comes in: where the land under the car is finer and has moved by 0.3 m or
    # more, and the car is on the land (not a road) and was on the old land (its body within 1.2 m of it) or is in the
    # new (under 0.6 m over it), it is set down on the new land as it stood, its speed over the ground and its wheels'
    # spin kept, none up or down)
    rep("      if (!n.ph) { const N1 = m.n + 1, h = new Float32Array(N1 * N1); for (let v = 0; v < N1 * N1; v++) h[v] = m.pos[v * 3 + 1]; n.hg = h; } else n.hg = n.ph;\n      this.stats.built++; this.gen = (this.gen || 0) + 1;",
        "      const pg = this.popPre(); // (round 96: the land under the car before - see popGuard)\n      if (!n.ph) { const N1 = m.n + 1, h = new Float32Array(N1 * N1); for (let v = 0; v < N1 * N1; v++) h[v] = m.pos[v * 3 + 1]; n.hg = h; } else n.hg = n.ph;\n      this.stats.built++; this.gen = (this.gen || 0) + 1; this.popGuard(pg);")
    rep("  show(n, v) { if (n.g) n.g.visible = v && n.st === 2; },",
        "  show(n, v) { if (n.g) n.g.visible = v && n.st === 2; },\n  // (round 96: the car set down on the land where a finer node came in under it - see r96.py, popguard)\n  popPre() { const c = typeof G !== 'undefined' ? G.car : null; if (!c || !(G.state === 'run' || G.state === 'countdown') || !G.T || !G.T.earth) return null; return { c, g: this.ground(c.x, c.z), z: this.gz }; },\n  popGuard(pg) { if (!pg || G.car !== pg.c) return; const c = pg.c, g = this.ground(c.x, c.z); if (this.gz <= pg.z || Math.abs(g - pg.g) < 0.3) return; const yb = c.yb || 0; if (!(yb - pg.g < 1.2 || yb < g + 0.6)) return;\n    this.surf(c.x, c.z, yb + 0.6); if (this.sk > 0) return; const om = (c.w || []).map(q => q.omega); try { settleCar(c, G.phys || G.spec, G.T); } catch (e) { return; } (c.w || []).forEach((q, i) => { if (om[i] != null) q.omega = om[i]; }); this.stats.pops = (this.stats.pops || 0) + 1; },")

def patch(st, rep):
    skip = set(os.environ.get('R96SKIP', '').split(',')) # (for tests only: parts left out)
    for f in (code, hooks, tunnels, lanes, covered, cuts, under, ground, ysplit, popguard):
        if f.__name__ not in skip: f(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 96 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
