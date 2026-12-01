# Round 67: famous stages as the game's own courses on Real roads, each opened in a moment from its pack (no map, no
# heights fetched, nothing built), and every real course's start where the real one is.
#  - RW_PRESETS: 21 courses more (rally stages, a hill climb, rallycross circuits, touge roads, race circuits), each with
#    its kind of course (cat), its country (cc) and its surface (surf); every length read from its pack.
#  - The Real roads list: a row of kinds to show (all, rally, rallycross, touge, hill climb, circuits, the player's own),
#    the courses under a heading for each kind when all are shown, each row with its country and its surface.
#  - Race Friends: the host's list of courses in groups by kind.
#  - MP_V 18: the Nürburgring courses now start at their real lines, so pages of round 66 lay them out differently.
#  - The names, kinds, countries and surfaces in each language.
# Applied to the round 66 builds (work/site66, work/art66). Each replacement must match exactly once (or the count given).
# usage: python3 patches/r67.py <index.html> <site|art> <old build> <new build> <packs dir>
import sys, os, json, math
HERE = os.path.dirname(os.path.abspath(__file__))

# id, name, kind, file (in real/), kind of course, country, surface
PRESETS = [
    ('turini', 'Col de Turini climb', 'p2p', 'turini', 'rally', 'FR', 'tarmac'),
    ('bollene_rt', 'La Bollène there and back', 'rt', 'bollene_rt', 'rally', 'FR', 'tarmac'),
    ('ouninpohja', 'Ouninpohja (Rally Finland)', 'p2p', 'ouninpohja', 'rally', 'FI', 'gravel'),
    ('elcondor', 'El Cóndor – Copina (Rally Argentina)', 'p2p', 'elcondor', 'rally', 'AR', 'gravel'),
    ('lydden', 'Lydden Hill rallycross circuit', 'loop', 'lydden', 'rx', 'GB', 'tarmac'),  # (the map gives no surface for its loose part: laid as tarmac)
    ('loheac', 'Lohéac rallycross circuit', 'loop', 'loheac', 'rx', 'FR', 'mixed'),
    ('haruna', 'Mount Haruna (Route 33)', 'p2p', 'haruna', 'touge', 'JP', 'tarmac'),
    ('akagi', 'Mount Akagi (Route 4)', 'p2p', 'akagi', 'touge', 'JP', 'tarmac'),
    ('usui', 'Usui Pass (old Route 18)', 'p2p', 'usui', 'touge', 'JP', 'tarmac'),
    ('irohazaka', 'Irohazaka (first road, downhill)', 'p2p', 'irohazaka', 'touge', 'JP', 'tarmac'),
    ('hakone', 'Hakone Turnpike', 'p2p', 'hakone', 'touge', 'JP', 'tarmac'),
    ('dragon', 'Tail of the Dragon (US 129)', 'p2p', 'dragon', 'touge', 'US', 'tarmac'),
    ('stelvio', 'Stelvio Pass from Trafoi', 'p2p', 'stelvio', 'touge', 'IT', 'tarmac'),
    ('transfagarasan', 'Transfăgărășan to Bâlea Lac', 'p2p', 'transfagarasan', 'touge', 'RO', 'tarmac'),
    ('pikespeak', 'Pikes Peak hill climb', 'p2p', 'pikespeak', 'hill', 'US', 'tarmac'),
    ('monaco', 'Monaco streets circuit', 'loop', 'monaco', 'circuit', 'MC', 'tarmac'),
    ('nordschleife', 'Nürburgring Nordschleife', 'loop', 'nordschleife', 'circuit', 'DE', 'tarmac'),
    ('nring_gp', 'Nürburgring GP-Strecke', 'loop', 'gp', 'circuit', 'DE', 'tarmac'),
    ('nring_24h', 'Nürburgring 24 Hours circuit', 'loop', 'n24h', 'circuit', 'DE', 'tarmac'),
    ('spa', 'Circuit de Spa-Francorchamps', 'loop', 'spa', 'circuit', 'BE', 'tarmac'),
    ('inje', 'Inje Speedium', 'loop', 'inje', 'circuit', 'KR', 'tarmac'),
    ('silverstone', 'Silverstone Grand Prix circuit', 'loop', 'silverstone', 'circuit', 'GB', 'tarmac'),
    ('brands', 'Brands Hatch Grand Prix circuit', 'loop', 'brands', 'circuit', 'GB', 'tarmac'),
    ('bathurst', 'Mount Panorama, Bathurst', 'loop', 'bathurst', 'circuit', 'AU', 'tarmac'),
    ('imola', 'Imola circuit', 'loop', 'imola', 'circuit', 'IT', 'tarmac'),
    ('monza', 'Monza circuit', 'loop', 'monza', 'circuit', 'IT', 'tarmac'),
    ('zandvoort', 'Circuit Zandvoort', 'loop', 'zandvoort', 'circuit', 'NL', 'tarmac'),
    ('spielberg', 'Spielberg Grand Prix circuit', 'loop', 'spielberg', 'circuit', 'AT', 'tarmac'),
    ('interlagos', 'Interlagos circuit', 'loop', 'interlagos', 'circuit', 'BR', 'tarmac'),
]
CATS = [('all', 'All'), ('rally', 'Rally'), ('rx', 'Rallycross'), ('touge', 'Touge'), ('hill', 'Hill climb'), ('circuit', 'Circuits'), ('own', 'Yours')]
CC = {'FI': 'Finland', 'AR': 'Argentina', 'FR': 'France', 'GB': 'United Kingdom', 'JP': 'Japan', 'US': 'United States', 'IT': 'Italy',
      'RO': 'Romania', 'MC': 'Monaco', 'DE': 'Germany', 'BE': 'Belgium', 'KR': 'South Korea', 'AU': 'Australia', 'NL': 'Netherlands',
      'AT': 'Austria', 'BR': 'Brazil'}
SURF = {'tarmac': 'Tarmac', 'gravel': 'Gravel', 'mixed': 'Tarmac and gravel'}

def km_of(packs, f, kind):  # as rwKm: start to finish (there and back: both ways), from the pack's own line
    P = json.load(open(os.path.join(packs, f + '.json'), encoding='utf-8'))
    R = P['r']; d = 0.0
    for k in range(R['a'] + 1, R['b'] + 1): d += math.hypot(R['x'][k] - R['x'][k - 1], R['z'][k] - R['z'][k - 1])
    assert P['kind'] == kind, (f, P['kind'], kind)
    return (2 if kind == 'rt' else 1) * d / 1000

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

def js(v): return json.dumps(v, ensure_ascii=False)

def page(st, rep, i18n, packs):
    # ---- the game's own courses: each with its kind of course, its country and its surface ----
    s = st['s']; i0 = s.index('const RW_PRESETS = ['); i1 = s.index('];', i0) + 2; old = s[i0:i1]
    if s.count(old) != 1 or old.count('\n') != 9: raise SystemExit('RW_PRESETS not as expected')
    rows = []
    for (pid, name, kind, f, cat, cc, surf) in PRESETS:
        rows.append(f"  {{ id: '{pid}', name: {js(name)}, kind: '{kind}', km: {km_of(packs, f, kind):.2f}, file: 'real/{f}.json', cat: '{cat}', cc: '{cc}', surf: '{surf}' }}")
    new = ("// (round 67: each with its kind of course - cat: a rally's stage, a rallycross circuit, a touge road, a hill climb, a\n"
           "// race circuit - its country (cc) and its surface; in the order of RW_CATS's kinds. Each starts where the real one\n"
           "// does: a circuit's start line, a stage's start, as the doc of round 67 sets out)\n"
           "const RW_PRESETS = [\n" + ',\n'.join(rows) + "\n];\n"
           "// (round 67) the kinds of course the list shows, in its order; the countries' and the surfaces' names\n"
           "const RW_CATS = " + js([list(c) for c in CATS]) + ";\n"
           "const RW_CC = " + js(CC) + ";\n"
           "const RW_SURF = " + js(SURF) + ";")
    rep(old, new)
    # ---- a circuit's laid line starts at its first point: where the map's line bends there, at the middle of the bend's
    # rounding (the laid line's place nearest that point), not past it, so its start line is where the real one is ----
    rep("  // laid out every STEP\n  let tot = 0; for (const p of pcs) tot += p[3];",
        "  // (round 67: a circuit's line from its first point: where the map's line bends there, from the middle of the bend's\n"
        "  // rounding - the laid line's place nearest that point, where its start line is - not from past the rounding)\n"
        "  if (closed && TH[0] && Rr[0] > 0 && pcs.length > 1 && pcs[pcs.length - 1][4]) { const A = pcs.pop(), hl = A[3] / 2, kap = A[4], h = A[2] + kap * hl;\n"
        "    pcs.unshift([A[0] + (Math.cos(A[2]) - Math.cos(h)) / kap, A[1] + (Math.sin(h) - Math.sin(A[2])) / kap, h, hl, kap, A[5]]); pcs.push([A[0], A[1], A[2], hl, kap, A[5]]); }\n"
        "  // laid out every STEP\n  let tot = 0; for (const p of pcs) tot += p[3];")
    # ---- the list: the kind of course to show, kept with the menu's other choices ----
    rep("opt: (o => { if (!RW_LAPS.includes(o.laps)) o.laps = 3; return o; })(Object.assign({ snow: false, laps: 3 }, lsGet('sr86.realopt', {}) || {})),",
        "opt: (o => { if (!RW_LAPS.includes(o.laps)) o.laps = 3; if (!RW_CATS.some(c => c[0] === o.cat)) o.cat = 'all'; return o; })(Object.assign({ snow: false, laps: 3, cat: 'all' }, lsGet('sr86.realopt', {}) || {})),")
    rep("    for (const n of RW_LAPS) on('#real_lp_' + n, () => { this.opt.laps = n; lsSet('sr86.realopt', this.opt); if (this.cur && this.cur.K && this.cur.K.kind === 'loop') this.use(this.cur); else this.render(); });",
        "    for (const n of RW_LAPS) on('#real_lp_' + n, () => { this.opt.laps = n; lsSet('sr86.realopt', this.opt); if (this.cur && this.cur.K && this.cur.K.kind === 'loop') this.use(this.cur); else this.render(); });\n"
        "    for (const [c] of RW_CATS) on('#real_cat_' + c, () => { this.opt.cat = c; lsSet('sr86.realopt', this.opt); this.render(); }); // (round 67: the kind of course shown)")
    # (a game's course: its country and its surface, each its own words)
    rep("if (game) sp[3].append(' · ', document.createElement('span')), sp[3].lastChild.textContent = 'one of the game’s';",
        "if (game && game.cc) { for (const t of [RW_CC[game.cc] || game.cc, RW_SURF[game.surf] || '']) if (t) { sp[3].append(' · ', document.createElement('span')); sp[3].lastChild.textContent = t; } } else if (game) sp[3].append(' · ', document.createElement('span')), sp[3].lastChild.textContent = 'one of the game’s';")
    rep("    for (const e of L) row(e.name || 'Real road', e.kind, e.km || e.len / 1000, false, () => this.byCode(e.code), e.code === curCode, async () => { await RWDB.del('pack', e.code); this.render(); });\n"
        "    for (const p of RW_PRESETS) row(p.name, p.kind, p.km, true, () => this.preset(p), this.cur && this.cur.preset === p.id, null);",
        "    // (round 67: the kind of course picked above; all of them under a heading each, the player's own first)\n"
        "    const cat = this.opt.cat || 'all', head = t => { const h = document.createElement('p'); h.className = 'realGrp'; h.textContent = t; box.appendChild(h); };\n"
        "    if (cat === 'all' || cat === 'own') { if (cat === 'all' && L.length) head('Your courses'); if (cat === 'own' && !L.length) head('No courses of your own yet.');\n"
        "      for (const e of L) row(e.name || 'Real road', e.kind, e.km || e.len / 1000, false, () => this.byCode(e.code), e.code === curCode, async () => { await RWDB.del('pack', e.code); this.render(); }); }\n"
        "    for (const [c, cn] of RW_CATS) { if (c === 'all' || c === 'own' || (cat !== 'all' && cat !== c)) continue; const P = RW_PRESETS.filter(p => p.cat === c); if (!P.length) continue; if (cat === 'all') head(cn);\n"
        "      for (const p of P) row(p.name, p.kind, p.km, p, () => this.preset(p), this.cur && this.cur.preset === p.id, null); }\n"
        "    for (const [c] of RW_CATS) { const bt = $('#real_cat_' + c); if (bt) bt.setAttribute('aria-pressed', cat === c ? 'true' : 'false'); }")
    # ---- the menu: the row of kinds above the list ----
    rep('      <div id="realList"></div>',
        '      <div class="mpopt" id="realCatRow"><span>Show</span><div class="assist rcat">' + ''.join(f'<button id="real_cat_{c}" type="button">{n}</button>' for c, n in CATS) + '</div></div>\n'
        '      <div id="realList"></div>')
    rep(".mpopt .assist.mp4 button{flex:1 1 40%}",
        ".mpopt .assist.mp4 button{flex:1 1 40%}.mpopt .assist.rcat{flex-wrap:wrap}.mpopt .assist.rcat button{flex:1 1 30%}.realGrp{margin:8px 0 0;font-size:13px;font-weight:700;color:var(--muted)}"
        # (the list's own rules, which only came with the map's: without the map opened, the rows were plain buttons)
        "#realList{display:flex;flex-direction:column;gap:6px;margin:8px 0}.realRow{display:flex;gap:6px;align-items:stretch}.realPick{flex:1;text-align:left;padding:8px 10px;border-radius:10px;border:1px solid rgba(127,127,127,.35);background:rgba(127,127,127,.08);color:inherit;font:inherit;display:flex;flex-direction:column;gap:2px}.realRow.on .realPick{border-color:#e0a400;background:rgba(224,164,0,.12)}.realPick small{opacity:.75}.realDel{flex:none}")
    # ---- Race Friends: the host's list in groups by kind ----
    rep("async options() { const out = RW_PRESETS.map(p => ({ v: 'p:' + p.id, t: `${I18N.say(p.name)} · ${I18N.say(RW_KIND[p.kind])} · ${p.km.toFixed(1)} km`, kind: p.kind }));",
        "async options() { const cn = c => I18N.say((RW_CATS.find(q => q[0] === c) || [c, c])[1]), out = RW_PRESETS.map(p => ({ v: 'p:' + p.id, t: `${I18N.say(p.name)} · ${I18N.say(RW_KIND[p.kind])} · ${p.km.toFixed(1)} km`, kind: p.kind, g: cn(p.cat) })); /* (round 67: each in its kind's group, in RW_CATS's order as the list is) */")
    rep("out.push({ v: 'c:' + e.code, t: `${e.name || I18N.say('Real road')} · ${I18N.say(RW_KIND[e.kind] || 'Real road')} · ${(e.km || e.len / 1000 || 0).toFixed(1)} km`, kind: e.kind });",
        "out.push({ v: 'c:' + e.code, t: `${e.name || I18N.say('Real road')} · ${I18N.say(RW_KIND[e.kind] || 'Real road')} · ${(e.km || e.len / 1000 || 0).toFixed(1)} km`, kind: e.kind, g: I18N.say('Your courses') });")
    rep("for (const o of L) sel.append(mel('option', { value: o.v, text: o.t }));",
        "{ const gs = new Map(); for (const o of L) { let to = sel; if (o.g) { to = gs.get(o.g); if (!to) { to = document.createElement('optgroup'); to.label = o.g; gs.set(o.g, to); sel.append(to); } } to.append(mel('option', { value: o.v, text: o.t })); } } /* (round 67: in groups by kind) */")
    # ---- a race's version: the Nürburgring's courses start elsewhere than on round 66's pages ----
    rep("MP_V = 17,", "MP_V = 18,")
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def main():
    path, which, old, new, packs = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r67_i18n.js')
    if os.path.exists(ip) and os.path.getsize(ip) > 0: i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n, packs)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

if __name__ == '__main__':
    main()
