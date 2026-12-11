# Round 88: the land's aerial photographs put together as the land itself is bundled, one picture to a bundle of squares
# (real/w86's b_A_B.json: three by three squares of 800 m, a = 3A..3A+2, b = 3B..3B+2): real/w88/b_A_B.jpg, 1536 x 1536,
# each square's 512 x 512 photograph in its place - west to east across, north to south down - and plain grey where a
# square has none. An artifact holds at most 512 files, so the 1,029 squares' photographs go as 172 pictures; the page
# draws a bundle's squares from its one picture (one texture). The photographs are tools/photo88.py's
# (work/r88/photo/sq/p_a_b.jpg). Source credit: 国土地理院 (GSI Japan), シームレス空中写真.
# usage: python3 tools/pack88.py
import json, os
from PIL import Image
I = json.load(open('work/r86/world/w86/index.json')); SQ, OUT, PX = 'work/r88/photo/sq', 'work/r88/photo/pack', 512
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT): os.remove(os.path.join(OUT, f))
n = tot = sq = 0
for A, B, squares in I['b']:
    M = Image.new('RGB', (3 * PX, 3 * PX), (110, 110, 105)); have = 0
    for a, b in squares:
        i, j = a - 3 * A, b - 3 * B; assert 0 <= i < 3 and 0 <= j < 3, (A, B, a, b)
        fn = os.path.join(SQ, 'p_%d_%d.jpg' % (a, b))
        if not os.path.exists(fn): continue
        M.paste(Image.open(fn).convert('RGB'), (i * PX, j * PX)); have += 1
    if not have: continue
    out = os.path.join(OUT, 'b_%d_%d.jpg' % (A, B)); M.save(out, quality=80, optimize=False); n += 1; sq += have; tot += os.path.getsize(out)
print('pictures', n, 'squares', sq, 'bytes', tot)
