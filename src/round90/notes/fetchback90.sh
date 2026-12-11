#!/bin/bash
# Round 90 (from round 85's): fetch the live page, its compressed copies, all 56 course files and real/shuto_net.json,
# the land along the Shuto network (real/w86: its index and 172 squares) and its photographs (real/w88: 172) back from
# GitHub Pages, and from the race server on Render the page, its compressed copies, the courses, shuto_net.json, the
# land's index and a sample of the land and photographs (its data allowance is 5 GB a month); compare each with the
# repository's by sha256. Downloads go to their own new directory ($OUT).
# Usage: fetchback90.sh OUTDIR  (prints the comparison; exits 0 only when everything matches)
set -u
OUT=$1; REPO=/home/claude/seed-rally-86; UNBR=/home/claude/seed-rally-86/src/round69/notes/unbr.js
PAGES=https://kimaiden1408.github.io/seed-rally-86; RENDER=https://seed-rally-86-races.onrender.com
mkdir -p "$OUT/pages/real/w86" "$OUT/pages/real/w88" "$OUT/render/real/w86" "$OUT/render/real/w88"
WANT=$(sha256sum "$REPO/index.html" | cut -d' ' -f1); BUST=$(date +%s); ok=0
get() { curl -sS --max-time 180 -H 'Cache-Control: no-cache' "$@"; }
now() { date -u +%H:%M:%SZ; }
# the page itself, uncompressed
get -H 'Accept-Encoding: identity' -o "$OUT/pages/index.html" "$PAGES/index.html?fb=$BUST"; t1=$(now)
get -H 'Accept-Encoding: identity' -o "$OUT/render/index.html" "$RENDER/index.html?fb=$BUST"; t2=$(now)
h1=$(sha256sum "$OUT/pages/index.html" | cut -d' ' -f1); h2=$(sha256sum "$OUT/render/index.html" | cut -d' ' -f1)
echo "$PAGES index.html $h1 ($t1) $([ "$h1" = "$WANT" ] && echo same || echo DIFFERENT)"; [ "$h1" = "$WANT" ] || ok=1
echo "$RENDER index.html $h2 ($t2) $([ "$h2" = "$WANT" ] && echo same || echo DIFFERENT)"; [ "$h2" = "$WANT" ] || ok=1
# the race server's brotli and gzip copies
get -H 'Accept-Encoding: br' -o "$OUT/render/index.br" "$RENDER/?fb=$BUST"
get -H 'Accept-Encoding: gzip' -o "$OUT/render/index.gz" "$RENDER/?fb=$BUST"
hb=$(node "$UNBR" "$OUT/render/index.br" | cut -d' ' -f1); hg=$(gzip -dc "$OUT/render/index.gz" | sha256sum | cut -d' ' -f1)
echo "render brotli copy unpacks to $hb, $(stat -c %s "$OUT/render/index.br") bytes sent $([ "$hb" = "$WANT" ] && echo same || echo DIFFERENT)"; [ "$hb" = "$WANT" ] || ok=1
echo "render gzip copy unpacks to $hg, $(stat -c %s "$OUT/render/index.gz") bytes sent $([ "$hg" = "$WANT" ] && echo same || echo DIFFERENT)"; [ "$hg" = "$WANT" ] || ok=1
# every course file (56) and shuto_net.json from each
for host in pages render; do base=$PAGES; [ $host = render ] && base=$RENDER; n=0; same=0
  for f in "$REPO"/real/*.json; do id=$(basename "$f"); n=$((n+1))
    get -H 'Accept-Encoding: identity' -o "$OUT/$host/real/$id" "$base/real/$id?fb=$BUST"
    cmp -s "$f" "$OUT/$host/real/$id" && same=$((same+1)) || echo "  $host real/$id DIFFERENT"; done
  echo "$base real/*.json: $same of $n identical to the repository's"; [ $same -eq $n ] || ok=1; done
# the land along the network and its photographs: all from Pages; from Render the index and every twelfth
for host in pages render; do base=$PAGES; [ $host = render ] && base=$RENDER
  for d in w86 w88; do n=0; same=0; k=0
    for f in "$REPO"/real/$d/*; do id=$(basename "$f"); k=$((k+1))
      if [ $host = render ] && [ "$id" != index.json ] && [ $((k % 12)) -ne 1 ]; then continue; fi; n=$((n+1))
      get -H 'Accept-Encoding: identity' -o "$OUT/$host/real/$d/$id" "$base/real/$d/$id?fb=$BUST"
      cmp -s "$f" "$OUT/$host/real/$d/$id" && same=$((same+1)) || echo "  $host real/$d/$id DIFFERENT"; done
    echo "$base real/$d/: $same of $n identical to the repository's"; [ $same -eq $n ] || ok=1; done; done
# config.js on Pages (names the race server)
get -o "$OUT/pages/config.js" "$PAGES/config.js?fb=$BUST"
cmp -s "$REPO/config.js" "$OUT/pages/config.js" && echo "config.js on Pages unchanged" || { echo "config.js on Pages DIFFERENT"; ok=1; }
exit $ok
