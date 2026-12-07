import json, sys, re
def rows(p):
    out = []
    for line in open(p).read().split('\n'):
        m = re.match(r'^[0-9.]+s (\{"name".*)$', line)
        if m: out.append(json.loads(m.group(1)))
    return out
for label, files in [('before', sys.argv[1].split(',')), ('after', sys.argv[2].split(','))]:
    R = [r for f in files for r in rows(f)]
    sides = [(r['name'], s, r[s]) for r in R for s in ('host', 'joiner')]
    up6 = [x for x in sides if x[2]['vy'] > 6]; fl = [x for x in sides if x[2]['sp'] > 40]; bad = [x for x in sides if x[2]['bad']]
    print(f"{label}: {len(files)} runs, {len(R)} meetings, {len(sides)} cars; rose faster than 6 m/s: {len(up6)} (fastest {max(x[2]['vy'] for x in sides):.2f}); highest {max(x[2]['up'] for x in sides):.2f} m; flung past 40 m/s: {len(fl)} (fastest {max(x[2]['sp'] for x in sides):.1f}); not finite: {len(bad)}")
    by = {}
    for n, s, x in sides: by.setdefault(n, []).append(x)
    for n, xs in by.items(): print(f"   {n:<30} fastest rise {max(x['vy'] for x in xs):5.2f} m/s, highest {max(x['up'] for x in xs):5.2f} m, top speed {max(x['sp'] for x in xs):5.1f} m/s, not finite {sum(1 for x in xs if x['bad'])}")
