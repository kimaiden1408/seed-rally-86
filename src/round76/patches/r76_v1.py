# Round 76: the body's own sounds.
#  - r76_dsp.js (inside the chassis sound model): Body76 - the suspension's joints (clunks of free play, the bushes' and
#    rose joints' stick-slip squeaks and creaks, a strut's spring popping free of its top bearing, a spring shifting on
#    its seat), the dampers (swish, cavitation, reservoir whoosh, chuckle), the shell (creaks as it twists; its loose
#    parts each a mass on its mount with play, rattling as hard as the shell shakes them; the heat shield's buzz), the
#    brakes (each disc's squeal mode, the pads' rasp, a caught stone's grind), each tyre's own squeal (a tone near 1 kHz
#    with its harmonics as recorded), the air past a wing, its posts, dive planes, a roof scoop and the mirrors.
#  - r76_main.js: r76Body (what a car's body is built of) and r76Frame (the shell's twist, the engine's speed, ...).
#  - the floor striking and scraping the ground: its own scrape (scrK 6 and 7) and its own blow ('belly').
# Applied to the round 75 builds (artifact 2A7D, website 843D). Each replacement must match exactly once.
# usage: python3 patches/r76.py <index.html> <site|art> <old build> <new build>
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
    dsp = open(os.path.join(HERE, 'r76_dsp.js'), encoding='utf-8').read()
    main = open(os.path.join(HERE, 'r76_main.js'), encoding='utf-8').read()

    # ==== the chassis sound model ====
    rep("  class ChassisDSP {\n    constructor(sr) {\n      this.sr = sr; this.seed = (0x2545f491",
        dsp + "  class ChassisDSP {\n    constructor(sr) {\n      this.sr = sr; this.seed = (0x2545f491")
    rep("  const SC1F = [1100, 900, 2300, 380, 1500, 1900], SC1Q = [1, 1, 2.5, 0.8, 1.2, 1.4], SC2F = [3000, 2600, 3800, 1200, 3400, 4500];",
        "  // (round 76: the floor or skid plate along hard ground - a grind with its hump near 900 Hz, as a car recorded\n"
        "  // scraping along a street had it - and ploughing loose ground)\n"
        "  const SC1F = [1100, 900, 2300, 380, 1500, 1900, 900, 420], SC1Q = [1, 1, 2.5, 0.8, 1.2, 1.4, 1, 0.8], SC2F = [3000, 2600, 3800, 1200, 3400, 4500, 1800, 1500];")
    rep("    car: [0.0016, 0.07, 0.1, 1, 1.2] }; // (another car",
        "    car: [0.0016, 0.07, 0.1, 1, 1.2], belly: [0.0015, 0.03, 0.04, 0.75, 0.85] }; // (round 76, belly: the floor striking the ground - see Body76.belly) (another car")
    W = "    { v: 30, view: 1, open: 0, buzz: 1, buzzP: 0.3, w: wh({ s: 2, vr: 30 }) }\n  ];"
    rep(W, "    { v: 30, view: 1, open: 0, buzz: 1, buzzP: 0.3, w: wh({ s: 2, vr: 30 }) },\n"
        "    // (round 76: the body's own sounds - see Body76.rehearse)\n"
        "    { v: 4, view: 1, surf: 2, rough: 0.9, shake: 9, buzz: 0, b76s: { key: 'warm', seed: 0.37, road: 0, fm: 0, cage: 2, trim: 0, guard: 2, flaps: 1, spare: 2, rose: 0.6, age: 0.4, strut: 1, race: 1, dF: 0.3, dR: 0.28, wing: 0.6, canard: 1, scoop: 1, mirror: 1, cyl: 4 },\n"
        "      b76: { tw: 0.4, ay: 1, rpm: 3200, thr: 1, run: 1, dmg: 0.6 }, w: wh({ s: 2, vr: 4, vs: 1, dv: 0.05, bp: 0.1, bt: 60, fy: 0.8, dl: 0.2 }) },\n"
        "    { v: 40, view: 1, surf: 1, rough: 0.3, shake: 3, scr: 8, scrK: 6, b76: { tw: -0.4, ay: -1, rpm: 6000, thr: 0.5, run: 1, dmg: 0 }, w: wh({ s: 1, vr: 40, vs: 6, rho: 1.4, dv: 1.6, bp: 0.6, bt: 400, fy: -0.8, dl: -0.2 }) },\n"
        "    { v: 10, view: 0, surf: 2, scr: 6, scrK: 7, b76: { tw: 0.2, ay: 0.5, rpm: 2000, thr: 0.2, run: 1, dmg: 0.2 }, w: wh({ s: 2, vr: 10, dv: -0.6, fy: 0.5, bp: 0, bt: 200 }) }\n  ];")
    rep("pRattle: 0 };\n    }\n    rnd() {",
        "pRattle: 0 };\n      this.B76 = new Body76(this, sr); // (round 76: the body's own sounds)\n    }\n    rnd() {")
    # the stones: what they strike, by what the car has under it and in its arches
    rep("      if (r2 < 0.46) { this.tick(700 + 500 * R(), 5,", "      const T76 = this.B76.s ? this.B76.T : null; // (round 76: what they strike by what the car has: see Body76.car)\n      if (r2 < (T76 ? T76[0] : 0.46)) { this.tick(700 + 500 * R(), 5,")
    rep("      else if (r2 < 0.76) { this.tick(190 + 160 * R(), 3,", "      else if (r2 < (T76 ? T76[1] : 0.76)) { this.tick(190 + 160 * R(), 3,")
    rep("      else if (r2 < 0.88) this.tick(1900 + 1300 * R(), 7, (0.03 + 0.02 * R()) * kk, 0.006 + 0.006 * R(), p, 0.7, 1.2);\n",
        "      else if (r2 < (T76 ? T76[2] : 0.88)) this.tick(1900 + 1300 * R(), 7, (0.03 + 0.02 * R()) * kk, 0.006 + 0.006 * R(), p, 0.7, 1.2);\n"
        "      else if (T76 && r2 < T76[3]) { this.tick(800 + 500 * R(), 2, (0.035 + 0.02 * R()) * kk, 0.008 + 0.006 * R(), p, 0.7, 1.5); this.tick(200 + 120 * R(), 2, 0.03 * kk, 0.012, p, 0.4, 2); } // (a composite underbody: a dull thud, a slight crack)\n")
    rep("      else { this.tick(480 + 260 * R(), 9, (0.035 + 0.03 * R()) * kk, 0.05 + 0.04 * R(), p, 0.8, 1.9); this.tick(1150 + 500 * R(), 10, 0.02 * kk, 0.035 + 0.02 * R(), p, 0.8, 1.6); }\n    }",
        "      else { this.tick(480 + 260 * R(), 9, (0.035 + 0.03 * R()) * kk, 0.05 + 0.04 * R(), p, 0.8, 1.9); this.tick(1150 + 500 * R(), 10, 0.02 * kk, 0.035 + 0.02 * R(), p, 0.8, 1.6); }\n"
        "      if (T76 && this.B76.s.flaps && R() < 0.2) this.tick(300 + 220 * R(), 2, 0.03 * kk, 0.012 + 0.008 * R(), p, 0.8, 0.8); // (round 76: the mud flap behind the wheel - rubber, a soft thup)\n    }")
    rep("    event(k, a) {\n      a = a || {};", "    event(k, a) {\n      a = a || {}; this.B76.ev(k, a);")
    rep("      // spectators close by cry out at a crash\n      if (this.e.crowd > 0.25 && v > 5)",
        "      if (kind === 'belly') this.B76.belly(v, pan); // (round 76: the skid plate's bong)\n      // spectators close by cry out at a crash\n      if (this.e.crowd > 0.25 && v > 5)")
    rep("this.sqVF = 5 + 4 * Math.min(1, sq);\n      this.stageCtl(n);\n",
        "this.sqVF = 5 + 4 * Math.min(1, sq);\n      this.stageCtl(n);\n      this.B76.ctl(n); if (this.B76.s) this.sqA = 0; // (round 76: each tyre its own squeal, see Body76)\n")
    rep("      if (hard > 0.01 && on > 0.01) { this.sqS += on * hard * Math.max(slide * sm(2, 8, vc), spin * sm(0.5, 5, v)) * 0.25; this.sqK += on * hard * locked * 0.25; }",
        "      w.sq76 = hard > 0.01 && on > 0.01 ? on * hard * Math.max(slide * sm(2, 8, vc), spin * sm(0.5, 5, v)) : 0; w.lk76 = hard > 0.01 && on > 0.01 ? on * hard * locked : 0; // (round 76: this tyre's own)\n"
        "      if (hard > 0.01 && on > 0.01) { this.sqS += on * hard * Math.max(slide * sm(2, 8, vc), spin * sm(0.5, 5, v)) * 0.25; this.sqK += on * hard * locked * 0.25; }")
    rep("const adv = Math.abs(w.dv); w.aDmp = 0.045 * Math.max(0, adv - 0.22); if (w.aDmp > 1e-6) w.dmp.set('bp', (520 + 300 * Math.min(adv, 2)) | 0, 0.7, sr);",
        "const adv = Math.abs(w.dv); w.aDmp = 0.03 * Math.pow(Math.max(0, adv - 0.08), 1.3) * (w.dv < 0 ? 1.25 : 1); if (w.aDmp > 1e-6) w.dmp.set('bp', ((w.dv < 0 ? 720 : 600) + 420 * Math.min(adv, 2.5)) | 0, 0.75, sr); // (round 76: the oil through the valves' shims from their opening, near 0.08 m/s, louder and brighter in rebound; dampers radiate mostly below 1-2 kHz)")
    rep("      lv.pRattle = (Math.max(0, e.shake - 2.5) * 6 + Math.max(0, e.rough - 0.2) * 40) * ins / sr;",
        "      lv.pRattle = this.B76.s ? 0 : (Math.max(0, e.shake - 2.5) * 6 + Math.max(0, e.rough - 0.2) * 40) * ins / sr; // (round 76: the loose parts each on its own mount instead, see Body76)")
    rep("this.squealSnd(m); this.scrape(m); this.rattles(m); this.country(m);", "this.squealSnd(m); this.scrape(m); this.rattles(m); this.B76.run(m); this.country(m);")
    rep("        let y = scK === 2 ? Math.tanh(a * 5) * 0.6 + b * 0.5 : scK === 3 ? a * 1.2 + lo * 0.8 : Math.tanh(a * 3) * 0.7 + b * 0.35;\n        y = (y * (0.75 + 0.5 * u) + Math.tanh(Y[j] * 4) * 0.9) * a0 * g + Y2[j] * 3 * a0 * sg;",
        "        let y = scK === 2 ? Math.tanh(a * 5) * 0.6 + b * 0.5 : scK === 3 || scK === 7 ? a * 1.2 + lo * 0.8 : scK === 6 ? Math.tanh(a * 2) * 0.8 + b * 0.12 : Math.tanh(a * 3) * 0.7 + b * 0.35;\n"
        "        if (scK === 6) { f6 += (y - f6) * k6; y = (f6 * 1.6 + Y[j] * 0.45) * a0 * g; } // (round 76: the floor's plate dragged on tarmac - its grind's hump near 900 Hz falling away above as a car recorded scraping a street had it)\n"
        "        else y = (y * (0.75 + 0.5 * u) + Math.tanh(Y[j] * 4) * 0.9) * a0 * g + Y2[j] * 3 * a0 * sg;")
    rep("        if (u < pS) { this.j0 = j; this.stone(this.W[(u / pS * 4) | 0], 0.8); }", "        if (u < pS && scK !== 6) { this.j0 = j; this.stone(this.W[(u / pS * 4) | 0], 0.8); } // (round 76: the floor on hard ground knocks no stones loose)")
    rep("      let g = this.scG, sg = this.scSG; const gt = this.scGT,", "      let g = this.scG, sg = this.scSG, f6 = this.scF6 || 0; const k6 = 1 - Math.exp(-TAU * 1800 / sr), gt = this.scGT,")
    rep("      this.scLo = lo; this.scG = g; this.scSG = sg; this.j0 = 0;\n    }",
        "      this.scLo = lo; this.scG = g; this.scSG = sg; this.scF6 = f6; this.j0 = 0;\n      if (scK >= 6 && this.rnd() < lv.scr * 0.012) this.B76.scrapeHit(Math.min(1.5, lv.scr)); // (round 76: the skid plate struck as it catches)\n    }")
    rep("gw = wa * (0.6 + 0.4 * this.gustE), bInc = (14 + 0.12 * v) / sr, i0 = (1580 + 6 * v) / sr, i1 = (2290 + 9 * v) / sr;",
        "gw = wa * (0.6 + 0.4 * this.gustE) * (this.B76.s ? this.B76.whK : 1), bInc = (14 + 0.12 * v) / sr, i0 = (this.B76.s ? this.B76.whF[0] * v : 1580 + 6 * v) / sr, i1 = (this.B76.s ? this.B76.whF[1] * v : 2290 + 9 * v) / sr; // (round 76: a gap's edge tone - its pitch with the speed, sounding only where it locks on)")
    rep("      const nx = this.next; nx.bird = this.tt + 2; nx.owl = this.tt + 8; nx.horn = this.tt + 3; nx.whistle = this.tt + 2;\n    }",
        "      const nx = this.next; nx.bird = this.tt + 2; nx.owl = this.tt + 8; nx.horn = this.tt + 3; nx.whistle = this.tt + 2;\n      this.B76.calm();\n    }")
    rep("if (ev) { if (ev[1]) this.event(ev[0], ev[1]); else this[ev[0]](); }\n      this.process(L, R, 128);",
        "if (ev) { if (ev[1]) this.event(ev[0], ev[1]); else this[ev[0]](); }\n      this.B76.rehearse(k);\n      this.process(L, R, 128);")

    # ==== the main thread ====
    E = "// what the engine's water and heat do, as the driver hears and is told it (damage itself is told by the damage model)\nfunction engineEvent(c, p) {"
    rep(E, main + E)
    rep("    const T0 = G.T, info = c.info, amp = T0.amp && info ? T0.amp[clamp(info.i, 0, T0.amp.length - 1)] : 0.5;\n",
        "    const T0 = G.T, info = c.info, amp = T0.amp && info ? T0.amp[clamp(info.i, 0, T0.amp.length - 1)] : 0.5;\n"
        "    const bF76 = c.bpl ? c.bpl[0] : clamp(c.lastBrk || 0, 0, 1), bH76 = c.bpl ? c.bpl[1] : 0; // (round 76: the brake lines' pressure, the foot's and the handbrake's)\n")
    rep("rho: wh.rho || 0, dv: rate, fl, pan, gl: Math.sqrt((1 + pan) / 2), gr: Math.sqrt((1 - pan) / 2), ga });",
        "rho: wh.rho || 0, dv: rate, fl, pan, gl: Math.sqrt((1 + pan) / 2), gr: Math.sqrt((1 - pan) / 2), ga,\n"
        "        bp: G0.front ? bF76 : Math.max(bF76, bH76), bt: c.brk ? c.brk[i] : null, dl: wh.delta || 0, fy: (wh.Fy || 0) / (m * 9.81 / 4) }); // (round 76: its pads' pressure, its disc's temperature, its steering, its lateral force over its share of the weight)")
    rep("sk === 'roll' ? (hardG ? 4 : 3) : 5;", "sk === 'roll' ? (hardG ? 4 : 3) : sk === 'floor' ? (hardG ? 6 : 7) : 5;")
    rep("    const bz = !!(S.air && c.air && c.air.p < S.air.warn && !(c.es && c.es.run === 'lock')); // (an air-braked truck's low-air buzzer)\n",
        "    const B76 = r76Body(S), s76 = CH.b76k !== B76 || !((G.frameN || 0) % 60); CH.b76k = B76; // (round 76: what the car's body is built of - sent with a new car, and once a second)\n"
        "    const bz = !!(S.air && c.air && c.air.p < S.air.warn && !(c.es && c.es.run === 'lock')); // (an air-braked truck's low-air buzzer)\n")
    rep("      buzz: bz ? 1 : 0, buzzP: bz && G.mesh && G.mesh.cab ? this.panLocal(G.mesh, [G.mesh.cab.xd - 0.3, G.mesh.cab.dTop - 0.1, G.mesh.cab.dashRear]) : 0 } });",
        "      buzz: bz ? 1 : 0, buzzP: bz && G.mesh && G.mesh.cab ? this.panLocal(G.mesh, [G.mesh.cab.xd - 0.3, G.mesh.cab.dTop - 0.1, G.mesh.cab.dashRear]) : 0, b76: r76Frame(c, S), ...(s76 ? { b76s: B76 } : {}) } });")
    rep("  land(v, interior, loose) { if (this.CH && this.CH.on) { this.chs('land', { v, loose }); return; } this.impact('land', v * 2.2, interior, loose); },\n",
        "  land(v, interior, loose) { if (this.CH && this.CH.on) { this.chs('land', { v, loose }); return; } this.impact('land', v * 2.2, interior, loose); },\n"
        "  // (round 76) the floor or skid plate striking the ground: its own blow in the chassis model (see Body76.belly)\n"
        "  belly(v, c) { if (this.CH && this.CH.on && c) { this.chs('impact', { kind: 'belly', v, pan: this.hitPan('belly', c), surf: SURF_CODE[c.surfName] || 2, loose: looseUnder(c) }); return; } this.impact('hit', v, G.camMode === 2, looseUnder(c), c); },\n")
    rep("    else if (n === 'hedge') {",
        "    else if (n === 'belly') { Snd.belly(val, c); G.shake = Math.min(1, G.shake + val * 0.05); ScreenFx.impact('hit', val, c.surfName, looseUnder(c), G.T.wet || 0); CoDriver.jolt(val, 'hit'); } // (round 76: the floor struck: its own sound)\n"
        "    else if (n === 'hedge') {")
    # ==== the physics: which part scraped, and the floor's blow (events and names only: nothing the car's motion reads) ====
    rep("c.scrapeKind = h.edge ? 'bank' : h.ground ? 'roll' : h.kind; }", "c.scrapeKind = h.edge ? 'bank' : h.ground ? (h.floor ? 'floor' : 'roll') : h.kind; }")
    rep("dmgHit(c, 'belly', pb[0], pb[1] + hc, pb[2], nb[0], nb[1], nb[2], dvE, -1, true, E); if (dvE > 2.5) c.ev.push('hit:' + dvE.toFixed(1)); continue; }",
        "dmgHit(c, 'belly', pb[0], pb[1] + hc, pb[2], nb[0], nb[1], nb[2], dvE, -1, true, E); if (dvE > 2.5) c.ev.push('belly:' + dvE.toFixed(1)); continue; } // (round 76: its own sound)")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    page(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
