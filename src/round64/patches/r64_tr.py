# Round 64: the classes' tyres in the game's languages -> r64_i18n.js (merged as round 63's are). SIX: every language;
# KO: Korean only (class names, constructions, treads and wheels: left in English in the other five this round).
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
SIX = '''Start from a class’s tyres|클래스의 타이어에서 시작|クラスのタイヤから始める|从某一级别的轮胎开始|Partir de los neumáticos de una categoría|Partir des pneus d’une catégorie|Mit den Reifen einer Klasse beginnen
The tyres a class races on: its sizes, its compounds, its treads and its wheels.|그 클래스가 실제로 쓰는 타이어: 규격, 컴파운드, 트레드, 휠.|そのクラスが実際に使うタイヤ：サイズ、コンパウンド、トレッド、ホイール。|该级别比赛所用的轮胎：尺寸、配方、花纹和轮毂。|Los neumáticos con los que corre una categoría: sus medidas, compuestos, dibujos y llantas.|Les pneus d’une catégorie : ses dimensions, ses gommes, ses sculptures et ses jantes.|Die Reifen, auf denen eine Klasse fährt: Größen, Mischungen, Profile und Räder.
Racing class|레이싱 클래스|レースクラス|赛车级别|Categoría|Catégorie|Rennklasse
Pick a class…|클래스 선택…|クラスを選択…|选择级别…|Elige una categoría…|Choisir une catégorie…|Klasse wählen…
Its tyres|그 타이어|そのタイヤ|其轮胎|Sus neumáticos|Ses pneus|Ihre Reifen
Road and historic tyres|일반 도로용과 역사 속 타이어|公道用と歴史的なタイヤ|公路与历史轮胎|Neumáticos de calle e históricos|Pneus de route et historiques|Straßen- und historische Reifen
Graining when cold|차가울 때 그레이닝|低温時のグレイニング|低温时的颗粒化|Graining en frío|Grainage à froid|Graining bei Kälte
Blistering when overheated|과열 시 블리스터링|過熱時のブリスター|过热时的起泡|Ampollas por sobrecalentamiento|Cloquage en surchauffe|Blasenbildung bei Überhitzung
Grip falls away|그립이 급락하는 시점|グリップが急落する時点|抓地力骤降点|El agarre cae|L’adhérence chute|Grip bricht ein
from {0}% worn|{0}% 마모부터|{0}%摩耗から|磨损{0}%起|a partir del {0}% de desgaste|à partir de {0} % d’usure|ab {0} % Verschleiß
Tyre warmers|타이어 워머|タイヤウォーマー|轮胎加热毯|Calentadores|Couvertures chauffantes|Heizdecken
slight|약함|弱い|轻微|leve|léger|gering
moderate|보통|中程度|中等|moderado|modéré|mäßig
marked|강함|強い|明显|marcado|marqué|ausgeprägt
Grained {0}% front and {1}% rear.|그레이닝: 앞 {0}%, 뒤 {1}%.|グレイニング：前{0}%、後{1}%。|颗粒化：前{0}%，后{1}%。|Graining: {0}% delante y {1}% detrás.|Grainage : {0} % à l’avant et {1} % à l’arrière.|Graining: {0} % vorn und {1} % hinten.
Blistered {0}% front and {1}% rear.|블리스터: 앞 {0}%, 뒤 {1}%.|ブリスター：前{0}%、後{1}%。|起泡：前{0}%，后{1}%。|Ampollas: {0}% delante y {1}% detrás.|Cloquage : {0} % à l’avant et {1} % à l’arrière.|Blasen: {0} % vorn und {1} % hinten.
Intermediate|인터미디어트|インターミディエイト|半雨胎|Intermedio|Intermédiaire|Intermediate
Full wet|풀 웨트|フルウェット|全雨胎|Lluvia extrema|Pluie|Regenreifen
Supersoft|슈퍼소프트|スーパーソフト|超软|Superblando|Supertendre|Supersoft
Dry|드라이|ドライ|干胎|Seco|Sec|Trocken
Rain|레인|レイン|雨胎|Lluvia|Pluie|Regen
Dry, grooved|드라이, 그루브|ドライ、グルーブド|干胎，带沟槽|Seco, rayado|Sec, rainuré|Trocken, gerillt
Primary|프라이머리|プライマリー|主胎|Primario|Principal|Primär
Alternate|얼터넷|オルタネート|备选胎|Alternativo|Alternatif|Alternativ
Oval|오벌|オーバル|椭圆赛道|Óvalo|Ovale|Oval
All-weather|올웨더|オールウェザー|全天候|Todo tiempo|Toutes conditions|Allwetter
Soft, for a cool track|소프트, 차가운 노면용|ソフト、低温路面用|软胎，用于低温赛道|Blando, para pista fría|Tendre, pour piste fraîche|Weich, für kühle Strecke
Hard, for a hot track|하드, 뜨거운 노면용|ハード、高温路面用|硬胎，用于高温赛道|Duro, para pista caliente|Dur, pour piste chaude|Hart, für heiße Strecke
Tyre-war slick|타이어 전쟁 슬릭|タイヤ戦争スリック|轮胎战光头胎|Slick de guerra de neumáticos|Slick de guerre des pneus|Reifenkrieg-Slick
Short track and road course|쇼트 트랙과 로드 코스|ショートトラックとロードコース|短椭圆与公路赛道|Óvalo corto y circuito|Short track et circuit routier|Short Track und Rundkurs
Intermediate oval|중간 길이 오벌|中速オーバル|中型椭圆|Óvalo intermedio|Ovale intermédiaire|Mittleres Oval
Superspeedway|슈퍼스피드웨이|スーパースピードウェイ|超级椭圆|Superóvalo|Superspeedway|Superspeedway
Option, softer|옵션, 더 부드러움|オプション、より柔らかい|备选，更软|Opción, más blando|Option, plus tendre|Option, weicher
Gravel, hard|그래블, 하드|グラベル、ハード|砂石，硬|Tierra, duro|Terre, dur|Schotter, hart
Gravel, soft|그래블, 소프트|グラベル、ソフト|砂石，软|Tierra, blando|Terre, tendre|Schotter, weich
Tarmac, hard|타막, 하드|ターマック、ハード|柏油，硬|Asfalto, duro|Asphalte, dur|Asphalt, hart
Tarmac, soft|타막, 소프트|ターマック、ソフト|柏油，软|Asfalto, blando|Asphalte, tendre|Asphalt, weich
Tarmac, supersoft|타막, 슈퍼소프트|ターマック、スーパーソフト|柏油，超软|Asfalto, superblando|Asphalte, supertendre|Asphalt, supersoft
Tarmac, rain|타막, 레인|ターマック、レイン|柏油，雨胎|Asfalto, lluvia|Asphalte, pluie|Asphalt, Regen
Snow, 384 studs|스노, 스터드 384개|スノー、スタッド384本|雪地，384颗钉|Nieve, 384 clavos|Neige, 384 clous|Schnee, 384 Spikes
Winter, studded|윈터, 스터드|ウィンター、スタッド付き|冬季，带钉|Invierno, con clavos|Hiver, clouté|Winter, mit Spikes
Winter, no studs|윈터, 스터드 없음|ウィンター、スタッドなし|冬季，无钉|Invierno, sin clavos|Hiver, sans clous|Winter, ohne Spikes
Rally3 tarmac, hard|Rally3 타막, 하드|Rally3ターマック、ハード|Rally3柏油，硬|Rally3 asfalto, duro|Rally3 asphalte, dur|Rally3 Asphalt, hart
Rally3 tarmac, soft|Rally3 타막, 소프트|Rally3ターマック、ソフト|Rally3柏油，软|Rally3 asfalto, blando|Rally3 asphalte, tendre|Rally3 Asphalt, weich
Rally4 tarmac, hard|Rally4 타막, 하드|Rally4ターマック、ハード|Rally4柏油，硬|Rally4 asfalto, duro|Rally4 asphalte, dur|Rally4 Asphalt, hart
Rally4 tarmac, soft|Rally4 타막, 소프트|Rally4ターマック、ソフト|Rally4柏油，软|Rally4 asfalto, blando|Rally4 asphalte, tendre|Rally4 Asphalt, weich
All-terrain|올테레인|オールテレーン|全地形|Todo terreno|Tout-terrain|All-Terrain
Control tyre|컨트롤 타이어|コントロールタイヤ|统一轮胎|Neumático de control|Pneu unique|Einheitsreifen
Fuel slick|퓨얼 슬릭|フューエルスリック|燃料组光头胎|Slick de Top Fuel|Slick Top Fuel|Fuel-Slick
Pro Stock slick|프로 스톡 슬릭|プロストックスリック|Pro Stock光头胎|Slick de Pro Stock|Slick Pro Stock|Pro-Stock-Slick
Circuit racing|서킷 레이싱|サーキットレース|场地赛|Circuitos|Circuit|Rundstrecke
Intermediate compound|인터미디어트 컴파운드|インターミディエイト用コンパウンド|半雨胎配方|Compuesto intermedio|Gomme intermédiaire|Intermediate-Mischung
Wet-weather compound|웨트 컴파운드|ウェット用コンパウンド|雨胎配方|Compuesto de lluvia|Gomme pluie|Regenmischung
Control compound|컨트롤 컴파운드|コントロールコンパウンド|统一配方|Compuesto de control|Gomme unique|Einheitsmischung
All-terrain compound|올테레인 컴파운드|オールテレーン用コンパウンド|全地形配方|Compuesto todo terreno|Gomme tout-terrain|All-Terrain-Mischung
Stock car|스톡카|ストックカー|改装房车|Stock car|Stock-car|Stock Car
Drag racing|드래그 레이싱|ドラッグレース|直线加速赛|Carreras de aceleración|Dragsters|Dragracing
Dirt oval|더트 오벌|ダートオーバル|泥地椭圆赛|Óvalo de tierra|Ovale en terre|Dirt-Oval
Rally, supersoft|랠리, 슈퍼소프트|ラリー、スーパーソフト|拉力，超软|Rally, superblando|Rallye, supertendre|Rallye, supersoft
Wet|웨트|ウェット|雨胎|Lluvia|Pluie|Regen
Formula One|포뮬러 원|フォーミュラ1|一级方程式|Fórmula 1|Formule 1|Formel 1
Formula 2|포뮬러 2|フォーミュラ2|二级方程式|Fórmula 2|Formule 2|Formel 2
Formula 3|포뮬러 3|フォーミュラ3|三级方程式|Fórmula 3|Formule 3|Formel 3
Formula E|포뮬러 E|フォーミュラE|电动方程式|Fórmula E|Formule E|Formel E
Formula Ford|포뮬러 포드|フォーミュラ・フォード|福特方程式|Fórmula Ford|Formule Ford|Formel Ford
Formula Ford 1600|포뮬러 포드 1600|フォーミュラ・フォード1600|福特方程式1600|Fórmula Ford 1600|Formule Ford 1600|Formel Ford 1600
Super Formula|슈퍼 포뮬러|スーパーフォーミュラ|超级方程式|Super Fórmula|Super Formula|Super Formula
Indy car|인디카|インディカー|印地赛车|Indy car|Indy car|Indy Car
Le Mans Hypercar|르망 하이퍼카|ル・マン・ハイパーカー|勒芒超级赛车|Hypercar de Le Mans|Hypercar du Mans|Le-Mans-Hypercar
TCR touring car|TCR 투어링카|TCRツーリングカー|TCR房车|Turismo TCR|Voiture de tourisme TCR|TCR-Tourenwagen
Cross-country|크로스컨트리|クロスカントリー|越野拉力|Raid|Rallye-raid|Cross-Country
Truck racing|트럭 레이싱|トラックレース|卡车赛|Carreras de camiones|Courses de camions|Truck-Racing
Kart|카트|カート|卡丁车|Kart|Kart|Kart
Rally, rain|랠리, 레인|ラリー、レイン|拉力，雨胎|Rally, lluvia|Rallye, pluie|Rallye, Regen'''
KO = '''Formula One, 2026|포뮬러 원, 2026
Formula One, 2022-25|포뮬러 원, 2022-25
Formula One, 2017-21|포뮬러 원, 2017-21
Formula One, 2011-16|포뮬러 원, 2011-16
Formula One, 1998-2008|포뮬러 원, 1998-2008
four grooves|네 줄 그루브
Formula 3, 2025 on|포뮬러 3, 2025년부터
Formula 3, 2019-24|포뮬러 3, 2019-24
15 x 10 and 15 x 14 inch wheels|15 x 10, 15 x 14인치 휠
Le Mans Hypercar, four-wheel drive|르망 하이퍼카, 사륜구동
31/71-18 all round|네 바퀴 모두 31/71-18
Stock car, Cup, 2022 on|스톡카, 컵, 2022년부터
Stock car on 15-inch steel wheels|15인치 스틸 휠 스톡카
Rally1 and Rally2|Rally1과 Rally2
Rally3 and Rally4|Rally3와 Rally4
gravel 205/65 R15, tarmac 235/40 R18|그래블 205/65 R15, 타막 235/40 R18
gravel 195/65 R15, tarmac 205/45 R17 or 195/50 R16|그래블 195/65 R15, 타막 205/45 R17 또는 195/50 R16
Trophy truck|트로피 트럭
Top Fuel and Funny Car|톱 퓨얼과 퍼니 카
36.0 x 17.5-16 rear|뒤 36.0 x 17.5-16
33.0 x 17.0-16 rear|뒤 33.0 x 17.0-16
Sprint car, dirt|스프린트카, 더트
86/8.0-15 front, 105/16.0-15 rear|앞 86/8.0-15, 뒤 105/16.0-15
Dirt late model|더트 레이트 모델
Grooved era, tyre-war compound|그루브 시대, 타이어 전쟁 컴파운드
Endurance and GT racing radial|내구·GT 레이싱 래디얼
Oval racing radial|오벌 레이싱 래디얼
Drag slick, wrinkle wall|드래그 슬릭, 링클 월
Dirt oval crossply|더트 오벌 크로스플라이
Kart tyre|카트 타이어
Truck racing radial|트럭 레이싱 래디얼
Cross-country radial, reinforced|크로스컨트리 래디얼, 보강형
Four straight grooves|직선 그루브 네 줄
Racing wet, deep V|레이싱 웨트, 깊은 V
Racing wet, channels and angled grooves|레이싱 웨트, 세로 홈과 사선 그루브
All-weather racing tread|올웨더 레이싱 트레드
Rally rain|랠리 레인
Rallycross cut slick|랠리크로스 컷 슬릭
Cross-country all-terrain|크로스컨트리 올테레인
Dirt oval bars|더트 오벌 바
Drag slick|드래그 슬릭
Truck racing ribs|트럭 레이싱 리브
Treaded control crossply|트레드가 있는 컨트롤 크로스플라이
Forged magnesium, one nut, covered face|단조 마그네슘, 센터록, 커버 장착
Forged aluminium, one nut|단조 알루미늄, 센터록
Steel racing wheel, five nuts|스틸 레이싱 휠, 너트 5개
Rally wheel, reinforced cast alloy|랠리 휠, 보강 주조 합금
Beadlock, forged aluminium|비드록, 단조 알루미늄
Spindle-mount front runner|스핀들 마운트 프런트 러너
Truck racing wheel, forged alloy|트럭 레이싱 휠, 단조 합금
A racing radial built to last several stints: heavier than a Grand Prix tyre.|여러 스틴트를 버티도록 만든 레이싱 래디얼: 그랑프리 타이어보다 무겁습니다.
Built for banked ovals: stiff, and run at high pressure on the loaded side.|뱅크 오벌용: 단단하고, 하중이 걸리는 쪽은 높은 공기압으로 씁니다.
Soft sidewalls that wind up and squat at the launch, at a few psi; it grows taller as it spins.|몇 psi의 낮은 공기압에서 출발 때 감기며 주저앉는 부드러운 사이드월; 회전하면 지름이 커집니다.
A soft crossply at very low pressure, made to bite into a dirt track.|더트 트랙을 파고들도록 아주 낮은 공기압으로 쓰는 부드러운 크로스플라이.
A small, low-pressure crossply: the kart has no other spring.|작고 공기압이 낮은 크로스플라이: 카트에는 이것 말고 스프링이 없습니다.
Carries several tonnes at truck pressures.|트럭 공기압으로 몇 톤을 버팁니다.
Thick, reinforced sidewalls against rocks, for days of desert.|바위에 견디는 두꺼운 보강 사이드월, 며칠씩 이어지는 사막용.'''
LANGS = ['ko', 'ja', 'zh', 'es', 'fr', 'de']
K, L = [], {l: [] for l in LANGS}
for line in SIX.split('\n'):
    p = line.split('|'); assert len(p) == 7, line[:60]
    for i, l in enumerate(LANGS): assert p[0].count('{') == p[i + 1].count('{'), (l, p[0])
    K.append(p[0]); [L[l].append(p[i + 1]) for i, l in enumerate(LANGS)]
for line in KO.split('\n'):
    p = line.split('|'); assert len(p) == 2, line[:60]
    K.append(p[0]); L['ko'].append(p[1]); [L[l].append(p[0]) for l in LANGS[1:]]
assert len(set(K)) == len(K), [k for k in K if K.count(k) > 1]
js = '// (round 64: the classes\' tyres)\n{ const K = ' + json.dumps(K, ensure_ascii=False) + ';\n  const L = ' + json.dumps(L, ensure_ascii=False) + ';\n'
src = open(os.path.join(HERE, 'r62_i18n.js'), encoding='utf-8').read()
js += src[src.index("  if (typeof I18N_MORE !== 'undefined'"):]
open(os.path.join(HERE, 'r64_i18n.js'), 'w', encoding='utf-8').write(js)
print(len(K), 'keys')
