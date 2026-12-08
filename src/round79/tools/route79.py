# Round 79: which of the map's raceway ways a built pack's route runs along, in order (each route point put on the
# nearest raceway way within 6 m, '?' where none), against the lap lay79 found. usage: python3 tools/route79.py name
import sys, json, gzip, math
sys.path.insert(0, 'notes/r67'); from packinfo_lib import frame
n = sys.argv[1]; lay = json.load(open('work/r79/lay/%s.json' % n)); raw = open('work/r79/built/%s.json' % n, 'rb').read()
try: K = json.loads(raw)
except Exception: K = json.loads(gzip.decompress(raw))
xz, ll = frame(K['o'][0], K['o'][1]); W = json.load(open('work/r79/ways/%s.json' % lay['venue']))['elements']
segs = []
for e in W:
    g = [xz(p['lat'], p['lon']) for p in e.get('geometry', [])]
    for a, b in zip(g, g[1:]): segs.append((a, b, e['id']))
def near(x, z):
    best = (1e9, None)
    for a, b, wid in segs:
        ex, ez = b[0] - a[0], b[1] - a[1]; L2 = ex * ex + ez * ez or 1e-12; t = max(0, min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / L2)); d = math.hypot(x - a[0] - ex * t, z - a[1] - ez * t)
        if d < best[0]: best = (d, wid)
    return best
R = K['r']; seq = []; worst = 0
for k in range(len(R['x'])):
    d, wid = near(R['x'][k], R['z'][k]); worst = max(worst, d); w = wid if d < 6 else '?'
    if not seq or seq[-1][0] != w: seq.append([w, 1, round(d, 1)])
    else: seq[-1][1] += 1; seq[-1][2] = max(seq[-1][2], round(d, 1))
want = [w for w, l in lay['ways']]
got = [w for w, c, d in seq if c >= 2 or w == '?']
print(n, 'route pts', len(R['x']), 'len', K['len'], 'worst offset %.1f m' % worst)
print('  route :', ' '.join('%s(%d,%.1f)' % (w, c, d) for w, c, d in seq))
print('  lay   :', ' '.join(str(w) for w in want))
print('  off-lap ways:', sorted(set(w for w in got if w not in want and w != '?')), ' unmatched pts:', sum(c for w, c, d in seq if w == '?'))
