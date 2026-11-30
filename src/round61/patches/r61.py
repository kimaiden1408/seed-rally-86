# Round 61: tyres and wheels of one's own, designed in the Workshop.
#  - A build's own tyres (B.tyd): front and rear each a construction, a size, a tread and its depth, a rubber compound
#    and a wheel, worked into a data sheet and a compound as the rally tyres' are (see ROUND 61 in r61_ty.js), so both
#    tyre models run them; registered among the compounds, so the setup screen, the drivers' pace and the physics find
#    them as they find the rally sets.
#  - The physics per axle where a build's tyres differ front to rear: each axle's radius (the wheels' rolling speed,
#    the car's stance, the drive's revs from the driven wheels'), inertia, compound (its grip, window, wear and wet
#    grip), working pressure, heat capacity, cooling, the heat of its own flexing and its tread's life; a racing
#    compound keeps less of its grip far out of its window than a road tyre does.
#  - The Workshop's Tyres tab (the rally sets or one's own; a real tyre to start from; what a design gives); the
#    wheels drawn at each axle's own size, wire, wooden and steel wheels, slick, grooved, ribbed and non-skid treads.
#  - Race Friends version 15 (a build's code now carries its tyres: a page on round 60 cannot read it).
# Applied to the round 60 builds (work/site60, work/art60). Each replacement must match exactly once.
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def page(st, rep, i18n):
    """the page's own script (on the artifact, its index.html)"""
    mod = open(os.path.join(HERE, 'r61_ty.js'), encoding='utf-8').read()
    # ---- the module, and the build's new key ----
    rep("CU_KEYS.push(...CU43_KEYS);", "CU_KEYS.push(...CU43_KEYS);\n// (round 61) tyd: the build's own tyres and wheels, or '' for the rally sets (see ROUND 61)\nconst CU61_KEYS = [['tyd', null]];\nCU_KEYS.push(...CU61_KEYS);\n" + mod)
    rep("    if (k === 'look') B.look = typeof v === 'string' && lkDecode(v) ? lkCode(lkDecode(v)) : '';",
        "    if (k === 'tyd') B.tyd = S0.cls === 'SP' ? '' : ty61Clean(v); // (round 61: its own tyres; a special vehicle keeps its own)\n    else if (k === 'look') B.look = typeof v === 'string' && lkDecode(v) ? lkCode(lkDecode(v)) : '';")
    rep("- CU40_KEYS.length - CU43_KEYS.length) return null;", "- CU40_KEYS.length - CU43_KEYS.length - CU61_KEYS.length) return null;")
    rep("  Object.assign(S, cuWords(B, S, E)); S.note = `Built in the workshop on the ${S0.name} body`;",
        "  if (B.tyd) ty61Apply(S, B); // (round 61: its own tyres and wheels)\n  Object.assign(S, cuWords(B, S, E)); S.note = `Built in the workshop on the ${S0.name} body`;")
    rep("  D.aero = A; cu35Design(D, B, S0); cu36Design(D, B, S0, S);", "  D.aero = A; cu35Design(D, B, S0); cu36Design(D, B, S0, S); ty61Design(D, B); // (round 61: its own wheels' size and make)")
    # ---- the tyres found as the rally compounds are ----
    rep("function tyreFor(env, S) { return tyreEraKey(S, tyreFor0(env, S)); }",
        "function tyreFor(env, S) { if (S && S.tyDesign) return ty61Reg(S.tyDesign); return tyreEraKey(S, tyreFor0(env, S)); } // (round 61: a build's own tyres on every stage)")
    rep("const tyresFor = (S, surface) => S && S.tyreSet ?", "const tyresFor = (S, surface) => S && S.tyDesign ? [ty61Reg(S.tyDesign)] : S && S.tyreSet ?")
    rep("  const E = tyreEraOf(S), C = TYRE_C[k]; if (!E || !C) return C;", "  const E = tyreEraOf(S), C = TYRE_C[k]; if (!E || !C || C.own) return C; // (round 61: a build's own tyres are their own era)")
    rep("function tyreSheet(S, k, j) {\n  const F = tyreFitOf(S, k); if (!F) return null;",
        "function tyreSheet(S, k, j) {\n  if (TYRE_C[k] && TYRE_C[k].own) return TYRE_C[k].shs[j] || null; // (round 61: a build's own tyres, each axle's sheet)\n  const F = tyreFitOf(S, k); if (!F) return null;")
    rep("const tyreEraMu = (S, fam) => { const E = tyreEraOf(S); if (!E || !fam) return 1;", "const tyreEraMu = (S, fam) => { if (S && S.tyDesign) return ty61EraMu(S); const E = tyreEraOf(S); if (!E || !fam) return 1;")
    rep("kt, mu, muR }, ktAx: [a.kz / kt, b.kz / kt], sh: [a, b] };", "kt, mu, muR, ...(a.own ? { IAx: [a.I, b.I] } : {}) }, ktAx: [a.kz / kt, b.kz / kt], sh: [a, b] }; // (round 61: IAx, each axle's inertia)")
    rep("const T = tyreBuildOf(C, S.tyres[j] / 1000, WH, S.tySh ? S.tySh[j] : null);", "const T = tyreBuildOf(S.tyreCx ? S.tyreCx[j] : C, S.tyres[j] / 1000, WH, S.tySh ? S.tySh[j] : null); // (round 61: tyreCx, each axle's compound)")
    rep("IW: NT.map(n => WH.I * n)", "IW: NT.map((n, i) => (WH.IAx ? WH.IAx[i < 2 ? 0 : 1] : WH.I) * n)")
    rep("  su.c = tyreFor(env, S); su.pF = su.pR = coldFor(su.c, env.air, S);", "  su.c = tyreFor(env, S); su.pF = su.pR = coldFor(su.c, env.air, S); if (S.tyDesign) ty61Cold(su, env, S); // (round 61: each axle's own)")
    rep("  E.tyreKey = key; E.tyreC = C; E.pCold = [su.pF, su.pF, su.pR, su.pR];",
        "  if (C && C.own && su.c !== key) ty61Cold(su, env, S); // (round 61: a setup saved for other tyres takes its own tyres' pressures)\n  E.tyreKey = key; E.tyreC = C; E.pCold = [su.pF, su.pF, su.pR, su.pR];")
    rep("  E.punct = E.pCold.map(p => clamp(Math.pow(1.75 / p, 2.5), 0.5, 2.5) * C.cut);", "  E.punct = E.pCold.map(p => clamp(Math.pow(1.75 / p, 2.5), 0.5, 2.5) * C.cut);\n  if (C && C.own) ty61Spec(E, C); // (round 61: a build's own tyres, each axle its own)")
    # ---- the physics, each axle its own ----
    rep("  const IW = K.IW, MW = K.MW, TD = S.tandem; // (each corner's spinning inertia and unsprung mass; a rear bogie: see wheelOf)",
        "  const IW = K.IW, MW = K.MW, TD = S.tandem; // (each corner's spinning inertia and unsprung mass; a rear bogie: see wheelOf)\n"
        "  const RAX = S.tyRAx ? [S.tyRAx[0], S.tyRAx[0], S.tyRAx[1], S.tyRAx[1]] : null, R0m = R0, TKX = S.tyTk || null, POX = S.pOptAx ? [S.pOptAx[0], S.pOptAx[0], S.pOptAx[1], S.pOptAx[1]] : null; // (round 61: a build's own tyres - each axle's radius, working pressure, heat, cooling and wear)")
    rep("  const TC = S.tyreC, ty = TC ? (c.tyre || initTyres(c, T, S)) : null;", "  const TC = S.tyreC, ty = TC ? (c.tyre || initTyres(c, T, S)) : null, TC0 = TC, TCX = S.tyreCx || null; // (round 61: TCX, each axle's compound)")
    rep("  for (let i = 0; i < 4; i++) {\n    const G = K.W[i], wh = W[i];\n    const mx = Lx * G.lx + Fx0 * G.lz",
        "  for (let i = 0; i < 4; i++) {\n    const G = K.W[i], wh = W[i], R0 = RAX ? RAX[i] : R0m; // (round 61: its own radius)\n    const mx = Lx * G.lx + Fx0 * G.lz")
    rep("kt = ty ? ktA * clamp(0.55 + 0.45 * ty[i].p / S.pOpt, 0.75, 1.25) : ktA;", "kt = ty ? ktA * clamp(0.55 + 0.45 * ty[i].p / (POX ? POX[i] : S.pOpt), 0.75, 1.25) : ktA;")
    HB = "    const G = K.W[i], wh = W[i], q = wh.q, tl = wh.tl, tt = wh.tt;"
    rep(HB, "    const G = K.W[i], wh = W[i], q = wh.q, tl = wh.tl, tt = wh.tt, R0 = RAX ? RAX[i] : R0m, TC = TCX ? TCX[G.front ? 0 : 1] : TC0, fam = TC ? TC.fam : null, CF = (TC && TYRE_CAM[TC.fam]) || CAM_DEF, pOptS = POX ? POX[i] : S.pOpt; // (round 61: each axle's own radius, compound and pressure)")
    s = st['s']; a = s.index("R0 = RAX ? RAX[i] : R0m, TC = TCX ? TCX[G.front ? 0 : 1] : TC0"); b = s.index("  // tread temperatures: heated by sliding", a)
    seg = s[a:b]; n1 = seg.count("S.pOpt"); n2 = seg.count("Math.max(0.86, dT < 0")
    if n1 != 10 or n2 != 2: raise SystemExit(f'tyre force loop: {n1} S.pOpt (10 wanted), {n2} grip floors (2 wanted)')
    seg = seg.replace("pOptS = POX ? POX[i] : S.pOpt;", "pOptS = POX ? POX[i] : S_POPT;").replace("S.pOpt", "pOptS").replace("S_POPT", "S.pOpt").replace("Math.max(0.86, dT < 0", "Math.max(TC.gkMin || 0.86, dT < 0")
    st['s'] = s[:a] + seg + s[b:]; st['n'] += 1
    rep("(WH.tk ? TYRE_LIFE * WH.tk[0] * K.NT[i] : TYRE_LIFE)", "(WH.tk ? TYRE_LIFE * WH.tk[0] * K.NT[i] : TYRE_LIFE * (TKX ? TKX[G.front ? 0 : 1][2] : 1))", 2)
    rep("X.WH = WH;", "X.WH = RAX ? ty61WH(S, WH, G.front ? 0 : 1) : WH;")
    rep("      const hA = (18 + 1.6 * va) * (1 + (on ? (snowy ? 1.2 : 2.5 * (wh.mix ? wh.mix.wet : wetK)) : 0) + 1.5 * Math.max(water, wh.mix ? wh.mix.pool : 0));",
        "      const hA = (18 + 1.6 * va) * (1 + (on ? (snowy ? 1.2 : 2.5 * (wh.mix ? wh.mix.wet : wetK)) : 0) + 1.5 * Math.max(water, wh.mix ? wh.mix.pool : 0)) * (TKX ? TKX[i < 2 ? 0 : 1][1] : 1); // (round 61: TKX, a build's own tyre's area in the air)")
    rep("TYRE_CAP * (WH.tk ? WH.tk[0] * kN : 1)", "TYRE_CAP * (WH.tk ? WH.tk[0] * kN : TKX ? TKX[i < 2 ? 0 : 1][0] : 1)")
    rep("      const Pin = on ? tw.P + 0.016 * wh.Fz * va * Math.pow(S.pOpt / Math.max(0.8, tw.p), 0.8) : 0;",
        "      const Pin = on ? tw.P + 0.016 * (TKX ? TKX[i < 2 ? 0 : 1][3] : 1) * wh.Fz * va * Math.pow((POX ? POX[i] : S.pOpt) / Math.max(0.8, tw.p), 0.8) : 0; // (round 61: its own flexing's heat, by its rolling resistance)")
    rep(": dt * (Pin - hA * (tw.T - aT)) / TYRE_CAP;", ": dt * (Pin - hA * (tw.T - aT)) / (TYRE_CAP * (TKX ? TKX[i < 2 ? 0 : 1][0] : 1));")
    rep("    const G = K.W[i], wh = W[i]; wh.omega += dt * (wh.ftOn ? wh.ftT || 0 : -wh.Fx * R0) / IW[i];", "    const G = K.W[i], wh = W[i], R0 = RAX ? RAX[i] : R0m; wh.omega += dt * (wh.ftOn ? wh.ftT || 0 : -wh.Fx * R0) / IW[i]; // (round 61: its own radius)")
    rep("(bT * (AB ? (G.front ? AB.kF : AB.kR) : G.front || inp.kR == null ? 1 : inp.kR)", "((RAX ? bT * R0 / R0m : bT) * (AB ? (G.front ? AB.kF : AB.kR) : G.front || inp.kR == null ? 1 : inp.kR)")
    rep("* (ty ? Math.pow(S.pOpt / Math.max(0.8, ty[i].p), 0.6) : 1)", "* (ty ? Math.pow((POX ? POX[i] : S.pOpt) / Math.max(0.8, ty[i].p), 0.6) : 1)")
    rep("    const vRpm = Math.abs(c.u) / R0 * Math.abs(Gr) * 30 / Math.PI;", "    const vRpm = Math.abs(c.u) / (RAX ? S.fs * RAX[0] + (1 - S.fs) * RAX[2] : R0) * Math.abs(Gr) * 30 / Math.PI; // (round 61: the driven wheels' radius)")
    rep("sp = Math.max(sp, clamp((W[i].omega * R0 - Math.abs(c.u))", "sp = Math.max(sp, clamp((W[i].omega * (RAX ? RAX[i] : R0) - Math.abs(c.u))")
    rep("  const roadRpm = r0 => Math.abs(c.u) / R0 * 30 / Math.PI * S.final * gearK(S) * r0;", "  const roadRpm = r0 => Math.abs(c.u) / (RAX ? S.fs * RAX[0] + (1 - S.fs) * RAX[2] : R0) * 30 / Math.PI * S.final * gearK(S) * r0;")
    # ---- four-wheel drive on tyres of different sizes front and rear: the final drives geared apart ----
    # (as a real car's are: each axle's ratio set so it turns at the road's speed, so the centre coupling does not wind
    # the axles against each other; gA: each axle's radius against the radius the drive's gearing is reckoned at)
    rep("  const kk = [kF, kF, kR, kR], fsOn = kF > 0 && kR > 0, shF = kF / Math.max(1e-6, kF + kR);\n  const k2 = 2 * kF * kF + 2 * kR * kR;",
        "  // (round 61: a four-wheel-drive car on tyres of different sizes front and rear has its two final drives geared apart,\n"
        "  // so each axle turns at the road's speed - gA, each axle's radius against the one its gearing is reckoned at)\n"
        "  const gA = RAX && S.fs > 0 && S.fs < 1 ? [RAX[0] / (S.fs * RAX[0] + (1 - S.fs) * RAX[2]), RAX[2] / (S.fs * RAX[0] + (1 - S.fs) * RAX[2])] : null;\n"
        "  const kk = gA ? [kF * gA[0], kF * gA[0], kR * gA[1], kR * gA[1]] : [kF, kF, kR, kR], fsOn = kF > 0 && kR > 0, shF = kF / Math.max(1e-6, kF + kR);\n  const k2 = 2 * kk[0] * kk[0] + 2 * kk[2] * kk[2];")
    rep("Ic = K.eqW ? Iw : 2 / (1 / IF + 1 / IR), k2I = K.eqW ? k2 / Iw : 2 * kF * kF / IF + 2 * kR * kR / IR;",
        "Ic = gA ? 2 / (gA[0] * gA[0] / IF + gA[1] * gA[1] / IR) : K.eqW ? Iw : 2 / (1 / IF + 1 / IR), k2I = K.eqW ? k2 / Iw : 2 * kk[0] * kk[0] / IF + 2 * kk[2] * kk[2] / IR;")
    rep("const sF = 2 * kF, sR = 2 * kR, kA = DRIVE_K", "const sF = 2 * kk[0], sR = 2 * kk[2], kA = DRIVE_K")
    rep("X.surf = T.surface; diffSolve(", "X.surf = T.surface; X.gA = gA; diffSolve(")
    rep("W[0].Td = g * kk[0] - t[0] - t[2] / 2; W[1].Td = g * kk[1] + t[0] - t[2] / 2; W[2].Td = g * kk[2] - t[1] + t[2] / 2; W[3].Td = g * kk[3] + t[1] + t[2] / 2; }",
        "if (gA) { W[0].Td = g * kk[0] - t[0] - t[2] * gA[0] / 2; W[1].Td = g * kk[1] + t[0] - t[2] * gA[0] / 2; W[2].Td = g * kk[2] - t[1] + t[2] * gA[1] / 2; W[3].Td = g * kk[3] + t[1] + t[2] * gA[1] / 2; }\n"
        "    else { W[0].Td = g * kk[0] - t[0] - t[2] / 2; W[1].Td = g * kk[1] + t[0] - t[2] / 2; W[2].Td = g * kk[2] - t[1] + t[2] / 2; W[3].Td = g * kk[3] + t[1] + t[2] / 2; } }")
    # (the centre coupling: the axles' speeds and its torque through each final drive's own ratio)
    rep("  const dF0 = W[0].omega - W[1].omega, dR0 = W[2].omega - W[3].omega, dC0 = (W[0].omega + W[1].omega - W[2].omega - W[3].omega) / 2;",
        "  const gA = X.gA, dF0 = W[0].omega - W[1].omega, dR0 = W[2].omega - W[3].omega, dC0 = gA ? (gA[0] * (W[0].omega + W[1].omega) - gA[1] * (W[2].omega + W[3].omega)) / 2 : (W[0].omega + W[1].omega - W[2].omega - W[3].omega) / 2; // (round 61: gA, see stepCar)")
    rep("    if (cen) { const dC = (W[0].omega + W[1].omega - W[2].omega - W[3].omega) / 2, lim = (hbC >= 0 ? hbC : Tf(DF.c, kc, 1, Tw, dC0)) / 2;\n      const ln = clamp(lc + dC * Ic / dt, -lim, lim), q = (ln - lc) / 2 * dt; lc = ln; W[0].omega -= q / IF; W[1].omega -= q / IF; W[2].omega += q / IR; W[3].omega += q / IR; }",
        "    if (cen) { const dC = gA ? (gA[0] * (W[0].omega + W[1].omega) - gA[1] * (W[2].omega + W[3].omega)) / 2 : (W[0].omega + W[1].omega - W[2].omega - W[3].omega) / 2, lim = (hbC >= 0 ? hbC : Tf(DF.c, kc, 1, Tw, dC0)) / 2;\n"
        "      const ln = clamp(lc + dC * Ic / dt, -lim, lim), q = (ln - lc) / 2 * dt; lc = ln;\n"
        "      if (gA) { W[0].omega -= q * gA[0] / IF; W[1].omega -= q * gA[0] / IF; W[2].omega += q * gA[1] / IR; W[3].omega += q * gA[1] / IR; } else { W[0].omega -= q / IF; W[1].omega -= q / IF; W[2].omega += q / IR; W[3].omega += q / IR; } }")
    # (each corner's inertia alike only where both axles' wheels are)
    rep("eqW: !TD && WH.mu === muR };", "eqW: !TD && WH.mu === muR && !(WH.IAx && WH.IAx[0] !== WH.IAx[1]) };")
    # (a build on tyres of its own stands on its suspension as built for the body's own tyres: taller tyres lift that axle,
    # smaller ones lower it, by the difference of their radius - tyRref, see ty61Apply)
    rep("droop: Math.max(0.03, sp.droop - rh), lst: lstat - dcg + rh };", "droop: Math.max(0.03, sp.droop - rh), lst: (S.tyRref ? sp.hcg - S.tyRref[front ? 0 : 1] : lstat) - dcg + rh };")
    # ---- the dashboard's tyres, each axle against its own window and pressure ----
    rep("    const tcl = T => { if (!TC) return 2; const d = (T - TC.Topt) / TC.win;", "    const tcl = (T, ax) => { const C = S.tyreCx && ax != null ? S.tyreCx[ax] : TC; if (!C) return 2; const d = (T - C.Topt) / C.win;")
    rep("const cl = 'ty c' + tcl(tw.T) + (fl ? ' fl' : '') + (Math.abs(tw.p - (S.pOpt || tw.p)) > 0.2 ? ' pw' : '');",
        "const cl = 'ty c' + tcl(tw.T, i < 2 ? 0 : 1) + (fl ? ' fl' : '') + (Math.abs(tw.p - ((S.pOptAx ? S.pOptAx[i < 2 ? 0 : 1] : S.pOpt) || tw.p)) > 0.2 ? ' pw' : '');")
    rep("const z = 'z' + tcl(v);", "const z = 'z' + tcl(v, i < 2 ? 0 : 1);")
    # ---- the setup screen: its own tyres' pressure range ----
    rep("'pF', 'pR', 0.05, 1.3, 2.8, v => v.toFixed(2) + ' bar');", "'pF', 'pR', 0.05, ty61PLim(S, su.c)[0], ty61PLim(S, su.c)[1], v => v.toFixed(2) + ' bar'); // (round 61: a build's own tyres' range)")
    # ---- the Workshop: the Tyres tab ----
    rep("['chassis', 'Chassis'], ['parts', 'Parts']", "['chassis', 'Chassis'], ['tyres', 'Tyres'], ['parts', 'Parts']")
    rep("    if (this.tab === 'exhaust') ws36Tab(this, add, B, S, S0);", "    if (this.tab === 'exhaust') ws36Tab(this, add, B, S, S0);\n    if (this.tab === 'tyres') ws61Tab(this, add, B, S, S0); // (round 61: tyres and wheels of its own)")
    rep("      if (!sp) add(this.sec('Wheels'), this.row('Front tyres', this.slider('tyreF', 145, 335, 5, v => `${v} mm wide`, 'Front tyre width')), this.row('Rear tyres', this.slider('tyreR', 145, 335, 5, v => `${v} mm wide`, 'Rear tyre width')));",
        "      if (!sp && !B.tyd) add(this.sec('Wheels'), this.row('Front tyres', this.slider('tyreF', 145, 335, 5, v => `${v} mm wide`, 'Front tyre width')), this.row('Rear tyres', this.slider('tyreR', 145, 335, 5, v => `${v} mm wide`, 'Rear tyre width')));\n"
        "      else if (!sp) add(this.sec('Wheels'), el('p', { class: 'small', text: 'It runs on tyres and wheels of your own design: see Tyres.' })); // (round 61)")
    rep("    if (!sp) add(sec('Size and make'), row('Rim size',", "    if (!sp && B.tyd) add(sec('Size and make'), el('p', { class: 'small', text: 'It runs on tyres and wheels of your own design: see Tyres.' })); // (round 61)\n    else if (!sp) add(sec('Size and make'), row('Rim size',")
    rep("'tyreF', 'tyreR', 'c1',", "'tyreF', 'tyreR', 'tyd', 'c1',")
    rep("wheels: [1.2, 0.05, 0.56], lights:", "wheels: [1.2, 0.05, 0.56], tyres: [1.75, 0.06, 0.95], lights:") # (the Tyres tab looks along the car's side: both axles' wheels, their sizes side by side)
    # ---- the wheels as drawn: each axle at its own size; wire, wooden and steel wheels; the treads ----
    rep("mesh.root.rotation.y = p.h; scene.add(mesh.root); G.show = { spec: SP", "mesh.root.rotation.y = p.h; if (SP && SP.tyDesign) ty61Show(mesh, SP); scene.add(mesh.root); G.show = { spec: SP")
    rep("function tyreMeshFit(m, P) {\n  if (!m || !m.wheels || !P || !P.tySh || !m.tyres0) return m;",
        "function tyreMeshFit(m, P) {\n  if (P && P.tyDesign && !P.tySh) P = ty61MeshOf(P); // (round 61: a build on tyres of its own, drawn at each axle's size before a stage sets it up - in the Workshop)\n  if (!m || !m.wheels || !P || !P.tySh || !m.tyres0) return m;")
    rep("const j = i < 2 ? 0 : 1, sx = clamp(P.tyres[j] / (m.tyres0[j] || P.tyres[j]), 0.8, 1.25);", "const j = i < 2 ? 0 : 1, sx = clamp(P.tyres[j] / (m.tyres0[j] || P.tyres[j]), P.tyDesign ? 0.3 : 0.8, P.tyDesign ? 2 : 1.25);")
    rep("w.sc0 = [sx, s, s]; if (!(m.dv && m.dv.lost && m.dv.lost[i])) w.w.scale.set(sx, s, s);",
        "const sj = P.tyRAx ? P.tyRAx[j] / (m.wheelR || WHEEL.R) : s; w.sc0 = [sx, sj, sj]; if (!(m.dv && m.dv.lost && m.dv.lost[i])) w.w.scale.set(sx, sj, sj);")
    rep("  else if (style === 'mesh') for (let s = 0; s < n; s++) { const a = s / n * Math.PI * 2; spoke(a, 0.006, 0.005, xf + 0.004, 0.32); spoke(a, 0.006, 0.005, xf + 0.002, -0.32); }",
        "  else if (style === 'wire') for (let s = 0; s < n; s++) { const a = s / n * Math.PI * 2; spoke(a, 0.0025, 0.002, xf + 0.004, 0.5); spoke(a + Math.PI / n, 0.0025, 0.002, xf + 0.002, -0.5); } // (round 61: wire spokes, laced both ways)\n"
        "  else if (style === 'wood') for (let s = 0; s < n; s++) spoke(s / n * Math.PI * 2, 0.024, 0.017, xf + 0.003, 0); // (round 61: an artillery wheel's wooden spokes)\n"
        "  else if (style === 'mesh') for (let s = 0; s < n; s++) { const a = s / n * Math.PI * 2; spoke(a, 0.006, 0.005, xf + 0.004, 0.32); spoke(a, 0.006, 0.005, xf + 0.002, -0.32); }")
    # ---- Race Friends: version 15 (a build's code carries its tyres) ----
    rep("const MP_V = 14,", "const MP_V = 15,")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def page_ft(st, rep):
    """the flexible ring (on the artifact, ft55.js)"""
    rep("function ftPrep(S) { if (!S || !S.tyreC || S.tandem) return; const WH = wheelOf(S), pD = tyrePoptOf(S.tyreC); for (const TB of tyreBuild(S)) ftRing(TB, WH, pD); }",
        "function ftPrep(S) { if (!S || !S.tyreC || S.tandem) return; const WH = wheelOf(S), pD = tyrePoptOf(S.tyreC); tyreBuild(S).forEach((TB, j) => ftRing(TB, S.tyRAx ? ty61WH(S, WH, j) : WH, S.tyreCx ? tyrePoptOf(S.tyreCx[j]) : pD)); } // (round 61: each axle's own radius and pressure)")
    rep("    P.gz[j] = TC.mu * Math.max(0.86, dT < 0 ?", "    P.gz[j] = TC.mu * Math.max(TC.gkMin || 0.86, dT < 0 ?")

def page_wv(st, rep):
    """the detailed wheels (on the artifact, wv35.js)"""
    rep("  const spokes = style === 'mesh' ? { n: ns || 10,", "  const spokes = style === 'wire' ? { n: ns || 20, w1: 0.005, w2: 0.004, t: 0.005, sw: 0.5, arms: [[0, 1, 0], [0, -1, -0.004]] } : style === 'wood' ? { n: ns || 12, w1: 0.05, w2: 0.034, t: 0.032, sw: 0 } : style === 'mesh' ? { n: ns || 10,")
    rep("WV_PAT.stud = WV_PAT.winter; WV_PAT.xc = WV_PAT.mt;",
        "WV_PAT.stud = WV_PAT.winter; WV_PAT.xc = WV_PAT.mt;\n"
        "// (round 61: a slick's whole face, the grooved slick's four grooves, a vintage tyre's ribs and its non-skid bars)\n"
        "WV_PAT.slick = { n: 60, b: [[-1.02, 1.02, 0, 1, 0, 1]] }; WV_PAT.smooth = WV_PAT.slick;\n"
        "WV_PAT.groove = { n: 60, b: [[-1.02, -0.6, 0, 1, 0, 1], [-0.5, -0.05, 0, 1, 0, 1], [0.05, 0.5, 0, 1, 0, 1], [0.6, 1.02, 0, 1, 0, 1]] };\n"
        "WV_PAT.rib = { n: 60, b: [[-1.02, -0.62, 0, 1, 0, 1], [-0.48, -0.08, 0, 1, 0, 1], [0.08, 0.48, 0, 1, 0, 1], [0.62, 1.02, 0, 1, 0, 1]] };\n"
        "WV_PAT.block = { n: 36, b: [[-1.02, -0.08, 0, 0.62, 0, 1], [0.08, 1.02, 0.5, 1.12, 0, 1]] };")
    rep("xc: 'XC-86 TRAIL', mt: 'MT-86 MUD', road: 'RD-86 ROAD' };", "xc: 'XC-86 TRAIL', mt: 'MT-86 MUD', road: 'RD-86 ROAD', slick: 'SL-86 SLICK', smooth: 'VT-86 PLAIN', groove: 'GS-86 GROOVED', rib: 'VT-86 RIBBED', block: 'VT-86 NON-SKID' };")
    rep("  fam(P, sh) { let f = null;", "  fam(P, sh) { if (sh && sh.own && WV_PAT[sh.wv]) return sh.wv; let f = null;")
    rep("    const R0 = wheelOf(P).R, K = carSetup(P), bk = K && K.bk, W = [];", "    const R00 = wheelOf(P).R, K = carSetup(P), bk = K && K.bk, W = [];")
    rep("      const w = rig.wheels[i], ax = i < 2 ? 0 : 1, sh = P.tySh[ax], sd = w.piv.position.x >= 0 ? 1 : -1, fam = this.fam(P, sh);",
        "      const w = rig.wheels[i], ax = i < 2 ? 0 : 1, sh = P.tySh[ax], sd = w.piv.position.x >= 0 ? 1 : -1, fam = this.fam(P, sh), R0 = P.tyRAx ? P.tyRAx[ax] : R00; // (round 61: each axle's own radius)")
    rep("const H = R0 - rb, sec = clamp(sh.sec || sh.W, 0.12, 0.42), tw = clamp(sh.tw || 0.88 * sec, 0.09, sec - 0.01),", "const H = R0 - rb, sec = clamp(sh.sec || sh.W, 0.07, 0.48), tw = clamp(sh.tw || 0.88 * sec, 0.04, sec - 0.01),")
    rep("const Bw = clamp((sh.rw || 7) * 0.0254, 0.1, sec - 0.02), cd = fam === 'tarmac' ? 0.002 : fam === 'snow' || fam === 'mt' || fam === 'xc' ? 0.006 : 0.004;",
        "const Bw = clamp((sh.rw || 7) * 0.0254, 0.04, sec - 0.02), cd = fam === 'tarmac' || fam === 'slick' || fam === 'groove' ? 0.002 : fam === 'snow' || fam === 'mt' || fam === 'xc' ? 0.006 : fam === 'smooth' || fam === 'rib' || fam === 'block' ? 0.007 : 0.004;")
    rep("    const D = c.dmg && c.dmg.mode === 'real' ? c.dmg : null, H = rig.dv, P = V.P, R0 = wheelOf(P).R, wear =", "    const D = c.dmg && c.dmg.mode === 'real' ? c.dmg : null, H = rig.dv, P = V.P, R00 = wheelOf(P).R, wear =")
    rep("      const w = rig.wheels[i], X = V.W[i], wh = c.w[i], Dw = D ? D.w[i] : null;", "      const w = rig.wheels[i], X = V.W[i], wh = c.w[i], Dw = D ? D.w[i] : null, R0 = X.R0 || R00; // (round 61: each axle's own radius)")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r61_i18n.js')
    if os.path.exists(ip): i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n)
    if which == 'site': page_ft(st, rep); page_wv(st, rep)
    else:
        d = os.path.dirname(path)
        for fn, fun in (('ft55.js', page_ft), ('wv35.js', page_wv)):
            fp = os.path.join(d, fn); s2 = open(fp, encoding='utf-8').read(); st2, rep2 = mk(s2, fp); fun(st2, rep2)
            open(fp, 'w', encoding='utf-8').write(st2['s']); print(f'{fp}: {st2["n"]} replacements')
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
