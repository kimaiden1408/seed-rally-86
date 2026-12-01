# Round 62: the single-seater's words in the game's languages -> r62_i18n.js (merged as round 61's are: see r61_tr.py)
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
NOTE = ('An open-wheeled racing car of the mid-1990s: a 700 hp V10 behind the driver in a car of 600 kg, slick tyres, and wings that press it into the road '
        'the harder the faster it goes. On a smooth circuit nothing else here comes near it; on a rally stage its floor scrapes, its slicks slide on gravel, rain and snow, '
        'and it has no handbrake. Warm its tyres and brakes before you lean on them, brake hard in a straight line, and be gentle with the throttle out of slow corners, where the wings give little grip.')
T = [
  ('Rear-wheel drive, plate limited slip, six-speed semi-automatic', {
    'ko': '후륜구동, 플레이트식 LSD, 6단 세미 오토매틱', 'ja': '後輪駆動、プレート式LSD、6速セミオートマチック', 'zh': '后驱，片式限滑差速器，六速半自动变速箱',
    'es': 'Propulsión, autoblocante de discos, cambio semiautomático de seis velocidades', 'fr': 'Propulsion, autobloquant à disques, boîte semi-automatique à six rapports',
    'de': 'Heckantrieb, Lamellen-Sperrdifferenzial, halbautomatisches Sechsganggetriebe'}),
  ('3.0-litre V10, mid-mounted, about 700 hp', {
    'ko': '3.0리터 V10, 미드십, 약 700마력', 'ja': '3.0リッターV10、ミッドシップ、約700馬力', 'zh': '3.0升V10，中置，约700马力',
    'es': 'V10 de 3,0 litros, central, unos 700 CV', 'fr': 'V10 3,0 litres, central, environ 700 ch', 'de': '3,0-Liter-V10, Mittelmotor, etwa 700 PS'}),
  ('Mid-mounted 72-degree V10 carried as part of the chassis, four valves a cylinder, pneumatic valve springs, naturally aspirated', {
    'ko': '차체의 일부를 이루는 미드십 72도 V10, 실린더당 4밸브, 공압식 밸브 스프링, 자연흡기',
    'ja': '車体の一部を成すミッドシップ72度V10、1気筒4バルブ、ニューマチックバルブスプリング、自然吸気',
    'zh': '作为车架一部分的中置72度V10，每缸四气门，气动气门弹簧，自然吸气',
    'es': 'V10 a 72 grados central que forma parte del chasis, cuatro válvulas por cilindro, muelles de válvula neumáticos, atmosférico',
    'fr': 'V10 à 72 degrés central faisant partie du châssis, quatre soupapes par cylindre, rappel pneumatique des soupapes, atmosphérique',
    'de': 'Mittig eingebauter 72-Grad-V10 als tragender Teil des Chassis, vier Ventile pro Zylinder, pneumatische Ventilfedern, Saugmotor'}),
  (NOTE, {
    'ko': '1990년대 중반의 오픈휠 레이싱카: 600kg 차체에 드라이버 뒤의 700마력 V10, 슬릭 타이어, 그리고 빠를수록 차를 노면에 더 세게 누르는 윙. 매끄러운 서킷에서는 여기 있는 어떤 차도 따라오지 못하지만, 랠리 스테이지에서는 바닥이 긁히고 슬릭이 자갈·비·눈 위에서 미끄러지며 핸드브레이크도 없습니다. 타이어와 브레이크를 데운 뒤에 몰아붙이고, 직선에서 강하게 제동하며, 윙이 그립을 거의 주지 못하는 저속 코너 탈출에서는 스로틀을 부드럽게 다루세요.',
    'ja': '1990年代半ばのオープンホイール・レーシングカー:600kgの車体にドライバー背後の700馬力V10、スリックタイヤ、そして速いほど車を路面に強く押し付けるウイング。滑らかなサーキットではここにあるどの車も及びませんが、ラリーのステージでは底を擦り、スリックは砂利や雨や雪の上で滑り、ハンドブレーキもありません。タイヤとブレーキを温めてから攻め、直線でしっかりブレーキをかけ、ウイングがほとんどグリップを生まない低速コーナーの立ち上がりではアクセルを丁寧に扱ってください。',
    'zh': '一辆1990年代中期的开轮赛车：600公斤的车身，车手身后是700马力的V10，配光头胎，尾翼速度越快就把车压得越紧。在平整的赛道上，这里没有车能接近它；但在拉力赛段上它的底板会刮地，光头胎在砂石、雨水和积雪上打滑，而且没有手刹。先把轮胎和刹车热起来再发力，在直线上重刹，慢速弯出弯时轻柔地给油，那里的尾翼几乎提供不了抓地力。',
    'es': 'Un monoplaza de ruedas descubiertas de mediados de los noventa: un V10 de 700 CV detrás del piloto en un coche de 600 kg, neumáticos lisos y alerones que lo aprietan contra el asfalto cuanto más rápido va. En un circuito liso nada de lo que hay aquí se le acerca; en un tramo de rally roza el fondo, sus lisos patinan en la grava, la lluvia y la nieve, y no tiene freno de mano. Calienta los neumáticos y los frenos antes de exigirles, frena fuerte en línea recta y sé suave con el acelerador al salir de las curvas lentas, donde los alerones apenas dan agarre.',
    'fr': 'Une monoplace à roues découvertes du milieu des années 1990 : un V10 de 700 ch derrière le pilote dans une voiture de 600 kg, des pneus slicks et des ailerons qui la plaquent d\'autant plus fort sur la route qu\'elle va vite. Sur un circuit lisse, rien ici ne l\'approche ; en spéciale de rallye, son fond frotte, ses slicks glissent sur le gravier, la pluie et la neige, et elle n\'a pas de frein à main. Faites chauffer pneus et freins avant de les solliciter, freinez fort en ligne droite et dosez l\'accélérateur en sortie des virages lents, où les ailerons n\'apportent presque aucune adhérence.',
    'de': 'Ein Formelwagen mit freistehenden Rädern aus der Mitte der 1990er: ein 700-PS-V10 hinter dem Fahrer in einem 600 kg leichten Auto, Slicks und Flügel, die es umso fester auf die Straße drücken, je schneller es fährt. Auf einer glatten Rennstrecke kommt ihm hier nichts nahe; auf einer Rallye-Prüfung setzt der Unterboden auf, die Slicks rutschen auf Schotter, Regen und Schnee, und eine Handbremse hat es nicht. Reifen und Bremsen erst aufwärmen, dann fordern, hart und geradeaus bremsen und aus langsamen Kurven sanft Gas geben, wo die Flügel kaum Haftung bringen.'}),
  ('Open-wheeled single-seater, mid-mounted V10, built to the 1996 Formula One rules', {
    'ko': '오픈휠 싱글시터, 미드십 V10, 1996년 포뮬러 원 규정에 맞춘 차', 'ja': 'オープンホイールのシングルシーター、ミッドシップV10、1996年F1規定に沿って製作', 'zh': '开轮单座赛车，中置V10，按1996年一级方程式规则打造',
    'es': 'Monoplaza de ruedas descubiertas, V10 central, construido según el reglamento de Fórmula 1 de 1996', 'fr': 'Monoplace à roues découvertes, V10 central, construite selon le règlement de Formule 1 de 1996',
    'de': 'Einsitzer mit freistehenden Rädern, V10-Mittelmotor, nach dem Formel-1-Reglement von 1996 gebaut'}),
  ('There is none: a racing single-seater has no handbrake.', {
    'ko': '없습니다: 레이싱 싱글시터에는 핸드브레이크가 없습니다.', 'ja': 'ありません:レーシング・シングルシーターにハンドブレーキはありません。', 'zh': '没有：单座赛车没有手刹。',
    'es': 'No tiene: un monoplaza de carreras no lleva freno de mano.', 'fr': 'Il n\'y en a pas : une monoplace de course n\'a pas de frein à main.', 'de': 'Es gibt keine: Ein Renn-Einsitzer hat keine Handbremse.'}),
  # (the view: the driver's own field of view, now the default lens)
  ('Driver’s view', {'ko': '운전자 시야', 'ja': 'ドライバーの視野', 'zh': '车手视野', 'es': 'Vista del piloto', 'fr': 'Vue du pilote', 'de': 'Fahrersicht'}),
  ('What a driver takes in at once: 120° across, the field both eyes see together, fitted to the screen. On most screens the world looks smaller than life.', {
    'ko': '운전자가 한눈에 보는 범위: 두 눈이 함께 보는 좌우 120°를 화면에 맞춰 보여 줍니다. 대부분의 화면에서는 세상이 실물보다 작게 보입니다.',
    'ja': 'ドライバーが一度に目に入れる範囲：両目が一緒に見る左右120°を画面に収めます。ほとんどの画面では、世界が実物より小さく見えます。',
    'zh': '车手一眼所见的范围：双眼共同看到的左右120°，收进屏幕里。在大多数屏幕上，世界看上去比实际小。',
    'es': 'Lo que un piloto abarca de una vez: 120° de lado a lado, el campo que ven los dos ojos juntos, ajustado a la pantalla. En la mayoría de las pantallas el mundo se ve más pequeño que en la realidad.',
    'fr': 'Ce qu’un pilote embrasse d’un coup d’œil : 120° en largeur, le champ que voient les deux yeux ensemble, ajusté à l’écran. Sur la plupart des écrans, le monde paraît plus petit que nature.',
    'de': 'Was ein Fahrer auf einmal erfasst: 120° in der Breite, das Feld, das beide Augen zusammen sehen, auf den Bildschirm gebracht. Auf den meisten Bildschirmen wirkt die Welt kleiner als in Wirklichkeit.'}),
  ('The view from the driver’s seat and the bonnet. Unless you choose otherwise it is a driver’s own field of view: 120° across, as much as a driver takes in at once. Life-size instead shows the world as big as it is from where you sit: bends, braking points and other cars look as far off as they are, and the speed looks what it is.', {
    'ko': '운전석과 보닛에서 보는 시점입니다. 따로 고르지 않으면 운전자 자신의 시야로 보여 줍니다: 좌우 120°, 운전자가 한눈에 보는 만큼입니다. 실물 크기를 고르면 앉은 자리에서 세상이 실제 크기로 보입니다: 코너, 제동 지점, 다른 차가 실제 거리만큼 떨어져 보이고, 속도도 실제 그대로 보입니다.',
    'ja': '運転席とボンネットからの視点です。特に選ばなければ、ドライバー自身の視野で表示します：左右120°、ドライバーが一度に目に入れる範囲です。実物大を選ぶと、座った位置から世界が実際の大きさに見えます。コーナーもブレーキングポイントも他のクルマも実際の距離どおりに見え、スピードも実際どおりに見えます。',
    'zh': '驾驶座和引擎盖视角。除非你另行选择，否则使用车手自己的视野：左右120°，即车手一眼所能看到的范围。选择真实大小，则从你坐的位置看去世界是真实大小：弯道、刹车点和其他车辆看上去和实际一样远，速度看上去也和实际一样。',
    'es': 'La vista desde el asiento del piloto y desde el capó. Salvo que elijas otra cosa, es el campo de visión propio de un piloto: 120° de lado a lado, todo lo que un piloto abarca de una vez. Tamaño real, en cambio, muestra el mundo tan grande como es desde donde te sientas: las curvas, los puntos de frenada y los demás coches parecen tan lejos como están, y la velocidad parece la que es.',
    'fr': 'La vue depuis le siège du pilote et depuis le capot. Sauf si vous choisissez autre chose, c’est le champ de vision d’un pilote : 120° en largeur, tout ce qu’un pilote embrasse d’un coup d’œil. Grandeur nature montre plutôt le monde aussi grand qu’il est depuis là où vous êtes assis : les virages, les points de freinage et les autres voitures paraissent aussi loin qu’ils le sont, et la vitesse paraît ce qu’elle est.',
    'de': 'Die Sicht vom Fahrersitz und von der Motorhaube. Sofern du nichts anderes wählst, ist es das eigene Sichtfeld eines Fahrers: 120° in der Breite, so viel, wie ein Fahrer auf einmal erfasst. Lebensgroß zeigt die Welt stattdessen so groß, wie sie von deinem Platz aus ist: Kurven, Bremspunkte und andere Autos wirken so weit entfernt, wie sie sind, und die Geschwindigkeit wirkt so, wie sie ist.'}),
  ('The world looks {0}% of its size: a driver’s whole field of view fitted to the screen.', {
    'ko': '세상이 실제 크기의 {0}%로 보입니다: 운전자의 시야 전체를 화면에 맞췄기 때문입니다.', 'ja': '世界が実際の{0}%の大きさに見えます。ドライバーの視野全体を画面に収めているためです。',
    'zh': '世界看上去只有实际大小的{0}%：车手的整个视野都收进了屏幕。', 'es': 'El mundo se ve al {0}% de su tamaño: todo el campo de visión de un piloto ajustado a la pantalla.',
    'fr': 'Le monde paraît à {0} % de sa taille : tout le champ de vision d’un pilote ajusté à l’écran.', 'de': 'Die Welt wirkt in {0} % ihrer Größe: das ganze Sichtfeld eines Fahrers auf den Bildschirm gebracht.'}),
]
LANGS = ['ko', 'ja', 'zh', 'es', 'fr', 'de']
K = [k for k, _ in T]
L = {l: [d[l] for _, d in T] for l in LANGS}
for l in LANGS:
    for (k, d) in T:
        assert k.count('{') == d[l].count('{'), (l, k[:40])
js = '// (round 62: the single-seater\'s words, and the view\'s)\n{ const K = ' + json.dumps(K, ensure_ascii=False) + ';\n  const L = ' + json.dumps(L, ensure_ascii=False) + ';\n'
js += "  if (typeof I18N_MORE !== 'undefined' && I18N_MORE && I18N_MORE.k) { const n0 = I18N_MORE.k.length; I18N_MORE.k.push(...K); for (const l in I18N_MORE) { if (l === 'k' || !Array.isArray(I18N_MORE[l])) continue; const A = I18N_MORE[l]; while (A.length < n0) A.push(''); A.push(...(L[l] && L[l].length === K.length ? L[l] : K)); } } }\n"
open(os.path.join(HERE, 'r62_i18n.js'), 'w', encoding='utf-8').write(js)
print(len(K), 'keys')
