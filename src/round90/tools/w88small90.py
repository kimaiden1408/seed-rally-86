# Round 90: the Shuto network's aerial photographs (round 88's real/w88/b_A_B.jpg, 1536 px a bundle of three by three
# squares of 800 m) made 1280 px at JPEG quality 80 for the artifact, whose versions hold at most 256 MiB in all (with
# the Earth's packs and the co-driver's voices, round 90's files came to 270 MiB). The website keeps them as they were.
# usage: python3 tools/w88small90.py SRC_DIR OUT_DIR
import sys, os, glob
from PIL import Image
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); a = b = n = 0
for f in sorted(glob.glob(os.path.join(src, '*.jpg'))):
    o = os.path.join(out, os.path.basename(f))
    if not os.path.exists(o) or os.path.getmtime(o) < os.path.getmtime(f):
        Image.open(f).convert('RGB').resize((1280, 1280), Image.LANCZOS).save(o, 'JPEG', quality=80, subsampling=2, optimize=True)
    a += os.path.getsize(f); b += os.path.getsize(o); n += 1
print('w88 %d photos: %.1f MB -> %.1f MB' % (n, a / 1e6, b / 1e6))
