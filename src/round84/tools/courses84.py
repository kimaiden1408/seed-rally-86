# Round 84: each highway course as laid, way by way (the map's ways it runs along: ref, name, length, bridge or tunnel,
# limit), into notes/r84-courses.md - the check that each runs on its own carriageway of the road it is named for.
import json, math, collections
C = [('c1_out', 'c1', 'Shuto C1 Inner Circular Route, outer loop'), ('c1_in', 'c1', 'Shuto C1 Inner Circular Route, inner loop'), ('shuto_bay', 'tokyo', 'Shuto bay loop'),
     ('wangan', 'tokyo', 'Shuto Wangan Route, Ariake to Daikoku'), ('aqualine', 'aqua', 'Tokyo Bay Aqua-Line'), ('hanshin_loop', 'osaka', 'Hanshin Expressway Loop Route'),
     ('a8_irschenberg', 'a8east', 'A8 over the Irschenberg'), ('a8_albaufstieg', 'a8alb', 'A8 Albaufstieg'), ('a8_albabstieg', 'a8alb', 'A8 Albabstieg'),
     ('a9_unlimited', 'a9', 'A9 Ingolstadt to Greding'), ('a24_unlimited', 'a24', 'A24 Fehrbellin to Wittstock'), ('a75_millau', 'millau', 'A75 over the Millau Viaduct'),
     ('a13_brenner', 'brenner', 'A13 Brenner motorway'), ('szr', 'szr', 'Sheikh Zayed Road')]
def d(a, b):
    la = math.radians((a['lat'] + b['lat']) / 2); return math.hypot((a['lat'] - b['lat']) * 111320, (a['lon'] - b['lon']) * 111320 * math.cos(la))
out = ['# Round 84: the highway courses as laid, way by way', '', 'Each course is laid on the map\'s own carriageways (tools/hw84_lay.py: one-way ways kept to their direction, via',
       'points snapped to main carriageways). Below: the refs and names it runs on, its bridges and tunnels, and its limits.',
       'Lengths are the whole ways the course runs along: a way it joins or leaves part way counts whole, so they add up to a',
       'little more than the course. A limit of ? is a way the map gives no limit.', '']
for name, wf, title in C:
    L = json.load(open('work/r84/lay/%s.json' % name)); E = {e['id']: e for e in json.load(open('work/r84/ways/%s.json' % wf))['elements'] if e.get('type') == 'way'}
    refs, br, tu, ms, hw = collections.Counter(), 0, 0, collections.Counter(), collections.Counter(); named = []
    for wid in L['ways']:
        e = E.get(wid); 
        if not e: continue
        t = e.get('tags', {}); g = e['geometry']; l = sum(d(p, q) for p, q in zip(g, g[1:]))
        refs[(t.get('ref', ''), t.get('name:en') or t.get('name', ''))] += l; hw[t.get('highway')] += l; ms[t.get('maxspeed', '?')] += l
        if t.get('bridge'): br += l
        if t.get('tunnel'): tu += l
        nm = t.get('bridge:name') or t.get('tunnel:name') or (t.get('name') if t.get('tunnel') or t.get('bridge') else None)
        if nm and (t.get('bridge:name') or t.get('tunnel:name')) and nm not in named: named.append(nm)
    out.append('## %s (%s, %.2f km, %s)' % (title, name, L['km'], 'loop' if L['loop'] else 'start to finish'))
    out.append(''); out.append('- Ways: %d; %s.' % (len(L['ways']), ', '.join('%s %.1f km' % (k, v / 1000) for k, v in hw.most_common())))
    out.append('- On bridges %.1f km, in tunnels %.1f km.' % (br / 1000, tu / 1000))
    out.append('- Refs and names: ' + '; '.join('%s %s %.1f km' % (r or '-', n[:40], v / 1000) for (r, n), v in refs.most_common(6)) + '.')
    out.append('- Limits: ' + ', '.join('%s %.1f km' % (k, v / 1000) for k, v in ms.most_common(6)) + '.')
    if named: out.append('- Named structures: ' + ', '.join(named[:14]) + '.')
    out.append('')
open('notes/r84-courses.md', 'w').write('\n'.join(out)); print('\n'.join(out[:40]))
