# Round 68: the Formula 3000, Formula 3, Formula Ford and Formula Vee classes each given a body of their own, drawn to
# their classes' real cars, in place of the Grand Prix car's tub with other parts on it.
#  - r68_fm.js: the four shapes (FM68), their builder (fm68BuildRig), running gear (fm68Mech), contact points and wall
#    boxes (fm68Shell, fm68Boxes); the factory draws a build by its shape (fm68Rig).
#  - A build's new key, fmShape (after every other key: a code made before it reads as before, and a build that was
#    one of the classes as they were is read as that class is now: fm68Old); the wheelbase's key in whole centimetres
#    from 2.00 m (a Formula Vee's is 2.12 m).
#  - r68_ws.js: the classes' own sizes and parts corrected; the Body tab's shape row; a shape's body drag, frame weight,
#    length and hull box.
#  - MP_V 19: a page of round 67 cannot read a single-seater's new code, and draws the classes as they were.
# Applied to the round 67 builds (work/site67, work/art67). Each replacement must match exactly once.
# usage: python3 patches/r68.py <index.html> <site|art> <old build> <new build>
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
    fm = open(os.path.join(HERE, 'r68_fm.js'), encoding='utf-8').read()
    ws = open(os.path.join(HERE, 'r68_ws.js'), encoding='utf-8').read()
    # ---- the shapes and their builder, after the first car's; the Workshop's part after the Workshop's ----
    A = "// ==== ROUND 63: THE SINGLE-SEATER IN THE WORKSHOP ====\n"
    rep(A, fm + A)
    Bq = "  else if (tab === 'paint') drop(['roof']);\n}\n"
    rep(Bq, Bq + ws)
    # ---- the build's key for its shape, last of all; the wheelbase in whole centimetres from 2.00 m ----
    rep("CU_KEYS.push(...FM63_KEYS);",
        "CU_KEYS.push(...FM63_KEYS);\nconst FM68_KEYS = [['fmShape', ['gp', 'f3000', 'f3', 'ff', 'vee']]]; FM63_DEF.fmShape = 'gp'; CU_KEYS.push(...FM68_KEYS); FM63_KEYS.find(q => q[0] === 'fmWb')[1] = [200, 340, 1]; /* (round 68: a build's body shape) */")
    rep("CU_KEYS.slice(0, CU_KEYS.length - FM63_KEYS.length)", "CU_KEYS.slice(0, CU_KEYS.length - FM63_KEYS.length - FM68_KEYS.length)")
    rep("- CU61_KEYS.length - FM63_KEYS.length) return null;", "- CU61_KEYS.length - FM63_KEYS.length - FM68_KEYS.length) return null;")
    rep("  if (S0.formula) fm63Clean(B, D);\n  return B;", "  if (S0.formula) { fm68Old(B, B0); fm63Clean(B, D); } /* (round 68: a class as it was, read as it is now) */\n  return B;")
    # ---- drawn, struck and boxed by its shape ----
    rep("return D && D.formula ? fm62BuildRig(this, id, o) : b0.call(this, id, o); };", "return D && D.formula ? fm68Rig(this, id, o) : b0.call(this, id, o); };")
    rep("function fm62Shell(S, K, y0, pts) {\n", "function fm62Shell(S, K, y0, pts) {\n  { const K8 = fm68Of(S); if (K8) return fm68Shell(S, K, y0, pts, K8); } /* (round 68: a class's own body) */\n")
    rep("function fm64Boxes(S, K, y0, boxes) {\n", "function fm64Boxes(S, K, y0, boxes) {\n  { const K8 = fm68Of(S); if (K8) return fm68Boxes(S, K, y0, boxes, K8); } /* (round 68) */\n")
    rep("    else { x = (Math.random() - 0.5) * 0.3; y = 0.42; z = Mz(0.45) + aF; } }",
        "    else { x = (Math.random() - 0.5) * 0.3; y = 0.42; z = Mz(0.45) + aF; }\n    { const K8 = fm68K(Q); if (K8) { const R8 = K8.rad; x = (Math.random() < 0.5 ? -1 : 1) * (R8.x + 0.1 * Math.random()); y = R8.y + 0.12; z = fm68M(Q.wb, K8)(R8.u + 0.2 * Math.random()) + aF; } } } /* (round 68: where a shape's radiators are) */")
    # ---- what a shape does to the car the physics drives ----
    rep("S.len = cuR3((S0.len || 4.45) - (2.95 - wb));", "S.len = fm68Len(B) || cuR3((S0.len || 4.45) - (2.95 - wb));")
    rep("'fmSusp', 'fmRhF', 'fmRhR', 'tyd') ? S0.aero.slice() : fm63Aero(B, S0);", "'fmSusp', 'fmRhF', 'fmRhR', 'tyd', 'fmShape') ? S0.aero.slice() : fm63Aero(B, S0);")
    rep("  S.fm = { fw: B.fmFW,", "  S.fm = { shape: B.fmShape, fw: B.fmFW,")
    rep("[B.fmFrame] + 13 * (wb - 2.95), -1.3, 0.3);", "[B.fmFrame] + 13 * (wb - 2.95) + fm68Kg(B), -1.3, 0.3); { const bl = fm68Bal(B); if (bl) { add('balR', bl, -wb, 0.3); add('balF', -bl, 0, 0.3); } }")
    rep("let cd = 0.195 + 0.48 * 2 *", "let cd = fm68Cd0(B) + 0.48 * 2 *")
    rep("const cdT = 0.195 + (B.fmPods", "const cdT = fm68Cd0(B) + (B.fmPods")
    rep("rzr: M(-2.6) + wb / 2 });\n  return D;", "rzr: M(-2.6) + wb / 2 });\n  fm68Hull(D, S, B);\n  return D;")
    # ---- the Workshop: the shape's row under the classes; the wheelbase from 2.00 m in centimetres ----
    rep("el('small', { text: note, style: 'display:block' })))));\n    return false; }",
        "el('small', { text: note, style: 'display:block' })))));\n    add(W.sec('Body shape'), W.row('Shape', seg('fmShape', 'Body shape'), FM68_NOTE[B.fmShape]));\n    return false; }")
    rep("W.slider('fmWb', 240, 340, 5,", "W.slider('fmWb', 200, 340, 1,")
    # ---- the Workshop's car on show redrawn when one of the single-seater's own parts changes (since round 63 it was
    # redrawn only when a part of a saloon car's changed with it, as a class's button does, or when the build was saved) ----
    rep("const look = WS_LOOK.map(k => this.B[k]).join('|'), keep =",
        "const look = WS_LOOK.map(k => this.B[k]).join('|') + (this.B.fmShape != null ? '|' + FM63_KEYS.concat(FM68_KEYS).map(q => this.B[q[0]]).join('|') + '|' + [this.B.name, this.B.drive, this.B.box].join('|') : ''), keep =")
    # ---- a race's version ----
    rep("MP_V = 18,", "MP_V = 19,")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r68_i18n.js')
    if os.path.exists(ip) and os.path.getsize(ip) > 0: i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
