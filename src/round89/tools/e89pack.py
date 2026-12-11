# Round 89: a place's pack for the artifact - every answer the map's servers gave while harness/e89pack.js took the Earth
# over the place, from the harness's cache: real/e89/<id>.json (and <id>_1.json, ... past 24 MB), each {"parts": n,
# "e": {key: base64 of the answer's bytes, or "" for a tile that is not there}}, in parts of 27 MB; the key the page asks by (see
# EARTH.packBytes): the URL, and for a range "|start-length". The land's heights at zoom 13 and coarser (the land a few
# hundred metres off and further, drawn on grids no finer than half their pixels) packed at half their size, 256 pixels,
# their heights as they were (each the mean of four), for the room in the artifact - the worker doubles them back (demTile)
import sys, json, hashlib, base64, os, io, re
import numpy as np
from PIL import Image
def halve_dem(b):
    a = np.array(Image.open(io.BytesIO(b)).convert('RGB')).astype(np.int64)
    if a.shape[0] != 512 or a.shape[1] != 512: return b
    h = (a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256.0 - 32768).reshape(256, 2, 256, 2).mean(axis=(1, 3))
    v = np.clip(np.round((h + 32768) * 256), 0, 2 ** 24 - 1).astype(np.int64)
    out = io.BytesIO(); Image.fromarray(np.stack([(v >> 16) & 255, (v >> 8) & 255, v & 255], -1).astype(np.uint8), 'RGB').save(out, 'WEBP', lossless=True, quality=100, method=4)
    return out.getvalue() if len(out.getvalue()) < len(b) else b
CACHE = 'work/r46/netcache'
def main(served, out_dir):
    S = json.load(open(served)); pid = S['id']; seen = {}; miss = 0; nbytes = 0
    for q in S['served']:
        url, rng, method = q['url'], q.get('range'), q.get('method', 'GET')
        h = hashlib.sha256((method + ' ' + url + '\n' + '' + ('\nrange ' + rng if rng else '')).encode()).hexdigest()[:32]
        fb, fm = os.path.join(CACHE, h + '.bin'), os.path.join(CACHE, h + '.json')
        if rng:
            a, b = rng.split('=')[1].split('-'); key = url + '|' + str(int(a)) + '-' + str(int(b) - int(a) + 1)
        else: key = url
        if key in seen: continue
        if not os.path.exists(fm): miss += 1; continue
        m = json.load(open(fm))
        if m['status'] == 404: seen[key] = ''; continue
        if m['status'] not in (200, 206): continue
        b = open(fb, 'rb').read(); mz = re.search(r'mapterhorn[^/]*/(?:.*/)?(\d+)/\d+/\d+\.webp$', url)
        if mz and int(mz.group(1)) <= 13: b = halve_dem(b)
        seen[key] = base64.b64encode(b).decode(); nbytes += len(b)
    # (in parts of about 24 MB of text)
    parts, cur, size = [], {}, 0
    for k, v in seen.items():
        if size + len(v) > 27e6 and cur: parts.append(cur); cur, size = {}, 0
        cur[k] = v; size += len(v) + len(k)
    if cur: parts.append(cur)
    os.makedirs(out_dir, exist_ok=True)
    for i, P in enumerate(parts):
        fn = os.path.join(out_dir, pid + ('_' + str(i) if i else '') + '.json')
        J = {'e': P}
        if i == 0: J['parts'] = len(parts); J['place'] = {'lat': S['lat'], 'lon': S['lon'], 'R': S['R']}
        open(fn, 'w').write(json.dumps(J, separators=(',', ':')))
    print(pid, len(seen), 'answers,', round(nbytes / 1e6, 1), 'MB of bytes,', len(parts), 'files,', miss, 'not cached')
main(sys.argv[1], sys.argv[2])
