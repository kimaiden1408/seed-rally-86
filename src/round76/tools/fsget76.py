# for each picked sound: its page (description, tags, licence), and its high-quality preview into dl76/<id>/
import json, re, html, subprocess, os, sys
P = json.load(open(sys.argv[1])); C = {}
for f in ['results/r76/cands.json', 'results/r76/cands2.json']:
    for v in json.load(open(f)).values():
        for d in v: C[d['id']] = d
meta = {}
for cat, ids in P.items():
    for i in ids:
        d = C.get(i, {}); url = (d.get('mp3') or '').replace('-lq.mp3', '-hq.mp3')
        pg = subprocess.run(['curl', '-s', '-m', '40', 'https://freesound.org/people/%s/sounds/%d/' % (d.get('user'), i)], capture_output=True).stdout.decode('utf-8', 'ignore')
        m = re.search(r'<div id="soundDescriptionSection"[^>]*>(.*?)</div>', pg, re.S) or re.search(r'class="sound-description[^"]*"[^>]*>(.*?)</div>', pg, re.S)
        desc = re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', m.group(1)))).strip() if m else ''
        tags = re.findall(r'href="/browse/tags/([^/"]+)/', pg)[:25]
        lic = (re.search(r'(creativecommons\.org/[a-z/.0-9-]+)', pg) or [None, ''])[1]
        os.makedirs('dl76/%d' % i, exist_ok=True); out = 'dl76/%d/a.mp3' % i
        if url and not os.path.exists(out): subprocess.run(['curl', '-s', '-m', '120', '-o', out, url])
        meta[i] = dict(cat=cat, user=d.get('user'), title=d.get('title'), dur=d.get('dur'), desc=desc[:600], tags=tags, lic=lic, url=url)
        print(cat, i, d.get('user'), '|', (d.get('title') or '')[:50], '|', lic, '|', desc[:230].replace('\n', ' '))
json.dump(meta, open('results/r76/meta.json', 'w'), indent=1)
