# Round 104: the performance analyser's runs (harness/perf104.js's report of each, NAME_LEVEL.json) summed up as a markdown
# table and, for each run, where the time goes and what each kind drawn costs. usage: python3 tools/perfsum104.py DIR/*.json > out.md
import sys, json, os, re

CAT = {'game': 'game loop', 'sim': 'simulation', 'car': 'your car', 'world': 'world', 'cull': 'culling', 'draw': 'drawing', 'fx': 'effects', 'sound': 'sound', 'ui': 'interface', 'bench': 'benchmark driver'}
runs = []
for p in sys.argv[1:]:
    b = os.path.basename(p)
    if b == 'all.json' or not b.endswith('.json'): continue
    r = json.load(open(p)); m = re.match(r'(.*)_(vlow|low|medium|high)\.json$', b); r['sc'] = m.group(1) if m else b; r['lv'] = m.group(2) if m else '?'; runs.append(r)

def f(v, d=1):
    return '-' if v is None else (f'{v:.{d}f}' if isinstance(v, (int, float)) else str(v))

print('| mode | setting | pixels | fps | own work ms (p50 / p90) | graphics card ms (p50) | draw calls | triangles | heap MB |')
print('|---|---|---|---|---|---|---|---|---|')
for r in runs:
    e = r.get('env') or {}; g = r.get('gpu') or {}
    print(f"| {r['sc']} | {r['lv']}{' (30 fps)' if e.get('fps30') else ''} | {'x'.join(map(str, e.get('px', [])))} | {f(r.get('fps'))} | {f(r['cpu']['p50'])} / {f(r['cpu']['p90'])} | {f(g.get('p50'))} | {r['draw']['calls']} | {r['draw']['tris']:,} | {f((r.get('memory') or {}).get('heapMB'), 0)} |")
print()
for r in runs:
    print(f"### {r['sc']}, {r['lv']}")
    cats = sorted(r['cats'].items(), key=lambda kv: -kv[1])
    print('Own work by kind (ms a frame): ' + ', '.join(f"{CAT.get(k, k)} {v:.2f}" for k, v in cats) + '.')
    parts = [p for p in r['parts'] if p['part'] != 'frame'][:8]
    print('Largest parts: ' + ', '.join(f"{p['part']} {p['self']:.2f}" for p in parts) + '.')
    A = r.get('ablation')
    if A:
        rows = sorted(A['rows'], key=lambda w: -(w['saves']['gpu'] if w['saves']['gpu'] is not None else (w['saves']['iv'] or 0)))
        print(f"Cost of each kind (graphics card ms saved when left out; with everything {f(A['base']['gpu'])} ms; spread {A.get('spread')}%): " + ', '.join(f"{w['k']} {f(w['saves']['gpu'])}" for w in rows[:8]) + '.')
    d = r.get('drove') or {}
    print(f"Driven {d.get('km')} km; loaded in {r.get('loadS')} s; long tasks {(r.get('longTasks') or {}).get('n')}.")
    print()
