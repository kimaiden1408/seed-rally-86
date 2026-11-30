// ==== ROUND 60: RACE FRIENDS ON REAL ROADS, ON EVERY DRIVER'S PAGE ====
// A real course in a race with friends was laid out on the host's page and, now and then, never on the others'. What
// the race room had wrong, and what it does now:
//  - A page's presence in a race room has a cap (4096 bytes), and a change that would take it past the cap was refused
//    without a word. A host's presence carries the race's settings: a car built in the workshop and dressed, a long
//    race's lap times kept on into the room, the settings of a series, could take it past, and from then on the others
//    never heard of a new course, or of the start. Now the parts the others can do without are shed when it would not
//    fit, least needed first (MP60.shed), and a race's lap times and awards are taken out of it once everyone is back in
//    the room.
//  - Each page says how far it has the course (cg: getting it, and how much of it; laying it out; could not), shown by
//    each driver in the room, and a driver can press Ready while the course is still coming (cw): ready the moment it
//    is laid out.
//  - The host's start waits for the drivers still getting the course (cfg.wa), a minute and a half at most, and the race
//    starts the moment they have it; tapped again, it starts now. A driver still getting the course when the host asks
//    to start is put on the grid once it has it, unless it says it will sit this one out.
//  - The course is laid out a moment after the page says so (its word goes out first), and a failure is caught: tried
//    once more, then said, and a stage half built never taken for the course. A page whose stage behind the menu was
//    replaced, or whose fetch went quiet without a word, lays the course out (or gets it) again.
//  - A course sent from page to page goes at up to 40 pieces a second (12 while the page sending it races), each request
//    answered as it comes in, so a page held back in the background still sends; pieces are asked of a page that has
//    the course; and a room left without its host is taken over by a page that has the course, where one is there.
const MP60 = {
  CAP: 4000,        // (bytes a page's presence is kept under: the room's cap is 4096)
  HOLD_MAX: 90000,  // (ms the host's start waits, at most, for drivers still getting the course)
  fails: 0, lastFail: '', shedN: 0, holdKey: '', hT: 0,
  enc: typeof TextEncoder !== 'undefined' ? new TextEncoder() : null,
  bytes(o) { const j = JSON.stringify(o); return j.length * 3 <= this.CAP || !this.enc ? j.length : this.enc.encode(j).length; },
  // ---- the presence, under the room's cap ----
  // (what the others can do without, least needed first: the echoes of their clocks - trimmed, then all - the host's
  // lags, a race's awards, highlights and splits, its lap times, the damage, the look of a car built in the workshop -
  // the build itself kept - a car's look, and last the build)
  SHED: ['ec', 'lg', 'aw', 'hm', 'hs', 'sp', 'lt', 'dm', 'cbl', 'lk', 'cb'],
  shed(nx, patch) {
    const over = () => this.bytes(nx) > this.CAP, set = (k, v) => { patch[k] = v; if (v == null) delete nx[k]; else nx[k] = v; };
    for (const k of this.SHED) {
      if (!over()) return;
      if (k === 'ec') { const e = nx.ec; if (e && typeof e === 'object') { const ks = Object.keys(e); if (ks.length > 3) { const o = {}; for (const q of ks.slice(-3)) o[q] = e[q]; set('ec', o); } if (over()) set('ec', null); } continue; }
      if (k === 'cbl') { if (typeof nx.cb === 'string') try { const B = cuDecode(nx.cb); if (B && B.look) { const s = cuCode(Object.assign({}, B, { look: '' })); if (s && s.length < nx.cb.length) set('cb', s); } } catch (e) { } continue; }
      if (k in nx) set(k, null);
    }
    if (over()) console.warn('round 60: a presence still over the room’s cap', this.bytes(nx));
  },
  // a change to this page's presence: as before (a car's build or look sent with it), kept under the cap, and a change
  // refused said in the console rather than lost without a word
  pub(mp, patch) {
    if (!mp.game) return;
    if (patch.car != null) { const S = carById(patch.car); patch.cb = S && S.cu ? cuCode(S.cu) : null; patch.lk = S && !S.cu ? (Looks.codeOf(S.id) || null) : null; }
    const nx = Object.assign({}, mp.mine); for (const k in patch) { if (patch[k] == null) delete nx[k]; else nx[k] = patch[k]; }
    if (this.bytes(nx) > this.CAP) { this.shedN++; this.shed(nx, patch); }
    for (const k in patch) { if (patch[k] == null) delete mp.mine[k]; else mp.mine[k] = patch[k]; }
    mp.game.presence(patch).catch(e => { this.fails++; this.lastFail = String((e && e.message) || e); console.warn('round 60: presence not set (' + this.lastFail + ')'); });
  },
  // ---- who has the course ----
  // (a driver's word on the room's course: 'ok' laid out, a number how much of it got, 'l' laying it out, 'x' could
  // not; 'old' its word about another course - the room's new one not yet heard of - and null a page of an older
  // version, which says nothing)
  cgOf(mp, p, c) { if (p.sameTab) return MPRW.myCg(c); const v = p.presence && p.presence.cg; if (!Array.isArray(v)) return null; return v[0] === MPRW.keyOf(c.rw) ? v[1] : 'old'; },
  // the drivers in the room getting the course or laying it out (this page's own driver too)
  loading(mp) { const c = mp.cfg; if (!c || c.co !== 'rw' || !c.rw) return [];
    return mp.drivers().filter(p => { if (!mp.fresh(p) || (p.presence.ph && p.presence.ph !== 'lobby' && !p.sameTab)) return false; const s = this.cgOf(mp, p, c); return typeof s === 'number' || s === 'l'; }); },
  // the drivers the host's start waits for: still getting the course or laying it out (or not yet started on it), or
  // ready once they have it - not one sitting this one out, or whose page could not get it
  waiting(mp) { const c = mp.cfg; if (!c || c.co !== 'rw' || !c.rw || c.ph === 'race') return [];
    return mp.drivers().filter(p => { if (p.sameTab || !mp.fresh(p)) return false; const P = p.presence || {}; if ((P.ph && P.ph !== 'lobby') || P.rdy || P.cw === -1) return false;
      const s = this.cgOf(mp, p, c); if (s == null) return P.cw === 1; return s === 'old' || s === 'l' || typeof s === 'number' || (P.cw === 1 && s !== 'x'); }); },
  // (for a room left without its host: whether a driver has its last course laid out - a page that has is the one to
  // take it over)
  hasLast(mp, p) { const c = mp.lastCfg; if (!c || c.co !== 'rw' || !c.rw) return 0; return this.cgOf(mp, p, c) === 'ok' ? 1 : 0; },
  // ---- Ready, before the course is in ----
  want(mp) { const c = mp.cfg; mp.cw = mp.cw === 1 ? (c && c.wa ? -1 : 0) : 1; mp.pub({ cw: mp.cw || null }); mp.render(); },
  // (the stage laid out: a driver who pressed Ready while it was coming is ready)
  laid(mp) { if (!mp.host && mp.cw === 1 && mp.game && mp.phase !== 'race') { mp.cw = 0; mp.rdy = 1; mp.pub({ rdy: 1, cw: null }); } },
  // (the settings heard: the host asking to start, and this page still getting its course - on the grid once it has
  // it, unless its driver says otherwise; the start asked for no more, a driver's word that it sits this one out let go)
  after(mp) { const c = mp.cfg; if (!c || mp.host || !mp.game) return;
    if (c.wa && c.co === 'rw' && c.ph !== 'race' && mp.phase === 'lobby' && !MPRW.ready(c) && !mp.rdy && !mp.cw) { mp.cw = 1; mp.pub({ cw: 1 }); mp.renderSoon(); }
    else if (!c.wa && mp.cw === -1) { mp.cw = 0; mp.pub({ cw: null }); mp.renderSoon(); } },
  // ---- the host's start, waiting for the course on every page ----
  startOrHold(mp) { const c = mp.cfg; if (!c) return;
    if (!c.wa && this.waiting(mp).length) { this.holdKey = c.co === 'rw' ? MPRW.stageKey(c) : ''; mp.setCfg({ wa: Date.now() }); return; }
    mp.start(); }, // (tapped again while it waits: now)
  holdCheck(mp) { const c = mp.cfg; if (!mp.host || !c || !c.wa || c.ph === 'race') return;
    if ((c.co === 'rw' ? MPRW.stageKey(c) : '') !== this.holdKey) { mp.setCfg({ wa: 0 }); return; } // (the course changed meanwhile, or the room another host's: the start asked for again)
    if (c.co === 'rw' && !MPRW.ready(c)) return;
    if (!this.waiting(mp).length || Date.now() - c.wa > this.HOLD_MAX) mp.start(); },
  tick(mp, rt) { this.hT -= rt || 0; if (this.hT > 0) return; this.hT = 0.5; if (mp.host) this.holdCheck(mp); },
  // ---- the room as shown ----
  rowSt(mp, p, P, away, st) { const c = mp.cfg; if (away || !c || c.co !== 'rw' || !c.rw || (P.ph && P.ph !== 'lobby')) return st;
    const s = this.cgOf(mp, p, c), cw = p.sameTab ? mp.cw : P.cw; let t = null;
    if (typeof s === 'number') t = I18N.say('race|getting the course {0}%', s); else if (s === 'l') t = I18N.say('race|laying the course out'); else if (s === 'x') t = I18N.say('race|could not get the course');
    if (!t) return st; if (cw === 1) t += ' · ' + I18N.say('race|ready once it is in'); else if (cw === -1) t += ' · ' + I18N.say('race|sitting this one out'); return t; },
  status(mp, el, c, racing) { if (!el || !c || c.co !== 'rw' || racing) return; const n = this.loading(mp).length, L = [];
    if (n) L.push(`${n} still getting the course.`);
    if (c.wa) L.push(mp.host ? 'Starting as soon as everyone has the course.' : 'The host starts the race as soon as everyone has the course.');
    if (L.length) el.textContent = (el.textContent ? el.textContent + ' ' : '') + L.join(' '); },
  goBtn(mp, go, c, racing) { if (!c || !go) return;
    const lost = MPRW.lost && c.rw && MPRW.lost === MPRW.keyOf(c.rw);
    if (mp.host) { if (racing) return;
      if (c.co === 'rw' && !MPRW.ready(c)) { go.textContent = I18N.say(lost ? 'Course not on this page' : 'Getting the course…'); go.disabled = true; return; }
      if (c.wa) { go.textContent = 'Starting when everyone has the course (tap to start now)'; go.disabled = false; return; }
      if (this.waiting(mp).length) { go.textContent = 'Start when everyone has the course'; go.disabled = false; } return; }
    if (c.co !== 'rw' || MPRW.ready(c)) return;
    if (lost) { go.textContent = I18N.say('Course not on this page'); go.disabled = !mp.rdy; return; }
    go.textContent = mp.cw === 1 ? 'Ready ✓ once the course is in (tap to undo)' : mp.cw === -1 ? 'Sitting this one out (tap to race)' : 'Ready once the course is in'; go.disabled = false; }
};

// ---- the course itself: its word, its layout, its fetch and its pieces ----
Object.assign(MPRW, {
  RATE: 40, RATE_RACE: 12, CAP: 12, tok: 0, tokAt: null, cgJ: '', cgAt: 0, layK: '', layT: 0, bad: '', failN: 0, stAt: 0,
  // (this page's word on the room's course, in its presence: when it changes; how much of it got, once a second)
  cgSet(mp, k, s) {
    if (!mp || !mp.game) return; const v = k ? [k, s] : null, j = JSON.stringify(v); if (j === this.cgJ) return;
    const was = this.cgJ ? JSON.parse(this.cgJ) : null, now = Date.now();
    if (typeof s === 'number' && was && was[0] === k && typeof was[1] === 'number' && now - this.cgAt < 900) return;
    this.cgJ = j; this.cgAt = now; mp.pub({ cg: v }); mp.renderSoon();
  },
  myCg(c) { if (!this.cgJ || !c || !c.rw) return null; const v = JSON.parse(this.cgJ); return v && v[0] === this.keyOf(c.rw) ? v[1] : null; },
  has(p, k) { const v = p && p.presence && p.presence.cg; return Array.isArray(v) && v[0] === k && v[1] === 'ok'; },
  // the stage behind the menu: this race's course, laid out when this page has it (else fetched, and laid out then).
  // The word that it is being laid out goes first, and a moment later the work, which holds the page up a few seconds;
  // a failure is caught (the stage half built never taken for the course), tried once more, then said
  stage(mp, c) {
    const key = this.stageKey(c), ck = this.keyOf(c.rw); this.stAt = Date.now();
    if (mp.stageKey === key && G.T && G.T.mpKey === key) { this.cgSet(mp, ck, 'ok'); return true; }
    if (this.bad && this.bad !== key) { this.bad = ''; this.failN = 0; }
    const K = this.K.get(ck); if (!K) { this.fetch(mp, c.rw); return false; }
    if (this.bad === key) return false; // (failed twice here: not tried again until the course changes, or the page is reloaded)
    if (this.layK !== key) { this.layK = key; this.cgSet(mp, ck, 'l'); this.say(I18N.say('Laying the course out…')); clearTimeout(this.layT);
      this.layT = setTimeout(() => { this.layT = 0; if (mp.game && mp.cfg && mp.cfg.co === 'rw' && this.stageKey(mp.cfg) === key) mp.stage(); else this.layK = ''; }, 120); return false; }
    if (this.layT) return false;
    this.layK = ''; let T = null;
    try {
      if (K.kind === 'loop') K.laps = clamp(c.lp || K.laps || 3, 1, 50);
      T = rwStageOf(K, { snow: !!c.rw.s }); T.label = K.name || 'Real road';
      G.T = T; rwBuild(T); T.mpKey = key;
    } catch (err) {
      console.error('round 60: the course could not be laid out', err);
      if (T) T.mpKey = null; mp.stageKey = ''; try { G.T = null; setSeed(($('#seed') && $('#seed').value) || '1', { force: true }); } catch (e2) { }
      this.failN++; this.cgSet(mp, ck, 'x');
      if (this.failN >= 2) { this.bad = key; this.lose(mp, ck); this.say(I18N.say('The course could not be laid out on this page: {0}', String((err && err.message) || err).slice(0, 120))); }
      else { this.say(I18N.say('The course could not be laid out on this page. Trying again…')); setTimeout(() => { if (mp.game) mp.stageSoon(); }, 3000); }
      return false;
    }
    G.fly = 0; if (Skids.geo) Skids.clear(); mp.stageKey = key; this.lost = ''; this.failN = 0; this.say(''); this.cgSet(mp, ck, 'ok'); return true;
  },
  // a course this page has not got: one of the game's from its file (how much of it got, said as it comes); one kept
  // on this page with the same text; else asked of a page in the race that has it (where the race server carries signals)
  async fetch(mp, rw) {
    const key = this.keyOf(rw); if (!key || this.busy === key) return; this.busy = key;
    try {
      if (rw.p) { const P = RW_PRESETS.find(q => q.id === rw.p); if (!P) throw new Error('no such course');
        this.cgSet(mp, key, 0); this.say(I18N.say('Getting the course… {0}%', 0));
        const buf = await this.download(P.file, f => { const n = Math.min(99, Math.round(f * 100)); this.cgSet(mp, key, n); if (this.busy === key) this.say(I18N.say('Getting the course… {0}%', n)); });
        const K = rwPackIn(await rwGunzip(buf)); K.name = I18N.say(P.name); this.K.set(key, K); this.say(''); mp.stageSoon(); return; }
      const e = await RWDB.get('pack', rw.c);
      if (e && e.gz) { const buf = await e.gz.arrayBuffer(), txt = await rwGunzip(buf); if (this.hashOf(txt) === rw.h) { const K = rwPackIn(txt); this.K.set(key, K); this.serve(rw.h, new Uint8Array(buf)); mp.stageSoon(); return; } }
      if (!mp.game || !mp.game.signal) { this.lose(mp, key); this.cgSet(mp, key, 'x'); this.say(I18N.say('This race is on a course this page has not got: open its course file, or join the race from the game’s website.')); return; }
      if (!this.get || this.get.h !== rw.h) { this.get = { h: rw.h, rw, parts: [], n: 0, next: 0, asked: 0, at: Date.now(), tries: 0, from: null, rot: false }; this.cgSet(mp, key, 0); this.ask(mp, true); }
    } catch (err) { console.warn('round 60: the course could not be got', err); this.lose(mp, key); this.cgSet(mp, key, 'x'); this.say(I18N.say('{0} could not be opened here.', rw.n || rw.p || '')); }
    finally { if (this.busy === key) this.busy = null; }
  },
  // (a file, read as it comes: f, how much of it is in so far)
  async download(url, f) {
    const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status); const n = +(r.headers.get('content-length') || 0);
    if (!n || !r.body || !r.body.getReader) return await r.arrayBuffer();
    const rd = r.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; f(Math.min(0.99, got / n)); }
    const out = new Uint8Array(got); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer;
  },
  // the page to ask for the pieces: the one asked before while it still has the course; else the host's, if it has it;
  // else another that has it (after three tries of one: another, if there is one); else the host or whoever is there
  // (a page of an older version says nothing of what it has)
  from(mp, g) {
    const D = mp.drivers().filter(p => !p.sameTab && mp.fresh(p)), A = D.map(p => p.peer), H = D.filter(p => this.has(p, g.h)).map(p => p.peer), pool = H.length ? H : A;
    if (!pool.length) return null;
    if (g.from && pool.includes(g.from) && !g.rot) return g.from;
    const prev = g.rot ? g.from : null; g.rot = false;
    if (!prev && pool.includes(mp.hostPeer)) return mp.hostPeer;
    const P2 = pool.filter(x => x !== prev); return P2.length ? P2[g.tries % P2.length] : pool[0];
  },
  ask(mp, again) { const g = this.get; if (!g || !mp.game || !mp.game.signal) return;
    g.from = this.from(mp, g); const to = g.from;
    if (!to) { this.say(I18N.say('Nobody in the race has this course on their page right now: waiting for the host.')); return; }
    g.at = Date.now(); g.asked = g.next + this.WIN; try { mp.game.signal.send(to, { k: 'rwq', h: g.h, i: g.next, j: g.asked, r: again ? 1 : 0 }); } catch (e) { } },
  // (the pieces queued: sent as the requests come in and as the page's timers come round, 40 a second on average - 12
  // while this page races - and a dozen at most at once, however long the timers were held back)
  flush(mp) { const now = performance.now(), rate = mp.phase === 'race' ? this.RATE_RACE : this.RATE;
    if (this.tokAt == null) { this.tokAt = now; this.tok = 2; }
    this.tok = Math.min(this.CAP, this.tok + (now - this.tokAt) * rate / 1000); this.tokAt = now;
    while (this.tok >= 1 && this.q.length) { const m = this.q.shift(), O = this.out.get(m.h); if (!O || !mp.game || !mp.game.signal) continue; this.tok -= 1;
      try { mp.game.signal.send(m.to, { k: 'rwc', h: m.h, i: m.i, n: O.n, d: O.b64.slice(m.i * this.CH, (m.i + 1) * this.CH) }); } catch (e) { } } },
  pump(mp) { this.flush(mp); if (this.q.length && !this.qT) this.qT = setInterval(() => { this.flush(mp); if (!this.q.length) { clearInterval(this.qT); this.qT = null; } }, 40); },
  // (once a second: a course this page could not get looked for again every ten seconds; one it should have laid out and
  // has not, with nothing under way to get it or lay it out, laid out again; a fetch gone quiet three seconds asked again,
  // of another page after three tries)
  idle(mp) { const g = this.get, c = mp.cfg, now = Date.now();
    if (this.lost && !g && c && c.co === 'rw' && this.keyOf(c.rw) === this.lost && this.bad !== this.stageKey(c) && now - this.lostAt > 10000) { this.lostAt = now; mp.stageSoon(); }
    if (c && c.co === 'rw' && c.rw && mp.game && (mp.phase === 'lobby' || mp.phase === 'watch') && !this.ready(c) && !g && !this.busy && !this.layT && !this.lost && this.bad !== this.stageKey(c) && now - this.stAt > 4000) { this.stAt = now; mp.stageSoon(); }
    if (!g || now - g.at < 3000) return; g.tries++; if (g.tries % 3 === 0) g.rot = true;
    this.ask(mp, true); }
});
{ // (the pieces as they come in: how much of the course is in, in the presence; a request answered at once)
  const sig0 = MPRW.sig, done0 = MPRW.done, detach0 = MPRW.detach;
  MPRW.sig = function (mp, from, d) { sig0.call(this, mp, from, d); const g = this.get;
    if (d && d.k === 'rwc' && g && g.h === d.h && g.n) this.cgSet(mp, g.h, Math.min(99, Math.round(100 * g.next / g.n))); };
  MPRW.done = async function (mp, g) { await done0.call(this, mp, g); if (this.lost === g.h) this.cgSet(mp, g.h, 'x'); };
  MPRW.detach = function () { detach0.call(this); clearTimeout(this.layT); this.layT = 0; this.layK = ''; this.cgJ = ''; this.bad = ''; this.failN = 0; this.tokAt = null; this.busy = null; };
  // (the settings heard: see MP60.after)
  const apply0 = MP.applyCfg; MP.applyCfg = function (c) { apply0.call(this, c); MP60.after(this); };
}
