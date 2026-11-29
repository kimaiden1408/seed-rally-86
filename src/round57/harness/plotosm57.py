# Round 57: plot raw map data (work/r57/osm/<area>.json) in a pack's frame: raceways (pit lanes orange), buildings
# (named ones labelled, with height/levels), barriers, other roads
# python3 -I harness/plotosm57.py <area> <pack> <cx> <cz> <half> <out.png>
import json, sys, re
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geo57 import Frame
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
area, pack, cx, cz, hf, out = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
P = json.load(open(f'work/r56/packs/{pack}.json')); F = Frame(*P['o'])
d = json.load(open(f'work/r57/osm/{area}.json'))
fig, ax = plt.subplots(figsize=(12, 12), dpi=110)
PIT = re.compile(r'pit|boxen|stand|피트|ピット', re.I)
for e in d['elements']:
    if e['type'] != 'way' or 'geometry' not in e: continue
    t = e.get('tags', {}); g = [F.xz(p['lat'], p['lon']) for p in e['geometry'] if p]
    xs = [p[0] for p in g]; zs = [p[1] for p in g]
    if not any(abs(x - cx) < hf * 1.2 and abs(z - cz) < hf * 1.2 for x, z in g): continue
    lab = None
    if 'building' in t or 'building:part' in t:
        ax.fill(xs, zs, color='#d8b080' if 'building' in t else '#b0c8e0', alpha=0.45, ec='k', lw=0.4)
        lab = f"{t.get('building') or 'part'} {t.get('name') or t.get('description') or ''} h{t.get('height', '')} lv{t.get('building:levels', '')} mlv{t.get('building:min_level', '')}"
    elif t.get('highway') == 'raceway':
        pit = PIT.search(t.get('name', '') + t.get('raceway', ''))
        ax.plot(xs, zs, color='orange' if pit else '#2050ff', lw=2.2 if pit else 1.6)
        lab = f"{e['id']} {t.get('name', '')}{' L' + t['layer'] if 'layer' in t else ''}{' BR' if t.get('bridge') else ''}{' w' + t['width'] if 'width' in t else ''}"
    elif 'barrier' in t:
        ax.plot(xs, zs, color='green', lw=1.0); lab = t['barrier'] + (' h' + t['height'] if 'height' in t else '')
    elif 'highway' in t:
        ax.plot(xs, zs, color='#aaa', lw=0.7); lab = None
    elif 'area:highway' in t:
        ax.fill(xs, zs, color='#999', alpha=0.3)
    if lab:
        m = len(g) // 2; ax.text(g[m][0], g[m][1], lab, fontsize=5.5, clip_on=True)
for e in d['elements']:
    if e['type'] == 'node' and 'barrier' in e.get('tags', {}):
        x, z = F.xz(e['lat'], e['lon'])
        if abs(x - cx) < hf and abs(z - cz) < hf: ax.plot([x], [z], 'g^', ms=3); ax.text(x, z, e['tags']['barrier'], fontsize=5, color='green', clip_on=True)
ax.set_xlim(cx - hf, cx + hf); ax.set_ylim(cz + hf, cz - hf); ax.set_aspect('equal'); ax.grid(True, lw=0.3)
ax.set_title(f'{area} map in {pack} frame around ({cx},{cz})')
plt.savefig(out); print('ok', out)
