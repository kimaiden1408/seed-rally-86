# Round 51: one road round a circuit's lap, the road found smoothly under the wheels, and the tyres kept from feeling
# the world jump. A circuit's lap was laid as an open line whose last point is its first: its crossfall, roughness and
# the noise in its surface were worked out as if its ends were apart, so where the lap closes (20 m before the line)
# the road stepped by up to 16-27 cm at its edges; and the road's frame was taken stretch by stretch as straight, so a
# place off the road's line jumped along it at each point of a bend, the road's height and crossfall under the wheels
# with it. Both made the ground under a wheel jump within one 4 ms step, which the flexible-ring tyre turned into a
# load of hundreds of kN: the wheel flung up into its bump stop, read as a landing - punctures, broken suspension, a
# wheel torn off. The patch: the lap's surface worked out round the lap (rw loop), the road's frame turned smoothly
# along each stretch (locate, rwSegAt), and each tyre's ground held continuous where the world itself seems to jump
# (FT_JT). Applied to the round 50 builds (core: patch); the ring's module (the website's core and the artifact's
# ft51.js, from ft25.js: patch_ring). Each replacement must match exactly the stated number of times.
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
T51 = lambda f: open(os.path.join(HERE, 't51', f), encoding='utf-8').read()

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:90]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    def cut(start, end, new):
        s = st['s']; a = s.find(start)
        if a < 0 or s.count(start) != 1: raise SystemExit(f'{path}: cut start {start[:80]!r} found {s.count(start)}')
        b = s.find(end, a)
        if b < 0: raise SystemExit(f'{path}: cut end {end[:80]!r} not found')
        st['s'] = s[:a] + new + s[b:]; st['n'] += 1
    return st, rep, cut

def ring(rep):
    # ---- the ring's step: its forces averaged over the whole step ----
    rep("  const T = O.T || 1; for (let m = 0; m < 3; m++) { O.F[m] /= T; O.M[m] /= T; }",
        "  // (round 51: averaged over the whole step, as the car applies them for the whole step - before, over the sub-steps the\n"
        "  // tyre touched in, so a tyre touching down in the last of two to four (a wheel turning faster than FT_DTH a step: about\n"
        "  // 170 km/h and over) pushed that many times as hard as it did)\n"
        "  const T = dt; for (let m = 0; m < 3; m++) { O.F[m] /= T; O.M[m] /= T; }")
    rep("const pw = O.Pc[j] / (O.T || dt);", "const pw = O.Pc[j] / dt;")
    # ---- the ring's ground held continuous: a jump of the world under the patch taken out, eased in over FT_JT ----
    rep("let ns = 0; const LP = T.loop ? T.pts.length - 1 : 0, i0 = info.i, reach = R + 0.45;", "let ns = 0; const LP = colLP(T), i0 = info.i, reach = R + 0.45;")  # (the solids under the tyre, round a circuit's lap's close)
    rep("function ftGround(T, info, c, G, x0, z0, hx, hz, half, yC, back, ahead, yb, R) {",
        "function ftGround(T, info, c, G, x0, z0, hx, hz, half, yC, back, ahead, yb, R, dt) {")
    rep("for (let i = 0; i < n; i++) { const xi = -back + i * dx, x = x0 + xi * hx + zl * lx, z = z0 + xi * hz + zl * lz; worldInfoTo(info, c, x, z, q); Y[L * n + i] = surfaceY(T, q.wi, x, z, yC, sc); } }",
        "for (let i = 0; i < n; i++) { const xi = -back + i * dx, x = x0 + xi * hx + zl * lx, z = z0 + xi * hz + zl * lz; worldInfoTo(info, c, x, z, q); Y[L * n + i] = surfaceY(T, q.wi, x, z, yC, sc); } }\n"
        "  // (round 51) The world does not move: where the ground at the same places under the tyre is found higher or lower than\n"
        "  // it was a step ago - the car found on another part of the road whose surface does not meet this one's - the tyre is\n"
        "  // not handed the jump within one step (the ring turns a sudden 10-16 cm into a few hundred kN, flinging the wheel into\n"
        "  // its bump stop): the jump is taken out, the median of the changes at the places this step's ground shares with the\n"
        "  // last's, and eased back in over FT_JT. Ground as the car drives onto it - a kerb, a step, a pothole - is new ground,\n"
        "  // not a change at the same place, and is felt as it is\n"
        "  const J = G.J || (G.J = { on: 0, ft: null, T: null, ox: 0, oz: 0, hx: 0, hz: 0, x0: 0, dx: 0, dz: 0, n: 0, y: new Float64Array(3 * FT_GL), off: 0, d: [] });\n"
        "  if (J.on && J.T === T && dt > 0 && (x0 - J.ox) * (x0 - J.ox) + (z0 - J.oz) * (z0 - J.oz) < 1) { J.off *= Math.exp(-dt / FT_JT); const D = J.d; D.length = 0;\n"
        "    for (let L = 0; L < 3; L++) { const zl = (L - 1) * half; for (let i = 0; i < n; i++) { const xi = -back + i * dx, x = x0 + xi * hx + zl * lx, z = z0 + xi * hz + zl * lz, ux = x - J.ox, uz = z - J.oz, xo = (ux * J.hx + uz * J.hz - J.x0) / J.dx, ze = (ux * J.hz - uz * J.hx) / J.dz;\n"
        "        if (!(xo >= 0 && xo <= J.n - 1) || Math.abs(ze - (L - 1)) > 0.25) continue; const io = Math.min(J.n - 2, xo | 0), t = xo - io; D.push(Y[L * n + i] - (J.y[L * J.n + io] * (1 - t) + J.y[L * J.n + io + 1] * t)); } }\n"
        "    if (D.length >= 6) { D.sort((a, b) => a - b); const m = D[D.length >> 1]; if (Math.abs(m) > FT_JMIN) J.off -= m; } }\n"
        "  else J.off = 0;\n"
        "  J.on = 1; J.T = T; J.ox = x0; J.oz = z0; J.hx = hx; J.hz = hz; J.x0 = -back; J.dx = dx; J.dz = half; J.n = n; for (let k = 0; k < 3 * n; k++) J.y[k] = Y[k];\n"
        "  if (J.off) for (let k = 0; k < 3 * n; k++) Y[k] += J.off;")
    rep("  ftGround(X.T, X.info, X.c, Z.G, q[0], q[2], X.hx, X.hz, 0.62 * TB.bt, C[1], lc + Math.max(0, -vh * dt), lc + Math.max(0, vh * dt), C[1] - R0, R0);",
        "  { const GJ = Z.G.J; if (GJ && (GJ.ft !== ft || GJ.T !== X.T)) GJ.on = 0; } // (round 51: a ring started afresh, or another stage: no ground of its own a step ago)\n"
        "  ftGround(X.T, X.info, X.c, Z.G, q[0], q[2], X.hx, X.hz, 0.62 * TB.bt, C[1], lc + Math.max(0, -vh * dt), lc + Math.max(0, vh * dt), C[1] - R0, R0, dt); Z.G.J.ft = ft;")

def patch(path, stamp_old, stamp_new):
    st, rep, cut = mk(open(path, encoding='utf-8').read(), path)
    rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")
    # (pages whose circuits close on one road and find the road smoothly race only each other)
    rep("const MP_V = 11,", "const MP_V = 12,")
    # ==== the road found smoothly: locate (rwSegAt), and on a road laid before (rwShareLoc) ====
    cut("// ---- track queries ----\nfunction locate(T, x, z, hint) {", "\n// ---- watercourses", T51('locate.js'))
    cut("// (a car on a later pass's point: on the earlier road it lies on", "// (the side roads at the course's junctions", T51('share.js'))
    rep("  wi.dist = info.dist + ox * info._sh + oz * info._ch;",
        "  let dd = info.dist + ox * info._sh + oz * info._ch; if (info.L) { dd %= info.L; if (dd < 0) dd += info.L; } wi.dist = dd; // (round 51: round a circuit's lap)\n ")
    # ==== a circuit's lap: one road round (its surface found round the lap, its last point its first) ====
    rep("  const P = T.pts, N = P.length; const f = clamp(s / STEP, 0, N - 1.0001); const i = Math.floor(f), t = f - i;\n  const y0 = P[i].y, y1 = P[i + 1].y; const m0 = (y1 - P[Math.max(0, i - 1)].y) / (i > 0 ? 2 : 1),",
        "  const P = T.pts, N = P.length, LM = T.rwLoopM; if (LM) { const Lp = LM * STEP; s %= Lp; if (s < 0) s += Lp; } // (round 51: round a circuit's lap)\n"
        "  const f = clamp(s / STEP, 0, N - 1.0001); const i = Math.floor(f), t = f - i;\n  const y0 = P[i].y, y1 = P[i + 1].y; const m0 = (y1 - P[i > 0 ? i - 1 : LM ? LM - 1 : 0].y) / (i > 0 || LM ? 2 : 1),")
    rep("function bankAt(T, s) { const B = T.bank; if (!B) return 0; const f = clamp(s / STEP, 0, B.length - 1.0001)",
        "function bankAt(T, s) { const B = T.bank; if (!B) return 0; if (T.rwLoopM) s = rwLoopS(T, s); const f = clamp(s / STEP, 0, B.length - 1.0001)")
    rep("  const A = T.amp; if (!A) return 0; const f = clamp(s / STEP, 0, A.length - 1.0001); const i = Math.floor(f); const amp = A[i] + (A[i + 1] - A[i]) * (f - i);",
        "  const A = T.amp; if (!A) return 0; if (T.rwLoopM) s = rwLoopS(T, s); const f = clamp(s / STEP, 0, A.length - 1.0001); const i = Math.floor(f); const amp = A[i] + (A[i + 1] - A[i]) * (f - i);")
    rep("const ak = amp * (0.75 + 0.5 * vnoise(s / 350, 1.7, ns + 9)), along = ((vnoise(s / 23, 4.5, ns + 2) - 0.5) * 0.16 + (vnoise(s / 7, 0.5, ns) - 0.5) * 0.09) * ROADUN.long;",
        "const ak = amp * (0.75 + 0.5 * rwVn(T, s, 350, 1.7, ns + 9)), along = ((rwVn(T, s, 23, 4.5, ns + 2) - 0.5) * 0.16 + (rwVn(T, s, 7, 0.5, ns) - 0.5) * 0.09) * ROADUN.long; // (round 51: see rwVn)")
    rep("  const P = T.prof || roadProfile(T), D = sm ? P.LP : P.L, ds = sm ? ROADUN.ds * 4 : ROADUN.ds, f = clamp(s / ds, 0, D[0].length - 1.001)",
        "  if (T.rwLoopM) s = rwLoopS(T, s); const P = T.prof || roadProfile(T), D = sm ? P.LP : P.L, ds = sm ? ROADUN.ds * 4 : ROADUN.ds, f = clamp(s / ds, 0, D[0].length - 1.001)")
    rep("  const KB = T.rwKb, f = s / STEP, i = f | 0; if (i < 0 || i + 1 >= KB.n) return 0;",
        "  if (T.rwLoopM) s = rwLoopS(T, s); const KB = T.rwKb, f = s / STEP, i = f | 0; if (i < 0 || i + 1 >= KB.n) return 0;")
    rep("function feshHole(T, s, lat) { const F = T.feshA; if (!F) return 0;",
        "function feshHole(T, s, lat) { const F = T.feshA; if (!F) return 0; if (T.rwLoopM) s = rwLoopS(T, s);")
    # (the profiled unevenness: on a lap, its first RW_LOOPD metres eased from what it is a lap on, so it is one round)
    rep("let c = 0; const e = [0, 0, 0]; for (let k = 0; k < n; k++) { c = rho * c + q * gs(); for (let j = 0; j < 3; j++) { e[j] = rho * e[j] + q * gs(); L[j][k] = sh * c + sh2 * e[j]; } }",
        "let c = 0; const e = [0, 0, 0]; for (let k = 0; k < n; k++) { c = rho * c + q * gs(); for (let j = 0; j < 3; j++) { e[j] = rho * e[j] + q * gs(); L[j][k] = sh * c + sh2 * e[j]; } }\n"
        "  if (T.rwLoopM) { const nL = Math.round(T.rwLoopM * STEP / ROADUN.ds), nD = Math.min(Math.round(RW_LOOPD / ROADUN.ds), nL >> 1); if (nL + nD < n) for (const A of L) for (let k = 0; k < nD; k++) { const w = smooth(0, nD, k); A[k] = A[k] * w + A[k + nL] * (1 - w); } } // (round 51: a circuit's lap)")
    rep("  for (let i = a0; i < a1 && !T.loop; i++) { const p = P[i]; if (p.tag === 'bridge' || p.tag === 'deck'",
        "  for (let i = a0; i < (T.rwLoopM ? Math.min(a1, T.rwLoopM - 2) : a1) && !T.loop; i++) { const p = P[i]; if (T.rwLoopM && i < 2) continue; if (p.tag === 'bridge' || p.tag === 'deck'")
    rep("  const addZ = (s0, s1, amp) => { if (s1 - s0 < 8) return;",
        "  const addZ = (s0, s1, amp) => { if (s1 - s0 < 8 || (T.rwLoopM && (s0 < 4 || s1 > T.rwLoopM * STEP - 4))) return; /* (round 51: none across a lap's close) */")
    rep("  for (let i = a0 + 20; i < a1 - 5 && !T.loop; i++) {",
        "  for (let i = a0 + 20; i < (T.rwLoopM ? Math.min(a1, T.rwLoopM) : a1) - 5 && !T.loop; i++) {")
    # (laying the lap: its crossfall, its crown and its roughness worked out round it)
    rep("  const N = pts.length; let y = new Float64Array(N);",
        "  const N = pts.length; let y = new Float64Array(N);\n"
        "  const RLP = RWL && RWL.kind === 'loop' ? N - 1 : 0, wrp = j => RLP ? ((j % RLP) + RLP) % RLP : clamp(j, 0, N - 1); // (round 51: a circuit's lap - its points round it, the last its first)")
    rep("  for (let i = 0; i < N; i++) { const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1); kap[i] = wrapAngle(pts[b].h - pts[a].h) / ((b - a) * STEP); }",
        "  for (let i = 0; i < N; i++) { const a = RLP ? wrp(i - 1) : Math.max(0, i - 1), b = RLP ? wrp(i + 1) : Math.min(N - 1, i + 1); kap[i] = wrapAngle(pts[b].h - pts[a].h) / ((RLP ? 2 : b - a) * STEP); }")
    rep("  const kav = new Float32Array(N); for (let i = 0; i < N; i++) { let sm = 0, n = 0; for (let j = Math.max(0, i - 6); j <= Math.min(N - 1, i + 6); j++) { sm += kap[j]; n++; } kav[i] = sm / n; }",
        "  const kav = new Float32Array(N); for (let i = 0; i < N; i++) { let sm = 0, n = 0; for (let j = RLP ? i - 6 : Math.max(0, i - 6); j <= (RLP ? i + 6 : Math.min(N - 1, i + 6)); j++) { sm += kap[wrp(j)]; n++; } kav[i] = sm / n; }")
    rep("    if (RWL) rwBankRaw({ pack: RWP.pack, CL: RWL.CL, pts, N, kav, raw });",
        "    if (RWL) rwBankRaw({ pack: RWP.pack, CL: RWL.CL, pts, N, kav, raw, loop: RLP });")
    rep("    for (let i = 0; i < N; i++) { const rr = RWL && pts[i].rwxs ? 6 : 12; let sm = 0, wt = 0; for (let j = Math.max(0, i - rr); j <= Math.min(N - 1, i + rr); j++) { const q = rr + 1 - Math.abs(j - i); sm += raw[j] * q; wt += q; }",
        "    for (let i = 0; i < N; i++) { const rr = RWL && pts[i].rwxs ? 6 : 12; let sm = 0, wt = 0; for (let j = RLP ? i - rr : Math.max(0, i - rr); j <= (RLP ? i + rr : Math.min(N - 1, i + rr)); j++) { const q = rr + 1 - Math.abs(j - i); sm += raw[wrp(j)] * q; wt += q; }")
    rep("    if (RWL) rwBankRate(RWP.pack, pts, bank, N);", "    if (RWL) rwBankRate(RWP.pack, pts, bank, N, RLP);")
    rep("    const fd = new Float32Array(N).fill(1e9); for (let i = 0; i < N; i++) if (flat(pts[i])) fd[i] = 0; for (let i = 1; i < N; i++) fd[i] = Math.min(fd[i], fd[i - 1] + 1); for (let i = N - 2; i >= 0; i--) fd[i] = Math.min(fd[i], fd[i + 1] + 1);",
        "    const fd = new Float32Array(N).fill(1e9); for (let i = 0; i < N; i++) if (flat(pts[i])) fd[i] = 0; for (let i = 1; i < N; i++) fd[i] = Math.min(fd[i], fd[i - 1] + 1); for (let i = N - 2; i >= 0; i--) fd[i] = Math.min(fd[i], fd[i + 1] + 1);\n"
        "    if (RLP) { for (let q = 1; q < 2 * RLP; q++) { const i = q % RLP; fd[i] = Math.min(fd[i], fd[(q - 1) % RLP] + 1); } for (let q = 2 * RLP - 2; q >= 0; q--) { const i = q % RLP; fd[i] = Math.min(fd[i], fd[(q + 1) % RLP] + 1); } fd[RLP] = fd[0]; }")
    rep("    for (let i = 0; i < N; i++) bank[i] *= smooth(0, 8, fd[i]) * (XS.bank ? 1 : 0); }",
        "    for (let i = 0; i < N; i++) bank[i] *= smooth(0, 8, fd[i]) * (XS.bank ? 1 : 0); if (RLP) bank[RLP] = bank[0]; }")
    rep("hw = p.w / 2, wear = 0.65 + 0.6 * vnoise(i * STEP / 150, 8.3, nseed + 213);",
        "hw = p.w / 2, s51 = i * STEP, w51 = RLP && s51 < RW_LOOPD ? smooth(0, RW_LOOPD, s51) : 1, wear = 0.65 + 0.6 * (w51 >= 1 ? vnoise(s51 / 150, 8.3, nseed + 213) : w51 * vnoise(s51 / 150, 8.3, nseed + 213) + (1 - w51) * vnoise((s51 + RLP * STEP) / 150, 8.3, nseed + 213));")
    rep("crownR[i] = sealed ? 1 : 0; }", "crownR[i] = sealed ? 1 : 0; }\n  if (RLP) { crown[RLP] = crown[0]; crownR[RLP] = crownR[0]; }")
    rep("for (let k = -6; k <= 6; k++) { const j = clamp(i + k, 0, N - 1); sm += raw[j]; n++; } amp[i] = pts[i].surf === 'ice' ? 0 : Math.min(raw[i] + 0.25, sm / n); }\n  for (let i = 0; i < Math.min(N, startIdx + 6); i++) amp[i] *= i / (startIdx + 6);",
        "for (let k = -6; k <= 6; k++) { const j = wrp(i + k); sm += raw[j]; n++; } amp[i] = pts[i].surf === 'ice' ? 0 : Math.min(raw[i] + 0.25, sm / n); }\n"
        "  if (RLP) amp[RLP] = amp[0]; else for (let i = 0; i < Math.min(N, startIdx + 6); i++) amp[i] *= i / (startIdx + 6); // (a circuit's lap has no start to come off: round 51)")
    # (the walls and boxes by the road, and the solids, found round the lap's close)
    rep("  for (const b of boxes) { b.sl = slabFrom(b.q); b.t0 = b.t1 = b.top; for (let k = Math.max(0, b.i - 5); k <= Math.min(N - 1, b.i + 5); k++) (boxAt[k] || (boxAt[k] = [])).push(b); }",
        "  for (const b of boxes) { b.sl = slabFrom(b.q); b.t0 = b.t1 = b.top; if (RLP) { if (b.i >= RLP) b.i -= RLP; for (let k = b.i - 5; k <= b.i + 5; k++) { const L = boxAt[wrp(k)] || (boxAt[wrp(k)] = []); if (!L.includes(b)) L.push(b); } continue; } for (let k = Math.max(0, b.i - 5); k <= Math.min(N - 1, b.i + 5); k++) (boxAt[k] || (boxAt[k] = [])).push(b); }")
    rep("  const colAt = new Array(N); for (let i = 0; i < N; i++) colAt[i] = null;",
        "  if (RLP) for (const c of colliders) if (c.i >= RLP) c.i -= RLP; // (round 51: the lap's last point is its first)\n"
        "  const colAt = new Array(N); for (let i = 0; i < N; i++) colAt[i] = null;")
    rep("  rwKerbs(T); // (a circuit's kerbs: see rw_race)",
        "  if (L.kind === 'loop') { T.rwLoopM = L.cN - 1; T.rwLoopL = T.rwLoopM * STEP; } // (round 51: a circuit's lap, one road round: see locate)\n"
        "  rwKerbs(T); // (a circuit's kerbs: see rw_race)")
    rep("  const k75 = new Float32Array(N); { const cs = new Float64Array(N + 1); for (let i = 0; i < N; i++) cs[i + 1] = cs[i] + kav[i]; for (let i = 0; i < N; i++) { const a = Math.max(0, i - 37), b = Math.min(N - 1, i + 37); k75[i] = (cs[b + 1] - cs[a]) / (b - a + 1); } }",
        "  const k75 = new Float32Array(N), LP = o.loop || 0, wp = j => LP ? ((j % LP) + LP) % LP : j; { const cs = new Float64Array(N + 1); for (let i = 0; i < N; i++) cs[i + 1] = cs[i] + kav[i]; for (let i = 0; i < N; i++) { if (LP) { let s = 0; for (let j = i - 37; j <= i + 37; j++) s += kav[wp(j)]; k75[i] = s / 75; continue; } const a = Math.max(0, i - 37), b = Math.min(N - 1, i + 37); k75[i] = (cs[b + 1] - cs[a]) / (b - a + 1); } } // (round 51: round a circuit's lap)")
    rep("  const md = new Float32Array(N).fill(NaN); for (let i = 0; i < N; i++) { const v = []; for (let j = Math.max(0, i - 2); j <= Math.min(N - 1, i + 2); j++) if (meas[j] === meas[j]) v.push(meas[j]);",
        "  const md = new Float32Array(N).fill(NaN); for (let i = 0; i < N; i++) { const v = []; for (let j0 = LP ? i - 2 : Math.max(0, i - 2); j0 <= (LP ? i + 2 : Math.min(N - 1, i + 2)); j0++) { const j = wp(j0); if (meas[j] === meas[j]) v.push(meas[j]); }")
    rep("function rwBankRate(C, P, bank, N) {", "function rwBankRate(C, P, bank, N, loop) {")
    rep("  for (let i = 1; i < N; i++) A[i] = clamp(A[i], A[i - 1] - lim[i], A[i - 1] + lim[i]);\n  for (let i = N - 2; i >= 0; i--) B[i] = clamp(B[i], B[i + 1] - lim[i], B[i + 1] + lim[i]);",
        "  if (loop) { const M = loop; for (let q = 1; q < 2 * M; q++) { const i = q % M, h = (q - 1) % M; A[i] = clamp(A[i], A[h] - lim[i], A[h] + lim[i]); } for (let q = 2 * M - 2; q >= 0; q--) { const i = q % M, h = (q + 1) % M; B[i] = clamp(B[i], B[h] - lim[i], B[h] + lim[i]); } A[M] = A[0]; B[M] = B[0]; } else { // (round 51: round a circuit's lap)\n"
        "  for (let i = 1; i < N; i++) A[i] = clamp(A[i], A[i - 1] - lim[i], A[i - 1] + lim[i]);\n  for (let i = N - 2; i >= 0; i--) B[i] = clamp(B[i], B[i + 1] - lim[i], B[i + 1] + lim[i]); }")
    rep("  if (T.loop) { const M = N - 1; for (const i of [0, 1, M - 1, M]) near[i] = 1; }",
        "  if (T.loop) { const M = N - 1; for (const i of [0, 1, M - 1, M]) near[i] = 1; }\n"
        "  if (T.rwLoopM) { const M = T.rwLoopM; for (const i of [0, 1, 2, M - 2, M - 1, M]) near[i] = 1; } // (round 51: a circuit's lap, its walls looked for round its close)")
    rep("  const LP = T.loop ? T.pts.length - 1 : 0;\n  for (let i1 = LP ? i0 - 4 : Math.max(0, i0 - 4);", "  const LP = colLP(T);\n  for (let i1 = LP ? i0 - 4 : Math.max(0, i0 - 4);")
    rep("const side = cx != null, LP = T.loop ? T.pts.length - 1 : 0;", "const side = cx != null, LP = colLP(T);")
    rep("  const toBody = (x, y, z) => [M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z, M[6] * x + M[7] * y + M[8] * z];\n  const LP = T.loop ? T.pts.length - 1 : 0;",
        "  const toBody = (x, y, z) => [M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z, M[6] * x + M[7] * y + M[8] * z];\n  const LP = colLP(T);")
    rep("N = T.pts.length, LP = T.loop ? N - 1 : 0, M1 = PROP_MAT[s.mat] || PROP_MAT.stone, kick = [];", "N = T.pts.length, LP = colLP(T), M1 = PROP_MAT[s.mat] || PROP_MAT.stone, kick = [];")
    # ==== the classic tyre's ground held continuous, as the ring's (FT_JT) ====
    rep("  out.sa = clamp((gF - gB) / 0.4, -1.5, 1.5); out.sc = clamp((gL - gR) / 0.4, -1.5, 1.5); out.ge = g0;",
        "  out.sa = clamp((gF - gB) / 0.4, -1.5, 1.5); out.sc = clamp((gL - gR) / 0.4, -1.5, 1.5); out.ge = g0; out.g0 = g0; out.gF = gF; out.gB = gB; // (round 51: the ground at three places, for the next step's: see stepCar)")
    rep("    else { tyreGround(T, info, c, wh, q0x, q0z, hx, hz, tw0, Cy, _gr, R0); ge = _gr.ge; sa = _gr.sa; scr = _gr.sc; }",
        "    else { tyreGround(T, info, c, wh, q0x, q0z, hx, hz, tw0, Cy, _gr, R0); ge = _gr.ge; sa = _gr.sa; scr = _gr.sc;\n"
        "      // (round 51) the world does not move: where the ground at the three places under this tyre a step ago (its middle\n"
        "      // and 20 cm ahead and behind) is now found higher or lower, by the median of the three, the car has been found on\n"
        "      // another part of the road whose surface does not meet this one's; the tyre is not handed that jump in one step but\n"
        "      // has it eased in over FT_JT (as the ring has: see ftGround)\n"
        "      const J = wh.gJ || (wh.gJ = { on: 0, T: null, x: 0, z: 0, hx: 0, hz: 0, y0: 0, yF: 0, yB: 0, off: 0 });\n"
        "      if (J.on && J.T === T && (q0x - J.x) * (q0x - J.x) + (q0z - J.z) * (q0z - J.z) < 1) { J.off *= Math.exp(-dt / FT_JT); const o = _gq51, at = (x, z) => { worldInfoTo(info, c, x, z, o); return surfaceY(T, o.wi, x, z, Cy, wh.sc); };\n"
        "        const d0 = at(J.x, J.z) - J.y0, d1 = at(J.x + J.hx * 0.2, J.z + J.hz * 0.2) - J.yF, d2 = at(J.x - J.hx * 0.2, J.z - J.hz * 0.2) - J.yB, m = Math.max(Math.min(d0, d1), Math.min(Math.max(d0, d1), d2));\n"
        "        if (Math.abs(m) > FT_JMIN) J.off -= m; }\n"
        "      else J.off = 0;\n"
        "      J.on = 1; J.T = T; J.x = q0x; J.z = q0z; J.hx = hx; J.hz = hz; J.y0 = _gr.g0; J.yF = _gr.gF; J.yB = _gr.gB; if (J.off) ge += J.off; }")
    rep("const ENV_D = [-0.2, -0.1, 0.1, 0.2], ENV_LS = 0.05, ENV_AE = 1.05;",
        "const ENV_D = [-0.2, -0.1, 0.1, 0.2], ENV_LS = 0.05, ENV_AE = 1.05;\n"
        "// (round 51: a jump of the world under a tyre - the same place found higher or lower than a step ago - taken out and\n"
        "// eased back in over FT_JT seconds; changes under FT_JMIN metres are the road's own frame moving with the car)\n"
        "const FT_JT = 0.04, FT_JMIN = 0.004, _gq51 = { x: 0, z: 0, wi: {} };\n"
        "// (round 51: a place on a circuit's lap, round it)\n"
        "function rwLoopS(T, s) { const Lp = T.rwLoopL; s %= Lp; return s < 0 ? s + Lp : s; }\n"
        "// (the road's long waves along it at s: on a circuit's lap carried over its last RW_LOOPD metres onto its first, so the\n"
        "// lap closes on itself)\n"
        "function rwVn(T, s, k, y, sd) { if (!T.rwLoopM || s >= RW_LOOPD) return vnoise(s / k, y, sd); const w = smooth(0, RW_LOOPD, s); return vnoise(s / k, y, sd) * w + vnoise((s + T.rwLoopL) / k, y, sd) * (1 - w); }")
    if 'function ftGround(' in st['s']: ring(rep)
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f"{path}: {st['n']} replacements")

def patch_ring(src, dst):
    st, rep, cut = mk(open(src, encoding='utf-8').read(), src)
    ring(rep)
    open(dst, 'w', encoding='utf-8').write(st['s'])
    print(f"{dst}: {st['n']} replacements")

if __name__ == '__main__':
    if sys.argv[1] == '--ring': patch_ring(sys.argv[2], sys.argv[3])
    else: patch(sys.argv[1], sys.argv[2], sys.argv[3])
