# Round 57: a cleaner top view: route with arrows, raceways blue, layered roads red, buildings with heights, barriers green
# python3 harness/plot57b.py <pack> <cx> <cz> <half> <out.png> [packdir]
import json, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
name, cx, cz, hf, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
pdir = sys.argv[6] if len(sys.argv) > 6 else 'work/r56/packs'
d = json.load(open(f'{pdir}/{name}.json'))
fig, ax = plt.subplots(figsize=(11, 11), dpi=110)
inb = lambda xs, zs: any(abs(x - cx) < hf * 1.3 and abs(z - cz) < hf * 1.3 for x, z in zip(xs, zs))
for b in d.get('bld', []):
    if inb(b['x'], b['z']): ax.fill(b['x'], b['z'], color='#c8a070', alpha=0.5, lw=0.5, ec='k'); ax.text(b['cx'], b['cz'], f"h{b.get('h')}", fontsize=6, clip_on=True)
for L in d.get('net', []):
    if not inb(L['x'], L['z']) or L['hw'] in ('footway', 'steps', 'path'): continue
    lay = (L.get('ly') or 0) >= 1 or L.get('br')
    col = 'red' if lay else ('#3060ff' if L['hw'] == 'raceway' else '#999')
    ax.plot(L['x'], L['z'], color=col, lw=2 if L['hw'] == 'raceway' else 0.8)
    m = len(L['x']) // 2; ax.text(L['x'][m], L['z'][m], f"{L['id']}{' own' if L.get('own') else ''}{' ly' + str(L.get('ly')) if L.get('ly') else ''}{' br' if L.get('br') else ''}", fontsize=6, color=col, clip_on=True)
for B in d.get('bar', []):
    if inb(B['x'], B['z']): ax.plot(B['x'], B['z'], color='green', lw=1); ax.text(B['x'][0], B['z'][0], str(B.get('k')), fontsize=5, color='green', clip_on=True)
R = d['r']; ax.plot(R['x'], R['z'], color='k', lw=1, ls='--')
for k in range(0, len(R['x']) - 1, 4):
    if abs(R['x'][k] - cx) < hf and abs(R['z'][k] - cz) < hf: ax.annotate('', xy=(R['x'][k + 1], R['z'][k + 1]), xytext=(R['x'][k], R['z'][k]), arrowprops=dict(arrowstyle='->', color='k', lw=0.7))
ax.plot([R['x'][R['a']]], [R['z'][R['a']]], 'ko', ms=7)
ax.set_xlim(cx - hf, cx + hf); ax.set_ylim(cz + hf, cz - hf); ax.set_aspect('equal'); ax.grid(True, lw=0.3)
ax.set_title(f'{name} around ({cx},{cz}); x east, z south (down)')
plt.savefig(out); print('ok', out)
