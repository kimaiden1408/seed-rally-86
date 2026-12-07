# Round 76 (second pass): search the Internet Archive (audio and video items) by words in the title or description
# usage: python3 iasearch76.py "query" ...
import sys, json, urllib.parse, subprocess
for q in sys.argv[1:]:
    qq = '(%s) AND (mediatype:audio OR mediatype:movies)' % q
    url = 'https://archive.org/advancedsearch.php?q=' + urllib.parse.quote(qq) + '&fl[]=identifier&fl[]=title&fl[]=mediatype&rows=25&output=json'
    try: d = json.loads(subprocess.run(['curl', '-s', '-m', '40', url], capture_output=True).stdout)
    except Exception: print('==== %s: failed' % q); continue
    print('==== %s (%d)' % (q, d['response']['numFound']))
    for x in d['response']['docs']: print('  %-5s %-60s | %s' % (x.get('mediatype', '')[:5], x['identifier'][:60], str(x.get('title', ''))[:90]))
