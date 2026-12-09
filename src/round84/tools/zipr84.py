# Round 84: read a remote zip's directory and pull single members by HTTP range (no whole download).
# usage: python3 tools/zipr84.py list URL [filter]   |   python3 tools/zipr84.py get URL member OUTFILE
import sys, struct, zlib, urllib.request
def rng(url, a, b):
    req = urllib.request.Request(url, headers={'Range': 'bytes=%d-%d' % (a, b), 'user-agent': 'SeedRally86-test/84'})
    return urllib.request.urlopen(req, timeout=300).read()
def size(url):
    req = urllib.request.Request(url, method='HEAD', headers={'user-agent': 'SeedRally86-test/84'}); return int(urllib.request.urlopen(req, timeout=60).headers['content-length'])
def directory(url):
    n = size(url); tail = rng(url, max(0, n - 70000), n - 1); base = max(0, n - 70000)
    i = tail.rfind(b'PK\x05\x06'); cd_size, cd_off, total = struct.unpack('<IIH', tail[i + 12:i + 22])[0], struct.unpack('<I', tail[i + 16:i + 20])[0], struct.unpack('<H', tail[i + 10:i + 12])[0]
    j = tail.rfind(b'PK\x06\x06')
    if j >= 0:  # zip64 end record
        total, cd_size, cd_off = struct.unpack('<QQQ', tail[j + 32:j + 56])
    cd = rng(url, cd_off, cd_off + cd_size - 1); out = []; p = 0
    while p + 46 <= len(cd) and cd[p:p + 4] == b'PK\x01\x02':
        meth, = struct.unpack('<H', cd[p + 10:p + 12]); csz, usz = struct.unpack('<II', cd[p + 20:p + 28]); fl, el, cl = struct.unpack('<HHH', cd[p + 28:p + 34]); off, = struct.unpack('<I', cd[p + 42:p + 46])
        name = cd[p + 46:p + 46 + fl].decode('utf-8', 'replace'); ex = cd[p + 46 + fl:p + 46 + fl + el]
        if 0xFFFFFFFF in (csz, usz, off):  # zip64 extra field
            q = 0
            while q + 4 <= len(ex):
                hid, hl = struct.unpack('<HH', ex[q:q + 4]); body = ex[q + 4:q + 4 + hl]
                if hid == 1:
                    vals = list(struct.unpack('<%dQ' % (hl // 8), body)); k = 0
                    if usz == 0xFFFFFFFF: usz = vals[k]; k += 1
                    if csz == 0xFFFFFFFF: csz = vals[k]; k += 1
                    if off == 0xFFFFFFFF: off = vals[k]; k += 1
                q += 4 + hl
        out.append((name, meth, csz, usz, off)); p += 46 + fl + el + cl
    return out
def get(url, ent):
    name, meth, csz, usz, off = ent; h = rng(url, off, off + 29); fl, el = struct.unpack('<HH', h[26:30]); a = off + 30 + fl + el
    data = rng(url, a, a + csz - 1) if csz else b''
    return zlib.decompress(data, -15) if meth == 8 else data
if __name__ == '__main__':
    cmd, url = sys.argv[1], sys.argv[2]; D = directory(url)
    if cmd == 'list':
        f = sys.argv[3] if len(sys.argv) > 3 else ''
        for e in D:
            if f in e[0]: print('%12d %12d %s' % (e[2], e[3], e[0]))
        print(len(D), 'entries', file=sys.stderr)
    else:
        ent = next(e for e in D if e[0] == sys.argv[3]); open(sys.argv[4], 'wb').write(get(url, ent)); print('wrote', sys.argv[4], ent[3], 'bytes')
