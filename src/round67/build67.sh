#!/bin/sh
# Round 67: both builds from round 66's (work/site66, work/art66; see build66.sh), stamped from what goes into them (the
# patch, its words and the course packs); the race server and the artifact's modules carried over unchanged; the
# website's compressed copies made to match. Run from /home/claude/sr86.
#  - real/: round 66's packs, the Nürburgring's three, Spa and Inje turned to start at their real lines (work/r67/ring,
#    made by notes/r67/rotloop.py), and the new courses' packs (work/r67/packs, built by harness/pack67.js from notes/r67/wp_*.txt;
#    redbullring.json is shipped as spielberg.json; Irohazaka's and Transfăgărășan's start, and Irohazaka's finish, moved
#    off a junction's turn and a hairpin onto the road beside them by notes/r67/p2pstart.py, in work/r67/moved). The website's packs as JSON (its host compresses them on the way);
#    the artifact's gzipped (the page reads either: see rwGunzip).
set -e
NEW="ouninpohja elcondor lydden loheac haruna akagi usui irohazaka hakone dragon stelvio transfagarasan pikespeak silverstone brands bathurst imola monza zandvoort interlagos"
rm -rf work/r67/real; mkdir -p work/r67/real
cp work/site66/real/*.json work/r67/real/
cp work/r67/ring/nordschleife.json work/r67/ring/gp.json work/r67/ring/n24h.json work/r67/ring/spa.json work/r67/ring/inje.json work/r67/real/
for n in $NEW; do cp work/r67/packs/$n.json work/r67/real/$n.json; done
cp work/r67/packs/redbullring.json work/r67/real/spielberg.json
cp work/r67/moved/irohazaka.json work/r67/moved/transfagarasan.json work/r67/real/
PK=$(cat work/r67/real/*.json | sha256sum | cut -c1-64)
S1=$(cat work/site66/index.html patches/r67.py patches/r67_i18n.js work/r67/real/*.json | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art66/index.html patches/r67.py patches/r67_i18n.js work/r67/real/*.json | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site66/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art66/index.html | cut -d"'" -f2)
rm -rf work/site67 work/art67; mkdir -p work/site67/real work/art67/real
cp work/r67/real/*.json work/site67/real/; cp work/site66/server.js work/site67/server.js
cp work/site66/index.html work/site67/index.html; python3 patches/r67.py work/site67/index.html site $O1 $S1 work/r67/real
cp work/art66/*.js work/art67/; cp work/art66/index.html work/art67/index.html; python3 patches/r67.py work/art67/index.html art $O2 $S2 work/r67/real
node -e "const z=require('zlib'),fs=require('fs');for(const f of fs.readdirSync('work/r67/real')){const raw=fs.readFileSync('work/r67/real/'+f),g=z.gzipSync(raw,{level:9});if(!z.gunzipSync(g).equals(raw))throw new Error(f);fs.writeFileSync('work/art67/real/'+f,g);}"
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site67/index.html work/art67/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site67/index.html');fs.writeFileSync('work/site67/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site67/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site67/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site67/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 67 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site67/index.html | cut -c1-64) $(wc -c < work/site67/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art67/index.html | cut -c1-64) $(wc -c < work/art67/index.html) bytes; modules as round 66's"; echo "packs (all, in name order) $PK"; for f in work/site67/real/*.json; do b=$(basename $f); echo "real/$b $(sha256sum $f | cut -c1-64) $(wc -c < $f) bytes; artifact (gzipped) $(sha256sum work/art67/real/$b | cut -c1-64) $(wc -c < work/art67/real/$b) bytes"; done; } | tee notes/stamps67.txt
