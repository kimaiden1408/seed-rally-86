# Round 89: a look at Overture's PMTiles (the themes' layers and attributes) round a point: fetch the z14 (z13 for base)
# tile under it by HTTP ranges and print what it holds. usage: python3 tools/ov89_peek.py LAT LON [theme ...]
import sys, math, gzip, json, urllib.request
from pmtiles.reader import Reader, MmapSource
from pmtiles.tile import zxy_to_tileid, deserialize_header, deserialize_directory, find_tile, Compression
import mapbox_vector_tile
REL = '2026-11-18.0'
def rng(url, off, n):
    q = urllib.request.Request(url, headers={'Range': 'bytes=%d-%d' % (off, off + n - 1), 'user-agent': 'SeedRally86-dev/89'})
    return urllib.request.urlopen(q, timeout=60).read()
def tile(theme, z, x, y):
    url = 'https://tiles.overturemaps.org/%s/%s.pmtiles' % (REL, theme)
    h = deserialize_header(rng(url, 0, 127)); tid = zxy_to_tileid(z, x, y)
    d = deserialize_directory(rng(url, h['root_offset'], h['root_length']))
    for depth in range(4):
        e = find_tile(d, tid)
        if not e: return None, h
        if e.run_length > 0: b = rng(url, h['tile_data_offset'] + e.offset, e.length); return (gzip.decompress(b) if h['tile_compression'] == Compression.GZIP else b), h
        d = deserialize_directory(rng(url, h['leaf_directory_offset'] + e.offset, e.length))
    return None, h
def zxy(lat, lon, z):
    n = 2 ** z; x = int((lon + 180) / 360 * n); y = int((1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n); return x, y
lat, lon = float(sys.argv[1]), float(sys.argv[2]); themes = sys.argv[3:] or ['transportation', 'buildings', 'base']
for th in themes:
    z = 13 if th == 'base' else 14; x, y = zxy(lat, lon, z); b, h = tile(th, z, x, y)
    print('==', th, z, x, y, 'maxzoom', h['max_zoom'], 'bytes', len(b) if b else None)
    if not b: continue
    t = mapbox_vector_tile.decode(b)
    for ln, L in t.items():
        F = L['features']; keys = {}
        for f in F:
            for k, v in f['properties'].items(): keys.setdefault(k, set()); (len(keys[k]) < 8) and keys[k].add(str(v)[:60])
        print('  layer', ln, 'features', len(F), 'extent', L.get('extent'))
        for k, vs in sorted(keys.items()): print('     ', k, '|', ' ; '.join(sorted(vs))[:300])
