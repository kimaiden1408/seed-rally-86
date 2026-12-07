  // ==== round 76: the body's own sounds ====
  // Each part of the car that sounds as it works, by what it is and what is being done to it (set from the game every
  // frame: each corner's suspension speed, load, steering, lateral force, brake pressure and disc temperature; the shell's
  // twist and shaking; the engine's speed; and once a car, what it is built of - see r76Body):
  //  - the suspension's joints: free play taken up when a load turns over (a clunk: the arms' ball joints and bushes when
  //    the axle's lateral force reverses, the tie rods when the steering does, the anti-roll bar's drop links when the
  //    body's roll does); a rubber bush or a rose joint slipping in jerks as its arm swings slowly under load (stick-slip:
  //    each slip lets go the force stored in the contact and rings the arm and its bracket - fast, a squeak; slow, a
  //    creak); a strut's spring wound up by the steering in its top bearing until the bearing lets go (a pop, and the
  //    spring's twang), or its end shifting on its seat when the corner's load jumps
  //  - the dampers: the oil forced through the valves' shim stacks (a swish rising with the shaft's speed, brighter in
  //    rebound), the oil cavitating past them on the hardest strokes (a crackle), a remote reservoir's flow (a whoosh),
  //    and the body knocked when the shaft turns over on a sharp little bump (chuckle)
  //  - the shell: its welds and the cage's mounts slipping as it twists (creaks); its loose parts - the skid plate on its
  //    bolts, the exhaust in its hangers, the heat shield, the stripped panels or trim in their clips, the wiring and pipes
  //    in theirs, the spare wheel and the kit in their straps, a damaged panel - each a mass on its own mount with play
  //    each way, shaken by the shell and knocking against its stops when it swings further than its play (a rattle comes
  //    and goes with how hard the shell is shaken, as a real one does); the heat shield buzzing when the engine's firing
  //    shakes it near its own pitch
  //  - the brakes: a disc's own mode set ringing under the pads' friction (squeal: light pressure, a slow wheel, cold race
  //    pads; growing over a tenth of a second to a second, steady in pitch, waxing and waning once a turn), the pads'
  //    gritty rasp, a stone caught between disc and shield grinding until it is thrown out
  //  - the tyres: each sliding tyre its own squeal (a tone near 1 kHz, its 2nd harmonic 12 dB down and its 3rd 29 dB,
  //    wandering a few per cent in pitch and some 3.5 dB in level, as recorded)
  //  - the air: past a wing (its trailing edge's rush, its posts' tone), the dive planes' edges, a roof scoop humming at
  //    the speed its mouth's shear layer locks onto its resonance, the mirrors' wake on the side glass
  // The modes (Hz, time to die away by 60 dB in s, share): from recordings where there were any - a link rod squeaking in
  // its bushes (3.2, 3.8, 4.6, 5.8, 7 kHz, each squeak 0.14 s), a big coil spring plucked (0.79, 1.36, 2.86, 5.4 kHz), a
  // car's shell creaking as its weight shifts (clicks some 80 ms apart, broad from 160 Hz to 1.6 kHz) - and otherwise
  // from each part's size and stuff (a 6 mm aluminium skid plate some 0.6 by 0.5 m: 100, 222, 276, 398, 610 Hz; a coil
  // spring of 13 mm wire: its surge near 66 Hz and its harmonics)
  const MD76 = {
    bush: [[3230, 0.09, 1], [3800, 0.07, 0.9], [4590, 0.06, 0.45], [5810, 0.06, 0.8], [6980, 0.05, 0.45]],
    rose: [[2150, 0.03, 0.6], [4300, 0.035, 1], [6900, 0.025, 0.8], [9800, 0.02, 0.45]],
    perch: [[133, 0.12, 0.5], [330, 0.1, 0.7], [785, 0.14, 1], [1360, 0.08, 0.6], [2860, 0.1, 0.4]],
    seam: [[180, 0.04, 0.8], [330, 0.04, 1], [610, 0.035, 0.9], [1250, 0.03, 0.8], [1900, 0.025, 0.6]],
    spring: [[133, 0.45, 0.5], [330, 0.5, 0.7], [785, 0.75, 1], [1360, 0.4, 0.6], [2860, 0.5, 0.45], [5440, 0.15, 0.2]],
    plate: [[100, 0.25, 1], [222, 0.2, 0.9], [276, 0.18, 0.8], [398, 0.15, 0.7], [610, 0.1, 0.5]],
    shield: [[900, 0.06, 1], [2100, 0.05, 0.8], [3700, 0.04, 0.6], [5200, 0.03, 0.4]],
    panel: [[320, 0.06, 0.8], [750, 0.07, 1], [1400, 0.05, 0.8], [2600, 0.04, 0.5]],
    trim: [[540, 0.03, 0.7], [1150, 0.035, 1], [2300, 0.025, 0.7], [3900, 0.02, 0.4]],
    clip: [[2300, 0.012, 1], [4100, 0.01, 0.8], [6500, 0.008, 0.5]],
    exh: [[450, 0.12, 0.8], [1150, 0.1, 1], [2400, 0.08, 0.7], [3900, 0.06, 0.4]],
    spare: [[70, 0.12, 1], [160, 0.1, 0.8], [310, 0.06, 0.5]],
    kit: [[220, 0.06, 1], [560, 0.05, 0.8], [1300, 0.04, 0.5]],
    loose: [[260, 0.04, 0.8], [610, 0.04, 1], [1150, 0.03, 0.8], [2300, 0.025, 0.5]],
    dmp: [[170, 0.05, 1], [420, 0.04, 0.8], [880, 0.03, 0.6]],
    joint: [[95, 0.05, 1], [240, 0.04, 0.9], [520, 0.03, 0.8], [1100, 0.02, 0.5], [2300, 0.015, 0.3]]
  };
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
  // a loose part: a mass on its mount (f Hz, damping z) with play g (m) each way; shaken by the shell (its acceleration,
  // m/s2) it knocks against its stops when it swings further than its play, each knock by its speed ringing its modes,
  // e of its speed coming back off the stop. k: how loud; ka, ks: its share through the air and through the structure
  class Rat76 {
    constructor(d, sr) { this.f = d[0]; this.z = d[1]; this.g = d[2]; this.e = d[3]; this.k = d[4]; this.md = new Modes76(MD76[d[5]].length).set(MD76[d[5]], sr); this.ka = d[6]; this.ks = d[7]; const p = clamp(d[8], -1, 1); this.gl = Math.sqrt((1 + p) / 2); this.gr = Math.sqrt((1 - p) / 2); this.x = 0; this.v = 0; this.w = TAU * this.f; this.Y = new Float64Array(32); }
  }
  // a disc's squeal and a tyre's squeal, one of each a corner
  class Sq76 { constructor() { this.f = 3000; this.fT = 3000; this.pw = 0; this.ph = 0; this.a = 0; this.g = 0; this.rv = 0; this.fl = 0; this.flT = 0; this.prop = 0.5; this.sig = 8; this.st = 0; } }
  class Ty76 { constructor() { this.fb = 1080; this.f = 1080; this.fT = 1080; this.ph = 0; this.g = 0; this.a = 0; this.wf = 0; this.wa = 0; this.nb = new BQ(); } }
  class Body76 {
    constructor(H, sr) {
      this.H = H; this.sr = sr; this.on = true; this.s = null; this.bind = false; this.T = null; this.loose = -1;
      // each corner: its joints' and bushes' contacts, its spring, its damper, its brake, its tyre
      this.C = [0, 1, 2, 3].map(i => ({ bush: new Slip76(MD76.bush, sr, 0.9 + 0.05 * i), rose: new Slip76(MD76.rose, sr, 0.95 + 0.04 * i), perch: new Slip76(MD76.perch, sr, 1), joint: new Modes76(5).set(MD76.joint, sr, 0.9 + 0.07 * i), dmp: new Modes76(3).set(MD76.dmp, sr, 1 + 0.05 * i),
        spring: new Modes76(6).set(MD76.spring, sr, 0.97 + 0.03 * i), dl: 0, wind: 0, brk: 0.15, ld: 1, ldR: 0, popT: 0, dmT: 0, fyA: 0, fyL: 0, fyR: 0, dvP: 0, dvL: 0, dvR: 0, sq: new Sq76(), ty: new Ty76(), cav: 0 }));
      this.seam = new Slip76(MD76.seam, sr, 1); this.seam.jit = 0.9; this.twR = 0; this.twP = null;
      this.R = []; this.shA = 0; this.jolt = 0; this.jph = 0; this.rollP = [0, 0]; this.rollL = [0, 0]; this.rollR = [0, 0]; this.stR = 0; this.stA = 0;
      // the shell's shaking in two bands, each a resonance on noise scaled to unit variance: its heave and pitch (about 8
      // Hz), and the road's harshness through the tyres and bushes (about 32 Hz)
      const ar2 = (f, bw, dt) => { const r = Math.exp(-Math.PI * bw * dt), c = 2 * r * Math.cos(TAU * f * dt), r2 = r * r; return [c, r2, Math.sqrt((1 - r2) * ((1 + r2) * (1 + r2) - c * c) / (1 + r2))]; };
      this.aL = ar2(8, 10, 32 / sr); this.aH = ar2(32, 40, 32 / sr); this.yL = [0, 0]; this.yH = [0, 0];
      this.shPh = 0; this.shF = 100; this.shFe = 0; this.buzzD = 0; this.sh = null; // (the heat shield's buzz: its pitch, how hard the engine drives it)
      this.rasp = new BQ(); this.raspA = 0; this.raspRv = 0; this.raspPh = 0; this.grnd = new BQ().set('bp', 2600, 1.2, sr); this.grA = 0; this.grP = 0; this.grV = 0; this.grRev = 0; this.whoosh = new BQ().set('bp', 380, 0.7, sr); this.whA = 0;
      // the air's parts
      this.wTE = new BQ(); this.wTEA = 0; this.post = new BQ(); this.postA = 0; this.postPh = 0; this.postF = 400; this.can = new BQ(); this.canA = 0; this.scp = new BQ(); this.scpA = 0; this.mirA = 0; this.mirPh = 0; this.mirF = 50; this.mirLo = 0; this.whK = 1; this.whF = [60, 78]; this.whV = [30, 40]; this.scpF = 160; this.scpV = 32;
      this.pend = []; this.Y = new Float64Array(32); this.Z = new Float64Array(32);
      this.mar = 0; // (rubber picked up by hot, sliding tyres, thrown into the arches)
    }
    // ---- once a car: its build (from r76Body: what it is built of) ----
    car(s) {
      const sr = this.sr, R = [], h = s.seed || 0.5, hs = k => { const x = Math.sin(h * 917.3 + k * 12.9898) * 43758.5453; return x - Math.floor(x); }; // (the car's own draw of each small difference)
      // [mount Hz, damping, play m, back off the stop, loudness, modes, air, structure, pan]
      if (s.guard > 0) R.push([22 + 6 * hs(1), 0.15, 0.0006, 0.3, s.guard > 1 ? 0.5 : 0.32, 'plate', 0.7, 0.8, 0]);
      if (!s.fm) R.push([12 + 3 * hs(2), 0.12, 0.002, 0.4, 0.3, 'exh', 0.7, 0.4, -0.2]);
      if (!s.fm) { R.push([85 + 30 * hs(3), 0.05, 0.0003, 0.5, 0.18, 'shield', 0.6, 0.6, -0.1]); this.shF = 80 + 50 * hs(4); this.sh = R.length - 1; } else this.sh = null;
      R.push(s.trim ? [45 + 10 * hs(5), 0.12, 0.0002, 0.4, 0.2, 'trim', 0.15, 1, 0.5] : [40 + 8 * hs(5), 0.1, 0.00025, 0.5, 0.28, 'panel', 0.25, 1, 0.55]);
      if (!s.trim) R.push([38 + 8 * hs(6), 0.1, 0.00025, 0.5, 0.24, 'panel', 0.25, 1, -0.55]);
      R.push([55 + 10 * hs(7), 0.08, 0.0002, 0.6, 0.12, 'clip', 0.15, 1, 0.3 - 0.6 * hs(8)]);
      if (s.spare > 0 && !s.fm) R.push([9 + 2 * hs(9), 0.3, 0.005, 0.2, 0.5, 'spare', 0.2, 1, 0]);
      if (!s.road && !s.fm) R.push([14 + 3 * hs(10), 0.2, 0.0025, 0.3, 0.22, 'kit', 0.1, 1, -0.3]);
      R.push([18 + 4 * hs(11), 0.1, 0.002, 0.4, 0, 'loose', 0.8, 0.5, hs(12) < 0.5 ? 0.5 : -0.5]); this.loose = R.length - 1;
      this.R = R.map(d => new Rat76(d, sr));
      // the discs' squeal: each corner's mode (by the disc's size), how readily its pads lock onto it, how fast it grows
      for (let i = 0; i < 4; i++) { const q = this.C[i].sq, d = i < 2 ? s.dF || 0.3 : s.dR || 0.28, k = (Math.pow(hs(20 + i), 1.6) * SQM76.length) | 0; // (the lower modes the commoner)
        q.f = SQM76[k] * 0.3 / d * (0.98 + 0.04 * hs(30 + i)); q.prop = 0.12 + 0.88 * Math.pow(hs(40 + (i < 2 ? 0 : 1)), 3); q.sig = 6 + 16 * hs(50 + i); // (most pads seldom squeal; a few readily)
        const t = this.C[i].ty; t.fb = 1080 * (1 + 0.1 * (hs(60 + i) - 0.5)) * (i < 2 ? 1 : 0.96); t.f = t.fb; }
      // the stones' targets (cumulative shares: bare steel, the plastic or composite liners, a small part pinging, the
      // composite underbody; the rest the skid plate or the floor's ringing parts) - stones on bare steel ping high, on a
      // fibre liner they thud low (as wheel-arch liners are made to do)
      this.T = s.fm ? [0.1, 0.2, 0.35, 0.9] : s.road ? [0.3, 0.62, 0.74, 0.74] : s.guard > 1 ? [0.14, 0.44, 0.52, 0.7] : [0.25, 0.55, 0.65, 0.7];
      this.bind = hs(80) < 0.2 + 0.5 * (s.age || 0.3); // (its struts' top bearings binding: a worn or dirty bearing)
      this.whF = [56 + 8 * hs(70), 74 + 10 * hs(71)]; this.whV = [27 + 6 * hs(72), 36 + 8 * hs(73)];
      this.postF = 0.21 / 0.012; this.scpF = 140 + 50 * hs(74); this.scpV = this.scpF * 0.08 / 0.4; // (a roof scoop: its mouth's shear layer locks on near U = f L / 0.4)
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
      const B = P.b76 || {}, v = e.v, on = e.on, ins = e.ins, wet = H.wetK, rough = Math.max(0, e.rough), r = () => H.rnd();
      // the shell's shaking (m/s2): the body's own heave as the game has it, the road's harshness through the bushes, and
      // the jolts of this moment's knocks ringing down (at some 15 Hz, over 60 ms)
      const harsh = 5 * rough * Math.sqrt(sm(1, 25, v) * Math.min(v, 45) / 15) * on, heave = 0.6 * Math.min(30, e.shake) * on;
      const ns = (a, y) => { const x = (r() * 2 - 1) * 1.732, o = a[0] * y[0] - a[1] * y[1] + a[2] * x; y[1] = y[0]; y[0] = o; return o; };
      this.jph += 15 * dt; this.jolt *= Math.exp(-dt / 0.06); const A = heave * ns(this.aL, this.yL) + harsh * ns(this.aH, this.yH) + this.jolt * sn(this.jph); this.shA = A;
      // ---- the loose parts, each on its mount ----
      const dmg = clamp(B.dmg || 0, 0, 1); if (this.R[this.loose]) this.R[this.loose].k = 0.5 * dmg;
      for (let q = 0; q < this.R.length; q++) { const R = this.R[q]; if (!(R.k > 0)) continue; const w = R.w, g = R.g * (q === this.loose ? 1 + 2 * dmg : 1);
        const a = -w * w * R.x - 2 * R.z * w * R.v - A; R.v += a * dt; R.x += R.v * dt;
        if (R.x > g || R.x < -g) { const vi = Math.abs(R.v); R.x = R.x > 0 ? g : -g; R.v = -R.e * R.v; if (vi > 0.002) R.md.hit((r() * n) | 0, R.k * Math.min(1.5, vi * 6) * on); } }
      // the heat shield driven by the engine's firing: buzzing against its clamps when near its own pitch and pulling
      if (this.sh != null && B.rpm > 400 && B.run) { const fe = B.rpm / 60 * (s.cyl || 4) / 2, x = fe / this.shF, R0 = 1 / Math.sqrt((1 - x * x) * (1 - x * x) + 0.0144 * x * x); this.buzzD = clamp((0.25 + 0.75 * clamp(B.thr || 0, 0, 1)) * R0 / 8.3 - 0.45, 0, 1); this.shFe = fe; } else this.buzzD = 0;
      // ---- each corner ----
      const play = 0.35 + 0.65 * clamp(s.age || 0.3, 0, 1);
      for (let i = 0; i < 4; i++) { const W = H.W[i], C = this.C[i], t = W.tg, ld = Math.sqrt(clamp(W.ld, 0, 3)), won = W.on, vs = Math.abs(W.dv), front = i < 2;
        // stick-slip in the bushes and joints: only while the arm swings slowly (faster, the contact slides smoothly)
        const winB = sm(0.05, 0.08, vs) * (1 - sm(0.25, 0.4, vs)) * (W.dv > 0 ? 1 : 0.01), // (a bush squeaks turning one way, under the higher load: as a link recorded squeaking once a bounce)
           winR = sm(0.008, 0.04, vs) * (1 - sm(0.3, 0.6, vs)), dry = 1 - 0.7 * wet;
        C.bush.rate = 700 + 5000 * vs; C.bush.amp = winB * ld * (1 - (s.rose || 0)) * (0.0006 + 0.0012 * (s.age || 0.3)) * dry * on * won; C.bush.jit = 0.5;
        C.rose.rate = 12 + 260 * vs; C.rose.amp = winR * ld * (s.rose || 0) * 0.008 * on * won; C.rose.jit = 0.8;
        C.perch.rate = 6 + 90 * vs; C.perch.amp = sm(0.02, 0.08, vs) * (1 - sm(0.5, 1, vs)) * ld * 0.006 * (s.road ? 1 : 0.6) * dry * on * won; C.perch.jit = 1;
        // free play taken up: the axle's lateral force reversing (arms, ball joints), the steering reversing (tie rods)
        const fy = t.fy || 0; C.fyR += ((fy - C.fyL) / dt - C.fyR) * Math.min(1, dt / 0.03); C.fyL = fy;
        if (Math.abs(fy) > 0.08) { if (fy * C.fyA < 0 && Math.abs(C.fyR) > 1 && won > 0.5) this.pend.push([0.004 * r() + (front ? 0 : 0.03), 'joint', i, clamp(Math.abs(C.fyR) / 6, 0.15, 1) * play]); C.fyA = fy; }
        const dl = t.dl || 0, ddl = dl - C.dl; C.dl = dl;
        if (front) { if (i === 0) { this.stR += (ddl / dt - this.stR) * Math.min(1, dt / 0.03); const sv = this.stR; if (Math.abs(sv) > 0.25) { if (sv * this.stA < 0 && Math.abs(this.stA) > 0.8 && v > 3) { const k = 0.35 * play * clamp(Math.abs(this.stA) / 3, 0, 1); this.pend.push([0.002 * r(), 'joint', 0, k], [0.002 * r(), 'joint', 1, k]); } this.stA = sv; } }
          // a strut's spring wound up in its top bearing by the steering; the road's shaking lets the bearing creep round,
          // and when the wind-up beats the bearing's grip it lets go with a pop
          if (s.strut && this.bind) { C.wind += ddl; C.wind *= Math.exp(-dt * (0.15 + 5 * rough * sm(2, 15, v) + 0.5 * sm(5, 25, v)));
            if (Math.abs(C.wind) > C.brk) { this.pend.push([0, 'pop', i, clamp(Math.abs(C.wind) / 0.25, 0.3, 1.3) * (0.6 + 0.4 * ld)]); C.wind = 0; C.brk = 0.1 + 0.25 * r(); } } }
        // the spring's end shifting on its seat when the corner's load jumps (a sudden lateral load transfer)
        C.ldR += ((W.ld - C.ld) / dt - C.ldR) * Math.min(1, dt / 0.05); C.ld = W.ld; C.popT -= dt; if (Math.abs(C.ldR) > 7 && won > 0.5 && C.popT <= 0) { C.popT = 0.4; if (r() < 0.3) this.pend.push([0, 'pop', i, 0.3 * clamp(Math.abs(C.ldR) / 14, 0, 1)]); }
        // the damper: chuckle when the shaft turns over sharply on a small bump
        const dv = W.dv; C.dvR += ((dv - C.dvL) / dt - C.dvR) * Math.min(1, dt / 0.03); C.dvL = dv; C.dmT -= dt;
        if (Math.abs(dv) > 0.05) { if (dv * C.dvP < 0 && Math.abs(C.dvR) > 8 && won > 0.5 && C.dmT <= 0) { C.dmT = 0.06; this.pend.push([0, 'dmp', i, clamp(Math.abs(C.dvR) / 40, 0.1, 1) * (0.4 + 0.6 * play)]); } C.dvP = dv; }
        C.cav = vs > 1.3 ? (vs - 1.3) * 300 : 0;
        // the brake: its squeal (light pressure, a slow wheel, cold pads), grown and dying
        const q = C.sq, bp = t.bp || 0, bt = t.bt == null ? 300 : t.bt, vr = W.vr;
        const cP = sm(0.015, 0.06, bp) * (1 - sm(0.18, 0.42, bp)), cV = sm(0.12, 0.6, vr) * (1 - sm(5, 13, vr)), cT = s.race ? 1 - sm(110, 260, bt) : 0.45 - 0.25 * sm(80, 250, bt);
        const cond = cP * cV * cT * q.prop * (1 - 0.85 * sm(0.3, 0.8, wet)) * on;
        if (cond > 0.18) q.a += (q.sig * q.a * (1 - q.a / (0.05 + 0.95 * cond)) + 0.002) * dt; else q.a *= Math.exp(-dt * 14);
        q.a = clamp(q.a, 0, 1); q.rv += vr / (TAU * 0.31) * dt; q.flT -= dt; if (q.flT <= 0) { q.flT = 0.06 + 0.12 * r(); q.fl = (r() - 0.5) * 0.8; }
        q.pw = q.pw * Math.exp(-dt / 0.4) + (r() - 0.5) * 0.0011; q.fT = q.f * (1 - 0.00006 * clamp(bt - 50, 0, 600)) * (1 + clamp(q.pw, -0.006, 0.006) + 0.0015 * sn(q.rv + 0.25));
        // a stone caught between the disc and its shield (loose ground), grinding till it is thrown out
        if (q.st > 0) q.st -= dt * (0.3 + 0.03 * vr + 2 * bp);
        else if (won > 0.5 && W.wt[2] > 0.5 && vr > 3 && r() < dt * 0.0008 * (front ? 1.3 : 0.7) * sm(3, 20, vr)) q.st = 2 + 14 * r() * r();
        // the tyre's squeal (see wheelCtl: how much this tyre slides or spins on a hard surface, or is locked)
        const ty = C.ty, sq = clamp((W.sq76 || 0) + 0.8 * (W.lk76 || 0), 0, 1); ty.a = sq * 0.55 * (1 - 0.75 * wet) * 0.3;
        if (ty.a > 1e-5 || ty.g > 1e-5) { const ka = Math.exp(-dt / 0.09), kb = Math.exp(-dt / 0.12); ty.wf = ty.wf * ka + Math.sqrt(1 - ka * ka) * (r() * 2 - 1) * 1.732; ty.wa = ty.wa * kb + Math.sqrt(1 - kb * kb) * (r() * 2 - 1) * 1.732;
          const lk = W.lk76 || 0; ty.fT = ty.fb * (1 + 0.05 * (W.sq76 || 0) + 0.12 * lk) * (1 + 0.04 * ty.wf * (1 - 0.6 * lk)); ty.nb.set('bp', ty.fT | 0, 3.2, sr); }
      }
      // the anti-roll bar's drop links: the body's roll turning over (each axle: left against right)
      for (let ax = 0; ax < 2; ax++) { const rl = H.W[2 * ax].dv - H.W[2 * ax + 1].dv; this.rollR[ax] += ((rl - this.rollL[ax]) / dt - this.rollR[ax]) * Math.min(1, dt / 0.03); this.rollL[ax] = rl;
        if (Math.abs(rl) > 0.1) { if (rl * this.rollP[ax] < 0 && Math.abs(this.rollR[ax]) > 10 && v > 2) this.pend.push([0.003 * r(), 'link', 2 * ax + (r() < 0.5 ? 0 : 1), 0.3 * play * clamp(Math.abs(this.rollR[ax]) / 40, 0.15, 1)]); this.rollP[ax] = rl; } }
      // ---- the shell twisting: its welds and the cage's mounts creaking ----
      const tw = B.tw || 0; if (this.twP == null) this.twP = tw; const twr = (tw - this.twP) / dt; this.twP = tw; this.twR += (twr - this.twR) * Math.min(1, dt / 0.04);
      const atr = Math.abs(this.twR); this.seam.rate = 4 + 10 * Math.min(atr, 2.5); this.seam.amp = sm(0.12, 0.6, atr) * (0.25 + Math.min(1, Math.abs(tw))) * (0.004 + 0.006 * (s.age || 0.3) + 0.004 * dmg) * (s.cage ? 1.1 : 0.8) * on;
      // ---- the brakes' rasp (the pads on the discs) and a caught stone's grind, for the car (the loudest corner) ----
      let ra = 0, rv = 0, gA = 0, gP = 0, gv = 0;
      for (let i = 0; i < 4; i++) { const W = H.W[i], t = W.tg, bp = t.bp || 0, x = Math.sqrt(bp * Math.min(W.vr, 30) / 30) * (s.race ? 1 - 0.6 * sm(150, 400, t.bt == null ? 300 : t.bt) : 0.4); if (x > ra) { ra = x; rv = W.vr; }
        const q = this.C[i].sq; if (q.st > 0) { const g = Math.sqrt(clamp(W.vr / 12, 0, 2)); if (g > gA) { gA = g; gP = W.pan; gv = W.vr; } } }
      this.raspA = ra * 0.005 * on; this.raspRv = rv; if (this.raspA > 1e-6) this.rasp.set('bp', (2600 + 60 * Math.min(rv, 30)) | 0, 0.7, sr);
      this.grA = gA * 0.16 * on; this.grP = gP; this.grV = gv;
      // ---- the dampers' remote reservoirs (the rally cars'): the oil and gas pushed through on the big compressions ----
      let wq = 0; if (!s.road && !s.fm) for (let i = 0; i < 4; i++) wq += Math.max(0, H.W[i].dv - 0.3); this.whA = Math.min(2, wq) * 0.004 * on;
      // ---- the air's parts ----
      const U = v, q2 = (U / 40) * (U / 40), sp = Math.pow(Math.max(U, 0) / 40, 2.5);
      this.wTEA = (s.wing || 0) * sp * 0.06 * on; if (this.wTEA > 1e-6) this.wTE.set('bp', clamp(1100 * U / 30, 300, 4000) | 0, 0.6, sr);
      this.postA = (s.wing > 0.05 ? 1 : 0) * Math.pow(U / 40, 3) * 0.005 * on; this.postF = 0.21 * U / 0.012; if (this.postA > 1e-6) this.post.set('bp', clamp(this.postF, 100, 6000) | 0, 12, sr);
      this.canA = (s.canard || 0) * sp * 0.004 * on; if (this.canA > 1e-6) this.can.set('bp', clamp(2400 * U / 30, 600, 7000) | 0, 0.8, sr);
      { const x = (U - this.scpV) / 5, lock = Math.exp(-x * x); this.scpA = (s.scoop || 0) * q2 * (0.06 + 0.94 * lock) * 0.11 * ins * on; if (this.scpA > 1e-6) this.scp.set('bp', this.scpF | 0, 9, sr); }
      this.mirA = (s.mirror || 0) * q2 * 0.05 * ins * (1 - 0.6 * e.op) * on; this.mirF = 0.2 * U / 0.13;
      { const k0 = (U - this.whV[0]) / 4, k1 = (U - this.whV[1]) / 5; this.whK = (s.road ? 1 : 0.6) * Math.max(Math.exp(-k0 * k0), 0.8 * Math.exp(-k1 * k1)); }
      // rubber picked up by hot, sliding tyres (a tarmac stage's), thrown into the arches a while after
      { let sl = 0; for (let i = 0; i < 4; i++) { const W = H.W[i]; sl += (W.wt[1] + W.wt[5]) * (W.sq76 || 0); } this.mar = this.mar * Math.exp(-dt / 25) + sl * dt * 0.12; }
      // ---- what was set off for this block: now or after its delay ----
      for (let k = this.pend.length - 1; k >= 0; k--) { const p = this.pend[k]; p[0] -= dt; if (p[0] > 0) continue; this.pend.splice(k, 1); this.fire(p[1], p[2], p[3], n); }
    }
    fire(k, i, a, n) {
      const H = this.H, C = this.C[i], W = H.W[i], r = () => H.rnd(), j = (r() * n) | 0;
      if (k === 'joint') { C.joint.hit(j, 0.09 * a); this.jolt += 2 * a; }
      else if (k === 'link') C.joint.hit(j, 0.05 * a);
      else if (k === 'dmp') C.dmp.hit(j, 0.05 * a);
      else if (k === 'pop') { C.spring.hit(j, 0.05 * a); C.joint.hit(j, 0.03 * a); H.tick(2600 + 2000 * r(), 1.3, 0.05 * a, 0.004, W.pan, 0.5, 1); this.jolt += 3 * a; }
    }
    // ---- a block's sound ----
    run(m) {
      const H = this.H, s = this.s; if (!s || !this.on) return; const sr = this.sr, AL = H.AL, AR = H.AR, SL = H.SL, SR = H.SR, N = H.N, Y = this.Y, Z = this.Z;
      // each corner: its contacts and knocks (through the structure, a little through the air), its dampers' noises, its
      // brake's squeal and its tyre's
      for (let i = 0; i < 4; i++) { const C = this.C[i], W = H.W[i], gl = W.gl, gr = W.gr; Y.fill(0, 0, m);
        C.bush.gen(H, m); C.rose.gen(H, m); C.perch.gen(H, m);
        let any = C.bush.md.run(Y, m); any = C.rose.md.run(Y, m) || any; any = C.perch.md.run(Y, m) || any; any = C.joint.run(Y, m) || any; any = C.dmp.run(Y, m) || any; any = C.spring.run(Y, m) || any;
        if (C.cav > 0) { H.uni(H.U, m); const p = C.cav / sr; for (let j = 0; j < m; j++) if (H.U[j] < p) { H.j0 = j; H.tick(3500 + 2500 * H.rnd(), 2, 0.006, 0.0015, W.pan, 0.3, 1); } H.j0 = 0; }
        if (any) for (let j = 0; j < m; j++) { const y = Y[j]; AL[j] += y * gl * 0.25; AR[j] += y * gr * 0.25; SL[j] += y * gl; SR[j] += y * gr; }
        // the squeal of the disc: its mode and two harmonics, waxing and waning once a turn and fluttering
        const q = C.sq; if (q.a > 1e-4 || q.g > 1e-5) {
          let ph = q.ph, g = q.g; const f = q.fT, inc = f / sr, kg = 1 - Math.exp(-1 / (0.01 * sr)), rv = q.rv, am = (1 - 0.42 * (0.5 + 0.5 * sn(rv))) * Math.pow(10, q.fl * 7.5 / 20), gT = q.a * 0.04 * am;
          for (let j = 0; j < m; j++) { ph += inc; if (ph >= 1) ph -= 1; g += (gT - g) * kg; const y = (sn(ph) + 0.056 * sn(2 * ph) + 0.016 * sn(3 * ph)) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.45; SR[j] += y * gr * 0.45; }
          q.ph = ph; q.g = g; }
        // the tyre's squeal: its tone and two harmonics, and noise in a band on the tone (so it stands some 21 dB over its
        // surroundings, as recorded), its pitch and level wandering
        const t = C.ty; if (t.a > 1e-5 || t.g > 1e-5) {
          H.noise(N, m); t.nb.proc(N, Z, m); let ph = t.ph, g = t.g, f = t.f; const fT = t.fT, kf = 1 - Math.exp(-1 / (0.04 * sr)), kg = 1 - Math.exp(-1 / (0.03 * sr)), gT = t.a * Math.pow(10, 4 * t.wa / 20);
          for (let j = 0; j < m; j++) { f += (fT - f) * kf; ph += f / sr; if (ph >= 1) ph -= 1; g += (gT - g) * kg; const y = ((sn(ph) + 0.25 * sn(2 * ph) + 0.035 * sn(3 * ph)) * 0.42 + Z[j] * 1.35) * g; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.55; SR[j] += y * gr * 0.55; }
          t.ph = ph; t.g = g; t.f = f; }
      }
      // the shell's creaks (through the structure: the cabin hears them, outside barely)
      this.seam.gen(H, m); Y.fill(0, 0, m); if (this.seam.md.run(Y, m)) for (let j = 0; j < m; j++) { const y = Y[j]; SL[j] += y; SR[j] += y; AL[j] += y * 0.15; AR[j] += y * 0.15; }
      // the loose parts' knocks, and the heat shield's buzz
      if (this.sh != null && this.buzzD > 0) { const R = this.R[this.sh], dp = this.shFe / sr; let ph = this.shPh; for (let j = 0; j < m; j++) { ph += dp; if (ph >= 1) { ph -= 1; R.md.hit(j, this.buzzD * 0.06 * (0.7 + 0.6 * H.rnd())); } } this.shPh = ph; }
      for (let q = 0; q < this.R.length; q++) { const R = this.R[q], RY = R.Y; RY.fill(0, 0, m); if (!R.md.run(RY, m)) continue; const ka = R.ka, ks = R.ks, gl = R.gl, gr = R.gr; for (let j = 0; j < m; j++) { const y = RY[j]; AL[j] += y * gl * ka; AR[j] += y * gr * ka; SL[j] += y * gl * ks; SR[j] += y * gr * ks; } }
      // the brakes' rasp (its strength jumping a little, once a turn), a caught stone's grind, the reservoirs' whoosh
      if (this.raspA > 1e-6) { H.noise(N, m); this.rasp.proc(N, Z, m); let rv = this.raspPh; const inc = this.raspRv / (TAU * 0.31) / sr, a = this.raspA; for (let j = 0; j < m; j++) { rv += inc; const y = Z[j] * a * (0.75 + 0.25 * sn(rv)); AL[j] += y; AR[j] += y; SL[j] += y * 0.5; SR[j] += y * 0.5; } this.raspPh = rv - Math.floor(rv); }
      if (this.grA > 1e-6) { H.noise(N, m); this.grnd.proc(N, Z, m); let rv = this.grRev; const inc = this.grV / (TAU * 0.31) / sr, a = this.grA, p = clamp(this.grP, -1, 1), gl = Math.sqrt((1 + p) / 2), gr = Math.sqrt((1 - p) / 2);
        for (let j = 0; j < m; j++) { rv += inc; const x = rv - Math.floor(rv), k = 0.55 + 0.45 * Math.exp(-((x - 0.5) * (x - 0.5)) / 0.01), y = Math.tanh(Z[j] * 3) * a * k; AL[j] += y * gl; AR[j] += y * gr; SL[j] += y * gl * 0.6; SR[j] += y * gr * 0.6; } this.grRev = rv - Math.floor(rv); }
      if (this.whA > 1e-6) { H.noise(N, m); this.whoosh.proc(N, Z, m); const a = this.whA; for (let j = 0; j < m; j++) { const y = Z[j] * a; SL[j] += y; SR[j] += y; AL[j] += y * 0.3; AR[j] += y * 0.3; } }
      // the air's parts: the wing's trailing edge and its posts, the dive planes (outside, and through the shell), a roof
      // scoop's hum and the mirrors' wake on the glass (in the cabin)
      if (this.wTEA > 1e-6 || this.canA > 1e-6 || this.postA > 1e-6) { H.noise(N, m); Y.fill(0, 0, m);
        if (this.wTEA > 1e-6) this.wTE.add(N, Y, m, this.wTEA); if (this.canA > 1e-6) this.can.add(N, Y, m, this.canA);
        if (this.postA > 1e-6) { this.post.add(N, Y, m, this.postA * 2.5); let ph = this.postPh; const inc = this.postF / sr, a = this.postA; for (let j = 0; j < m; j++) { ph += inc; if (ph >= 1) ph -= 1; Y[j] += sn(ph) * a; } this.postPh = ph; }
        for (let j = 0; j < m; j++) { const y = Y[j]; AL[j] += y; AR[j] += y; } }
      if (this.scpA > 1e-6) { H.noise(N, m); this.scp.proc(N, Z, m); const a = this.scpA * 3; for (let j = 0; j < m; j++) { const y = Z[j] * a; SL[j] += y; SR[j] += y; } }
      if (this.mirA > 1e-6) { H.noise(N, m); let lo = this.mirLo, ph = this.mirPh; const inc = this.mirF / sr, a = this.mirA; for (let j = 0; j < m; j++) { lo += (N[j] - lo) * 0.012; ph += inc; if (ph >= 1) ph -= 1; const y = lo * a * (0.6 + 0.4 * sn(ph)); SL[j] += y; SR[j] += y * 0.8; } this.mirLo = lo; this.mirPh = ph; }
      // rubber pick-up thrown into the arches
      if (this.mar > 0.05 && H.e.v > 8) { const p = Math.min(6, this.mar) * H.e.v * 0.02 / sr * m; if (H.rnd() < p) { const W = H.W[(H.rnd() * 4) | 0]; H.tick(900 + 700 * H.rnd(), 2, 0.012, 0.006, W.pan, 0.7, 0.8); } }
    }
    // a blow to the floor: the skid plate's (or the floor's) bong, and the shell jolted
    belly(v, pan) { const k = clamp(v / 8, 0.1, 1.5), R = this.R[0]; if (R && this.s && this.s.guard > 0) R.md.hit(0, 0.9 * k); this.jolt = Math.min(80, this.jolt + 8 * k); }
    // a scrape along the floor: the plate struck again and again as it catches
    scrapeHit(k) { const R = this.R[0]; if (R && this.s && this.s.guard > 0) R.md.hit((this.H.rnd() * 32) | 0, 0.12 * k * (0.4 + this.H.rnd())); }
    // the rehearsal (see ChassisDSP.warm): every path once
    rehearse(k) {
      const ph = k % 40; if (ph === 3) this.pend.push([0, 'joint', 0, 0.8], [0, 'pop', 1, 0.8], [0, 'dmp', 2, 0.8], [0, 'link', 3, 0.6]);
      if (!this.s) return; if (ph === 5) { for (const C of this.C) C.sq.a = 0.5; this.C[0].sq.st = 0.4; this.mar = 2; this.belly(6, 0); this.scrapeHit(1); }
      if (ph === 25) for (const C of this.C) { C.sq.a = 0; C.sq.st = 0; }
    }
    calm() {
      for (const C of this.C) { for (const k of ['bush', 'rose', 'perch']) { C[k].md.rest(); C[k].ph = 0; } for (const k of ['joint', 'dmp', 'spring']) C[k].rest(); C.dl = 0; C.wind = 0; C.ld = 1; C.ldR = 0; C.popT = 0; C.dmT = 0; C.fyA = 0; C.fyL = 0; C.fyR = 0; C.dvP = 0; C.dvL = 0; C.dvR = 0; C.cav = 0;
        const q = C.sq; q.a = 0; q.g = 0; q.ph = 0; q.st = 0; q.rv = 0; q.pw = 0; q.fT = q.f; const t = C.ty; t.g = 0; t.a = 0; t.ph = 0; t.wf = 0; t.wa = 0; t.f = t.fb; t.fT = t.fb; }
      this.seam.md.rest(); this.seam.ph = 0; for (const R of this.R) { R.md.rest(); R.x = 0; R.v = 0; } this.pend.length = 0; this.jolt = 0; this.twP = null; this.twR = 0; this.rollP[0] = 0; this.rollP[1] = 0; this.rollL[0] = 0; this.rollL[1] = 0; this.rollR[0] = 0; this.rollR[1] = 0; this.stR = 0; this.stA = 0; this.mar = 0; this.buzzD = 0;
      this.raspA = 0; this.raspPh = 0; this.grA = 0; this.grRev = 0; this.whA = 0; this.wTEA = 0; this.postA = 0; this.canA = 0; this.scpA = 0; this.mirA = 0; this.mirLo = 0; this.yL.fill(0); this.yH.fill(0);
      this.s = null; delete this.H.P.b76s; delete this.H.P.b76; // (the rehearsal's car forgotten: the game's own comes with its first frame)
    }
  }
