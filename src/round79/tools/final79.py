# Round 79: the layouts' packs as shipped (work/r79/final/<id>.json, gzipped), from the game builder's packs
# (work/r79/built) and what round 70 and round 72 put into each circuit's own pack since it was built (round 78's,
# work/art78/real): the widths written as the ways' map tags (round 70; by way id - a layout's own pieces the circuit's
# pack lacks get the circuit's FIA width where the circuit was set to it, Monza's 10 m, else are left to the map's tags),
# Monza's old oval (round 72), and the buildings' survey outlines, roof colours and kinds (round 59 and after; by
# building id, their outlines' points carried into the layout's frame where it differs). Monza's own pack is the new
# build along its lap through the first chicane, with the same. Prints each pack's length and what was carried over.
import json, gzip, os, sys, math
sys.path.insert(0, 'notes/r67'); from packinfo_lib import frame
LAYS = {  # id: venue pack (round 78's)
  'monza': 'monza', 'monza_junior': 'monza', 'monza_moto': 'monza',
  'silverstone_international': 'silverstone', 'silverstone_national': 'silverstone', 'silverstone_stowe': 'silverstone',
  'brands_indy': 'brands', 'nring_sprint': 'gp', 'nring_noarena': 'gp', 'nring_muellenbach': 'gp',
  'spielberg_south': 'spielberg', 'spielberg_moto': 'spielberg', 'inje_north': 'inje', 'inje_south': 'inje'}
BUILT = {'monza': 'monza_gp'}
FIA = {'monza': 10.0}  # (round 70: Monza's road was set to the FIA's 10 m all round, its line readings being under it)
NAMES = {'monza': "Monza circuit"}
WTAG = lambda k: k == 'width' or k.startswith('width:') or k in ('est_width', 'source:width') or k.startswith('rw70:')
BKEYS = ('rd', 'u', 'hs', 'l2c', 'pl', 'rcp', 'rem', 'h', 'rh', 'rf', 'lv', 'name', 'k', 'mat', 'rm', 'col', 'rcol')
def load(p):
    raw = open(p, 'rb').read()
    try: return json.loads(raw)
    except Exception: return json.loads(gzip.decompress(raw))
os.makedirs('work/r79/final', exist_ok=True); KM = {}
for lid, ven in LAYS.items():
    B = load('work/r79/built/%s.json' % BUILT.get(lid, lid)); V = load('work/art78/real/%s.json' % ven); log = []
    same = abs(B['o'][0] - V['o'][0]) < 1e-12 and abs(B['o'][1] - V['o'][1]) < 1e-12
    _, llV = frame(*V['o']); xzB, _ = frame(*B['o'])
    conv = (lambda x, z: (x, z)) if same else (lambda x, z: xzB(*llV(x, z)))
    # the widths, by way id
    WV = {w['id']: w for w in V['ways']}; nw = nf = 0
    for w in B['ways']:
        v = WV.get(w['id'])
        if v:
            for k, val in v['t'].items():
                if WTAG(k) and w['t'].get(k) != val: w['t'][k] = val; nw += 1
        elif w['t'].get('highway') == 'raceway' and ven in FIA and not w['t'].get('width'):
            w['t']['width'] = ('%g' % FIA[ven]); w['t']['rw79:width'] = 'circuit, FIA'; nf += 1
    log.append('width tags %d (+%d set to the circuit\'s)' % (nw, nf))
    # Monza's old oval
    if V.get('ovb'): B['ovb'] = V['ovb']; log.append('ovb')
    # the buildings: the survey's outlines (l2) where the frame is the same; each building's later keys by id
    if V.get('l2'): B['l2'] = V['l2'] if same else [dict(e, c=[round(v, 1) for v in conv(*e['c'])]) for e in V['l2']]; log.append('l2 %d' % len(V['l2']))  # (each outline's points are kept from its middle, c: only c is carried)
    BV = {b['id']: b for b in V['bld'] if b.get('id') is not None}; nb = 0
    for b in B['bld']:
        v = BV.get(b.get('id'))
        if not v: continue
        for k in BKEYS:
            if k not in v: continue
            if k == 'rem':
                val = [dict(r, x=[round(conv(x, z)[0], 1) for x, z in zip(r['x'], r['z'])], z=[round(conv(x, z)[1], 1) for x, z in zip(r['x'], r['z'])]) for r in v['rem']]
            else: val = v[k]
            if b.get(k) != val: b[k] = val; nb += 1
    log.append('building keys %d' % nb)
    if lid in NAMES: B['name'] = NAMES[lid]
    txt = json.dumps(B, ensure_ascii=False, separators=(',', ':'))
    open('work/r79/final/%s.json' % lid, 'wb').write(gzip.compress(txt.encode('utf-8'), 9))
    KM[lid] = B['len'] / 1000; print('%-26s %5d m  %s  frame %s  %s' % (lid, B['len'], ven, 'same' if same else 'moved', ', '.join(log)))
json.dump(KM, open('work/r79/final/km.json.txt', 'w'))
