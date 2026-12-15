# Round 92: the Earth without faults (claude/earth-everywhere-2026-12.md, round 92 part). Applied after patches/r91.py
# (stamp D91A -> D92A; the website's page from its round 91 one). Each replacement must match exactly once. Round 91's
# code in the page (patches/e91*.js) is changed here where it was wrong; round 92's own parts are in patches/e92*.js.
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

DBG = rd('e92dbg.js')
NET = rd('e92net.js')

def debug(st, rep):
    # (the tests' own worker messages)
    rep("// (and how its buildings' roofs were coloured:", DBG + "// (and how its buildings' roofs were coloured:")
    rep("msg.k === 'rough' ? n91RoughDbg(msg.x, msg.y) : msg.k === 'tile' ?", "msg.k === 'rough' ? n91RoughDbg(msg.x, msg.y) : msg.k === 'netAt' ? n92NetAt(msg) : msg.k === 'rawGrid' ? n92RawGrid(msg.x, msg.y, msg.n || 128) : msg.k === 'roadAt' ? n92RoadAt(msg) : msg.k === 'segsAt' ? n92SegsAt(msg) : msg.k === 'drops' ? n92Drops(msg) : msg.k === 'clearAt' ? n92ClearAt(msg) : msg.k === 'consAt' ? n92ConsAt(msg) : msg.k === 'tile' ?")

def heights(st, rep):
    if '</script>' in NET: raise SystemExit('a closing script tag inside the round 92 code')
    rep("// ---- a square's meshes and the physics' data for it ----", NET + "// ---- a square's meshes and the physics' data for it ----")
    # (grades a road can really have, each point bounded only within 60 m - n92Envelope)
    rep("const N91G = { motorway: 0.05, trunk: 0.06, primary: 0.08, secondary: 0.1, tertiary: 0.12 };",
        "const N91G = { motorway: 0.07, trunk: 0.09, primary: 0.12, secondary: 0.15, tertiary: 0.18 }; // (round 92: a road's real steepest)")
    rep("  const gOf = R => N91G[R.cls.replace('_link', '')] || (R.link ? 0.08 : 0.16);",
        "  const gOf = R => N92PATH.has(R.cls) ? 9 : N91G[R.cls.replace('_link', '')] || (R.link ? 0.1 : 0.25);")
    rep("const a = nid(R.i, k), b = nid(R.i, k + 1), d = (R.s[k + 1] - R.s[k]) / m * g; nodes[a].adj.push([b, d]); nodes[b].adj.push([a, d]); } }",
        "const a = nid(R.i, k), b = nid(R.i, k + 1), dd = R.s[k + 1] - R.s[k], d = dd / m * g; nodes[a].adj.push([b, dd, d]); nodes[b].adj.push([a, dd, d]); } }")
    rep("for (let i = 1; i < vs.length; i++) { nodes[vs[0]].adj.push([vs[i], 0]); nodes[vs[i]].adj.push([vs[0], 0]); } void cid; }",
        "for (let i = 1; i < vs.length; i++) { nodes[vs[0]].adj.push([vs[i], 0, 0]); nodes[vs[i]].adj.push([vs[0], 0, 0]); } void cid; }")
    rep("""  const env = sgn => { const D = new Float64Array(N), H = []; for (let v = 0; v < N; v++) { D[v] = sgn * val[v]; heapPush(H, D[v], v); } while (H.length) { const [d, v] = heapPop(H); if (d > D[v]) continue; for (const [w, len] of nodes[v].adj) { const nd = d + len; if (nd < D[w]) { D[w] = nd; heapPush(H, nd, w); } } } return D; };
  const U = env(1), L = env(-1);
  for (let v = 0; v < N; v++) { const q = nodes[v], R = roads[q.ri]; R.h[q.k] = (U[v] - L[v]) / 2; }""",
        """  const [U, Lo] = n92Envelope(M, nodes, val); // (round 92: within 60 m only)
  for (let v = 0; v < N; v++) { const q = nodes[v], R = roads[q.ri]; R.h[q.k] = (U[v] + Lo[v]) / 2; }""")
    # (a covered stretch is laid at grade only where it lies wholly in its own square: a tunnel running on into the next
    # square stays a tunnel in both; up to 220 m long where no road at grade or railway crosses over its middle - a road
    # under a building on pillars (Samil-daero under the Nakwon Arcade, 108 m, mapped as a tunnel a storey down) is at
    # grade, an underpass has something over it to pass under)
    rep("      if (L < 90 && cover < 4) for (let q = k; q < j; q++) R.kd[q] = 0;",
        "      let own = true; for (let q = k; q <= j; q++) if (R.x[q] < 0 || R.x[q] > M.F.W || R.z[q] < 0 || R.z[q] > M.F.W) { own = false; break; }\n      if (own && cover < 4 && (L < 90 || (L < 220 && !n92Crossed(M, R, k, j)))) for (let q = k; q < j; q++) R.kd[q] = 0; // (round 92: up to 220 m where nothing crosses over it)")
    # (the heights where roads leave the square, the same from both squares: n92Pins)
    rep("  try { n91Covered(M); n91Profile(M); } catch (e) { r90Err(e); }\n  structHeights(M);",
        "  try { n91Covered(M); n92Regrade(M); n91Profile(M); } catch (e) { r90Err(e); }\n  try { n92Clear(M); } catch (e) { r90Err(e); } // (round 92)\n  structHeights(M);\n  try { n92Pins(M); } catch (e) { r90Err(e); } // (round 92)")

def structs(st, rep):
    # (a bridge or tunnel whose ends are further apart in height than its steepest grade allows: before, its points
    # flipped between the bound from one end and the bound from the other, a saw of 3-4 m teeth along it - São Paulo's
    # viaducts; now such a point lies on the straight line between its ends)
    rep("    out[v] = clamp(h, lo, hi); }", "    out[v] = lo > hi ? (lin !== null ? lin : (lo + hi) / 2) : clamp(h, lo, hi); } // (round 92: a conflict, the line between its ends)")
    rep("out[v] = clamp(s / w, lo, hiE[v]); } }", "out[v] = lo > hiE[v] ? s / w : clamp(s / w, lo, hiE[v]); } }")
    # (a bridge's height over a road under it from that road's own height - which may dip under it now (n92Clear) - not
    # the land's; a structure's end at a connector held at the roads at grade there, not the land under it: a step where
    # the road's profile was not the land)
    rep("else req[v] = Math.max(g, r) + (atGradeUnder(q.x, q.z) ? 5.8 : 1.6) + 6.3 * (lev - 1); }",
        "else { const uh = n92UnderH(M, q.x, q.z); req[v] = (uh === null ? Math.max(g, r) + 1.6 : Math.max(Math.max(g, r) + 1.6, uh + 5.8)) + 6.3 * (lev - 1); } } /* (round 92) */")
    rep("const C = cons.get(cid); if (C && C.grade > 0) { const h = Sat(nodes[L[0]].x, nodes[L[0]].z);",
        "const C = cons.get(cid); if (C && C.grade > 0) { const hc = n92ConH(M, C), h = hc !== null ? hc : Sat(nodes[L[0]].x, nodes[L[0]].z); /* (round 92) */")

def anchors(st, rep):
    # (a piece of a segment placed along the whole of it by its pieces in the squares around: n92Place)
    rep("  const D = await transTile(tx, ty); if (!D) throw new Error('roads unavailable');",
        "  const D = await transTile(tx, ty); if (!D) throw new Error('roads unavailable');\n  let NB = null; try { NB = await n92Place(tx, ty, D, frameOf(tx, ty, kB).u); } catch (e) { NB = null; r90Err(e); } // (round 92)")
    rep("if (bd < 1.5) anc.push([c.at, bs, c.connector_id]); }\n      let s0 = null, Lf = null;",
        "if (bd < 1.5) anc.push([c.at, bs, c.connector_id]); }\n      if (/between/.test(sg.flags) || /between/.test(sg.lev)) { n92Ends(line, S, n, anc, sg.id); const ex = NB && NB.get(line); if (ex && new Set(anc.map(a => a[0])).size < 2) for (const a of ex) if (!anc.some(b => b[2] === a[2])) anc.push(a); } // (round 92)\n      let s0 = null, Lf = null;")

def ground(st, rep):
    # (the town's ground: the opening's flat squares - each the highest of the lowest within 60 m - smoothed over 25 m,
    # and the land never raised by it: a stair of flat squares with 3-8 m steps between them before)
    rep("c = 2, r = Math.max(2, Math.round(60 / (gm * c))), E = Mg + c * (2 * r + 2),",
        "c = 2, r = Math.max(2, Math.round(60 / (gm * c))), sgc = 25 / (gm * c), E = Mg + c * (2 * r + Math.ceil(2.5 * sgc) + 3),")
    rep("  const op = n91Open(ext, NE, r);", "  const op = n91Gauss(n91Open(ext, NE, r), NE, sgc); // (round 92: smoothed)")
    # (and taken whole where buildings stand thick - the street canyons' dips raised to it as well, no pits - each point of
    # the square's own grid set to it, not by the cells' difference: that left every building's edge finer than a cell,
    # spikes of 10 m)
    rep("""  for (let j = 0; j < NE; j++) for (let i = 0; i < NE; i++) { const d = ext[j * NE + i] - op[j * NE + i]; if (!(d > 0.05)) continue;
    const a0 = Math.max(0, i - rc), a1 = Math.min(NE, i + rc + 1), b0 = Math.max(0, j - rc), b1 = Math.min(NE, j + rc + 1), sh = (SA[b1 * (NE + 1) + a1] - SA[b0 * (NE + 1) + a1] - SA[b1 * (NE + 1) + a0] + SA[b0 * (NE + 1) + a0]) / ((a1 - a0) * (b1 - b0));
    const t = clamp((sh - 0.06) / 0.16, 0, 1); dw[j * NE + i] = t * t * (3 - 2 * t) * d; }
  let nw = 0, dmax = 0;
  for (let j = 0; j < N; j++) { const fj = (j - Mg + E) / c, j0 = Math.min(NE - 2, Math.floor(fj)), v = fj - j0;
    for (let i = 0; i < N; i++) { const fi = (i - Mg + E) / c, i0 = Math.min(NE - 2, Math.floor(fi)), u = fi - i0, o = j0 * NE + i0;
      const d = (dw[o] * (1 - u) + dw[o + 1] * u) * (1 - v) + (dw[o + NE] * (1 - u) + dw[o + NE + 1] * u) * v; if (d > 0.01) { raw[j * N + i] -= d; nw++; if (d > dmax) dmax = d; } } }""",
        """  for (let j = 0; j < NE; j++) for (let i = 0; i < NE; i++) { // (round 92: each cell's share, the weight alone)
    const a0 = Math.max(0, i - rc), a1 = Math.min(NE, i + rc + 1), b0 = Math.max(0, j - rc), b1 = Math.min(NE, j + rc + 1), sh = (SA[b1 * (NE + 1) + a1] - SA[b0 * (NE + 1) + a1] - SA[b1 * (NE + 1) + a0] + SA[b0 * (NE + 1) + a0]) / ((a1 - a0) * (b1 - b0));
    const t = clamp((sh - 0.06) / 0.16, 0, 1); dw[j * NE + i] = t * t * (3 - 2 * t); }
  let nw = 0, dmax = 0; const bl = (A, o, u, v) => (A[o] * (1 - u) + A[o + 1] * u) * (1 - v) + (A[o + NE] * (1 - u) + A[o + NE + 1] * u) * v;
  for (let j = 0; j < N; j++) { const fj = (j - Mg + E) / c, j0 = Math.min(NE - 2, Math.floor(fj)), v = fj - j0;
    for (let i = 0; i < N; i++) { const fi = (i - Mg + E) / c, i0 = Math.min(NE - 2, Math.floor(fi)), u = fi - i0, o = j0 * NE + i0, w = bl(dw, o, u, v); if (!(w > 0.001)) continue;
      const d = w * (raw[j * N + i] - bl(op, o, u, v)); raw[j * N + i] -= d; nw++; if (d > dmax) dmax = d; } }""")

def grading(st, rep):
    # (every road near a point of land has its say: n92Bounds)
    rep("    else { const E = n91Edge(M, lx, lz, reach); if (E) { if (E.d <= flat) h = E.y - 0.03; else { const dev = (E.d - flat) / m * k; h = clamp(h, E.y - dev, E.y + dev); } }",
        "    else { const B = n92Bounds(M, lx, lz, reach, flat, k), E = B && B.near; if (E) { if (E.d <= flat) h = E.y - 0.03; else { const dev = (E.d - flat) / m * k; h = clamp(h, E.y - dev, E.y + dev); } h = Math.min(h, B.hi); } // (round 92: every road near)")
    # (a low deck's sides graded to too)
    rep("for (let i = 0; i + 1 < e.rows.length; i++) { if (e.rows[i].kd || e.rows[i + 1].kd) continue; for (const c of [0, lc]) addE(P3(e.rows[i].row[c]), P3(e.rows[i + 1].row[c])); } }",
        "for (let i = 0; i + 1 < e.rows.length; i++) { const k1 = e.rows[i].kd, k2 = e.rows[i + 1].kd; if (k1 === 2 || k2 === 2) continue; for (const c of [0, lc]) { const A = P3(e.rows[i].row[c]), B = P3(e.rows[i + 1].row[c]); if ((k1 || k2) && !(n92LowDeck(M, A) && n92LowDeck(M, B))) continue; addE(A, B); } } } // (round 92: low decks too)")

    # (land under two surfaces at grade a storey apart - a road at grade run on under a junction or a road over it, the
    # data's structure ending short of it (the lower quay under Pont d'Arcole's end): graded to the lower, the upper left
    # standing over it as a deck; before, the land rose to the upper and buried the lower road 4-6 m deep)
    rep("const h = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (best === null || h > best) best = h; }\n  return best; }",
        "const h = w1 * T[q + 1] + w2 * T[q + 4] + w3 * T[q + 7]; if (best === null || h > best) best = h; if (lo === null || h < lo) lo = h; }\n  return best !== null && best - lo > 1.5 ? lo : best; } // (round 92)")
    rep("  const T = I.T.a, K = I.K.a; let best = null;\n  for (const o of L) { const k = K[o]; if (k === 1 || k === 2) continue;",
        "  const T = I.T.a, K = I.K.a; let best = null, lo = null;\n  for (const o of L) { const k = K[o]; if (k === 1 || k === 2) continue;")

    # (a crack of a few centimetres between a junction's pieces - its corners' fans not quite meeting - bridged: a point
    # within 15 cm of a triangle is on it, where nothing holds it outright. On an elevated junction a wheel on the crack
    # fell through to the land 11 m below - Mumbai's Santa Cruz-Chembur flyover junction)
    rep("""      const w1 = ((bz - cz) * (lx - cx) + (cx - bx) * (lz - cz)) / d, w2 = ((cz - az) * (lx - cx) + (ax - cx) * (lz - cz)) / d, w3 = 1 - w1 - w2; if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue;
      const h = w1 * T[o + 1] + w2 * T[o + 4] + w3 * T[o + 7]; if (h <= lim && h > best) { best = h; this.rk = i; } }
    return best;""",
        """      const w1 = ((bz - cz) * (lx - cx) + (cx - bx) * (lz - cz)) / d, w2 = ((cz - az) * (lx - cx) + (ax - cx) * (lz - cz)) / d, w3 = 1 - w1 - w2;
      if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) { if (best === -1e9 && w1 > -2 && w2 > -2 && w3 > -2) { const ad = Math.abs(d), ep = -0.15 * t.isc; // (round 92)
          if (w1 * ad / Math.hypot(bx - cx, bz - cz) > ep && w2 * ad / Math.hypot(cx - ax, cz - az) > ep && w3 * ad / Math.hypot(ax - bx, az - bz) > ep) { const v1 = Math.max(0, w1), v2 = Math.max(0, w2), v3 = Math.max(0, w3), vs = v1 + v2 + v3 || 1, h = (v1 * T[o + 1] + v2 * T[o + 4] + v3 * T[o + 7]) / vs; if (h <= lim && h > nh) { nh = h; ni = i; } } }
        continue; }
      const h = w1 * T[o + 1] + w2 * T[o + 4] + w3 * T[o + 7]; if (h <= lim && h > best) { best = h; this.rk = i; } }
    if (best === -1e9 && ni >= 0) { best = nh; this.rk = ni; }
    return best;""")
    rep("    const c = b * G.NC + a, T = P.tri; let best = -1e9;\n    for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const i = G.items[q], o = i * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;",
        "    const c = b * G.NC + a, T = P.tri; let best = -1e9, nh = -1e9, ni = -1;\n    for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const i = G.items[q], o = i * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;")

def tunnels(st, rep):
    # (a tunnel's wall none where another road runs on beside it at its height - two one-way tubes mapped closer than
    # their widths stood each in the other's lane - as a bridge's parapet already is)
    rep("      for (const [c, sg] of [[0, 1], [2, -1]]) { const p = A[c], q = B[c], pO = [p[0] + nx[k] * sg * wO, p[2] + nz[k] * sg * wO], qO = [q[0] + nx[k + 1] * sg * wO, q[2] + nz[k + 1] * sg * wO];",
        "      for (const [c, sg] of [[0, 1], [2, -1]]) { const p = A[c], q = B[c], pO = [p[0] + nx[k] * sg * wO, p[2] + nz[k] * sg * wO], qO = [q[0] + nx[k + 1] * sg * wO, q[2] + nz[k + 1] * sg * wO];\n        if (otherRoad((p[0] + q[0]) / 2 + nx[k] * sg * 1.2 * m, (p[2] + q[2]) / 2 + nz[k] * sg * 1.2 * m, (ya + yb) / 2, R.i)) continue; // (round 92)")

def piers(st, rep):
    # (a pier only where its whole footprint - corners, sides and middle - stands clear of the roads under the bridge;
    # before, only its middle was looked at, and a pier 6 m wide in a median stood in the lanes either side of it)
    rep("        if (y - 1.4 - g > 2.2 && !onRoad(x, z, g)) { const w = Math.min(R.hw * 0.55, 3.2 * m), d = 0.8 * m,",
        "        const wP = Math.min(R.hw * 0.55, 3.2 * m), dP = 0.8 * m, hxP = nx[k] * wP, hzP = nz[k] * wP, fxP = nz[k] * dP, fzP = -nx[k] * dP; // (round 92)\n        if (y - 1.4 - g > 2.2 && ![[0, 0], [-1, -1], [1, -1], [1, 1], [-1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]].some(([a, b]) => onRoad(x + hxP * a + fxP * b, z + hzP * a + fzP * b, g))) { const w = Math.min(R.hw * 0.55, 3.2 * m), d = 0.8 * m,")

def walls(st, rep):
    # (a wall cut back off any road surface between its foot and its top - a passage through a house is a tunnel in the
    # data, and the house's walls stood across it; a bridge high over a wall leaves it be)
    rep("const t = i / n, on = i < n && n91GradeY(M, ax + (bx - ax) * (t + 0.5 / n), az + (bz - az) * (t + 0.5 / n)) !== null;",
        "const t = i / n, yq = i < n ? n91Y(M, ax + (bx - ax) * (t + 0.5 / n), az + (bz - az) * (t + 0.5 / n), y1) : null, on = yq !== null && yq > y0 - 3; // (round 92: any surface in its height)")

def network(st, rep):
    # (a connector's ends at different levels part: n92Levels)
    rep("""      for (const [cid, end] of [[a.cid, 0], [b.cid, 1]]) { if (!cid) continue; let N = nodes.get(cid); if (!N) { const C = M.cons.get(cid); nodes.set(cid, N = { cid, x: C.x, z: C.z, ends: [], cl: -1 }); } N.ends.push({ e, end }); } } }
  // (an edge's point d along it from one end, facing away from that end)""",
        """      for (const [cid, end] of [[a.cid, 0], [b.cid, 1]]) { if (!cid) continue; let N = nodes.get(cid); if (!N) { const C = M.cons.get(cid); nodes.set(cid, N = { cid, x: C.x, z: C.z, ends: [], cl: -1 }); } N.ends.push({ e, end }); } } }
  n92Levels(nodes); // (round 92)
  // (an edge's point d along it from one end, facing away from that end)""")
    # (junctions joined only over a short edge at grade and level; a junction swallows only such an edge)
    rep("if (!A.jn || !B.jn) continue; const lim = Math.min(N91.mergeMax * m, N91.merge * (maxHw(A) + maxHw(B)) + 4 * m); if (e.L < lim) par.set(find(e.a), find(e.b)); }",
        "if (!A.jn || !B.jn || !n92Flat(e)) continue; const lim = Math.min(N91.mergeMax * m, N91.merge * (maxHw(A) + maxHw(B)) + 4 * m); if (e.L < lim) par.set(find(e.a), find(e.b)); }")
    rep("if (other && inC.has(other) && e.L < N91.mergeMax * m && (C.nodes.length > 1 || e.L < 2 * maxHw(N))) {",
        "if (other && inC.has(other) && e.L < N91.mergeMax * m && (C.nodes.length > 1 || e.L < 2 * maxHw(N)) && n92Flat(e)) {")

def patch(st, rep):
    heights(st, rep)
    structs(st, rep)
    anchors(st, rep)
    ground(st, rep)
    grading(st, rep)
    tunnels(st, rep)
    piers(st, rep)
    walls(st, rep)
    network(st, rep)
    debug(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 92 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
