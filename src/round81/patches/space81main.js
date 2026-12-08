// ==== ROUND 81: THE SPACE ROUND THE CAR (the game's side: what stands round the car, worked out each frame) ====
// The space model's settings come from what is where (the stage's barriers, walls and houses, its banks, cuttings and
// rock faces, the trees by the road, a tunnel's walls and roof, a bridge's deck over the road, the valley's sides and the
// hillside at the end of a straight) and from impulse responses measured in such places, analysed in tools/ir81.py (see
// notes/r81-analysis.md): a boreal forest in summer and under snow (Koli, Finland), deciduous woods, a stone railway
// tunnel (Edinburgh), a rock road tunnel, concrete tunnels and freeway underpasses (EchoThief), a limestone gorge (Trollers
// Gill), streets, fields and two car cabins (the MIT survey), a car's cabin from outside (IR64-CAR); and a road tunnel's
// cabin noise against the open road (3.4-6.6 dBA more, Li et al. 2024).
const SP81 = {
  // the late field's level in its 50-300 ms at 1 kHz (dB against a unit direct sound) for a unit input, by its decay
  // time (s), as the space model makes it (harness/space81.js)
  K: [[0.25, -22.3], [0.5, -15.7], [1, -11.0], [2, -7.8], [3, -6.6], [5, -5.5]],
  // each kind of surface: how much it sends back (amplitude), the top it keeps (Hz), the share it scatters
  MAT: { conc: [0.95, 12000, 0.2], masonry: [0.88, 9000, 0.35], stone: [0.82, 8000, 0.45], rock: [0.85, 8000, 0.5], soil: [0.6, 3500, 0.5], snow: [0.32, 1800, 0.5], wood: [0.6, 3000, 0.6], hedge: [0.3, 2500, 0.7], steel: [0.6, 9000, 0.25], tyres: [0.45, 3000, 0.6], vault: [0.9, 9000, 0.4] },
  BAR: [null, 'conc', 'conc', 'steel', 'stone', 'conc', 'steel', 'conc', 'conc', null, 'tyres', 'conc', 'conc'], // (by barrier kind, see barriers: 9, wire ropes, sends back nothing)
  BAR_H: [0, 0, 0, 0.32, 0, 0, 0.32, 0, 0, 0, 0, 0, 0], // (a guard rail's beam: only its 32 cm face sends back)
  BOX: { house: 'masonry', pier: 'conc', wall: 'stone', logs: 'wood', hedge: 'hedge', vine: 'hedge' },
  LD: [1, 2.5, 4, 6, 8.5, 11.5, 15, 20, 26, 34, 44, 57, 74, 96, 125, 160, 205, 260], // (how far out past the road's edge the land is looked at, m)
  AH: [12, 18, 25, 34, 45, 60, 80, 105, 140, 185, 240, 300], // (and ahead and behind the car)
  rIn: 6.5, rInER: 1.6 // (inside: the late field comes in as if heard 6.5 m from the car outside - all round the cabin, through the glass - and a reflection as if 1.6 m: see notes)
};
// the air's loss of the top over a path of r m (ISO 9613-1, about 15 C and 70 %: 3 dB down where alpha r = 3 dB), and that
// with a surface's own top: as one first-order lowpass's corner
function sp81Air(r) { return clamp(8000 * Math.pow(25.6 / Math.max(1, r), 0.556), 700, 20000); }
function sp81Lp(fm, r) { const fa = sp81Air(r); return 1 / Math.sqrt(1 / (fa * fa) + 1 / (fm * fm)); }
// a reflector w m across (its smallest side that counts) at the characteristic distance as (2 r1 r2 / (r1 + r2)): it sends
// back fully only above c as / (2 w^2) (Rindel 1986); its size class (0 all of it, 1 the top above ~180 Hz, 2 above
// ~600 Hz) and how much comes back at all
function sp81Size(w, as) { const f = 343 * as / (2 * Math.max(0.05, w) * Math.max(0.05, w)); return [f < 110 ? 0 : f < 380 ? 1 : 2, f > 2500 ? Math.sqrt(2500 / f) : 1]; }
function sp81K(rt) { const K = SP81.K; if (rt <= K[0][0]) return K[0][1] + 10 * Math.log10(rt / K[0][0]); for (let i = 1; i < K.length; i++) if (rt <= K[i][0]) { const a = K[i - 1], b = K[i], t = Math.log(rt / a[0]) / Math.log(b[0] / a[0]); return a[1] + (b[1] - a[1]) * t; } return K[K.length - 1][1]; }
// the land each side of road point i, looked at once and kept: the first face rising out of the ground near the road (a
// bank, a cutting's side, a rock face: its distance from the road's middle where it rises past a metre and a third, its
// height, its steepness) and the first big one further off (the valley's side), [dN, hN, gN, dF, hF, gF] per side
function sp81Land(T, i) {
  let C = T._sp81L; if (!C || C.N !== T.pts.length) C = T._sp81L = { N: T.pts.length, v: new Float32Array(T.pts.length * 12).fill(NaN) };
  const v = C.v, o = i * 12; if (!isNaN(v[o])) return o;
  const P = T.pts, p = P[i], lx = Math.cos(p.h), lz = -Math.sin(p.h), LD = SP81.LD, h = new Float32Array(LD.length);
  const gy = T.rwTun ? (x, z) => rwLandY(T, x, z) : (x, z) => groundY(T, x, z);
  for (let k = 0; k < 2; k++) {
    const sd = k ? -1 : 1, e = p.w / 2; let nd = -1, nh = 0, ng = 0, fd = -1, fh = 0, fg = 0;
    for (let j = 0; j < LD.length; j++) { const y = gy(p.x + lx * sd * (e + LD[j]), p.z + lz * sd * (e + LD[j])); h[j] = y > -1e8 ? y - p.y : 0; }
    for (let j = 0; j < LD.length && nd < 0; j++) if (LD[j] <= 45 && h[j] > 1.3) {
      const h0 = j ? h[j - 1] : 0, d0 = j ? LD[j - 1] : 0, t = clamp((1.3 - h0) / Math.max(0.01, h[j] - h0), 0, 1); nd = e + d0 + (LD[j] - d0) * t;
      let m = j; for (let q = j; q < Math.min(LD.length, j + 4); q++) if (h[q] > h[m]) m = q; nh = Math.min(40, h[m]); ng = (h[m] - Math.max(0, h0)) / Math.max(0.5, LD[m] - d0);
    }
    for (let j = 1; j < LD.length && fd < 0; j++) if (LD[j] > Math.max(45, nd - e + 15) && h[j] > 8 && (h[j] - h[j - 1]) / (LD[j] - LD[j - 1]) > 0.22) {
      fd = e + LD[j - 1] + (LD[j] - LD[j - 1]) * 0.5; let m = j; for (let q = j; q < LD.length; q++) if (h[q] > h[m]) m = q; fh = Math.min(200, h[m]); fg = (h[m] - h[j - 1]) / Math.max(1, LD[m] - LD[j - 1]);
    }
    v.set([nd, nh, ng, fd, fh, fg], o + k * 6);
  }
  return o;
}
// the overpasses on a real course: for each road point under a deck, the deck (its width along the road, m)
function sp81Decks(T) {
  if (T._sp81D !== undefined) return T._sp81D; let D = null;
  const L = T.real && T.real._ov ? T.real._ov.list : null;
  if (L) for (const o of L) { const bw = (o.kind === 'rail' ? 4.2 : Math.max(3, (o.L && o.L.w) || 4)) + 0.6; for (const c of o.xs || []) { if (c.tu) continue; D = D || new Map(); const ext = bw / Math.max(0.35, c.sin || 1); D.set(c.ic, Math.max(D.get(c.ic) || 0, ext)); } }
  return T._sp81D = D;
}
Object.assign(Snd, {
  // the space model's voice: one stereo voice for the whole game, fed with the car's sound sent out into the air (the
  // engine's stems, the chassis model's outside sound), what is heard inside the cabin and the stage's surroundings
  spaceInit(mode) {
    if (this.SP) return; const C = this.ctx; let node = null, post = null;
    try {
      // (a weaker device: half the late lines, half the cloud, no slow tail)
      const lite = typeof Gfx === 'object' && !!(Gfx.weak || Gfx.level !== 'high');
      if (mode === 'worklet') { node = new AudioWorkletNode(C, 'space-dsp', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 3, channelCountMode: 'explicit', channelInterpretation: 'discrete', processorOptions: { lite } }); const port = node.port; post = m => port.postMessage(m); this.spLite = lite; }
    } catch (e) { node = null; }
    if (!node && C.createScriptProcessor) {
      try { const D = SpaceDSPDef(), d = new D(C.sampleRate, true); let mute = true; node = C.createScriptProcessor(2048, 3, 2); node.channelCountMode = 'explicit'; node.channelInterpretation = 'discrete';
        node.onaudioprocess = e => { const I = e.inputBuffer, O = e.outputBuffer, L = O.getChannelData(0), R = O.getChannelData(1); if (mute) { L.fill(0); R.fill(0); return; } const ch = k => k < I.numberOfChannels ? I.getChannelData(k) : null; d.process(ch(0), ch(1), ch(2), L, R, O.length, false); };
        post = m => { if (m.t === 'p') d.set(m.p); else if (m.t === 'mute') mute = m.v; }; } catch (e) { node = null; }
    }
    if (!node) return;
    const SP = { node, post, on: false, merge: C.createChannelMerger(3), inEx: this.gain(1), inIn: this.gain(1), inFar: this.gain(1), g: this.gain(1), f: 0, land: 0, ah: null };
    SP.inEx.connect(SP.merge, 0, 0); SP.inIn.connect(SP.merge, 0, 1); SP.inFar.connect(SP.merge, 0, 2); SP.merge.connect(node); node.connect(SP.g).connect(this.master);
    this.SP = SP; this.cabin.connect(SP.inIn); // (the engine as heard in the cabin: its own reverberation there)
    if (this.N && this.N.rad) this.N.rad.connect(SP.inEx);
    if (this.CH && this.CH.x) { this.CH.x.connect(SP.inEx, 0); this.CH.x.connect(SP.inIn, 1); this.CH.x.connect(SP.inFar, 2); }
  },
  // the space model asleep (no stage) or awake
  spaceOn(on) { const SP = this.SP; if (!SP || SP.on === on) return; SP.on = on; if (on) { clearTimeout(this._smt); SP.post({ t: 'mute', v: false }); SP.snap = true; } else { SP.post({ t: 'p', p: { on: 0 } }); clearTimeout(this._smt); this._smt = setTimeout(() => { if (this.SP && !this.SP.on) this.SP.post({ t: 'mute', v: true }); }, 4000); } },
  // a new stage: what was worked out for the last one let go
  spaceStage() { const SP = this.SP; if (SP) { SP.ah = null; SP.snap = true; } },
  // every frame: where the car and the listener are and what stands round them, as the space model's settings
  spaceFrame(car, S, v, Q) {
    const SP = this.SP; if (!SP) return; const T = G.T;
    if (v === 'show' || !T || !car || !T.pts || !(G.state === 'run' || G.state === 'countdown' || G.state === 'replay')) { this.spaceOn(false); return; }
    this.spaceOn(true);
    const F = SP.F || (SP.F = { t: new Float32Array(160), c: new Float32Array(15), L: [0, 0, 0, 0, 0, 0, 0], X: [0, 0, 0], K: [0, 0, 0, 0, 0, 0], S: [1, 20000, 1], C: [0, 4000, 0.004, 0.025] }), tp = F.t, cb = F.c; tp.fill(0); cb.fill(0);
    const P = T.pts, N = P.length, i0 = clamp(car.hint | 0, 0, N - 1), p0 = P[i0], cam = camera.position, far = !!this.dist;
    const B = r76Body(S), fm = !!B.fm, inside = v === 'cockpit' && !fm, sx = car.x, sy = car.y + 0.55, sz = car.z, lx0 = cam.x, ly0 = cam.y, lz0 = cam.z;
    const rD = Math.max(0.3, Math.hypot(lx0 - sx, ly0 - sy, lz0 - sz)), pE = this.N && this.N.pE;
    // (the reference the direct sound is levelled to: outside, the camera's running distance; far off, the replay's own;
    // inside, the cabin's: see SP81.rIn)
    const rRef = SP.rRefT || (far ? this.dist : inside ? SP81.rInER : pE && pE.rAvg ? pE.rAvg : rD), rLate = SP.rRefT || (far ? this.dist : inside ? SP81.rIn : rRef); // (rRefT: a test's own reference)
    const base = far ? clamp(rD / 343, 0.004, 0.45) : 0.004 + (pE && pE.rAvg && Q ? clamp((Q.e.r - pE.rAvg) / 343, -0.0035, 0.2) : 0);
    const id = T.type ? T.type.id : '', snow = T.surface === 'snow', rocky = ROCKY_SOUND.has(id) || p0.set === 'mountain', landM = SP81.MAT[snow ? 'snow' : rocky ? 'rock' : 'soil'];
    const cm = camera.matrixWorldInverse.elements, panAt = (x, y, z) => { const cx = cm[0] * x + cm[4] * y + cm[8] * z + cm[12], cz = cm[2] * x + cm[6] * y + cm[10] * z + cm[14]; return clamp(cx / Math.max(0.5, Math.hypot(cx, cz)), -1, 1); };
    const tap = (k, x, y, z, path, g, lp, cls, comb, px, py, pz) => { if (!(g > 1e-4) || !(path < 900)) return; const o = k * 8, pn = panAt(px == null ? x : px, py == null ? y : py, pz == null ? z : pz);
      tp[o] = 1; tp[o + 1] = base + Math.max(0, path - rD) / 343; tp[o + 2] = Math.min(1.5, g); tp[o + 3] = Math.sqrt((1 - pn) / 2); tp[o + 4] = Math.sqrt((1 + pn) / 2); tp[o + 5] = lp; tp[o + 6] = cls; tp[o + 7] = comb; };
    // ---- the faces either side: a barrier or wall, a house, a tunnel's wall, the land's bank or rock face ----
    const lp = (x, z, i) => { const q = P[i], dx = x - q.x, dz = z - q.z; return [dx * Math.cos(q.h) - dz * Math.sin(q.h), dx * Math.sin(q.h) + dz * Math.cos(q.h)]; }; // (lateral, along: in road point i's frame)
    const [sl0, su0] = lp(sx, sz, i0), [ll0, lu0] = lp(lx0, lz0, i0), Bs = barriers(T), tun = T.rwTun && T.rwTun.of[i0], inTun = !!(tun && sy < p0.y + tun.crown + 0.3 && Math.abs(sl0) < tun.Hi + 0.5);
    const sides = [[], []], lo = sp81Land(T, i0 - (i0 & 1)), LV = T._sp81L.v; // (the land looked at every other road point: 4 m apart)
    for (let k = 0; k < 2; k++) {
      const sd = k ? -1 : 1, aS = d => d - sd * sl0, aL = d => d - sd * ll0, ir = d => { const a = aS(d), b = aL(d), t = a / Math.max(0.01, a + b); return clamp(Math.round(i0 + (su0 + (lu0 - su0) * t) / STEP), 0, N - 1); };
      const add = (d, top, mat, w, kind, extra) => { if (!(d > 0.4) || aS(d) < 0.25 || aL(d) < 0.1 || !mat) return; sides[k].push({ d, top, m: SP81.MAT[mat], w, kind, extra: extra || 1 }); };
      if (inTun) add(tun.Hi, tun.crown, tun.arch ? 'vault' : 'conc', 60, 't');
      else {
        // (the barrier strip where the reflection would land)
        for (let pass = 0; pass < 2; pass++) { const j = ir(pass ? 4 : 1.5), kd = Bs.kind[j * 2 + k]; if (kd && SP81.BAR[kd] && Bs.kind[clamp(j + 1, 0, N - 1) * 2 + k] === kd) { const d = Bs.L0[j * 2 + k], top = Bs.top[j * 2 + k] - P[j].y; add(d, top, SP81.BAR[kd], SP81.BAR_H[kd] || top, 'b'); break; } }
        // (the houses, walls, piers and stacks by the road there)
        const j = ir(6), bx = T.boxAt && T.boxAt[j];
        if (bx) for (const b of bx) { const q = b.q; let dmin = 1e9, umin = 1e9, umax = -1e9, side = 0; for (let m = 0; m < 8; m += 2) { const [l, u] = lp(q[m], q[m + 1], j); side += Math.sign(l); if (sd * l > 0) dmin = Math.min(dmin, sd * l); umin = Math.min(umin, u); umax = Math.max(umax, u); }
          if (sd * side < 3 || dmin > 60) continue; const top = b.top > 1e3 ? 7 : b.top - P[j].y, uR = (su0 + lu0) / 2 - (j - i0) * STEP; if (uR < umin - 1 || uR > umax + 1) continue; add(dmin, top, SP81.BOX[b.kind] || 'masonry', Math.min(umax - umin, top), 'h'); }
        // (the land: its bank or rock face, if steep enough to send the sound back across rather than up)
        const dN = LV[lo + k * 6], hN = LV[lo + k * 6 + 1], gN = LV[lo + k * 6 + 2]; if (dN > 0) add(dN, hN, snow ? 'snow' : rocky ? 'rock' : 'soil', 30, 'l', smooth(0.35, 1.2, gN) * smooth(1.3, 4, hN));
      }
      sides[k].sort((a, b) => a.d - b.d);
    }
    // each side's nearest face, and one standing further back if it rises over the first (a cutting behind a low rail)
    const lat = [null, null];
    for (let k = 0; k < 2; k++) { const L = sides[k]; let n = 0;
      for (const f of L) { if (n >= 2) break; if (n === 1 && (f.d < lat[k].d + 2.5 || f.top < lat[k].top + 1)) continue;
        const sd = k ? -1 : 1, nx = Math.cos(p0.h) * sd, nz = -Math.sin(p0.h) * sd, aS = f.d - sd * sl0, aL = f.d - sd * ll0;
        const ix = sx + 2 * aS * nx, iz = sz + 2 * aS * nz, path = Math.hypot(lx0 - ix, ly0 - sy, lz0 - iz), t = aS / Math.max(0.01, aS + aL), yR = sy + (ly0 - sy) * t;
        const kh = smooth(-0.25, 0.5, p0.y + f.top - yR), as = 2 * path * t * (1 - t), [cls, ks] = sp81Size(Math.min(f.w, Math.max(0.1, f.top)), as), g = f.m[0] * kh * ks * f.extra * rRef / path;
        if (g < 0.004) continue; const slot = k * 2 + n; tap(slot, ix, sy, iz, path, g, sp81Lp(f.m[1], path), cls, n === 0 ? k : -1); f.g = g; f.path = path; if (n === 0) lat[k] = f; n++; }
    }
    // the faces opposite each other: the echo going back and forth (each pass a round trip later, weaker by both faces,
    // what they scatter out of the way and the air)
    if (lat[0] && lat[1] && lat[0].g > 0.03 && lat[1].g > 0.03) {
      const W = lat[0].d + lat[1].d, R2 = lat[0].m[0] * lat[1].m[0], sc = (lat[0].m[2] + lat[1].m[2]) / 2, kq = Math.min(lat[0].top, lat[1].top) / (Math.min(lat[0].top, lat[1].top) + 0.25 * W);
      const air = Math.pow(10, -(2 * W * 0.0037) / 20), fb = R2 * air * 0.72 * (1 - 0.6 * sc) * kq, flp = sp81Lp(Math.min(lat[0].m[1], lat[1].m[1]), 2 * W);
      if (fb > 0.05) { for (let k = 0; k < 2; k++) cb.set([1, 2 * W / 343, fb, flp, k ? 0.45 : -0.45], k * 5);
        const path = Math.hypot(2 * W, lu0 - su0, ly0 - sy), g = 0.5 * R2 * kq * rRef / path; tap(7, sx, sy, sz, path, g, flp, 0, 0); tap(16, sx, sy, sz, path, g, flp, 0, 1); }
    }
    // ---- overhead: a tunnel's roof, a bridge's deck ----
    let H = 0, Hm = null; if (inTun) { H = tun.crown; Hm = SP81.MAT[tun.arch ? 'vault' : 'conc']; }
    else { const D = sp81Decks(T); if (D) for (let j = Math.max(0, i0 - 8); j <= Math.min(N - 1, i0 + 8); j++) { const ext = D.get(j); if (ext && Math.abs((j - i0) * STEP - su0) < ext / 2 + 1) { H = 4.7; Hm = SP81.MAT.conc; break; } } }
    if (H > 0) { const hs = sy - p0.y, hl = ly0 - p0.y, a = H - hs, b = H - hl;
      if (a > 0.2 && b > 0.1) { const iy = p0.y + H + a, path = Math.hypot(lx0 - sx, ly0 - iy, lz0 - sz), g = Hm[0] * rRef / path, flp = sp81Lp(Hm[1], path); tap(4, sx, iy, sz, path, g, flp, 0, 2);
        const fb = Hm[0] * 0.9 * 0.72 * Math.pow(10, -(2 * H * 0.0037) / 20) * (inTun ? 1 : 0.6); cb.set([1, 2 * H / 343, fb, sp81Lp(Hm[1], 2 * H), 0], 10);
        const iy2 = p0.y + 2 * H + hs, path2 = Math.hypot(lx0 - sx, ly0 - iy2, lz0 - sz); tap(17, sx, iy2, sz, path2, Hm[0] * 0.9 * rRef / path2, flp, 0, 2); }
    }
    // ---- ahead and behind: the land rising where the road turns away (a hillside at the end of a straight) ----
    if (!SP.ah || (G.frameN || 0) - SP.ahF >= 6 || Math.abs(i0 - SP.ahI) > 4) {
      SP.ahF = G.frameN || 0; SP.ahI = i0; const fx = Math.sin(car.psi), fz = Math.cos(car.psi), A = SP.ah || (SP.ah = [null, null]);
      for (let k = 0; k < 2; k++) { const dir = k ? -1 : 1; A[k] = null;
        for (const d of SP81.AH) { const x = sx + fx * dir * d, z = sz + fz * dir * d, f = T.fieldAt ? T.fieldAt(x, z) : null; if (!f || !f.np || f.np.i < 0 || f.nd < f.np.w / 2 + 2) continue;
          const h = (T.rwTun ? rwLandY(T, x, z) : groundY(T, x, z)) - car.y; if (h > 2.5) { A[k] = [d, h, x, z]; break; } } }
    }
    for (let k = 0; k < 2; k++) { const a = SP.ah[k]; if (!a || inTun) continue; const dir = k ? -1 : 1, fx = Math.sin(car.psi), fz = Math.cos(car.psi), d = a[0];
      const ix = sx + fx * dir * 2 * d, iz = sz + fz * dir * 2 * d, path = Math.hypot(lx0 - ix, ly0 - sy, lz0 - iz), g = landM[0] * 0.75 * smooth(2.5, 12, a[1]) * rRef / path;
      tap(d > 62 ? 14 + k * 4 : 5 + k, ix, sy, iz, path, g * (d > 62 ? 0.7 : 1), sp81Lp(d > 62 ? Math.min(landM[1], 2500) : landM[1], path), 0, -1); }
    // ---- the valley's sides further off ----
    if (!inTun) for (let k = 0; k < 2; k++) { const dF = LV[lo + k * 6 + 3], hF = LV[lo + k * 6 + 4], gF = LV[lo + k * 6 + 5]; if (!(dF > 0)) continue;
      const sd = k ? -1 : 1, nx = Math.cos(p0.h) * sd, nz = -Math.sin(p0.h) * sd, aS = dF - sd * sl0, ix = sx + 2 * aS * nx, iz = sz + 2 * aS * nz, path = Math.hypot(lx0 - ix, ly0 - sy, lz0 - iz);
      const g = landM[0] * 0.6 * smooth(6, 30, hF) * smooth(0.2, 0.7, gF) * rRef / path; tap(12 + k, ix, sy, iz, path, g, sp81Lp(Math.min(landM[1], 2500), path), 0, -1); }
    // ---- a tunnel's mouth ahead or behind, seen from outside: the face it is cut in ----
    if (T.rwTun && !inTun) { let best = null; for (const tb of T.rwTun.list) for (const j of [tb.a, tb.b]) { const dj = (j - i0) * STEP; if (Math.abs(dj) > 90 || Math.abs(dj) < 3) continue; if (!best || Math.abs(dj) < Math.abs(best[0])) best = [dj, tb]; }
      if (best) { const d = Math.abs(best[0]), fx = Math.sin(P[i0].h) * Math.sign(best[0]), fz = Math.cos(P[i0].h) * Math.sign(best[0]), ix = sx + fx * 2 * d, iz = sz + fz * 2 * d, path = Math.hypot(lx0 - ix, ly0 - sy, lz0 - iz);
        tap(15, ix, sy, iz, path, 0.5 * rRef / path, sp81Lp(8000, path), 0, -1); } }
    // ---- the trunks of the trees beside the road: each scatters a little back (a cylinder's convex face) ----
    let nTree = 0; { const C = T.colAt, best = []; if (C) for (let j = Math.max(0, i0 - 7); j <= Math.min(N - 1, i0 + 7); j++) for (const o of C[j] || []) { if (o.kind !== 'tree') continue;
        const rs = Math.hypot(o.x - sx, o.z - sz), rl = Math.hypot(o.x - lx0, o.z - lz0); if (rs < 1.2 || rs > 30) continue; nTree++; if (rs > 16) continue; const a = clamp(o.r / 1.1 * 0.6, 0.08, 0.35), rm = 2 * rs * rl / (rs + rl);
        const g = 0.85 * Math.sqrt(a / (2 * rm)) * rRef / (rs + rl); if (best.length < 4 || g > best[3].g) { best.push({ g, o, rs, rl, a }); best.sort((x, y) => y.g - x.g); if (best.length > 4) best.pop(); } }
      best.forEach((b, n) => tap(8 + n, b.o.x, sy + 1, b.o.z, b.rs + b.rl, b.g, sp81Lp(6000, b.rs + b.rl), b.a < 0.15 ? 2 : 1, -1, b.o.x, sy + 1, b.o.z)); }
    // ---- the reverberation the place builds up ----
    // (each kind of place its own decay times and level 10 m from the car, from the measured places; added by energy)
    const set = p0.set || (T.real ? 'real' : 'open'), wd = T.bio && T.bio.woods != null ? T.bio.woods : 0.5, dens = clamp(nTree / 22, 0, 1);
    const wf = set === 'forest' ? Math.max(dens, 0.5 + 0.5 * wd) : set === 'village' ? 0.15 * dens : set === 'real' ? 0.7 * dens : 0.45 * dens + 0.15 * wd;
    const parts = [];
    parts.push([0.25, -40, 0.6, 1.1]); // (open land: barely anything)
    if (wf > 0.02) parts.push([0.35 + 0.95 * wf, -34 + 17 * wf, 0.6, 1.12]); // (a forest: Koli's 1.0-1.3 s and -14 to -21 dB at 10 m, dense; much less, sparse)
    let eSide = 0; for (let k = 0; k < 2; k++) { const f = lat[k]; if (f) eSide += Math.min(1, f.m[0] * smooth(0, 3, f.top) * smooth(40, 6, f.d) * (f.extra || 1)); }
    const street = lat[0] && lat[1] && lat[0].kind === 'h' && lat[1].kind === 'h';
    if (street) { const W = lat[0].d + lat[1].d, Hh = Math.min(lat[0].top, lat[1].top); parts.push([clamp(0.161 * W * Hh / (W * 1.05 + 2 * Hh * 0.08) * 0.55, 0.3, 1.4), -21 + 8 * Math.min(1, Hh / 8), 0.55, 1.1]); } // (houses both sides: a street; the canyon's own decay, its level from the streets measured)
    else if (eSide > 0.1) parts.push([0.3 + 0.35 * eSide + (rocky ? 0.25 : 0), -34 + 8 * eSide + (rocky ? 3 : 0), rocky ? 0.75 : 0.55, 1.05]); // (banks, cuttings, rock faces: a gorge's 0.5-1 s)
    if (H > 0 && !inTun) parts.push([0.9, -15, 0.55, 1.15]); // (under a bridge)
    if (inTun || (T.rwTun && tun)) { const tk = rwTunDepth(T, i0), rt = tun.arch ? 1.8 : 2.0; parts.push([rt * (0.35 + 0.65 * tk), (tun.arch ? 7 : 9) - 24 * (1 - tk), 0.36, 1.12]); } // (a tunnel: 2-3 s, louder than the car itself 10 m off; much less near its mouths)
    // (and the early cloud each kind of place scatters back in its first 50 ms - the forest's many trunks and branches,
    // a gorge's broken faces, a wall's roughness: Koli's -8.5 to -11 dB 10 m off, -11 to -15 under snow)
    const cl = [[-22, 4000, 0.015]];
    if (wf > 0.02) cl.push([-22 + 12.5 * wf, 7000, 0.025]);
    if (street) cl.push([-12, 7000, 0.02]); else if (eSide > 0.1) cl.push([-20 + 6 * eSide + (rocky ? 2 : 0), rocky ? 7000 : 4500, 0.022]);
    if (H > 0 && !inTun) cl.push([-12, 7000, 0.02]);
    if (inTun) cl.push([-4 - 8 * (1 - rwTunDepth(T, i0)), 8000, 0.03]);
    let Ec = 0, clp = 0, ctau = 0; for (const [ld, f, t] of cl) { const e = Math.pow(10, ld / 10); Ec += e; clp += e * f; ctau += e * t; } clp /= Ec; ctau /= Ec;
    let CL10 = 10 * Math.log10(Ec); if (snow) CL10 -= 3.5; F.C[0] = Math.pow(10, (CL10 + 10 * Math.log10(Math.max(0.5, rLate) / 10)) / 20); F.C[1] = clp; F.C[2] = base; F.C[3] = ctau;
    let Et = 0, rtm = 0, rh = 0, rl = 0; for (const [rt, ld, h, l] of parts) { const e = Math.pow(10, ld / 10); Et += e; rtm += e * rt; rh += e * rt * h; rl += e * rt * l; }
    rtm /= Et; rh /= Et; rl /= Et; let LD10 = 10 * Math.log10(Et); if (snow) LD10 -= 2; // (under snow: Koli's late field 1-2 dB lower at 1 kHz)
    const ldR = LD10 + 20 * Math.log10(Math.max(0.5, rLate) / 10), lg = Math.pow(10, (ldR - sp81K(rtm)) / 20);
    const pre = inTun ? 0.6 * 2 * tun.Hi / 343 : street ? (lat[0].d + lat[1].d) / 343 : wf > 0.3 ? 0.012 : 0.02;
    F.L[0] = Math.min(4, lg); F.L[1] = clamp(pre, 0.008, 0.06); F.L[2] = rl; F.L[3] = rtm; F.L[4] = rh; F.L[5] = inTun ? 7000 : 8500; F.L[6] = 0.25;
    // (the slow tail: a forested valley's energy creeping back from far off; a long tube's)
    const hilly = (LV[lo + 3] > 0 || LV[lo + 9] > 0) ? 1 : T.land && T.land.hilly ? 0.6 : 0.2;
    F.X[0] = inTun ? lg * 0.15 : lg * 0.22 * clamp(wf * 1.2, 0, 1) * hilly; F.X[1] = inTun ? 1.4 * rtm : 3.2; F.X[2] = inTun ? 3500 : 2200;
    // ---- the cabin, and the shell between it and the outside ----
    const open = this.openK || 0, trim = B.road || B.trim, krt = (trim ? 0.055 : B.cage >= 2 ? 0.12 : 0.1) * (1 - 0.45 * open), sh = S._shell, len = sh && sh.boxes && sh.boxes[1] ? Math.abs(sh.boxes[1][5] - sh.boxes[1][2]) : 2;
    F.K[0] = inside ? 0.5 * (1 - 0.4 * open) : 0; F.K[1] = krt; F.K[2] = krt * 1.6; F.K[3] = krt * 0.75; F.K[4] = clamp(len / 2, 0.6, 1.5); F.K[5] = 9000;
    F.S[0] = 0.75 + 0.25 * open; F.S[1] = 1300 * (1 + 2 * open); F.S[2] = 0.5 * open;
    const msg = { on: 1, ins: inside ? 1 : 0, t: tp, c: cb, L: F.L, X: F.X, F: lg * 0.6, K: F.K, S: F.S, C: F.C }; if (SP.snap) { msg.snap = 1; SP.snap = false; }
    SP.post({ t: 'p', p: msg }); SP.last = { lg, rtm, LD10, CL10, wf, set, eSide, inTun, H, street: !!street };
  }
});
