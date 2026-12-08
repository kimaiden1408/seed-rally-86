# Round 79 (2): every layout of the game's circuits that the map has whole and that is raced today, each a course of the
# game's own (its pack in real/, built by the game's own builder along the layout's ways - see notes/r79/layouts.md),
# listed on Real roads under its circuit; their names in each language; Race Friends version 25 (Monza's lap now runs
# through the first chicane, and the courses differ from round 78's). Run by patches/r79.py (st, rep, kind given).
LAYS = [
  # (venue, id, full name, the layout's own name, km, country)
  ('monza', 'monza_junior', "Monza Junior circuit", "Junior circuit", KM['monza_junior'], 'IT'),
  ('monza', 'monza_moto', "Monza motorcycle circuit", "Motorcycle circuit", KM['monza_moto'], 'IT'),
  ('nring_gp', 'nring_sprint', "Nürburgring Sprint circuit", "Sprint circuit", KM['nring_sprint'], 'DE'),
  ('nring_gp', 'nring_noarena', "Nürburgring Oldtimer circuit", "Oldtimer circuit (GP without the Arena)", KM['nring_noarena'], 'DE'),
  ('nring_gp', 'nring_muellenbach', "Nürburgring Müllenbach loop", "Müllenbach loop", KM['nring_muellenbach'], 'DE'),
  ('inje', 'inje_north', "Inje Speedium North circuit", "North circuit", KM['inje_north'], 'KR'),
  ('inje', 'inje_south', "Inje Speedium South circuit", "South circuit", KM['inje_south'], 'KR'),
  ('silverstone', 'silverstone_international', "Silverstone International circuit", "International circuit", KM['silverstone_international'], 'GB'),
  ('silverstone', 'silverstone_national', "Silverstone National circuit", "National circuit", KM['silverstone_national'], 'GB'),
  ('silverstone', 'silverstone_stowe', "Silverstone Stowe circuit", "Stowe circuit", KM['silverstone_stowe'], 'GB'),
  ('brands', 'brands_indy', "Brands Hatch Indy circuit", "Indy circuit", KM['brands_indy'], 'GB'),
  ('spielberg', 'spielberg_south', "Spielberg South circuit", "South circuit", KM['spielberg_south'], 'AT'),
  ('spielberg', 'spielberg_moto', "Spielberg motorcycle circuit", "Motorcycle circuit", KM['spielberg_moto'], 'AT'),
]
VENUE_LINE = {
  'monza': "  { id: 'monza', name: \"Monza circuit\", kind: 'loop', km: 5.76, file: 'real/monza.json', cat: 'circuit', cc: 'IT', surf: 'tarmac' },",
  'nring_gp': "  { id: 'nring_gp', name: \"Nürburgring GP-Strecke\", kind: 'loop', km: 5.12, file: 'real/gp.json', cat: 'circuit', cc: 'DE', surf: 'tarmac' },",
  'inje': "  { id: 'inje', name: \"Inje Speedium\", kind: 'loop', km: 3.95, file: 'real/inje.json', cat: 'circuit', cc: 'KR', surf: 'tarmac' },",
  'silverstone': "  { id: 'silverstone', name: \"Silverstone Grand Prix circuit\", kind: 'loop', km: 5.89, file: 'real/silverstone.json', cat: 'circuit', cc: 'GB', surf: 'tarmac' },",
  'brands': "  { id: 'brands', name: \"Brands Hatch Grand Prix circuit\", kind: 'loop', km: 3.90, file: 'real/brands.json', cat: 'circuit', cc: 'GB', surf: 'tarmac' },",
  'spielberg': "  { id: 'spielberg', name: \"Spielberg Grand Prix circuit\", kind: 'loop', km: 4.30, file: 'real/spielberg.json', cat: 'circuit', cc: 'AT', surf: 'tarmac' },",
}
for v, line in VENUE_LINE.items():
    new = line
    if v == 'monza': new = line.replace("km: 5.76,", "km: %.2f," % KM['monza'])  # (its lap through the first chicane: see notes/r79/layouts.md)
    for (vv, i, nm, lay, km, cc) in LAYS:
        if vv == v: new += "\n  { id: '%s', name: \"%s\", lay: \"%s\", venue: '%s', kind: 'loop', km: %.2f, file: 'real/%s.json', cat: 'circuit', cc: '%s', surf: 'tarmac' }," % (i, nm, lay, v, km, i, cc)
    rep(line, new)
# the menu: a circuit's other layouts listed under it, each by its own name, set in
rep("    const row = (name, kind, km, game, on, cur, del) => { const d = document.createElement('div'); d.className = 'realRow' + (cur ? ' on' : '');",
    "    const row = (name, kind, km, game, on, cur, del, sub) => { const d = document.createElement('div'); d.className = 'realRow' + (cur ? ' on' : '') + (sub ? ' sub' : '') /* (round 79: sub - a layout of the circuit above it) */;")
rep("      for (const p of P) row(p.name, p.kind, p.km, p, () => this.preset(p), this.cur && this.cur.preset === p.id, null); }",
    "      for (const p of P) { if (p.venue && P.some(q => q.id === p.venue)) continue; row(p.name, p.kind, p.km, p, () => this.preset(p), this.cur && this.cur.preset === p.id, null);\n"
    "        for (const q of P) if (q.venue === p.id) row(q.lay || q.name, q.kind, q.km, q, () => this.preset(q), this.cur && this.cur.preset === q.id, null, true); } } // (round 79: its layouts under it)")
rep(".realPick small{opacity:.75}.realDel{flex:none}", ".realPick small{opacity:.75}.realDel{flex:none}.realRow.sub{margin-left:22px}.realRow.sub .realPick{padding:6px 10px}", 2)  # (both the page's style sheet and the one the menu sets)
rep("const MP_V = 24,", "const MP_V = 25,")
# the names in each language
K = [l[2] for l in LAYS] + ["Junior circuit", "Motorcycle circuit", "Sprint circuit", "Oldtimer circuit (GP without the Arena)", "Müllenbach loop", "North circuit", "South circuit", "International circuit", "National circuit", "Stowe circuit", "Indy circuit"]
L = {
  'ko': ["몬차 주니어 코스", "몬차 모터사이클 코스", "뉘르부르크링 스프린트 코스", "뉘르부르크링 올드타이머 코스", "뉘르부르크링 뮐렌바흐 루프", "인제 스피디움 북쪽 코스", "인제 스피디움 남쪽 코스",
         "실버스톤 인터내셔널 서킷", "실버스톤 내셔널 서킷", "실버스톤 스토 서킷", "브랜즈 해치 인디 서킷", "슈필베르크 남쪽 코스", "슈필베르크 모터사이클 코스",
         "주니어 코스", "모터사이클 코스", "스프린트 코스", "올드타이머 코스 (아레나 구간을 뺀 GP 코스)", "뮐렌바흐 루프", "북쪽 코스", "남쪽 코스", "인터내셔널 서킷", "내셔널 서킷", "스토 서킷", "인디 서킷"],
  'ja': ["モンツァ・ジュニアコース", "モンツァ・二輪コース", "ニュルブルクリンク・スプリントコース", "ニュルブルクリンク・オールドタイマーコース", "ニュルブルクリンク・ミュレンバッハループ", "麟蹄スピーディウム・北コース", "麟蹄スピーディウム・南コース",
         "シルバーストン・インターナショナルコース", "シルバーストン・ナショナルコース", "シルバーストン・ストウコース", "ブランズハッチ・インディコース", "シュピールベルク・南コース", "シュピールベルク・二輪コース",
         "ジュニアコース", "二輪コース", "スプリントコース", "オールドタイマーコース（アリーナ区間を除くGPコース）", "ミュレンバッハループ", "北コース", "南コース", "インターナショナルコース", "ナショナルコース", "ストウコース", "インディコース"],
  'zh': ["蒙扎青年赛道", "蒙扎摩托车赛道", "纽博格林冲刺赛道", "纽博格林老爷车赛道", "纽博格林米伦巴赫环线", "麟蹄赛道北线", "麟蹄赛道南线",
         "银石国际赛道", "银石国家赛道", "银石斯托赛道", "布兰兹哈奇印地赛道", "施皮尔贝格南赛道", "施皮尔贝格摩托车赛道",
         "青年赛道", "摩托车赛道", "冲刺赛道", "老爷车赛道（不含竞技场路段的GP赛道）", "米伦巴赫环线", "北线", "南线", "国际赛道", "国家赛道", "斯托赛道", "印地赛道"],
  'es': ["Monza, circuito Junior", "Monza, circuito de motos", "Nürburgring, circuito Sprint", "Nürburgring, circuito Oldtimer", "Nürburgring, bucle de Müllenbach", "Inje Speedium, circuito Norte", "Inje Speedium, circuito Sur",
         "Silverstone, circuito International", "Silverstone, circuito National", "Silverstone, circuito Stowe", "Brands Hatch, circuito Indy", "Spielberg, circuito Sur", "Spielberg, circuito de motos",
         "Circuito Junior", "Circuito de motos", "Circuito Sprint", "Circuito Oldtimer (GP sin la Arena)", "Bucle de Müllenbach", "Circuito Norte", "Circuito Sur", "Circuito International", "Circuito National", "Circuito Stowe", "Circuito Indy"],
  'fr': ["Monza, circuit Junior", "Monza, circuit moto", "Nürburgring, circuit Sprint", "Nürburgring, circuit Oldtimer", "Nürburgring, boucle de Müllenbach", "Inje Speedium, circuit Nord", "Inje Speedium, circuit Sud",
         "Silverstone, circuit International", "Silverstone, circuit National", "Silverstone, circuit Stowe", "Brands Hatch, circuit Indy", "Spielberg, circuit Sud", "Spielberg, circuit moto",
         "Circuit Junior", "Circuit moto", "Circuit Sprint", "Circuit Oldtimer (GP sans l’Arena)", "Boucle de Müllenbach", "Circuit Nord", "Circuit Sud", "Circuit International", "Circuit National", "Circuit Stowe", "Circuit Indy"],
  'de': ["Monza, Junior-Kurs", "Monza, Motorradkurs", "Nürburgring-Sprintstrecke", "Nürburgring, Oldtimer-Kurs", "Nürburgring-Müllenbachschleife", "Inje Speedium, Nordkurs", "Inje Speedium, Südkurs",
         "Silverstone, International-Kurs", "Silverstone, National-Kurs", "Silverstone, Stowe-Kurs", "Brands Hatch, Indy-Kurs", "Spielberg, Südkurs", "Spielberg, Motorradkurs",
         "Junior-Kurs", "Motorradkurs", "Sprintstrecke", "Oldtimer-Kurs (GP-Strecke ohne Arena)", "Müllenbachschleife", "Nordkurs", "Südkurs", "International-Kurs", "National-Kurs", "Stowe-Kurs", "Indy-Kurs"],
}
for k, v in L.items(): assert len(v) == len(K), (k, len(v), len(K))
import json as _j
blk = ("// (round 79: the circuits' other layouts on Real roads, in each language)\n"
       "{ const K = " + _j.dumps(K, ensure_ascii=False) + ";\n  const L = " + _j.dumps(L, ensure_ascii=False) + ";\n"
       "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K); for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n")
rep("// (round 68: the classes' own bodies)\n", blk + "// (round 68: the classes' own bodies)\n")
