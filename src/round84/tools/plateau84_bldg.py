# Round 84: every building's measured height along a course, from PLATEAU's building models (each city's CityGML
# archive, its udx/bldg files for the tiles round the course's laid line, read by HTTP range and parsed as they unpack):
# each building's centre (from its first ring, its footprint or lowest face) and measuredHeight, kept within the corridor.
# Kept in work/r84/bldg/<name>.json as [[lat, lon, h], ...].  usage: python3 tools/plateau84_bldg.py name [corridor_m]
import sys, os, json, math, re, zlib, struct, time
sys.path.insert(0, os.path.dirname(__file__)); import zipr84
name = sys.argv[1]; cor = float(sys.argv[2]) if len(sys.argv) > 2 else 400.0
lay = json.load(open('work/r84/lay/%s.json' % name)); line = lay['line']; lat0, lon0 = line[0]
KX = 111320 * math.cos(math.radians(lat0)); KZ = 110540
def mesh(la, lo):
    p = int(la * 1.5); u = int(lo - 100); la1 = la - p / 1.5; lo1 = lo - 100 - u
    q = int(la1 / (5 / 60)); v = int(lo1 / (7.5 / 60)); la2 = la1 - q * 5 / 60; lo2 = lo1 - v * 7.5 / 60
    r = int(la2 / (30 / 3600)); w = int(lo2 / (45 / 3600)); return '%02d%02d%d%d%d%d' % (p, u, q, v, r, w)
need = set()
for la, lo in line:
    for dla in (-cor, 0, cor):
        for dlo in (-cor, 0, cor): need.add(mesh(la + dla / KZ, lo + dlo / KX))
G = {}
for la, lo in line: G.setdefault((int((lo - lon0) * KX // 200), int((la - lat0) * KZ // 200)), []).append((la, lo))
def near(la, lo):
    cx, cz = int((lo - lon0) * KX // 200), int((la - lat0) * KZ // 200); r = int(cor // 200) + 1
    for i in range(cx - r, cx + r + 1):
        for j in range(cz - r, cz + r + 1):
            for a, b in G.get((i, j), []):
                if math.hypot((lo - b) * KX, (la - a) * KZ) < cor: return True
    return False
idx = json.load(open('work/r84/plateau/index.json')); out = []; nf = 0; t0 = time.time()
reB = re.compile(r'<bldg:Building gml:id=.*?</bldg:Building>', re.S); reH = re.compile(r'<bldg:measuredHeight[^>]*>([-0-9.]+)<'); reP = re.compile(r'<gml:posList[^>]*>([^<]+)<')
for code, ent in idx.items():
    if not ent.get('url'): continue
    D = zipr84.directory(ent['url'])
    for e in D:
        m = re.match(r'udx/bldg/(\d{8})_bldg_\d+_op\.gml$', e[0])
        if not m or m.group(1) not in need: continue
        nme, meth, csz, usz, off = e; h = zipr84.rng(ent['url'], off, off + 29); fl, el = struct.unpack('<HH', h[26:30]); a = off + 30 + fl + el
        dec = zlib.decompressobj(-15) if meth == 8 else None; buf = ''; pos = a; step = 8 << 20; nb = 0
        while pos < a + csz:
            raw = zipr84.rng(ent['url'], pos, min(a + csz - 1, pos + step - 1)); pos += len(raw)
            buf += (dec.decompress(raw) if dec else raw).decode('utf-8', 'replace')
            last = 0
            for bm in reB.finditer(buf):
                blk = bm.group(0); last = bm.end(); hm = reH.search(blk); pm = reP.search(blk)
                if not hm or not pm: continue
                H = float(hm.group(1))
                if H <= 0 or H > 700: continue
                v = list(map(float, pm.group(1).split())); la = sum(v[0::3]) / len(v[0::3]); lo = sum(v[1::3]) / len(v[1::3])
                if near(la, lo): out.append([round(la, 7), round(lo, 7), round(H, 1)]); nb += 1
            buf = buf[last:] if last else buf[-2000000:] if len(buf) > 4000000 else buf
        nf += 1; print('  %s %s: %d buildings (%.0f s)' % (code, m.group(1), nb, time.time() - t0), file=sys.stderr)
os.makedirs('work/r84/bldg', exist_ok=True); json.dump(out, open('work/r84/bldg/%s.json' % name, 'w'))
print(name, 'files', nf, 'buildings', len(out))
