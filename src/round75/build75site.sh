#!/bin/sh
# Round 75: the website build. Rounds 70 to 74's website builds were never pushed and are not on this machine, so the
# website page is made from what is: the artifact's own changes from round 69 to round 75 (work/art69, the live
# artifact's round 69 page, sha256 191cd0c3...; work/art75, this round's artifact build) carried onto the website's
# round 69 page (work/site69, main's index.html at 8218acb) by a three-way merge. The only conflict is the build stamp.
# The two pages then differ in the same 28 places as at round 69 (checked line for line by notes/sitecheck75.py), so
# the website page is round 75's artifact page with the website's own parts, as each round's two builds always were.
# The courses: the artifact's, uncompressed (the website keeps its course files as plain JSON). Run from /home/claude/sr86.
set -e
rm -rf work/merge75 work/site75; mkdir -p work/merge75 work/site75/real
cp work/site69/index.html work/merge75/site.html
(cd work/merge75 && git merge-file -p site.html ../art69/index.html ../art75/index.html > merged.html) || true
STAMP=$(cat work/site69/index.html work/art75/index.html | sha256sum | cut -c1-4 | tr a-f A-F)
python3 - "$STAMP" <<'PY'
import sys
s = open('work/merge75/merged.html', encoding='utf-8').read(); st = sys.argv[1]
c = "<<<<<<< site.html\nconst SR86_BUILD = 'B50F';\n||||||| ../art69/index.html\nconst SR86_BUILD = '4429';\n=======\nconst SR86_BUILD = '2A7D';\n>>>>>>> ../art75/index.html\n"
c2 = c.replace("||||||| ../art69/index.html\nconst SR86_BUILD = '4429';\n", '')
k = c if c in s else c2; assert s.count(k) == 1, 'the one conflict expected'
s = s.replace(k, f"const SR86_BUILD = '{st}';\n"); assert '<<<<<<<' not in s and '>>>>>>>' not in s
open('work/site75/index.html', 'w', encoding='utf-8', newline='').write(s)
PY
python3 -c "
import gzip,glob,os
for f in sorted(glob.glob('work/art75/real/*.json')):
    b=open(f,'rb').read(); open('work/site75/real/'+os.path.basename(f),'wb').write(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b)"
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" work/site75/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site75/index.html');fs.writeFileSync('work/site75/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site75/index.html.gz',z.gzipSync(raw,{level:9}));"
{ echo "round 75 website build, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $STAMP (round 69's B50F with the artifact's 4429 -> 2A7D): index.html $(sha256sum work/site75/index.html | cut -c1-64) $(wc -c < work/site75/index.html) bytes"; } >> notes/stamps75.txt
tail -1 notes/stamps75.txt
