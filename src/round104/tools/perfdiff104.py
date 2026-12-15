# Round 104: two sets of the performance analyser's runs compared - a build before a change (A) and after it (B), each a
# directory of harness/perf104.js reports (NAME_LEVEL.json). For each run both have: frames a second, the page's own work,
# the graphics card's time, draw calls, triangles; then the parts and the kinds drawn that changed most.
# usage: python3 tools/perfdiff104.py DIR_A DIR_B [min ms change, 0.2]
import sys, json, os, glob

A, B = sys.argv[1], sys.argv[2]; MIN = float(sys.argv[3]) if len(sys.argv) > 3 else 0.2
def load(d):
    out = {}
    for p in glob.glob(os.path.join(d, '*.json')):
        if os.path.basename(p) == 'all.json': continue
        out[os.path.basename(p)[:-5]] = json.load(open(p))
    return out
a, b = load(A), load(B)
def g(r, *k):
    for x in k: r = (r or {}).get(x)
    return r
def pct(x, y): return '' if not x or y is None else f' ({(y - x) / x * 100:+.0f}%)'
for n in sorted(set(a) & set(b)):
    ra, rb = a[n], b[n]
    print(f'## {n}')
    for lab, k in [('frames a second', ('fps',)), ('own work p50 ms', ('cpu', 'p50')), ('own work p90 ms', ('cpu', 'p90')), ('graphics card p50 ms', ('gpu', 'p50')), ('draw calls', ('draw', 'calls')), ('triangles', ('draw', 'tris')), ('heap MB', ('memory', 'heapMB'))]:
        x, y = g(ra, *k), g(rb, *k)
        if x is None and y is None: continue
        print(f'- {lab}: {x} -> {y}{pct(x, y)}')
    pa = {p['part']: p['self'] for p in ra.get('parts', [])}; pb = {p['part']: p['self'] for p in rb.get('parts', [])}
    ch = sorted(((k, pa.get(k, 0), pb.get(k, 0)) for k in set(pa) | set(pb)), key=lambda t: -abs(t[2] - t[1]))
    ch = [t for t in ch if abs(t[2] - t[1]) >= MIN][:10]
    if ch: print('- parts (own ms a frame): ' + ', '.join(f'{k} {x:.2f} -> {y:.2f}' for k, x, y in ch))
    sa = {s['k']: s for s in (ra.get('scene') or [[]])[-1]}; sb = {s['k']: s for s in (rb.get('scene') or [[]])[-1]}
    kd = sorted(((k, (sa.get(k) or {}).get('tri', 0), (sb.get(k) or {}).get('tri', 0)) for k in set(sa) | set(sb)), key=lambda t: -abs(t[2] - t[1]))[:8]
    kd = [t for t in kd if t[1] != t[2]]
    if kd: print('- in view (triangles): ' + ', '.join(f'{k} {x:,} -> {y:,}' for k, x, y in kd))
    ab_a = {w['k']: w['saves'].get('gpu') for w in (g(ra, 'ablation', 'rows') or [])}; ab_b = {w['k']: w['saves'].get('gpu') for w in (g(rb, 'ablation', 'rows') or [])}
    common = [k for k in ab_a if k in ab_b and ab_a[k] is not None and ab_b[k] is not None]
    if common: print('- cost by kind (graphics card ms): ' + ', '.join(f'{k} {ab_a[k]:.1f} -> {ab_b[k]:.1f}' for k in common))
    print()
for n in sorted(set(a) ^ set(b)): print(f'(only in {"A" if n in a else "B"}: {n})')
