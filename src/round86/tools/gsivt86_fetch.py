# Round 86: GSI's vector map tiles (experimental_bvmap, z16: buildings with their kind, roads, railways, water) along the
# whole Shuto network - every tile within 350 m of one of its ways - cached in work/r86/gsi. usage: python3 tools/gsivt86_fetch.py
import json, math, os, urllib.request, concurrent.futures as cf
N = json.load(open('work/r86/net/shuto.json')); DIR = 'work/r86/gsi'; os.makedirs(DIR, exist_ok=True)
def txy(la, lo, z): n = 2 ** z; return int((lo + 180) / 360 * n), int((1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n)
need = set()
for w in N['ways']:
    G = w['g']
    for (a, b), (c, d) in zip(G, G[1:]):
        L = math.hypot((c - a) * 110540, (d - b) * 111320 * math.cos(math.radians(a))); m = max(1, int(L // 60))
        for q in range(m + 1):
            la, lo = a + (c - a) * q / m, b + (d - b) * q / m
            for dla in (-350, 0, 350):
                for dlo in (-350, 0, 350): need.add(txy(la + dla / 110540, lo + dlo / (111320 * math.cos(math.radians(la))), 16))
need = sorted(need); print('tiles', len(need), flush=True)
def get(t):
    fn = os.path.join(DIR, '%d_%d.pbf' % t)
    if os.path.exists(fn): return 0
    for att in range(4):
        try:
            b = urllib.request.urlopen(urllib.request.Request('https://cyberjapandata.gsi.go.jp/xyz/experimental_bvmap/16/%d/%d.pbf' % t, headers={'user-agent': 'SeedRally86-test/86'}), timeout=60).read(); open(fn, 'wb').write(b); return len(b)
        except urllib.error.HTTPError as e:
            if e.code == 404: open(fn, 'wb').write(b''); return 0
        except Exception: pass
    return -1
tot = bad = 0
with cf.ThreadPoolExecutor(8) as ex:
    for i, r in enumerate(ex.map(get, need)):
        if r < 0: bad += 1
        else: tot += r
        if i % 200 == 0: print(i, round(tot / 1e6, 1), 'MB', 'bad', bad, flush=True)
print('done', len(need), round(tot / 1e6, 1), 'MB', 'bad', bad)
