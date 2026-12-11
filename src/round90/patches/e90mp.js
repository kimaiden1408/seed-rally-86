// ==== ROUND 90: RACE FRIENDS ON THE EARTH ====
// The host picks the Earth in the race room (Course: Earth): on the Earth's map a start and a finish for a race - the
// route planned along the real roads between them - or a start alone for a cruise (untimed, anywhere together). The
// choice rides in the room's settings as a real course does (co 'rw', rw.e: the place, the kind, a race's finish, its
// length and names; rw.h: the hash of a race's route), so a race on the Earth waits for every page as a real course does
// (each page's state "getting the course", Ready kept for when it is in, the start held for the slow - round 60's).
// Every page builds the Earth itself round the start (EARTH.start, its frame the start's on every page, never set again
// while racing, so each car is where the others see it), and a race's route comes from the host's page over the race
// server's signals as a real course's pieces do (MPRW). Laid out, the course is the Earth's (EARTH.setCourse): a race's
// grid behind its start line, a cruise's on the start road.
const EarthMP = {
  routes: new Map(), building: '', lastMode: 'race',
  str: v => typeof v === 'string' ? v.slice(0, 40) : '',
  // (a host's choice, as the room keeps it: checked as checkCfg checks a real course's)
  check(rw) {
    const e = rw && rw.e; if (!e || typeof e !== 'object') return null; const num = (v, a, b) => typeof v === 'number' && isFinite(v) && v >= a && v <= b ? v : null, r6 = v => Math.round(v * 1e6) / 1e6;
    const la = num(e.la, -85, 85), lo = num(e.lo, -180, 180); if (la == null || lo == null) return null;
    const md = e.md === 'race' ? 'race' : 'cruise', o = { la: r6(la), lo: r6(lo), md, nm: this.str(e.nm) };
    if (md === 'race') { const fa = num(e.fa, -85, 85), fo = num(e.fo, -180, 180), L = num(e.L, 100, 80000); if (fa == null || fo == null || L == null || typeof rw.h !== 'string' || !/^[0-9a-f]{8}$/.test(rw.h)) return null; Object.assign(o, { fa: r6(fa), fo: r6(fo), L: Math.round(L), a: this.str(e.a), b: this.str(e.b) }); }
    return { e: o, h: md === 'race' ? rw.h : this.placeKey(o), n: this.str(rw.n) || o.nm, k: md === 'race' ? 'p2p' : 'cr', z: Math.max(0, Math.min(4e6, +rw.z || 0)), s: 0 };
  },
  placeKey(o) { return MPRW.hashOf('earth-cruise:' + o.la.toFixed(6) + ',' + o.lo.toFixed(6)); },
  is(c) { return !!(c && c.co === 'rw' && c.rw && c.rw.e); },
  ready(c) { const T = G.T; return !!(T && T.earth && T.route && EARTH.on && EARTH.ready && G.T === EARTH.T && T.mpKey === MPRW.stageKey(c)); },
  // the stage behind the menu: the Earth round this race's start with its course, laid out when this page has it (a
  // race's route first, from the host's page; then the land and roads round the start, built here)
  stage(mp, c) {
    const key = MPRW.stageKey(c), ck = MPRW.keyOf(c.rw), E = c.rw.e;
    if (this.ready(c)) { mp.stageKey = key; MPRW.cgSet(mp, ck, 'ok'); return true; }
    if (EARTH.packed()) { MPRW.cgSet(mp, ck, 'x'); MPRW.say(I18N.say('The Earth is built from the map’s servers, out of reach here: race on it from the game’s website.')); return false; }
    if (E.md === 'race' && !this.routes.has(c.rw.h)) { MPRW.fetch(mp, c.rw); return false; }
    if (this.building !== key) this.build(mp, c, key);
    return false;
  },
  async build(mp, c, key) {
    this.building = key; const E = c.rw.e, ck = MPRW.keyOf(c.rw), R = E.md === 'race' ? this.routes.get(c.rw.h) : null;
    try {
      MPRW.cgSet(mp, ck, 0); MPRW.say(I18N.say('Building the Earth round the start… {0}%', 0));
      await EARTH.start(E.la, E.lo, E.nm || (R && R.a) || 'The Earth', f => { const n = Math.min(99, Math.round(f * 100)); MPRW.cgSet(mp, ck, n); if (this.building === key) MPRW.say(I18N.say('Building the Earth round the start… {0}%', n)); }, { mp: true });
      if (!mp.game || !mp.cfg || !this.is(mp.cfg) || MPRW.stageKey(mp.cfg) !== key) return; // (the host chose otherwise meanwhile)
      const T = EARTH.T;
      if (R) EARTH.setCourse(T, R.ll.map(([la, lo]) => { const [MX, MY] = e89Merc(la, lo); return EARTH.m2w(MX, MY); }), { kind: 'race', a: R.a, b: R.b, L: R.L });
      else { const C = EARTH.cruiseRoad(); if (!C) throw new Error('noroad'); EARTH.setCourse(T, C.W, { kind: 'cruise', start: C.start }); }
      T.mpKey = key; T.label = R ? `${R.a || E.nm || 'Start'} → ${R.b || 'Finish'}` : (E.nm || 'The Earth'); MPRW.cgSet(mp, ck, 'ok'); MPRW.say('');
      mp.stageSoon(); // (the room's own steps once it is in: the race's time and weather, Ready kept for it - see MP.stage)
    } catch (err) {
      console.warn('round 90: the Earth could not be laid out', err); MPRW.cgSet(mp, ck, 'x');
      MPRW.say(I18N.say(err && err.message === 'noroad' ? 'No road to start on there: the host can pick another place.' : 'The Earth could not be built here just now: trying again…'));
      if (!(err && err.message === 'noroad')) setTimeout(() => { if (mp.game) mp.stageSoon(); }, 5000);
    } finally { if (this.building === key) this.building = ''; }
  },
  // a race's route not on this page: asked of a page in the race that has it, in pieces, as a real course's
  fetchRoute(mp, rw) {
    const key = rw.h; if (!mp.game || !mp.game.signal) { MPRW.lose(mp, key); MPRW.cgSet(mp, key, 'x'); MPRW.say(I18N.say('This race’s route comes from the host’s page: join it from the game’s website.')); return; }
    if (!MPRW.get || MPRW.get.h !== rw.h) { MPRW.get = { h: rw.h, rw, parts: [], n: 0, next: 0, asked: 0, at: Date.now(), tries: 0, from: null, rot: false }; MPRW.cgSet(mp, key, 0); MPRW.say(I18N.say('Getting the route from the host…')); MPRW.ask(mp, true); }
  },
  async routeDone(mp, g) {
    MPRW.get = null;
    try { const u8 = rwUnB64(g.parts.join('')), txt = await rwGunzip(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength)); if (MPRW.hashOf(txt) !== g.h) throw new Error('hash');
      this.routes.set(g.h, this.parse(txt)); MPRW.serve(g.h, u8); MPRW.say(''); mp.stageSoon(); }
    catch (err) { MPRW.lose(mp, g.h); MPRW.say(I18N.say('The race’s route could not be got here.')); }
  },
  parse(txt) { const J = JSON.parse(txt); if (!J || !Array.isArray(J.ll) || J.ll.length < 2) throw new Error('route'); const ll = J.ll.filter(p => Array.isArray(p) && isFinite(p[0]) && isFinite(p[1])).map(p => [+p[0], +p[1]]); return { ll, L: +J.L || 0, a: this.str(J.a), b: this.str(J.b) }; },
  // ---- the host's choice ----
  choose(mp) {
    if (!mp.host || (mp.cfg && mp.cfg.ph === 'race')) return;
    if (EARTH.packed()) { MPRW.say(I18N.say('The Earth is built from the map’s servers, out of reach here: race on it from the game’s website.')); return; }
    const md = mp.cfg && this.is(mp.cfg) ? mp.cfg.rw.e.md : this.lastMode; this.pick(mp, md);
  },
  pick(mp, md) { this.lastMode = md; E89UI.pickFor({ mode: md, done: spec => this.hostSet(mp, spec).catch(e => { console.warn('round 90', e); MPRW.say(I18N.say('That could not be set: try again.')); }) }); },
  async hostSet(mp, spec) {
    if (!mp.host || !mp.game) return;
    if (spec.mode === 'race' && spec.route) { const R = spec.route, txt = JSON.stringify({ v: 1, ll: R.ll, L: Math.round(R.L), a: R.a, b: R.b }), h = MPRW.hashOf(txt), u8 = new Uint8Array(await (await rwGzip(txt)).arrayBuffer());
      this.routes.set(h, { ll: R.ll, L: R.L, a: R.a, b: R.b }); MPRW.serve(h, u8); const A = R.ll[0], B = R.ll[R.ll.length - 1];
      mp.setCfg({ co: 'rw', ev: 0, rw: { e: { la: A[0], lo: A[1], md: 'race', fa: B[0], fo: B[1], L: Math.round(R.L), a: R.a, b: R.b, nm: this.str((spec.a && spec.a[2]) || R.a) }, h, n: this.str(`${R.a || 'Start'} → ${R.b || 'Finish'}`), k: 'p2p', z: u8.length, s: 0 } }); return; }
    if (spec.mode === 'cruise' && spec.a) { const e = { la: Math.round(spec.a[0] * 1e6) / 1e6, lo: Math.round(spec.a[1] * 1e6) / 1e6, md: 'cruise', nm: this.str(spec.a[2] || '') };
      mp.setCfg({ co: 'rw', ev: 0, rw: { e, h: this.placeKey(e), n: e.nm || 'The Earth', k: 'cr', z: 0, s: 0 } }); }
  },
  // ---- the room: the Earth's row (its kind, what was picked, the map's button), the other rows the Earth has none of ----
  renderRoom(mp, c) {
    const ea = this.is(c), row = $('#mpEaRow'), note = $('#mpEaNote'); if (!row) return;
    for (const [id, on] of [['#mp_co2', c.co === 'rw' && !ea], ['#mp_co3', ea]]) { const b = $(id); if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    row.hidden = !ea; if (note) note.hidden = !ea; if (!ea) return; const E = c.rw.e, host = mp.host && c.ph !== 'race';
    for (const [id, on] of [['#mp_ea_race', E.md === 'race'], ['#mp_ea_cruise', E.md !== 'race']]) { const b = $(id); if (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !host; } }
    { const b = $('#mp_ea_pick'); if (b) { b.disabled = !host; b.hidden = !mp.host; } }
    for (const id of ['#mpTy', '#mpSd']) { const e = $(id), l = e && e.closest('label'); if (l) l.hidden = true; }
    for (const [id, show] of [['#mpRwRow', false], ['#mpRoadRow', false], ['#mpLapRow', false], ['#mpFmRow', E.md === 'race']]) { const e = $(id); if (e) e.hidden = !show; }
    if (note) note.textContent = E.md === 'race' ? I18N.say('Race on the Earth: {0} → {1}, {2} km by road, checkpoints on the way; first across the finish wins. Route: OSRM, © OpenStreetMap contributors.', E.a || E.nm || 'the start', E.b || 'the finish', (E.L / 1000).toFixed(1))
      : I18N.say('Cruise on the Earth from {0}: everyone starts on the road there and drives anywhere, untimed, together. The host ends it.', E.nm || `${E.la.toFixed(4)}, ${E.lo.toFixed(4)}`);
  },
  facts(T, c, cond) { const E = c.rw.e, R = T.route; return [I18N.say('The Earth'), E.md === 'race' ? `${E.a || 'Start'} → ${E.b || 'Finish'} · ${((R ? R.L : E.L) / 1000).toFixed(1)} km by road` : I18N.say('Cruise from {0}', E.nm || 'the pin'), `${TIME_NAMES[cond.time]}, ${WEATHER[cond.wx].name.toLowerCase()}`].filter(Boolean).join(' · '); }
};
// (the course transfer and the room's real-course hooks, each with the Earth's own where the course is the Earth's)
{ const M = MPRW, o = { check: M.check, kindOf: M.kindOf, stage: M.stage, ready: M.ready, fetch: M.fetch, done: M.done };
  M.check = function (rw) { return rw && rw.e ? EarthMP.check(rw) : o.check.call(this, rw); };
  M.kindOf = function (rw) { return rw && rw.e ? (rw.k === 'cr' ? 'cr' : 'p2p') : o.kindOf.call(this, rw); };
  M.stage = function (mp, c) { return c && c.rw && c.rw.e ? EarthMP.stage(mp, c) : o.stage.call(this, mp, c); };
  M.ready = function (c) { return c && c.rw && c.rw.e ? EarthMP.ready(c) : o.ready.call(this, c); };
  M.fetch = function (mp, rw) { return rw && rw.e ? EarthMP.fetchRoute(mp, rw) : o.fetch.call(this, mp, rw); };
  M.done = function (mp, g) { return g && g.rw && g.rw.e ? EarthMP.routeDone(mp, g) : o.done.call(this, mp, g); };
}
// (no animals on the road in a race on the Earth: the race's surprises are laid along a course's own land)
{ const b0 = RaceEvents.begin; RaceEvents.begin = function (T, ...a) { if (T && T.earth) { this.on = false; return; } return b0.call(this, T, ...a); }; }
