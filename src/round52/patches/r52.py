# Round 52: the menus. The Real roads tab lost its stage setup - its facts, map, time of day, weather and the way the
# weather goes through the stage - when it was reached from Race friends (Race friends hides the stage setup and gave
# it back only to the Single stage tab; Rallycross lost it the same way). A real circuit's laps are picked on the menu
# and kept there (the map's own laps row is gone: a course's laps were the ones it was made with, put back each time it
# was opened); its board is its own for other laps than its own, and under snow. Race friends' real circuits are run
# for 1 to 10 laps (they started at 3). And a race against friends no longer sends everyone back to the start under a
# driver watching its replay: the whole replay holds the race as the highlights do (four minutes at most), and a driver
# still watching when the others go back stays in it, the race's cars kept for it, and comes back to the start after.
# Applied to the round 51 builds (core: patch); the artifact's highlights module (hl24.js, made hl52.js: patch_hl).
# Each replacement must match exactly the stated number of times.
import sys

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:90]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def hl(rep):
    # ---- the whole replay is watching too: the race held for it as for the highlights (see hlHold) ----
    rep("  hlHold(now) { const w = !!(Replay.on && Replay.reel) ||",
        "  // (round 52: the whole replay as well as the highlights - before, going on from the highlights to the whole replay let\n"
        "  // the race go, and ten seconds later everyone was sent back to the start, the driver watching taken out of it)\n"
        "  hlHold(now) { const w = !!(Replay.on && !Replay.fb && this.phase === 'done' && !this.backDue) ||")
    rep("if (this.phase === 'done' && !(Replay.on && Replay.reel)) { this.banner(",
        "if (this.phase === 'done' && !Replay.on) { this.banner(")  # (not over the whole replay either: the results would come up over it)
    rep("const L = this.reel; if (!L) return; this.reel = null; this.rng = null; Snd.slowmo(0); if (MP.game) MP.hlWatch(false);",
        "const L = this.reel; if (!L) return; this.reel = null; this.rng = null; Snd.slowmo(0); if (MP.game && !on) MP.hlWatch(false); // (round 52: on into the whole replay, still watching)")

def patch(path, stamp_old, stamp_new):
    st, rep = mk(open(path, encoding='utf-8').read(), path)
    rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")
    # ==== the stage setup given back on leaving Race friends ====
    rep("  leaveMenu() { $('#mpSetup').hidden = true; $('#go').disabled = false; if (this.game) this.leave(true); window.__mpDmg = null; Damage.render(); },",
        "  // (round 52: the stage setup it hid given back - the facts, the map, the time of day and the weather - which the Real\n"
        "  // roads and Rallycross tabs use as well; it was given back only by the Single stage tab, so either reached from here\n"
        "  // had none. Full rally hides it again)\n"
        "  leaveMenu() { $('#mpSetup').hidden = true; $('#stageSetup').hidden = false; $('#go').disabled = false; if (this.game) this.leave(true); window.__mpDmg = null; Damage.render(); },")
    # ==== a real circuit's laps, picked on the menu ====
    rep("const RW_KIND = { p2p: 'Point to point', rt: 'There and back', loop: 'Circuit' };",
        "const RW_KIND = { p2p: 'Point to point', rt: 'There and back', loop: 'Circuit' };\n"
        "// (round 52) the laps a circuit is run for: picked on the menu and kept there, for whichever circuit is opened (in a race\n"
        "// against friends the host's). A course keeps the laps it was made with only in its code - part of its name, as it\n"
        "// were - and a run for other laps goes on a board of its own (see rwTag)\n"
        "const RW_LAPS = [1, 2, 3, 4, 5, 6, 8, 10];\n"
        "function rwOwnLaps(K) { const c = K && K.code ? rwCodeRead(K.code) : null; return c && c.laps ? c.laps : (K && K.laps) || 1; }")
    rep("cur: null, busy: false, opt: Object.assign({ snow: false }, lsGet('sr86.realopt', {}) || {}),",
        "cur: null, busy: false, opt: (o => { if (!RW_LAPS.includes(o.laps)) o.laps = 3; return o; })(Object.assign({ snow: false, laps: 3 }, lsGet('sr86.realopt', {}) || {})),")
    rep("    on('#realNew', () => RWMap.open(this.cur && this.cur.K ? { wp: this.cur.K.wp, kind: this.cur.K.kind, laps: this.cur.K.laps } : null));",
        "    on('#realNew', () => RWMap.open(this.cur && this.cur.K ? { wp: this.cur.K.wp, kind: this.cur.K.kind, laps: rwOwnLaps(this.cur.K) } : null));")
    rep("    on('#realEdit', () => { if (this.cur && this.cur.K) RWMap.open({ wp: this.cur.K.wp, kind: this.cur.K.kind, laps: this.cur.K.laps, name: this.cur.K.name }); });",
        "    on('#realEdit', () => { if (this.cur && this.cur.K) RWMap.open({ wp: this.cur.K.wp, kind: this.cur.K.kind, laps: rwOwnLaps(this.cur.K), name: this.cur.K.name }); });")
    rep("    for (const n of [1, 2, 3, 5, 10]) on('#real_lp_' + n, () => { if (!this.cur || this.cur.K.kind !== 'loop') return; this.cur.K.laps = n; this.use(this.cur); });",
        "    for (const n of RW_LAPS) on('#real_lp_' + n, () => { this.opt.laps = n; lsSet('sr86.realopt', this.opt); if (this.cur && this.cur.K && this.cur.K.kind === 'loop') this.use(this.cur); else this.render(); });")
    rep("    const K = this.cur && this.cur.K, lp = $('#realLapsRow'); if (lp) lp.hidden = !(K && K.kind === 'loop'); if (K) for (const n of [1, 2, 3, 5, 10]) { const bt = $('#real_lp_' + n); if (bt) bt.setAttribute('aria-pressed', K.laps === n ? 'true' : 'false'); }",
        "    const K = this.cur && this.cur.K, lp = $('#realLapsRow'); if (lp) lp.hidden = !(K && K.kind === 'loop'); for (const n of RW_LAPS) { const bt = $('#real_lp_' + n); if (bt) bt.setAttribute('aria-pressed', this.opt.laps === n ? 'true' : 'false'); }")
    rep("  async keep(K, txt) { const blob = await rwGzip(txt || rwPackOut(K)); await RWDB.put('pack', K.code, { name: K.name, kind: K.kind, laps: K.laps, len: K.len,",
        "  async keep(K, txt) { const blob = await rwGzip(txt || rwPackOut(K)); await RWDB.put('pack', K.code, { name: K.name, kind: K.kind, laps: rwOwnLaps(K), len: K.len,")
    rep("    try { const K = rwPackIn(await rwGunzip(await e.gz.arrayBuffer())); K.laps = e.laps || K.laps; this.use({ K, own: true }); return true; } catch (err) { return false; } },",
        "    try { const K = rwPackIn(await rwGunzip(await e.gz.arrayBuffer())); this.use({ K, own: true }); return true; } catch (err) { return false; } },")
    rep("  use(c) { this.cur = c; const K = c.K; busyThen(() => {",
        "  use(c) { this.cur = c; const K = c.K; if (K && K.kind === 'loop') K.laps = this.opt.laps; /* (round 52: the menu's laps) */ busyThen(() => {")
    rep("  const T = generateStage('real-' + K.code, { real: { pack: K, look, surface } }); T.look0 = look; T.rwSnow = snow; T.rwRg = rwRegion(K, look);",
        "  const T = generateStage('real-' + K.code, { real: { pack: K, look, surface } }); T.look0 = look; T.rwSnow = snow; T.rwRg = rwRegion(K, look); T.rwLaps0 = rwOwnLaps(K);")
    # (a course of the game's named in the page's address and its link by its own name - before, by its code, by which only
    # a course kept on the page is found: the page opened again on one, or a link to one sent, found nothing)
    rep("const m = /(?:^|[#&])real(?:=([0-9a-z]+))?(?=$|&)/i.exec(location.hash || '');", "const m = /(?:^|[#&])real(?:=([0-9a-z_]+))?(?=$|&)/i.exec(location.hash || '');")
    rep("if (T.real) { try { history.replaceState(null, '', location.pathname + location.search + '#real=' + T.real.code); } catch (e) { } return; }",
        "if (T.real) { try { history.replaceState(null, '', location.pathname + location.search + '#real=' + (T.real.preset || T.real.code)); } catch (e) { } return; }")
    rep("const url = location.origin + location.pathname + '#real=' + K.code;", "const url = location.origin + location.pathname + '#real=' + (K.preset || K.code);")
    rep("const K = rwPackIn(await rwGunzip(await r.arrayBuffer())); K.name = p.name; this.use({ K, preset: p.id });",
        "const K = rwPackIn(await rwGunzip(await r.arrayBuffer())); K.name = p.name; K.preset = p.id; this.use({ K, preset: p.id });")
    rep("  return JSON.stringify(K, (k, v) => k === '_rt' ? undefined :", "  return JSON.stringify(K, (k, v) => k === '_rt' || k === 'preset' ? undefined :")  # (not in its file)
    # (the Real roads tab: the laps and the season under the course picked, not under the list of courses)
    rep('<p id="realNote" class="small">Pick a course, or make one on the map.</p></div>\n',
        '<p id="realNote" class="small">Pick a course, or make one on the map.</p></div>\n'
        '      <div class="mpopt" id="realLapsRow" hidden><span>Laps</span><div class="assist lp8">' + ''.join(f'<button id="real_lp_{n}" type="button">{n}</button>' for n in (1, 2, 3, 4, 5, 6, 8, 10)) + '</div></div>\n'
        '      <div class="mpopt"><span>Season</span><div class="assist"><button id="realSnow" type="button">Under snow</button></div></div>\n')
    rep('      <div id="realList"></div>\n      <div class="mpopt" id="realLapsRow" hidden><span>Laps</span><div class="assist"><button id="real_lp_1" type="button">1</button><button id="real_lp_2" type="button">2</button><button id="real_lp_3" type="button">3</button><button id="real_lp_5" type="button">5</button><button id="real_lp_10" type="button">10</button></div></div>\n      <div class="mpopt"><span>Season</span><div class="assist"><button id="realSnow" type="button">Under snow</button></div></div>\n',
        '      <div id="realList"></div>\n')
    rep(".mpopt .assist.mp4{flex-wrap:wrap} .mpopt .assist.mp4 button{flex:1 1 40%}",
        ".mpopt .assist.mp4{flex-wrap:wrap} .mpopt .assist.mp4 button{flex:1 1 40%} .assist.lp8 button{flex:1 1 0;min-width:0;padding:5px 0}")
    # (the map: no laps of its own - a note that they are picked on the menu in their place)
    rep('<div class="assist" id="rmLaps" role="group"><span>Laps</span><button id="rmL_1" type="button">1</button><button id="rmL_2" type="button">2</button><button id="rmL_3" type="button">3</button><button id="rmL_5" type="button">5</button><button id="rmL_10" type="button">10</button></div>',
        '<p id="rmLapNote" class="small" hidden>The number of laps is picked on the menu.</p>')
    rep("for (const k of ['p2p', 'rt', 'loop']) on('#rmK_' + k, () => { this.kind = k; this.changed(); }); for (const n of [1, 2, 3, 5, 10]) on('#rmL_' + n, () => { this.laps = n; this.bar(); });",
        "for (const k of ['p2p', 'rt', 'loop']) on('#rmK_' + k, () => { this.kind = k; this.changed(); });")
    rep(" this.el.querySelector('#rmLaps').hidden = this.kind !== 'loop';\n    for (const n of [1, 2, 3, 5, 10]) this.el.querySelector('#rmL_' + n).setAttribute('aria-pressed', this.laps === n ? 'true' : 'false'); },",
        " this.el.querySelector('#rmLapNote').hidden = this.kind !== 'loop'; },")
    # (a board of its own: a real circuit run for other laps than its own, and a real course under snow - before, both on
    # the course's one board, among times set for other laps and on dry roads)
    rep("const STAGE_VER = 13, recKey = seed => (STAGE_VER > 1 ? seed + '~' + STAGE_VER : String(seed)) + regTag() + condTag() +",
        "const STAGE_VER = 13, recKey = seed => (STAGE_VER > 1 ? seed + '~' + STAGE_VER : String(seed)) + regTag() + rwTag() + condTag() +")
    rep("function regTag() { const T = G.T;",
        "function rwTag() { const T = G.T; if (!T || !T.real) return ''; return (T.rwLaps && T.rwLaps0 && T.rwLaps !== T.rwLaps0 ? '~L' + T.rwLaps : '') + (T.rwSnow ? '~sn' : ''); } // (round 52)\n"
        "function regTag() { const T = G.T;")
    # ==== Race friends: a real circuit's laps from 1 ====
    # (pages that run a real circuit for 1, 2 or 10 laps, and keep a driver in its replay, race only each other)
    rep("const MP_V = 12, MP_MAX = 8, MP_HZ = 30, MP_HZ_P2P = 60, MP_CODE = 'abcdefghjkmnpqrstuvwxyz23456789', MP_WIDE = 1.8;",
        "const MP_V = 13, MP_MAX = 8, MP_HZ = 30, MP_HZ_P2P = 60, MP_CODE = 'abcdefghjkmnpqrstuvwxyz23456789', MP_WIDE = 1.8;\n"
        "// (round 52) the laps a race can be run for: a rallycross race's as before, a real circuit's from one lap (they started at\n"
        "// three); laps a course cannot have taken as the nearest it can, the same on every page (the host's own too)\n"
        "const MP_LAPS = { rx: [3, 4, 5, 6, 8], rw: [1, 2, 3, 4, 5, 6, 8, 10] };\n"
        "function mpLapsFit(co, v) { const L = MP_LAPS[co === 'rx' ? 'rx' : 'rw']; v = Number.isInteger(v) ? v : 5; if (L.includes(v)) return v; let b = L[0]; for (const x of L) if (Math.abs(x - v) < Math.abs(b - v)) b = x; return b; }")
    rep('<div class="mpopt" id="mpLapRow" hidden><span>Laps</span><div class="assist"><button id="mp_lp3" type="button">3</button><button id="mp_lp4" type="button">4</button><button id="mp_lp5" type="button">5</button><button id="mp_lp6" type="button">6</button><button id="mp_lp8" type="button">8</button></div></div>',
        '<div class="mpopt" id="mpLapRow" hidden><span>Laps</span><div class="assist lp8">' + ''.join(f'<button id="mp_lp{n}" type="button">{n}</button>' for n in (1, 2, 3, 4, 5, 6, 8, 10)) + '</div></div>')
    rep("lp: [3, 4, 5, 6, 8].includes(c.lp) ? c.lp : 5,", "lp: mpLapsFit(c.co, c.lp),")
    rep("    for (const v of [3, 4, 5, 6, 8]) on('#mp_lp' + v, 'click', () => this.setRule({ lp: v }));",
        "    for (const v of MP_LAPS.rw) on('#mp_lp' + v, 'click', () => this.setRule({ lp: mpLapsFit(this.cfg && this.cfg.co, v) }));")
    rep("on('#mp_co1', 'click', () => this.setCfg({ co: 'rx', fm: 'side' }));",
        "on('#mp_co1', 'click', () => this.setCfg({ co: 'rx', fm: 'side', lp: mpLapsFit('rx', this.cfg && this.cfg.lp) }));")
    rep("for (const v of [3, 4, 5, 6, 8]) { const b = $('#mp_lp' + v); if (b) b.setAttribute('aria-pressed', c.lp === v ? 'true' : 'false'); }",
        "for (const v of MP_LAPS.rw) { const b = $('#mp_lp' + v); if (b) { b.setAttribute('aria-pressed', c.lp === v ? 'true' : 'false'); b.hidden = rx && !MP_LAPS.rx.includes(v); } }")
    # ==== Race friends: a driver watching the race's replay when the others go back to the start ====
    rep("  back() { RaceEvents.clear(); // the race is over, and everyone at the start again (a driver who watched it, ready for this one, still ready)\n    const keep = this.phase === 'watch' ? this.rdy : 0;",
        "  back() { // the race is over, and everyone at the start again (a driver who watched it, ready for this one, still ready)\n"
        "    // (round 52: a driver watching this race's replay - its highlights or the whole of it - is not taken out of it: the\n"
        "    // race's cars kept as they were for it and nothing of the room's next race taken in meanwhile, the others shown it\n"
        "    // watching and not ready; at the start when the replay is closed, see backNow. Before, the replay was closed under it)\n"
        "    if (Replay.on && !Replay.fb && this.phase === 'done') { if (!this.backDue) { this.backDue = true; this.rdy = 0; this.pub({ ph: 'lobby', rdy: 0, s: null, ft: null, p: 0, sp: null, hn: 0, rx: null, dm: null, bl: null, hm: null, hs: null, hw: 0, rv: 1 }); } return; }\n"
        "    this.backDue = false; RaceEvents.clear(); const keep = this.phase === 'watch' ? this.rdy : 0;")
    rep("    this.rdy = keep; this.pub({ ph: 'lobby', rdy: keep, s: null, ft: null, p: 0, car: G.spec.id, sp: null, hn: 0, rx: null, dm: null, bl: null, hm: null, hs: null, hw: 0 }); this.stageSoon(); this.render();\n  },",
        "    this.rdy = keep; this.pub({ ph: 'lobby', rdy: keep, s: null, ft: null, p: 0, car: G.spec.id, sp: null, hn: 0, rx: null, dm: null, bl: null, hm: null, hs: null, hw: 0, rv: 0 }); this.stageSoon(); this.render();\n  },\n"
        "  // (the replay closed after the others went back: this page at the start too, and on the race the room is on now - one\n"
        "  // under way watched from the room, the next raced)\n"
        "  backNow() { if (!this.backDue) return false; this.back(); if (this.game && this.cfg) { this.cfgKey = ''; this.applyCfg(this.cfg); } return true; },")
    rep("  take(p) {\n    const P = p.presence || {}, r = this.rivals.get(p.peer);",
        "  take(p) {\n    if (this.backDue) return; // (round 52: the race's cars kept as they were for its replay, see back)\n    const P = p.presence || {}, r = this.rivals.get(p.peer);")
    rep("    if (kind === 2) { if (buf.byteLength > 1600) return;", "    if (kind === 2) { if (buf.byteLength > 1600 || this.backDue) return;")
    rep("    let r = this.rivals.get(peer);\n    if (!r) { if (this.phase !== 'race' || !this.gr.includes(peer)) return;",
        "    if (this.backDue) return; // (round 52: see back)\n    let r = this.rivals.get(peer);\n    if (!r) { if (this.phase !== 'race' || !this.gr.includes(peer)) return;")
    rep("onMenu() { if (this.phase === 'race' || this.phase === 'done') { if (this.phase === 'race') this.retire(); this.phase = 'lobby'; this.clearRivals(); this.rdy = 0; this.ownCar(); this.pub({ ph: 'lobby', s: null, rdy: 0, car: G.spec.id, hn: 0, rx: null, dm: null, bl: null, hm: null, hs: null, hw: 0 }); }",
        "onMenu() { if (this.phase === 'race' || this.phase === 'done') { if (this.phase === 'race') this.retire(); this.phase = 'lobby'; this.backDue = false; this.clearRivals(); this.rdy = 0; this.ownCar(); this.pub({ ph: 'lobby', s: null, rdy: 0, car: G.spec.id, hn: 0, rx: null, dm: null, bl: null, hm: null, hs: null, hw: 0, rv: 0 }); }")
    rep("  begin(c) {\n    this.round = c.rd;", "  begin(c) {\n    this.backDue = false; this.round = c.rd;")
    rep("    const g = this.game; if (!g) return; MPRW.detach();", "    const g = this.game; if (!g) return; MPRW.detach(); this.backDue = false;")
    rep("P.ph === 'out' ? 'race|retired' : isHost ? 'race|host' :", "P.ph === 'out' ? 'race|retired' : P.rv === 1 ? 'race|watching the replay' : isHost ? 'race|host' :")
    # (the replay: the whole of it watching too; closed after the others went back, at the start)
    rep("} else { this.kind = this.kind || 'auto'; this.startUI(); showScreen('replay'); }",
        "} else { this.kind = this.kind || 'auto'; this.startUI(); showScreen('replay'); if (MP.game) MP.hlWatch(true); }")
    rep("if (!this.on) return; const W = this.was; this.on = false; if (this.reel) this.reelEnd(); MP.replayEnd();",
        "if (!this.on) return; const W = this.was; this.on = false; if (this.reel) this.reelEnd(); MP.replayEnd(); if (MP.game && !this.fb) MP.hlWatch(false);")
    rep("    if (MP.game && MP.phase === 'done' && G.finShown) { showScreen('hud'); MP.results(); return; } // (a race against friends: its results again)",
        "    if (MP.game && MP.backDue && MP.backNow()) return; // (round 52: the others went back meanwhile: at the start with them)\n"
        "    if (MP.game && MP.phase === 'done' && G.finShown) { showScreen('hud'); MP.results(); return; } // (a race against friends: its results again)")
    # ==== the new words, in each language ====
    rep("for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });",
        "{ const K = ['race|watching the replay', 'The number of laps is picked on the menu.'], L = { ko: ['리플레이 보는 중', '랩 수는 메뉴에서 고릅니다.'], ja: ['リプレイ視聴中', '周回数はメニューで選びます。'], zh: ['正在看回放', '圈数在菜单中选择。'],\n"
        "    es: ['viendo la repetición', 'El número de vueltas se elige en el menú.'], fr: ['regarde le replay', 'Le nombre de tours se choisit dans le menu.'], de: ['sieht die Wiederholung', 'Die Zahl der Runden wird im Menü gewählt.'] }; // (round 52)\n"
        "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K);\n"
        "    for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n"
        "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });")
    if 'hlHold(now) {' in st['s']: hl(rep)
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f"{path}: {st['n']} replacements")

def patch_hl(src, dst):
    st, rep = mk(open(src, encoding='utf-8').read(), src)
    hl(rep)
    open(dst, 'w', encoding='utf-8').write(st['s'])
    print(f"{dst}: {st['n']} replacements")

if __name__ == '__main__':
    if sys.argv[1] == '--hl': patch_hl(sys.argv[2], sys.argv[3])
    else: patch(sys.argv[1], sys.argv[2], sys.argv[3])
