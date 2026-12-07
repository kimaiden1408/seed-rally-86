# Round 76 (second pass): search for footage on several sites at once: Dailymotion (API), the Internet Archive
# (incl. its copies of YouTube videos), Odysee (lighthouse) and niconico (snapshot API); print site, id, length, title
# usage: python3 vsearch76.py [-s dm,ia,od,nc] "query" ["query" ...]
import sys, json, urllib.parse, subprocess
def get(url, ua='sr86-research'):
    return subprocess.run(['curl', '-s', '-m', '40', '-A', ua, url], capture_output=True).stdout.decode('utf-8', 'ignore')
def dm(q, n=12):
    try: d = json.loads(get('https://api.dailymotion.com/videos?search=' + urllib.parse.quote_plus(q) + '&fields=id,title,duration&limit=%d' % n))
    except Exception: return []
    return [('dm', x['id'], x['title'], x.get('duration')) for x in d.get('list', [])]
def ia(q, n=12):
    qq = '(' + q + ') AND mediatype:movies'
    try: d = json.loads(get('https://archive.org/advancedsearch.php?q=' + urllib.parse.quote(qq) + '&fl[]=identifier&fl[]=title&fl[]=runtime&rows=%d&output=json' % n))
    except Exception: return []
    return [('ia', x['identifier'], str(x.get('title', '')), x.get('runtime')) for x in d['response']['docs']]
def od(q, n=12):
    try: d = json.loads(get('https://lighthouse.odysee.tv/search?s=' + urllib.parse.quote(q) + '&size=%d&from=0&nsfw=false&resolve=true&mediaType=video' % n))
    except Exception: return []
    return [('od', x['name'] + ':' + x['claimId'], str(x.get('title', '')) + ' [' + str(x.get('channel', '')) + ']', x.get('duration')) for x in d]
def nc(q, n=10):
    try: d = json.loads(get('https://snapshot.search.nicovideo.jp/api/v2/snapshot/video/contents/search?q=' + urllib.parse.quote(q) + '&targets=title&fields=contentId,title,lengthSeconds&_sort=-viewCounter&_limit=%d' % n))
    except Exception: return []
    return [('nc', x['contentId'], x['title'], x.get('lengthSeconds')) for x in d.get('data', [])]
args = sys.argv[1:]
sites = 'dm,ia,od,nc'
if args and args[0] == '-s': sites, args = args[1], args[2:]
F = {'dm': dm, 'ia': ia, 'od': od, 'nc': nc}
for q in args:
    print('====', q)
    for s in sites.split(','):
        for src, i, t, dur in F[s](q):
            print('  %-2s %-58s %6s | %s' % (src, i[:58], dur, t[:100]))
