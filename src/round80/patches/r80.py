# Round 80: the tyre bank (an FMOD Studio bank of tyre, suspension, brake and crash sounds, with the CSP app that drives
# it) taken apart and measured, and the game's own sounds made by the same physical mechanisms (notes/r80-analysis.md;
# the measurements in claude/tyre-sounds-2026-12.md). Sound only: nothing here moves a car.
#  - The tyre on the road: the tread's blocks striking it and the carcass ringing (power as the speed squared) and the air
#    pumped out of its grooves and flowing out of the patch (as the speed to the fourth), shaped as the recorded rolls are
#    (a hump at 1.1 kHz, the carcass's low-mid the taller its sidewall, a groove resonance at 2 kHz, the top falling 8-12 dB
#    an octave) and by each tyre's own build (its width, sidewall, grooves). Before: a band sliding up with speed, 10-20 dB
#    too bright above 2.5 kHz, and no louder past 45 m/s.
#  - The squeal: from a tyre's own tread (its block's shear quarter-wave, from its depth and its rubber), starting as its
#    rubber slides at 0.8-1 m/s (as measured), higher as the car slows and when locked or spinning, and in three manners as
#    recorded - a clean howl, a noisier screech sliding fast or on coarse tarmac, and at walking pace a chatter beating at
#    the tyre's own rotational mode (40-50 Hz). Before: one howl near 1.1 kHz whatever the tyre or the slide.
#  - Grass torn and thrown by a spinning or sliding tyre (a broad swish to 8 kHz); the dampers' oil and valves through the
#    struts (50 Hz-1 kHz, most at 200-500 Hz, a chuckle as a fast stroke turns over); the cavity's ring at each tyre's own
#    pitch; a brake's squeal waxing and waning more deeply once a wheel turn, some pads squealing period-doubled; a crash
#    voiced by what the shell is built of (composite panels and tubs splintering brighter and longer, plastic duller and
#    shorter).
# Applied to round 79's builds (artifact C527, website E320). Each replacement must match exactly once.
import sys

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

# ---------------- the game: what the sound model is told ----------------
def game(st, rep):
    rep("function r76Body(S) {\n  const key = (S.id || '') + ':' + (S.cuV || 0); if (S._b76 && S._b76.key === key) return S._b76;",
        "// (round 80) each axle's tyres as they sound (see the chassis sound model): section width, overall diameter, sidewall\n"
        "// height (m), tread depth (m), the share of the tread that is grooves, the rubber's shear modulus (MPa); the tread\n"
        "// ring's own rotational mode against the rim (Hz: the carcass's longitudinal stiffness over the belt's mass - what a\n"
        "// sliding tyre's chatter beats at) and the air cavity's first ring (Hz: the speed of sound over the cavity's mean\n"
        "// circumference)\n"
        "function r80Ty(S) {\n"
        "  let TB = null; try { TB = tyreBuild(S); } catch (e) { TB = null; } const WH = wheelOf(S);\n"
        "  return [0, 1].map(j => { const T = TB && TB[j], SH = T && T.sheet, W = T && T.B > 0 ? T.B : 0.205, D = SH && SH.D > 0 ? SH.D : 2 * (WH.R || 0.31), H = T && T.H > 0 ? T.H : 0.12;\n"
        "    const mB = SH ? 0.6 * (SH.mass - (SH.mousse ? 2.5 : 0)) : 6.5, kL = SH && SH.clongC > 0 ? SH.clongC : 4.6e5;\n"
        "    return { w: W, d: D, h: H, td: T && T.h0 > 0 ? T.h0 : 0.008, vd: T && T.void != null ? T.void : 0.2, g: T && T.G > 0 ? T.G : 1.8,\n"
        "      fr: clamp(Math.sqrt(kL / Math.max(2, mB)) / (2 * Math.PI), 25, 70), fc: clamp(343 / (Math.PI * Math.max(0.3, D - H)), 150, 320) }; });\n"
        "}\n"
        "function r76Body(S) {\n"
        "  const k0 = (S.id || '') + ':' + (S.cuV || 0); if (S._b76 && S._b76.k0 === k0 && S._b76.tc === S.tyreC && S._b76.tcx === S.tyreCx) return S._b76; // (round 80: and its tyres)\n"
        "  const key = k0 + ':' + (S.tyreCx ? S.tyreCx.map(c => (c && (c.name || c.fam)) || '').join('/') : (S.tyreC && (S.tyreC.name || S.tyreC.fam)) || '');")
    rep("    wing: Math.min(2, wing), canard, scoop, mirror: fm ? 0 : 1, cyl: S.cyl || 4 };\n}",
        "    wing: Math.min(2, wing), canard, scoop, mirror: fm ? 0 : 1, cyl: S.cyl || 4, ty80: r80Ty(S),\n"
        "    // (round 80) what its shell is built of, for its crashes: the share in composite (a single-seater's carbon tub, or its\n"
        "    // glass-fibre body on a metal frame; a rally car's light bonnet, boot lid and doors) and in plastic (a road car's\n"
        "    // bumpers and trim)\n"
        "    mat80: { comp: fm ? (b.fmFrame === 'alloy' || b.fmFrame === 'steel' ? 0.5 : 0.9) : clamp((b.bonnet === 'carbon' || b.bonnet === 'light' ? 0.14 : 0) + (b.boot === 'light' ? 0.08 : 0) + (b.doors === 'light' ? 0.22 : 0), 0, 0.6),\n"
        "      pl: fm ? 0.05 : road ? 0.35 : 0.12 }, k0, tc: S.tyreC, tcx: S.tyreCx };\n}")

# ---------------- the sound model ----------------
def dsp(st, rep):
    # the rehearsal: a car with tyres and a build, and scenes for the new paths (a slow chatter, a fast screech, grass torn)
    rep("    { v: 4, view: 1, surf: 2, rough: 0.9, shake: 9, buzz: 0, b76s: { key: 'warm', seed: 0.37, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.6, age: 0.4, strut: 1, race: 1, dF: 0.3, dR: 0.28, wing: 0.6, canard: 1, scoop: 1, mirror: 1, cyl: 4 },",
        "    { v: 4, view: 1, surf: 2, rough: 0.9, shake: 9, buzz: 0, b76s: { key: 'warm', seed: 0.37, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.6, age: 0.4, strut: 1, race: 1, dF: 0.3, dR: 0.28, wing: 0.6, canard: 1, scoop: 1, mirror: 1, cyl: 4,\n"
        "      ty80: [{ w: 0.205, d: 0.648, h: 0.133, td: 0.013, vd: 0.4, g: 1.8, fr: 40, fc: 212 }, { w: 0.205, d: 0.648, h: 0.133, td: 0.013, vd: 0.4, g: 1.8, fr: 40, fc: 212 }], mat80: { comp: 0.4, pl: 0.12 } },")
    rep("    { v: 10, view: 0, surf: 2, scr: 6, scrK: 7, b76: { tw: 0.2, ay: 0.5, rpm: 2000, thr: 0.2, run: 1, dmg: 0.2 }, w: wh({ s: 2, vr: 10, dv: -0.6, fy: 0.5, bp: 0, bt: 200 }) }\n  ];",
        "    { v: 10, view: 0, surf: 2, scr: 6, scrK: 7, b76: { tw: 0.2, ay: 0.5, rpm: 2000, thr: 0.2, run: 1, dmg: 0.2 }, w: wh({ s: 2, vr: 10, dv: -0.6, fy: 0.5, bp: 0, bt: 200 }) },\n"
        "    // (round 80: a slide at walking pace - the chatter; a fast slide on coarse tarmac - the screech; grass torn; the dampers)\n"
        "    { v: 3, view: 0, surf: 1, rough: 0.1, scr: 0, w: wh({ s: 1, vr: 3, vs: 2.5, rho: 1.3, dv: 0.9 }) },\n"
        "    { v: 25, view: 1, surf: 1, rough: 0.45, w: wh({ s: 1, vr: 22, vs: 12, rho: 1.4, dv: -0.9 }) },\n"
        "    { v: 14, view: 0, surf: 4, rough: 0.3, w: wh({ s: 4, vr: 20, vs: 8, rho: 1.6, dv: 0.5 }) }\n  ];")
    # the wheel's new parts
    rep("      this.lumR = 0; this.lum = 0; // (round 78: a field's lumps)\n",
        "      this.lumR = 0; this.lum = 0; // (round 78: a field's lumps)\n"
        "      // (round 80) the tyre on the road: the tread's blocks and the carcass (its hump, its low-mid), the grooves' air (their\n"
        "      // resonance, the broad top) - each a band and its top's fall; grass torn and thrown; the damper's stroke and its turns\n"
        "      this.r8V1 = new BQ(); this.r8V2 = new BQ(); this.r8L1 = new BQ(); this.r8L2 = new BQ(); this.r8G1 = new BQ(); this.r8G2 = new BQ(); this.r8A1 = new BQ(); this.r8A2 = new BQ();\n"
        "      this.aR8 = 0; this.aR8V = 0; this.aR8L = 0; this.aR8G = 0; this.aR8A = 0; this.tfH = new BQ(); this.tfL = new BQ(); this.tfB = new BQ(); this.aTurf = 0;\n"
        "      this.sqN = 0; this.sqC = 0; this.sqL = 0; this.dvP = 0; this.dvA = 0; this.l8z = 0; this.a8z = 0; this.tfz1 = 0; this.tfz2 = 0;\n")
    rep("      this.W = [0, 1, 2, 3].map(i => new Wheel(i));\n",
        "      this.W = [0, 1, 2, 3].map(i => new Wheel(i));\n"
        "      for (const w of this.W) { w.r8V1.set('bp', R80F[0], R80F[1], sr); w.r8V2.set('lp', R80F[2], 0.7, sr); w.r8L1.set('bp', R80F[3], R80F[4], sr);\n"
        "        w.r8A1.set('bp', R80F[5], R80F[6], sr); w.r8G1.set('bp', R80F[8], R80F[9], sr); w.r8G2.set('lp', R80F[8] * 1.3, 0.7, sr);\n"
        "        w.tfB.set('bp', 1150, 0.9, sr); } // (round 80)\n"
        "      const op80 = f => 1 - Math.exp(-TAU * f / sr); this.R8P = [op80(900), op80(0.75 * R80F[7]), op80(140), op80(6500)]; // (round 80: one-pole falls - the carcass's top, the air's (a single pole set lower to fall as the fitted pair does), grass's bottom and top)\n")
    rep("  const KB78 = 0.1, GRS78 = 2;",
        "  const KB78 = 0.1, GRS78 = 2;\n"
        "  // (round 80) the tyre on the road: its bands, fitted to the three recorded rolls together (their third octaves from\n"
        "  // 100 Hz to 12.5 kHz within 1.1-1.3 dB rms): the tread's hump (band Hz, Q, its top's fall Hz), the carcass's low-mid\n"
        "  // (Hz, Q), the air's broad top (Hz, Q, fall Hz), the grooves' resonance (Hz, Q); the level at 25 m/s; grass torn;\n"
        "  // the dampers' stroke; a crash's composite pieces\n"
        "  const R80F = [1103, 2.1, 1400, 174, 0.88, 3500, 0.34, 8000, 2000, 2.15], R80K = 0.056, TURF80 = 0.065, DMP80 = 0.0016;")
    # the controls each block
    rep("      w.roar.set('bp', (380 + 9 * Math.min(vc, 60)) | 0, 0.8, sr); w.aRoar = on * (hard * (1 - 0.25 * wetK) + 0.3 * I) * 0.07 * fast3 * ld;\n"
        "      w.aAir = w.aRoar * 0.55 * cl(vc / 28, 0, 1.6); if (w.aAir > 1e-6) w.airF.set('bp', (1100 + 8 * Math.min(vc, 60)) | 0, 1.2, sr);\n"
        "      w.aPit = w.aRoar * 0.3 * (1 - 0.6 * wetK); if (w.aPit > 1e-6) w.pitF.set('bp', cl(vc / 0.034, 120, 3200) | 0, 7, sr);\n",
        "      // (round 80) the tyre on the road (tarmac, concrete, cobbles; clear ice barely): the tread's blocks striking it and the\n"
        "      // carcass ringing, their power growing a little faster than the speed squared (as the speed to the 2.9) - a hump at 1.1 kHz, and the carcass's low-mid, the more the\n"
        "      // taller its sidewall against its width - and the air pumped out of its grooves (their resonance at 2 kHz) and flowing\n"
        "      // out of the patch (the broad top), their power as the speed to the fourth, the more grooves the more of it (as the\n"
        "      // recorded rolls, and as tyre/road noise is found to grow: about 10 dB a doubling of speed). Coarser tarmac than a\n"
        "      // typical road (its roughness 0.15) shakes the tread more and pumps less; water hushes both. The tyre's own speed over the road: a locked one is silent here\n"
        "      w.aRoar = 0; w.aAir = 0; w.aPit = 0;\n"
        "      { const Ty = this.B76.s && this.B76.s.ty80 ? this.B76.s.ty80[w.front ? 0 : 1] : null, U = Math.min(Math.max(v, 0), 90) / 25, rr = cl(e.rough, 0, 0.7) - 0.15;\n"
        "        const b8 = on * (hard + 0.3 * I) * Math.sqrt(Math.sqrt(cl(w.ld, 0, 3))) * sm(0.3, 2, v) * R80K, vd = Ty ? Ty.vd : 0.2, sw = Ty ? cl(2 * Ty.h / Ty.w, 0.45, 1.6) : 1, wk = Ty ? Math.sqrt(Ty.w / 0.205) : 1;\n"
        "        const vib = b8 * Math.pow(U, 1.45) * wk * (1 - 0.25 * wetK) * (1 + 0.9 * rr), air = b8 * U * U * wk * (1 - 0.5 * wetK) * (1 - 0.4 * rr);\n"
        "        w.aR8V = vib * (1 + 1.2 * Math.max(0, vd - 0.15)); w.aR8L = vib * 0.95 * Math.pow(sw / 0.6, 1.5); w.aR8G = air * 0.3 * sm(0.02, 0.2, vd); w.aR8A = air * (0.01 + 0.1 * vd); w.aR8 = w.aR8V + w.aR8L + w.aR8G + w.aR8A; }\n")
    rep("      // the squeal: on a hard surface, a tyre sliding or spinning (sound only once it is really going), or a locked one\n"
        "      w.sq76 = hard > 0.01 && on > 0.01 ? on * hard * Math.max(slide * sm(2, 8, vc), spin * sm(0.5, 5, v)) : 0;",
        "      // the squeal: on a hard surface, a tyre sliding or spinning (sound only once it is really going), or a locked one\n"
        "      // (round 80: sliding, once its rubber slides over the road at 0.8-1 m/s or more - the onset Sakai measured - and as it\n"
        "      // nears its grip; and how: a screech, noisier, sliding fast or on coarse tarmac; at walking pace a chatter; higher\n"
        "      // locked or spinning - braking squeal is found higher than cornering squeal)\n"
        "      const sl80 = cl((w.rho - 0.8) / 0.9, 0, 1) * sm(0.6, 1.6, w.vs); w.sqN = cl(sm(4, 12, w.vs) + 0.9 * sm(0.18, 0.5, e.rough), 0, 1);\n"
        "      w.sqC = (1 - sm(3, 8, vc)) * sm(1, 2.5, w.vs) * cl((w.rho - 0.9) / 0.3, 0, 1) * (1 - locked) * (1 - spin); w.sqL = Math.max(locked, spin);\n"
        "      w.sq76 = hard > 0.01 && on > 0.01 ? on * hard * Math.max(sl80 * sm(1, 4, vc), spin * sm(0.5, 5, v)) : 0;")
    rep("      w.aSpray = on * (Sn + 0.7 * Sb) * 0.015 * cl(v / 10, 0, 4) * ld; if (w.aSpray > 1e-6) w.sprF.set('bp', (1300 + 25 * Math.min(v, 40)) | 0, 0.5, sr);\n",
        "      w.aSpray = on * (Sn + 0.7 * Sb) * 0.015 * cl(v / 10, 0, 4) * ld; if (w.aSpray > 1e-6) w.sprF.set('bp', (1300 + 25 * Math.min(v, 40)) | 0, 0.5, sr);\n"
        "      // (round 80) grass torn by a spinning or sliding tyre and thrown at the arch and the floor: a broad swish, flat from\n"
        "      // 125 Hz to 8 kHz and most at 1-1.25 kHz, as the grass recording has it at high slip (a little of it rolling fast)\n"
        "      w.aTurf = on * Gr * Math.max(slip, 0.12 * sm(5, 25, vc)) * cl(Math.max(v, vc) / 12, 0, 2.5) * ld * TURF80;\n")
    rep("      if (w.aRum > 1e-6) { w.tyM.set('bp', 82, 2.5, sr); w.cavF.set('bp', 212, 9, sr); }\n"
        "      w.aDmp = 0; // (round 76: no recording of a damper's hiss could be found to match it to, so it is off)\n",
        "      if (w.aRum > 1e-6) { w.tyM.set('bp', 82, 2.5, sr); const T8 = this.B76.s && this.B76.s.ty80 ? this.B76.s.ty80[w.front ? 0 : 1] : null; w.cavF.set('bp', T8 ? T8.fc | 0 : 212, 9, sr); } // (round 80: the cavity's ring at its tyre's own pitch)\n"
        "      // (round 80) the damper working: its oil forced through its valves and the valves opening and closing - a force through\n"
        "      // the strut into the shell as the stroke's speed, growing less than in proportion (its valves blowing off: a\n"
        "      // digressive damper, as the speed to about the 0.7), heard from 50 Hz to 1 kHz and most at 200-500 Hz (dampers'\n"
        "      // measured structure-borne noise and 'chuckle'), in the cabin and barely outside; and as a fast stroke turns over,\n"
        "      // its valves snapping over (a chuckle)\n"
        "      { const dvv = Math.abs(w.dv); w.aDmp = on * DMP80 * Math.pow(Math.min(dvv, 3), 0.7) * sm(0.05, 0.3, dvv); if (w.aDmp > 1e-6) w.dmp.set('bp', 330, 0.8, sr);\n"
        "        if (w.dv * w.dvP < 0) { if (w.dvA > 0.35 && on > 0.3) { const k = Math.pow(Math.min(w.dvA, 3), 0.7); this.j0 = 0; this.burst('bp', 260 + 160 * this.rnd(), 1.4, 0.002, 0.012, DMP80 * 3.2 * k * on, w.pan, 0.06, 1); } w.dvA = 0; }\n"
        "        if (w.dv !== 0) w.dvP = w.dv; w.dvA = Math.max(w.dvA, dvv); }\n")
    # the tyre's sounds each block
    rep("      if (w.aRoar > 1e-6) { this.noise(N, m); w.roar.proc(N, T1, m); const a = w.aRoar; for (let j = 0; j < m; j++) { const y = T1[j] * a; TA[j] += y * 0.75; TS[j] += y * 0.45; } }\n"
        "      if (w.aAir > 1e-6) { this.noise(N, m); w.airF.add(N, TA, m, w.aAir); }\n"
        "      if (w.aPit > 1e-6) { this.noise(N, m); w.pitF.proc(N, T1, m); const a = w.aPit; for (let j = 0; j < m; j++) { const y = T1[j] * a; TA[j] += y * 0.6; TS[j] += y * 0.5; } }\n",
        "      // (round 80) the tyre on the road (see wheelCtl): the tread's hump and the carcass's low-mid (mostly through the air, the\n"
        "      // low-mid much through the floor too), the grooves' air and its broad top (through the air, and through the arch\n"
        "      // liners and the panels round the wheel as much as the tread's hump: so the cabin hears the tyres' top as a racing car's\n"
        "      // onboard footage has it, round 76's)\n"
        "      if (w.aR8 > 1e-6) { const X = this.X, Y = this.Y; T1.fill(0, 0, m); Y.fill(0, 0, m); T2.fill(0, 0, m); // (each band its own noise: shared, their skirts would cancel where they overlap)\n"
        "        const P8 = this.R8P, kl = P8[0], ka = P8[1], gL = w.aR8L, gA = w.aR8A; let zl = w.l8z, za = w.a8z;\n"
        "        this.noise(N, m); w.r8V1.proc(N, X, m); w.r8V2.add(X, T1, m, w.aR8V); this.noise(N, m); w.r8L1.proc(N, X, m); for (let j = 0; j < m; j++) { zl += (X[j] - zl) * kl; Y[j] = zl * gL; }\n"
        "        if (w.aR8G > 1e-7) { this.noise(N, m); w.r8G1.proc(N, X, m); w.r8G2.add(X, T2, m, w.aR8G); } this.noise(N, m); w.r8A1.proc(N, X, m); for (let j = 0; j < m; j++) { za += (X[j] - za) * ka; T2[j] += za * gA; } w.l8z = Math.abs(zl) < 1e-12 ? 0 : zl; w.a8z = Math.abs(za) < 1e-12 ? 0 : za;\n"
        "        for (let j = 0; j < m; j++) { const a = T1[j], l = Y[j], b = T2[j]; TA[j] += a * 0.75 + l * 0.5 + b; TS[j] += a * 0.45 + l * 0.8 + b * 0.65; } }\n")
    rep("      if (w.aSpray > 1e-6) { this.noise(N, m); w.sprF.proc(N, T1, m); const a = w.aSpray; for (let j = 0; j < m; j++) { const y = T1[j] * a; TA[j] += y * 0.3; TS[j] += y; } }\n",
        "      if (w.aSpray > 1e-6) { this.noise(N, m); w.sprF.proc(N, T1, m); const a = w.aSpray; for (let j = 0; j < m; j++) { const y = T1[j] * a; TA[j] += y * 0.3; TS[j] += y; } }\n"
        "      if (w.aTurf > 1e-6) { const P8 = this.R8P, kh = P8[2], kt = P8[3]; let z1 = w.tfz1, z2 = w.tfz2; this.noise(N, m); for (let j = 0; j < m; j++) { const x = N[j]; z1 += (x - z1) * kh; z2 += (x - z1 - z2) * kt; T1[j] = z2; } w.tfz1 = z1; w.tfz2 = z2; w.tfB.add(N, T1, m, 0.6); const a = w.aTurf; for (let j = 0; j < m; j++) { const y = T1[j] * a; TA[j] += y; TS[j] += y * 0.6; } } // (round 80: grass torn and thrown)\n")
    # ---- the body's sounds: the tyres' squeal and the discs' ----
    rep("  class Sq76 { constructor() { this.f = 3000; this.fT = 3000; this.pw = 0; this.ph = 0; this.a = 0; this.g = 0; this.rv = 0; this.fl = 0; this.flT = 0; this.prop = 0.5; this.sig = 8; } }\n"
        "  class Ty76 { constructor() { this.fb = 1080; this.f = 1080; this.fT = 1080; this.ph = 0; this.g = 0; this.a = 0; this.wf = 0; this.wa = 0; this.nb = new BQ(); } }",
        "  class Sq76 { constructor() { this.f = 3000; this.fT = 3000; this.pw = 0; this.ph = 0; this.a = 0; this.g = 0; this.rv = 0; this.fl = 0; this.flT = 0; this.prop = 0.5; this.sig = 8; this.pd = 0; this.p2 = 0; } }\n"
        "  // (round 80: kN, kC - how much of a screech and of a chatter; n2, n3 - the screech's bands; cf, cp - the chatter's beat)\n"
        "  class Ty76 { constructor() { this.fb = 1080; this.f = 1080; this.fT = 1080; this.ph = 0; this.g = 0; this.a = 0; this.wf = 0; this.wa = 0; this.nb = new BQ(); this.n2 = new BQ(); this.n3 = new BQ(); this.n4 = new BQ(); this.kN = 0; this.kC = 0; this.cf = 42; this.cp = 0; } }")
    rep("      const H = this.H, P = H.P, e = H.e, sr = this.sr, dt = n / sr, s = P.b76s; if (!s) return; if (s !== this.s) this.car(s);",
        "      const H = this.H, P = H.P, e = H.e, sr = this.sr, dt = n / sr, s = P.b76s; if (!s) return; if (!this.s || s.key !== this.s.key) this.car(s); else this.s = s; // (round 80: built again only for another car or other tyres - it is sent each second)")
    rep("        q.f = SQM76[k] * 0.3 / d * (0.98 + 0.04 * hs(30 + i)); q.prop = 0.12 + 0.88 * Math.pow(hs(40 + (i < 2 ? 0 : 1)), 3); q.sig = 6 + 16 * hs(50 + i); // (most pads seldom squeal; a few readily)\n"
        "        const t = this.C[i].ty; t.fb = 1080 * (1 + 0.1 * (hs(60 + i) - 0.5)) * (i < 2 ? 1 : 0.96); t.f = t.fb;\n",
        "        q.f = SQM76[k] * 0.3 / d * (0.98 + 0.04 * hs(30 + i)); q.prop = 0.12 + 0.88 * Math.pow(hs(40 + (i < 2 ? 0 : 1)), 3); q.sig = 6 + 16 * hs(50 + i); // (most pads seldom squeal; a few readily)\n"
        "        q.pd = hs(70 + i) < 0.15 ? 1 : 0; // (round 80: some pads squeal period-doubled, as a recorded squeal does - half its pitch, and one and a half times)\n"
        "        // (round 80) the tyre's squeal locks onto its tread's blocks shearing to and fro on the belt: a quarter-wave in the\n"
        "        // rubber, sqrt(G / rho) / (4 (tread + base)) - 960 Hz for a soft tarmac tyre, 620 for a gravel tyre's tall blocks;\n"
        "        // each tyre within 5% of it; the tread ring's rotational mode (the chatter's beat)\n"
        "        const t = this.C[i].ty, T8 = s.ty80 && s.ty80[i < 2 ? 0 : 1]; t.fb = (T8 ? clamp(Math.sqrt(T8.g * 1e6 / 1150) / (4 * (T8.td + 0.003)), 450, 1600) : 960) * (1 + 0.1 * (hs(60 + i) - 0.5)); t.f = t.fb * 1.12; t.cf = T8 ? T8.fr : 42;\n")
    rep("        const ty = C.ty, sq = clamp((W.sq76 || 0) + 0.8 * (W.lk76 || 0), 0, 1); ty.a = sq * 0.55 * (1 - 0.75 * wet) * 0.3;\n",
        "        const ty = C.ty, sq = clamp((W.sq76 || 0) + 0.8 * (W.lk76 || 0), 0, 1); ty.a = sq * 0.55 * (1 - 0.75 * wet) * 0.3;\n"
        "        if (ty.a > 1e-5 || ty.g > 1e-5) { const kq = Math.min(1, dt / 0.15); ty.kN += (clamp(W.sqN || 0, 0, 1) - ty.kN) * kq; ty.kC += (clamp(W.sqC || 0, 0, 1) - ty.kC) * kq; } // (round 80: its manner)\n")
    rep("          const lk = W.lk76 || 0; ty.fT = ty.fb * (1 + 0.05 * (W.sq76 || 0) + 0.12 * lk) * (1 + 0.04 * ty.wf * (1 - 0.6 * lk)); ty.nb.set('bp', ty.fT | 0, 3.2, sr); }",
        "          // (round 80) its pitch: its tread's, higher as the car slows (braking squeal rises some 180 Hz from 100 km/h to a stop)\n"
        "          // and locked or spinning, lower in a chatter; wandering more in a screech\n"
        "          const lk = W.lk76 || 0, lg = Math.max(lk, W.sqL || 0), slow = 1 - sm(0, 28, v);\n"
        "          ty.fT = ty.fb * (1 + 0.27 * slow) * (1 + 0.03 * (W.sq76 || 0) + 0.12 * lg) * (1 - 0.09 * ty.kC) * (1 + (0.04 + 0.025 * ty.kN + 0.012 * ty.kC) * ty.wf * (1 - 0.6 * lk)); ty.nb.set('bp', ty.fT | 0, 3.2, sr);\n"
        "          if (ty.kN > 0.01) { ty.n2.set('bp', (1.4 * ty.fT) | 0, 1.6, sr); ty.n3.set('bp', (2.8 * ty.fT) | 0, 2.2, sr); ty.n4.set('lp', Math.min(5000, 3.0 * ty.fT) | 0, 0.9, sr); } }")
    # the disc's squeal: deeper beat once a turn, a period-doubled pad's family
    rep("          let ph = q.ph, g = q.g; const f = q.fT, inc = f / H.sr, kg = 1 - Math.exp(-1 / (0.01 * H.sr)), rv = q.rv, am = (1 - 0.42 * (0.5 + 0.5 * sn(rv))) * Math.pow(10, q.fl * 7.5 / 20), gT = q.a * 0.04 * am;\n"
        "          for (let j = 0; j < m; j++) { ph += inc; if (ph >= 1) ph -= 1; g += (gT - g) * kg; const y = (sn(ph) + 0.056 * sn(2 * ph) + 0.016 * sn(3 * ph)) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.45; SR[j] += y * gr * 0.45; }\n"
        "          q.ph = ph; q.g = g; }",
        "          // (round 80: its beat once a turn as deep as the recorded squeal's; a period-doubled pad's half and one-and-a-half\n"
        "          // pitches, -21 and -23 dB, its 2nd and 3rd -22 and -27 dB, as recorded)\n"
        "          let ph = q.ph, g = q.g, p2 = q.p2; const f = q.fT, inc = f / H.sr, kg = 1 - Math.exp(-1 / (0.01 * H.sr)), rv = q.rv, am = (1 - 0.65 * (0.5 + 0.5 * sn(rv))) * Math.pow(10, q.fl * 7.5 / 20), gT = q.a * 0.04 * am, pd = q.pd;\n"
        "          for (let j = 0; j < m; j++) { ph += inc; if (ph >= 1) ph -= 1; p2 += inc * 0.5; if (p2 >= 1) p2 -= 1; g += (gT - g) * kg; const y = (sn(ph) + 0.056 * sn(2 * ph) + 0.016 * sn(3 * ph) + (pd ? 0.089 * sn(p2) + 0.071 * sn(3 * p2) + 0.023 * sn(2 * ph) + 0.029 * sn(3 * ph) : 0)) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.45; SR[j] += y * gr * 0.45; }\n"
        "          q.ph = ph; q.g = g; q.p2 = p2; }")
    # the tyre's squeal: its three manners
    rep("          H.noise(N, m); t.nb.proc(N, Z, m); let ph = t.ph, g = t.g, f = t.f; const fT = t.fT, kf = 1 - Math.exp(-1 / (0.04 * H.sr)), kg = 1 - Math.exp(-1 / (0.03 * H.sr)), gT = t.a * Math.pow(10, 4 * t.wa / 20);\n"
        "          for (let j = 0; j < m; j++) { f += (fT - f) * kf; ph += f / H.sr; if (ph >= 1) ph -= 1; g += (gT - g) * kg; const y = ((sn(ph) + 0.25 * sn(2 * ph) + 0.035 * sn(3 * ph)) * 0.42 + Z[j] * 1.35) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.55; SR[j] += y * gr * 0.55; }\n"
        "          t.ph = ph; t.g = g; t.f = f; }",
        "          // (round 80) a clean howl as before; a screech - the tone half hidden in a band of noise from its pitch to twice it\n"
        "          // and that band's octave, its 2nd harmonic stronger, its level jumping (as the two noisy recorded squeals: 1.25-4\n"
        "          // kHz, 2nd -4 to -7 dB, level wandering 2-7 dB); a chatter - its level beating at the tread ring's rotational mode\n"
        "          // (as recorded: 42 Hz, modulation index 0.62 with the wander), its 2nd harmonic -10 dB\n"
        "          const kN = t.kN, kC = t.kC, nz = kN > 0.01, Q2 = this.Q2 || (this.Q2 = new Float64Array(32)); H.noise(N, m); t.nb.proc(N, Z, m);\n"
        "          if (nz) { const Q3 = this.Q3 || (this.Q3 = new Float64Array(32)); H.noise(N, m); t.n2.proc(N, Q3, m); H.noise(N, m); t.n3.add(N, Q3, m, 0.7); t.n4.proc(Q3, Q2, m); }\n"
        "          let ph = t.ph, g = t.g, f = t.f, cp = t.cp; const fT = t.fT, kf = 1 - Math.exp(-1 / (0.04 * H.sr)), kg = 1 - Math.exp(-1 / (0.03 * H.sr)), gT = t.a * Math.pow(10, (4 + 3 * kN) * t.wa / 20);\n"
        "          const h2 = 0.25 + 0.07 * kC + 0.3 * kN, h3 = 0.035 + 0.02 * kN, tk = 0.42 * (1 - 0.45 * kN), zk = 1.35 * (1 - 0.3 * kN), nk = R80N * kN, cm = 0.62 * kC, dc = t.cf / H.sr;\n"
        "          for (let j = 0; j < m; j++) { f += (fT - f) * kf; ph += f / H.sr; if (ph >= 1) ph -= 1; g += (gT - g) * kg; cp += dc; if (cp >= 1) cp -= 1;\n"
        "            const y = ((sn(ph) + h2 * sn(2 * ph) + h3 * sn(3 * ph)) * tk + Z[j] * zk + (nz ? Q2[j] * nk : 0)) * g * (1 + cm * sn(cp)); AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.55; SR[j] += y * gr * 0.55; }\n"
        "          t.ph = ph; t.g = g; t.f = f; t.cp = cp; }")
    rep("  const SQM76 = [2350, 3250, 4400, 5600, 6800, 8100, 9700, 12800];",
        "  const SQM76 = [2350, 3250, 4400, 5600, 6800, 8100, 9700, 12800];\n"
        "  const R80N = 0.9; // (round 80: a screech's noise band against its tone)")
    rep("        const q = C.sq; q.a = 0; q.g = 0; q.ph = 0; q.rv = 0; q.pw = 0; q.fT = q.f; const t = C.ty; t.g = 0; t.a = 0; t.ph = 0; t.wf = 0; t.wa = 0; t.f = t.fb; t.fT = t.fb; }",
        "        const q = C.sq; q.a = 0; q.g = 0; q.ph = 0; q.rv = 0; q.pw = 0; q.fT = q.f; q.p2 = 0; const t = C.ty; t.g = 0; t.a = 0; t.ph = 0; t.wf = 0; t.wa = 0; t.f = t.fb; t.fT = t.fb; t.kN = 0; t.kC = 0; t.cp = 0; }")
    # the model at rest: the new states
    rep("w.kR78 = 0; w.lum = 0; w.lumR = 0; for",
        "w.kR78 = 0; w.lum = 0; w.lumR = 0; w.aR8 = 0; w.aTurf = 0; w.dvP = 0; w.dvA = 0; w.sqN = 0; w.sqC = 0; w.sqL = 0; w.l8z = 0; w.a8z = 0; w.tfz1 = 0; w.tfz2 = 0; for")
    # ---- a crash, by what the shell is built of ----
    rep("      if (!soft) this.burst('bp', 1100 + 600 * r(), 1, 0.0005, 0.014, 0.1 * A, pan, 1, 0.6);\n",
        "      const MT0 = this.B76.s && this.B76.s.mat80, pl0 = MT0 ? clamp(MT0.pl, 0, 1) : 0, cp0 = MT0 ? clamp(MT0.comp, 0, 1) : 0; // (round 80: its bang against anything hard duller on plastic, sharper on composite)\n"
        "      if (!soft) this.burst('bp', 1100 + 600 * r(), 1, 0.0005, 0.014, 0.1 * A * (1 - 0.7 * pl0 + 0.4 * cp0), pan, 1, 0.6);\n")
    rep("      if (v > 2) this.crush(T, A, br, pan, Math.round(2 + 45 * T * k2), v > 3.5 && kind !== 'bale' && kind !== 'tyre' ? clamp((v - 3.5) / 10, 0, 1.5) : 0);\n",
        "      // (round 80) what the car's own shell is built of: composite panels and tubs (glass fibre, Kevlar, carbon) shatter and\n"
        "      // splinter - brighter and longer, their pieces coming off and landing for a second or two - and plastic bumpers and\n"
        "      // trim crack dully and briefly (the tyre bank's crashes by material: carbon against metal 25-35% higher in centroid, 3.4\n"
        "      // dB more above 4 kHz and about twice as long; plastic about a third lower, 3-5 dB less and half as long)\n"
        "      const MT = this.B76.s && this.B76.s.mat80, cp8 = MT ? clamp(MT.comp, 0, 1) : 0, pl8 = MT ? clamp(MT.pl, 0, 1) : 0, sh8 = !soft && kind !== 'crowd' && kind !== 'belly';\n"
        "      const br8 = sh8 ? br * (1 + 0.8 * cp8 - 1.0 * pl8) : br, T8 = sh8 ? T * (1 + 1.0 * cp8 - 0.8 * pl8) : T;\n"
        "      if (v > 2) this.crush(T8, A, br8, pan, Math.round(2 + 45 * T8 * k2), v > 3.5 && kind !== 'bale' && kind !== 'tyre' ? clamp((v - 3.5) / 10, 0, 1.5) : 0);\n"
        "      if (sh8 && cp8 > 0.05 && v > 3) { // composite shattering: a bright splintering crackle, then its pieces landing\n"
        "        this.crackle((3500 + 4000 * k1) * cp8, 0.08 + 0.15 * k1, 0.35 + 1.1 * k1, 0.4 * cp8 * k1, 5200, 0.7, 2400, 0.8, 0.45, 0.0005, pan, 1, 0.3);\n"
        "        for (let i = 0, n = Math.round((3 + 12 * k1) * cp8); i < n; i++) { const d = 0.05 + (0.4 + 1.4 * k1) * Math.pow(r(), 1.5); this.dly = Math.round(d * this.sr); this.tick(1800 * Math.pow(3.5, r()), 6, (0.03 + 0.05 * r()) * k1 * (1 - 0.6 * d / (0.45 + 1.4 * k1)), 0.015 + 0.03 * r(), pan + 0.3 * (r() - 0.5), 1, 0.2); }\n"
        "        this.dly = 0; }\n"
        "      if (sh8 && pl8 > 0.05 && v > 1.5) this.burst('bp', 420 + 220 * r(), 1.2, 0.0008, 0.016, 0.22 * pl8 * k, pan, 1, 0.4); // a plastic bumper or trim cracking, dully\n")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    game(st, rep); dsp(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
