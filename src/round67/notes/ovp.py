# Round 67: Overpass and Nominatim queries for the research, through the one Overpass mirror this session reaches,
# cached on disk (work/r67/ovp) so each is asked once. Untrusted answers: read as JSON only.
import sys, json, hashlib, os, time, urllib.request, urllib.parse
CACHE = '/home/claude/sr86/work/r67/ovp'
UA = 'SeedRally86-test/67 (game development test harness)'
def _get(url, data=None, timeout=200):
    key = hashlib.sha256((url + '\n' + (data or '')).encode()).hexdigest()[:32]
    f = os.path.join(CACHE, key + '.json')
    if os.path.exists(f):
        return json.load(open(f))
    for attempt in range(7):
        try:
            req = urllib.request.Request(url, data=data.encode() if data else None, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                b = r.read()
            J = json.loads(b)
            json.dump(J, open(f, 'w'))
            return J
        except Exception as e:
            if attempt == 6: raise
            time.sleep(10 * (attempt + 1))
def overpass(q):
    return _get('https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'data=' + urllib.parse.quote(q))
def nominatim(q, **kw):
    p = dict(q=q, format='json', limit=kw.get('limit', 5))
    time.sleep(1.1)
    return _get('https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode(p))
if __name__ == '__main__':
    q = sys.argv[1]
    if q.startswith('nom:'):
        print(json.dumps(nominatim(q[4:]), indent=1)[:4000])
    else:
        J = overpass(q)
        print(json.dumps(J, indent=1)[:int(os.environ.get('N', '6000'))])
