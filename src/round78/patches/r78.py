# Round 78: the miscellaneous recordings (two FMOD banks: kerbs, wheel guns and wheels on and off, crashes, stones,
# surfaces, a flat tyre, an aircraft passing over) measured, and the game's sounds made by the same mechanisms
# (notes/r78-analysis.md; the measurements in claude/misc-sounds-2026-12.md). Sound only: nothing here moves a car.
#  - A circuit kerb's ribs (0.5 m apart, as the game lays them) under a tyre: a blow at each rib crossed, v / 0.5 m a
#    second, the tyre pushed up over it and its tread striking the rib's edge, rung through the tyre's vertical mode, its
#    cavity and the body: fitted to the three recorded kerbs' harmonics. Before, a kerb sounded as tarmac.
#  - The crew's work at a wheel on a stage: the jack, the nuts (a modern crew's electric impact wrench, an older crew's
#    wheel brace), the wheel pulled off and set down, the spare lifted on, the car let down. Before, silent.
#  - Concrete (a circuit's walls, safety barriers, a tunnel's portal, concrete blocks) heard as concrete, not as a stone
#    wall shedding stones; a tyre wall heard at all (its hits were dropped); a light touch between two cars a short knock.
#  - Stones ring the panel they strike as long as the recorded ones; a grassy field's lumps and rumble; a flat tyre's
#    slap less bright; now and then, by day, an aircraft passing far overhead.
# Applied to round 77's builds (artifact 0297, website 27D0). Each replacement must match exactly once.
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
    # the depth of a kerb's ribs under a tyre
    rep("// (whether a tyre's patch at (s, lat) is on a kerb's paint)\n",
        "// (round 78) the depth of a kerb's ribs at (s, lat): how far its ribbed face rises and falls there (rwKerbY's ribs), 0\n"
        "// off a kerb - for the sound the ribs make under a tyre\n"
        "function rwKerbRib(T, s, lat) {\n"
        "  const KB = T.rwKb; if (!KB) return 0; if (T.rwLoopM) s = rwLoopS(T, s); const f = s / STEP, i = f | 0; if (i < 0 || i + 1 >= KB.n) return 0; const sd = lat >= 0 ? 0 : 1, A = KB.k[sd], a = A[i], b = A[i + 1]; if (!(a > 0 || b > 0)) return 0;\n"
        "  const t = f - i, P = T.pts, p = P[i], q = P[i + 1], hw = ((p.rwlw || p.w) + ((q.rwlw || q.w) - (p.rwlw || p.w)) * t) / 2, bw = Math.max(0.3, (p.w + (q.w - p.w) * t) / 2 - hw), u = (Math.abs(lat) - hw) / bw; if (u <= 0) return 0;\n"
        "  return (a + (b - a) * t) * KB.h[sd][a >= b ? i : i + 1] * 0.3 * smooth(0.08, 0.35, Math.min(1, u));\n"
        "}\n"
        "// (whether a tyre's patch at (s, lat) is on a kerb's paint)\n")
    rep("w.push({ on: on ? 1 : 0, s: sc, ld: wh.Fz / (m * 9.81 / 4),",
        "let kb78 = 0; if (on && T0.rwKb && info && wh.surf === 'paint' && isFinite(wh.x) && isFinite(wh.z)) { const o = this.KB78 || (this.KB78 = { wi: {} }); worldInfoTo(info, c, wh.x, wh.z, o); kb78 = rwKerbRib(T0, o.wi.dist, o.wi.lat); } // (round 78: a kerb's ribs under it)\n"
        "      w.push({ kb: kb78, on: on ? 1 : 0, s: sc, ld: wh.Fz / (m * 9.81 / 4),")
    # concrete heard as concrete: barriers and boxes carry the sound's kind (snd78) beside the hit's own (physics and damage keep 'wall')
    rep("best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: BAR_HIT[q.kind], e: BAR_E[q.kind], mu: BAR_MU[q.kind] }; }",
        "best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: BAR_HIT[q.kind], e: BAR_E[q.kind], mu: BAR_MU[q.kind], snd78: q.kind === 7 || q.kind === 12 ? 'conc' : null }; }")
    rep("const H = boxHit(b.kind); best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: H[0], e: H[1], mu: H[2] }; }",
        "const H = boxHit(b.kind); best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: H[0], e: H[1], mu: H[2], snd78: b.snd78 || null }; }")
    rep("hits.push({ r: rr, n: E.n, pen: E.pen, kind: E.kind, e: E.e, mu: E.mu, pb, wheel }); };",
        "hits.push({ r: rr, n: E.n, pen: E.pen, kind: E.kind, e: E.e, mu: E.mu, pb, wheel, snd78: E.snd78 }); };")
    rep("c.ev.push((h.kind || 'wall') + ':' + dvE.toFixed(1));", "c.ev.push((h.snd78 || h.kind || 'wall') + ':' + dvE.toFixed(1));")
    rep("if (dvE > 2.5 && !h.mob && !MT) c.ev.push(h.kind + ':' + dvE.toFixed(1));", "if (dvE > 2.5 && !h.mob && !MT) c.ev.push((h.snd78 || h.kind) + ':' + dvE.toFixed(1));")
    # the concrete ones: an oval's walls, a pit wall, a rallycross start lane's wall, a tunnel's portals
    rep("top: 1e4, bot: -1e4, kind: 'wall', rw: 1 }); } } }", "top: 1e4, bot: -1e4, kind: 'wall', rw: 1, snd78: 'conc' }); } } }")
    rep("bot: -1e4, kind: 'wall', pitw: 1 }); }", "bot: -1e4, kind: 'wall', pitw: 1, snd78: 'conc' }); }")
    rep("top: Math.max(y0, y1) + 0.81, bot: -1e4, kind: 'wall', slw: 1 }); } }", "top: Math.max(y0, y1) + 0.81, bot: -1e4, kind: 'wall', slw: 1, snd78: 'conc' }); } }")
    rep("        K.boxes.push({ i: r, q: Float64Array.from(q), top: 1e4, bot: -1e4, kind: 'wall', rw: 1 }); } }", "        K.boxes.push({ i: r, q: Float64Array.from(q), top: 1e4, bot: -1e4, kind: 'wall', rw: 1, snd78: 'conc' }); } }")
    # the hits heard: concrete and concrete blocks as concrete; a tyre wall's hits (kind 'tyres') as tyres - before, dropped
    rep("'car', 'block'].includes(n)) { if (n === 'block') n = 'wall';", "'car', 'block', 'conc', 'tyres'].includes(n)) { if (n === 'block') n = 'conc'; if (n === 'tyres') n = 'tyre';")
    rep("for (const h of D.ev) if ((h.k === kind || (kind === 'roll' && (h.k === 'roll' || h.k === 'hit'))) && (!best || h.dv > best.dv)) best = h;",
        "for (const h of D.ev) if ((h.k === kind || (kind === 'conc' && h.k === 'wall') || (kind === 'tyre' && h.k === 'tyres') || (kind === 'roll' && (h.k === 'roll' || h.k === 'hit'))) && (!best || h.dv > best.dv)) best = h;")
    rep("if ((kind === 'wall' || kind === 'bank' || kind === 'rail') && c.info)", "if ((kind === 'wall' || kind === 'conc' || kind === 'bank' || kind === 'rail') && c.info)")
    # the crew's work at a wheel, heard
    rep("const FIX_LAPSE = 10, COOL_L = 7;",
        "const FIX_LAPSE = 10, COOL_L = 7;\n"
        "// (round 78) a wheel's job as heard, at these shares of its time: the jack pumped up, the nuts undone, the wheel off and set\n"
        "// down, the spare on, the nuts done up, the car let down (shown FIX_LAPSE times as fast, a few of the sounds at their own\n"
        "// pace stand for all of it: one run of the wrench a side for a wheel changed in half a minute, two for a longer job)\n"
        "const FIX78 = [[0.02, 'jack'], [0.06, 'un'], [0.25, 'off'], [0.8, 'won'], [0.83, 'on'], [0.99, 'down']], FIX78L = [[0.02, 'jack'], [0.05, 'un'], [0.13, 'un'], [0.25, 'off'], [0.8, 'won'], [0.82, 'on'], [0.9, 'on'], [0.99, 'down']];")
    rep("    const j = B.L[B.i], k = FIX_LAPSE; G.penalty += dt * (k - 1); G.penFix = (G.penFix || 0) + dt * k; B.t += dt * k;",
        "    const j = B.L[B.i], k = FIX_LAPSE, t78 = B.t; G.penalty += dt * (k - 1); G.penFix = (G.penFix || 0) + dt * k; B.t += dt * k; this.snd78(j, t78, B.t);")
    rep("  // the crew back in the car: the jobs done stay done, the one in hand is left\n",
        "  // (round 78) a wheel's job as heard (FIX78): at the corner worked at. A modern car's crew use the electric impact wrench\n"
        "  // rally cars carry (with a spare battery, and a brace behind it); an older car's, the wheel brace\n"
        "  snd78(j, ta, tb) {\n"
        "    if (!j || !(j.at >= 0) || j.k[0] !== 'w' || !(tb > ta) || typeof Snd === 'undefined' || !Snd.chs) return; const c = G.car; if (!c || !c.w || !c.w[j.at]) return;\n"
        "    const S = G.phys || G.spec, gun = crewEra(S).era === 'modern', wh = c.w[j.at], x = isFinite(wh.x) ? wh.x : c.x, z = isFinite(wh.z) ? wh.z : c.z, y = (isFinite(wh.g) ? wh.g : c.y) + 0.3;\n"
        "    for (const [f, k] of j.s > 45 ? FIX78L : FIX78) if (ta < f * j.s && tb >= f * j.s) { const pan = Snd.panOf(x, y, z), g = clamp(4 / Math.max(4, Snd.d || 4), 0.05, 1); Snd.chs('fix78', { k, tool: gun ? 'gun' : 'brace', pan, g }); }\n"
        "  },\n"
        "  // the crew back in the car: the jobs done stay done, the one in hand is left\n")

# ---------------- the sound model ----------------
def dsp(st, rep):
    rep("car: [0.0016, 0.07, 0.1, 1, 1.2], belly: [0.0015, 0.03, 0.04, 0.75, 0.85] };",
        "car: [0.0016, 0.03, 0.14, 1, 1.2], belly: [0.0015, 0.03, 0.04, 0.75, 0.85], conc: [0.0008, 0.05, 0.07, 1, 1.15] };\n"
        "  // (round 78) a kerb's rumble against the ribs' depth and the speed (see wheelCtl); a grassy field's extra rumble\n"
        "  const KB78 = 0.1, GRS78 = 2;")
    # an impact wrench at a wheel nut, and an aircraft far overhead
    rep("  class Wheel {\n",
        "  // (round 78) an impact wrench at a wheel nut - the electric one rally crews carry: its motor's whine (the windings' tone,\n"
        "  // its second, the planetary gears' mesh, rising with its speed) and, while the nut holds, the hammer striking the anvil\n"
        "  // about 40 times a second. Each blow rings socket, anvil, hub and wheel at once: a burst of noise dying in 6 ms, made\n"
        "  // pink, a hump at 250 Hz, falling above 3.5 kHz - fitted to the recorded wheel guns' hammering (within 2.8 dB rms over\n"
        "  // the thirds from 100 Hz to 12.5 kHz; their blows 21-36 a second, 10-20% uneven). Undoing: up to speed, hammering\n"
        "  // until the nut breaks free, the nut spun off, let go. Doing up: the nut spun on, hammered home, each blow harder as it\n"
        "  // tightens. (The recorded guns are air guns, whose exhaust's hiss runs flat to 12.5 kHz; the electric one has none)\n"
        "  class Gun78 {\n"
        "    constructor(sr) { this.sr = sr; this.on = false; this.t = 0; this.w = 0; this.bp = 0; this.e = 0; this.pk = 0; this.p1 = 0; this.p2 = 0; this.p3 = 0; this.k = 'un'; this.g = 0; this.gl = 0.7; this.gr = 0.7; this.seg = [[1, 'stop']]; this.rate = 40;\n"
        "      this.lpP = 0; this.lpA = 1 - Math.exp(-TAU * 100 / sr); this.lp = new BQ().set('lp', 3500, 0.7, sr); this.hum = new BQ().set('bp', 250, 2, sr); this.hp = new BQ().set('hp', 110, 0.7, sr); this.kd = Math.exp(-1 / (0.006 * sr)); }\n"
        "    start(k, pan, g, r) {\n"
        "      const sr = this.sr, H = Math.round((0.2 + 0.12 * r()) * sr), F = Math.round((0.16 + 0.08 * r()) * sr), U = Math.round(0.03 * sr), D = Math.round(0.12 * sr), p = clamp(pan, -1, 1);\n"
        "      this.on = true; this.t = 0; this.w = 0; this.k = k; this.g = g; this.gl = Math.sqrt((1 + p) / 2); this.gr = Math.sqrt((1 - p) / 2); this.rate = 37 + 7 * r(); this.e = 0; this.lpP = 0;\n"
        "      this.seg = k === 'un' ? [[U, 'up'], [U + H, 'ham'], [U + H + F, 'free'], [U + H + F + D, 'stop']] : [[U, 'up'], [U + F, 'free'], [U + F + H, 'ham'], [U + F + H + D, 'stop']];\n"
        "      for (const f of [this.lp, this.hum, this.hp]) { f.z1 = 0; f.z2 = 0; }\n"
        "    }\n"
        "  }\n"
        "  // (round 78) an aircraft passing far overhead (2.5-6 km up): its broad roar, weakened as 1/R and, more the higher the note,\n"
        "  // by the air (a low-pass falling as the distance grows); the ground's reflection reaching an ear 1.5 m up a little\n"
        "  // later than the direct sound (2 h sin(elevation): 3 m overhead), so the roar is combed - ripples 110 Hz apart\n"
        "  // overhead, sweeping as it climbs and sinks - as recorded; and swelling and fading in a few tenths of a second as the\n"
        "  // air's turbulence moves it. The recorded one: below 1 kHz, a hump at 100-400 Hz with ripples about 110 Hz apart, then\n"
        "  // 25 dB an octave down; swells of 0.2-0.4 s\n"
        "  class Plane78 {\n"
        "    constructor(sr) { this.sr = sr; this.on = false; this.t = 0; this.T = 50; this.H = 4000; this.d0 = 0; this.V = 200; this.buf = new Float32Array(1024); this.wi = 0; this.pk1 = 0; this.pk2 = 0; this.tu = 1; this.tuT = 1; this.tuN = 0;\n"
        "      this.lp = [new BQ(), new BQ()]; this.lp1 = 0; this.g = 0.07; this.pan = 0; }\n"
        "  }\n"
        "  class Wheel {\n")
    rep("this.Sg = [new Song(), new Song(), new Song(), new Song()]; this.Hn = [new Horn(), new Horn(), new Horn(), new Horn()];",
        "this.Sg = [new Song(), new Song(), new Song(), new Song()]; this.Hn = [new Horn(), new Horn(), new Horn(), new Horn()];\n"
        "      this.GN78 = [new Gun78(sr), new Gun78(sr)]; this.PL78 = new Plane78(sr); // (round 78: the crew's wrench; an aircraft far overhead)")
    rep("this.next = { bird: 2, owl: 8, horn: 3, whistle: 2 };", "this.next = { bird: 2, owl: 8, horn: 3, whistle: 2, plane78: 150 };")
    rep("      const nx = this.next; nx.bird = this.tt + 2; nx.owl = this.tt + 8; nx.horn = this.tt + 3; nx.whistle = this.tt + 2;",
        "      const nx = this.next; nx.bird = this.tt + 2; nx.owl = this.tt + 8; nx.horn = this.tt + 3; nx.whistle = this.tt + 2; nx.plane78 = this.tt + 90 + 200 * this.rnd(); this.PL78.on = false; for (const q of this.GN78) q.on = false;")
    rep("      if (tt > nx.owl) {",
        "      // (round 78) now and then, by day and out of the rain, an aircraft far overhead (some minutes apart)\n"
        "      if (tt > nx.plane78) { nx.plane78 = tt + 240 + 480 * this.rnd(); if (e.day > 0.3 && e.rain < 0.3 && e.on > 0.5 && !this.PL78.on) this.plane78Start(); }\n"
        "      if (tt > nx.owl) {")
    # each wheel: a kerb's ribs, a field's lumps
    rep("      this.i = i; this.front = i < 2; this.tg = { on: 0, s: 0, ld: 1, vr: 0, vs: 0, rho: 0, dv: 0, fl: 0, gl: 0.7, gr: 0.7, ga: 1 };",
        "      this.i = i; this.front = i < 2; this.tg = { on: 0, s: 0, ld: 1, vr: 0, vs: 0, rho: 0, dv: 0, fl: 0, gl: 0.7, gr: 0.7, ga: 1, kb: 0 };")
    rep("      this.rb1 = 0; this.rb2 = 0; this.wph = 0; this.cob = 0;\n",
        "      this.rb1 = 0; this.rb2 = 0; this.wph = 0; this.cob = 0;\n"
        "      // (round 78) a kerb's ribs: the blows' rate and strength, a blow's length, the click's share; the blow and the click\n"
        "      // under way (their sample and strength), how long the ring is left to die; the tyre's mode, cavity and body, the\n"
        "      // blow's own band and the click's\n"
        "      this.kb = 0; this.kR78 = 0; this.aKb = 0; this.kL78 = 2; this.kCw = 0; this.kph = 0; this.kpi = 1e9; this.kpa = 0; this.kci = 1e9; this.kca = 0; this.kTl = 0;\n"
        "      this.kT = new BQ(); this.kC = new BQ(); this.kB = new BQ(); this.kLp = new BQ(); this.kK = new BQ();\n"
        "      this.lumR = 0; this.lum = 0; // (round 78: a field's lumps)\n")
    rep("w.wph = 0; w.cob = 0; }\n      this.rgE[0] = 0;",
        "w.wph = 0; w.cob = 0; w.kph = 0; w.kpi = 1e9; w.kci = 1e9; w.kTl = 0; w.kR78 = 0; w.lum = 0; w.lumR = 0; for (const f of [w.kT, w.kC, w.kB, w.kLp, w.kK]) { f.z1 = 0; f.z2 = 0; } }\n      this.rgE[0] = 0;")
    rep("      w.cobR = on * C * v / 0.14;\n",
        "      w.cobR = on * C * v / 0.14;\n"
        "      // (round 78) a circuit kerb's ribs (t.kb: their depth under this tyre, m): a blow at each rib crossed, v / 0.5 m a second,\n"
        "      // the tyre pushed up over it (0.1 m / v long) and its tread striking the rib's edge (a 0.4 ms click, harder with the\n"
        "      // speed: (v / 36)^1.5), rung through the tyre's vertical mode (80 Hz), its cavity (212 Hz) and the body (430 Hz). Fitted\n"
        "      // to three recorded kerbs (36, 72 and 101 blows a second: their 2nd to 20th harmonics within 5 dB rms); as loud as the\n"
        "      // ribs are deep and the car fast\n"
        "      w.kb = cl(t.kb || 0, 0, 0.03); const kv = Math.max(vc, v); w.kR78 = w.kb > 2e-4 && on > 0.05 && kv > 0.3 ? kv / 0.5 : 0;\n"
        "      if (w.kR78 > 0) { w.aKb = KB78 * on * (w.kb / 0.01) * Math.min(kv, 60) / 30; w.kL78 = Math.max(2, Math.round(cl(0.1 / kv, 0.0008, 0.6 / w.kR78) * sr)); w.kCw = 0.8 * Math.pow(Math.min(kv, 70) / 36, 1.5); w.kTl = Math.round(0.25 * sr);\n"
        "        w.kT.set('bp', 80, 2.5, sr); w.kC.set('bp', 212, 9, sr); w.kB.set('bp', 430, 2, sr); w.kLp.set('lp', 700, 0.7, sr); w.kK.set('lp', 2500, 0.7, sr); }\n"
        "      // (round 78) a grassy field is lumpy: a tussock or a rut every metre and a half or so, each a thump through the wheel\n"
        "      // (the recorded grass is mostly that and the rumble, 25-250 Hz)\n"
        "      w.lumR = on * Gr * Math.max(0, vc - 1) / 1.6;\n")
    rep("(hard * 1.6 + (loose + RUM41 * Gv) * RO41 + 0.5 * I) * ld;", "(hard * 1.6 + (loose + RUM41 * Gv + GRS78 * Gr) * RO41 + 0.5 * I) * ld; // (round 78: grass's own rumble, GRS78)")
    rep("      if (w.on < 0.002 && w.aGrind <= 0 && w.flapR <= 0 && w.aDmp <= 0) return;",
        "      if (w.on < 0.002 && w.aGrind <= 0 && w.flapR <= 0 && w.aDmp <= 0 && !(w.kTl > 0)) return;")
    rep("      if (w.cobR > 0) { let c = w.cob;",
        "      // (round 78) a kerb's ribs (see wheelCtl): the blows and the clicks, rung through the tyre, its cavity and the body - the\n"
        "      // ring through the structure and from the tyre's walls into the air, the clicks mostly through the air; the ring left\n"
        "      // to die once off the kerb\n"
        "      if (w.kR78 > 0 || w.kTl > 0) {\n"
        "        const X = this.X, Y = this.Y; let ph = w.kph, pi = w.kpi, pa = w.kpa, ci = w.kci, ca = w.kca; const r = w.kR78 / sr, L = w.kL78, CL = Math.max(3, Math.round(0.0004 * sr)), A = w.aKb, cw = w.kCw; this.uni(U, m);\n"
        "        for (let j = 0; j < m; j++) { if (r > 0) { ph += r; if (ph >= 1) { const u = U[j]; ph -= 1 + 0.04 * (u - 0.5); pi = 0; ci = 0; pa = A * (0.6 + 0.8 * ((u * 7.13) % 1)); ca = pa * cw * (0.6 + 0.8 * ((u * 3.71) % 1)); } }\n"
        "          X[j] = pi < L ? pa * (0.5 - 0.5 * Math.cos(TAU * pi / L)) : 0; pi++; Y[j] = ci < CL ? ca * Math.sin(Math.PI * ci / CL) : 0; ci++; }\n"
        "        w.kph = ph; w.kpi = Math.min(pi, 1e9); w.kpa = pa; w.kci = Math.min(ci, 1e9); w.kca = ca; if (!(w.kR78 > 0)) w.kTl -= m;\n"
        "        T1.fill(0, 0, m); w.kT.add(X, T1, m, 1); w.kC.add(X, T1, m, 0.5); w.kB.add(X, T1, m, 2); w.kLp.add(X, T1, m, 0.5); T2.fill(0, 0, m); w.kK.add(Y, T2, m, 1);\n"
        "        for (let j = 0; j < m; j++) { const a = T1[j], c = T2[j]; TS[j] += a + 0.5 * c; TA[j] += a + c; } }\n"
        "      // (round 78) a field's lumps (see wheelCtl): a thump each, most small, a few big\n"
        "      if (w.lumR > 0) { let c = w.lum; const r = w.lumR / sr; for (let j = 0; j < m; j++) { c += r * (0.5 + this.rnd()); if (c >= 1) { c -= 1; this.j0 = j; const q = this.rnd(), k = Math.min(1.5, w.ld) * Math.min(1, w.vr / 12) * (0.25 + 1.2 * q * q * q); this.burst('lp', 60 + 40 * this.rnd(), 0.7, 0.004, 0.05, 0.05 * k, w.pan, 0.25, 1.2); this.burst('bp', 160 + 90 * this.rnd(), 1.2, 0.003, 0.025, 0.02 * k, w.pan, 0.3, 1); } } w.lum = c; this.j0 = 0; }\n"
        "      if (w.cobR > 0) { let c = w.cob;")
    # a flat tyre's slap: mostly its low thud, as recorded (25-250 Hz)
    rep("this.burst('bp', 650, 1, 0.002, 0.012, 0.25 * k, w.pan, 0.7, 0.8); } } w.wph = c;", "this.burst('bp', 650, 1, 0.002, 0.012, 0.12 * k, w.pan, 0.7, 0.8); } } w.wph = c;")
    # stones: the panel struck rings as long as the recorded hits (20 dB down in 19-39 ms), the same energy
    rep("      if (r2 < 0.46) { this.tick(700 + 500 * R(), 5, (0.03 + 0.03 * R()) * kk, 0.012 + 0.012 * R(), p, 0.8, 1.3); this.tick(1500 + 900 * R(), 6, 0.022 * kk, 0.008 + 0.008 * R(), p, 0.8, 1); }\n"
        "      else if (r2 < 0.76) { this.tick(190 + 160 * R(), 3, (0.05 + 0.04 * R()) * kk, 0.02 + 0.02 * R(), p, 0.35, 2); this.tick(430 + 250 * R(), 3.5, 0.03 * kk, 0.012 + 0.01 * R(), p, 0.4, 2.2); }\n"
        "      else if (r2 < 0.88) this.tick(1900 + 1300 * R(), 7, (0.03 + 0.02 * R()) * kk, 0.006 + 0.006 * R(), p, 0.7, 1.2);",
        "      // (round 78: the panels ring as long as recorded stone hits do - 20 dB down in 19-39 ms - with the energy they had)\n"
        "      if (r2 < 0.46) { this.tick(700 + 500 * R(), 5, (0.03 + 0.03 * R()) * kk * 0.78, 0.022 + 0.022 * R(), p, 0.8, 1.3); this.tick(1500 + 900 * R(), 6, 0.022 * kk * 0.78, 0.014 + 0.014 * R(), p, 0.8, 1); }\n"
        "      else if (r2 < 0.76) { this.tick(190 + 160 * R(), 3, (0.05 + 0.04 * R()) * kk * 0.72, 0.045 + 0.045 * R(), p, 0.35, 2); this.tick(430 + 250 * R(), 3.5, 0.03 * kk * 0.72, 0.026 + 0.022 * R(), p, 0.4, 2.2); }\n"
        "      else if (r2 < 0.88) this.tick(1900 + 1300 * R(), 7, (0.03 + 0.02 * R()) * kk * 0.85, 0.009 + 0.009 * R(), p, 0.7, 1.2);")
    # another car: a light touch a short hollow knock, the crumpling growing with the blow; concrete
    rep("        this.burst('bp', 260 + 90 * r(), 1.3, 0.0012, 0.05, 0.22 * k, pan, 1, 0.5); this.burst('bp', 760 + 260 * r(), 1.5, 0.0008, 0.03, 0.14 * k, pan, 1, 0.35);\n"
        "        this.crackle(5200 * k2 + 900, 0.05, 0.22 + 0.12 * k1, 0.38 * k2, 2300, 0.75, 950, 0.85, 0.5, 0.0009, pan, 1, 0.4);\n",
        "        // (round 78: a light touch is a short hollow knock of the two panels with little crumpling - recorded car-on-car\n"
        "        // contacts are strongest at 160-250 Hz and fall 20 dB in 19 ms; the crumpling grows with the blow)\n"
        "        this.burst('bp', 180 + 60 * r(), 2, 0.0012, 0.02, 0.2 * k, pan, 1, 0.6); this.burst('bp', 260 + 90 * r(), 1.3, 0.0012, 0.025 + 0.025 * k1, 0.22 * k, pan, 1, 0.5); this.burst('bp', 760 + 260 * r(), 1.5, 0.0008, 0.03, 0.14 * k, pan, 1, 0.35);\n"
        "        this.crackle(5200 * k2 + 900, 0.05, 0.05 + 0.29 * k1 * k1, 0.38 * Math.pow(k2, 1.4), 2300, 0.75, 950, 0.85, 0.5, 0.0009, pan, 1, 0.4);\n")
    rep("      } else if (kind === 'post' || kind === 'chev') { // a marker post or board: a snap and the board's clatter\n",
        "      } else if (kind === 'conc') { // (round 78) concrete - a circuit's wall, a safety barrier, a tunnel's portal, a block: nothing gives\n"
        "        // but the car. A hard crack, a heavy thump, the shell crumpling (the crush) and a short grind of paint and steel along\n"
        "        // the face; no stones or mortar come off it. Recorded car-into-wall crashes: strongest at 125-200 Hz, reaching 2.5 kHz,\n"
        "        // 20 dB down in 40-70 ms\n"
        "        this.burst('bp', 1300 + 400 * r(), 1, 0.0005, 0.007, 0.2 * k, pan, 1, 0.3); this.burst('lp', 110, 0.7, 0.0015, 0.05, 0.3 * k, pan, 1, 0.6); this.burst('bp', 170 + 50 * r(), 1.6, 0.001, 0.045, 0.22 * k, pan, 1, 0.6);\n"
        "        this.crackle(2500 * k1 + 400, 0.04, 0.12 + 0.1 * k1, 0.12 * k1, 1500, 0.7, 600, 0.8, 0.5, 0.001, pan, 1, 0.2);\n"
        "      } else if (kind === 'post' || kind === 'chev') { // a marker post or board: a snap and the board's clatter\n")
    # the crew's work, as a one-shot event
    rep("      if (k === 'horn2') {",
        "      if (k === 'fix78') { this.fix78(a); return; } // (round 78: the crew at a wheel)\n"
        "      if (k === 'horn2') {")
    rep("    // ---- the tyres: what each makes through the air and through the structure, then placed where the wheel is ----\n",
        "    // (round 78) the crew at work on a corner (the game's Fix.snd78): the jack pumped, the wheel's nuts (the impact wrench\n"
        "    // or the brace), the wheel pulled off its hub and set down on its tyre, the spare lifted on and seated, the car let down.\n"
        "    // The wheel's clunks ring the lines recorded of wheels taken off and put on: strongest at 180-290 Hz, then 560-900 Hz and\n"
        "    // 1-3.4 kHz 15-20 dB down, 20 dB gone in 15-70 ms\n"
        "    fix78(a) {\n"
        "      const p = clamp(a.pan || 0, -1, 1), g = clamp(a.g != null ? a.g : 1, 0, 1), r = () => this.rnd(), k = a.k, sr = this.sr, at = (s, f) => { this.dly = Math.round(s * sr); f(); this.dly = 0; };\n"
        "      const clunk = (s, v) => at(s, () => { const q = g * v; this.tick(183 + 20 * r(), 9, 0.06 * q, 0.09, p, 1, 0.3); this.tick(250 + 40 * r(), 10, 0.045 * q, 0.08, p, 1, 0.3); this.tick(620 + 160 * r(), 14, 0.022 * q, 0.05, p, 1, 0.2); this.tick(1430 + 200 * r(), 16, 0.012 * q, 0.035, p, 1, 0.1); this.tick(3200 + 400 * r(), 18, 0.008 * q, 0.025, p, 1, 0.1); this.burst('lp', 120, 0.7, 0.002, 0.02, 0.05 * q, p, 1, 0.3); });\n"
        "      if (k === 'jack') { for (let i = 0; i < 3; i++) at(0.22 * i + 0.03 * r(), () => { this.tick(1050 + 150 * r(), 6, 0.02 * g, 0.022, p, 1, 0.3); this.tick(420 + 60 * r(), 4, 0.022 * g, 0.03, p, 1, 0.4); this.burst('lp', 90, 0.7, 0.004, 0.04, 0.03 * g, p, 0.6, 1); }); return; }\n"
        "      if (k === 'off') { at(0, () => this.burst('bp', 2200, 2.5, 0.003, 0.03, 0.025 * g, p, 1, 0.2)); clunk(0.03, 1); at(0.38, () => { this.thump(120, 70, 0.004, 0.06, 0.12 * g, p, 1, 0.3); this.burst('bp', 300, 1.5, 0.002, 0.02, 0.03 * g, p, 1, 0.1); }); at(0.5, () => this.thump(110, 70, 0.004, 0.04, 0.045 * g, p, 1, 0.2)); return; }\n"
        "      if (k === 'won') { at(0, () => this.burst('bp', 2400, 2.5, 0.004, 0.05, 0.02 * g, p, 1, 0.2)); clunk(0.1, 0.8); clunk(0.21, 1.1); return; }\n"
        "      if (k === 'down') { at(0, () => this.burst('bp', 3800, 1.2, 0.01, 0.06, 0.012 * g, p, 1, 0.1)); at(0.08, () => { this.thump(85, 50, 0.006, 0.06, 0.16 * g, p, 0.6, 1); this.burst('bp', 320 + 60 * r(), 1.3, 0.003, 0.025, 0.04 * g, p, 0.5, 1); }); return; }\n"
        "      if ((k === 'un' || k === 'on') && a.tool === 'gun') { const W = this.GN78.find(q => !q.on) || this.GN78[0]; W.start(k, p, g, r); return; }\n"
        "      if (k === 'un' || k === 'on') { // the brace: the nut breaking free with a crack (or done up with a last heave), the socket clicking on it as it is spun\n"
        "        const crack = s => at(s, () => { this.tick(1800 + 400 * r(), 5, 0.05 * g, 0.015, p, 1, 0.2); this.tick(300 + 60 * r(), 4, 0.035 * g, 0.04, p, 1, 0.5); this.tick(1150 + 200 * r(), 9, 0.015 * g, 0.05, p, 1, 0.1); });\n"
        "        const spin = s => { for (let i = 0; i < 3; i++) at(s + 0.11 * i + 0.03 * r(), () => this.tick(3300 + 600 * r(), 8, 0.006 * g, 0.012, p, 1, 0.1)); };\n"
        "        if (k === 'un') { crack(0); spin(0.2); } else { spin(0); crack(0.42); }\n"
        "      }\n"
        "    }\n"
        "    // (round 78) the impact wrenches running (see Gun78): the blows' bursts made pink, their hump and top, the motor's whine\n"
        "    gun78(m) {\n"
        "      const GN = this.GN78; if (!GN[0].on && !GN[1].on) return;\n"
        "      const sr = this.sr, X = this.X, Y = this.Y, Z = this.Y2, N = this.N, U = this.U, T1 = this.T1, AL = this.AL, AR = this.AR, SL = this.SL, SR = this.SR;\n"
        "      for (const W of GN) { if (!W.on) continue; this.noise(N, m); this.uni(U, m); const S = W.seg, end = S[S.length - 1][0], kd = W.kd, la = W.lpA;\n"
        "        let t = W.t, w = W.w, bp = W.bp, e = W.e, lp = W.lpP, p1 = W.p1, p2 = W.p2, p3 = W.p3;\n"
        "        for (let j = 0; j < m; j++, t++) { let s = S.length - 1; for (let q = 0; q < S.length; q++) if (t < S[q][0]) { s = q; break; }\n"
        "          const ph = S[s][1], tw = ph === 'up' || ph === 'free' ? 1 : ph === 'ham' ? 0.78 : 0; w += (tw - w) / ((ph === 'stop' ? 0.05 : 0.02) * sr);\n"
        "          if (ph === 'ham') { bp += W.rate * (0.85 + 0.3 * w) / sr; if (bp >= 1) { const u = U[j], q0 = s > 0 ? S[s - 1][0] : 0, f = (t - q0) / Math.max(1, S[s][0] - q0); bp -= 1 + 0.15 * (u - 0.5); e = (W.k === 'on' ? 0.7 + 0.5 * f : 1 - 0.15 * f) * (0.8 + 0.4 * ((u * 5.31) % 1)); w = Math.max(0, w - 0.08); } }\n"
        "          const x = N[j] * e; e *= kd; lp += (x - lp) * la; X[j] = lp + 0.02 * x; Y[j] = x;\n"
        "          const f1 = 1650 * w / sr; p1 += f1; p1 -= p1 | 0; p2 += 2 * f1; p2 -= p2 | 0; p3 += 2.8 * f1; p3 -= p3 | 0;\n"
        "          T1[j] = (Math.sin(TAU * p1) + 0.4 * Math.sin(TAU * p2) + 0.25 * Math.sin(TAU * p3)) * w * w * 0.007 + N[(j + 11) % m] * w * 0.0015; }\n"
        "        W.t = t; W.w = w; W.bp = bp; W.e = e < 1e-9 ? 0 : e; W.lpP = lp; W.p1 = p1; W.p2 = p2; W.p3 = p3; if (t >= end && e < 1e-4) W.on = false;\n"
        "        Z.fill(0, 0, m); W.lp.add(X, Z, m, 1); W.hum.add(Y, Z, m, 0.4); for (let j = 0; j < m; j++) Z[j] += T1[j]; W.hp.proc(Z, X, m);\n"
        "        const g = W.g * 2.75; for (let j = 0; j < m; j++) { const y = X[j] * g; AL[j] += y * W.gl; AR[j] += y * W.gr; SL[j] += y * 0.15 * W.gl; SR[j] += y * 0.15 * W.gr; } }\n"
        "    }\n"
        "    // (round 78) an aircraft's pass (see Plane78): 2.5-6 km up, 120-240 m/s, passing 0-3 km to one side; 40-70 s from far to far\n"
        "    plane78Start() {\n"
        "      const P = this.PL78, r = () => this.rnd(); P.on = true; P.t = 0; P.H = 2500 + 3500 * r(); P.V = 120 + 120 * r(); P.d0 = 3000 * r() * r(); P.T = 40 + 30 * r(); P.pan = (r() - 0.5) * 1.2; P.buf.fill(0); P.wi = 0; P.lp1 = 0; P.tu = 1; P.tuT = 1; P.tuN = 0;\n"
        "      for (const f of P.lp) { f.z1 = 0; f.z2 = 0; f.f = -1; } P.pk1 = 0; P.pk2 = 0;\n"
        "    }\n"
        "    plane78(m) {\n"
        "      const P = this.PL78; if (!P.on) return; const sr = this.sr, N = this.N, X = this.X, Y = this.Y, ML = this.ML, MR = this.MR, e = this.e;\n"
        "      // where it is: along its track from -T/2 to T/2 s, its distance and elevation; the air's low-pass for that distance;\n"
        "      // the ground's echo's delay for an ear 1.5 m up (2 h sin(elevation) / c)\n"
        "      const x = P.V * (P.t - P.T / 2), R = Math.sqrt(P.H * P.H + P.d0 * P.d0 + x * x), sinE = P.H / R, D = 2 * 1.5 * sinE / 343 * sr;\n"
        "      const fc = clamp(3.0e6 / R, 120, 4000); P.lp[0].set('lp', fc | 0, 0.6, sr); P.lp[1].set('lp', (1.6 * fc) | 0, 0.6, sr);\n"
        "      const fade = Math.min(1, P.t / 6, (P.T - P.t) / 6), amb = clamp(e.on, 0, 1) * (1 - 0.8 * clamp(e.rain, 0, 1)), A = P.g * (3000 / R) * Math.max(0, fade) * amb; // (as 1/R: some 20 dB over a still country's sounds at 3 km)\n"
        "      this.noise(N, m); const a1 = 1 - Math.exp(-TAU * 180 / sr); let l = P.lp1; for (let j = 0; j < m; j++) { l += (N[j] - l) * a1; X[j] = l + 0.03 * N[j]; } P.lp1 = l;\n"
        "      P.lp[0].proc(X, Y, m); P.lp[1].proc(Y, X, m);\n"
        "      // the turbulence: a new target every 0.2-0.4 s, eased toward\n"
        "      P.tuN -= m / sr; if (P.tuN <= 0) { P.tuN = 0.2 + 0.2 * this.rnd(); P.tuT = 0.6 + 0.8 * this.rnd(); } const kt = 1 - Math.exp(-m / (0.08 * sr)); P.tu += (P.tuT - P.tu) * kt;\n"
        "      const B = P.buf, M = B.length - 1, di = Math.floor(D), df = D - di, g = A * P.tu;\n"
        "      for (let j = 0; j < m; j++) { const w = P.wi; B[w] = X[j]; const a = B[(w - di) & M], b = B[(w - di - 1) & M], echo = a + (b - a) * df; P.wi = (w + 1) & M; const y = (X[j] + 0.75 * echo) * g; ML[j] += y * Math.sqrt((1 + P.pan) / 2); MR[j] += y * Math.sqrt((1 - P.pan) / 2); }\n"
        "      P.t += m / sr; if (P.t >= P.T) P.on = false;\n"
        "    }\n"
        "    // ---- the tyres: what each makes through the air and through the structure, then placed where the wheel is ----\n")
    rep("        this.waterSnd(m); this.steamSnd(m); this.airSnd(m); this.jets(m);", "        this.waterSnd(m); this.steamSnd(m); this.airSnd(m); this.jets(m); this.gun78(m); this.plane78(m);")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    game(st, rep); dsp(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
