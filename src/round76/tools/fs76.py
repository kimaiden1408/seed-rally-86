# search Freesound's site (HTML) for each query; list candidates with id, user, title, duration, downloads, rating, licence, description snippet
import re, sys, json, html, urllib.parse, subprocess, time
def get(url):
    r = subprocess.run(['curl', '-s', '-m', '40', url], capture_output=True)
    return r.stdout.decode('utf-8', 'ignore')
def search(q, page=1):
    s = get('https://freesound.org/search/?q=' + urllib.parse.quote_plus(q) + ('&page=%d' % page if page > 1 else ''))
    out = []
    for blk in s.split('<div class="bw-search__result"')[1:]:
        g = lambda pat: (re.search(pat, blk, re.S) or [None, None])[1]
        sid = g(r'data-sound-id="(\d+)"'); 
        if not sid: continue
        d = dict(id=int(sid), user=g(r'data-username="([^"]*)"'), title=html.unescape(g(r'data-title="([^"]*)"') or ''),
                 dur=float(g(r'data-duration="([\d.]+)"') or 0), sr=float(g(r'data-samplerate="([\d.]+)"') or 0),
                 dl=int(g(r'data-num-downloads="(\d+)"') or 0), mp3=g(r'data-mp3="([^"]*)"'),
                 rating=g(r'aria-label="Average rating of ([\d.]+)"'), lic=g(r'title="License: ([^"]*)"'))
        m = re.search(r'<p class="text-grey[^"]*"[^>]*>(.*?)</p>', blk, re.S)
        d['desc'] = re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', m.group(1)))).strip()[:220] if m else ''
        d['q'] = q; out.append(d)
    return out
if __name__ == '__main__':
    qs = json.load(open(sys.argv[1])); res = {}
    for cat, ql in qs.items():
        seen = {}
        for q in ql:
            for d in search(q):
                if d['id'] not in seen: seen[d['id']] = d
            time.sleep(0.5)
        res[cat] = list(seen.values())
        print('==', cat, len(seen), file=sys.stderr)
    json.dump(res, open(sys.argv[2], 'w'), indent=1)
