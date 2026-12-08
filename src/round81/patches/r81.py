# Round 81: the space round the car - every sound heard in the place it is made (notes/r81-analysis.md; the measured
# places in claude/reverb-and-spaces-2026-12.md). Sound only: nothing here moves a car.
#  - A new voice, the space model (SpaceDSPDef, on the audio thread), fed with what the car sends out into the air (the
#    engine's five stems in the outside balance, the chassis model's outside sound - its tyres, knocks, bangs and crashes),
#    what is heard inside the cabin, and the stage's surroundings; it gives back each reflection of the car's sound off what
#    stands round it (from the car's image in that surface, as late, loud and dull as the way round makes it, read at a
#    delay that moves with the paths so it rises in pitch as its surface comes closer), the echo going back and forth
#    between faces opposite each other (a tunnel's walls and roof, a street's houses, a cutting's sides), the reverberation
#    the place builds up (16 delay lines, each band's decay time and the level set by the place) with a slower tail behind
#    it, and, in a closed car, everything from outside through the shell and the cabin's own short reverberation.
#  - The game works out each frame what stands round the car (spaceFrame): the barrier or wall each side, the houses by
#    the road, the land's banks, cuttings and rock faces and the valley's sides further off, the hillside where the road
#    turns away, the trees' trunks, a tunnel's walls and roof and the faces its mouths are cut in, a bridge's deck over the
#    road; and the place's reverberation from what kind of place it is (open land, a forest by how dense, a street, a
#    gorge, under a bridge, a tunnel by how far in), fitted to impulse responses measured in such places.
#  - The country's old reverberation (one synthetic impulse response per stage, the chassis and engine sent to it) and the
#    six engine-only echoes it replaces are no longer made.
# Applied to round 80's builds (artifact 6D9D, website 2926). Each replacement must match exactly once.
import sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
SPACE_DSP = open(os.path.join(HERE, 'space81.js'), encoding='utf-8').read().rstrip('\n') + '\n'
SPACE_MAIN = open(os.path.join(HERE, 'space81main.js'), encoding='utf-8').read().rstrip('\n') + '\n'

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def patch(st, rep):
    # ---- the space model itself (after the chassis model), and the game's side of it (after the sound object) ----
    rep("\n// ==== RALLY ====\n", "\n" + SPACE_DSP + "\n// ==== RALLY ====\n")
    rep("\n// ---------- the co-driver ----------\n", "\n" + SPACE_MAIN + "\n// ---------- the co-driver ----------\n")
    # ---- on the audio thread: the space model's processor (rehearsed while nothing is heard, as the chassis model's) ----
    rep('registerProcessor("chassis-dsp", ChassisProc);\\n\';',
        'registerProcessor("chassis-dsp", ChassisProc);\\n\' +\n'
        '        SpaceDSPDef.toString() + \'\\nconst SpaceDSP = SpaceDSPDef();\\nclass SpaceProc extends AudioWorkletProcessor {\\n'
        ' constructor(o) { super(); this.d = new SpaceDSP(sampleRate, !!(o && o.processorOptions && o.processorOptions.lite)); this.live = true; this.mute = true; this.wk = 0; this.debt = 0; this.sL = new Float32Array(128); this.sR = new Float32Array(128); this.port.onmessage = e => { const m = e.data; if (m.t === "p") this.d.set(m.p); else if (m.t === "mute") this.mute = m.v; else if (m.t === "end") this.live = false; else if (m.t === "stat") this.port.postMessage({ t: "stat", s: this.d.stats() }); }; }\\n'
        ' process(inp, out) { const o = out[0], d = this.d;\\n'
        '  if (this.mute) { if (this.wk < SpaceDSP.WARM_N) { if (this.debt > 0) this.debt = Math.max(0, this.debt - 1.3); else { const t0 = Date.now(); d.warm(this.wk++, this.sL, this.sR); if (this.wk >= SpaceDSP.WARM_N) d.calm(); this.debt += Date.now() - t0; } } return this.live; }\\n'
        '  if (this.wk < SpaceDSP.WARM_N) { this.wk = SpaceDSP.WARM_N; d.calm(); }\\n'
        '  const i = inp[0] || []; if (o && o.length >= 2) d.process(i[0] || null, i[1] || null, i[2] || null, o[0], o[1], o[0].length, false); return this.live; }\\n'
        '}\\nregisterProcessor("space-dsp", SpaceProc);\\n\';')
    # (the chassis model's second output: what the car sends out, what is heard inside, the surroundings)
    rep('if (o && o.length >= 2) d.process(o[0], o[1], o[0].length); return this.live;',
        'const o1 = out[1]; if (o && o.length >= 2) d.process(o[0], o[1], o[0].length, o1 && o1[0], o1 && o1[1], o1 && o1[2]); return this.live;')
    rep("node = new AudioWorkletNode(C, 'chassis-dsp', { numberOfInputs: 0, numberOfOutputs: 1, outputChannelCount: [2] });",
        "node = new AudioWorkletNode(C, 'chassis-dsp', { numberOfInputs: 0, numberOfOutputs: 2, outputChannelCount: [2, 3] });")
    rep("let mute = true, wk = 0; node = C.createScriptProcessor(2048, 1, 2);",
        "let mute = true, wk = 0; node = C.createScriptProcessor(2048, 1, 5);")
    rep("node.onaudioprocess = e => { const b = e.outputBuffer, L = b.getChannelData(0), R = b.getChannelData(1); if (mute) { L.fill(0); R.fill(0); return; } if (wk < D.WARM_N) { wk = D.WARM_N; d.calm(); } d.process(L, R, b.length); };",
        "node.onaudioprocess = e => { const b = e.outputBuffer, L = b.getChannelData(0), R = b.getChannelData(1), X = [2, 3, 4].map(k => b.getChannelData(k)); if (mute) { L.fill(0); R.fill(0); for (const x of X) x.fill(0); return; } if (wk < D.WARM_N) { wk = D.WARM_N; d.calm(); } d.process(L, R, b.length, X[0], X[1], X[2]); };")
    rep("const g = this.gain(0); node.connect(g).connect(this.master); this.CH = { node, post, g, on: false };",
        "const g = this.gain(0); let x = null, xi = null;\n"
        "    // (round 81: what the car sends out, what is heard inside, the surroundings, for the space model: the worklet's second\n"
        "    // output; the script processor's channels 2-4, its first two the sound itself)\n"
        "    if (mode === 'worklet') { node.connect(g).connect(this.master); x = C.createChannelSplitter(3); node.connect(x, 1); xi = [0, 1, 2]; }\n"
        "    else { const s5 = C.createChannelSplitter(5), m2 = C.createChannelMerger(2); node.connect(s5); s5.connect(m2, 0, 0); s5.connect(m2, 1, 1); m2.connect(g).connect(this.master); x = s5; xi = [2, 3, 4]; }\n"
        "    this.CH = { node, post, g, on: false, x, xi };")
    rep("    this.rvbInit();\n  },", "    this.spaceInit(mode);\n  },")
    rep("this.hp = lsGet('sr86.audio', 'hp') !== 'sp'; this.erInit();", "this.hp = lsGet('sr86.audio', 'hp') !== 'sp';")
    rep("    if (this.ER) { N.gE.connect(this.ER.inp); N.gB.connect(this.ER.inp); } // (and out into the country, see reflect())\n",
        "    // (round 81) what the engine sends out into the air, for the space model: its stems in the balance a listener outside\n"
        "    // behind it hears (the chase view's), whatever the view\n"
        "    { const M = ENGINE_MIX.chase, ps = cfg.pos || 'front'; N.rad = this.gain(1); [[0, M.ex[0]], [1, M.in[ps][0]], [2, M.me[ps][0]], [3, M.tr[0]], [4, M.tu[ps][0]]].forEach(([ch, gv]) => { const q = this.gain(gv); N.split.connect(q, ch); q.connect(N.rad); N['rd' + ch] = q; }); if (this.SP) N.rad.connect(this.SP.inEx); }\n")
    rep("    this.reflect(car, v, Q);\n  },", "    this.spaceFrame(car, S, v, Q);\n  },")
    rep("    if (this.RV) { this.set(this.RV.chS.gain, 0, 0.05); this.set(this.RV.enS.gain, 0, 0.05); }\n    this.E2 = null;",
        "    if (this.RV) { this.set(this.RV.chS.gain, 0, 0.05); this.set(this.RV.enS.gain, 0, 0.05); }\n    if (this.SP) this.spaceOn(false);\n    this.E2 = null;")
    rep("    this.envR = null; this.envF = -99; if (!this.RV || !T) return;", "    this.envR = null; this.envF = -99; this.spaceStage(); if (!this.RV || !T) return;")
    rep("    s.connect(lp).connect(g).connect(this.master); s.start(t, Math.random()); s.stop(t + dur + 0.1);",
        "    s.connect(lp).connect(g).connect(this.master); if (this.SP) g.connect(this.SP.inFar); s.start(t, Math.random()); s.stop(t + dur + 0.1);")
    # ---- the chassis model: its outside sound, its inside sound and the surroundings handed on ----
    rep("    process(oL, oR, n) {\n      for (let s0 = 0; s0 < n; s0 += 32) {",
        "    process(oL, oR, n, xA, xI, xF) {\n      this.xA = xA || null; this.xI = xI || null; this.xF = xF || null; // (round 81: for the space model, see mix)\n      for (let s0 = 0; s0 < n; s0 += 32) {")
    rep("XR[j] = AR[j] + T2[j] * 0.38;\n",
        "XR[j] = AR[j] + T2[j] * 0.38;\n"
        "      { const xA = this.xA; if (xA) { const ic = 0.5 / Math.max(0.05, cg); for (let j = 0; j < m; j++) xA[s0 + j] = (XL[j] + XR[j]) * ic; } } // (round 81: what the car sends out into the air, at the level it is made whatever the view)\n")
    rep("      // the loudest moments (a crash) rounded off above 0.7 rather than clipped\n",
        "      { const xI = this.xI, xF = this.xF; if (xI) { if (ins > 0.002) { const IL = this.IL, IR = this.IR; for (let j = 0; j < m; j++) xI[s0 + j] = (IL[j] + IR[j]) * 0.5 * ins; } else xI.fill(0, s0, s0 + m); } if (xF) for (let j = 0; j < m; j++) xF[s0 + j] = (ML[j] + MR[j]) * 0.5; } // (round 81: the cabin's sound and the surroundings)\n"
        "      // the loudest moments (a crash) rounded off above 0.7 rather than clipped\n")

def main():
    path, kind, old, new = sys.argv[1:5]
    s = open(path, encoding='utf-8').read(); st, rep = mk(s, path)
    patch(st, rep)
    rep(f"BUILD = '{old}'", f"BUILD = '{new}'")
    open(path, 'w', encoding='utf-8', newline='').write(st['s']); print(path, kind, st['n'], 'replacements')
main()
