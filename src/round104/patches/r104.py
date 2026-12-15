# Round 104: the game's own performance analyser (claude/performance-analyser-2026-12.md). Applied after patches/r103.py
# (stamp D103 -> D104; the website's page from its round 103 one). Each replacement must match exactly once; the page's
# code is in e104page.js. Comments inside a replaced line are block comments (a // would swallow the rest). The
# analyser's words in each language go into the translations (the artifact's i18n-more.js, the website's page itself).
import sys, os, json

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(HERE, f), encoding='utf-8').read().rstrip('\n') + '\n'

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

PAGE = rd('e104page.js')

def code(st, rep):
    if '</script>' in PAGE: raise SystemExit('a closing script tag inside the round 104 code')
    rep("function roadTex(kind, E, lo) { // (lo: the coarse one even on an upper setting - a kind the stage's road never has)",
        PAGE + "function roadTex(kind, E, lo) { // (lo: the coarse one even on an upper setting - a kind the stage's road never has)")
    # (its place in the settings, after the detailed wheels)
    rep('    <p id="wvNote" class="small"></p>\n',
        '    <p id="wvNote" class="small"></p>\n'
        '    <h2 class="asth">Performance analyser</h2>\n'
        '    <div class="assist" role="group" aria-label="Performance analyser"><button id="pf_on" type="button">On</button><button id="pf_off" type="button">Off</button></div>\n'
        '    <p id="pfNote" class="small"></p>\n')
    # (started with the game: its key, its buttons, ?perf)
    rep("  requestAnimationFrame(frame);\n}",
        "  try { Perf.init(); } catch (e) { console.warn('perf', e); } /* (round 104: the performance analyser) */\n  requestAnimationFrame(frame);\n}")
    # (each pool of instances marked with what made it)
    rep("    P.hi = set(geo); P.lo = lo ? set(lo) : null;",
        "    P.hi = set(geo); P.lo = lo ? set(lo) : null; perfTag(P); /* (round 104: what made it, for the analyser's kinds) */")

# ---- the words, in each language (k: the English) ----
WORDS = [
    ['Performance analyser', '성능 분석기', 'パフォーマンス解析', '性能分析器', 'Analizador de rendimiento', 'Analyseur de performances', 'Leistungsanalyse'],
    ['A panel at the top right shows where each frame’s time goes and what is drawn. Its benchmark drives the car for 30 seconds, times what each kind of thing drawn costs, and makes a report to copy. Shift+F8 shows or hides it.',
     '오른쪽 위 패널에 매 프레임의 시간이 어디에 쓰이는지와 무엇이 그려지는지가 표시됩니다. 벤치마크는 차를 30초 동안 몬 다음 그려지는 것의 종류별 비용을 재고, 복사할 수 있는 보고서를 만듭니다. Shift+F8로 보이거나 숨깁니다.',
     '右上のパネルに、各フレームの時間がどこに使われているかと、何が描かれているかを表示します。ベンチマークは車を30秒走らせてから、描かれるものの種類ごとのコストを計り、コピーできるレポートを作ります。Shift+F8で表示・非表示を切り替えます。',
     '右上角的面板显示每一帧的时间花在哪里、画了什么。它的基准测试先让车开 30 秒，再测出每类绘制内容的开销，并生成可复制的报告。按 Shift+F8 显示或隐藏。',
     'Un panel arriba a la derecha muestra en qué se va el tiempo de cada fotograma y qué se dibuja. Su prueba conduce el coche durante 30 segundos, mide lo que cuesta cada tipo de cosa dibujada y crea un informe para copiar. Shift+F8 lo muestra u oculta.',
     'Un panneau en haut à droite montre où passe le temps de chaque image et ce qui est dessiné. Son test conduit la voiture pendant 30 secondes, mesure ce que coûte chaque sorte d’objet dessiné et produit un rapport à copier. Maj+F8 l’affiche ou le masque.',
     'Ein Feld oben rechts zeigt, wohin die Zeit jedes Bildes geht und was gezeichnet wird. Sein Benchmark fährt das Auto 30 Sekunden lang, misst, was jede Art gezeichneter Dinge kostet, und erstellt einen Bericht zum Kopieren. Umschalt+F8 blendet es ein oder aus.'],
    ['Nothing is timed. Shift+F8 shows the panel at any time, and ?perf at the end of the page’s address opens it from the start.',
     '아무것도 측정하지 않습니다. Shift+F8로 언제든 패널을 볼 수 있고, 페이지 주소 끝에 ?perf를 붙이면 처음부터 열립니다.',
     '何も計測しません。Shift+F8でいつでもパネルを表示でき、ページのアドレスの末尾に?perfを付けると最初から開きます。',
     '不计时。随时可按 Shift+F8 显示面板；在页面地址末尾加上 ?perf，则从一开始就打开。',
     'No se mide nada. Shift+F8 muestra el panel en cualquier momento, y ?perf al final de la dirección de la página lo abre desde el principio.',
     'Rien n’est mesuré. Maj+F8 affiche le panneau à tout moment, et ?perf à la fin de l’adresse de la page l’ouvre dès le départ.',
     'Es wird nichts gemessen. Umschalt+F8 zeigt das Feld jederzeit, und ?perf am Ende der Seitenadresse öffnet es von Anfang an.'],
    ['Performance', '성능', 'パフォーマンス', '性能', 'Rendimiento', 'Performances', 'Leistung'],
    ['Benchmark 30 s', '벤치마크 30초', 'ベンチマーク 30秒', '基准测试 30 秒', 'Prueba de 30 s', 'Test de 30 s', 'Benchmark 30 s'],
    ['Copy report', '보고서 복사', 'レポートをコピー', '复制报告', 'Copiar informe', 'Copier le rapport', 'Bericht kopieren'],
    ['Start a stage (or the Earth) first: the benchmark drives the car.', '먼저 스테이지(또는 지구)를 시작하세요. 벤치마크가 차를 운전합니다.', 'まずステージ（または地球）を始めてください。ベンチマークが車を運転します。',
     '请先开始一个赛段（或地球）：基准测试会驾驶赛车。', 'Empieza primero un tramo (o la Tierra): la prueba conduce el coche.', 'Lancez d’abord une spéciale (ou la Terre) : le test conduit la voiture.', 'Starte zuerst eine Prüfung (oder die Erde): Der Benchmark fährt das Auto.'],
    ['Driving for 30 s, then timing what each kind of thing drawn costs…', '30초 동안 주행한 뒤, 그려지는 것의 종류별 비용을 재는 중…', '30秒走行してから、描かれるものの種類ごとのコストを計測中…', '先行驶 30 秒，然后测量每类绘制内容的开销…',
     'Conduciendo 30 s; después se mide lo que cuesta cada tipo de cosa dibujada…', '30 s de conduite, puis la mesure de ce que coûte chaque sorte d’objet dessiné…', '30 s Fahrt, dann wird gemessen, was jede Art gezeichneter Dinge kostet…'],
    ['Done: {0} ms a frame (median), {1} frames a second. Copy the report to keep it.', '완료: 프레임당 {0}ms(중앙값), 초당 {1}프레임. 보고서를 복사해 두세요.', '完了：1フレーム{0}ms（中央値）、毎秒{1}フレーム。保存するにはレポートをコピーしてください。',
     '完成：每帧 {0} 毫秒（中位数），每秒 {1} 帧。复制报告以保存。', 'Hecho: {0} ms por fotograma (mediana), {1} fotogramas por segundo. Copia el informe para guardarlo.', 'Terminé : {0} ms par image (médiane), {1} images par seconde. Copiez le rapport pour le garder.',
     'Fertig: {0} ms pro Bild (Median), {1} Bilder pro Sekunde. Kopiere den Bericht, um ihn zu behalten.'],
    ['Report copied.', '보고서를 복사했습니다.', 'レポートをコピーしました。', '报告已复制。', 'Informe copiado.', 'Rapport copié.', 'Bericht kopiert.'],
    ['Select the text and copy it.', '텍스트를 선택해 복사하세요.', 'テキストを選択してコピーしてください。', '请选中文本并复制。', 'Selecciona el texto y cópialo.', 'Sélectionnez le texte et copiez-le.', 'Markiere den Text und kopiere ihn.'],
]
LANGS = ['k', 'ko', 'ja', 'zh', 'es', 'fr', 'de']
ANCHOR_DE = 'I18N_MORE.de.push(...["Detaillierte Räder"'

def words_block():
    out = '// (round 104: the performance analyser: see Perf)\n'
    for j, l in enumerate(LANGS): out += 'I18N_MORE.' + l + '.push(...' + json.dumps([w[j] for w in WORDS], ensure_ascii=False) + ');\n'
    return out

def words(st, rep):
    s = st['s']; i = s.find(ANCHOR_DE)
    if i < 0 or s.count(ANCHOR_DE) != 1: raise SystemExit('the wheels\' German words not found once')
    j = s.index('\n', i) + 1; st['s'] = s[:j] + words_block() + s[j:]; st['n'] += 1

def patch(st, rep, kind):
    skip = set(os.environ.get('R104SKIP', '').split(','))
    if 'code' not in skip: code(st, rep)
    if kind == 'site' and 'words' not in skip: words(st, rep)

def main():
    path, kind, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    if kind == 'words':  # (the artifact's i18n-more.js)
        s = open(path, encoding='utf-8').read(); st, rep = mk(s, path); words(st, rep); open(path, 'w', encoding='utf-8').write(st['s']); print(f'{path}: round 104 words'); return
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    patch(st, rep, kind)
    rep("const SR86_BUILD = '" + old + "';", "const SR86_BUILD = '" + new + "';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: round 104 ({kind}) {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
