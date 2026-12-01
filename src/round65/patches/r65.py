# Round 65: air-cooled engines cooled as they are built; fumes from where they come; no ground through a bridge's deck;
# nothing standing inside a tunnel.
#  - Air-cooled engines (r65_mod.js, cool65*): the fan's air in proportion to the engine's speed at the maker's figure, a
#    911's front oil cooler in the car's airstream behind its thermostat, a Volkswagen's flaps; the oil's own limits
#    (warm, hot, overheating, losing power, wearing) in place of a water-cooled engine's. Water-cooled engines as before.
#  - Steam out of the radiator's vents (a single-seater's sidepods), an air-cooled engine's oil smoke out of its own
#    grille - live, in a replay, on a rival's car - in place of always the bonnet (or the tail of a mid-engined car).
#  - Under a real course's bridges the ground is kept below the deck (rwDeckClear65).
#  - A building's parts drawn through a real tunnel's tube are left out, as its buildings already were (the tube's own
#    walkway width now for both); no spectators, chairs or walkers inside a tube.
# Applied to the round 64 builds (work/site64, work/art64). Each replacement must match exactly once (or the count given).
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
    mod = open(os.path.join(HERE, 'r65_mod.js'), encoding='utf-8').read()
    # ---- the module, before the engines' layouts ----
    rep("const ENG_DEF = { B: { ign: 0.8, inlet: ['bay', 0.66] },", mod + "\nconst ENG_DEF = { B: { ign: 0.8, inlet: ['bay', 0.66] },")
    # ---- an engine's limits and an air-cooled engine's fan and coolers ----
    rep("  E.UA0 = 1800 * ps * (L.radK || 1); E.UAw = 7000 * ps * (L.radK || 1); E.icK = L.icK || 0; E.Cc = (60 + 20 * litres) * 1000;",
        "  E.UA0 = 1800 * ps * (L.radK || 1); E.UAw = 7000 * ps * (L.radK || 1); E.icK = L.icK || 0; E.Cc = (60 + 20 * litres) * 1000;\n"
        "  cool65Prep(S, L, E); // (round 65: its limits; an air-cooled engine's fan and coolers as built)")
    # (a Workshop engine's layout, cylinders, size and extra oil cooler, for its fan)
    rep("  const L = { pos, cool: B.cool, cr, ic:", "  const L = { layout: B.layout, cyl: B.cyl, litres: B.litres, oilc: B.oilc ? 1 : 0, pos, cool: B.cool, cr, ic:")
    # ---- the heat an air-cooled engine sheds ----
    rep("  const Qout = thA * (UA * (1 - subRadF) * (es.Tc - Ta) + E.UAw * wetRad * (es.Tc - Tw) * (E.cool === 'air' ? 0.3 : 1)) + 40 * (es.Tc - Ta) + (E.cool === 'air' ? 1500 * expHot * Math.max(0, es.Tc - Tw) : 0);",
        "  const Qout = E.ac ? cool65Out(E, es, c, T, D, v, Ta, Tw, subRadF, wetRad, expHot) : thA * (UA * (1 - subRadF) * (es.Tc - Ta) + E.UAw * wetRad * (es.Tc - Tw) * (E.cool === 'air' ? 0.3 : 1)) + 40 * (es.Tc - Ta) + (E.cool === 'air' ? 1500 * expHot * Math.max(0, es.Tc - Tw) : 0); // (round 65: an air-cooled engine's fan and coolers - see cool65Out)")
    # ---- the limits: an air-cooled engine's oil, a water-cooled engine's coolant ----
    rep("  if (c.es) D.temp = c.es.Tc;\n  let wear = 0; if (D.temp > 118) wear += (D.temp - 118) * 0.0007;",
        "  if (c.es) D.temp = c.es.Tc; const TL = engLayout(S).tl || COOL65_TL.water; D.tl = TL; // (round 65: its limits - an air-cooled engine's oil's)\n  let wear = 0; if (D.temp > TL.wear) wear += (D.temp - TL.wear) * 0.0007;")
    rep("  if (D.temp > 112 && !D.hotTold) { D.hotTold = 1; dmgNews(D, 'Engine overheating: ease off'); } else if (D.temp < 104) D.hotTold = 0;",
        "  if (D.temp > TL.hot && !D.hotTold) { D.hotTold = 1; dmgNews(D, 'Engine overheating: ease off'); } else if (D.temp < TL.cool) D.hotTold = 0;")
    rep("  let k = (0.35 + 0.65 * D.eng) * (D.temp > 112 ? Math.max(0.55, 1 - (D.temp - 112) / 45) : 1);",
        "  const dr = D.tl ? D.tl.derate : 112; let k = (0.35 + 0.65 * D.eng) * (D.temp > dr ? Math.max(0.55, 1 - (D.temp - dr) / 45) : 1);")
    # (the dials: the temperature's colour by the engine's own limits)
    rep("ct.className = 'ct' + (t >= 115 ? ' r' : t >= 105 ? ' h' : t < 60 ? ' c' : '');",
        "{ const lb = (engLayout(S).tl || COOL65_TL.water).lab; ct.className = 'ct' + (t >= lb[1] ? ' r' : t >= lb[0] ? ' h' : t < 60 ? ' c' : ''); }")
    rep("E.eng.className = 'c-eng' + (t >= 115 ? ' r' : t >= 105 ? ' h' : t < 60 ? ' c' : '');",
        "{ const lb = (engLayout(S).tl || COOL65_TL.water).lab; E.eng.className = 'c-eng' + (t >= lb[1] ? ' r' : t >= lb[0] ? ' h' : t < 60 ? ' c' : ''); }")
    rep("    if (real && (D.temp > 100 || D.rad > 0.05)) warn.push([`${Math.round(D.temp)}°`, D.temp > 115 ? 'r' : D.temp > 104 ? 'o' : 'y']);",
        "    { const h = (D.tl || COOL65_TL.water).hud; if (real && (D.temp > h[0] || D.rad > 0.05)) warn.push([`${Math.round(D.temp)}°`, D.temp > h[2] ? 'r' : D.temp > h[1] ? 'o' : 'y']); }")
    # ---- the fumes: how hard (live, sent to rivals, kept for the replay) and where from ----
    rep("const steam = D.mode === 'real' ? clamp(D.rad * 1.5 + (D.temp - 105) / 20, 0, 2.2) : 0, smoke = D.mode === 'real' ? clamp((0.75 - D.eng) * 2, 0, 1.5) : 0;",
        "const steam = D.mode === 'real' ? cool65Fume(D) : 0, smoke = D.mode === 'real' ? clamp((0.75 - D.eng) * 2, 0, 1.5) : 0;")
    rep("F[o + 56] = real ? clamp(D.rad * 1.5 + (D.temp - 105) / 20, 0, 2.2) : 0;", "F[o + 56] = real ? cool65Fume(D) : 0;")
    rep("    const steam = D.mode === 'real' ? clamp(D.rad * 1.5 + (D.temp - 105) / 20, 0, 2.2) : 0; H.steamT -= dt * steam * 24;",
        "    const steam = D.mode === 'real' ? cool65Fume(D) : 0; H.steamT -= dt * steam * 24;")
    rep("while (H.steamT < 0) { H.steamT += 1; P.set((Math.random() - 0.5) * 0.6, 0.75, S.epos === 'mid' ? Hs.zr + 0.5 : Hs.zf - 0.35).applyMatrix4(M); Particles.spawn(P.x, P.y, P.z, V[0] * 0.7 + (Math.random() - 0.5), 0.8 + Math.random(), V[2] * 0.7 + (Math.random() - 0.5), STEAMC, 0.7 + Math.random() * 0.5, 1.4, 0, 0.4); }",
        "while (H.steamT < 0) { H.steamT += 1; cool65Puff(S, M, V[0], V[2], P); } // (round 65: from its radiator, or an air-cooled engine's grille)")
    rep("    while (H.steamT < 0) { H.steamT += 1; _dp.set((Math.random() - 0.5) * 0.6, 0.75, this.S.epos === 'mid' ? Hs.zr + 0.5 : Hs.zf - 0.35).applyMatrix4(M); Particles.spawn(_dp.x, _dp.y, _dp.z, vx * 0.7 + (Math.random() - 0.5), 0.8 + Math.random(), vz * 0.7 + (Math.random() - 0.5), STEAMC, 0.7 + Math.random() * 0.5, 1.4, 0, 0.4); }",
        "    while (H.steamT < 0) { H.steamT += 1; cool65Puff(this.S, M, vx, vz, _dp); } // (round 65: from its radiator, or an air-cooled engine's grille)")
    rep("    while (H.steamT < 0) { H.steamT += 1; _dp.set((Math.random() - 0.5) * 0.6, 0.75, S.epos === 'mid' ? Hs.zr + 0.5 : Hs.zf - 0.35).applyMatrix4(M); Particles.spawn(_dp.x, _dp.y, _dp.z, vx * 0.7 + (Math.random() - 0.5), 0.8 + Math.random(), vz * 0.7 + (Math.random() - 0.5), STEAMC, 0.7 + Math.random() * 0.5, 1.4, 0, 0.4); }",
        "    while (H.steamT < 0) { H.steamT += 1; cool65Puff(S, M, vx, vz, _dp); } // (round 65: from its radiator, or an air-cooled engine's grille)")
    # ---- bridges: the ground under a real bridge's deck kept below it ----
    sy = "        SY[o + c] = p.rwtu ? (T.rwTun ? rwTunLand(T, i, sd, L, hw + ext, fieldAt(x, z).h, () => fieldAt(p.x + lx * sd * (hw + ext), p.z + lz * sd * (hw + ext)).h) : e - 0.03 - 0.01 * c) : p.nb || c > 1 ? fieldAt(x, z).h : c === 0 ? e - 0.08 : e - 0.03; // (in a real tunnel: its floor, level to its walls)"
    rep(sy, sy + "\n        if (p.nb && T.real) SY[o + c] = rwDeckClear65(T, p, L, SY[o + c]); // (round 65: under a real bridge, the ground below its deck)")
    # ---- tunnels: no wall of a house or of its parts within the tube; no one standing in it ----
    rep("      if (d < hard || (p.rwtu && d < p.w / 2 + 0.5)) { bad.add(o[0]); return; }",
        "      if (d < hard || (p.rwtu && d < p.w / 2 + RWT.gut + RWT.walk + 0.3)) { bad.add(o[0]); return; }")
    rep("  if (bad.size) C.bld = C.bld.filter((b, bi) => !bad.has(bi));",
        "  if (bad.size) C.bld = C.bld.filter((b, bi) => !bad.has(bi));\n"
        "  // (round 65: a building's parts as well - the parts of a hotel over a tunnel stood in its tube, their walls across the\n"
        "  // road - each left out where any of its walls comes within the tube's walkway of the road's line)\n"
        "  if (C.bpart && C.bpart.length) { const TG = new SHash(10); let any = false; for (let i = 0; i < n; i++) if (pts[i].rwtu) { TG.add(pts[i].x, pts[i].z, i); any = true; }\n"
        "    if (any) C.bpart = C.bpart.filter(b => { const X = b.x, Z = b.z, m = X.length;\n"
        "      for (let k = 0; k < m; k++) { const k2 = (k + 1) % m, ex = X[k2] - X[k], ez = Z[k2] - Z[k], Lk = Math.hypot(ex, ez);\n"
        "        for (let s = 0; s <= Lk + 1e-6; s += 1) { const x = X[k] + ex * s / Math.max(Lk, 1e-6), z = Z[k] + ez * s / Math.max(Lk, 1e-6); let hit = false;\n"
        "          TG.query(x, z, 8, i => { if (hit) return; const p = pts[i], R = p.w / 2 + RWT.gut + RWT.walk + 0.3, lat = Math.abs((x - p.x) * Math.cos(p.h) - (z - p.z) * Math.sin(p.h)), al = Math.abs((x - p.x) * Math.sin(p.h) + (z - p.z) * Math.cos(p.h)); if (lat < R && al <= STEP) hit = true; });\n"
        "          if (hit) return false; } }\n"
        "      return true; }); }")
    rep("  const p = T.pts[j], L = p.w / 2 + u, lx = Math.cos(p.h) * sd, lz = -Math.sin(p.h) * sd, x = p.x + lx * L, z = p.z + lz * L, k = walkStand(W, x, z, j, false, lv ? 0.44 : 0.36); if (k === null) return null;",
        "  const p = T.pts[j], L = p.w / 2 + u, lx = Math.cos(p.h) * sd, lz = -Math.sin(p.h) * sd, x = p.x + lx * L, z = p.z + lz * L; if (rwInTube65(T, x, z)) return null; const k = walkStand(W, x, z, j, false, lv ? 0.44 : 0.36); if (k === null) return null; // (round 65: no one in a tunnel)")
    rep("  if (o.d < WK.R) f |= WK.SOLID | (o.h > 1.4 && o.h !== 99 ? WK.TALL : 0); if (o.d < WK.R + 0.62) f |= WK.NEAR;",
        "  if (o.d < WK.R) f |= WK.SOLID | (o.h > 1.4 && o.h !== 99 ? WK.TALL : 0); if (o.d < WK.R + 0.62) f |= WK.NEAR;\n"
        "  if (rwInTube65(T, x, z)) f |= WK.SOLID | WK.TALL; // (round 65: a tunnel's tube is no place to stand or run to)")
    # (an air-cooled engine's front blow holes its oil cooler - in the nose, or in a Volkswagen's fan housing - not a
    # radiator it does not have)
    rep("if (was < 0.05 && D.rad >= 0.05) dmgNews(D, 'Radiator holed: watch the temperature'); }",
        "if (was < 0.05 && D.rad >= 0.05) { const t65 = EL.ac ? (EL.ac.oc || EL.ac.shroud ? 'Oil cooler holed: watch the temperature' : '') : 'Radiator holed: watch the temperature'; if (t65) dmgNews(D, t65); } }")
    # (a town's street crowd and its steel barriers: none on a tunnel's walkway, nor anywhere in its tube)
    rep("p = P[i]; if (!p.kerb || i < T.startIdx + 4 || i > T.stopIdx) continue;",
        "p = P[i]; if (!p.kerb || p.rwtu || i < T.startIdx + 4 || i > T.stopIdx) continue;")
    rep("crowd.push(crowdPerson(T, q.x, q.z, { R: RC, g, face: Math.atan2(p.x - q.x, p.z - q.z), kind: 'village', i })); }",
        "if (!rwInTube65(T, q.x, q.z)) crowd.push(crowdPerson(T, q.x, q.z, { R: RC, g, face: Math.atan2(p.x - q.x, p.z - q.z), kind: 'village', i })); }")
    rep("const i = clamp(i0 + k * 1, 1, N - 2), p = P[i]; if (!p.kerb) { prev = null; continue; } const q = posAt(i, sd2 * (p.w / 2 + 0.35)), fx = Math.sin(P[i].h) * 1.2, fz = Math.cos(P[i].h) * 1.2, by = gY(q.x, q.z);",
        "const i = clamp(i0 + k * 1, 1, N - 2), p = P[i]; if (!p.kerb || p.rwtu) { prev = null; continue; } const q = posAt(i, sd2 * (p.w / 2 + 0.35)), fx = Math.sin(P[i].h) * 1.2, fz = Math.cos(P[i].h) * 1.2, by = gY(q.x, q.z);")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r65_i18n.js')
    if os.path.exists(ip): i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
