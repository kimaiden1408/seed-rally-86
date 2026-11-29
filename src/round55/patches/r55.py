# Round 55: the flexible-ring tyre held against a measured tyre and a rally tyre's working figures.
#  - Its rubber's losses by load. The ring's losses were hysteretic and viscous at fixed loss factors, so the energy lost
#    in a turn of the wheel grew with the square of how far it was squashed, and its rolling resistance coefficient with
#    the load: measured against the TNO 205/60 R15 car tyre (its MF-Tyre data set) built and fitted the game's way, the
#    ring's coefficient went from 0.0050 at 2 kN to 0.0165 at 8 kN, where the measured tyre's goes from 0.0092 to 0.0081
#    (rolling resistance about as load to the 0.9). FTire builds the structure's hysteresis from dry-friction elements, whose
#    equivalent loss factor falls as the deflection grows. The ring's losses - sidewalls, belt, tread and the viscous part -
#    are now scaled per wheel by (Fz0 / Fz)^1.2 of its load (smoothed over 0.1 s; in steps of 13%, each step's belt kept
#    as its own): 0.0094 at 2 kN, 0.0089 at 4 kN, 0.0109 at 8 kN on the same rig. At the tyre's nominal load (where every
#    ring is fitted) nothing changes, so the fits stand. Its heat follows: the rubber's hysteresis is what heats a ring tyre's
#    tread body and carcass, and on a stage a loaded front tyre ran 25-45 C hotter than the classic tyre's.
#  - The slip's work at the patch's end. The ring counted as friction only its blocks' own sliding; a block still sheared as
#    it leaves the patch between two rows let its shear go without it, and that went into the tread's body and the carcass
#    as the rubber's hysteresis, all of it. A real tread's pressure falls to nothing at the patch's end, so its shear is slid
#    off against the road: friction, heating the tread by the surface's share and wearing it. On a stage a ring front tyre
#    took 3-4 kW as hysteresis this way (a gravel tyre's sliding heats its tread by 13%: the rest moves the stones), and ran
#    25-45 C hotter than the classic tyre. That work is now friction (heat by the surface's share, and wear), spread over
#    the columns by their load; the hysteresis is what the tyre loses beyond the slip's whole work.
# Applied to the round 54 builds: the website's page (the ring is in it) and the artifact's ring module (ft51.js, saved
# as ft55.js) and page (its build stamp and the module's name). Each replacement must match exactly the stated number of
# times.
import sys, os

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:90]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def ring(rep):
    # ==== the rubber's losses by load (the ring's own code: the website's page, the artifact's module) ====
    rep("function ftModal(F, p, Om) {\n  const key = Math.round(p * 50) * 2048 + ftOk(Om), C = F.mc, hit = C.get(key); if (hit && hit.v === F.cal) return hit;",
        "// (round 55) hq: the losses' scale for this wheel's load (see ftWheel: 1 at the nominal load), each step of it a response\n"
        "// of its own\n"
        "function ftModal(F, p, Om, hq) {\n"
        "  hq = hq || 1; const key = (Math.round(p * 50) * 2048 + ftOk(Om)) * 64 + Math.round(Math.log(hq) * 8) + 32, C = F.mc, hit = C.get(key); if (hit && hit.v === F.cal) return hit;")
    rep("const j = (n + M) * 8, n2 = n * n, sg = Math.tanh(n * Oq / 0.4), hs = F.gs * sg, hb = F.gb * sg, vi = n * Oq * F.cv;",
        "const j = (n + M) * 8, n2 = n * n, sg = Math.tanh(n * Oq / 0.4), hs = F.gs * hq * sg, hb = F.gb * hq * sg, vi = n * Oq * F.cv * hq;")
    rep("const j = n * 8, n2 = n * n, sg = n ? Math.tanh(n * Oq / 0.4) : 0, hs = F.gs * sg, hb = F.gb * sg, vi = n * Oq * F.cv, gj = F.GJ * n2 / R2;",
        "const j = n * 8, n2 = n * n, sg = n ? Math.tanh(n * Oq / 0.4) : 0, hs = F.gs * hq * sg, hb = F.gb * hq * sg, vi = n * Oq * F.cv * hq, gj = F.GJ * n2 / R2;")
    rep("if (C.size > 400) C.clear(); C.set(key, o); return o;", "if (C.size > 600) C.clear(); C.set(key, o); return o;")
    rep("function ftKernel(F, p, Om, dth, nx) {\n  const key = (Math.round(p * 50) * 2048 + ftOk(Om)) * 1024 + Math.round(Math.log(dth) * 20) + 512, C = F.kcache, hit = C.get(key);",
        "function ftKernel(F, p, Om, dth, nx, hq) {\n  hq = hq || 1; const key = ((Math.round(p * 50) * 2048 + ftOk(Om)) * 64 + Math.round(Math.log(hq) * 8) + 32) * 1024 + Math.round(Math.log(dth) * 20) + 512, C = F.kcache, hit = C.get(key);")
    rep("  const H = ftModal(F, p, Om), ip = H.ip", "  const H = ftModal(F, p, Om, hq), ip = H.ip")
    rep("if (C.size > 700) C.clear(); C.set(key, K); return K;", "if (C.size > 1400) C.clear(); C.set(key, K); return K;")
    rep("  const mo = ftModal(F, S.p, Om), Rt = F.R + mo.w0;", "  const mo = ftModal(F, S.p, Om, P.hq), Rt = F.R + mo.w0;")
    rep("    K = ftKernel(F, S.p, Om, dth, nx); Ab = Rt * dth * bt / ny;", "    K = ftKernel(F, S.p, Om, dth, nx, P.hq); Ab = Rt * dth * bt / ny;")
    rep("if (d > 0) { const kb = kbA * P.ct[j]; ke = kb * Math.max(0.2, 1 + F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005); q = ke * d; }",
        "if (d > 0) { const kb = kbA * P.ct[j]; ke = kb * Math.max(0.2, 1 + P.hq * (F.gt * W.sg[k] + F.cv * W.dl0r[k] / 0.005)); q = ke * d; }")
    rep("function ftFricNew(ny) { return { mu0: 1, r: 0.8, vd: 5,", "function ftFricNew(ny) { return { hq: 1, mu0: 1, r: 0.8, vd: 5,")
    rep("  if (tw) { ftHeatInit(tw, FTY); ftColumns(P, tw, TC, TB, X.pOpt, FTY); } else { P.gz.fill(1); P.ct.fill(TB.G * 1e6 * (1 - TB.void) * TB.blk / (TB.h0 + 0.003)); }",
        "  if (tw) { ftHeatInit(tw, FTY); ftColumns(P, tw, TC, TB, X.pOpt, FTY); } else { P.gz.fill(1); P.ct.fill(TB.G * 1e6 * (1 - TB.void) * TB.blk / (TB.h0 + 0.003)); }\n"
        "  // (round 55) the rubber's losses by this wheel's load, (Fz0 / Fz)^FT_HK: a structure whose hysteresis is dry friction,\n"
        "  // as FTire builds it, loses energy as its deflection, not its square - so its rolling resistance coefficient stays about\n"
        "  // as it is as the load grows (a measured car tyre's: rolling resistance as load to the 0.9). The load is the wheel's\n"
        "  // last, smoothed over 0.1 s (the rubber goes round in about that), in steps of 13%\n"
        "  { const fz = Math.max(0, wh.ftFz || 0); wh.ftFzS = wh.ftFzS > 0 ? wh.ftFzS + (fz - wh.ftFzS) * Math.min(1, X.dt / 0.1) : fz || TB.Fz0;\n"
        "    P.hq = Math.exp(Math.round(Math.log(clamp(Math.pow(TB.Fz0 / Math.max(wh.ftFzS, 0.2 * TB.Fz0), FT_HK), 0.25, 4)) * 8) / 8); }")
    # ==== the slip's work at the patch's end: friction, not hysteresis ====
    rep("  let sq = 0; for (let j = 0; j < FTY; j++) { let s = 0; for (let k = j; k < FTX * FTY; k += FTY) s += ft.q[k]; Z.ld[j] = s; sq += s; }\n"
        "  for (let j = 0; j < FTY; j++) { const pw = O.Pc[j] / dt; Z.ld[j] = sq > 0 ? Z.ld[j] / sq : 1 / FTY; Z.Pc[j] = pw * X.heat;\n",
        "  // (round 55) and the slip's work that the blocks' own sliding did not count: a block still sheared as it leaves the\n"
        "  // patch between two rows lets its shear go as it lifts, where a real tread - its pressure falling to nothing at the\n"
        "  // patch's end - slides it off against the road. So that is the road's friction too: it heats the tread by the\n"
        "  // surface's share (the rest heats the road, or moves the stones), and wears it, spread over the columns by their load.\n"
        "  // Only what is left of the tyre's losses beyond the slip's whole work is its rubber's hysteresis. Before, all of the\n"
        "  // slip's work but the blocks' own sliding heated the tread and the carcass as hysteresis: on a stage a front tyre took\n"
        "  // 3-4 kW of it, and ran 25-45 C hotter than the classic tyre, which heats by the slip's work at the surface's share\n"
        "  const Ptot = Math.max(0, -(T + TP.px * R0) * wh.omega - ((Fx - TP.px) * vx + (Fy - TP.py) * vy)), Pslip = Math.max(0, (Fx - TP.px) * X.slipV) + Math.max(0, -(Fy - TP.py) * vy), Pex = Math.max(0, Math.min(Ptot, Pslip) - O.pw);\n"
        "  let sq = 0; for (let j = 0; j < FTY; j++) { let s = 0; for (let k = j; k < FTX * FTY; k += FTY) s += ft.q[k]; Z.ld[j] = s; sq += s; }\n"
        "  for (let j = 0; j < FTY; j++) { Z.ld[j] = sq > 0 ? Z.ld[j] / sq : 1 / FTY; const pw = O.Pc[j] / dt + Pex * Z.ld[j]; Z.Pc[j] = pw * X.heat;\n")
    rep("  wh.ftQ = Math.max(0, -(T + TP.px * R0) * wh.omega - ((Fx - TP.px) * vx + (Fy - TP.py) * vy) - O.pw);\n  wh.ftPw = O.pw; return 1;",
        "  wh.ftQ = Math.max(0, Ptot - Math.max(Pslip, O.pw));\n  wh.ftPw = O.pw + Pex; return 1;")
    rep("let FT_EP = 0.3; // (how much less rubber holds the harder it is pressed: (p/pref)^-FT_EP)",
        "let FT_EP = 0.3; // (how much less rubber holds the harder it is pressed: (p/pref)^-FT_EP)\n"
        "let FT_HK = 1.2; // (round 55: the losses' scale with load, (Fz0 / Fz)^FT_HK: fitted to the TNO 205/60 R15's rolling resistance from 2 to 8 kN)")

def patch(path, kind, stamp_old=None, stamp_new=None):
    st, rep = mk(open(path, encoding='utf-8').read(), path)
    if kind in ('site', 'art'): rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")
    if kind in ('site', 'ft'): ring(rep)
    if kind == 'art': rep('<script src="ft51.js"></script>', '<script src="ft55.js"></script>')
    open(path, 'w', encoding='utf-8').write(st['s']); print(path, kind, st['n'], 'replacements')

if __name__ == '__main__':
    patch(sys.argv[1], sys.argv[2], *(sys.argv[3:5]))
