# Round 84: the highways on the Real roads menu - their own kind of course ("Highways"), in the game's list, named in each
# of the game's languages; Race Friends' version up one (a race on one of them needs both pages to have it).
import json
# (id, English name, kind, km, cc, ko, ja, zh, es, fr, de) - km as built (see notes/r84-courses.md)
HW = [
 ('shuto_c1_out', "Shuto C1 Inner Circular Route, outer loop", 'loop', 13.83, 'JP', "수도고속 C1 도심환상선, 외선", "首都高速 都心環状線（C1）外回り", "首都高速 C1 都心环状线 外环", "Shuto C1, ruta circular interior, bucle exterior", "Shuto C1, périphérique intérieur, boucle extérieure", "Shuto C1 Innerer Ring, äußere Schleife"),
 ('shuto_c1_in', "Shuto C1 Inner Circular Route, inner loop", 'loop', 13.77, 'JP', "수도고속 C1 도심환상선, 내선", "首都高速 都心環状線（C1）内回り", "首都高速 C1 都心环状线 内环", "Shuto C1, ruta circular interior, bucle interior", "Shuto C1, périphérique intérieur, boucle intérieure", "Shuto C1 Innerer Ring, innere Schleife"),
 ('shuto_bay', "Shuto bay loop: Rainbow Bridge, Tatsumi and Hakozaki", 'loop', 17.49, 'JP', "수도고속 베이 루프: 레인보우 브리지, 다쓰미, 하코자키", "首都高ベイループ：レインボーブリッジ・辰巳・箱崎", "首都高湾区环线：彩虹桥、辰巳、箱崎", "Bucle de la bahía del Shuto: Rainbow Bridge, Tatsumi y Hakozaki", "Boucle de la baie du Shuto : Rainbow Bridge, Tatsumi et Hakozaki", "Shuto-Buchtschleife: Rainbow Bridge, Tatsumi und Hakozaki"),
 ('shuto_wangan', "Shuto Wangan Route: Ariake to Daikoku", 'p2p', 29.41, 'JP', "수도고속 완간선: 아리아케에서 다이코쿠까지", "首都高速湾岸線：有明から大黒へ", "首都高速湾岸线：有明至大黑", "Ruta Wangan del Shuto: de Ariake a Daikoku", "Route Wangan du Shuto : d’Ariake à Daikoku", "Shuto Wangan-Route: Ariake bis Daikoku"),
 ('aqualine', "Tokyo Bay Aqua-Line", 'p2p', 15.71, 'JP', "도쿄만 아쿠아라인", "東京湾アクアライン", "东京湾跨海公路 Aqua-Line", "Aqua-Line de la bahía de Tokio", "Aqua-Line de la baie de Tokyo", "Tokyo-Bay Aqua-Line"),
 ('hanshin_loop', "Hanshin Expressway Loop Route, Osaka", 'loop', 10.30, 'JP', "한신고속 1호 환상선, 오사카", "阪神高速1号環状線（大阪）", "阪神高速1号环状线（大阪）", "Ruta circular de la autopista Hanshin, Osaka", "Boucle de l’autoroute Hanshin, Osaka", "Hanshin-Expressway-Ringroute, Osaka"),
 ('a8_irschenberg', "A8 over the Irschenberg: Holzkirchen to Inntal", 'p2p', 30.12, 'DE', "A8 이르셴베르크 넘기: 홀츠키르헨에서 인탈까지", "A8 イルシェンベルク越え：ホルツキルヒェンからインタールへ", "A8 翻越伊尔申贝格：霍尔茨基兴至因河谷", "A8 por el Irschenberg: de Holzkirchen a Inntal", "A8 par l’Irschenberg : de Holzkirchen à Inntal", "A8 über den Irschenberg: Holzkirchen bis Inntal"),
 ('a8_albaufstieg', "A8 Albaufstieg: Mühlhausen to Merklingen", 'p2p', 15.83, 'DE', "A8 알프 오르막: 뮐하우젠에서 메르클링겐까지", "A8 アルプ上り：ミュールハウゼンからメルクリンゲンへ", "A8 阿尔卑上坡段：米尔豪森至梅尔克林根", "A8, subida del Alb: de Mühlhausen a Merklingen", "A8, montée de l’Alb : de Mühlhausen à Merklingen", "A8 Albaufstieg: Mühlhausen bis Merklingen"),
 ('a8_albabstieg', "A8 Albabstieg down the Drackensteiner Hang", 'p2p', 14.94, 'DE', "A8 알프 내리막: 드라켄슈타이너 항", "A8 アルプ下り：ドラッケンシュタイナー・ハング", "A8 阿尔卑下坡段：德拉肯施泰纳坡", "A8, bajada del Alb por el Drackensteiner Hang", "A8, descente de l’Alb par le Drackensteiner Hang", "A8 Albabstieg über den Drackensteiner Hang"),
 ('a9_unlimited', "A9 Ingolstadt to Greding", 'p2p', 34.20, 'DE', "A9 잉골슈타트에서 그레딩까지", "A9 インゴルシュタットからグレーディングへ", "A9 英戈尔施塔特至格雷丁", "A9, de Ingolstadt a Greding", "A9, d’Ingolstadt à Greding", "A9 Ingolstadt bis Greding"),
 ('a24_unlimited', "A24 Fehrbellin to Wittstock", 'p2p', 38.90, 'DE', "A24 페르벨린에서 비트슈토크까지", "A24 フェールベリンからヴィットシュトックへ", "A24 费尔贝林至维特施托克", "A24, de Fehrbellin a Wittstock", "A24, de Fehrbellin à Wittstock", "A24 Fehrbellin bis Wittstock"),
 ('a75_millau', "A75 over the Millau Viaduct", 'p2p', 15.19, 'FR', "A75 미요 고가교", "A75 ミヨー橋", "A75 米约高架桥", "A75 por el viaducto de Millau", "A75 par le viaduc de Millau", "A75 über das Viadukt von Millau"),
 ('a13_brenner', "A13 Brenner motorway: Innsbruck to the Brenner Pass", 'p2p', 31.81, 'AT', "A13 브레너 고속도로: 인스브루크에서 브레너 고개까지", "A13 ブレンナー高速道路：インスブルックからブレンナー峠へ", "A13 布伦纳高速公路：因斯布鲁克至布伦纳山口", "Autopista A13 del Brennero: de Innsbruck al paso del Brennero", "Autoroute A13 du Brenner : d’Innsbruck au col du Brenner", "A13 Brennerautobahn: Innsbruck bis zum Brennerpass"),
 ('szr', "Sheikh Zayed Road, Dubai", 'p2p', 22.59, 'AE', "셰이크 자이드 로드, 두바이", "シェイク・ザイード・ロード（ドバイ）", "谢赫扎耶德路（迪拜）", "Sheikh Zayed Road, Dubái", "Sheikh Zayed Road, Dubaï", "Sheikh Zayed Road, Dubai"),
]
EXTRA = [("Highways", "고속도로", "高速道路", "高速公路", "Autopistas", "Autoroutes", "Autobahnen"),
         ("United Arab Emirates", "아랍에미리트", "アラブ首長国連邦", "阿拉伯联合酋长国", "Emiratos Árabes Unidos", "Émirats arabes unis", "Vereinigte Arabische Emirate")]
def km_from(built):
    return built
def menu(st, rep, kms=None):
    kms = kms or {}
    pres = ''.join(",\n  { id: '%s', name: %s, kind: '%s', km: %.2f, file: 'real/%s.json', cat: 'highway', cc: '%s', surf: 'tarmac' }" % (h[0], json.dumps(h[1], ensure_ascii=False), h[2], kms.get(h[0], h[3]), h[0], h[4]) for h in HW)
    rep("  { id: 'interlagos', name: \"Interlagos circuit\", kind: 'loop', km: 4.31, file: 'real/interlagos.json', cat: 'circuit', cc: 'BR', surf: 'tarmac' }\n];",
        "  { id: 'interlagos', name: \"Interlagos circuit\", kind: 'loop', km: 4.31, file: 'real/interlagos.json', cat: 'circuit', cc: 'BR', surf: 'tarmac' }" + pres + "\n]; // (round 84: the famous highways - see rw84HwProps)")
    rep('const RW_CATS = [["all", "All"], ["rally", "Rally"], ["rx", "Rallycross"], ["touge", "Touge"], ["hill", "Hill climb"], ["circuit", "Circuits"], ["own", "Yours"]];',
        'const RW_CATS = [["all", "All"], ["rally", "Rally"], ["rx", "Rallycross"], ["touge", "Touge"], ["hill", "Hill climb"], ["circuit", "Circuits"], ["highway", "Highways"], ["own", "Yours"]]; // (round 84: highways)')
    rep('"BR": "Brazil"};', '"BR": "Brazil", "AE": "United Arab Emirates"};')
    rep('<button id="real_cat_own" type="button">Yours</button>', '<button id="real_cat_highway" type="button">Highways</button><button id="real_cat_own" type="button">Yours</button>')
    rep('const MP_V = 25,', 'const MP_V = 26,')
    K = [h[1] for h in HW] + [e[0] for e in EXTRA]
    L = {l: [h[5 + k] for h in HW] + [e[1 + k] for e in EXTRA] for k, l in enumerate(['ko', 'ja', 'zh', 'es', 'fr', 'de'])}
    blk = ("// (round 84: the famous highways on Real roads, their kind of course and their new country, in each language)\n"
           "{ const K = " + json.dumps(K, ensure_ascii=False) + ";\n  const L = " + json.dumps(L, ensure_ascii=False) + ";\n"
           "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K); for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n")
    rep("// (round 67: the game's new courses on Real roads, the kinds of course, the countries and the surfaces, in each language)\n{ const K = [",
        blk + "// (round 67: the game's new courses on Real roads, the kinds of course, the countries and the surfaces, in each language)\n{ const K = [")
