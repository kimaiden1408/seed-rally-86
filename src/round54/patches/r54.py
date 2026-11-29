# Round 54: the look back from the driver's seat quicker; one race order, right in every kind of event; and a new HUD in
# the style of the sim racing dashboards, the same in every mode.
#  - Looking back from the cockpit, held, turned the head round on a spring that took most of a second each way (its
#    speed capped at 1.7 turns of the view a second). A held glance now turns round in 0.14 s and back to the road in
#    0.1 s, eased at either end; reversing still turns the head at a driver's own pace.
#  - A race's places were worked out from how far along the road each car was as the road's own points count it
#    (locate's dist). On a real course those points are the course's single lap, or its way out: they start again from
#    nought each lap of a circuit and count down on a there-and-back's way back, so after the turn a driver fell to the
#    back and on every lap after the first the places were wrong. Each car is now placed by its run's own distance (rd:
#    its laps and its way back included). The gaps are in seconds, as a sim's timing has them: each car's clock at every
#    2 m of its run, and between two cars the difference of their times at the last point both have passed (Gaps).
#  - The sim HUD (SimHud, from r54_hud.js and r54_hud.css): the timing, the field and the car's instruments, the same in
#    every kind of event, in the classic instruments' places on every form of the screen; the classic HUD kept as a choice
#    (Controls, Feel: HUD).
# Applied to the round 53 builds (website and artifact alike). Each replacement must match exactly the stated number of
# times.
import sys, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:90]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

I18N_K = ['hud|POS', 'hud|LAP', 'hud|STAGE', 'hud|LAST', 'hud|BEST', 'hud|PRED', 'hud|AHEAD', 'hud|BEHIND', 'hud|LEADER', 'hud|FASTEST', 'hud|BEST RUN', 'hud|OVERALL', 'hud|OUT', 'hud|LEFT',
  'hud|STANDINGS', 'hud|STAGE TIMES', 'hud|KM/H', 'hud|RPM', 'hud|JOKER TAKEN', 'hud|JOKER TO TAKE', 'hud|JOKER: {0} TO TAKE', 'hud|YELLOW FLAG', 'hud|DOUBLE YELLOW', 'hud|CHEQUERED FLAG', 'hud|LAST LAP',
  'hud|PENALTY', 'hud|WARNING', 'hud|PUNCTURE', 'hud|OIL', 'hud|ENG', 'hud|BOOST', 'HUD', 'Sim', 'Classic',
  'The instruments while driving: Sim, laid out as sim racing dashboards are (the timing and the field at the top; the shift lights, gear, speed, tyres and pedals at the bottom); or Classic, the game’s first ones.']
I18N_L = {
  'ko': ['순위', '랩', '스테이지', '직전', '베스트', '예상', '앞차', '뒤차', '선두', '최고 기록', '베스트 런', '종합', '탈락', '나감', '순위표', '구간 기록', 'KM/H', 'RPM', '조커 완료', '조커 남음', '조커 {0}회 남음', '황색기', '이중 황색기', '체커기', '마지막 랩',
    '페널티', '경고', '펑크', '오일', '엔진', '부스트', 'HUD', '시뮬레이터', '클래식',
    '주행 중 계기판: 시뮬레이터는 심레이싱 대시보드처럼 배치합니다(위에는 타이밍과 순위, 아래에는 시프트 라이트, 기어, 속도, 타이어, 페달). 클래식은 게임의 원래 계기판입니다.'],
  'ja': ['順位', 'ラップ', 'ステージ', '前周', 'ベスト', '予想', '前方', '後方', 'トップ', '最速', 'ベストラン', '総合', 'リタイア', '退出', '順位表', '区間タイム', 'km/h', 'RPM', 'ジョーカー済み', 'ジョーカー未消化', 'ジョーカー残り{0}回', 'イエローフラッグ', 'ダブルイエロー', 'チェッカーフラッグ', 'ファイナルラップ',
    'ペナルティ', '警告', 'パンク', '油温', '水温', 'ブースト', 'HUD', 'シム', 'クラシック',
    '走行中の計器:シムはシムレーシングのダッシュボードのような配置です(上にタイミングと順位、下にシフトライト、ギア、速度、タイヤ、ペダル)。クラシックはゲーム本来の計器です。'],
  'zh': ['名次', '圈', '赛段', '上圈', '最佳', '预计', '前车', '后车', '领先', '最快', '最佳成绩', '总成绩', '出局', '离开', '排名', '赛段成绩', 'KM/H', '转速', '已跑小丑圈', '未跑小丑圈', '小丑圈还剩{0}次', '黄旗', '双黄旗', '方格旗', '最后一圈',
    '罚时', '警告', '爆胎', '油温', '水温', '增压', 'HUD', '模拟器', '经典',
    '驾驶时的仪表:模拟器按模拟赛车仪表盘的方式排布(上方是计时和排名,下方是换挡灯、挡位、速度、轮胎和踏板);经典则是游戏原来的仪表。'],
  'es': ['POS', 'VUELTA', 'TRAMO', 'ÚLTIMA', 'MEJOR', 'PREV.', 'DELANTE', 'DETRÁS', 'LÍDER', 'MÁS RÁPIDO', 'MEJOR PASADA', 'GENERAL', 'FUERA', 'SE FUE', 'CLASIFICACIÓN', 'TIEMPOS DEL TRAMO', 'KM/H', 'RPM', 'JOKER HECHO', 'JOKER PENDIENTE', 'JOKER: FALTAN {0}', 'BANDERA AMARILLA', 'DOBLE AMARILLA', 'BANDERA A CUADROS', 'ÚLTIMA VUELTA',
    'SANCIÓN', 'AVISO', 'PINCHAZO', 'ACEITE', 'MOTOR', 'BOOST', 'HUD', 'Simulador', 'Clásico',
    'Los instrumentos al conducir: Simulador, dispuestos como los paneles de los simuladores de carreras (arriba los tiempos y la clasificación; abajo las luces de cambio, la marcha, la velocidad, los neumáticos y los pedales); o Clásico, los originales del juego.'],
  'fr': ['POS', 'TOUR', 'SPÉCIALE', 'DERNIER', 'MEILLEUR', 'PRÉV.', 'DEVANT', 'DERRIÈRE', 'EN TÊTE', 'LE PLUS RAPIDE', 'MEILLEUR PASSAGE', 'GÉNÉRAL', 'HORS', 'PARTI', 'CLASSEMENT', 'TEMPS DE LA SPÉCIALE', 'KM/H', 'TR/MIN', 'JOKER PRIS', 'JOKER À PRENDRE', 'JOKER : {0} À PRENDRE', 'DRAPEAU JAUNE', 'DOUBLE JAUNE', 'DRAPEAU À DAMIER', 'DERNIER TOUR',
    'PÉNALITÉ', 'AVERTISSEMENT', 'CREVAISON', 'HUILE', 'MOTEUR', 'BOOST', 'HUD', 'Simulation', 'Classique',
    'Les instruments en conduite : Simulation, disposés comme les tableaux de bord des simulateurs (en haut le chrono et le classement ; en bas les témoins de passage, le rapport, la vitesse, les pneus et les pédales) ; ou Classique, ceux d’origine du jeu.'],
  'de': ['POS', 'RUNDE', 'PRÜFUNG', 'LETZTE', 'BESTE', 'PROG.', 'VORN', 'HINTEN', 'FÜHRUNG', 'SCHNELLSTER', 'BESTZEIT', 'GESAMT', 'AUS', 'WEG', 'STAND', 'PRÜFUNGSZEITEN', 'KM/H', 'U/MIN', 'JOKER GEFAHREN', 'JOKER OFFEN', 'JOKER: NOCH {0}', 'GELBE FLAGGE', 'DOPPELT GELB', 'ZIELFLAGGE', 'LETZTE RUNDE',
    'STRAFE', 'VERWARNUNG', 'REIFENSCHADEN', 'ÖL', 'MOTOR', 'LADEDRUCK', 'HUD', 'Sim', 'Klassisch',
    'Die Instrumente beim Fahren: Sim, angeordnet wie die Dashboards der Rennsimulationen (oben Zeitnahme und Feld, unten Schaltlichter, Gang, Tempo, Reifen und Pedale); oder Klassisch, die ursprünglichen des Spiels.'] }

def patch(path, stamp_old, stamp_new):
    st, rep = mk(open(path, encoding='utf-8').read(), path)
    rep(f"const SR86_BUILD = '{stamp_old}';", f"const SR86_BUILD = '{stamp_new}';")

    # ==== the run's own distance: what a race places a car by ====
    rep("  const ri = back ? 0 : res.t < 0.5 ? res.s : res.s + 1; // (round 46: on a real course's later laps and its way back, the road is the canonical points': see rwRun)",
        "  const ri = back ? 0 : res.t < 0.5 ? res.s : res.s + 1; // (round 46: on a real course's later laps and its way back, the road is the canonical points': see rwRun)\n"
        "  // (round 54) how far along the run (m): its laps and its way back included, as the run's own points have it - the\n"
        "  // canonical points' dist starts again each lap and counts down on the way back. Behind a circuit's run, back along\n"
        "  // the lap's end: less than nought\n"
        "  const rd = (back ? (res.s > T.rwLoopM / 2 ? res.s + res.t - T.rwLoopM : res.s + res.t) : res.s + res.t) * STEP;")
    rep("grade: dy / STEP, dist, wall:", "grade: dy / STEP, dist, rd, wall:")

    # ==== a race with friends: placed by the run's distance, gaps in seconds ====
    rep("m: T.loop && RX.me ? Math.max(0, RX.me.d) : c ? Math.max(0, c.info ? Math.min(c.info.dist - T.startIdx * STEP, (G.prog - T.startIdx + 30) * STEP) : (G.prog - T.startIdx) * STEP) : 0, ft: this.phase === 'done' ? this.myFin : null",
        "m: c ? this.myM() : 0, ft: this.phase === 'done' ? this.myFin : null")
    rep("    const inf = locate(T, r.pose.x, r.pose.z, clamp(h | 0, 0, T.pts.length - 1)); r.hint = inf.ri; return clamp(inf.dist - s0, Math.max(0, rep - 40), rep + 60); },\n",
        "    const inf = locate(T, r.pose.x, r.pose.z, clamp(h | 0, 0, T.pts.length - 1)); r.hint = inf.ri; return clamp((inf.rd != null ? inf.rd : inf.dist) - s0, Math.max(0, rep - 40), rep + 60); }, // (round 54: the run's distance, see myM)\n"
        "  // (round 54) how far along its run this driver is (m): on a real course the run's own distance - its laps, and its way\n"
        "  // back on a there-and-back - where the road's own points (locate's dist) went back to nought each lap and counted down\n"
        "  // on the way back, which put a driver behind the field after the turn and wrong on every lap after the first; never\n"
        "  // further than the progress the course allows (see courseCheck)\n"
        "  myM() { const T = G.T, c = G.car; if (!T || !c) return 0; if (T.loop && RX.me) return Math.max(0, RX.me.d); const I = c.info;\n"
        "    return Math.max(0, I ? Math.min((I.rd != null ? I.rd : I.dist) - T.startIdx * STEP, (G.prog - T.startIdx + 30) * STEP) : (G.prog - T.startIdx) * STEP); },\n"
        "  // (round 54) the race's gaps: each driver's place on its run at the race's clock now (see Gaps), and the time between two\n"
        "  // of them as the race classifies them (each one's own clock, with any handicap)\n"
        "  gapPut(L) { const R = this.raceNow(); if (R == null || (this.phase !== 'race' && this.phase !== 'done')) return; for (const f of L) if (f.ph === 'run' || f.ph === 'fin') Gaps.put(f.peer, f.m, R); },\n"
        "  gapOf(a, b) { const rc = this.rc || this.cfg || {}, off = f => -this.startDelay(rc, f.k) + (rc.dl ? rc.dl[f.k] || 0 : 0), g = Gaps.gap(a.peer, b.peer); return g == null ? null : g + off(b) - off(a); },\n")
    rep("    return this.order(live ? Object.assign({}, rc, { ko: live }) : rc, out);\n  },\n  standings() {",
        "    this.gapPut(out);\n    return this.order(live ? Object.assign({}, rc, { ko: live }) : rc, out);\n  },\n  standings() {")
    rep("k === 0 ? '' : lead && lead.ft == null ? (gm >= 1 ? '−' + gm + ' m' : '') : I18N.say('race|running');",
        "k === 0 ? '' : lead && lead.ft == null ? (g => g == null ? (gm >= 1 ? '−' + gm + ' m' : '') : '+' + Math.max(0, g).toFixed(1) + ' s')(this.gapOf(lead, f)) : I18N.say('race|running'); // (round 54: in seconds)")

    # ==== rallycross: each car's trace for the gaps ====
    rep("    e.pos = pos; e.d = (e.cross - 1) * L + pos; e.lap = clamp(e.cross, 1, this.cfg.laps); if (e.me) G.prog = Math.max(0, e.d) / STEP; // (with friends, sent on as how far along: see MP.frame)",
        "    e.pos = pos; e.d = (e.cross - 1) * L + pos; e.lap = clamp(e.cross, 1, this.cfg.laps); if (e.me) G.prog = Math.max(0, e.d) / STEP; // (with friends, sent on as how far along: see MP.frame)\n"
        "    Gaps.put('rx' + e.k, Math.max(0, e.d), this.t); // (round 54: its gaps, in seconds)")
    rep("  regrid() {\n    for (const e of this.cars) {", "  regrid() {\n    Gaps.clear(); // (round 54)\n    for (const e of this.cars) {")
    rep(": lead.fin == null && lead.d - e.d < this.L ? '−' + Math.round(lead.d - e.d) + ' m' : `Lap ${Math.max(1, e.cross)}`;",
        ": lead.fin == null && lead.d - e.d < this.L ? (g => g == null ? '−' + Math.round(lead.d - e.d) + ' m' : '+' + Math.max(0, g).toFixed(1) + ' s')(Gaps.gap('rx' + lead.k, 'rx' + e.k)) : `Lap ${Math.max(1, e.cross)}`; // (round 54: in seconds)")

    # ==== a super special's duel: the other car's trace ====
    rep("    if (!this.on || !this.mesh) return; const T = this.T, running = rt != null ? rt > 0 : G.state === 'run', t = rt != null ? Math.max(0, rt) : running ? G.time : 0, q = this.at(t), p = this.place(q.k);",
        "    if (!this.on || !this.mesh) return; const T = this.T, running = rt != null ? rt > 0 : G.state === 'run', t = rt != null ? Math.max(0, rt) : running ? G.time : 0, q = this.at(t), p = this.place(q.k);\n"
        "    if (rt == null && running) Gaps.put('duel', Math.max(0, (q.k - this.R2.startIdx) * STEP), t); // (round 54: for the gap between the two)")

    # ==== a circuit's lap for the sim HUD ====
    rep("Object.assign(this, { T, laps: T.rwRun.laps, M: T.rwRun.M, s0: T.startIdx, L: this.lines(T), lt: [], tr: [], trL: -1, trO: -1, bestL: -1, ob: null, obT: null });",
        "Object.assign(this, { T, laps: T.rwRun.laps, M: T.rwRun.M, s0: T.startIdx, L: this.lines(T), lt: [], tr: [], trL: -1, trO: -1, bestL: -1, ob: null, obT: null, d: null });")
    rep("    if (d == null) setText(dEl, ''); else { setText(dEl, fmtD(d)); const c = d < 0 ? 'neg' : 'pos'; if (dEl.className !== c) dEl.className = c; }\n  },",
        "    this.d = d; // (round 54: for the sim HUD)\n"
        "    if (d == null) setText(dEl, ''); else { setText(dEl, fmtD(d)); const c = d < 0 ? 'neg' : 'pos'; if (dEl.className !== c) dEl.className = c; }\n  },\n"
        "  // (round 54) the lap as the sim HUD shows it: the lap and the laps, this lap's sectors (each with its colour), the last\n"
        "  // and best laps, the running delta to the best (see hud), the record on this course\n"
        "  view() {\n"
        "    if (!this.on) return null; const lt = this.lt, n = lt.length, done = n >= this.L.length, my = this.lapsOf(lt), pb = this.bestOf(my), ob = this.field() || pb;\n"
        "    const l = Math.min(this.laps - 1, Math.floor(n / 3)), cur = done ? my[this.laps - 1] : my[l], obS = k => ob.S[k] != null && pb.S[k] != null ? Math.min(ob.S[k], pb.S[k]) : pb.S[k];\n"
        "    const S = [0, 1, 2].map(k => { const v = cur ? cur.S[k] : null; return { v, c: this.cls(v, pb.S[k], obS(k)) }; });\n"
        "    const last = done ? my[this.laps - 1] : l > 0 ? my[l - 1] : null, lv = last ? last.t : null, obT = ob.t != null && pb.t != null ? Math.min(ob.t, pb.t) : pb.t;\n"
        "    return { lap: l + 1, laps: this.laps, done, S, last: { v: lv, c: this.cls(lv, pb.t, obT) }, best: { v: pb.t, c: pb.t != null && obT != null && pb.t <= obT + 5e-4 ? 'lp' : '' }, d: this.d, rec: this.rec ? this.rec.t : null };\n"
        "  },")

    # ==== a run begins: the instruments chosen, the gaps afresh ====
    rep("  RWLap.start(G.T); // (a real circuit: timed by laps and sectors, see RWLap)",
        "  RWLap.start(G.T); // (a real circuit: timed by laps and sectors, see RWLap)\n  Gaps.clear(); SimHud.apply(); // (round 54: the sim HUD, or the classic one; the race's gaps afresh)")
    rep("  if (RWLap.on) RWLap.hud();\n  // notes\n  PaceHud.update(T, c.info ? c.info.dist : 0);\n  driverDisplay(c);\n",
        "  if (RWLap.on) RWLap.hud();\n  // notes\n  PaceHud.update(T, c.info ? c.info.dist : 0);\n  driverDisplay(c);\n  SimHud.frame(sp); // (round 54: the sim HUD)\n")

    # ==== Controls, Feel: the HUD ====
    rep("const FEEL_DEF = { disp: 'on', notes: 'icons', cue: 0.6, cam: 0.6, pitch: 0.5, rumble: 0.8 };",
        "const FEEL_DEF = { disp: 'on', notes: 'icons', cue: 0.6, cam: 0.6, pitch: 0.5, rumble: 0.8, hud: 'sim' }; // (round 54: hud, the sim HUD or the classic one)")
    rep("    this.row(body, 'Driver display', ",
        "    this.row(body, 'HUD', 'The instruments while driving: Sim, laid out as sim racing dashboards are (the timing and the field at the top; the shift lights, gear, speed, tyres and pedals at the bottom); or Classic, the game’s first ones.', this.seg([['sim', 'Sim'], ['classic', 'Classic']], () => F.hud === 'classic' ? 'classic' : 'sim', v => { F.hud = v; SimHud.apply(); }, 'HUD'));\n"
        "    this.row(body, 'Driver display', ")

    # ==== the quick look back from the driver's seat ====
    rep("sp = Math.hypot(c.u, c.v), side = Math.sign(m.eye.position.x) || 1, back = camReverse(c, dt) || Cam.look;\n  // the eye: the driver's own",
        "sp = Math.hypot(c.u, c.v), side = Math.sign(m.eye.position.x) || 1, rev = camReverse(c, dt), back = rev || Cam.look, glance = Cam.look && !rev;\n  // the eye: the driver's own")
    rep("      Cam.lbV += (wl * wl * ((back ? 1 : 0) - Cam.lb) - 2 * wl * Cam.lbV) * h; Cam.lbV = clamp(Cam.lbV, -1.7, 1.7); Cam.lb = clamp(Cam.lb + Cam.lbV * h, 0, 1);",
        "      // (round 54) a glance back - the look-back held - turns the head round in 0.14 s and back to the road in 0.1 s, eased\n"
        "      // at either end, so the driver is looking up the road again almost at once; reversing, the head turns at a driver's\n"
        "      // own pace, on its spring, as before (which took most of a second each way)\n"
        "      if (glance || Cam.lbF) { if (Cam.lbP == null) Cam.lbP = 0.5 - Math.sin(Math.asin(clamp(1 - 2 * Cam.lb, -1, 1)) / 3); // (taken up from where the head is: the ease's own place for it)\n"
        "        Cam.lbP = clamp(Cam.lbP + (back ? h / 0.14 : -h / 0.1), 0, 1); Cam.lb = Cam.lbP * Cam.lbP * (3 - 2 * Cam.lbP); Cam.lbV = 0; Cam.lbF = Cam.lbP > 0 && !rev; if (!Cam.lbF) Cam.lbP = null; }\n"
        "      else { Cam.lbV += (wl * wl * ((back ? 1 : 0) - Cam.lb) - 2 * wl * Cam.lbV) * h; Cam.lbV = clamp(Cam.lbV, -1.7, 1.7); Cam.lb = clamp(Cam.lb + Cam.lbV * h, 0, 1); }")

    # ==== the sim HUD's code and style ====
    js = open(os.path.join(HERE, 'r54_hud.js'), encoding='utf-8').read().rstrip() + '\n'
    css = open(os.path.join(HERE, 'r54_hud.css'), encoding='utf-8').read()
    css = ''.join(l.strip() for l in re.sub(r'/\*[\s\S]*?\*/', '', css).split('\n') if l.strip()) # (one line, its comments left out)
    js = js + 'const SIMHUD_CSS = ' + json.dumps(css, ensure_ascii=False) + ';\n'
    rep("\n// ---------- main loop ----------\n", "\n" + js + "\n// ---------- main loop ----------\n")

    # ==== the new words in the other languages ====
    blk = ("{ const K = " + json.dumps(I18N_K, ensure_ascii=False) + ", L = " + json.dumps(I18N_L, ensure_ascii=False) + "; // (round 54: the sim HUD)\n"
           "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K);\n"
           "    for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n")
    for l, v in I18N_L.items(): assert len(v) == len(I18N_K), (l, len(v), len(I18N_K))
    rep("for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });",
        blk + "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });")

    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f"{path}: {st['n']} replacements")

if __name__ == '__main__':
    patch(sys.argv[1], sys.argv[2], sys.argv[3])
