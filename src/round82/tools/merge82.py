# Round 82: each bundled course's map plants and signs (data82/osm82/NAME.json: the fields rw82Extras gives - vg, tr,
# trw, sg, nt, r82 - fetched by harness/enrich82.js through the game's own code) put into its pack, in each build's course
# folder given (gzipped JSON stays gzipped). usage: python3 merge82.py DIR [DIR...]
import sys, os, json, gzip, glob
KEYS = ('vg', 'tr', 'trw', 'sg', 'nt', 'r82')
def load(p):
    raw = open(p, 'rb').read(); gz = raw[:2] == b'\x1f\x8b'
    return json.loads(gzip.decompress(raw) if gz else raw), gz
for d in sys.argv[1:]:
    n = 0
    for p in sorted(glob.glob(os.path.join(d, '*.json'))):
        name = os.path.basename(p)[:-5]; src = '/home/claude/sr86/data82/osm82/%s.json' % name
        if not os.path.exists(src): continue
        K, gz = load(p); X = json.load(open(src))
        for k in KEYS:
            if k in X: K[k] = X[k]
        K.pop('veg', None); txt = json.dumps(K, separators=(',', ':'))
        open(p, 'wb').write(gzip.compress(txt.encode(), 9) if gz else txt.encode()); n += 1
    print(d, 'map plants and signs put into', n, 'packs')
