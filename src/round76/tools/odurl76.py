# Round 76 (second pass): find an Odysee video by a search and a piece of its title; print its address
# usage: python3 odurl76.py "query" "title part"
import sys, json, urllib.parse, subprocess
q, part = sys.argv[1], sys.argv[2].lower()
d = json.loads(subprocess.run(['curl', '-s', '-m', '40', 'https://lighthouse.odysee.tv/search?s=' + urllib.parse.quote(q) + '&size=30&from=0&nsfw=false&resolve=true&mediaType=video'], capture_output=True).stdout or b'[]')
for x in d:
    if part in str(x.get('title', '')).lower():
        print('https://odysee.com/%s:%s' % (x['name'], x['claimId'])); break
else:
    print('NONE', file=sys.stderr); sys.exit(1)
