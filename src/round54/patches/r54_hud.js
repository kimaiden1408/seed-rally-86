// ==== THE SIM HUD (round 54) ====
// One set of instruments for every kind of event, laid out as the sim racing dashboards are. At the top left the timing:
// the place, the lap (or how far along the stage), the clock, the running delta with its bar, the sectors or the
// splits, the last, best and predicted laps, the gaps to the cars just ahead and behind, the flags and what else the
// event has to say. At the top right the field, each with its gap in seconds. At the bottom the car: shift lights over
// the gear, the speed and the revs, the pedals, the tyres (each one's tread temperature against its compound's window,
// its pressure, its wear, its brake's temperature), the assists on and acting, the lamps, the engine's temperature,
// the boost and the warnings. Every figure is the game's own - the physics' (the car, its tyres and brakes, the
// assists' outputs), the timing's and the race's - shown as it is. The classic instruments stay as a choice (Controls,
// Feel: HUD). The places of the panels are the classic ones' (see the HUD's style sheet), so they keep clear of the
// touch buttons and a phone's corners in every form of the screen.

// Gaps in seconds, as a sim's timing works them out: each car's clock at every 2 m of its run, the first time it got
// there (its trace), and between two cars the difference of their times at the last point both have passed - so a gap
// is how long ago the car ahead was where the one behind is now, whatever the two speeds. Cars are named by an id; m is
// how far along its run a car is (its laps, and a there-and-back's way back, included), t its clock
const GAP_M = 2; // (the road's own spacing: with the marks further apart, a car that crawled or stopped between two of them put a gap out by much of the time it stood there)
const Gaps = {
  T: new Map(),
  clear() { this.T.clear(); },
  put(id, m, t) {
    if (!(m === m) || !(t === t) || m < 0) return; let R = this.T.get(id);
    if (!R) { R = { a: new Float32Array(4096).fill(NaN), m, t, m0: m, t0: t }; this.T.set(id, R); return; }
    if (m <= R.m0 + 1e-6 && t >= R.t) { R.m0 = m; R.t0 = t; } // (still where it was first seen - on the grid, behind the line: the time it left is the last time it was there)
    if (t < R.t - 1e-6) { const a = R.a; for (let k = 0; k < a.length; k++) if (a[k] > t) a[k] = NaN; if (R.t0 > t) { R.m0 = m; R.t0 = t; } } // (the clock gone back - a flashback: what came after it unsaid)
    else if (m > R.m && t > R.t) { const k0 = Math.floor(R.m / GAP_M) + 1, k1 = Math.floor(m / GAP_M);
      if (k1 >= R.a.length) { let n = R.a.length; while (n <= k1) n *= 2; const b = new Float32Array(n).fill(NaN); b.set(R.a); R.a = b; }
      for (let k = Math.max(0, k0); k <= k1; k++) if (!(R.a[k] === R.a[k])) R.a[k] = R.t + (t - R.t) * (k * GAP_M - R.m) / (m - R.m); }
    R.m = m; R.t = t;
  },
  // a car's clock as it got to x: null where it has not been
  at(id, x) {
    const R = this.T.get(id); if (!R) return null; if (x > R.m + 1e-6) return null; if (x >= R.m - 1e-6) return R.t; if (x <= R.m0) return R.t0;
    const f = x / GAP_M, k = Math.floor(f), A = R.a; let ta = A[k], xa = k * GAP_M, tb = A[k + 1], xb = (k + 1) * GAP_M;
    if (!(ta === ta)) { ta = R.t0; xa = R.m0; } if (!(tb === tb) || xb > R.m) { tb = R.t; xb = R.m; }
    return xb > xa + 1e-9 ? ta + (tb - ta) * (x - xa) / (xb - xa) : ta;
  },
  // the gap of car b to car a (s): positive with b behind a
  gap(a, b) { const A = this.T.get(a), B = this.T.get(b); if (!A || !B) return null; const x = Math.min(A.m, B.m), ta = this.at(a, x), tb = this.at(b, x); return ta == null || tb == null ? null : tb - ta; },
  m(id) { const R = this.T.get(id); return R ? R.m : null; }
};

const now5 = () => performance.now();
// the best revs to change up at from gear g: where the next gear, at the same road speed, gives as much drive (the
// full-throttle curve times each gear's ratio), kept off the limiter; just short of the red line where the next gear never
// gives more, or there is no next gear
function shiftRpm(S, g) {
  const C = S._shRpm || (S._shRpm = []); if (C[g] != null) return C[g];
  const G = S.gears, rl = S.redline || 7000, top = 0.97 * rl; let r = top;
  if (G && g >= 1 && g < G.length && G[g - 1] > 0) { const k = G[g] / G[g - 1];
    for (let x = 0.5 * rl; x <= top; x += 20) if (engineCurve(S, x * k) * G[g] >= engineCurve(S, x) * G[g - 1]) { r = x; break; } }
  return (C[g] = r);
}

// The race as the instruments show it, the same way in every kind of event: { pos, of, rows (the field in order: p,
// name, me, gap to the leader (s), its text, team colour, best lap), ahead and behind (the cars either side and the
// time to them), ref (the running delta and what it is to), lap, laps, flag, info }. A race with friends (stages, a real
// road's laps or its way there and back, rallycross), a rallycross race against the game's drivers, a rally's stage
// against the other crews (their times at this point of it, from their own runs), a super special's duel. Worked out
// five times a second
const RaceInfo = {
  v: null, at: 0,
  get() { const now = performance.now(); if (now - this.at < 200 && this.v !== undefined) return this.v; this.at = now; try { this.v = this.make(); } catch (e) { this.v = null; } return this.v; },
  make() {
    if (!G.car || !G.T) return null;
    if (MP.game && (MP.phase === 'race' || MP.phase === 'done') && MP.F && MP.F.length) return this.mp();
    if (RX.on && RX.me && !MP.game) return this.rx();
    if (G.rally && Rally.cur && !Rally.cur.shake && Rally.cur.sim) return this.rally();
    if (Duel.on) return this.duel();
    return null;
  },
  you() { return I18N.text('You'); },
  // (the cars either side of the driver's place: the time from the one ahead back to the driver, and from the driver back
  // to the one behind)
  side(rows, i, gapOf) { const a = rows[i - 1], b = rows[i + 1]; return { ahead: a ? { name: a.name, s: gapOf(a, rows[i]) } : null, behind: b ? { name: b.name, s: gapOf(rows[i], b) } : null }; },
  mp() {
    const F = MP.F, rc = MP.rc || MP.cfg || {}, lead = F[0], i = Math.max(0, F.findIndex(f => f.me)), laps = RWLap.on;
    const off = f => -MP.startDelay(rc, f.k) + (rc.dl ? rc.dl[f.k] || 0 : 0); // (each driver's clock as the race classifies it: its own time with any handicap)
    const gap = (a, b) => { if (a.rt != null && b.rt != null) return b.rt - a.rt; const g = Gaps.gap(a.peer, b.peer); return g == null ? null : g + off(b) - off(a); };
    const lapL = laps ? RWLap.M * STEP : 0, LT = laps ? F.map(f => f.me ? RWLap.lt : RWLap.ltOf(f.peer)) : null;
    const ob = laps ? RWLap.ob : null;
    const rows = F.map((f, k) => { const r = { p: k + 1, name: f.me ? this.you() : f.name, me: !!f.me, team: f.team >= 0 ? MP_TEAMS[f.team].col : '', gap: k ? gap(lead, f) : 0, txt: '', out: false, best: null, bc: '' };
      if (laps) { const pb = RWLap.bestOf(RWLap.lapsOf(LT[k])); r.best = pb.t; r.bc = pb.t != null && ob && ob.t != null && pb.t <= ob.t + 5e-4 ? 'lp' : ''; r.lap = Math.min(RWLap.laps, Math.floor(LT[k].length / 3) + 1); }
      if (f.ko >= 0) { r.txt = I18N.say('hud|OUT') + ' S' + (f.ko + 1); r.out = true; }
      else if (f.ph === 'out' && f.rt == null) { r.txt = I18N.say('hud|OUT'); r.out = true; }
      else if (f.ph === 'gone' && f.rt == null) { r.txt = I18N.say('hud|LEFT'); r.out = true; }
      else if (f.ph === 'grid') r.txt = '—';
      else if (k === 0) r.txt = f.rt != null ? fmtT(f.rt) : laps ? I18N.say('hud|LAP') + ' ' + r.lap : I18N.say('hud|LEADER');
      else if (laps && lead.rt == null && lapL > 0 && lead.m - f.m >= lapL) r.txt = '+' + Math.floor((lead.m - f.m) / lapL) + ' L';
      else r.txt = r.gap == null ? '—' : '+' + r.gap.toFixed(laps || f.rt != null ? 3 : 1);
      return r; });
    const s = this.side(rows, i, (a, b) => gap(F[a.p - 1], F[b.p - 1]));
    // (the running delta: on a circuit to the driver's best lap; else to the leader, or the leader's to the car second)
    let ref = null; if (laps) { if (RWLap.d != null) ref = { d: RWLap.d, l: I18N.say('hud|BEST') }; }
    else if (i > 0 && rows[i].gap != null && !rows[i].out) ref = { d: rows[i].gap, l: I18N.say('hud|LEADER') };
    else if (i === 0 && rows[1] && rows[1].gap != null && !rows[1].out && F[0].rt == null) ref = { d: -rows[1].gap, l: 'P2' };
    return { pos: i + 1, of: F.length, rows, ahead: s.ahead, behind: s.behind, ref, flag: laps ? this.lapFlag() : null };
  },
  lapFlag() { const v = RWLap.view(); return v && !v.done && v.lap === v.laps && v.laps > 1 ? 'last' : null; },
  rx() {
    const O = RX.order(), me = RX.me, lead = O[0], L = RX.L, id = e => 'rx' + e.k, i = O.indexOf(me), laps = RX.cfg.laps;
    const gap = (a, b) => { if (a.fin != null && b.fin != null) return (b.fin + b.pen) - (a.fin + a.pen); return Gaps.gap(id(a), id(b)); };
    const rows = O.map((e, k) => { const r = { p: k + 1, name: e.me ? this.you() : e.name, me: !!e.me, team: '', gap: k ? gap(lead, e) : 0, txt: '', out: !!e.out, best: e.best, bc: '', j: e.jk.n < e.jk.need };
      if (e.out) r.txt = I18N.say('hud|OUT');
      else if (k === 0) r.txt = e.fin != null ? fmtT(e.fin + e.pen) : I18N.say('hud|LAP') + ' ' + clamp(e.cross, 1, laps);
      else if (lead.fin == null && lead.d - e.d >= L) r.txt = '+' + Math.floor((lead.d - e.d) / L) + ' L';
      else r.txt = r.gap == null ? '—' : '+' + r.gap.toFixed(e.fin != null ? 2 : 1);
      return r; });
    let bo = null; for (const e of O) if (e.best != null && (bo == null || e.best < bo)) bo = e.best; for (const r of rows) if (r.best != null && bo != null && r.best <= bo + 5e-4) r.bc = 'lp';
    const s = this.side(rows, i, (a, b) => gap(O[a.p - 1], O[b.p - 1])), jl = me.jk.need - me.jk.n;
    const flag = RX.ylw === 2 ? 'yy' : RX.ylw === 1 ? 'y' : RX.finOrder > 0 && me.fin == null ? 'chq' : me.cross >= laps && me.fin == null && laps > 1 ? 'last' : null;
    const info = me.fin != null ? '' : jl <= 0 ? I18N.say('hud|JOKER TAKEN') : I18N.say(jl > 1 ? 'hud|JOKER: {0} TO TAKE' : 'hud|JOKER TO TAKE', jl);
    return { pos: i + 1, of: O.length, rows, ahead: s.ahead, behind: s.behind, ref: SimHud.rxD != null ? { d: SimHud.rxD, l: I18N.say('hud|BEST') } : null, lap: clamp(me.cross || 1, 1, laps), laps, flag, info, infoHot: jl > 0 && me.cross >= laps, last: me.laps.length ? me.laps[me.laps.length - 1] : null, best: me.best };
  },
  rally() {
    const cur = Rally.cur, sim = cur.sim, st = Rally.st, k = G.prog - G.T.startIdx, my = G.time + G.penalty; if (k < 10) return { pos: null, of: null, rows: [], ref: null, info: this.rallyInfo(null) };
    const L = [{ i: 0, t: my }]; for (let j = 1; j < 16; j++) { const t = simAt(sim, j, k); if (t != null) L.push({ i: j, t }); }
    L.sort((a, b) => a.t - b.t); const i = L.findIndex(r => r.i === 0), t0 = L[0].t;
    const rows = L.map((r, n) => ({ p: n + 1, name: r.i ? surname(crewName(st, r.i)) : this.you(), me: !r.i, team: '', gap: r.t - t0, txt: n ? '+' + (r.t - t0).toFixed(1) : fmtT(r.t), out: false, best: null, bc: '' }));
    const s = this.side(rows, i, (a, b) => b.gap - a.gap), d = Rally.delta();
    return { pos: i + 1, of: L.length, rows, ahead: s.ahead, behind: s.behind, ref: d == null ? null : { d, l: G.lead ? surname(crewName(st, G.lead.i)) : I18N.say('hud|FASTEST') }, info: this.rallyInfo(L) };
  },
  // (the rally overall, live: each crew's total so far with its time at this point of the stage)
  rallyInfo(L) {
    const st = Rally.st, g = Rally.plan().stages[Rally.cur.s], s0 = lastDone(st), rows = standings(st, s0), name = g ? 'SS' + g.n : '';
    if (!L || s0 < 0) { const me = rows.find(r => r.i === 0); return name + (s0 >= 0 && me && me.pos ? ' · ' + I18N.say('hud|OVERALL') + ' P' + me.pos : ''); }
    const at = new Map(L.map(r => [r.i, r.t])), live = rows.filter(r => r.state === 'run' && at.has(r.i)).map(r => ({ i: r.i, t: r.tot + at.get(r.i) })).sort((a, b) => a.t - b.t), p = live.findIndex(r => r.i === 0);
    return p < 0 ? name : name + ' · ' + I18N.say('hud|OVERALL') + ' P' + (p + 1) + (p > 0 ? ' +' + (live[p].t - live[0].t).toFixed(1) : '');
  },
  duel() {
    const D = Duel, mm = Gaps.m('me'), dm = Gaps.m('duel'); if (mm == null || dm == null) return null;
    const dFin = D.finT, myFin = G.finished ? G.finT : null, meAhead = myFin != null && dFin != null ? myFin <= dFin : myFin != null ? true : dFin != null ? false : mm >= dm;
    const g = Gaps.gap(meAhead ? 'me' : 'duel', meAhead ? 'duel' : 'me'), you = { p: 1, name: this.you(), me: true, team: '', out: false, best: null, bc: '' }, him = { p: 1, name: I18N.text(D.name), me: false, team: '', out: false, best: null, bc: '' };
    const rows = meAhead ? [you, him] : [him, you]; rows[0].p = 1; rows[1].p = 2; rows[0].gap = 0; rows[1].gap = g; rows[0].txt = I18N.say('hud|LEADER'); rows[1].txt = g == null ? '—' : '+' + g.toFixed(2);
    return { pos: meAhead ? 1 : 2, of: 2, rows, ahead: meAhead ? null : { name: him.name, s: g }, behind: meAhead ? { name: him.name, s: g } : null, ref: g == null ? null : { d: meAhead ? -g : g, l: I18N.text(D.name) } };
  }
};

const SimHud = {
  built: false, on: false, lang: '', E: null, t5: 0, sk: '', rk: '', tk: '', ck: '', rxL: null, rxD: null,
  // the sim instruments chosen (the default), or the classic ones
  apply() { const h = $('#hud'); if (!h) return; this.on = !(Ctl.ok && Ctl.feel && Ctl.feel.hud === 'classic'); h.dataset.hud = this.on ? 'sim' : 'classic'; if (this.on) this.build(); this.sk = this.rk = this.tk = this.ck = ''; this.rxL = null; },
  build() {
    if (this.built) return; const hud = $('#hud'), clock = hud && hud.querySelector('.clock'), dash = hud && hud.querySelector('.dash'), ms = $('#mpStand'); if (!clock || !dash || !ms) return;
    this.built = true; this.css(); if (!dash.id) dash.id = 'dashC';
    const mk = (cls, html) => { const e = document.createElement('div'); e.className = cls; e.setAttribute('translate', 'no'); e.setAttribute('aria-hidden', 'true'); e.innerHTML = html; return e; };
    const T = mk('sim-t', '<div class="st-flag" hidden></div><div class="st-top"><div class="st-pos"><small data-l="POS"></small><b></b><i></i></div><div class="st-lap"><small data-l="LAP"></small><b></b><i></i></div></div>'
      + '<div class="st-prog"><i></i></div><div class="st-time"></div><div class="st-dbar"><span class="db"><i></i></span><b></b><small></small></div><div class="st-sec"><span></span><span></span><span></span><span></span></div>'
      + '<div class="st-rows"><div class="st-last"><small data-l="LAST"></small><b></b></div><div class="st-best"><small data-l="BEST"></small><b></b></div><div class="st-pred"><small data-l="PRED"></small><b></b></div></div>'
      + '<div class="st-gap"><div class="st-ah"><small data-l="AHEAD"></small><b></b><span></span></div><div class="st-bh"><small data-l="BEHIND"></small><b></b><span></span></div></div><div class="st-info"></div>');
    T.id = 'simT'; clock.prepend(T);
    const ty = '<div class="ty"><b></b><span class="tz"><u></u><u></u><u></u></span><small></small><s><i></i></s><em></em></div>';
    const D = mk('dash sim-d', '<div class="sd-led">' + '<i></i>'.repeat(15) + '</div><div class="sd-mid"><div class="sd-ty"><div class="sd-tyh"></div><div class="sd-tyg">' + ty.repeat(4) + '</div></div>'
      + '<div class="sd-ped"><span class="pb"><i></i></span><span class="pt"><i></i></span><span class="ph"><i></i></span></div>'
      + '<div class="sd-core"><div class="sd-spd"><b></b><small data-l="KM/H"></small></div><div class="sd-gear"></div><div class="sd-rpm"><b></b><small data-l="RPM"></small></div><div class="sd-rbar"><i></i><u></u></div></div></div>'
      + '<div class="sd-chips"><span class="c-abs">ABS</span><span class="c-tc">TC</span><span class="c-sc">SC</span><span class="c-str">STR</span><span class="c-da">DA</span><span class="c-lamps"></span><span class="c-eng"></span><span class="c-bst"><small data-l="BOOST"></small><i><u></u></i></span><span class="c-warn"></span></div>');
    D.id = 'simD'; dash.after(D);
    const lamps = $('#lamps'), cl = D.querySelector('.c-lamps'); if (lamps) for (const s of lamps.querySelectorAll('svg')) cl.append(s.cloneNode(true)); // (the telltales, drawn as on the classic dashboard)
    const S = mk('mpstand sim-s', ''); S.id = 'simS'; S.hidden = true; ms.after(S);
    const q = (r, s) => r.querySelector(s), qa = (r, s) => [...r.querySelectorAll(s)];
    this.E = { T, D, S, flag: q(T, '.st-flag'), pos: q(T, '.st-pos'), posV: q(T, '.st-pos b'), posN: q(T, '.st-pos i'), lap: q(T, '.st-lap'), lapL: q(T, '.st-lap small'), lapV: q(T, '.st-lap b'), lapN: q(T, '.st-lap i'),
      prog: q(T, '.st-prog'), progI: q(T, '.st-prog i'), time: q(T, '.st-time'), dbar: q(T, '.st-dbar'), dbI: q(T, '.st-dbar .db i'), dbV: q(T, '.st-dbar b'), dbL: q(T, '.st-dbar small'), sec: q(T, '.st-sec'), secs: qa(T, '.st-sec span'),
      rows: q(T, '.st-rows'), last: q(T, '.st-last b'), best: q(T, '.st-best b'), pred: q(T, '.st-pred'), predV: q(T, '.st-pred b'), gapB: q(T, '.st-gap'), ah: q(T, '.st-ah'), ahV: q(T, '.st-ah b'), ahN: q(T, '.st-ah span'), bh: q(T, '.st-bh'), bhV: q(T, '.st-bh b'), bhN: q(T, '.st-bh span'), info: q(T, '.st-info'),
      leds: qa(D, '.sd-led i'), tyH: q(D, '.sd-tyh'), tyB: q(D, '.sd-ty'), tys: qa(D, '.ty'), ped: q(D, '.sd-ped'), pb: q(D, '.pb'), pbI: q(D, '.pb i'), pt: q(D, '.pt'), ptI: q(D, '.pt i'), ph: q(D, '.ph'), phI: q(D, '.ph i'),
      spd: q(D, '.sd-spd b'), gear: q(D, '.sd-gear'), rpm: q(D, '.sd-rpm b'), rb: q(D, '.sd-rbar i'), rbU: q(D, '.sd-rbar u'), abs: q(D, '.c-abs'), tc: q(D, '.c-tc'), sc: q(D, '.c-sc'), str: q(D, '.c-str'), da: q(D, '.c-da'), lamps: q(D, '.c-lamps'), eng: q(D, '.c-eng'), bst: q(D, '.c-bst'), bstU: q(D, '.c-bst u'), warn: q(D, '.c-warn') };
    this.label();
  },
  // the panels' words in the game's language
  label() { const E = this.E; if (!E) return; this.lang = I18N.lang; for (const e of document.querySelectorAll('#simT [data-l], #simD [data-l]')) e.textContent = I18N.say('hud|' + e.dataset.l); this.sk = this.rk = ''; E.ek = E.ik = null; E.flag.__f = null; }, // (and the words written with the figures: written again)
  // (the running delta to the best lap of a rallycross race so far: each lap's time at every 2 m round it, every frame)
  rxTrace(me) {
    const L = this.rxL || (this.rxL = { lap: 0, t0: 0, cur: null, best: null, bt: null, k: -1, t: 0 }), n = Math.ceil(RX.L / GAP_M) + 2; this.rxD = null;
    if (me.cross !== L.lap) { if (L.cur && me.cross === L.lap + 1 && me.laps.length && me.lineT != null) { const lt = me.laps[me.laps.length - 1]; if (L.bt == null || lt < L.bt) { L.bt = lt; L.best = L.cur; } }
      L.lap = me.cross; L.t0 = me.lineT != null ? me.lineT : RX.t; L.cur = me.cross >= 1 ? new Float32Array(n).fill(NaN) : null; L.k = -1; }
    if (!L.cur || me.fin != null) return; const k = clamp(Math.floor(me.pos / GAP_M), 0, n - 1), t = RX.t - L.t0;
    if (k > L.k) { for (let q = Math.max(0, L.k + 1); q <= k; q++) if (!(L.cur[q] === L.cur[q])) L.cur[q] = L.k >= 0 && k > L.k ? L.t + (t - L.t) * (q - L.k) / (k - L.k) : t; L.k = k; L.t = t; }
    if (!L.best) return; const b = L.best[k]; if (b === b) this.rxD = t - b;
  },
  // each frame, from updateHud: the parts that change every frame now, the rest five times a second
  frame(sp) {
    if (!this.on) return; if (!this.built) { this.build(); if (!this.built) return; } if (this.lang !== I18N.lang) this.label();
    const c = G.car, S = G.phys || G.spec, E = this.E; if (!c || !S) return;
    // (the driver's own trace, every frame, for the gaps: in a race with friends by the race's clock, in a duel by the stage's)
    // (and every other car's, from where it is now: a place a quarter of a second old - the field's - put a gap out by as
    // long as the car behind takes to cover it)
    if (MP.game && MP.phase === 'race' && MP.F && G.state === 'run') { const me = MP.F.find(f => f.me), R = MP.raceNow(); if (me && R != null) { Gaps.put(me.peer, MP.myM(), R);
        for (const r of MP.rivals.values()) if (r.pose && (r.ph === 'run' || r.ph === 'fin') && MP.gr.includes(r.peer)) Gaps.put(r.peer, MP.along(r), R); } }
    else if (Duel.on && G.state === 'run') { Gaps.put('me', MP.myM(), G.time); }
    if (RX.on && RX.me && !MP.game) this.rxTrace(RX.me);
    this.dash(c, S, sp);
    setText(E.time, RWLap.on ? RWLap.timeTxt() : fmtT(G.finished ? G.finT : G.time + G.penalty));
    const now = performance.now(); if (now - this.t5 < 200) return; this.t5 = now;
    this.timing(c); this.car(c, S); this.field();
  },
  // ---- the dashboard: shift lights, gear, speed, revs, pedals, the assists, lamps, engine and boost ----
  dash(c, S, sp) {
    const E = this.E, rl = S.redline || 7000, g = c.gear, rpm = c.rpm || 0, nG = S.gears ? S.gears.length : 6, cvt = S.cvt && inp.auto !== false;
    const sh = g >= 1 && !cvt ? shiftRpm(S, Math.min(g, nG)) : 0.97 * rl, lo = 0.78 * sh, n = rpm <= lo ? 0 : Math.min(15, Math.ceil((rpm - lo) / Math.max(1, sh - lo) * 15));
    const shift = !cvt && g >= 1 && g < nG && rpm >= sh, lim = (c.limT || 0) > 0 || rpm >= 0.995 * rl, blink = (performance.now() % 160) < 80;
    const key = n + '|' + (shift ? 1 : 0) + (lim ? 1 : 0) + (blink ? 1 : 0);
    if (key !== E.ledK) { E.ledK = key; for (let k = 0; k < 15; k++) { const cl = (shift || lim) ? (blink ? (lim && !shift ? 'r' : 'b') : '') : k < n ? (k < 5 ? 'g' : k < 10 ? 'y' : 'r') : ''; if (E.leds[k].className !== cl) E.leds[k].className = cl; } }
    setText(E.spd, Math.round(sp * 3.6)); setText(E.rpm, Math.round(rpm));
    const gt = g === -1 ? 'R' : g === 0 ? 'N' : cvt ? 'D' : String(g); setText(E.gear, gt); const gc = g === -1 ? 'r' : g === 0 ? 'n' : shift ? 'sh' : ''; if (E.gear.className !== 'sd-gear ' + gc) E.gear.className = 'sd-gear ' + gc;
    setXf(E.rb, `scaleX(${clamp(rpm / rl, 0, 1).toFixed(3)})`); E.rb.classList.toggle('hot', rpm > sh); const ux = (clamp(sh / rl, 0, 1) * 100).toFixed(1) + '%'; if (E.rbU._x !== ux) { E.rbU._x = ux; E.rbU.style.left = ux; }
    // (the pedals as the driver works them; a bar turns colour while an assist takes some of it back: traction control the
    // power, ABS the brakes)
    const A = (G.run && G.run.as) || {}, rev = g === -1, thr = clamp(inp.throttle || 0, 0, 1), brk = clamp(inp.brake || 0, 0, 1), hb = inp.handbrake ? 1 : 0;
    setXf(E.ptI, `scaleY(${thr.toFixed(3)})`); setXf(E.pbI, `scaleY(${brk.toFixed(3)})`); setXf(E.phI, `scaleY(${hb})`);
    const tcAct = A.tc > 0 && HELP.thr < 0.97 && (rev ? brk : thr) > 0.05, absAct = A.abs > 0 && (HELP.brk < 0.97 || (HELP.brkR != null && HELP.brkR < 0.97)) && brk > 0.05, scAct = !!HELP.bwOn;
    E.pt.classList.toggle('cut', tcAct); E.pb.classList.toggle('cut', absAct);
    const chip = (e, on, act) => { const cl = act ? 'act' : on ? 'on' : ''; if (e.__c !== cl) { e.__c = cl; e.className = e.className.split(' ')[0] + (cl ? ' ' + cl : ''); } };
    chip(E.abs, A.abs > 0, absAct && blink); chip(E.tc, A.tc > 0, tcAct && blink); chip(E.sc, A.slide > 0 || A.esc > 0, scAct && blink); chip(E.str, A.csh > 0 || A.lock > 0, false); chip(E.da, A.da > 0, false);
    // (the boost: how much of its full boost the charger is making)
    if (S.boost && S.boost !== 'na') { if (E.bst.hidden) E.bst.hidden = false; setXf(E.bstU, `scaleX(${clamp(c.boost || 0, 0, 1).toFixed(3)})`); } else if (!E.bst.hidden) E.bst.hidden = true;
  },
  // ---- the car's state: the tyres and brakes, the lamps, the engine and its warnings (five times a second) ----
  car(c, S) {
    const E = this.E, TC = S.tyreC, ty = c.tyre, D = c.dmg;
    // (each tyre: its tread's temperature against the compound's window - cold, cool, in it, warm, hot, as its grip
    // falls away either side (see stepCar) - its pressure against the one it is set for, the tread left, its brake disc)
    const tcl = T => { if (!TC) return 2; const d = (T - TC.Topt) / TC.win; return d < -0.8 ? 0 : d < -0.35 ? 1 : d <= 0.25 ? 2 : d <= 0.7 ? 3 : 4; };
    const bcl = t => t < 120 ? 0 : t < 550 ? 2 : t < 700 ? 3 : 4;
    if (TC && ty) { if (E.tyB.hidden) E.tyB.hidden = false; setText(E.tyH, I18N.text(TC.name || ''));
      for (let i = 0; i < 4; i++) { const tw = ty[i], e = E.tys[i]; if (!tw) continue; const zs = e._z || (e._z = [...e.querySelectorAll('u')]), fl = D && D.w && D.w[i] && D.w[i].flat;
        setText(e.querySelector('b'), fl ? 'FLAT' : Math.round(tw.T) + '°'); setText(e.querySelector('small'), tw.p.toFixed(2));
        const cl = 'ty c' + tcl(tw.T) + (fl ? ' fl' : '') + (Math.abs(tw.p - (S.pOpt || tw.p)) > 0.2 ? ' pw' : ''); if (e.className !== cl) e.className = cl;
        // (across the tread, from the car's left to its right: the outer, middle and inner thirds on a left tyre)
        const Z = tw.Ts && tw.Ts.length >= 3 ? tw.Ts : null;
        for (let j = 0; j < 3; j++) { let v = tw.T; if (Z) { const n = Z.length, a = Math.floor((2 - j) * n / 3), b = Math.floor((3 - j) * n / 3); let s = 0; for (let q = a; q < b; q++) s += Z[q]; v = s / Math.max(1, b - a); } const z = 'z' + tcl(v); if (zs[j].className !== z) zs[j].className = z; }
        setXf(e.querySelector('s i'), `scaleY(${clamp(1 - tw.w, 0, 1).toFixed(3)})`);
        const bt = c.brk ? c.brk[i] : 0, be = e.querySelector('em'), bc = 'b' + bcl(bt); if (be.className !== bc) be.className = bc; } }
    else if (!E.tyB.hidden) E.tyB.hidden = true;
    // (the lamps on)
    const L = CarLights.st || {}, lk = ['side', 'dip', 'main', 'fog', 'rfog'].map(k => L[k] ? 1 : 0).join('');
    if (lk !== E.lk) { E.lk = lk; for (const k of ['side', 'dip', 'main', 'fog', 'rfog']) { const s = E.lamps.querySelector('.' + k); if (s) s.classList.toggle('on', !!L[k]); } }
    // (the engine: its coolant's temperature, an air-cooled engine's oil's, and what is wrong with it)
    const es = c.es, w = [];
    if (es) { if (es.run === 'lock') w.push([I18N.say('hud|HYDROLOCK'), 'r']); else if (es.run === 'stall') w.push([I18N.say('hud|STALLED'), 'o']); else if (es.mis > 0.15) w.push([I18N.say('hud|MISFIRE'), 'y']);
      if (es.run === 'run' && (es.wr > 0.4 || es.wFil > 0.6)) w.push([I18N.say('hud|WATER'), 'o']); }
    const bt = c.brk ? Math.max(c.brk[0], c.brk[1], c.brk[2], c.brk[3]) : 0; if (bt > 700) w.push([I18N.say('hud|BRAKES'), bt > 820 ? 'r' : 'o']);
    if (ty && D && D.w) for (let i = 0; i < 4; i++) if (D.w[i] && D.w[i].flat) { w.push([I18N.say('hud|PUNCTURE'), 'r']); break; }
    const t = es ? Math.round(es.Tc) : null, ek = t + '|' + w.map(q => q.join()).join('|');
    if (ek !== E.ek) { E.ek = ek; if (t == null) E.eng.hidden = true; else { E.eng.hidden = false; E.eng.textContent = (engLayout(S).cool === 'air' ? I18N.say('hud|OIL') : I18N.say('hud|ENG')) + ' ' + t + '°'; E.eng.className = 'c-eng' + (t >= 115 ? ' r' : t >= 105 ? ' h' : t < 60 ? ' c' : ''); }
      E.warn.textContent = ''; for (const [x, k] of w) { const s = document.createElement('b'); s.className = k; s.textContent = x; E.warn.appendChild(s); } }
  },
  // ---- the timing: place, lap or progress, delta, sectors or splits, laps, gaps, flags ----
  timing(c) {
    const E = this.E, T = G.T, R = RaceInfo.get(), lapV = RWLap.on ? RWLap.view() : null, run = G.state === 'run' || G.state === 'countdown';
    // the place
    const hasPos = !!(R && R.pos && R.of > 1); E.pos.hidden = !hasPos; if (hasPos) { setText(E.posV, R.pos); setText(E.posN, '/' + R.of); }
    // the lap, or how far along the stage
    if (lapV || (R && R.laps)) { const l = lapV ? lapV.lap : R.lap, n = lapV ? lapV.laps : R.laps; setText(E.lapL, I18N.say('hud|LAP')); setText(E.lapV, lapV && lapV.done ? '✓' : l); setText(E.lapN, '/' + n); E.prog.hidden = true; }
    else { const span = Math.max(1, T.finishIdx - T.startIdx), f = clamp((G.prog - T.startIdx) / span, 0, 1), km = span * STEP / 1000;
      setText(E.lapL, I18N.say('hud|STAGE')); setText(E.lapV, (f * km).toFixed(1)); setText(E.lapN, '/' + km.toFixed(1) + ' km'); E.prog.hidden = false; setXf(E.progI, `scaleX(${f.toFixed(4)})`); }
    // the running delta: to the best lap on a circuit; to the fastest crew at this point in a rally; to the leader in a
    // race; to the best run alone
    let ref = R && R.ref ? R.ref : null;
    if (!ref && lapV && lapV.d != null) ref = { d: lapV.d, l: I18N.say('hud|BEST') };
    if (!ref && !RWLap.on && !G.rally && !(MP.phase === 'race' || MP.phase === 'done')) { const gh = G.ghost; if (gh && gh.prog && run && !G.finished) { const k = Math.floor((G.prog - T.startIdx) / 10); if (k > 2 && gh.prog[k] != null) ref = { d: G.time + G.penalty - gh.prog[k], l: I18N.say('hud|BEST RUN') }; } }
    E.dbar.hidden = !ref; if (ref) { const d = ref.d, k = clamp(Math.abs(d) / 2, 0, 1); setText(E.dbV, (d < 0 ? '−' : '+') + Math.abs(d).toFixed(2)); setText(E.dbL, ref.l);
      const cl = d < 0 ? 'g' : 'r'; if (E.dbV.className !== cl) { E.dbV.className = cl; E.dbI.className = cl; } setXf(E.dbI, `scaleX(${(d < 0 ? -k : k).toFixed(3)})`); }
    // the sectors on a circuit (purple: the quickest of all; green: the driver's best; yellow: slower), else the splits
    // (each against the best there: the crews' in a rally, the field's in a race, the best run's alone)
    const sec = lapV ? lapV.S.map((x, k) => ({ t: 'S' + (k + 1) + ' ' + (x.v == null ? '–' : fmtSec(x.v)), c: x.c })) : this.splits();
    E.sec.hidden = !sec.length; for (let k = 0; k < 4; k++) { const e = E.secs[k], x = sec[k]; setText(e, x ? x.t : ''); const cl = x ? x.c : ''; if (e.className !== cl) e.className = cl; e.hidden = !x; }
    // the last, best and predicted laps
    const last = lapV ? lapV.last : R && R.last != null ? { v: R.last, c: R.best != null && R.last <= R.best + 5e-4 ? 'lg' : '' } : null, best = lapV ? lapV.best : R && R.best != null ? { v: R.best, c: '' } : null;
    E.rows.hidden = !(last || best); if (last || best) { setText(E.last, fmtL(last ? last.v : null)); if (E.last.className !== (last ? last.c : '')) E.last.className = last ? last.c : ''; setText(E.best, fmtL(best ? best.v : null)); if (E.best.className !== (best ? best.c : '')) E.best.className = best ? best.c : '';
      const pr = lapV && lapV.d != null && lapV.best.v != null && !lapV.done ? lapV.best.v + lapV.d : null; E.pred.hidden = pr == null; if (pr != null) setText(E.predV, fmtL(pr)); }
    // the cars either side, and the time to each
    const ah = R && R.ahead, bh = R && R.behind; E.gapB.hidden = !(ah || bh);
    E.ah.hidden = !ah; if (ah) { setText(E.ahV, ah.s == null ? '—' : '+' + Math.max(0, ah.s).toFixed(1)); setText(E.ahN, ah.name); }
    E.bh.hidden = !bh; if (bh) { setText(E.bhV, bh.s == null ? '—' : Math.max(0, bh.s).toFixed(1)); setText(E.bhN, bh.name); }
    // the flags, and what else the event has to say (the rally overall, the joker, the penalties, the record)
    const fl = R && R.flag, fk = fl || ''; if (E.flag.__f !== fk) { E.flag.__f = fk; E.flag.hidden = !fl; if (fl) { E.flag.className = 'st-flag f-' + fl; E.flag.textContent = I18N.say({ y: 'hud|YELLOW FLAG', yy: 'hud|DOUBLE YELLOW', chq: 'hud|CHEQUERED FLAG', last: 'hud|LAST LAP' }[fl]); } }
    const bits = []; if (R && R.info) bits.push([R.info, R.infoHot ? 'r' : '']);
    if (G.penalty > 0.05) bits.push([I18N.say('hud|PENALTY') + ' +' + G.penalty.toFixed(1) + ' s', 'o']);
    if (lapV && lapV.rec != null) bits.push([I18N.say('Record') + ' ' + fmtL(lapV.rec), '']);
    if (RX.on && RX.me && RX.me.bw && !MP.game) bits.push([I18N.say('hud|WARNING') + ' ×' + RX.me.bw, 'bw']);
    const ik = bits.map(b => b.join('~')).join('|'); if (ik !== E.ik) { E.ik = ik; E.info.textContent = ''; bits.forEach(([t, k], j) => { if (j) E.info.append(' · '); const s = document.createElement('span'); if (k) s.className = k; s.textContent = t; E.info.append(s); }); }
    // (the timing's height, for what goes under it - the damage panel on a touch screen, a first drive's tips in a narrow
    // window: once a second, a measure making the page lay itself out)
    if (now5() - (this.chT || 0) > 1000) { this.chT = now5(); const ck = E.T.parentNode, h = ck ? ck.offsetHeight : 0; if (h && h !== this.ch) { this.ch = h; $('#hud').style.setProperty('--tH', h + 'px'); } }
  },
  // (a stage's splits so far, each against the best there)
  splits() {
    const out = [], T = G.T; if (RX.on || T.loop) return out;
    if (MP.game && (MP.phase === 'race' || MP.phase === 'done')) { const S = MP.splitAt || [], rc = MP.rc || {}, j0 = S.length > 4 ? clamp(MP.sp.length - 3, 0, S.length - 4) : 0; // (a knockout's many splits: the four round the last one passed)
      for (let j = j0; j < Math.min(S.length, j0 + 4); j++) { const v = MP.sp[j]; if (v == null) { out.push({ t: 'S' + (j + 1) + ' –', c: '' }); continue; }
        const mine = MP.raceT(rc, MP.slot, v); let best = mine; for (const r of MP.rivals.values()) { const k2 = MP.gr.indexOf(r.peer); if (k2 >= 0 && r.sp && r.sp.length > j) best = Math.min(best, MP.raceT(rc, k2, r.sp[j])); }
        out.push({ t: 'S' + (j + 1) + ' ' + (mine - best < 0.005 ? 'P1' : '+' + (mine - best).toFixed(1)), c: mine - best < 0.005 ? 'lp' : 'ly' }); } return out; }
    const n = Math.min(4, G.splitIdx.length), gh = G.ghost, cur = G.rally && Rally.cur && !Rally.cur.shake ? Rally.cur : null;
    for (let s = 0; s < n; s++) { const v = G.splits[s]; if (v == null) { out.push({ t: 'S' + (s + 1) + ' –', c: '' }); continue; }
      if (cur) { const k = G.splitIdx[s] - T.startIdx; let best = null; for (let i = 1; i < 16; i++) { const t = simAt(cur.sim, i, k); if (t != null && (best == null || t < best)) best = t; } const d = best == null ? null : v - best;
        out.push({ t: 'S' + (s + 1) + ' ' + (d == null ? fmtT(v) : d <= 0 ? 'P1' : '+' + d.toFixed(1)), c: d == null ? '' : d <= 0 ? 'lp' : 'ly' }); }
      else if (gh && gh.splits && gh.splits[s] != null) { const d = v - gh.splits[s]; out.push({ t: 'S' + (s + 1) + ' ' + (d < 0 ? '−' : '+') + Math.abs(d).toFixed(1), c: d < 0 ? 'lg' : 'ly' }); }
      else out.push({ t: 'S' + (s + 1) + ' ' + fmtT(v), c: '' }); }
    return out;
  },
  // ---- the field: each driver's place and gap (in seconds) to the leader, at most ten rows round the driver ----
  field() {
    const E = this.E, R = RaceInfo.get(), rows = R && R.rows && R.rows.length > 1 ? R.rows : null, el = E.S; if (!rows) { if (!el.hidden) el.hidden = true; this.rk = ''; return; }
    const n = rows.length, mi = Math.max(0, rows.findIndex(r => r.me)), MAX = 10; let show = rows.map((r, k) => k);
    if (n > MAX) { const keep = new Set([0, 1, 2]); for (let k = mi - 3; k <= mi + 3; k++) if (k >= 0 && k < n) keep.add(k); show = [...keep].sort((a, b) => a - b).slice(0, MAX); }
    const lapH = RWLap.on ? (() => { const v = RWLap.view(); return v ? I18N.say('hud|LAP') + ' ' + v.lap + '/' + v.laps : ''; })() : RX.on && RX.cfg ? I18N.say('hud|LAP') + ' ' + clamp(RX.order()[0].cross || 1, 1, RX.cfg.laps) + '/' + RX.cfg.laps : '';
    if (el.hidden) el.hidden = false;
    // (the same drivers in the same places: only the figures written; else the rows made again)
    const key = lapH + '#' + show.map(k => { const r = rows[k]; return [r.p, r.name, r.me ? 1 : 0, r.team, r.out ? 1 : 0, r.j ? 1 : 0].join('~'); }).join('|');
    if (key === this.rk && this.rowE && this.rowE.length === show.length) { show.forEach((k, j) => { const r = rows[k], e = this.rowE[j]; setText(e.em, r.txt); setText(e.sm, r.best != null ? fmtL(r.best) : ''); if (e.sm.className !== r.bc) e.sm.className = r.bc; }); return; }
    this.rk = key; el.textContent = ''; this.rowE = [];
    const div = (cls, ...k) => { const d = document.createElement('div'); d.className = cls; d.append(...k); return d; }, tx = (tag, t, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; return e; };
    el.append(div('ss-h', tx('b', I18N.say(G.rally ? 'hud|STAGE TIMES' : 'hud|STANDINGS')), tx('span', lapH)));
    let prev = -1; for (const k of show) { if (k > prev + 1) el.append(div('ss-gap', '…')); prev = k; const r = rows[k];
      const sm = tx('small', r.best != null ? fmtL(r.best) : '', r.bc), em = tx('em', r.txt), row = div('ss-r' + (r.me ? ' me' : '') + (r.out ? ' out' : ''), tx('b', String(r.p)), tx('i', ''), tx('span', r.name + (r.j ? ' ·J' : '')), sm, em);
      if (r.team) row.style.setProperty('--tc', r.team); el.append(row); this.rowE.push({ sm, em }); }
  },
  css() {
    if ($('#simHudCss')) return; const st = document.createElement('style'); st.id = 'simHudCss'; st.textContent = SIMHUD_CSS; document.head.appendChild(st);
  }
};
