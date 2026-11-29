# Round 57: a top view of a pack's area: the route, the map's roads (layered ones red), buildings, barriers
# python3 harness/plot57.py <pack> <cx> <cz> <half> <out.png>
import json, sys, math
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
name, cx, cz, hf, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
d = json.load(open(f'work/r56/packs/{name}.json'))
fig, ax = plt.subplots(figsize=(12, 12), dpi=110)
inb = lambda xs, zs: any(abs(x - cx) < hf * 1.2 and abs(z - cz) < hf * 1.2 for x, z in zip(xs, zs))
for b in d.get('bld', []):
    if inb(b['x'], b['z']): ax.fill(b['x'], b['z'], color='#c8a070', alpha=0.6, lw=0.5, ec='k'); ax.text(b['cx'], b['cz'], f"{b.get('h')}", fontsize=6)
for L in d.get('net', []):
    if not inb(L['x'], L['z']): continue
    lay = (L.get('ly') or 0) >= 1 or L.get('br')
    col = 'red' if lay else ('#3060ff' if L['hw'] == 'raceway' else '#888')
    lw = max(0.5, (L.get('w') or 3) * 72 / (2 * hf) * 12 * 110 / 72 / 12) if L['hw'] in ('raceway',) else 1.0
    ax.plot(L['x'], L['z'], color=col, lw=1.6 if L['hw'] == 'raceway' else 0.8, alpha=0.9)
    m = len(L['x']) // 2; ax.text(L['x'][m], L['z'][m], f"{L['id']}{' own' if L.get('own') else ''}{' ly'+str(L.get('ly')) if L.get('ly') else ''}{' br' if L.get('br') else ''} {L['hw']}", fontsize=5, color=col)
for B in d.get('bar', []):
    if 'x' in B and isinstance(B['x'], list) and inb(B['x'], B['z']): ax.plot(B['x'], B['z'], color='green', lw=1.2); ax.text(B['x'][0], B['z'][0], str(B.get('k')), fontsize=5, color='green')
for P in d.get('pt', []):
    if abs(P['x'] - cx) < hf and abs(P['z'] - cz) < hf and P['k'] != 'tree': ax.plot([P['x']], [P['z']], 'k.', ms=3); ax.text(P['x'], P['z'], P['k'], fontsize=5)
R = d['r']; ax.plot(R['x'], R['z'], color='k', lw=0.8, ls='--')
ax.set_xlim(cx - hf, cx + hf); ax.set_ylim(cz + hf, cz - hf); ax.set_aspect('equal'); ax.grid(True, lw=0.3)
ax.set_title(f'{name} around ({cx},{cz}); z south is down')
plt.savefig(out); print('ok', out)
