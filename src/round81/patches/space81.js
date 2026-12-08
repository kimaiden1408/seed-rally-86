// ==== ROUND 81: THE SPACE ROUND THE CAR (its sound engine, on the audio thread) ====
// Every sound the car makes is heard in the place it is made: the space model takes what the car sends out into the air
// (the engine's stems and the chassis model's outside sound, its knocks, bangs and crashes among them), what is heard
// inside the cabin, and the sounds of the stage's surroundings, and gives back, from where the listener is:
// - each reflection of the car's sound off what stands round it (a wall or barrier, a house, a bank or rock face, a tree's
//   trunk, a tunnel's walls and roof, a bridge's deck, a hillside across the valley): from the image of the car in that
//   surface, as late as the longer way round takes, as loud as the surface sends back and that way lets it be, duller for
//   what the surface and the air soak up, a small surface sending back only the top (a trunk, a rail); each read from the
//   sound's history at a delay that moves as smoothly as the paths do, so a reflection rises in pitch as its surface comes
//   closer and falls as it draws away (the image moves at twice the car's speed toward a wall ahead);
// - between two faces that stand opposite each other (a tunnel's walls, its roof and road, a street's two rows of houses,
//   a cutting's two sides) the echo going back and forth, each pass a round trip later and weaker (the flutter);
// - the reverberation the place builds up: a feedback delay network of 16 lines (8 on a weaker device) whose decay is set
//   per band (its low, middle and top each to their own time) and whose level and onset are set by the place (see the
//   game's spaceFrame, fitted to impulse responses measured in such places); and a second, slower slope fed with it for the
//   long tail a forested valley or a long tube has (the energy creeping back from far off long after the first);
// - inside a closed car, everything from outside through the shell (its top taken out, more of it through broken
//   windows), and the cabin's own short reverberation of the sounds heard in it (its size and what it is lined with: a
//   road car's trim soaks it up quickly, a stripped shell with its cage rings longer).
function SpaceDSPDef() {
  const TAU = 2 * Math.PI, NT = 20, NC = 3;
  const lpk = (fc, sr) => 1 - Math.exp(-TAU * Math.min(Math.max(fc, 5), sr * 0.45) / sr);
  const LATE = [29.3, 31.7, 37.1, 41.9, 43.3, 47.9, 53.3, 59.1, 61.7, 67.3, 71.9, 79.3, 83.1, 89.9, 97.1, 101.3];
  const TAIL = [151.3, 211.7, 263.9, 331.1], CAB = [2.9, 3.7, 4.6, 5.9, 7.3, 9.1];
  // (the early cloud: the many small scatterers close round the car - trunks, branches, stones, a wall's roughness - as
  // sixteen arrivals over its first 50 ms, each drifting slowly so they never settle into a fixed colour)
  const CLD = [3.1, 4.3, 5.7, 7.2, 9.1, 11.3, 13.6, 16.3, 19.2, 22.6, 26.1, 30.0, 34.3, 39.1, 44.2, 49.6];
  // (sign patterns: how the input spreads over the lines and how the two ears take them back: orthogonal, so the two
  // ears hear the same reverberation decorrelated)
  const SB = [1, -1, 1, 1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, -1, 1], SL = [1, 1, -1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, -1, 1, -1], SR = [1, -1, -1, -1, 1, 1, 1, -1, 1, 1, -1, 1, -1, 1, 1, 1];
  // a fast Walsh-Hadamard transform in place (n a power of two), scaled to keep the energy
  const wht = (v, n) => { for (let h = 1; h < n; h <<= 1) for (let i = 0; i < n; i += h << 1) for (let j = i; j < i + h; j++) { const a = v[j], b = v[j + h]; v[j] = a + b; v[j + h] = a - b; } const s = 1 / Math.sqrt(n); for (let i = 0; i < n; i++) v[i] *= s; };
  class SpaceDSP {
    constructor(sr, lite) {
      this.sr = sr; const M = 1 << 17; this.M = M - 1; this.H = new Float32Array(M); this.w = 0; this.upd = Math.round(sr / 60); this.since = 0;
      this.tp = []; for (let k = 0; k < NT; k++) this.tp.push({ d: 0.01 * sr, dT: 0.01 * sr, dp: null, ht: 0, sl: 0, g: 0, gT: 0, l: 0.7, lT: 0.7, r: 0.7, rT: 0.7, a: 1, z: 0, c: 0, cb: -1, st: 0, nd: 0, ng: 0, nl: 0, nr: 0 });
      this.BL = [0, 1, 2].map(() => new Float32Array(128)); this.BR = [0, 1, 2].map(() => new Float32Array(128)); this.hz = new Float64Array(6); this.hk = [0, lpk(180, sr), lpk(600, sr)];
      this.cb = []; for (let k = 0; k < NC; k++) this.cb.push({ b: new Float32Array(1 << 15), w: 0, L: 0.05 * sr, LT: 0.05 * sr, k: 0, kT: 0, a: 0.5, z: 0, l: 0.7, r: 0.7, x: new Float32Array(128), e: 0 });
      const NL = lite ? 8 : 16; this.NL = NL; this.ln = [];
      for (let i = 0; i < NL; i++) { const ms = LATE[lite ? i * 2 + 1 : i], n = Math.round(ms * sr / 1000); this.ln.push({ b: new Float32Array(n + 1), n, w: 0, z1: 0, z2: 0, gl: 0, gm: 0, k: 1 }); }
      this.tl = TAIL.map(ms => { const n = Math.round(ms * sr / 1000); return { b: new Float32Array(n + 1), n, w: 0, z: 0, g: 0 }; });
      this.cl = CAB.map(ms => { const n = Math.round(ms * sr / 1000); return { b: new Float32Array(Math.round(n * 1.6) + 2), n, m: n, w: 0, z: 0, z2: 0, gl: 0, gm: 0, k: 1 }; });
      // (the late field's input diffusers: two allpasses)
      this.ap = [4.7, 11.3].map(ms => { const n = Math.round(ms * sr / 1000); return { b: new Float32Array(n), n, w: 0 }; });
      this.lite = !!lite; this.cd = (lite ? CLD.filter((v, k) => k % 2 === 0) : CLD).map((ms, k) => ({ d0: ms * sr / 1000, ph: k * 0.73, w: TAU * (0.11 + 0.023 * k) * 128 / sr, dep: (0.15 + 0.035 * k) * sr / 1000, g: 1, l: Math.sqrt((1 - (k % 2 ? 1 : -1) * (0.25 + 0.04 * k)) / 2), r: Math.sqrt((1 + (k % 2 ? 1 : -1) * (0.25 + 0.04 * k)) / 2), d: ms * sr / 1000 }));
      this.CLL = new Float32Array(128); this.CLR = new Float32Array(128); this.clz = [0, 0]; this.ctau = -1;
      this.v = new Float64Array(16); this.y = new Float64Array(16); this.vt = new Float64Array(4); this.yt = new Float64Array(4); this.yc = new Float64Array(6);
      this.ER = new Float32Array(128); this.ELr = new Float32Array(128); this.ERr = new Float32Array(128); this.XL = new Float32Array(128); this.XR = new Float32Array(128);
      // the place's settings (targets) and where they have got to
      this.P = { on: 0, ins: 0, sg: 1, slp: 20000, sop: 1, cg: 0, clp: 4000, cb: 0.004 * sr, ctau: 0.025, lg: 0, pre: 0.02 * sr, rt: [0.3, 0.3, 0.2], llp: 9000, sc: 0.3, xg: 0, xrt: 2, xlp: 3000, fg: 0, kg: 0, krt: 0.1, krl: 0.25, krh: 0.07, ksz: 1, klp: 9000 };
      this.Q = Object.assign({}, this.P, { rt: [0.3, 0.3, 0.2] }); this.rtK = ''; this.e = { late: 0, tail: 0, cab: 0 };
      this.st = new Float64Array(9); this.stOn = false; this.lz = 0; this.lzR = 0; this.sz = [0, 0, 0, 0]; this.ins = 0; this.kz = [0, 0]; this.pz = 0; this.xz = 0; this.fz = 0;
      this.setLate(); this.setTail(); this.setCab();
    }
    // the place as the game last worked it out (see spaceFrame): reflections t (per slot: on, delay s, gain, left, right,
    // lowpass Hz, size class, comb it feeds), combs c (per comb: on, delay s, feedback, lowpass Hz, pan), the late field L,
    // its slow tail X, the surroundings' send F, the cabin K, the shell S and whether the listener is inside
    set(p) {
      const sr = this.sr, P = this.P; this.upd += (Math.max(128, Math.min(4096, this.since || this.upd)) - this.upd) * 0.3; this.since = 0;
      P.on = p.on ? 1 : 0; P.ins = p.ins ? 1 : 0;
      if (p.S) { P.sg = p.S[0]; P.slp = p.S[1]; P.sop = p.S[2]; }
      if (p.t) for (let k = 0; k < NT; k++) {
        const o = k * 8, q = this.tp[k], on = p.t[o] > 0 && P.on, d = Math.max(2, p.t[o + 1] * sr), g = on ? p.t[o + 2] : 0;
        q.c = p.t[o + 6] | 0; q.cb = on ? (p.t[o + 7] | 0) : -1; const a = lpk(p.t[o + 5], sr);
        if (!on) { q.gT = 0; if (q.st === 1) q.ng = 0; continue; }
        if (q.g < 1e-6 && q.st === 0) { q.d = q.dT = d; q.dp = d; q.sl = 0; q.gT = g; q.l = q.lT = p.t[o + 3]; q.r = q.rT = p.t[o + 4]; q.a = a; continue; }
        if (Math.abs(d - (q.st === 1 ? q.nd : q.d)) > 0.012 * sr) { q.st = 1; q.nd = d; q.ng = g; q.nl = p.t[o + 3]; q.nr = p.t[o + 4]; q.gT = 0; q.na = a; continue; } // (another surface: faded across, not glided)
        if (q.st === 1) { q.nd = d; q.ng = g; q.nl = p.t[o + 3]; q.nr = p.t[o + 4]; q.na = a; continue; }
        // (glided toward where the path will be by the next settings, its rate kept between them: a steady approach is one
        // steady pitch, not a stair of glides and holds)
        const vel = q.dp != null ? (d - q.dp) / this.upd : 0; q.dp = d; q.dT = d + vel * this.upd; q.sl = Math.max(-0.5, Math.min(0.5, (q.dT - q.d) / this.upd)); q.ht = 2 * this.upd; q.gT = g; q.lT = p.t[o + 3]; q.rT = p.t[o + 4]; q.a = a;
      }
      if (p.c) for (let k = 0; k < NC; k++) { const o = k * 5, C = this.cb[k], on = p.c[o] > 0 && P.on; C.kT = on ? Math.min(0.93, p.c[o + 2]) : 0; if (on) { const L = Math.min(32000, Math.max(16, p.c[o + 1] * sr)); if (C.k < 1e-4 && C.e < 1e-9) C.L = L; C.LT = L; C.a = lpk(p.c[o + 3], sr); const pn = p.c[o + 4]; C.l = Math.sqrt((1 - pn) / 2); C.r = Math.sqrt((1 + pn) / 2); } }
      if (p.L) { P.lg = P.on ? p.L[0] : 0; P.pre = Math.max(8, p.L[1] * sr); P.rt = [p.L[2], p.L[3], p.L[4]]; P.llp = p.L[5]; P.sc = p.L[6]; }
      if (p.X) { P.xg = P.on && !this.lite ? p.X[0] : 0; P.xrt = p.X[1]; P.xlp = p.X[2]; }
      if (p.F != null) P.fg = P.on ? p.F : 0;
      if (p.C) { P.cg = P.on ? p.C[0] : 0; P.clp = p.C[1]; P.cb = Math.max(0, p.C[2] * sr); P.ctau = Math.max(0.005, p.C[3]); }
      if (p.K) { P.kg = P.on ? p.K[0] : 0; P.krt = p.K[1]; P.krl = p.K[2]; P.krh = p.K[3]; P.ksz = p.K[4]; P.klp = p.K[5]; }
      if (p.snap) this.snap();
    }
    // the settings taken at once (a stage's start, a cut to another camera): no easing from where they were
    snap() { const P = this.P, Q = this.Q; for (const k in P) if (k !== 'rt') Q[k] = P[k]; Q.rt = P.rt.slice(); this.ins = P.ins ? 1 : 0; this.setLate(); this.setTail(); this.setCab(); }
    // the late lines' gains for the decay times reached so far: each line's own one-pole lowpass in its loop takes the
    // top down at the rate the top's decay time asks (its pole worked out for 4 kHz from the line's length, as Jot's
    // absorbent delay networks do), its gain sets the middle's decay (at 1 kHz) and a low shelf lets the bottom ring on
    setLate() { const sr = this.sr, rt = this.Q.rt, c4 = Math.cos(TAU * 3000 / sr), c1 = Math.cos(TAU * 1000 / sr);
      for (const L of this.ln) { const t = L.n / sr, G1 = Math.pow(10, -3 * t / Math.max(0.05, rt[1])), G4 = Math.pow(10, -3 * t / Math.max(0.03, Math.min(rt[2], rt[1]))), A = Math.min(0.99995, G4 / G1);
        let p = 0; if (A < 0.99995) { const a2 = A * A, B = 1 - a2 * c4, D = 1 - a2; p = Math.max(0, (B - Math.sqrt(Math.max(0, B * B - D * D))) / D); }
        L.k = 1 - p; const m1 = (1 - p) / Math.sqrt(1 - 2 * p * c1 + p * p); L.gm = G1 / m1; L.gl = Math.pow(10, -3 * t / Math.max(0.05, rt[0])); } }
    setTail() { const sr = this.sr; for (const L of this.tl) L.g = Math.pow(10, -3 * (L.n / sr) / Math.max(0.1, this.Q.xrt)); this.xa = lpk(this.Q.xlp, sr); }
    setCab() { const sr = this.sr, Q = this.Q, c4 = Math.cos(TAU * 4000 / sr), c1 = Math.cos(TAU * 1000 / sr);
      for (const L of this.cl) { const n = Math.round(L.n * Q.ksz), t = n / sr; L.m = Math.min(L.b.length - 1, Math.max(8, n));
        const G1 = Math.pow(10, -3 * t / Math.max(0.015, Q.krt)), G4 = Math.pow(10, -3 * t / Math.max(0.01, Math.min(Q.krh, Q.krt))), A = Math.min(0.99995, G4 / G1);
        let p = 0; if (A < 0.99995) { const a2 = A * A, B = 1 - a2 * c4, D = 1 - a2; p = Math.max(0, (B - Math.sqrt(Math.max(0, B * B - D * D))) / D); }
        L.k = 1 - p; L.gm = G1 / ((1 - p) / Math.sqrt(1 - 2 * p * c1 + p * p)); L.gl = Math.pow(10, -3 * t / Math.max(0.02, Q.krl)); } }
    // one block: x the car's sound sent out into the air, xi what is heard inside the cabin, xf the surroundings
    // (each may be null); out to oL, oR (added to, not overwritten, when add is set)
    process(x, xi, xf, oL, oR, n, add) {
      for (let s0 = 0; s0 < n; s0 += 128) { const m = Math.min(128, n - s0); this.block(x, xi, xf, oL, oR, s0, m, add); }
    }
    block(x, xi, xf, oL, oR, s0, m, add) {
      const sr = this.sr, P = this.P, Q = this.Q, H = this.H, M = this.M; this.since += m;
      // (settings eased toward their targets: decay times over about a third of a second, levels over 50 ms)
      const kq = 1 - Math.exp(-m / (0.33 * sr)), kl = 1 - Math.exp(-m / (0.05 * sr));
      let rtc = false; for (let b = 0; b < 3; b++) { const v = Q.rt[b] + (P.rt[b] - Q.rt[b]) * kq; if (Math.abs(v - Q.rt[b]) > 1e-4 * Q.rt[b]) rtc = true; Q.rt[b] = v; } if (rtc) this.setLate();
      const xr0 = Q.xrt, xl0 = Q.xlp; Q.xrt += (P.xrt - Q.xrt) * kq; Q.xlp += (P.xlp - Q.xlp) * kq; if (Math.abs(Q.xrt - xr0) > 1e-4 || Math.abs(Q.xlp - xl0) > 1) this.setTail();
      const kc0 = Q.krt + Q.krl + Q.krh + Q.ksz; Q.krt += (P.krt - Q.krt) * kq; Q.krl += (P.krl - Q.krl) * kq; Q.krh += (P.krh - Q.krh) * kq; Q.ksz += (P.ksz - Q.ksz) * kq; if (Math.abs(Q.krt + Q.krl + Q.krh + Q.ksz - kc0) > 1e-5) this.setCab();
      const lg0 = Q.lg, xg0 = Q.xg, fg0 = Q.fg, kg0 = Q.kg; Q.lg += (P.lg - Q.lg) * kl; Q.xg += (P.xg - Q.xg) * kl; Q.fg += (P.fg - Q.fg) * kl; Q.kg += (P.kg - Q.kg) * kl; Q.sg += (P.sg - Q.sg) * kl; Q.sop += (P.sop - Q.sop) * kl; Q.sc += (P.sc - Q.sc) * kl; const cg0 = Q.cg; Q.cg += (P.cg - Q.cg) * kl; Q.clp += (P.clp - Q.clp) * kl; Q.cb += (P.cb - Q.cb) * kl; Q.ctau += (P.ctau - Q.ctau) * kq;
      Q.pre += (P.pre - Q.pre) * kl; Q.llp += (P.llp - Q.llp) * kl; Q.slp += (P.slp - Q.slp) * kl; Q.klp += (P.klp - Q.klp) * kl; this.ins += ((P.ins ? 1 : 0) - this.ins) * kl;
      // the sound's history
      const st = this.st, so = this.stOn; if (so) st[0] += m; let w = this.w; if (x) { for (let j = 0; j < m; j++) { H[w] = x[s0 + j]; w = (w + 1) & M; } if (so) for (let j = 0; j < m; j++) st[1] += x[s0 + j] * x[s0 + j]; } else for (let j = 0; j < m; j++) { H[w] = 0; w = (w + 1) & M; }
      if (so) { if (xi) for (let j = 0; j < m; j++) st[2] += xi[s0 + j] * xi[s0 + j]; if (xf) for (let j = 0; j < m; j++) st[3] += xf[s0 + j] * xf[s0 + j]; }
      const w0 = this.w; this.w = w;
      // ---- the reflections ----
      const BL = this.BL, BR = this.BR; for (let c = 0; c < 3; c++) { BL[c].fill(0, 0, m); BR[c].fill(0, 0, m); } for (const C of this.cb) C.x.fill(0, 0, m);
      const kg = 1 - Math.exp(-m / (0.02 * sr));
      for (const q of this.tp) {
        if (q.st === 1 && q.g < 2e-4) { q.st = 0; q.g = 0; q.d = q.dT = q.dp = q.nd; q.sl = 0; q.gT = q.ng; q.l = q.lT = q.nl; q.r = q.rT = q.nr; q.a = q.na; }
        const g1 = q.g + (q.gT - q.g) * (q.st === 1 ? 1 : kg); if (g1 < 1e-6 && q.g < 1e-6) { q.g = g1; continue; }
        const dg = (g1 - q.g) / m, l1 = q.l + (q.lT - q.l) * kg, r1 = q.r + (q.rT - q.r) * kg, dl = (l1 - q.l) / m, dr = (r1 - q.r) / m;
        if (q.ht > 0) { q.ht -= m; if (q.ht <= 0) q.sl = 0; } // (no settings for two frames: the path held where it got to)
        let d = q.d, sl = q.sl, g = q.g, l = q.l, r = q.r, z = q.z; const a = q.a, bl = BL[q.c], br = BR[q.c], cx = q.cb >= 0 ? this.cb[q.cb].x : null;
        for (let j = 0; j < m; j++) {
          d += sl; if (d < 2) d = 2;
          const p = w0 + j - d, ip = Math.floor(p), f = p - ip, i0 = ip & M, s0v = H[i0]; z += a * (s0v + f * (H[(i0 + 1) & M] - s0v) - z);
          const y = z * g; g += dg; bl[j] += y * l; br[j] += y * r; l += dl; r += dr; if (cx) cx[j] += y;
        }
        q.d = d; q.sl = sl; q.g = g1; q.l = l1; q.r = r1; q.z = Math.abs(z) < 1e-20 ? 0 : z;
      }
      // (a small surface sends back only the top: its class's highpass)
      const EL = this.ELr, ERr = this.ERr, ER = this.ER, hz = this.hz;
      for (let j = 0; j < m; j++) { EL[j] = BL[0][j]; ERr[j] = BR[0][j]; }
      for (let c = 1; c < 3; c++) { const k = this.hk[c]; let a = hz[c * 2], b = hz[c * 2 + 1]; const L = BL[c], R = BR[c]; for (let j = 0; j < m; j++) { a += k * (L[j] - a); b += k * (R[j] - b); EL[j] += L[j] - a; ERr[j] += R[j] - b; } hz[c * 2] = a; hz[c * 2 + 1] = b; }
      // ---- the flutter between opposite faces ----
      for (const C of this.cb) {
        const k1 = C.k + (C.kT - C.k) * kg; if (k1 < 1e-4 && C.k < 1e-4 && C.e < 1e-9) { C.k = k1; continue; }
        const N = C.b.length - 1, dk = (k1 - C.k) / m, dL = (C.LT - C.L) / Math.max(m, this.upd); let k = C.k, L = C.L, z = C.z, wc = C.w, e = 0; const a = C.a, b = C.b, xin = C.x, cl = C.l, cr = C.r;
        for (let j = 0; j < m; j++) {
          if (dL !== 0) { L += dL; if ((dL > 0 && L > C.LT) || (dL < 0 && L < C.LT)) L = C.LT; }
          const p = wc - L, ip = Math.floor(p), f = p - ip, i0 = ip & N, v0 = b[i0], u = v0 + f * (b[(i0 + 1) & N] - v0);
          z += a * (u - z); const y = z * k; k += dk; b[wc] = xin[j] + y; wc = (wc + 1) & N; EL[j] += y * cl; ERr[j] += y * cr; e += y * y;
        }
        C.k = k1; C.L = L; C.z = Math.abs(z) < 1e-20 ? 0 : z; C.w = wc; C.e = C.e * 0.9 + e / m;
      }
      // ---- the early cloud ----
      if (Q.cg > 1e-5 || cg0 > 1e-5) {
        const cd = this.cd, CL = this.CLL, CR = this.CLR; CL.fill(0, 0, m); CR.fill(0, 0, m);
        if (Math.abs(Q.ctau - this.ctau) > 1e-4) { this.ctau = Q.ctau; let e = 0; for (const c of cd) { c.g = Math.exp(-(c.d0 / sr) / this.ctau); e += c.g * c.g; } const k = 1 / Math.sqrt(e); for (const c of cd) c.g *= k; } // (its energy one: the level is the game's)
        const dcg = (Q.cg - cg0) / m, cb = Q.cb;
        for (const c of cd) { c.ph += c.w; if (c.ph > TAU) c.ph -= TAU; const d1 = cb + c.d0 + c.dep * Math.sin(c.ph), dd = (d1 - c.d) / m; let d = c.d, cgv = cg0; const gl = c.g * c.l, gr = c.g * c.r;
          for (let j = 0; j < m; j++) { d += dd; const p = w0 + j - d, ip = Math.floor(p), f = p - ip, i0 = ip & M, a = H[i0], y = (a + f * (H[(i0 + 1) & M] - a)) * cgv; cgv += dcg; CL[j] += y * gl; CR[j] += y * gr; }
          c.d = d1; }
        const kc = lpk(Q.clp, sr); let a = this.clz[0], b = this.clz[1]; for (let j = 0; j < m; j++) { a += kc * (CL[j] - a); b += kc * (CR[j] - b); EL[j] += a; ERr[j] += b; } this.clz[0] = a; this.clz[1] = b;
      }
      for (let j = 0; j < m; j++) ER[j] = (EL[j] + ERr[j]) * 0.5; if (so) for (let j = 0; j < m; j++) st[4] += ER[j] * ER[j];
      // ---- the late field ----
      const XL = this.XL, XR = this.XR; XL.fill(0, 0, m); XR.fill(0, 0, m);
      const lgo = Q.lg > 1e-5 || lg0 > 1e-5 || this.e.late > 1e-10 || Q.fg > 1e-5;
      if (lgo) {
        const NL = this.NL, ln = this.ln, v = this.v, y = this.y, ap = this.ap, sc = Q.sc, k1 = lpk(300, sr), dlg = (Q.lg - lg0) / m, dfg = (Q.fg - fg0) / m, ko = lpk(Q.llp, sr), norm = 1 / Math.sqrt(NL);
        let lgv = lg0, fgv = fg0, e = 0, lz = this.lz, lzR = this.lzR; const pre = Q.pre;
        for (let j = 0; j < m; j++) {
          const p = w0 + j - pre, ip = Math.floor(p), i0 = ip & M; let u = H[i0] * lgv + ER[j] * sc + (xf ? xf[s0 + j] * fgv : 0); lgv += dlg; fgv += dfg;
          for (const A of ap) { const bv = A.b[A.w], t = u + 0.62 * bv; A.b[A.w] = t; u = bv - 0.62 * t; A.w = A.w + 1 >= A.n ? 0 : A.w + 1; }
          let oL = 0, oR = 0;
          for (let i = 0; i < NL; i++) { const L = ln[i], r = L.w - L.n, s = L.b[r < 0 ? r + L.b.length : r]; L.z2 += L.k * (s - L.z2); L.z1 += k1 * (L.z2 - L.z1);
            const o = L.gm * L.z2 + (L.gl - L.gm) * L.z1; y[i] = o; oL += SL[i] * o; oR += SR[i] * o; }
          for (let i = 0; i < NL; i++) v[i] = y[i]; wht(v, NL);
          const ui = u * norm; for (let i = 0; i < NL; i++) { const L = ln[i]; L.b[L.w] = v[i] + SB[i] * ui; L.w = L.w + 1 >= L.b.length ? 0 : L.w + 1; }
          oL *= norm; oR *= norm; lz += ko * (oL - lz); lzR += ko * (oR - lzR); XL[j] += lz; XR[j] += lzR; e += lz * lz; st[5] += lz * lz;
        }
        this.lz = lz; this.lzR = lzR; this.e.late = this.e.late * 0.95 + e / m; if (this.e.late < 1e-14) { this.e.late = 0; for (const L of ln) { L.z1 = L.z2 = 0; } }
      }
      // ---- the slow tail ----
      if (Q.xg > 1e-5 || xg0 > 1e-5 || this.e.tail > 1e-10) {
        const tl = this.tl, vt = this.vt, a = this.xa, dxg = (Q.xg - xg0) / m, pre = Q.pre * 2.5; let xg = xg0, e = 0;
        for (let j = 0; j < m; j++) { const p = w0 + j - pre, i0 = Math.floor(p) & M, u = H[i0] * xg * 0.5; xg += dxg; let oL = 0, oR = 0;
          for (let i = 0; i < 4; i++) { const L = tl[i], r = L.w - L.n, s = L.b[r < 0 ? r + L.b.length : r]; L.z += a * (s - L.z); const o = L.z * L.g; vt[i] = o; oL += (i & 1 ? -o : o); oR += (i < 2 ? o : -o); }
          const s0q = vt[0] + vt[1], d0 = vt[0] - vt[1], s1q = vt[2] + vt[3], d1 = vt[2] - vt[3]; vt[0] = (s0q + s1q) * 0.5; vt[1] = (d0 + d1) * 0.5; vt[2] = (s0q - s1q) * 0.5; vt[3] = (d0 - d1) * 0.5;
          for (let i = 0; i < 4; i++) { const L = tl[i]; L.b[L.w] = vt[i] + (i === 1 || i === 2 ? -u : u); L.w = L.w + 1 >= L.b.length ? 0 : L.w + 1; }
          XL[j] += oL * 0.5; XR[j] += oR * 0.5; e += oL * oL; st[6] += oL * oL * 0.25; }
        this.e.tail = this.e.tail * 0.95 + e / m; if (this.e.tail < 1e-14) this.e.tail = 0;
      }
      // ---- out: outside as it is; inside, through the shell (and more of it through broken windows) ----
      const ins = this.ins, sz = this.sz, ks = lpk(Q.slp, sr), sop = Q.sop, sg = Q.sg, kc = this.kz;
      const cabOn = Q.kg > 1e-5 || kg0 > 1e-5 || this.e.cab > 1e-10;
      for (let j = 0; j < m; j++) {
        let L = EL[j] + XL[j], R = ERr[j] + XR[j];
        if (ins > 1e-3) { sz[0] += ks * (L - sz[0]); sz[1] += ks * (sz[0] - sz[1]); sz[2] += ks * (R - sz[2]); sz[3] += ks * (sz[2] - sz[3]); // (a second-order lowpass: the shell)
          const iL = sg * (sz[1] * (1 - sop) + L * sop), iR = sg * (sz[3] * (1 - sop) + R * sop); L += (iL - L) * ins; R += (iR - R) * ins; }
        XL[j] = L; XR[j] = R;
      }
      // ---- the cabin ----
      if (cabOn) {
        const cl = this.cl, yc = this.yc, dkg = (Q.kg - kg0) / m, ka = lpk(250, sr), ko = lpk(Q.klp, sr); let kgv = kg0, e = 0, pz = this.pz;
        for (let j = 0; j < m; j++) {
          const u = ((xi ? xi[s0 + j] : 0) + (XL[j] + XR[j]) * 0.5 * ins) * kgv * 0.408; kgv += dkg; let S = 0, oL = 0, oR = 0; // (0.408: one over the square root of the six lines, in and out)
          for (let i = 0; i < 6; i++) { const L = cl[i], r = L.w - L.m, s = L.b[r < 0 ? r + L.b.length : r]; L.z2 += L.k * (s - L.z2); L.z += ka * (L.z2 - L.z); const o = L.gm * L.z2 + (L.gl - L.gm) * L.z; yc[i] = o; S += o; oL += SL[i] * o; oR += SR[i] * o; }
          S *= 2 / 6; oL *= 0.408; oR *= 0.408; for (let i = 0; i < 6; i++) { const L = cl[i]; L.b[L.w] = yc[i] - S + SB[i] * u; L.w = L.w + 1 >= L.b.length ? 0 : L.w + 1; }
          pz += ko * ((oL + oR) * 0.5 - pz); const hi = (oL - oR) * 0.5; XL[j] += pz + hi; XR[j] += pz - hi; e += pz * pz; st[7] += (pz + hi) * (pz + hi);
        }
        this.pz = pz; this.e.cab = this.e.cab * 0.9 + e / m; if (this.e.cab < 1e-14) this.e.cab = 0;
      }
      if (so) for (let j = 0; j < m; j++) st[8] += XL[j] * XL[j];
      if (add) for (let j = 0; j < m; j++) { oL[s0 + j] += XL[j]; oR[s0 + j] += XR[j]; }
      else for (let j = 0; j < m; j++) { oL[s0 + j] = XL[j]; oR[s0 + j] = XR[j]; }
    }
    // (for tests: the mean power of each input and part since last asked, dB)
    stats() { this.stOn = true; const st = this.st, n = Math.max(1, st[0]), db = v => +(10 * Math.log10(v / n + 1e-20)).toFixed(1), r = { n: st[0], x: db(st[1]), xi: db(st[2]), xf: db(st[3]), er: db(st[4]), late: db(st[5]), tail: db(st[6]), cab: db(st[7]), out: db(st[8]) }; st.fill(0); return r; }
    // the rehearsal (k: a block's number): every part run on noise with made-up settings, so the audio thread's compiler
    // has it all ready before the first stage
    warm(k, L, R) {
      const n = 128, x = this._wx || (this._wx = new Float32Array(n)); let s = (k * 2654435761) >>> 0; for (let j = 0; j < n; j++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; x[j] = ((s >>> 0) / 4294967296 - 0.5) * 0.2; }
      if (k % 8 === 0) { const t = new Float32Array(NT * 8); for (let i = 0; i < NT; i++) t.set([1, 0.01 + 0.002 * i + (k % 16) * 0.0004, 0.2, 0.7, 0.7, 4000, i % 3, i < 3 ? i : -1], i * 8);
        this.set({ on: 1, ins: (k >> 3) & 1, S: [0.8, 1300, 0.1], t, c: Float32Array.from([1, 0.05, 0.5, 3000, -0.5, 1, 0.06, 0.5, 3000, 0.5, 1, 0.03, 0.4, 2500, 0]), L: [0.3, 0.02, 1.2, 1.0, 0.5, 8000, 0.3], X: [0.1, 2.5, 2500], F: 0.1, K: [0.2, 0.12, 0.3, 0.08, 1, 8000], C: [0.2, 4000, 0.004, 0.025] }); }
      this.process(x, x, x, L, R, n, false);
    }
    // everything let go (a stage's end): no ringing carried into the next
    calm() { this.H.fill(0); for (const q of this.tp) { q.g = q.gT = 0; q.z = 0; q.st = 0; } for (const C of this.cb) { C.b.fill(0); C.k = C.kT = 0; C.z = 0; C.e = 0; } for (const L of this.ln) { L.b.fill(0); L.z1 = L.z2 = 0; } for (const L of this.tl) { L.b.fill(0); L.z = 0; } for (const L of this.cl) { L.b.fill(0); L.z = L.z2 = 0; } for (const A of this.ap) A.b.fill(0); this.e = { late: 0, tail: 0, cab: 0 }; this.lz = this.lzR = this.pz = 0; this.sz.fill(0); this.hz.fill(0); this.clz[0] = this.clz[1] = 0; this.P.on = 0; this.P.lg = this.P.xg = this.P.fg = this.P.kg = this.P.cg = 0; for (const k of ['lg', 'xg', 'fg', 'kg', 'cg']) this.Q[k] = 0; }
  }
  SpaceDSP.NT = NT; SpaceDSP.NC = NC; SpaceDSP.WARM_N = 240;
  return SpaceDSP;
}
