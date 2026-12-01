# Round 64: every series' tyres and wheels.
#  - The classes' tyres as round 61's designs (r64_ty.js): new constructions (oval, drag, dirt, kart, truck,
#    cross-country), treads, each class's rubber compounds and wheels, and the classes' tyres to start from in the
#    Workshop, class by class.
#  - What a racing compound does as it is raced: graining slid cold, blistering overheated, the cliff when worn - on
#    the new racing compounds only (x64); every other tyre runs as it did.
#  - Tyre warmers by the compound's own rule; the detailed wheels' new treads, the compound's band on the sidewall;
#    the stage's tyre line; Race Friends version 17 (a build's code can name the new compounds).
# Applied to the round 63 builds (work/site63, work/art63). Each replacement must match exactly once (or the count given).
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    def between(a, b, new):
        s0 = st['s']
        if s0.count(a) != 1 or s0.count(b) != 1: raise SystemExit(f'{path}: between: {s0.count(a)} of {a[:80]!r}, {s0.count(b)} of {b[:80]!r}')
        i, j = s0.index(a), s0.index(b)
        if j < i: raise SystemExit(f'{path}: between: out of order {a[:60]!r}')
        st['s'] = s0[:i] + new + s0[j + len(b):]; st['n'] += 1
    return st, rep, between

GK = "gk = TC.mu * Math.max(TC.gkMin || 0.86, dT < 0 ? 1 - 0.12 * Math.pow(Math.max(0, -dT - 0.35), 2) : 1 - 0.15 * Math.pow(Math.max(0, dT - 0.25), 2)) * Math.max(0.9, 1 - (dp < 0 ? 0.025 : 0.05) * dp * dp);"

def page(st, rep, between, i18n):
    """the page's own script (on the artifact, its index.html)"""
    mod = open(os.path.join(HERE, 'r64_ty.js'), encoding='utf-8').read()
    rep("function ws61Tab(W, add, B, S, S0) {", mod + "function ws61Tab(W, add, B, S, S0) {")
    # ---- a size as its class writes it; a racing construction's always by its diameter ----
    rep("  const K = TY61_CON[d.con], D = d.rim * 25.4 + 2 * d.AR / 100 * d.W;\n  if ((d.con === 'canvas'", "  const K = TY61_CON[d.con], D = d.rim * 25.4 + 2 * d.AR / 100 * d.W;\n  if (K.dim) return ty64Dim(d, K, D); // (round 64)\n  if ((d.con === 'canvas'")
    rep("  if (d.pat === 'slick' || d.pat === 'gslick') return `${d.W}/${Math.round(D / 5) * 5}-${d.rim}`;", "  if (d.pat === 'slick' || d.pat === 'gslick' || d.con === 'race') return `${d.W}/${Math.round(D / 5) * 5}-${d.rim}`;")
    # ---- a racing compound's own behaviour; its warmers ----
    rep("  _ty61C.set(key, C); return C;", "  ty64Comp(C, d); _ty61C.set(key, C); return C; // (round 64: a racing compound's graining, blistering and cliff)")
    rep("  S.tyDesign = D; S.tyres = [D[0].W, D[1].W]; S.tyreSize = [ty61Dim(D[0]), ty61Dim(D[1])]; delete S.rimD; delete S.rimK;",
        "  S.tyDesign = D; S.tyres = [D[0].W, D[1].W]; S.tyreSize = [ty61Dim(D[0]), ty61Dim(D[1])]; delete S.rimD; delete S.rimK;\n"
        "  { const w64 = Math.max((TY61_RUB[D[0].rub] || {}).warm || 0, (TY61_RUB[D[1].rub] || {}).warm || 0); if (w64) S.blanket = w64; } // (round 64: out of its warmers, where its class has them)")
    rep("    const hot = ((TY61_RUB[D[0].rub] || {}).Topt || 0) >= 80; if (hot) S.blanket = S0.blanket || 80; else delete S.blanket; }",
        "    const R6 = TY61_RUB[D[0].rub] || {}, hot = R6.warm != null ? R6.warm > 0 : (R6.Topt || 0) >= 80; if (hot) S.blanket = R6.warm || S0.blanket || 80; else delete S.blanket; } // (round 64: a class's own rule on warmers)")
    # ---- in the physics: its grip (both tyre models' levels), its state as it slides ----
    rep(GK, GK + " if (TC.x64) gk *= ty64K(tw, TC);", 2)
    rep("TYRE_LIFE * (TKX ? TKX[G.front ? 0 : 1][2] : 1))); }\n    // (along and across the car, for the suspension's links)",
        "TYRE_LIFE * (TKX ? TKX[G.front ? 0 : 1][2] : 1))); if (TC.x64) ty64Step(tw, TC, Pw, dt); }\n    // (along and across the car, for the suspension's links)")
    rep("X.slipV = slipV; X.heat = TY.heat;", "X.slipV = slipV; X.heat = TY.heat * (TC && TC.x64 ? TC.x64.hk : 1);")
    rep("    if (ty) { const tw = ty[i]; tw.P = Pw * TY.heat;", "    if (ty) { const tw = ty[i]; tw.P = Pw * TY.heat * (TC.x64 ? TC.x64.hk : 1);")
    rep("X.Topt = TC ? TC.Topt : 40; ftWheel(X);", "X.Topt = TC ? TC.Topt : 40; ftWheel(X); if (tw && TC && TC.x64) ty64Step(tw, TC, wh.ftPw || 0, dt);")
    rep("${Math.round(wr * 100)}% worn.`;\n}", "${Math.round(wr * 100)}% worn.` + ty64Report(c, S);\n}")
    # ---- the Workshop's Tyres tab ----
    between("  const opt = (v, t) => el('option', { value: v, text: t }), pre = el('select', { class: 'wsSel', 'aria-label': 'Start from a real tyre' });",
            "  add(W.row('Start from a real tyre', pre, 'Sets both axles to it; change anything after.'));",
            "  const opt = (v, t) => el('option', { value: v, text: t }); ty64Pick(W, add, opt); // (round 64: class by class)")
    rep("const s = el('select', { class: 'wsSel', 'aria-label': label }); for (const [v, t] of TY61_WORDS[k]) s.append(opt(v, t)); s.value = d[k];",
        "const s = el('select', { class: 'wsSel', 'aria-label': label }); if (k === 'rub') ty64RubSel(s, opt); else for (const [v, t] of TY61_WORDS[k]) s.append(opt(v, t)); s.value = d[k];")
    rep("* TYRE_C.tS.wear)}× a rally tarmac tyre’s`)); };", "* TYRE_C.tS.wear)}× a rally tarmac tyre’s`), ...ty64Rows(q, C, el2)); };")
    # ---- the single-seater meets things by its own shape; its open wheels and suspension take their own blows ----
    rep("  const boxes =[[-H.hw, y0 + H.floor, H.zr, H.hw, y0 + H.belt, H.zf], [-H.rw, y0 + H.belt, H.rzr, H.rw, y0 + H.roof, H.rzf]];",
        "  const boxes =[[-H.hw, y0 + H.floor, H.zr, H.hw, y0 + H.belt, H.zf], [-H.rw, y0 + H.belt, H.rzr, H.rw, y0 + H.roof, H.rzf]];\n  if (S.formula) fm64Boxes(S, K, y0, boxes); // (round 64: its own parts' boxes, each wheel one)")
    rep("  for (const wh of c.w) if (wh.C) bar(wh.C[0], wh.C[1], wh.C[2], R0, [wh.C[0] - c.x, wh.C[1] - c.yb, wh.C[2] - c.z], null, true);",
        "  if (S.formula) fm64WheelBars(c, S, M, bar); else for (const wh of c.w) if (wh.C) bar(wh.C[0], wh.C[1], wh.C[2], R0, [wh.C[0] - c.x, wh.C[1] - c.yb, wh.C[2] - c.z], null, true); // (round 64: an open wheel as its tyre lies)")
    rep("    if (D && dvE > 1.2) dmgHit(c, h.kind, clamp(pb[0], -sh.hw, sh.hw), pb[1] + hc, pb[2], nb[0], nb[1], nb[2], dvE, -1, nb[1] > 0.7, E); // (from below: the floor takes it)",
        "    { const cw = S.formula ? (h.wheel > 0 && h.wheel !== true ? h.wheel - 1 : h.box && h.box.cw != null ? h.box.cw : -1) : -1; // (round 64: an open wheel's own blow, by the speed it met the thing at)\n"
        "      if (cw >= 0) { const dvc = Math.max(dvE, dv); if (D && dvc > 3) { dmgHit(c, h.kind, pb[0], pb[1] + hc, pb[2], nb[0], nb[1], nb[2], dvc, -1, false, null); const q = D.hits[D.hits.length - 1]; if (q && q.dv === dvc) q.cw = cw; } }\n"
        "      else { if (D && dvE > 1.2) dmgHit(c, h.kind, clamp(pb[0], -sh.hw, sh.hw), pb[1] + hc, pb[2], nb[0], nb[1], nb[2], dvE, -1, nb[1] > 0.7, E); // (from below: the floor takes it)\n"
        "        // (its front wing gives way and the wheel behind it takes three quarters of the blow)\n"
        "        if (S.formula && D && pb[2] > K.W[0].lz + 0.35 && Math.abs(pb[0]) > 0.3 && nb[1] < 0.5) { const dvw = 0.75 * Math.max(dvE, dv), iw = K.W.findIndex(G => G.lz > 0 && Math.sign(G.lx) === Math.sign(pb[0])); if (dvw > 3 && iw >= 0) { dmgHit(c, h.kind, pb[0], pb[1] + hc, pb[2], nb[0], nb[1], nb[2], dvw, -1, false, null); const q = D.hits[D.hits.length - 1]; if (q && q.dv === dvw) q.cw = iw; } } } }")
    rep("    if (h.w >= 0) { if (real) wheelStrike(D, h.w, h.dv); D.ev.push(h); continue; } // a tyre struck a rock: the tyre and rim take it",
        "    if (h.w >= 0) { if (real) wheelStrike(D, h.w, h.dv); D.ev.push(h); continue; } // a tyre struck a rock: the tyre and rim take it\n"
        "    if (h.cw != null) { FM64.ow = true; if (real) cornerBlow(D, h.cw, K.W[h.cw], h.dv, h); FM64.ow = !!S.formula; D.ev.push(h); continue; } // (round 64: an open wheel struck: its corner's alone)")
    rep("function applyHits(c, S) {\n", "function applyHits(c, S) {\n  FM64.ow = !!S.formula; // (round 64: open wheels and suspension)\n")
    rep("  W.arm = Math.max(0, W.arm - e / 13); W.rim = Math.min(1, W.rim + e / 18);", "  W.arm = Math.max(0, W.arm - e / (FM64.ow ? 5 : 13)); W.rim = Math.min(1, W.rim + e / 18);")
    rep("  if (W.broke && !W.off && dv > 15 && Math.random() < 0.5) { W.off = 1;", "  if (W.broke && !W.off && dv > (FM64.ow ? 8.5 : 15) && Math.random() < (FM64.ow ? 0.9 : 0.5)) { W.off = 1;")
    rep("      for (const b of BX) {\n        const cl = [clamp(l[0], b[0], b[3]),", "      for (const b of BX) { if (b.cw != null && c.dmg && c.dmg.w && c.dmg.w[b.cw] && c.dmg.w[b.cw].off) continue; // (round 64: a wheel torn off strikes nothing)\n        const cl = [clamp(l[0], b[0], b[3]),")
    # (a torn-off wheel's suspension: see fm64Torn)
    rep("      o = p.o * 3;\n      if (p.t === 'tube' || p.t === 'cone') { const A = pt(p.a), B = pt(p.b);",
        "      o = p.o * 3;\n      if (p.hid) { pos.fill(0, o, o + p.nv * 3); continue; }\n      if (p.t === 'tube' || p.t === 'cone') { const A = pt(p.a), B = pt(p.b);")
    rep("  mesh.onBeforeRender = (renderer, scene, camera) => MP.sync(rig, M, camera);\n  rig.root.add(mesh); MP.sync(rig, M, null); return M;",
        "  mesh.onBeforeRender = (renderer, scene, camera) => { fm64Torn(rig, M); MP.sync(rig, M, camera); };\n  rig.root.add(mesh); MP.sync(rig, M, null); return M;")
    rep("    rig.dv = { M, fits, panes,", "    if (rig.mech) rig.mech.own = rig; // (round 64: the running gear told whose damage to read)\n    rig.dv = { M, fits, panes,")
    rep("const MP_V = 16,", "const MP_V = 17,")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def page_ft(st, rep, between):
    """the flexible ring (on the artifact, ft55.js)"""
    rep("Math.pow(Math.max(0, dT - 0.25), 2)) * pk;", "Math.pow(Math.max(0, dT - 0.25), 2)) * pk; if (TC.x64) P.gz[j] *= ty64K(tw, TC, wj);")

def page_wv(st, rep, between):
    """the detailed wheels (on the artifact, wv35.js)"""
    rep("WV_PAT.block = { n: 36, b: [[-1.02, -0.08, 0, 0.62, 0, 1], [0.08, 1.02, 0.5, 1.12, 0, 1]] };",
        "WV_PAT.block = { n: 36, b: [[-1.02, -0.08, 0, 0.62, 0, 1], [0.08, 1.02, 0.5, 1.12, 0, 1]] };\n"
        "// (round 64: the classes' treads, each of its kind - four straight grooves; an intermediate's shallow chevrons; a full\n"
        "// wet's deep V round a centre rib; a GT wet's rib between two channels with angled grooves to the shoulders; an\n"
        "// all-weather racing tread; a rally rain tyre; a rallycross cut slick; a cross-country all-terrain; a dirt oval's bars;\n"
        "// a treaded control crossply's slanted blocks)\n"
        "WV_PAT.gp4 = { n: 60, b: [[-1.02, -0.55, 0, 1, 0, 1], [-0.45, -0.215, 0, 1, 0, 1], [-0.115, 0.115, 0, 1, 0, 1], [0.215, 0.45, 0, 1, 0, 1], [0.55, 1.02, 0, 1, 0, 1]] };\n"
        "WV_PAT.inter = { n: 44, b: [[-1.04, -0.03, 0, 0.84, 0.55, 1], [0.03, 1.04, 0, 0.84, -0.55, 1]] };\n"
        "WV_PAT.wetv = { n: 30, b: [[-0.1, 0.1, 0, 1, 0, 1], [-1.06, -0.17, 0, 0.6, 0.85, 1], [0.17, 1.06, 0, 0.6, -0.85, 1]] };\n"
        "WV_PAT.gtwet = { n: 36, b: [[-0.27, 0.27, 0, 1, 0, 1], [-1.05, -0.4, 0, 0.7, 0.4, 1], [0.4, 1.05, 0, 0.7, -0.4, 1]] };\n"
        "WV_PAT.aw = { n: 44, b: [[-1.05, -0.6, 0, 0.8, 0.2, 1], [-0.52, -0.08, 0, 1, 0, 1], [0.02, 0.5, 0, 1, 0, 1], [0.58, 1.05, 0.1, 0.9, -0.2, 1]] };\n"
        "WV_PAT.rwet = { n: 36, b: [[-0.14, 0.14, 0, 1, 0, 1], [-0.6, -0.22, 0, 0.75, 0.45, 1], [0.22, 0.6, 0, 0.75, -0.45, 1], [-1.08, -0.68, 0.1, 0.8, 0.3, 0.9], [0.68, 1.08, 0.1, 0.8, -0.3, 0.9]] };\n"
        "WV_PAT.rx = { n: 24, b: [[-0.5, 0.5, 0, 1, 0, 1], [-1.05, -0.58, 0, 0.8, 0.25, 1], [0.58, 1.05, 0, 0.8, -0.25, 1]] };\n"
        "WV_PAT.at = { n: 26, b: [[-0.3, 0.3, 0, 0.42, 0, 1], [-0.3, 0.3, 0.5, 0.92, 0, 1], [-0.85, -0.4, 0.2, 0.75, 0.15, 1], [0.4, 0.85, 0.2, 0.75, -0.15, 1], [-1.14, -0.92, 0, 0.5, 0, 0.9], [0.92, 1.14, 0.5, 1, 0, 0.9]] };\n"
        "WV_PAT.dirt = { n: 30, b: [[-1.0, -0.55, 0, 0.7, 0, 1], [-0.45, 0, 0.15, 0.85, 0, 1], [0.1, 0.55, 0, 0.7, 0, 1], [0.65, 1.02, 0.15, 0.85, 0, 1]] };\n"
        "WV_PAT.ff = { n: 32, b: [[-1.02, -0.52, 0, 0.8, 0.35, 1], [-0.44, 0.44, 0, 0.84, 0.35, 1], [0.52, 1.02, 0, 0.8, 0.35, 1]] };\n"
        "const WV64_FLAT = { gp4: 1, inter: 1, wetv: 1, gtwet: 1, aw: 1, rwet: 1, rx: 1 };")
    rep("rib: 'VT-86 RIBBED', block: 'VT-86 NON-SKID' };", "rib: 'VT-86 RIBBED', block: 'VT-86 NON-SKID', gp4: 'GP-86 GROOVED', inter: 'IN-86 INTERMEDIATE', wetv: 'WT-86 FULL WET', gtwet: 'WT-86 RAIN', aw: 'AW-86 ALL WEATHER', rwet: 'RR-86 RAIN', rx: 'RX-86 CROSS', at: 'AT-86 DESERT', dirt: 'DT-86 DIRT', ff: 'FF-86 CONTROL' };")
    rep("cd = fam === 'tarmac' || fam === 'slick' || fam === 'groove' ? 0.002 :", "cd = fam === 'tarmac' || fam === 'slick' || fam === 'groove' || WV64_FLAT[fam] ? 0.002 :")
    rep("sec = clamp(sh.sec || sh.W, 0.07, 0.48)", "sec = clamp(sh.sec || sh.W, 0.07, 0.58)")
    rep("const tkey = fam + ':' + sh.dim + ':' + sd; let tx = this.tex.get(tkey); if (!tx) { tx = wvTex(fam, sh.dim || '', sd < 0); this.tex.set(tkey, tx); }",
        "const band = sh.rub && typeof TY61_RUB !== 'undefined' && TY61_RUB[sh.rub] ? TY61_RUB[sh.rub].band || '' : '', tkey = fam + ':' + sh.dim + ':' + sd + ':' + band; let tx = this.tex.get(tkey); if (!tx) { tx = wvTex(fam, sh.dim || '', sd < 0, band); this.tex.set(tkey, tx); } // (round 64: its compound's band)")
    rep("function wvTex(fam, dim, fwd) {", "function wvTex(fam, dim, fwd, band) {")
    rep("  g.fillStyle = '#8f9296'; g.fillRect(1990, 121, 58, 7);", "  g.fillStyle = '#8f9296'; g.fillRect(1990, 121, 58, 7);\n  if (band) { g.fillStyle = band; g.fillRect(0, 12, 2048, 9); } // (round 64: a compound's colour round the sidewall)")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep, between = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r64_i18n.js')
    if os.path.exists(ip): i18n = open(ip, encoding='utf-8').read()
    page(st, rep, between, i18n)
    if which == 'site': page_ft(st, rep, between); page_wv(st, rep, between)
    else:
        d = os.path.dirname(path)
        for fn, fun in (('ft55.js', page_ft), ('wv35.js', page_wv)):
            fp = os.path.join(d, fn); s2 = open(fp, encoding='utf-8').read(); st2, rep2, bt2 = mk(s2, fp); fun(st2, rep2, bt2)
            open(fp, 'w', encoding='utf-8').write(st2['s']); print(f'{fp}: {st2["n"]} replacements')
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
