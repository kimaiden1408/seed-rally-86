  // ==== round 76: the body's own sounds ====
  // Each part of the car that sounds as it works, by what it is and what is being done to it (set from the game every
  // frame: each corner's suspension speed, load, steering, lateral force, brake pressure and disc temperature; the shell's
  // twist and shaking; and once a car, what it is built of - see r76Body). Every sound here is matched to recordings of
  // real cars or footage of real ones (round 76's second pass; the measurements are in claude/body-sounds-2026-12.md):
  //  - the suspension's free play taken up when a load through it turns over (a knock: the arms' ball joints and bushes
  //    when the axle's lateral force reverses, the tie rods when the steering does, the anti-roll bar's drop links when
  //    the body's roll does) - its sound fitted to the knocks of a worn front suspension recorded inside a car being
  //    driven (strongest 160-400 Hz, 12 dB down at 630 Hz-1 kHz, 18 at 2 kHz, 26 at 4 kHz, 35 at 8 kHz; its top dying
  //    20 dB in 4-13 ms)
  //  - a rubber bush slipping in jerks as its arm swings slowly under load (stick-slip: a squeak), its modes those of a
  //    link rod recorded squeaking in its bushes
  //  - a strut's top bearing, wound up by the steering until it slips, slipping in jerks locked onto the strut tower's
  //    own pitch (a groan: as a car recorded steered at a standstill - 470-690 Hz, 0.27-0.35 s, its pitch wandering
  //    some 10%, its 2nd harmonic 10-15 dB down and its 3rd 17-20 dB)
  //  - the shell: its welds and mounts slipping as it twists (creaks, as a car's shell recorded creaking as its weight
  //    shifts), its loose parts - the skid plate on its bolts, the exhaust in its hangers, the heat shield, the stripped
  //    panels or trim in their clips, the wiring and pipes in theirs, the spare wheel and the kit in their straps, a
  //    damaged panel - each a mass on its own mount with play each way, shaken by the shell and knocking against its
  //    stops when it swings further than its play; each knock's sound fitted to the knocks heard in rally cars on board
  //    (four stages' onboard footage and a recording made inside a rally car: a broad plateau from 400 Hz to 2.5 kHz,
  //    13 dB down at 4 kHz, 23 at 8 kHz), each part higher or lower by its size
  //  - the brakes: a disc's own mode set ringing under the pads' friction (squeal: light pressure, a slow wheel, cold race
  //    pads; growing over a tenth of a second to a second, steady in pitch, waxing and waning once a turn), as recorded
  //  - the tyres: each sliding tyre its own squeal (a tone near 1 kHz, its 2nd harmonic 12 dB down and its 3rd 29 dB,
  //    wandering a few per cent in pitch and some 3.5 dB in level, as recorded)
  // Not here, because no recording or footage of them could be found to match: the dampers' hiss, crackle and knock,
  // a remote reservoir's whoosh, a rose joint's ticks, a spring's end shifting on its seat, the heat shield's buzz at the
  // engine's pitch, a stone caught in a brake, the pads' rasp, a mud flap's thup, rubber picked up into the arches, and
  // the separate sounds of a wing, its posts, dive planes, a roof scoop and the mirrors (the air inside the cabin as a
  // whole is matched to a racing car's onboard footage instead: see the cabin's wind)
  const MD76 = {
    // (Hz, time to die away by 60 dB in s, share)
    bush: [[3230, 0.09, 1], [3800, 0.07, 0.9], [4590, 0.06, 0.45], [5810, 0.06, 0.8], [6980, 0.05, 0.45]],
    seam: [[180, 0.04, 0.8], [330, 0.04, 1], [610, 0.035, 0.9], [1250, 0.03, 0.8], [1900, 0.025, 0.6]],
    joint: [[160, 0.06, 0.558], [205, 0.055, 1], [260, 0.05, 0.882], [330, 0.045, 0.71], [420, 0.04, 0.62], [540, 0.035, 0.414], [690, 0.03, 0.233], [880, 0.026, 0.363], [1130, 0.022, 0.454],
      [1450, 0.018, 0.468], [1850, 0.015, 0.466], [2400, 0.012, 0.381], [3100, 0.01, 0.547], [4000, 0.008, 0.392], [5200, 0.007, 0.393], [6700, 0.006, 0.287], [8600, 0.005, 0.199], [11000, 0.004, 0.096]],
    rat: [[165, 0.06, 0.029], [215, 0.055, 0.105], [280, 0.05, 0.026], [360, 0.045, 0.079], [460, 0.04, 0.346], [590, 0.035, 0.366], [760, 0.03, 1], [980, 0.026, 0.836], [1260, 0.022, 0.811],
      [1620, 0.018, 0.579], [2080, 0.015, 0.763], [2680, 0.012, 0.806], [3450, 0.01, 0.492], [4450, 0.008, 0.291], [5700, 0.007, 0.164], [7300, 0.006, 0.063], [9400, 0.005, 0.01], [12000, 0.004, 0.028]]
  };
  // the cabin's wind (see ChassisDSP: its middle band's centre in Hz, its low band's share, and the power of the speed
  // its low band grows by beyond the middle band's): fitted so that the cabin's air noise against the speed has the
  // shape a racing car's onboard footage shows (the ID.R's record lap, 80 to 270 km/h)
  const CABK76 = [650, 27, 1.15];
  // a disc's squeal modes (Hz, for a 300 mm disc: scaled by its diameter): squeals recorded locked onto 1.45, 3.2, 4.85,
  // 5.5, 13.4 and 14.9 kHz, each steady to under 1% of its pitch, its 2nd harmonic 20 to 45 dB down
  const SQM76 = [2350, 3250, 4400, 5600, 6800, 8100, 9700, 12800];
  // a set of modes, rung by impulses (each mode a two-pole resonator: an impulse of 1 rings it to its share at the top)
  class Modes76 {
    constructor(n) { this.n = 0; this.c = new Float64Array(n); this.r2 = new Float64Array(n); this.b = new Float64Array(n); this.y1 = new Float64Array(n); this.y2 = new Float64Array(n); this.X = new Float64Array(32); this.hot = false; this.en = 0; }
    set(M, sr, fk, dk) {
      const n = Math.min(M.length, this.c.length); this.n = n;
      for (let i = 0; i < n; i++) { const f = Math.min(M[i][0] * (fk || 1), sr * 0.45), th = TAU * f / sr, r = Math.exp(-6.9 / Math.max(8, M[i][1] * (dk || 1) * sr)); this.c[i] = 2 * r * Math.cos(th); this.r2[i] = r * r; this.b[i] = M[i][2] * Math.sin(th); }
      return this;
    }
    hit(j, a) { this.X[j < 0 ? 0 : j > 31 ? 31 : j] += a; this.hot = true; }
    // m samples of its ringing, added into Y
    run(Y, m) {
      if (!this.hot && this.en < 1e-10) return false; const X = this.X; let e = 0;
      for (let i = 0; i < this.n; i++) { const c = this.c[i], r2 = this.r2[i], b = this.b[i]; let y1 = this.y1[i], y2 = this.y2[i];
        for (let j = 0; j < m; j++) { const y = c * y1 - r2 * y2 + b * X[j]; y2 = y1; y1 = y; Y[j] += y; }
        this.y1[i] = y1; this.y2[i] = y2; e += y1 * y1 + y2 * y2; }
      X.fill(0); this.hot = false; this.en = e; if (e < 1e-10) { this.y1.fill(0); this.y2.fill(0); this.en = 0; } return true;
    }
    rest() { this.y1.fill(0); this.y2.fill(0); this.X.fill(0); this.hot = false; this.en = 0; }
  }
  // a stick-slip contact: the force stored as it sticks let go each time it slips, so pulses come at a rate set by how
  // fast it is driven, each ringing its modes (jit: how irregular the slips are)
  class Slip76 {
    constructor(M, sr, fk) { this.md = new Modes76(M.length).set(M, sr, fk); this.ph = 0; this.rate = 0; this.amp = 0; this.jit = 0.4; }
    gen(H, m) {
      if (!(this.rate > 0) || !(this.amp > 1e-7)) return; const dp = this.rate / H.sr; let ph = this.ph;
      for (let j = 0; j < m; j++) { ph += dp; if (ph >= 1) { ph -= 1 + this.jit * (H.rnd() - 0.5); if (ph < -0.5) ph = -0.5; this.md.hit(j, this.amp * (0.4 + 1.2 * H.rnd())); } }
      this.ph = ph;
    }
  }
  // a strut's top bearing slipping: a burst of slips at the strut tower's pitch (the slips lock onto the mode they ring)
  class Groan76 {
    constructor(sr, f0) { this.f0 = f0; this.md = new Modes76(3).set([[f0, 0.035, 1], [2 * f0, 0.03, 0.46], [3 * f0, 0.025, 0.3]], sr); this.t = 1; this.dur = 0; this.a = 0; this.ph = 0; this.w = 0; this.k = 1; }
    gen(H, m) {
      if (this.t >= this.dur) return; const sr = H.sr; let ph = this.ph, t = this.t, w = this.w;
      // the slips' rate wandering about the tower's pitch (each burst a little off it, and drifting within it) as the
      // recorded groans' pitch does (some 5-11%)
      const kw = Math.exp(-m / (0.05 * sr)); w = w * kw + Math.sqrt(1 - kw * kw) * (H.rnd() * 2 - 1) * 1.732; const dp = this.f0 * this.k * (1 + 0.07 * w) / sr;
      for (let j = 0; j < m; j++) { t += 1 / sr; if (t >= this.dur) break; ph += dp; if (ph >= 1) { ph -= 1 + 0.6 * (H.rnd() - 0.5); const env = Math.min(1, t / 0.03) * Math.min(1, (this.dur - t) / 0.06); this.md.hit(j, this.a * env * (0.15 + 1.7 * H.rnd())); } }
      this.ph = ph; this.t = t; this.w = w;
    }
  }
  // a loose part: a mass on its mount (f Hz, damping z) with play g (m) each way; shaken by the shell (its acceleration,
  // m/s2) it knocks against its stops when it swings further than its play, each knock by its speed ringing its modes,
  // e of its speed coming back off the stop. k: how loud; ka, ks: its share through the air and through the structure;
  // fk: its knock's pitch against the measured knock (a heavy part lower, a small clip higher)
  class Rat76 {
    constructor(d, sr) { this.f = d[0]; this.z = d[1]; this.g = d[2]; this.e = d[3]; this.k = d[4]; this.md = new Modes76(MD76.rat.length).set(MD76.rat, sr, d[9] || 1); this.ka = d[6]; this.ks = d[7]; const p = clamp(d[8], -1, 1); this.gl = Math.sqrt((1 + p) / 2); this.gr = Math.sqrt((1 - p) / 2); this.x = 0; this.v = 0; this.w = TAU * this.f; this.Y = new Float64Array(32); }
  }
  // a disc's squeal and a tyre's squeal, one of each a corner
  class Sq76 { constructor() { this.f = 3000; this.fT = 3000; this.pw = 0; this.ph = 0; this.a = 0; this.g = 0; this.rv = 0; this.fl = 0; this.flT = 0; this.prop = 0.5; this.sig = 8; } }
  class Ty76 { constructor() { this.fb = 1080; this.f = 1080; this.fT = 1080; this.ph = 0; this.g = 0; this.a = 0; this.wf = 0; this.wa = 0; this.nb = new BQ(); } }
  class Body76 {
    constructor(H, sr) {
      this.H = H; this.sr = sr; this.on = true; this.s = null; this.bind = false; this.loose = -1;
      // each corner: its bushes' contacts, its joints, its strut's top, its brake, its tyre
      this.C = [0, 1, 2, 3].map(i => ({ bush: new Slip76(MD76.bush, sr, 0.9 + 0.05 * i), joint: new Modes76(MD76.joint.length).set(MD76.joint, sr, 0.94 + 0.04 * i), groan: new Groan76(sr, 480),
        dl: 0, wind: 0, brk: 0.15, fyA: 0, fyL: 0, fyR: 0, sq: new Sq76(), ty: new Ty76() }));
      this.seam = new Slip76(MD76.seam, sr, 1); this.seam.jit = 0.9; this.twR = 0; this.twP = null;
      this.R = []; this.shA = 0; this.jolt = 0; this.jph = 0; this.rollP = [0, 0]; this.rollL = [0, 0]; this.rollR = [0, 0]; this.stR = 0; this.stA = 0;
      // the shell's shaking in two bands, each a resonance on noise scaled to unit variance: its heave and pitch (about 8
      // Hz), and the road's harshness through the tyres and bushes (about 32 Hz)
      const ar2 = (f, bw, dt) => { const r = Math.exp(-Math.PI * bw * dt), c = 2 * r * Math.cos(TAU * f * dt), r2 = r * r; return [c, r2, Math.sqrt((1 - r2) * ((1 + r2) * (1 + r2) - c * c) / (1 + r2))]; };
      this.aL = ar2(8, 10, 32 / sr); this.aH = ar2(32, 40, 32 / sr); this.yL = [0, 0]; this.yH = [0, 0];
      this.pend = []; this.Y = new Float64Array(32); this.Z = new Float64Array(32);
    }
    // ---- once a car: its build (from r76Body: what it is built of) ----
    car(s) {
      const sr = this.sr, R = [], h = s.seed || 0.5, hs = k => { const x = Math.sin(h * 917.3 + k * 12.9898) * 43758.5453; return x - Math.floor(x); }; // (the car's own draw of each small difference)
      // [mount Hz, damping, play m, back off the stop, loudness, (modes), air, structure, pan, pitch against the measured
      // knock: within 10% either way, the car's own draw] - loudness as the first pass had each part (each new knock given
      // the energy of the part's old one)
      if (s.guard > 0) R.push([22 + 6 * hs(1), 0.15, 0.0006, 0.3, (s.guard > 1 ? 0.5 : 0.32) * 1.746, 'rat', 0.7, 0.8, 0, 0.9 + 0.2 * hs(13)]);
      if (!s.fm) R.push([12 + 3 * hs(2), 0.12, 0.002, 0.4, 0.3 * 1.392, 'rat', 0.7, 0.4, -0.2, 0.9 + 0.2 * hs(14)]);
      if (!s.fm) R.push([85 + 30 * hs(3), 0.05, 0.0003, 0.5, 0.18 * 0.98, 'rat', 0.6, 0.6, -0.1, 0.9 + 0.2 * hs(15)]);
      R.push(s.trim ? [45 + 10 * hs(5), 0.12, 0.0002, 0.4, 0.2 * 0.749, 'rat', 0.15, 1, 0.5, 0.9 + 0.2 * hs(16)] : [40 + 8 * hs(5), 0.1, 0.00025, 0.5, 0.28 * 1.126, 'rat', 0.25, 1, 0.55, 0.9 + 0.2 * hs(16)]);
      if (!s.trim) R.push([38 + 8 * hs(6), 0.1, 0.00025, 0.5, 0.24 * 1.126, 'rat', 0.25, 1, -0.55, 0.9 + 0.2 * hs(17)]);
      R.push([55 + 10 * hs(7), 0.08, 0.0002, 0.6, 0.12 * 0.422, 'rat', 0.15, 1, 0.3 - 0.6 * hs(8), 0.9 + 0.2 * hs(18)]);
      if (s.spare > 0 && !s.fm) R.push([9 + 2 * hs(9), 0.3, 0.005, 0.2, 0.5 * 0.648, 'rat', 0.2, 1, 0, 0.9 + 0.2 * hs(19)]);
      if (!s.road && !s.fm) R.push([14 + 3 * hs(10), 0.2, 0.0025, 0.3, 0.22 * 0.875, 'rat', 0.1, 1, -0.3, 0.9 + 0.2 * hs(100)]);
      R.push([18 + 4 * hs(11), 0.1, 0.002, 0.4, 0, 'rat', 0.8, 0.5, hs(12) < 0.5 ? 0.5 : -0.5, 0.9 + 0.2 * hs(101)]); this.loose = R.length - 1;
      for (const d of R) d[4] *= 0.43; // (the measured knock carries more in the 0.7-2.5 kHz band the clatter is heard in: so each part stands out of the road's noise by as much as the first pass's did - no recording here gives a knock's loudness against the rest)
      this.R = R.map(d => new Rat76(d, sr)); this.plate = s.guard > 0 ? 0 : -1;
      // the discs' squeal: each corner's mode (by the disc's size), how readily its pads lock onto it, how fast it grows
      for (let i = 0; i < 4; i++) { const q = this.C[i].sq, d = i < 2 ? s.dF || 0.3 : s.dR || 0.28, k = (Math.pow(hs(20 + i), 1.6) * SQM76.length) | 0; // (the lower modes the commoner)
        q.f = SQM76[k] * 0.3 / d * (0.98 + 0.04 * hs(30 + i)); q.prop = 0.12 + 0.88 * Math.pow(hs(40 + (i < 2 ? 0 : 1)), 3); q.sig = 6 + 16 * hs(50 + i); // (most pads seldom squeal; a few readily)
        const t = this.C[i].ty; t.fb = 1080 * (1 + 0.1 * (hs(60 + i) - 0.5)) * (i < 2 ? 1 : 0.96); t.f = t.fb;
        // the strut tower's pitch the top bearing's slips lock onto (470 to 690 Hz, as recorded)
        if (i < 2) { const f0 = 470 + 220 * hs(90 + i); this.C[i].groan = new Groan76(sr, f0); } }
      this.bind = hs(80) < 0.2 + 0.5 * (s.age || 0.3); // (its struts' top bearings binding: a worn or dirty bearing)
      this.s = s;
    }
    ev(k, a) { // a knock from outside (a bump stop, a landing): it shakes the shell
      if (k === 'bump' || k === 'top' || k === 'knock') this.jolt = Math.min(60, this.jolt + 6 * clamp(a.v || 0, 0, 3));
      else if (k === 'land') this.jolt = Math.min(80, this.jolt + 9 * clamp(a.v || 0, 0, 8));
      else if (k === 'impact') this.jolt = Math.min(80, this.jolt + 4 * clamp(a.v || 0, 0, 15));
    }
    // ---- every 32 samples: what each part is being made to do ----
    ctl(n) {
      const H = this.H, P = H.P, e = H.e, sr = this.sr, dt = n / sr, s = P.b76s; if (!s) return; if (s !== this.s) this.car(s);
      const B = P.b76 || {}, v = e.v, on = e.on, wet = H.wetK, rough = Math.max(0, e.rough), r = () => H.rnd();
      // the shell's shaking (m/s2): the body's own heave as the game has it, the road's harshness through the bushes, and
      // the jolts of this moment's knocks ringing down (at some 15 Hz, over 60 ms)
      const harsh = 5 * rough * Math.sqrt(sm(1, 25, v) * Math.min(v, 45) / 15) * on, heave = 0.6 * Math.min(30, e.shake) * on;
      const ns = (a, y) => { const x = (r() * 2 - 1) * 1.732, o = a[0] * y[0] - a[1] * y[1] + a[2] * x; y[1] = y[0]; y[0] = o; return o; };
      this.jph += 15 * dt; this.jolt *= Math.exp(-dt / 0.06); const A = heave * ns(this.aL, this.yL) + harsh * ns(this.aH, this.yH) + this.jolt * sn(this.jph); this.shA = A;
      // ---- the loose parts, each on its mount ----
      const dmg = clamp(B.dmg || 0, 0, 1); if (this.R[this.loose]) this.R[this.loose].k = 0.5 * dmg;
      for (let q = 0; q < this.R.length; q++) { const R = this.R[q]; if (!(R.k > 0)) continue; const w = R.w, g = R.g * (q === this.loose ? 1 + 2 * dmg : 1);
        const a = -w * w * R.x - 2 * R.z * w * R.v - A; R.v += a * dt; R.x += R.v * dt;
        if (R.x > g || R.x < -g) { const vi = Math.abs(R.v); R.x = R.x > 0 ? g : -g; R.v = -R.e * R.v; if (vi > 0.002) R.md.hit((r() * n) | 0, R.k * Math.min(1, vi * 6) * on); } }
      // ---- each corner ----
      const play = 0.35 + 0.65 * clamp(s.age || 0.3, 0, 1);
      for (let i = 0; i < 4; i++) { const W = H.W[i], C = this.C[i], t = W.tg, ld = Math.sqrt(clamp(W.ld, 0, 3)), won = W.on, vs = Math.abs(W.dv), front = i < 2;
        // stick-slip in the bushes: only while the arm swings slowly (faster, the contact slides smoothly); a bush squeaks
        // turning one way, under the higher load, as a link recorded squeaking once a bounce; wet rubber hardly squeaks
        const winB = sm(0.05, 0.08, vs) * (1 - sm(0.25, 0.4, vs)) * (W.dv > 0 ? 1 : 0.01), dry = 1 - 0.7 * wet;
        C.bush.rate = 700 + 5000 * vs; C.bush.amp = winB * ld * (1 - (s.rose || 0)) * (0.0006 + 0.0012 * (s.age || 0.3)) * dry * on * won; C.bush.jit = 0.5;
        // free play taken up: the axle's lateral force reversing (arms, ball joints), the steering reversing (tie rods)
        const fy = t.fy || 0; C.fyR += ((fy - C.fyL) / dt - C.fyR) * Math.min(1, dt / 0.03); C.fyL = fy;
        if (Math.abs(fy) > 0.08) { if (fy * C.fyA < 0 && Math.abs(C.fyR) > 1 && won > 0.5) this.pend.push([0.004 * r() + (front ? 0 : 0.03), 'joint', i, clamp(Math.abs(C.fyR) / 6, 0.15, 1) * play]); C.fyA = fy; }
        const dl = t.dl || 0, ddl = dl - C.dl; C.dl = dl;
        if (front) { if (i === 0) { this.stR += (ddl / dt - this.stR) * Math.min(1, dt / 0.03); const sv = this.stR; if (Math.abs(sv) > 0.25) { if (sv * this.stA < 0 && Math.abs(this.stA) > 0.8 && v > 3) { const k = 0.35 * play * clamp(Math.abs(this.stA) / 3, 0, 1); this.pend.push([0.002 * r(), 'joint', 0, k], [0.002 * r(), 'joint', 1, k]); } this.stA = sv; } }
          // a strut's top bearing wound up by the steering; the road's shaking lets it creep round, and when the wind-up
          // beats the bearing's grip it slips - in jerks, a groan - until it grips again
          if (s.strut && this.bind) { C.wind += ddl; C.wind *= Math.exp(-dt * (0.15 + 5 * rough * sm(2, 15, v) + 0.5 * sm(5, 25, v)));
            if (Math.abs(C.wind) > C.brk) { this.pend.push([0, 'groan', i, clamp(Math.abs(C.wind) / 0.25, 0.3, 1.3) * (0.6 + 0.4 * ld)]); C.wind = 0; C.brk = 0.1 + 0.25 * r(); } } }
        // the brake: its squeal (light pressure, a slow wheel, cold pads), grown and dying
        const q = C.sq, bp = t.bp || 0, bt = t.bt == null ? 300 : t.bt, vr = W.vr;
        const cP = sm(0.015, 0.06, bp) * (1 - sm(0.18, 0.42, bp)), cV = sm(0.12, 0.6, vr) * (1 - sm(5, 13, vr)), cT = s.race ? 1 - sm(110, 260, bt) : 0.45 - 0.25 * sm(80, 250, bt);
        const cond = cP * cV * cT * q.prop * (1 - 0.85 * sm(0.3, 0.8, wet)) * on;
        if (cond > 0.18) q.a += (q.sig * q.a * (1 - q.a / (0.05 + 0.95 * cond)) + 0.002) * dt; else q.a *= Math.exp(-dt * 14);
        q.a = clamp(q.a, 0, 1); q.rv += vr / (TAU * 0.31) * dt; q.flT -= dt; if (q.flT <= 0) { q.flT = 0.06 + 0.12 * r(); q.fl = (r() - 0.5) * 0.8; }
        q.pw = q.pw * Math.exp(-dt / 0.4) + (r() - 0.5) * 0.0011; q.fT = q.f * (1 - 0.00006 * clamp(bt - 50, 0, 600)) * (1 + clamp(q.pw, -0.006, 0.006) + 0.0015 * sn(q.rv + 0.25));
        // the tyre's squeal (see wheelCtl: how much this tyre slides or spins on a hard surface, or is locked)
        const ty = C.ty, sq = clamp((W.sq76 || 0) + 0.8 * (W.lk76 || 0), 0, 1); ty.a = sq * 0.55 * (1 - 0.75 * wet) * 0.3;
        if (ty.a > 1e-5 || ty.g > 1e-5) { const ka = Math.exp(-dt / 0.09), kb = Math.exp(-dt / 0.12); ty.wf = ty.wf * ka + Math.sqrt(1 - ka * ka) * (r() * 2 - 1) * 1.732; ty.wa = ty.wa * kb + Math.sqrt(1 - kb * kb) * (r() * 2 - 1) * 1.732;
          const lk = W.lk76 || 0; ty.fT = ty.fb * (1 + 0.05 * (W.sq76 || 0) + 0.12 * lk) * (1 + 0.04 * ty.wf * (1 - 0.6 * lk)); ty.nb.set('bp', ty.fT | 0, 3.2, sr); }
      }
      // the anti-roll bar's drop links: the bar's twist (one side's travel against the other's) turning over, so the load
      // through the links reverses and their play is taken up (each axle; not at every bump, where both sides move)
      for (let ax = 0; ax < 2; ax++) { const rl = H.W[2 * ax].dv - H.W[2 * ax + 1].dv; this.rollL[ax] = this.rollL[ax] * Math.exp(-dt / 1.5) + rl * dt; const x = this.rollL[ax];
        if (Math.abs(x) > 0.004) { if (x * this.rollP[ax] < 0 && Math.abs(rl) > 0.05 && v > 2) this.pend.push([0.003 * r(), 'link', 2 * ax + (r() < 0.5 ? 0 : 1), 0.3 * play * clamp(Math.abs(rl) / 0.4, 0.15, 1)]); this.rollP[ax] = x; } }
      // ---- the shell twisting: its welds and the cage's mounts creaking ----
      const tw = B.tw || 0; if (this.twP == null) this.twP = tw; const twr = (tw - this.twP) / dt; this.twP = tw; this.twR += (twr - this.twR) * Math.min(1, dt / 0.04);
      const atr = Math.abs(this.twR); this.seam.rate = 4 + 10 * Math.min(atr, 2.5); this.seam.amp = sm(0.12, 0.6, atr) * (0.25 + Math.min(1, Math.abs(tw))) * (0.004 + 0.006 * (s.age || 0.3) + 0.004 * dmg) * (s.cage ? 1.1 : 0.8) * on;
      // ---- what was set off for this block: now or after its delay ----
      for (let k = this.pend.length - 1; k >= 0; k--) { const p = this.pend[k]; p[0] -= dt; if (p[0] > 0) continue; this.pend.splice(k, 1); this.fire(p[1], p[2], p[3], n); }
    }
    fire(k, i, a, n) {
      const H = this.H, C = this.C[i], r = () => H.rnd(), j = (r() * n) | 0;
      // (a knock given the energy the first pass gave it: the measured knock's modes are spread wider)
      if (k === 'joint') { C.joint.hit(j, 0.0447 * a); this.jolt += 2 * a; }
      else if (k === 'link') C.joint.hit(j, 0.0249 * a);
      else if (k === 'groan') { const g = C.groan; g.t = 0; g.dur = 0.27 + 0.08 * r(); g.a = 0.006 * a; g.k = 1 + 0.12 * (r() - 0.5); this.jolt += 1.5 * a; }
    }
    // ---- a block's sound ----
    run(m) {
      const H = this.H, s = this.s; if (!s || !this.on) return; const AL = H.AL, AR = H.AR, SL = H.SL, SR = H.SR, N = H.N, Y = this.Y, Z = this.Z;
      // each corner: its contacts, knocks and groans (through the structure, a little through the air), its brake's
      // squeal and its tyre's
      for (let i = 0; i < 4; i++) { const C = this.C[i], W = H.W[i], gl = W.gl, gr = W.gr; Y.fill(0, 0, m);
        C.bush.gen(H, m); C.groan.gen(H, m);
        let any = C.bush.md.run(Y, m); any = C.joint.run(Y, m) || any; any = C.groan.md.run(Y, m) || any;
        if (any) for (let j = 0; j < m; j++) { const y = Y[j]; AL[j] += y * gl * 0.25; AR[j] += y * gr * 0.25; SL[j] += y * gl; SR[j] += y * gr; }
        // the squeal of the disc: its mode and two harmonics, waxing and waning once a turn and fluttering
        const q = C.sq; if (q.a > 1e-4 || q.g > 1e-5) {
          let ph = q.ph, g = q.g; const f = q.fT, inc = f / H.sr, kg = 1 - Math.exp(-1 / (0.01 * H.sr)), rv = q.rv, am = (1 - 0.42 * (0.5 + 0.5 * sn(rv))) * Math.pow(10, q.fl * 7.5 / 20), gT = q.a * 0.04 * am;
          for (let j = 0; j < m; j++) { ph += inc; if (ph >= 1) ph -= 1; g += (gT - g) * kg; const y = (sn(ph) + 0.056 * sn(2 * ph) + 0.016 * sn(3 * ph)) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.45; SR[j] += y * gr * 0.45; }
          q.ph = ph; q.g = g; }
        // the tyre's squeal: its tone and two harmonics, and noise in a band on the tone (so it stands some 21 dB over its
        // surroundings, as recorded), its pitch and level wandering
        const t = C.ty; if (t.a > 1e-5 || t.g > 1e-5) {
          H.noise(N, m); t.nb.proc(N, Z, m); let ph = t.ph, g = t.g, f = t.f; const fT = t.fT, kf = 1 - Math.exp(-1 / (0.04 * H.sr)), kg = 1 - Math.exp(-1 / (0.03 * H.sr)), gT = t.a * Math.pow(10, 4 * t.wa / 20);
          for (let j = 0; j < m; j++) { f += (fT - f) * kf; ph += f / H.sr; if (ph >= 1) ph -= 1; g += (gT - g) * kg; const y = ((sn(ph) + 0.25 * sn(2 * ph) + 0.035 * sn(3 * ph)) * 0.42 + Z[j] * 1.35) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.55; SR[j] += y * gr * 0.55; }
          t.ph = ph; t.g = g; t.f = f; }
      }
      // the shell's creaks (through the structure: the cabin hears them, outside barely)
      this.seam.gen(H, m); Y.fill(0, 0, m);
      if (this.seam.md.run(Y, m)) for (let j = 0; j < m; j++) { const y = Y[j]; SL[j] += y; SR[j] += y; AL[j] += y * 0.15; AR[j] += y * 0.15; }
      // the loose parts' knocks
      for (let q = 0; q < this.R.length; q++) { const R = this.R[q], RY = R.Y; RY.fill(0, 0, m); if (!R.md.run(RY, m)) continue; const ka = R.ka, ks = R.ks, gl = R.gl, gr = R.gr; for (let j = 0; j < m; j++) { const y = RY[j]; AL[j] += y * gl * ka; AR[j] += y * gr * ka; SL[j] += y * gl * ks; SR[j] += y * gr * ks; } }
    }
    // a blow to the floor: the skid plate (or the floor) struck, and the shell jolted
    belly(v, pan) { const k = clamp(v / 8, 0.1, 1.5), R = this.R[0]; if (R && this.s && this.s.guard > 0) R.md.hit(0, 0.9 * k); this.jolt = Math.min(80, this.jolt + 8 * k); }
    // a scrape along the floor: the plate struck again and again as it catches
    scrapeHit(k) { const R = this.R[0]; if (R && this.s && this.s.guard > 0) R.md.hit((this.H.rnd() * 32) | 0, 0.12 * k * (0.4 + this.H.rnd())); }
    // the rehearsal (see ChassisDSP.warm): every path once
    rehearse(k) {
      const ph = k % 40; if (ph === 3) this.pend.push([0, 'joint', 0, 0.8], [0, 'groan', 1, 0.8], [0, 'link', 3, 0.6]);
      if (!this.s) return; if (ph === 5) { for (const C of this.C) C.sq.a = 0.5; this.belly(6, 0); this.scrapeHit(1); }
      if (ph === 25) for (const C of this.C) C.sq.a = 0;
    }
    calm() {
      for (const C of this.C) { C.bush.md.rest(); C.bush.ph = 0; C.joint.rest(); C.groan.md.rest(); C.groan.t = 1; C.groan.dur = 0; C.dl = 0; C.wind = 0; C.fyA = 0; C.fyL = 0; C.fyR = 0;
        const q = C.sq; q.a = 0; q.g = 0; q.ph = 0; q.rv = 0; q.pw = 0; q.fT = q.f; const t = C.ty; t.g = 0; t.a = 0; t.ph = 0; t.wf = 0; t.wa = 0; t.f = t.fb; t.fT = t.fb; }
      this.seam.md.rest(); this.seam.ph = 0; for (const R of this.R) { R.md.rest(); R.x = 0; R.v = 0; } this.pend.length = 0; this.jolt = 0; this.twP = null; this.twR = 0; this.rollP[0] = 0; this.rollP[1] = 0; this.rollL[0] = 0; this.rollL[1] = 0; this.rollR[0] = 0; this.rollR[1] = 0; this.stR = 0; this.stA = 0;
      this.yL.fill(0); this.yH.fill(0);
      this.s = null; delete this.H.P.b76s; delete this.H.P.b76; // (the rehearsal's car forgotten: the game's own comes with its first frame)
    }
  }
