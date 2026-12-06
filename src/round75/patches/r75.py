# Round 75: real road surfaces.
#  - r75_survey.js: a real course's road found in the survey's finest tiles and read on its own surface (r75Survey:
#    heights, crossfall, how sure); rwHeights lays the road through them down to some 14 m of wavelength where they are
#    sure, rwBankRaw takes their crossfall as measured; the course builder reads them for a player's own course.
#  - r75_st.js: the road's own temperature (RT75: the tyres, ice, drying); a real road's surface by the map's own words
#    (S75: grip dry and wet, unevenness, slabs, a loose road's make-up); the loose gravel moved by the tyres (GS75).
#  - MP_V 24: a page of round 74 lays the courses' heights as they were.
# Applied to the round 74 builds. Each replacement must match exactly once.
# usage: python3 patches/r75.py <index.html> <site|art> <old build> <new build>
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def page(st, rep):
    mod = open(os.path.join(HERE, 'r75_survey.js'), encoding='utf-8').read() + open(os.path.join(HERE, 'r75_st.js'), encoding='utf-8').read()
    # ---- the module, before rwCenter ----
    A = "// The road's middle line from the map's: the map draws a road as straight runs between its points; a real road bends\n"
    rep(A, mod + A)

    # ---- rwHeights: the survey's own heights where the pack has them ----
    rep("  const D0 = new Float64Array(n0), S0 = new Float64Array(n0), T0 = new Uint8Array(n0), V0 = [];\n",
        "  const D0 = new Float64Array(n0), S0 = new Float64Array(n0), T0 = new Uint8Array(n0), V0 = [], F75 = new Uint8Array(n0), al75 = R75.on && C.hf ? r75Al(C, CL) : null, P75 = al75 ? new Float64Array(n0) : null, w75 = R75.vc[0] * (C.hz < 16 ? 1.5 : 1); let nF75 = 0; // (round 75: F75 - the points read from the survey's fine tiles, see r75Survey)\n")
    rep("    D0[m] = at(along(m)); if (!rwYes(t.bridge) && !rwYes(t.ford) && C._rt) {",
        "    D0[m] = at(al75 ? al75[m] : along(m)); const f75 = al75 ? r75HAt(C, al75[m], R75._o) : null; if (al75) P75[m] = D0[m]; if (f75) D0[m] = f75[0]; if (!rwYes(t.bridge) && !rwYes(t.ford) && C._rt) {")
    rep(" : RW_VC[hw] || RW_VC.road);\n    if (CL.fk && CL.fk[m] > 0 && CL.fy[m] === CL.fy[m])",
        " : RW_VC[hw] || RW_VC.road); if (f75) { S0[m] = f75[1]; V0[m] = [w75, V0[m][1] + R75.vc[1], Math.min(V0[m][2], R75.vc[2])]; F75[m] = 1; nF75++; } // (round 75: the survey's road: as sure as its section is even, laid down to short waves)\n    if (CL.fk && CL.fk[m] > 0 && CL.fy[m] === CL.fy[m])")
    rep("    const one = new Float64Array(n).fill(1), lt = new Float64Array(n).fill(Math.pow(40 / (2 * Math.PI * STEP), 4)); y = rwWhit(one, y, lt); }\n",
        "    const one = new Float64Array(n).fill(1), lt = new Float64Array(n).fill(Math.pow(40 / (2 * Math.PI * STEP), 4)); if (nF75) { const l75 = Math.pow(R75.ease / (2 * Math.PI * STEP), 4); for (let j = 0; j < n; j++) if (F75[src(j)] && !st[j]) lt[j] = l75; } y = rwWhit(one, y, lt); } // (round 75: the survey's road eased over 10 m, not 40)\n")

    rep("  const w = w0.slice(), lz = lam.slice(); for (let j = 0; j < n; j++) lz[j] *= 16;\n",
        "  if (G75) for (let j = 0; j < n; j++) if (G75[src(j)]) w0[j] = 0; // (round 75: a short stretch the survey does not show between stretches it does - a bridge or an underpass the map does not have - is spanned from either side: the coarse model's heights there count for nothing)\n  const w = w0.slice(), lz = lam.slice(); for (let j = 0; j < n; j++) lz[j] *= 16;\n")

    L = "  for (let j = 0; j < n; j++) { const m = src(j), V = V0[m]; d[j] = D0[m]; sg[j] = S0[m]; st[j] = T0[m]; lam[j] = Math.pow(V[0] / (2 * Math.PI * STEP), 4); gmx[j] = V[1] * STEP; cmx[j] = STEP * STEP / V[2]; }\n"
    rep(L, "  const G75 = nF75 ? r75Tie(D0, P75, F75, T0, n0) : null; // (round 75: the stretches the survey does not show, tied to it at their ends; the short ones as supple as the survey's)\n" + L + "  if (nF75) r75Lam(lam, n); // (round 75: the line's stiffness eased from the survey's stretches into the others)\n")

    # ---- rwBankRaw: the survey's crossfall, as measured ----
    rep("along = o.CL && C.xs ? rwAlongOf(C, o.CL) : null, nat = (x, z) => rwNat(C, x, z), cz = rwCoarse(C);",
        "along = o.CL && (C.xs || (R75.on && C.hf)) ? rwAlongOf(C, o.CL) : null, nat = (x, z) => rwNat(C, x, z), cz = rwCoarse(C), fine75 = new Uint8Array(N);")
    rep("continue; meas[i] = rwXsAt(C, along(p.rwm)); }\n",
        "continue; meas[i] = rwXsAt(C, along(p.rwm)); if (R75.on && C.hf) { const f = r75HAt(C, r75Al(C, o.CL)[p.rwm], R75._o); if (f && f[2] === f[2]) { meas[i] = f[2]; fine75[i] = 1; } } } // (round 75: the fall across the road as the survey's own section has it)\n")
    rep("    if (m === m) { const bx = rwBankMax(p); if (race) v = cz ? r72Fall(m, des) : clamp(m, -bx, bx);",
        "    if (m === m && fine75[i]) { const bx = race ? rwBankMax(p) : R75.bank; v = clamp(m, -bx, bx); nm++; p.rwxs = 2; } // (round 75: read on the road itself, it is the road's)\n    else if (m === m) { const bx = rwBankMax(p); if (race) v = cz ? r72Fall(m, des) : clamp(m, -bx, bx);")

    # ---- the builder: the survey read along a player's own course ----
    rep("  say('land', 1);\n",
        "  say('land', 1);\n  say('fine', 0); let S75P = null; if (R75.on) { try { S75P = await r75Survey(F, RX, RZ, ways, segW, { z: R75.z, net, prog: f => say('fine', f) }); } catch (e) { S75P = null; } } say('fine', 1); // (round 75: the road read from the survey's finest tiles)\n")
    rep("xq: XQ, prof: new Float32Array(prof.map(h => h - y0)), pds, y0,",
        "xq: XQ, ...(S75P ? { hf: S75P.hf.map(h => h - y0), hq: S75P.hq, xf: S75P.xf, ho: S75P.ho, hd: S75P.hd, hz: S75P.hz, hs: S75P.hs } : {}), prof: new Float32Array(prof.map(h => h - y0)), pds, y0,")
    rep("survey: 'Measuring the roads’ widths', land: 'Fetching the land’s heights' }, share = { route: [0, 0.15], map: [0.15, 0.5], survey: [0.5, 0.58], land: [0.58, 1] };",
        "survey: 'Measuring the roads’ widths', land: 'Fetching the land’s heights', fine: 'Reading the road from the survey' }, share = { route: [0, 0.15], map: [0.15, 0.5], survey: [0.5, 0.58], land: [0.58, 0.88], fine: [0.88, 1] };")

    # ---- a real course's points: their mapped surface ----
    rep("  rwKerbs(T); // (a circuit's kerbs: see rw_race)\n",
        "  rwKerbs(T); // (a circuit's kerbs: see rw_race)\n  r75Tags(T); // (round 75: each point's surface as the map has it; the survey's stretches)\n")
    # (the generator's long swells: left to the survey where it was read)
    rep("along = ((rwVn(T, s, 23, 4.5, ns + 2) - 0.5) * 0.16 + (rwVn(T, s, 7, 0.5, ns) - 0.5) * 0.09) * ROADUN.long;",
        "along = ((rwVn(T, s, 23, 4.5, ns + 2) - 0.5) * 0.16 * (T.sw75 ? T.sw75[i] : 1) + (rwVn(T, s, 7, 0.5, ns) - 0.5) * 0.09) * ROADUN.long;")

    # ---- the layers: the shade kept; a loose road's own make-up; ice by the road's temperature ----
    rep("  const clay = GV.clay || 1, sand = GV.sand || 0, MOSS = ", "  const clay0 = GV.clay || 1, sand = GV.sand || 0, MOSS = ")
    rep("    const i = rowI(k), p = P[i], base = p.surf, s = k, w = p.w, ln = line[k], ins = Math.sign(kapS[i]) || 1, hl = hol[i], sh = shade[i];\n",
        "    const i = rowI(k), p = P[i], base = p.surf, s = k, w = p.w, ln = line[k], ins = Math.sign(kapS[i]) || 1, hl = hol[i], sh = shade[i];\n    const g75 = p.s75 && p.s75.gv, clay = g75 && g75.clay ? g75.clay : clay0; // (round 75: a real road's loose surface as the map has it - see S75)\n")
    rep("const loose0 = clamp((GV.loose || 0.32) + 0.22 * nz(70, 1.1, 81) - 0.1 * (pass - 1) + blown, 0.08, 0.7), sweep = clamp((GV.sweep || 0.62) + 0.18 * (pass - 1)",
        "const loose0 = clamp(((g75 && g75.loose) || GV.loose || 0.32) + 0.22 * nz(70, 1.1, 81) - 0.1 * (pass - 1) + blown, 0.08, 0.7), sweep = clamp(((g75 && g75.sweep) || GV.sweep || 0.62) + 0.18 * (pass - 1)")
    rep(" : (air < 1.5 && (wetW > 0.2 || night > 0.6) ? clamp((sh * 0.6 + hl * 0.4 + (bridge ? 0.6 : 0) - 0.35) * smooth(2, -2, air), 0, 1) : 0))",
        " : (airR < 1.5 && (wetW > 0.2 || night > 0.6) ? clamp((sh * 0.6 + hl * 0.4 + (bridge ? 0.6 : 0) - 0.35) * smooth(2, -2, airR), 0, 1) : 0))")
    rep("      const sealed = base === 'tarmac' || base === 'concrete', dirt0 = ",
        "      const airR = RT75.on && cond.rt ? Math.min(air + 3, air + (RT75.abs[base] || 0.8) * cond.rt.sun * (1 - sh) + cond.rt.sky * (bridge ? 1.6 : 1)) : air; // (round 75: the road's own temperature there, for its ice)\n      const sealed = base === 'tarmac' || base === 'concrete', dirt0 = ")
    rep("  return T.lay = { NR, A, B, line, sum, under: id === 'forest' || id === 'arctic' ? 'gravel' : 'tarmac', moss: MOSS > 0, ver: (T.lay ? T.lay.ver : 0) + 1 };\n",
        "  T.sh75 = shade; // (round 75: each point's shade, for the road's temperature)\n  return T.lay = { NR, A, B, line, sum, under: id === 'forest' || id === 'arctic' ? 'gravel' : 'tarmac', moss: MOSS > 0, ver: (T.lay ? T.lay.ver : 0) + 1 };\n")
    # ---- dressRoad and the weather as it changes: the road's temperature ----
    rep("  const snowRoad = T.surface === 'snow', o = { air: T.air, hour, snowing: T.snowing, W };\n",
        "  if (RT75.on) r75Env(T, Rg, hour, W, T.wet); else T.rt75 = null; // (round 75: the road's own temperature)\n  const snowRoad = T.surface === 'snow', o = { air: T.air, hour, snowing: T.snowing, W, rt: T.rt75 };\n")
    rep("    T.air = wxAir(W, airTemp0(this.Rg, this.t, W) + (Wn ? Wn.dT : 0)); T.rho = airDensity(T.alt || 0, T.air);\n",
        "    T.air = wxAir(W, airTemp0(this.Rg, this.t, W) + (Wn ? Wn.dT : 0)); T.rho = airDensity(T.alt || 0, T.air); if (RT75.on) r75Env(T, this.Rg, this.t, W, T.wet); // (round 75)\n")
    rep("* (1 + W.wind / 8) * clamp((air + 5) / 20, 0.15, 1.8) * (1 - Math.min(1, rainNow * 5));",
        "* (1 + W.wind / 8) * clamp(((RT75.on ? air + 0.6 * (RT75.abs[T.surface] || 0.8) * 1000 * Math.pow(Math.max(0, Math.sin(skyAt(Rg, this.t0 + t / 3600 - 1, this.moonAge).sunEl)), 1.15) * (1 - 0.75 * Math.pow(W.cloud, 3.4)) / (22 + 4 * W.wind) * 0.35 : air) + 5) / 20, 0.15, 1.8) * (1 - Math.min(1, rainNow * 5)); // (round 75: by the road's warmth - a wet road's, in the sun)")

    # ---- the tyres: their heat given to the road as well as the air; ice by its own temperature ----
    rep("  if (ty) { const aT = T.air != null ? T.air : 15, va = au + 1;\n",
        "  if (ty) { const aT = T.air != null ? T.air : 15, va = au + 1, rT75 = RT75.on && T.rt75 ? aT + RT75.k * (r75RoadT(T, c.hint | 0) - aT) : aT; // (round 75: rT75 - what a tyre on the ground gives its heat to: the air and the road)\n")
    rep("hA * (WH.tk ? WH.tk[1] * kN : 1), aT, TYRE_CAP * (WH.tk ? WH.tk[0] * kN : TKX ? TKX[i < 2 ? 0 : 1][0] : 1), rim, dt);",
        "hA * (WH.tk ? WH.tk[1] * kN : 1), on ? rT75 : aT, TYRE_CAP * (WH.tk ? WH.tk[0] * kN : TKX ? TKX[i < 2 ? 0 : 1][0] : 1), rim, dt);")
    rep("      tw.T += WH.tk ? dt * (Pin - hA * WH.tk[1] * K.NT[i] * (tw.T - aT)) / (TYRE_CAP * WH.tk[0] * K.NT[i]) : dt * (Pin - hA * (tw.T - aT)) / (TYRE_CAP * (TKX ? TKX[i < 2 ? 0 : 1][0] : 1));",
        "      { const aE = on ? rT75 : aT; tw.T += WH.tk ? dt * (Pin - hA * WH.tk[1] * K.NT[i] * (tw.T - aE)) / (TYRE_CAP * WH.tk[0] * K.NT[i]) : dt * (Pin - hA * (tw.T - aE)) / (TYRE_CAP * (TKX ? TKX[i < 2 ? 0 : 1][0] : 1)); }")
    rep("airT = T.air != null ? T.air : 15, iceR = iceGrip(airT, false), iceS = iceGrip(airT, true),",
        "airT = T.air != null ? T.air : 15, iceT75 = RT75.on && T.rt75 ? Math.min(0.5, r75RoadT(T, c.hint | 0)) : airT, iceR = iceGrip(iceT75, false), iceS = iceGrip(iceT75, true),")

    # ---- what a tyre meets: a real road's mapped surface; the loose gravel swept ----
    rep("  out.wet = T.wet || 0; out.pool = 0; out.trk = 0;\n  if (base === 'trap')",
        "  out.wet = T.wet || 0; out.pool = 0; out.trk = 0; out.b75 = ''; out.g75 = 1; out.lw75 = 1;\n  if (on && T.s75 && !lv) { const q = T.pts[clamp(Math.floor(dist / STEP), 0, T.pts.length - 1)].s75; if (q && !q.gv) { if (q.kind) base = q.kind; out.b75 = base; out.g75 = q.g || 1; out.lw75 = q.lw || 1; } } // (round 75: see S75)\n  if (base === 'trap')")
    rep("    const wl = wetW ? wetW * (1 - (WET_GRIP[k] || 1)) : 0, wr = 1 - (Tk.wk + 0.15 * wetW * Tk.pav) * Wk;\n    const mrk = Tk.mr * fk * (1 - wl * wetC)",
        "    const s75 = k === MX.b75, wl = wetW ? Math.min(0.9, wetW * (1 - (WET_GRIP[k] || 1)) * (s75 ? MX.lw75 : 1)) : 0, wr = 1 - (Tk.wk + 0.15 * wetW * Tk.pav) * Wk;\n    const mrk = Tk.mr * fk * (s75 ? MX.g75 : 1) * (1 - wl * wetC)")
    rep("spw && !wh.onRock && wh.surf !== 'ice' ? spurLay(T, spw.sp) : null); wh.surf = MX.main;",
        "spw && !wh.onRock && wh.surf !== 'ice' ? spurLay(T, spw.sp) : null); if (GS75.on && onR && wp.surf === 'gravel' && !wh.onRock && wh.Fz > 0 && T.lay) r75Sweep(T, wh, wi.dist, wi.lat, wi.w, Math.abs(c.u), Math.hypot(wh.slipL || 0, wh.slipT || 0)); wh.surf = MX.main; // (round 75: the loose stones this tyre moves)")
    rep("function startRun() {\n", "function startRun() {\n  if (GS75.on && G.T) r75SweepReset(G.T); // (round 75: the road as it was dressed)\n")
    rep("    const T = this.T; if (!T || !this.story) return; this.wxAt(this.wt, this.W);\n",
        "    const T = this.T; if (T && T.lay && T.lay.d75) r75SweepPaint(T); if (!T || !this.story) return; this.wxAt(this.wt, this.W);\n")

    # ---- the menu's conditions: the road's temperature ----
    rep("${W.name.toLowerCase()}, ${tC} °C, ${roadState(stageEnv(T))}.` + (T.surface === 'mixed'",
        "${W.name.toLowerCase()}, ${tC} °C, ${roadState(stageEnv(T))}.` + (RT75.on ? ` Road surface about ${Math.round(r75RoadTyp(T, Rg, P[c.time], W, T.wet || 0))} °C.` : '') + (T.surface === 'mixed'")

    # ---- the new texts ----
    I = "{ const K = ['race|watching the replay', 'The number of laps is picked on the menu.'], L = {"
    rep(I, "{ const K = ['Reading the road from the survey… {0}%', 'Road surface about {0} °C.'], L = { ko: ['측량 자료에서 노면을 읽는 중… {0}%', '노면 온도 약 {0} °C.'], ja: ['測量データから路面を読み取っています… {0}%', '路面温度は約 {0} °C。'], zh: ['正在从测绘数据读取路面… {0}%', '路面温度约 {0} °C。'],\n"
        "    es: ['Leyendo la carretera del levantamiento… {0}%', 'Superficie de la carretera a unos {0} °C.'], fr: ['Lecture de la route dans le relevé… {0}%', 'Surface de la route à environ {0} °C.'], de: ['Die Straße wird aus der Vermessung gelesen… {0}%', 'Fahrbahn etwa {0} °C.'] }; // (round 75)\n"
        "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K);\n"
        "    for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n" + I)

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    page(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    rep("MP_V = 23", "MP_V = 24")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
