# Round 60: Race Friends on real roads, laid out on every driver's page and not only the host's.
#  - A page's presence in a race room kept under the room's cap (4096 bytes): past it, a change was refused without a
#    word, and a host's carries the race's settings - a new course, the start - so the others never heard of them. The
#    parts the others can do without shed when it would not fit (MP60.pub, MP60.shed); a race's lap times and awards
#    taken out of it once everyone is back in the room.
#  - Each page's word on the course (cg), shown by each driver; Ready pressed while the course is coming kept for when
#    it is laid out (cw); the host's start waiting for the drivers still getting it (cfg.wa), and the race started the
#    moment they have it.
#  - The course laid out a moment after the page says so, a failure caught, tried again and said; a page whose stage was
#    replaced, or whose fetch went quiet, lays it out again; the pieces of a course sent quicker and as the requests come,
#    asked of a page that has it; a room left without its host taken over by a page that has the course.
# Applied to the round 59 builds (work/site59, work/art59). Each replacement must match exactly once.
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

# the texts added, in the game's languages (round 60)
I18N = r"""{ const K = ['Getting the course… {0}%', 'Laying the course out…', 'The course could not be laid out on this page. Trying again…', 'The course could not be laid out on this page: {0}',
    'Nobody in the race has this course on their page right now: waiting for the host.', 'race|getting the course {0}%', 'race|laying the course out', 'race|could not get the course', 'race|ready once it is in',
    'race|sitting this one out', 'Ready once the course is in', 'Ready ✓ once the course is in (tap to undo)', 'Sitting this one out (tap to race)', 'Start when everyone has the course',
    'Starting when everyone has the course (tap to start now)', '{0} still getting the course.', 'Starting as soon as everyone has the course.', 'The host starts the race as soon as everyone has the course.'];
  const L = {
    ko: ['코스 받는 중… {0}%', '코스를 만드는 중…', '이 페이지에서 코스를 만들지 못했습니다. 다시 시도하는 중…', '이 페이지에서 코스를 만들지 못했습니다: {0}',
      '지금 레이스에 이 코스를 가진 사람이 없습니다. 방장을 기다리는 중입니다.', '코스 받는 중 {0}%', '코스 만드는 중', '코스를 받지 못함', '코스가 오면 준비',
      '이번 레이스는 쉼', '코스가 오면 준비', '코스가 오면 준비 ✓ (눌러서 취소)', '이번 레이스는 쉼 (눌러서 참가)', '모두 코스를 받으면 시작',
      '모두 코스를 받으면 시작합니다 (눌러서 지금 시작)', '{0}명이 아직 코스를 받는 중입니다.', '모두 코스를 받는 대로 시작합니다.', '방장이 모두 코스를 받는 대로 레이스를 시작합니다.'],
    ja: ['コースを受信中… {0}%', 'コースを生成中…', 'このページでコースを生成できませんでした。再試行中…', 'このページでコースを生成できませんでした：{0}',
      '今このコースを持っている参加者がいません。ホストを待っています。', 'コース受信中 {0}%', 'コース生成中', 'コースを受信できず', 'コースが届いたら準備完了',
      '今回は見送り', 'コースが届いたら準備完了', 'コースが届いたら準備完了 ✓（タップで取り消し）', '今回は見送り（タップで参加）', '全員にコースが届いたらスタート',
      '全員にコースが届いたらスタートします（タップで今すぐスタート）', '{0}人がまだコースを受信中です。', '全員にコースが届きしだいスタートします。', '全員にコースが届きしだい、ホストがレースをスタートします。'],
    zh: ['正在获取赛道… {0}%', '正在生成赛道…', '无法在此页面上生成赛道。正在重试…', '无法在此页面上生成赛道：{0}',
      '目前比赛中没有人的页面上有这条赛道：正在等待房主。', '正在获取赛道 {0}%', '正在生成赛道', '无法获取赛道', '赛道到了就准备',
      '这场不参加', '赛道到了就准备', '赛道到了就准备 ✓（点按取消）', '这场不参加（点按参加）', '所有人都有赛道后开始',
      '所有人都有赛道后开始（点按立即开始）', '还有{0}人正在获取赛道。', '所有人都有赛道后立即开始。', '所有人都有赛道后，房主会立即开始比赛。'],
    es: ['Recibiendo el recorrido… {0}%', 'Creando el recorrido…', 'No se pudo crear el recorrido en esta página. Reintentando…', 'No se pudo crear el recorrido en esta página: {0}',
      'Ahora mismo nadie en la carrera tiene este recorrido en su página: esperando al anfitrión.', 'recibiendo el recorrido {0}%', 'creando el recorrido', 'no pudo recibir el recorrido', 'listo en cuanto llegue',
      'no corre esta', 'Listo en cuanto llegue el recorrido', 'Listo ✓ en cuanto llegue el recorrido (toca para deshacer)', 'No corres esta (toca para correr)', 'Empezar cuando todos tengan el recorrido',
      'Empieza cuando todos tengan el recorrido (toca para empezar ya)', '{0} todavía recibiendo el recorrido.', 'Se empieza en cuanto todos tengan el recorrido.', 'El anfitrión empieza la carrera en cuanto todos tengan el recorrido.'],
    fr: ['Réception du parcours… {0} %', 'Création du parcours…', 'Impossible de créer le parcours sur cette page. Nouvel essai…', 'Impossible de créer le parcours sur cette page : {0}',
      'Personne dans la course n’a ce parcours sur sa page pour le moment : en attente de l’hôte.', 'reçoit le parcours {0} %', 'crée le parcours', 'n’a pas pu recevoir le parcours', 'prêt dès qu’il arrive',
      'ne court pas celle-ci', 'Prêt dès que le parcours est là', 'Prêt ✓ dès que le parcours est là (touchez pour annuler)', 'Vous ne courez pas celle-ci (touchez pour courir)', 'Lancer quand tout le monde a le parcours',
      'Départ quand tout le monde a le parcours (touchez pour lancer maintenant)', '{0} encore en train de recevoir le parcours.', 'Départ dès que tout le monde a le parcours.', 'L’hôte lance la course dès que tout le monde a le parcours.'],
    de: ['Strecke wird geladen… {0} %', 'Strecke wird gebaut…', 'Die Strecke konnte auf dieser Seite nicht gebaut werden. Neuer Versuch…', 'Die Strecke konnte auf dieser Seite nicht gebaut werden: {0}',
      'Gerade hat niemand im Rennen diese Strecke auf seiner Seite: Warte auf den Gastgeber.', 'lädt die Strecke {0} %', 'baut die Strecke', 'konnte die Strecke nicht laden', 'bereit, sobald sie da ist',
      'setzt diesmal aus', 'Bereit, sobald die Strecke da ist', 'Bereit ✓, sobald die Strecke da ist (tippen zum Zurücknehmen)', 'Du setzt diesmal aus (tippen zum Mitfahren)', 'Starten, sobald alle die Strecke haben',
      'Start, sobald alle die Strecke haben (tippen, um jetzt zu starten)', 'Noch beim Laden der Strecke: {0}.', 'Start, sobald alle die Strecke haben.', 'Der Gastgeber startet das Rennen, sobald alle die Strecke haben.'] }; // (round 60)
  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K);
    for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }
"""

def page(st, rep):
    mod = open(os.path.join(HERE, 'r60_mp.js'), encoding='utf-8').read()
    M47 = "// ==== ROUND 47: A CIRCUIT'S LAPS, TIMED AS RACING SIMS TIME THEM ===="
    rep(M47, mod + "\n" + M47)
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    rep(MERGE, I18N + MERGE)
    # ---- the presence: under the room's cap (see MP60.pub) ----
    rep("  pub(patch) { if (!this.game) return; if (patch.car != null) { const S = carById(patch.car); patch.cb = S && S.cu ? cuCode(S.cu) : null; patch.lk = S && !S.cu ? (Looks.codeOf(S.id) || null) : null; } for (const k in patch) { if (patch[k] == null) delete this.mine[k]; else this.mine[k] = patch[k]; } this.game.presence(patch).catch(() => {}); },",
        "  pub(patch) { MP60.pub(this, patch); }, // (round 60: kept under the room's cap, the parts the others can do without shed - see MP60.pub. Before, a change past it was lost without a word)")
    # (back in the room: the race's lap times and awards out of the presence too)
    rep("hm: null, hs: null, hw: 0, rv: 0 }); this.stageSoon(); this.render();",
        "hm: null, hs: null, hw: 0, rv: 0, lt: null, aw: null }); this.stageSoon(); this.render(); // (round 60: lt, aw - a long race's lap times kept on took the presence toward its cap)")
    # ---- Ready before the course is in; the host's start waiting for it ----
    rep("else if (!(this.cfg && this.cfg.co === 'rw') || MPRW.ready(this.cfg)) this.start(); return; }",
        "else if (!(this.cfg && this.cfg.co === 'rw') || MPRW.ready(this.cfg)) MP60.startOrHold(this); return; } // (round 60: waiting for the drivers still getting the course - see MP60.startOrHold)")
    rep("if (!this.rdy && this.cfg && this.cfg.co === 'rw' && !MPRW.ready(this.cfg)) return; // (not ready before the course is laid out here)",
        "if (!this.rdy && this.cfg && this.cfg.co === 'rw' && !MPRW.ready(this.cfg)) { MP60.want(this); return; } // (round 60: Ready pressed before the course is laid out here, kept for when it is - see MP60.want)")
    rep("if (!MPRW.stage(this, c)) { if (this.rdy && !this.host) { this.rdy = 0; this.pub({ rdy: 0 }); } this.render(); return; } } else { MPRW.say('');",
        "if (!MPRW.stage(this, c)) { if (this.rdy && !this.host) { this.rdy = 0; this.cw = 1; this.pub({ rdy: 0, cw: 1 }); } this.render(); return; } } else { MPRW.say(''); MPRW.cgSet(this, '-', 'n'); // (round 60: a driver ready on the course before, ready again once the new one is laid out)")
    rep("const T = G.T; T.rallyCond = this.condFor(T, c); Atmos.apply(T, T.rallyCond); if (G.state === 'menu') renderSetupLine();\n    this.render();\n  },",
        "const T = G.T; T.rallyCond = this.condFor(T, c); Atmos.apply(T, T.rallyCond); if (G.state === 'menu') renderSetupLine();\n    MP60.laid(this); this.render(); // (round 60: Ready pressed while it was coming - see MP60.laid)\n  },")
    rep("this.rdy = 0; this.pub({ ph: 'grid', rr: c.rd, rdy: 0, ft: null,", "this.rdy = 0; this.cw = 0; this.pub({ ph: 'grid', rr: c.rd, rdy: 0, cw: null, ft: null,")
    rep("this.rdy = 0; this.pub(Object.assign({ v: MP_V, jt: this.jt,", "this.rdy = 0; this.cw = 0; this.pub(Object.assign({ v: MP_V, jt: this.jt,")
    rep("this.cfgKey = ''; this.goAt = 0; this.rdy = 0; this.seen.clear();", "this.cfgKey = ''; this.goAt = 0; this.rdy = 0; this.cw = 0; this.seen.clear();")
    rep("const o = { rd, ph: 'race', go: 0, ld: Math.round(this.now()), ko: [] };", "const o = { rd, ph: 'race', go: 0, ld: Math.round(this.now()), ko: [], wa: 0 }; // (round 60: wa, the start no longer waited for)")
    rep("      gd: Array.isArray(c.gd) && c.gd.length === 3 ?", "      wa: mpNum(c.wa, 0, 1e15) || 0, // (round 60: when the host asked to start, waiting for the drivers still getting the course)\n      gd: Array.isArray(c.gd) && c.gd.length === 3 ?")
    rep("this.hostT -= rt; if (this.hostT <= 0) { this.hostT = 1; this.pickHost(); } // (a host gone quiet is noticed without news)",
        "this.hostT -= rt; if (this.hostT <= 0) { this.hostT = 1; this.pickHost(); } // (a host gone quiet is noticed without news)\n    MP60.tick(this, rt); // (round 60: the host's start, once every driver has the course)")
    # (a room left without its host: a driver with the course laid out takes it over before one without)
    rep("const L = this.drivers().filter(p => this.fresh(p)).sort((a, b) => (mpNum(a.presence.jt, 0, 1e15) || 0) - (mpNum(b.presence.jt, 0, 1e15) || 0) || (a.peer < b.peer ? -1 : 1));",
        "const L = this.drivers().filter(p => this.fresh(p)).sort((a, b) => MP60.hasLast(this, b) - MP60.hasLast(this, a) || (mpNum(a.presence.jt, 0, 1e15) || 0) - (mpNum(b.presence.jt, 0, 1e15) || 0) || (a.peer < b.peer ? -1 : 1)); // (round 60: one with the course first)")
    # ---- the room as shown: each driver's course, the status, the button ----
    rep("mel('small', { text: lag ? st + ' · ' + lag : st, translate: 'no' })", "mel('small', (s => ({ text: lag ? s + ' · ' + lag : s, translate: 'no', class: s !== st ? 'mpcg' : '' }))(MP60.rowSt(this, p, P, away, st)))")
    # (a driver's course, a longer word than ready or not: on a line of its own under the name and car, which it would
    # otherwise squeeze out)
    rep(".mpplayers small{font-weight:700;font-size:13px}", ".mpplayers small{font-weight:700;font-size:13px}\n.mpplayers small.mpcg{grid-column:1/-1;grid-row:2;font-weight:600}")
    rep("    const rn = c && c.sr > 1 ? (c.sx ? 1 : c.sn) : 0;", "    MP60.status(this, $('#mpStatus'), c, racing); // (round 60: who is still getting the course)\n    const rn = c && c.sr > 1 ? (c.sx ? 1 : c.sn) : 0;")
    rep("    if (c && c.co === 'rw' && !MPRW.ready(c) && !(this.host && racing)) { go.textContent = I18N.say(MPRW.lost && MPRW.lost === MPRW.keyOf(c.rw) ? 'Course not on this page' : 'Getting the course…'); go.disabled = !this.rdy; }",
        "    MP60.goBtn(this, go, c, racing); // (round 60: Ready while the course is coming; the host's start waiting for it - see MP60.goBtn)")

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    page(st, rep)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
