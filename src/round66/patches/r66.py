# Round 66: each car's aerodynamics as the sum of its parts, and the air the cars leave each other (drafting).
#  - r66_aero.js: each car's sheet of parts (its body from its drawing's cross-sections, its wheels, its radiator's air,
#    every fitting that works the air; a single-seater's from its build), matched to its researched figures; each step
#    the air each part meets (the car's motion less the wind, its turn, the wakes of the cars ahead) and the forces where
#    they act: drag, lift and downforce with yaw, pitch and ride height (ground effect, stall), wings' angle of attack,
#    the body's side force in yaw; the wakes (drafting), a nose close behind a tail, cars side by side.
#  - stepCar: its old sum of the air (downforce at the axles, drag through the centre of gravity, a side area) replaced
#    by the parts' (kept for AE66.on = false).
#  - engineSys and the brakes: the air through the radiator and over the brakes as each meets it (slower in a wake,
#    warmer with the heat the car ahead leaves in it).
#  - the damage: a fitting torn off (the damage view) takes its air with it in realistic damage; the body's repair puts
#    it back.
# Applied to the round 65 builds (work/site65, work/art65). Each replacement must match exactly once (or the count given).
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
    mod = open(os.path.join(HERE, 'r66_aero.js'), encoding='utf-8').read()
    # ---- the module, before the car's step ----
    rep("function stepCar(c, S, inp, dt, T, opts) {", mod + "\nfunction stepCar(c, S, inp, dt, T, opts) {")
    # ---- the air on the car: the parts' sum (the old sum kept for AE66.on = false) ----
    A0 = "  const rhoA = rhoAt(T, c.y), down = 0.5 * rhoA * S.aero[1] * u * u"
    A1 = "TY += fs * (S.sideZ || 0.25); }"
    s = st['s']; i0 = s.index(A0); i1 = s.index(A1, i0) + len(A1); old = s[i0:i1]
    if s.count(old) != 1 or old.count('\n') != 9: raise SystemExit('aero block not as expected')
    rep(old, "  // (round 66: the air on each of the car's parts, where each acts - see ae66Step; the old sum kept for AE66.on false)\n"
             "  if (AE66.on) ae66Step(c, S, K, M, V, Wv, T, info, DR, dt, push);\n  else {\n" + old + "\n  }")
    # ---- the engine's cooling: the air through its radiator as the radiator meets it, warmer in a wake ----
    rep("Ta = T.air != null ? T.air : 15, v = Math.abs(c.u), rn = clamp(c.rpm / S.redline, 0, 1.1);",
        "Ta = (T.air != null ? T.air : 15) + (AE66.on && c.ae66 ? c.ae66.dT || 0 : 0), v = AE66.on && c.ae66 && c.ae66.vc != null ? (c.ae66.vc >= 0 ? c.ae66.vc : -0.3 * c.ae66.vc) : Math.abs(c.u), rn = clamp(c.rpm / S.redline, 0, 1.1); // (round 66: the radiator's own air)")
    # ---- the brakes' cooling: the air over the wheels ----
    rep("vAir = Math.min(60, au), aK4", "vAir = Math.min(60, AE66.on && c.ae66 && c.ae66.vb != null ? c.ae66.vb : au), aK4")
    # ---- a fitting torn off takes its air with it (realistic damage); the body's repair puts it back ----
    rep("this.detach(rig, f, [h.nx, h.ny, h.nz]); const say = DETACH_SAY[f.tag]; if (say) Damage.say(say);",
        "this.detach(rig, f, [h.nx, h.ny, h.nz]); if (D.mode === 'real') (D.gone66 || (D.gone66 = {}))[f.tag] = 1; const say = DETACH_SAY[f.tag]; if (say) Damage.say(say);")
    rep("fix: D => { D.dents = []; D.aero = 0; D.ver++; } }", "fix: D => { D.dents = []; D.aero = 0; D.gone66 = null; D.ver++; } }")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r66_i18n.js')
    if os.path.exists(ip) and os.path.getsize(ip) > 0: i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
