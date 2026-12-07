# Round 77: a wheel pressed through the ground, a steep face, two cars meeting, and the tyre as drawn.
#  - The tyre's spring is held to what a tyre can be: pressed past its rim's crush (RIM77.p past the knee) with its strut on
#    its stop, the rim and the strut are metal on the ground and the rest is a blow, as the body's own blows are (its motion
#    into the ground stopped, the overlap taken out at the body's pace), never a spring's push. Before, the spring stiffened
#    on without end: a car slid into a steep roadside face drove its wheels metres into it and was thrown up at 250 m/s.
#    The ring tyre's push is held to RIM77.ft times the classic's there.
#  - A face steeper than 56 degrees (its rise over the tyre's 0.4 m) is met at its own slope, up to 83 degrees: a bank's or
#    a cut's face pushes a wheel back as a wall, where before every face was a ramp of at most 56 degrees.
#  - A torn-off wheel's hub stands on the ground, strikes walls and props as the hub it is (not an unseen full-size wheel).
#  - A car tumbling fast (over RIM77.spin, 6 rad/s) keeps its angular momentum through each step's turn: the turning torque taken a
#    step at a time spun a tumbling car up (19 rad/s to 52 in a second in the air) until it struck the ground with it.
#  - A sudden rise under a wheel lifts it no further than its strut's stop (before, through it: the bump rubber squeezed by
#    a metre threw the car); the rest is pressed into the tyre, and past its rim's crush is the blow above.
#  - Race friends: another car is met moving as it really moves - its page's word, carried forward, and the blows it took
#    here - not as the drawn car glides into its place (that glide is for the eye: it pushed cars up at its own speed); a
#    box's top pushes a car up only if it has come down on it (two cars pressed side by side, wheel by wheel, each found
#    the other's top under its own side, and each page, its rival held up by the ground, pushed its own car up: both
#    climbed into the sky); a blow another page sends can change this car's speed by no more than its own share of the
#    two's closing (the other car's weight over both: half, for two cars alike) bounced back, nor lift it by more than half
#    of that, and is taken as the push it was, over RIM77.pulse (50 ms), the ground and the wheels answering it as it goes
#    (taken whole in one step, it spun a single-seater at 55-60 rad/s about its narrow roll axis before the ground had any say).
#    Each page moves only its own car against the other as it last heard of it, a few hundredths of a second old: a push
#    through a side between two cars is level and its rub along the ground only (each page pushed and dragged its own car
#    up the other's leaning side, and both climbed), the other's spin is counted to 6 rad/s at most, and the meeting's push
#    leaves this car's energy, moving and turning, against the other car's motion no more than it was (two cars pressed
#    side by side with the word late shook, spun each other up to 40 rad/s and flung one off at 100 m/s).
#  - The tyre as drawn: never squashed past 95 % of its section's height, not squashed at all while it carries no load, and
#    in a replay squashed by the load it recorded against the car's own up (its ground's lie is not recorded).
# Applied to the round 76 second-pass builds (artifact CEEB, website 1285); for the artifact the wheel drawing's module is
# carried into wv77.js. Each replacement must match exactly once.
# usage: python3 patches/r77.py <index.html> <site|art> <old build> <new build> [wv module in] [wv module out]
import sys

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

RIM77 = (
    "// ==== ROUND 77: a tyre pressed through, a steep face, a car met ====\n"
    "// A tyre's spring is its sidewall, then its rim pinching it on the ground (tyreLoad). Pressed further than that - RIM77.p\n"
    "// past the rim's knee, its strut on its stop - the rim and the strut are metal on the ground: nothing is left to give the\n"
    "// car back what it took, so a press deeper than that is a blow, as the body's own are (its motion into the ground stopped\n"
    "// there, the overlap taken out at the body's pace; see bodyContacts), never a spring's push. Before, the spring stiffened\n"
    "// on without end: a car slid into a roadside cut drove its wheels 4 m into the face, which pushed back with 3 MN and threw\n"
    "// it up at 250 m/s. Ordinary driving presses a tyre 10-15 cm at most (a hard landing: the stage crews' runs), under the\n"
    "// limit. The ring tyre's push is held to RIM77.ft times the classic's at the limit. A face steeper than 56 degrees over\n"
    "// the tyre's 0.4 m is met at its own slope, up to RIM77.wall (83 degrees): a bank's or a cut's face pushes the wheel back\n"
    "// as a wall does, where before it was a ramp of 56 degrees at most\n"
    "// A body turning freely keeps its angular momentum, and its energy: the step's turn is taken keeping it (its spin found\n"
    "// again from it for the body's new lie), where before the spin's own turning torque was added a step at a time, which\n"
    "// feeds a fast tumble - a car spinning at 19 rad/s in the air spun up to 52 in a second, then struck the ground with it.\n"
    "// Under RIM77.spin (rad/s: more than any car turns but in a crash - a stage crew's hardest bumps and landings turn the\n"
    "// body at 3-4 rad/s) the step is exactly as before\n"
    "// A blow another car's page sends (Race friends) is taken as the push it was, over RIM77.pulse seconds (a car-to-car\n"
    "// crash's few hundredths), with the ground and the wheels answering it as it goes - not all at once into a car still on\n"
    "// the ground, which spun a single-seater at 60 rad/s about its narrow roll axis before the ground had any say\n"
    "// Two cars meeting: each page moves only its own car, against the other as it last heard of it - a few hundredths of a\n"
    "// second old, or more. Taken whole, those stale meetings fed each other: two cars pressed side by side shook, spun each\n"
    "// other up (to 40 rad/s) and flung one off at 100 m/s. In a meeting of two bodies neither gains energy against the\n"
    "// other's motion (seen from the other car, this one can only lose it, unless the other's own spin swats it): so the\n"
    "// meeting's push on this car is held to what leaves its energy, moving and turning, against the other car's motion no\n"
    "// more than it was (e77Guard), and the other's spin is counted to RIM77.wr (rad/s) at most\n"
    "const RIM77 = { on: true, p: 0.08, ft: 1.5, wall: 8, spin: 6, pulse: 0.05, wr: 6 };\n"
    "function wcap77(W, lim) { const w = Math.hypot(W[0], W[1], W[2]); return w > lim ? [W[0] * lim / w, W[1] * lim / w, W[2] * lim / w] : W; }\n"
    "function e77Guard(acc, V, Wv, M, m, Ib) { for (const [r, a] of acc) { const U = r.Vp || r.V; if (!U) continue;\n"
    "  const p0 = V[0] - a[0] - U[0], p1 = V[1] - a[1] - U[1], p2 = V[2] - a[2] - U[2], w0 = Wv[0] - a[3], w1 = Wv[1] - a[4], w2 = Wv[2] - a[5];\n"
    "  const pb0 = M[0] * w0 + M[1] * w1 + M[2] * w2, pb1 = M[3] * w0 + M[4] * w1 + M[5] * w2, pb2 = M[6] * w0 + M[7] * w1 + M[8] * w2, qb0 = M[0] * a[3] + M[1] * a[4] + M[2] * a[5], qb1 = M[3] * a[3] + M[4] * a[4] + M[5] * a[5], qb2 = M[6] * a[3] + M[7] * a[4] + M[8] * a[5];\n"
    "  const A = 0.5 * m * (a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) + 0.5 * (Ib[0] * qb0 * qb0 + Ib[1] * qb1 * qb1 + Ib[2] * qb2 * qb2), B = m * (p0 * a[0] + p1 * a[1] + p2 * a[2]) + Ib[0] * pb0 * qb0 + Ib[1] * pb1 * qb1 + Ib[2] * pb2 * qb2;\n"
    "  if (!(A > 1e-9) || A + B <= 1e-6 * m) continue; const s = 1 - Math.max(0, Math.min(1, -B / A));\n"
    "  V[0] -= s * a[0]; V[1] -= s * a[1]; V[2] -= s * a[2]; Wv[0] -= s * a[3]; Wv[1] -= s * a[4]; Wv[2] -= s * a[5]; } }\n"
    "function bq77Push(c, M, dt, push) { const Q = c.bq77; for (let k = Q.length - 1; k >= 0; k--) { const b = Q[k], f = Math.min(dt, b.t) / (b.T * dt), p = b.p;\n"
    "  push(b.J[0] * f, b.J[1] * f, b.J[2] * f, M[0] * p[0] + M[3] * p[1] + M[6] * p[2], M[1] * p[0] + M[4] * p[1] + M[7] * p[2], M[2] * p[0] + M[5] * p[1] + M[8] * p[2]); b.t -= dt; if (b.t <= 1e-9) Q.splice(k, 1); } }\n"
    "// (the turn of a fast tumble over a step, by the midpoint rule: the spin found from the angular momentum L (world) at the\n"
    "// body half turned - three rounds - and the whole step's turn by it, exactly. A step of the turn taken with the spin at\n"
    "// its start, then the spin found again, still gained energy: 4 times over in a second for a single-seater at 19 rad/s)\n"
    "const _M77 = new Array(9), _q77 = [0, 0, 0, 1], _w77 = [0, 0, 0];\n"
    "function spinFromL77(q, L, Ib, o) { bodyAxes(q, _M77); const A = _M77, bx = (A[0] * L[0] + A[1] * L[1] + A[2] * L[2]) / Ib[0], by = (A[3] * L[0] + A[4] * L[1] + A[5] * L[2]) / Ib[1], bz = (A[6] * L[0] + A[7] * L[1] + A[8] * L[2]) / Ib[2];\n"
    "  o[0] = A[0] * bx + A[3] * by + A[6] * bz; o[1] = A[1] * bx + A[4] * by + A[7] * bz; o[2] = A[2] * bx + A[5] * by + A[8] * bz; return o; }\n"
    "function turnQ77(q, w, h, o) { const wl = Math.hypot(w[0], w[1], w[2]), a = wl * h; if (!(a > 1e-12)) { o[0] = q[0]; o[1] = q[1]; o[2] = q[2]; o[3] = q[3]; return o; }\n"
    "  const s = Math.sin(a / 2) / wl, rx = w[0] * s, ry = w[1] * s, rz = w[2] * s, rw = Math.cos(a / 2), x = rw * q[0] + q[3] * rx + (ry * q[2] - rz * q[1]), y = rw * q[1] + q[3] * ry + (rz * q[0] - rx * q[2]), z = rw * q[2] + q[3] * rz + (rx * q[1] - ry * q[0]), ww = rw * q[3] - (rx * q[0] + ry * q[1] + rz * q[2]), l = Math.hypot(x, y, z, ww);\n"
    "  o[0] = x / l; o[1] = y / l; o[2] = z / l; o[3] = ww / l; return o; }\n"
    "function tumbleTurn77(Q, Wv, L, Ib, dt) { const w = _w77; w[0] = Wv[0]; w[1] = Wv[1]; w[2] = Wv[2]; for (let it = 0; it < 3; it++) { turnQ77(Q, w, dt / 2, _q77); spinFromL77(_q77, L, Ib, w); } turnQ77(Q, w, dt, Q); }\n"
)

def physics(st, rep):
    # the constants, beside the tyre's load
    rep("const tyreLoad = (kt, p, kn = 0.07, q = 0, d1 = 1) =>", RIM77 + "const tyreLoad = (kt, p, kn = 0.07, q = 0, d1 = 1) =>")
    # a steep face at its own slope (the tread's cams still at most 56 degrees, over ground no steeper than that)
    rep("  out.sa = clamp((gF - gB) / 0.4, -1.5, 1.5); out.sc = clamp((gL - gR) / 0.4, -1.5, 1.5);",
        "  // (round 77: a face steeper than 56 degrees at its own slope, under a tyre near enough the ground to meet it)\n"
        "  const sW = RIM77.on && yC - R - g0 <= 0.35 ? RIM77.wall : 1.5; out.sa = clamp((gF - gB) / 0.4, -sW, sW); out.sc = clamp((gL - gR) / 0.4, -sW, sW);")
    rep("let ge = g0 + (hf + hr) / 2 - e0; out.sa = clamp(out.sa + (hf - hr) / (2 * ENV_LS), -1.5, 1.5);",
        "let ge = g0 + (hf + hr) / 2 - e0; out.sa = Math.abs(out.sa) > 1.5 ? out.sa : clamp(out.sa + (hf - hr) / (2 * ENV_LS), -1.5, 1.5);")
    # a torn-off wheel's hub: the ground under it as the hub meets it
    rep("    else { tyreGround(T, info, c, wh, q0x, q0z, hx, hz, tw0, Cy, _gr, R0); ge = _gr.ge; sa = _gr.sa; scr = _gr.sc;",
        "    else { tyreGround(T, info, c, wh, q0x, q0z, hx, hz, tw0, Cy, _gr, RIM77.on && DR && DR.w[i].off ? Rw : R0); ge = _gr.ge; sa = _gr.sa; scr = _gr.sc; // (round 77: a lost wheel's hub as the hub it is)")
    # a sudden rise lifts the wheel no further than its strut can take it (before, past its stop: the bump rubber squeezed a
    # metre threw the car); the rest is pressed into the tyre - and past its rim's crush, a blow
    rep("    let dg = ge - wh.gPrev; if (dg > 0.4) { wh.L -= dg; pen -= dg * n[1]; dg = 0; } else if (dg < -0.4) dg = 0; wh.gPrev = ge;",
        "    let dg = ge - wh.gPrev; if (dg > 0.4) { const lift = RIM77.on ? Math.min(dg, Math.max(0, G.c0 + G.travel + STOP_RUBBER - (G.lst + G.c0 - wh.L))) : dg; wh.L -= lift; pen -= lift * n[1]; dg = 0; } else if (dg < -0.4) dg = 0; wh.gPrev = ge; // (round 77: no further than the strut's stop)")
    # the spring held to the rim's crush; the rest kept for the blow (only with the strut on its stop)
    rep("    const prate = clamp((pen - (wh.penP != null ? wh.penP : pen)) / dt, -20, 20); wh.penP = pen;",
        "    // (round 77) the spring's press, never past the rim's crush; past it, with the strut on its stop, the rim and the strut\n"
        "    // are metal on the ground: the rest is the body's blow (see bodyContacts), not the spring's\n"
        "    const kneeR = S.tySh ? S.tySh[G.front ? 0 : 1].rimDist : 0.07, pC77 = kneeR + RIM77.p, pS = RIM77.on ? Math.min(pen, pC77) : pen;\n"
        "    wh.ov77 = RIM77.on && pen > pC77 && G.lst + G.c0 - wh.L >= G.c0 + G.travel + STOP_RUBBER - 0.005 ? pen - pC77 : 0;\n"
        "    const prate = clamp((pS - (wh.penP != null ? wh.penP : pS)) / dt, -20, 20); wh.penP = pS;")
    rep("    let pm = wh.pm || 0; if (pen > pm) pm = pen; else pm -= (pm - Math.max(pen, 0)) * Math.min(1, dt / 0.15);",
        "    let pm = wh.pm || 0; if (pS > pm) pm = pS; else pm -= (pm - Math.max(pS, 0)) * Math.min(1, dt / 0.15);")
    rep("    if (pm <= knee || pen < 0.015) pm = 0; wh.pm = pm;",
        "    if (pm <= knee || pS < 0.015) pm = 0; wh.pm = pm;")
    rep("    let Fz = tyreLoad(kt, Math.max(0, pen), knee, kq, kd1); if (pm > 0) { const p0 = 0.75 * pm; Fz = Math.min(Fz, tyreLoad(kt, pm, knee, kq, kd1) * clamp((pen - p0) / (pm - p0), 0, 1)); }",
        "    let Fz = tyreLoad(kt, Math.max(0, pS), knee, kq, kd1); if (pm > 0) { const p0 = 0.75 * pm; Fz = Math.min(Fz, tyreLoad(kt, pm, knee, kq, kd1) * clamp((pS - p0) / (pm - p0), 0, 1)); }\n"
        "    wh.fc77 = tyreLoad(kt, pC77, knee, kq, kd1) + WH.ct * 20; // (round 77: the most the classic tyre pushes, for the ring's limit)")
    rep("if (bog) { const p2 = pen - wh.bLo,", "if (bog) { const p2 = pS - wh.bLo,")
    # the ring held to its limit, every part of its push alike
    rep("      wh.ftFz = wh.Fz; wh.crr0 = TB.crr0 || 0.014;",
        "      if (RIM77.on && wh.fc77 > 0) { const Fc = RIM77.ft * wh.fc77, Ft = Math.hypot(wh.Fz, wh.Fx, wh.Fy); if (Ft > Fc) { const k = Fc / Ft; wh.Fz *= k; wh.Fx *= k; wh.Fy *= k; wh.Mz *= k; wh.ftT *= k; } } // (round 77: the ring's push held, as the classic's)\n"
        "      wh.ftFz = wh.Fz; wh.crr0 = TB.crr0 || 0.014;")
    # the blow of a wheel pressed through: with the body's own blows
    rep("  // walls, guard rails, parapets, piers and cottages: against the shell's points and the wheels",
        "  // (round 77) a wheel pressed past its rim's crush with its strut on its stop: the car's metal on the ground there, a blow\n"
        "  // as the body's own (its motion into the ground stopped, the overlap taken out at the body's pace), along the ground's\n"
        "  // normal under the tyre - a steep face's own (see tyreGround) - with no bounce\n"
        "  if (RIM77.on) for (let i = 0; i < 4; i++) { const wh = c.w[i], ov = wh.ov77, q = wh.q, n = wh.n; if (!(ov > 0) || !q || !n) continue; const rx = q[0] - c.x, ry = q[1] - c.yb, rz = q[2] - c.z;\n"
        "    hits.push({ r: [rx, ry, rz], n: [n[0], n[1], n[2]], pen: ov, kind: 'roll', e: 0, mu: rough, pb: [M[0] * rx + M[1] * ry + M[2] * rz, M[3] * rx + M[4] * ry + M[5] * rz, M[6] * rx + M[7] * ry + M[8] * rz], ground: true, wheel: i + 1, w77: i }); }\n"
        "  // walls, guard rails, parapets, piers and cottages: against the shell's points and the wheels")
    rep("    const dvE = Math.sqrt(2 * E / m), nb = toB(h.n[0], h.n[1], h.n[2]), pb = h.pb || toB(h.r[0], h.r[1], h.r[2]);",
        "    const dvE = Math.sqrt(2 * E / m), nb = toB(h.n[0], h.n[1], h.n[2]), pb = h.pb || toB(h.r[0], h.r[1], h.r[2]);\n"
        "    if (h.w77 != null) { const G = K.W[h.w77]; if (dv > 2) c.ev.push('rockw:' + Math.min(30, dv).toFixed(1) + ':' + h.w77); if (D && dv > 6) dmgHit(c, 'rock', G.lx, 0.2, G.lz, 0, 1, 0, dv, h.w77); continue; } // (round 77: the rim struck, as a rock strikes it)")
    # a fast tumble keeps its angular momentum through the step's turn (no spin-up from the turning torque's step)
    rep("  { const bx = M[0] * Wv[0] + M[1] * Wv[1] + M[2] * Wv[2], by = M[3] * Wv[0] + M[4] * Wv[1] + M[5] * Wv[2], bz = M[6] * Wv[0] + M[7] * Wv[1] + M[8] * Wv[2];\n    const hx = M[0] * Ib[0] * bx",
        "  const tumble77 = RIM77.on && Wv[0] * Wv[0] + Wv[1] * Wv[1] + Wv[2] * Wv[2] > RIM77.spin * RIM77.spin; // (round 77: a fast tumble - its turn keeps its angular momentum, below)\n"
        "  if (!tumble77) { const bx = M[0] * Wv[0] + M[1] * Wv[1] + M[2] * Wv[2], by = M[3] * Wv[0] + M[4] * Wv[1] + M[5] * Wv[2], bz = M[6] * Wv[0] + M[7] * Wv[1] + M[8] * Wv[2];\n    const hx = M[0] * Ib[0] * bx")
    rep("  c.x += V[0] * dt; c.yb += V[1] * dt; c.z += V[2] * dt;",
        "  c.x += V[0] * dt; c.yb += V[1] * dt; c.z += V[2] * dt;\n"
        "  // (round 77: a fast tumble's angular momentum, in the world, as the body lies before its turn)\n"
        "  let L77 = null; if (tumble77) { const bx = M[0] * Wv[0] + M[1] * Wv[1] + M[2] * Wv[2], by = M[3] * Wv[0] + M[4] * Wv[1] + M[5] * Wv[2], bz = M[6] * Wv[0] + M[7] * Wv[1] + M[8] * Wv[2];\n"
        "    L77 = [M[0] * Ib[0] * bx + M[3] * Ib[1] * by + M[6] * Ib[2] * bz, M[1] * Ib[0] * bx + M[4] * Ib[1] * by + M[7] * Ib[2] * bz, M[2] * Ib[0] * bx + M[5] * Ib[1] * by + M[8] * Ib[2] * bz]; }")
    rep("  for (let i = 0; i < 4; i++) W[i].L += W[i].Ld * dt;\n  bodyAxes(c.Q, M);\n",
        "  for (let i = 0; i < 4; i++) W[i].L += W[i].Ld * dt;\n  bodyAxes(c.Q, M);\n"
        "  // (round 77: its spin again from that angular momentum, for the body as it now lies)\n"
        "  if (L77) { const bx = (M[0] * L77[0] + M[1] * L77[1] + M[2] * L77[2]) / Ib[0], by = (M[3] * L77[0] + M[4] * L77[1] + M[5] * L77[2]) / Ib[1], bz = (M[6] * L77[0] + M[7] * L77[1] + M[8] * L77[2]) / Ib[2];\n"
        "    Wv[0] = M[0] * bx + M[3] * by + M[6] * bz; Wv[1] = M[1] * bx + M[4] * by + M[7] * bz; Wv[2] = M[2] * bx + M[5] * by + M[8] * bz; }\n")
    rep("  { const hw = 0.5 * dt, Q = c.Q, dq = [Wv[0] * hw, Wv[1] * hw, Wv[2] * hw];",
        "  // (round 77: a fast tumble's turn by the midpoint rule)\n"
        "  if (L77) tumbleTurn77(c.Q, Wv, L77, Ib, dt); else { const hw = 0.5 * dt, Q = c.Q, dq = [Wv[0] * hw, Wv[1] * hw, Wv[2] * hw];")
    # (in a fast tumble the wheels are not flung along their struts by the body's own spin: carried round with it as the body's
    # inertia already counts them, their fling pulled at the body and spun it up - its angular momentum not kept)
    rep("    const amx = ax + aly * rz - alz * ry + Wv[1] * (Wv[0] * ry - Wv[1] * rx) - Wv[2] * (Wv[2] * rx - Wv[0] * rz), amy = ay + alz * rx - alx * rz + Wv[2] * (Wv[1] * rz - Wv[2] * ry) - Wv[0] * (Wv[0] * ry - Wv[1] * rx), amz = az + alx * ry - aly * rx + Wv[0] * (Wv[2] * rx - Wv[0] * rz) - Wv[1] * (Wv[1] * rz - Wv[2] * ry);",
        "    const amx = tumble77 ? ax + aly * rz - alz * ry : ax + aly * rz - alz * ry + Wv[1] * (Wv[0] * ry - Wv[1] * rx) - Wv[2] * (Wv[2] * rx - Wv[0] * rz), amy = tumble77 ? ay + alz * rx - alx * rz : ay + alz * rx - alx * rz + Wv[2] * (Wv[1] * rz - Wv[2] * ry) - Wv[0] * (Wv[0] * ry - Wv[1] * rx), amz = tumble77 ? az + alx * ry - aly * rx : az + alx * ry - aly * rx + Wv[0] * (Wv[2] * rx - Wv[0] * rz) - Wv[1] * (Wv[1] * rz - Wv[2] * ry); // (round 77: not flung by a fast tumble's own spin; otherwise the sum exactly as before)")
    # a torn-off wheel's hub against walls and props: the hub's size
    rep("  if (S.formula) fm64WheelBars(c, S, M, bar); else for (const wh of c.w) if (wh.C) bar(wh.C[0], wh.C[1], wh.C[2], R0, [wh.C[0] - c.x, wh.C[1] - c.yb, wh.C[2] - c.z], null, true);",
        "  if (S.formula) fm64WheelBars(c, S, M, bar); else c.w.forEach((wh, k) => { if (wh.C) bar(wh.C[0], wh.C[1], wh.C[2], RIM77.on && wh.Rw && D && D.w && D.w[k] && D.w[k].off ? wh.Rw : R0, [wh.C[0] - c.x, wh.C[1] - c.yb, wh.C[2] - c.z], null, true); }); // (round 77: a lost wheel's hub)")
    rep("    for (const wh of c.w) { const C = wh.C; if (!C) continue; const dx = C[0] - o.x, dz = C[2] - o.z, dh = Math.hypot(dx, dz), Rh = R0 * 0.9; if (dh >= o.R + Rh || dh < 1e-4) continue;",
        "    for (let k = 0; k < 4; k++) { const wh = c.w[k], C = wh.C; if (!C) continue; const Rk = RIM77.on && wh.Rw && c.dmg && c.dmg.mode === 'real' && c.dmg.w[k] && c.dmg.w[k].off ? wh.Rw : R0, dx = C[0] - o.x, dz = C[2] - o.z, dh = Math.hypot(dx, dz), Rh = Rk * 0.9; if (dh >= o.R + Rh || dh < 1e-4) continue; // (round 77: a lost wheel's hub)")
    rep("      const ybot = C[1] - R0; if (solTop(o, Math.max(0, dh - Rh)) <= ybot + WTOL", "      const ybot = C[1] - Rk; if (solTop(o, Math.max(0, dh - Rh)) <= ybot + WTOL")

def race(st, rep):
    # another car as it moves (its page's word carried forward, and the blows it took here), not as it glides into its place
    rep("const RV = r.Vk || (r.Vk = [0, 0, 0]); RV[0] = N.V[0] + Ed[0] + KV[0]; RV[1] = N.V[1] + Ed[1] + KV[1]; RV[2] = N.V[2] + Ed[2] + KV[2];",
        "const RV = r.Vk || (r.Vk = [0, 0, 0]); RV[0] = N.V[0] + Ed[0] + KV[0]; RV[1] = N.V[1] + Ed[1] + KV[1]; RV[2] = N.V[2] + Ed[2] + KV[2];\n"
        "      // (round 77: its motion as it really moves, for the blows - see bodyCars: its page's speed along the way it is going, not\n"
        "      // that speed carried on by its last acceleration - which, just after a blow, is the blow's, and made a car come on at\n"
        "      // 60 m/s that was doing 42 - and the blows it took here)\n"
        "      const RP = r.Vp || (r.Vp = [0, 0, 0]); { const sV = S.V, sh = Math.hypot(sV[0], sV[2]), nh = Math.hypot(N.V[0], N.V[2]), k = nh > 0.1 ? sh / nh : 1; RP[0] = N.V[0] * k + KV[0]; RP[1] = N.V[1] + KV[1]; RP[2] = N.V[2] * k + KV[2]; }")
    rep("    const vAt = (wx, wy, wz) => [r.V[0] + r.W[1] * wz - r.W[2] * wy, r.V[1] + r.W[2] * wx - r.W[0] * wz, r.V[2] + r.W[0] * wy - r.W[1] * wx];",
        "    // (round 77: as it really moves - its page's word carried forward, the blows it took here - not as the drawn car glides\n"
        "    // into its place: that glide, a spring for the eye, threw cars up at its own speed; its spin counted to RIM77.wr at most)\n"
        "    const U = RIM77.on && r.Vp ? r.Vp : r.V, Wr = RIM77.on ? wcap77(r.W, RIM77.wr) : r.W, vAt = (wx, wy, wz) => [U[0] + Wr[1] * wz - Wr[2] * wy, U[1] + Wr[2] * wx - Wr[0] * wz, U[2] + Wr[0] * wy - Wr[1] * wx];")
    # another car's way carried forward by no more acceleration than a car can make (a blow's change of speed is not an
    # acceleration to carry on: up to 80 m/s2 was sent just after one)
    rep("  let aT = 0, wP = wy; if (sp > 0.5) { aT = (A[0] * V[0] + A[2] * V[2]) / sp; wP = (A[0] * V[2] - A[2] * V[0]) / (sp * sp); }",
        "  let aT = 0, wP = wy; if (sp > 0.5) { aT = (A[0] * V[0] + A[2] * V[2]) / sp; wP = (A[0] * V[2] - A[2] * V[0]) / (sp * sp); if (RIM77.on) { aT = clamp(aT, -45, 25); wP = clamp(wP * sp, -45, 45) / sp; } } // (round 77: no more than a car's own acceleration)")
    # the blow taken as a push over its few hundredths of a second (see bq77Push), the ground answering it as it goes
    rep("  V[0] += a * nx + b * Ex; V[1] += a * ny + b * Ey; V[2] += a * nz + b * Ez;\n  spinOf(M, Ib, r[1] * nz - r[2] * ny, r[2] * nx - r[0] * nz, r[0] * ny - r[1] * nx, sv); Wv[0] += j * sv[0]; Wv[1] += j * sv[1]; Wv[2] += j * sv[2];\n",
        "  if (RIM77.on) { const Q7 = c.bq77 || (c.bq77 = []); Q7.push({ J: [nx * j, ny * j, nz * j], p: [pb[0], pb[1], pb[2]], t: RIM77.pulse, T: RIM77.pulse }); if (Q7.length > 6) Q7.shift(); } // (round 77: as a push, see bq77Push)\n"
        "  else { V[0] += a * nx + b * Ex; V[1] += a * ny + b * Ey; V[2] += a * nz + b * Ez;\n  spinOf(M, Ib, r[1] * nz - r[2] * ny, r[2] * nx - r[0] * nz, r[0] * ny - r[1] * nx, sv); Wv[0] += j * sv[0]; Wv[1] += j * sv[1]; Wv[2] += j * sv[2]; }\n")
    rep("  if (lpT) { TX += lpT * Fx0; TY += lpT * Fy0; TZ += lpT * Fz0; } // (the gearbox's mountings: see lpT)",
        "  if (c.bq77 && c.bq77.length) bq77Push(c, M, dt, push); // (round 77: a blow another car's page sent, as the push it was)\n"
        "  if (lpT) { TX += lpT * Fx0; TY += lpT * Fy0; TZ += lpT * Fz0; } // (the gearbox's mountings: see lpT)")
    # a blow another page sends: where it lands on the car itself, and no harder than the two cars close as this page has them
    rep("      takeBlow(c, G.phys || G.spec, Jb, pb, dv); this.felt(r.peer, t); r.cool = Date.now() + MP_COOL * 1000; return;",
        "      // (round 77: the blow lands on this car - within its own outline, not 4 m behind it as the other page had it - and comes\n"
        "      // no harder than the two close as this page has them, their speeds as each page last told: a page that saw the other\n"
        "      // car coming on at 60 m/s sent a blow that spun a car at 52 rad/s)\n"
        "      { const S7 = G.phys || G.spec, Hh = carHull(S7), sv = r.sN && r.sN.V ? r.sN.V : r.V || [0, 0, 0], dvH = Math.hypot(c.V[0] - sv[0], c.V[1] - sv[1], c.V[2] - sv[2]);\n"
        "        const pbc = RIM77.on ? [clamp(pb[0], -Hh.hw - 0.2, Hh.hw + 0.2), clamp(pb[1], -0.6, 1.2), clamp(pb[2], Hh.zr - 0.2, Hh.zf + 0.2)] : pb;\n"
        "        const mR = r.m || (r.S ? carSetup(r.S).m : 0), m7 = carSetup(S7).m, mu = mR > 0 ? mR / (mR + m7) : 0.5;\n"
        "        takeBlow(c, S7, Jb, pbc, RIM77.on ? Math.min(dv, dvH + 2) : dv, RIM77.on ? mu : undefined); } this.felt(r.peer, t); r.cool = Date.now() + MP_COOL * 1000; return;")
    # a box's top pushes a car up only if it has come down on it (its centre of gravity over that top): two cars pressed
    # side by side - a wheel beside a wheel - each found the other's top under its own side, and each page, its rival held
    # up by the ground, pushed its own car up: both climbed each other into the sky
    rep("function boxPen(BX, q) {", "function boxPen(BX, q, qc) { // (round 77: qc, the other car's centre of gravity in the box's frame - see below)")
    rep("    if (dy1 < pen * 0.7 && dy1 < 0.3) { pen = dy1; n = [0, 1, 0]; }",
        "    if (dy1 < pen * 0.7 && dy1 < 0.3 && (!qc || !RIM77.on || qc[1] > b[4] - 0.15)) { pen = dy1; n = [0, 1, 0]; } // (round 77: out over its top only for a car come down on it)")
    rep("    const ofR = (x, y, z) => [N[0] * x + N[1] * y + N[2] * z, N[3] * x + N[4] * y + N[5] * z, N[6] * x + N[7] * y + N[8] * z];",
        "    const ofR = (x, y, z) => [N[0] * x + N[1] * y + N[2] * z, N[3] * x + N[4] * y + N[5] * z, N[6] * x + N[7] * y + N[8] * z];\n"
        "    const qcR = RIM77.on ? ofR(Px - r.x, Py - r.yb, Pz - r.z) : null, qcB = RIM77.on ? toBody(r.x - Px, r.yb - Py, r.z - Pz) : null; // (round 77: each car's centre of gravity in the other's frame)")
    rep("h = boxPen(BR, ofR(qx, qy, qz)); if (!h) continue;", "h = boxPen(BR, ofR(qx, qy, qz), qcR); if (!h) continue;")
    rep("pb = toBody(rx, ry, rz), h = boxPen(BX, pb); if (!h) continue;", "pb = toBody(rx, ry, rz), h = boxPen(BX, pb, qcB); if (!h) continue;")
    # a push through a side between two cars is level (see flat77); through a top it keeps its own way
    rep("function bodyCars(c, S, M, out) {",
        "// (round 77) a push through a box's side between two cars is level, along the ground: each page moves only its own car,\n"
        "// against the other as it last heard of it, and a car rolled or pitched away from the other presents its side as a ramp.\n"
        "// Each page found the other's side leaning back and pushed its own car up it; with the word a few hundredths of a second\n"
        "// late both did, and the two climbed each other into the sky. Through a box's top (a car come down on it) a push keeps\n"
        "// its own way; a side turned more than 60 degrees from upright (a car on its side) keeps its own too\n"
        "function flat77(n, h) { if (!RIM77.on || h.n[1] !== 0) return n; const l = Math.hypot(n[0], n[2]); return l > 0.5 ? [n[0] / l, 0, n[2] / l] : n; }\n"
        "function bodyCars(c, S, M, out) {")
    rep("      found.push({ r: [rx, ry, rz], n, pen: h.pen, pb: v, sv: vAt(qx, qy, qz) });",
        "      found.push({ r: [rx, ry, rz], n: flat77(n, h), pen: h.pen, pb: v, sv: vAt(qx, qy, qz) });")
    rep("      found.push({ r: [rx, ry, rz], n, pen: h.pen, pb, sv: vAt(wx, wy, wz) });",
        "      found.push({ r: [rx, ry, rz], n: flat77(n, h), pen: h.pen, pb, sv: vAt(wx, wy, wz) });")
    # the meeting's push on this car summed by the other car, then held by e77Guard
    rep("  const blows = []; for (const h of hits) if (h.mob)", "  let acc77 = null; const blows = []; for (const h of hits) if (h.mob)")
    rep("    if (h.rival) { const D = h.rival._dv, b = h.sv0; h.sv = [b[0] + D[0], b[1] + D[1], b[2] + D[2]]; }",
        "    if (h.rival) { const D = h.rival._dv, b = h.sv0; h.sv = [b[0] + D[0], b[1] + D[1], b[2] + D[2]]; if (RIM77.on) h._vb = [V[0], V[1], V[2], Wv[0], Wv[1], Wv[2]]; }")
    rep("    if (h.rival) { const D = h.rival._dv, b = h.sv0; D[0] = sv[0] - b[0]; D[1] = sv[1] - b[1]; D[2] = sv[2] - b[2]; }",
        "    if (h.rival) { const D = h.rival._dv, b = h.sv0; D[0] = sv[0] - b[0]; D[1] = sv[1] - b[1]; D[2] = sv[2] - b[2];\n"
        "      if (h._vb) { if (!acc77) acc77 = new Map(); let a = acc77.get(h.rival); if (!a) acc77.set(h.rival, a = [0, 0, 0, 0, 0, 0]); const q = h._vb; a[0] += V[0] - q[0]; a[1] += V[1] - q[1]; a[2] += V[2] - q[2]; a[3] += Wv[0] - q[3]; a[4] += Wv[1] - q[4]; a[5] += Wv[2] - q[5]; h._vb = null; } }")
    rep("  // the stones struck thrown off with what the blows gave them",
        "  if (acc77) e77Guard(acc77, V, Wv, M, m, Ib); // (round 77: no energy gained against another car's motion - see e77Guard)\n"
        "  // the stones struck thrown off with what the blows gave them")
    # and the rub along a level push between two cars is level too: each page dragged its own car up the other's side by
    # the other's upward motion as it last heard of it - a few hundredths of a second old - and both rose together
    rep("    let tx = wpx - wn * n[0], ty = wpy - wn * n[1], tz = wpz - wn * n[2]; const ts = Math.hypot(tx, ty, tz);",
        "    let tx = wpx - wn * n[0], ty = wpy - wn * n[1], tz = wpz - wn * n[2]; if (h.rival && RIM77.on && n[1] === 0) ty = 0; const ts = Math.hypot(tx, ty, tz); // (round 77: two cars' sides rub along the ground only - see flat77)")
    # a blow another page sends: no more change of speed than the two closed at
    rep("function takeBlow(c, S, Jb, pb, dv) {", "function takeBlow(c, S, Jb, pb, dv, mu77) { // (round 77: mu77, this car's share of the two's closing - the other car's weight over both)")
    rep("  const j = Math.hypot(Jb[0], Jb[1], Jb[2]); if (!(j > 1) || !V || !Wv) return 0;",
        "  let j = Math.hypot(Jb[0], Jb[1], Jb[2]); if (!(j > 1) || !V || !Wv) return 0;")
    rep("  const J = toW(Jb), r = toW(pb), nx = J[0] / j, ny = J[1] / j, nz = J[2] / j, Ex = M[3], Ey = M[4], Ez = M[5];",
        "  const J = toW(Jb), r = toW(pb);\n"
        "  // (round 77) a blow can change this car's speed by no more than the two closed at (all of it bounced back, and a little),\n"
        "  // nor lift it by more than half of that: what another page saw, not what it can do\n"
        "  if (RIM77.on) { const cv = Math.max(0, dv), sh7 = mu77 != null ? mu77 : 1, jm = m * (1.2 * sh7 * cv + 0.5); if (j > jm) { const k = jm / j; J[0] *= k; J[1] *= k; J[2] *= k; j = jm; }\n"
        "    const up = m * (0.6 * sh7 * cv + 0.5); if (J[1] > up) { J[1] = up; j = Math.hypot(J[0], J[1], J[2]); if (!(j > 1)) return 0; } }\n"
        "  const nx = J[0] / j, ny = J[1] / j, nz = J[2] / j, Ex = M[3], Ey = M[4], Ez = M[5];")

def wheels(st, rep):
    # the shader: the squash never past 95 % of the section's height, the ground plane with it
    rep("  float nl = max(length(uG.yz), 0.2); vec2 cd = -uG.yz / nl; float hP = uG.w / nl;",
        "  float nl = max(length(uG.yz), 0.2); vec2 cd = -uG.yz / nl; float gw = max(uG.w, (uRe - 0.95 * Hs) * nl), hP = gw / nl; // (round 77: never squashed past 95 % of its section)")
    rep("  // (nothing below the ground: onto it)\n  float hg = dot(transformed, uG.xyz) + uG.w; if (hg < 0.0) transformed -= uG.xyz * hg;",
        "  // (nothing below the ground: onto it)\n  float hg = dot(transformed, uG.xyz) + gw; if (hg < 0.0) transformed -= uG.xyz * hg;")
    # each frame: a replay's ground as the car's own up; the squash as a tyre can take it
    rep("    const Rp = typeof Replay !== 'undefined' ? Replay : null, wF = rep && Rp && Rp.t1 > Rp.t0 ? clamp((Rp.t - Rp.t0) / (Rp.t1 - Rp.t0), 0, 1) : 1;",
        "    const Rp = typeof Replay !== 'undefined' ? Replay : null, wF = rep && Rp && Rp.t1 > Rp.t0 ? clamp((Rp.t - Rp.t0) / (Rp.t1 - Rp.t0), 0, 1) : 1;\n"
        "    // (round 77: a replay's ground lies as the car's floor does - its slope is not recorded, and the level under a car\n"
        "    // tilted in a ditch had its tyres drawn pressed metres into it)\n"
        "    let U7 = [0, 1, 0]; if (rep && rig.body) { rig.body.updateWorldMatrix(true, false); const b = rig.body.matrixWorld.elements, bl = Math.hypot(b[4], b[5], b[6]) || 1; U7 = [b[4] / bl, b[5] / bl, b[6] / bl]; }\n"
        "    const kt7 = wheelOf(P).kt || 230000;")
    rep("      const e = M.elements, nx0 = !rep && wh.n ? wh.n[0] : 0, ny0 = !rep && wh.n ? wh.n[1] : 1, nz0 = !rep && wh.n ? wh.n[2] : 0, sx = X.sd;",
        "      const e = M.elements, nx0 = !rep && wh.n ? wh.n[0] : U7[0], ny0 = !rep && wh.n ? wh.n[1] : U7[1], nz0 = !rep && wh.n ? wh.n[2] : U7[2], sx = X.sd;")
    rep("      const gy = wh.g, h = isFinite(gy) && isFinite(wh.x) ? (e[12] - wh.x) * nx0 + (e[13] - gy) * ny0 + (e[14] - wh.z) * nz0 : 9;",
        "      const gy = wh.g, h0 = isFinite(gy) && isFinite(wh.x) ? (e[12] - wh.x) * nx0 + (e[13] - gy) * ny0 + (e[14] - wh.z) * nz0 : 9;\n"
        "      // (round 77) the squash as a tyre can take it: none while it bears no load (in the air, or brushed only by its side), never\n"
        "      // past 95 % of its section's height (its rim on the ground: a deeper press is the rim's, not the tyre's to draw); a\n"
        "      // replay's from the load it recorded (the ground's height it recorded is no guide under a tilted car)\n"
        "      const nIn = Math.max(Math.hypot(nly, nlz), 0.2), hLo = (R0 - 0.95 * X.H) * nIn; let h = h0;\n"
        "      if (!(wh.Fz > 0)) h = 9; else if (rep) { const F = wh.Fz, d = F <= kt7 * 0.07 ? F / kt7 : 0.07 + (F - kt7 * 0.07) / (3 * kt7); h = (R0 - Math.min(d, 0.95 * X.H)) * nIn; } else h = Math.max(h0, hLo);")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    physics(st, rep); race(st, rep)
    if kind == 'site': wheels(st, rep)
    else:
        wi, wo = sys.argv[5:7]
        ws = open(wi, encoding='utf-8').read(); wst, wrep = mk(ws, wi); wheels(wst, wrep)
        open(wo, 'w', encoding='utf-8', newline='').write(wst['s']); print(wo, wst['n'], 'replacements')
        rep('<script src="wv35.js"></script>', '<script src="wv77.js"></script>')
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
