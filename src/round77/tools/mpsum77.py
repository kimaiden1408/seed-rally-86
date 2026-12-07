import json, sys, re
for p in sys.argv[1:]:
    t = open(p).read()
    rows = []
    for line in t.split('\n'):
        m = re.match(r'^[0-9.]+s (\{"name".*)$', line)
        if m:
            r = json.loads(m.group(1)); rows.append(r)
    ev = sum(1 for l in t.split('\n') if ' events ' in l)
    print(f"{p}: {len(rows)} scenarios, {ev} event lines")
    for r in rows:
        h, j = r['host'], r['joiner']
        print(f"  {r['name']:<32} host: {h['vy']:5.2f} m/s up, {h['up']:5.2f} m, top {h['sp']:5.1f} | joiner: {j['vy']:5.2f}, {j['up']:5.2f}, {j['sp']:5.1f}{'  BAD '+str(h['bad'] or j['bad']) if (h['bad'] or j['bad']) else ''}")
