#!/usr/bin/env python3
# Round 63: the Ballista in the Workshop with parts of its own, and its dash.
#  - Its module made over (r63_fm.js, written by t63/mk63_fm.py from round 62's): the car built from parts - wings by
#    kind and angle, floor, barge boards, sidepods, engine cover (an engine and a roll hoop where it is low or off),
#    wheelbase and tracks, each axle's wheels at their design's size, the running gear by its kind, the brakes by
#    theirs, a gear lever - and the dash: the display drawn live (a bar of revs under a printed scale, five shift
#    lights, the gear, the speed, the water) or dials.
#  - The build's keys for it (t63/r63_wsA.js, after the Workshop's own) and what they make of the car, its classes and
#    its tabs (t63/r63_wsB.js, after the module).
#  - The Workshop takes it as a body: its own build read from its figures (a petrol racing engine of the 1990s, built
#    as a Grand Prix engine is: gp), cleaned (its own parts kept, a closed car's put back), weighed (cuParts) and made
#    a car (cuSpec, cuDesign); the engine model's Grand Prix build (revs to 19,000, a lighter engine, its compression).
#  - Every other body's builds, their codes and their cars are as they were (a build carries the new keys only on this
#    body; the engine model's new figures apply only to an engine built gp).
# usage: python3 patches/r63.py PAGE site|art OLD NEW
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def page(st, rep, i18n):
    old = open(os.path.join(HERE, 'r62_fm.js'), encoding='utf-8').read()
    new = open(os.path.join(HERE, 'r63_fm.js'), encoding='utf-8').read()
    A = open(os.path.join(HERE, 't63', 'r63_wsA.js'), encoding='utf-8').read()
    B = open(os.path.join(HERE, 't63', 'r63_wsB.js'), encoding='utf-8').read()
    # ---- the module, and the Workshop's side of it after it; the build's keys after the Workshop's own ----
    rep(old, new + B)
    rep("CU_KEYS.push(...CU61_KEYS);", "CU_KEYS.push(...CU61_KEYS);\n" + A)
    # ---- the engine model: a Grand Prix build ----
    rep("U = CU_TUNE[B.tune] || CU_TUNE.race,", "U = B.gp === 1 ? CU_TUNE_GP : CU_TUNE[B.tune] || CU_TUNE.race,")
    rep("dz ? 2200 : 4500, dz ? 5200 : 11000), red = clamp(red0 + (B.rev || 0), dz ? 2000 : 4000, dz ? 5500 : 11500);",
        "dz ? 2200 : 4500, dz ? 5200 : B.gp === 1 ? 19000 : 11000), red = clamp(red0 + (B.rev || 0), dz ? 2000 : 4000, dz ? 5500 : B.gp === 1 ? 19500 : 11500);")
    rep("(dz ? (L > 5 ? 2.1 : 1.45) : 1);\n  m += {", "(dz ? (L > 5 ? 2.1 : 1.45) : 1);\n  if (B.gp) m *= B.gp === 1 ? 0.72 : 0.75; // (round 63: an engine made only for racing - 2 - and a Grand Prix engine - 1: magnesium, titanium, thin walls)\n  m += {")
    rep(": ({ road: 9.8, sport: 10.8, race: 12.5 }[B.tune]);", ": B.gp === 1 ? 13.5 : ({ road: 9.8, sport: 10.8, race: 12.5 }[B.tune]);")
    rep("'itb', 'feed'].concat(CU_PARTK.filter(k => k !== 'eng'));", "'itb', 'feed', 'gp'].concat(CU_PARTK.filter(k => k !== 'eng'));")
    # (a circuit car's gearing: top gear reaches the red line nearer its top speed than a rally car's does; the
    # Workshop's estimate of its pace with its driver already in its weight and its own tyres' grip)
    rep("vt = cuVmax(Ex.pmax, cdA, mass) * ({ short: 0.66, medium: 0.76, long: 0.88 }[C.gearing] || 0.76) *", "vt = cuVmax(Ex.pmax, cdA, mass) * ({ short: 0.66, medium: 0.76, long: 0.88 }[C.gearing] || 0.76) * (S.formula ? 1.237 : 1) *")
    rep("const R = wheelOf(S).R, gk = gearK(S), m = S.mass + 80, g = 9.81, K = carSetup(S),", "const R = wheelOf(S).R, gk = gearK(S), m = S.mass + (S.formula ? 0 : 80), g = 9.81, K = carSetup(S),")
    rep("shift = auto || cvt ? 0 : S.shiftUp || 0.12, mu = 1.1, crr = 0.015;", "shift = auto || cvt ? 0 : S.shiftUp || 0.12, mu = S.formula && S.tyDesign ? 0.95 * (TY61_RUB[S.tyDesign[1].rub] || { mu: 1.16 }).mu : 1.1, crr = 0.015;")
    # ---- a body the Workshop builds on ----
    rep("function cuBody(id) { return CU_STOCK.find(S => S.id === id && !S.formula) || null; }", "function cuBody(id) { return CU_STOCK.find(S => S.id === id) || null; }")
    rep("const L = CU_STOCK.filter(T => T.cls === c && !T.formula);", "const L = CU_STOCK.filter(T => T.cls === c);")
    rep("const S0 = cuBody(o.body) || (G.spec && !G.spec.cu && !G.spec.formula ? G.spec : CU_STOCK[0]);", "const S0 = cuBody(o.body) || (G.spec && !G.spec.cu ? G.spec : CU_STOCK[0]);")
    # (its own build read from its figures: petrol, the 1990s, an open exhaust, built gp; then its engine's parts,
    # its own parts and its tyres' design)
    rep("const fuel = cls === 'SP' ? 'diesel' : 'petrol', cams =", "const fuel = cls === 'SP' && !S0.formula ? 'diesel' : 'petrol', cams =")
    rep("exh: cls === 'SP' ? 'quiet' : ['WRC', 'R2'].includes(cls) ? 'sport' : 'open',", "exh: cls === 'SP' && !S0.formula ? 'quiet' : ['WRC', 'R2'].includes(cls) ? 'sport' : 'open',")
    rep("  if (asp === 'na') { let best = null; for (const tu of ['road', 'sport', 'race']) {", "  if (S0.formula) { B.gp = 1; B.tech = '90s'; }\n  if (asp === 'na') { let best = null; for (const tu of (S0.formula ? ['race'] : ['road', 'sport', 'race'])) {")
    rep("  Object.assign(B, cuStockParts(S0, B));\n", "  Object.assign(B, cuStockParts(S0, B));\n  if (S0.formula) Object.assign(B, FM63_DEF, FM63_STOCK0, { tyd: ty61Clean(FM62.tyd) });\n")
    # (a build made whole: the single-seater's keys only on its body; its tyres its own design; what a closed car's
    # parts would change put back)
    rep("  for (const [k, R] of CU_KEYS) { if (k === 'body') continue; const v = B0[k];", "  for (const [k, R] of CU_KEYS) { if (k === 'body' || (!S0.formula && k in FM63_DEF)) continue; const v = B0[k];")
    rep("    if (k === 'tyd') B.tyd = S0.cls === 'SP' ? '' : ty61Clean(v);", "    if (k === 'tyd') B.tyd = S0.cls === 'SP' && !S0.formula ? '' : ty61Clean(v);")
    rep("  if (S0.cls === 'SP') { B.susp = 'stock'; B.brakes = 'stock'; B.tyreF = D.tyreF; B.tyreR = D.tyreR; }\n  return B;", "  if (S0.cls === 'SP') { B.susp = 'stock'; B.brakes = 'stock'; B.tyreF = D.tyreF; B.tyreR = D.tyreR; }\n  if (S0.formula) fm63Clean(B, D);\n  return B;")
    # (its weight: its own parts with the rest, at its own wheelbase)
    rep("const X = cuShape(S0), wb = S0.wb, P = [], add =", "const X = cuShape(S0), wb = S0.formula ? B.fmWb / 100 : S0.wb, P = [], add =")
    rep("  if (cu35On(B)) P.push(...cu35Parts(B, S0, X));\n  return P;", "  if (cu35On(B)) P.push(...cu35Parts(B, S0, X));\n  if (S0.formula) P.push(...fm63Parts(B));\n  return P;")
    # (the car: its wheelbase; its own parts applied before the gearing is worked out and again at the end)
    rep("P = cuParts(B, S0, E), wb = S0.wb, sp0 = carSetup(S0).sp;", "P = cuParts(B, S0, E), wb = S0.formula ? B.fmWb / 100 : S0.wb, sp0 = carSetup(S0).sp;")
    rep("epos: B.pos === 'fmid' ? 'front' : B.pos, spares: B.spare, dur: cuDurability(B) });", "epos: B.pos === 'fmid' ? 'front' : B.pos, spares: B.spare, dur: cuDurability(B) });\n  if (S0.formula) fm63Apply(S, B, S0, false);")
    rep("  if (B.tyd) ty61Apply(S, B); // (round 61: its own tyres and wheels)", "  if (S0.formula) fm63Apply(S, B, S0, true); else if (B.tyd) ty61Apply(S, B); // (round 61: its own tyres and wheels; round 63: the single-seater's own parts)")
    rep("function cuDesign(S, B, S0, D0) {\n", "function cuDesign(S, B, S0, D0) {\n  if (D0.formula) return fm63Design(S, B, S0, D0); // (round 63)\n")
    # ---- the Workshop's screen: its tabs, its own rows ----
    rep("const add = (...a) => box.append(...a.filter(Boolean)), seg = (k, label, opts) => this.seg(k, opts || W[k], label);",
        "const add = (...a) => box.append(...a.filter(Boolean)), seg = (k, label, opts) => this.seg(k, opts || W[k], label);\n"
        "    fm63Tabs(this); if (S0.formula && fm63Tab(this, this.tab, add, B, S, S0)) { box.scrollTop = top; return; } // (round 63: the single-seater's own tabs)")
    rep("    ws35Tab(this, this.tab, add, B, S, S0, sp); // (round 35:", "    if (S0.formula) fm63After(this, this.tab, add, B, S, S0, box); else ws35Tab(this, this.tab, add, B, S, S0, sp); // (round 35:")
    rep("  const sp = S0.cls === 'SP', D = ty61Parse(B.tyd), el2 =", "  const sp = S0.cls === 'SP' && !S0.formula, D = ty61Parse(B.tyd), el2 =")
    # ---- a build's code: another body's as it was before (the single-seater's own keys, last in the list, left off it);
    # a code made before them read as before ----
    rep("return 'C' + CU_V + '.' + btoa(unescape(encodeURIComponent(JSON.stringify(CU_KEYS.map(([k]) => C[k])))))",
        "const S0c = cuBody(C.body), KS = S0c && S0c.formula ? CU_KEYS : CU_KEYS.slice(0, CU_KEYS.length - FM63_KEYS.length); return 'C' + CU_V + '.' + btoa(unescape(encodeURIComponent(JSON.stringify(KS.map(([k]) => C[k])))))")
    rep("- CU43_KEYS.length - CU61_KEYS.length) return null;", "- CU43_KEYS.length - CU61_KEYS.length - FM63_KEYS.length) return null;")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r63_i18n.js')
    if os.path.exists(ip): i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
