# Round 65: compact tables from the cooling runs (work/r65/results), for the write-up.
import json, os, sys
R = '/home/claude/sr86/work/r65/results'
def ld(f):
    p = os.path.join(R, f)
    return json.load(open(p)) if os.path.exists(p) else None
for V in ('64', '65'):
    for A in ('25', '35'):
        o = ld('cool_plane%s_%s.json' % (V, A))
        if not o: continue
        print('== plane', V, A)
        for r in o['runs']:
            seg = r.get('seg', [])
            print('  %-10s %s' % (r['tag'], '  '.join('%s:%s(%s,%s)' % (s['v'], s['Tc1'], s['peak'], s['kmh']) for s in seg)), 'eng', r['dmg']['eng'], 'news', r['dmg']['news'][:2], r.get('err') or '')
    o = ld('cool_hold%s_25.json' % V)
    if o:
        print('== hold', V)
        for r in o['runs']:
            s = r['seg'][-1]; print('  %-10s Tc %s peak %s rpm %s gear %s kW %s' % (r['tag'], s['Tc1'], s['peak'], s['rpm'], s['gear'], s['kW']), 'eng', r['dmg']['eng'], r['dmg']['news'][:2])
    o = ld('cool_course%s_gp.json' % V)
    if o:
        print('== course', V)
        for r in o['runs']:
            print('  %-13s km %5s t %5s avg %3s peak %5s >112 %5s done %s eng %s news %s %s' % (r['tag'], r.get('km'), r.get('t'), r.get('avgKmh'), r.get('peak'), r.get('hot112'), r.get('done'), r['dmg'].get('eng'), r['dmg'].get('news'), r.get('err') or ''))
