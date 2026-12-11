# Round 86: GSI elevation tiles along the whole Shuto network: dem5a at z15 within 900 m of any of its ways, dem10b at
# z14 over the same (where 5 m data is missing - the sea, some rivers), and dem10b at z12 over the whole region (the far
# land). Cached in work/r84/dem as round 84's (same names). usage: python3 tools/dem86_fetch.py
import json, math, os, urllib.request, concurrent.futures as cf
N = json.load(open('work/r86/net/shuto.json')); DIR = 'work/r84/dem'; os.makedirs(DIR, exist_ok=True)
def txy(la, lo, z): n = 2 ** z; return int((lo + 180) / 360 * n), int((1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n)
need = set()
for w in N['ways']:
    for la, lo in w['g']:
        for dla in (-900, 0, 900):
            for dlo in (-900, 0, 900):
                a, b = la + dla / 110540, lo + dlo / (111320 * math.cos(math.radians(la)))
                x, y = txy(a, b, 15); need.add(('dem5a', 15, x, y)); x, y = txy(a, b, 14); need.add(('dem', 14, x, y))
x0, y0 = txy(35.95, 139.45, 12); x1, y1 = txy(35.30, 140.05, 12)
for x in range(x0, x1 + 1):
    for y in range(y0, y1 + 1): need.add(('dem', 12, x, y))
need = sorted(need); print('tiles', len(need), flush=True)
def get(k):
    fn = os.path.join(DIR, '%s_%d_%d_%d.png' % k)
    if os.path.exists(fn): return 0
    for att in range(4):
        try:
            b = urllib.request.urlopen(urllib.request.Request('https://cyberjapandata.gsi.go.jp/xyz/%s_png/%d/%d/%d.png' % k, headers={'user-agent': 'SeedRally86-test/86'}), timeout=60).read(); open(fn, 'wb').write(b); return len(b)
        except urllib.error.HTTPError as e:
            if e.code == 404: open(fn, 'wb').write(b''); return 0
        except Exception: pass
    return -1
tot = 0; bad = 0
with cf.ThreadPoolExecutor(8) as ex:
    for i, r in enumerate(ex.map(get, need)):
        if r < 0: bad += 1
        else: tot += r
        if i % 200 == 0: print(i, round(tot / 1e6, 1), 'MB', 'bad', bad, flush=True)
print('done', len(need), round(tot / 1e6, 1), 'MB', 'bad', bad)
