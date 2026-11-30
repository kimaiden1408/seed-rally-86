# Round 59 (harness/roofchk59.py): a check of the survey's buildings and the roof colours against the state's aerial
# photo: the photo round a survey building (240 x 180 m, from the squares harness/roof59.py keeps in work/r59/dop), the
# map's outlines on it in red, the survey's in yellow, each survey building's sampled colour as a small square in its
# middle. Photo: (c) GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet].
# python3 -I harness/roofchk59.py <pack> <survey building index>   -> /tmp/roofchk.jpg
import sys, json, math
sys.path.insert(0, '/home/claude/sr86/harness')
import numpy as np
from PIL import Image, ImageDraw
from geo57 import Frame
from utm58 import fwd
import importlib.util
ARGV = list(sys.argv)
spec = importlib.util.spec_from_file_location('roof59', '/home/claude/sr86/harness/roof59.py'); R = importlib.util.module_from_spec(spec); sys.argv = ['x']; spec.loader.exec_module(R); sys.argv = ARGV
nm, E0, N0, S = sys.argv[1] if len(sys.argv) > 1 else 'nordschleife', 0, 0, 0
nm = ARGV[1]; K = json.load(open('work/site58/real/%s.json' % nm)); F = Frame(*K['o']); en = lambda x, z: fwd(*F.ll(x, z))
L2 = json.load(open('work/r59/l2/%s.json' % nm)); RC = json.load(open('work/r59/rc/%s.json' % nm))
# (the area: round the GP's paddock buildings - the first survey building's place)
u0 = L2[int(sys.argv[2]) if len(sys.argv) > 2 else 0]; ce, cn = en(*u0['c'])
E0, N0, E1, N1 = ce - 120, cn - 90, ce + 120, cn + 90
a, c0, r0 = R.crop(E0, N0, E1, N1); im = Image.fromarray(a).convert('RGB'); d = ImageDraw.Draw(im)
P = lambda e, n: (e / R.PX - c0, -n / R.PX - r0)
for i, b in enumerate(K['bld']):
    pts = [P(*en(x, z)) for x, z in zip(b['x'], b['z'])]
    if all(0 <= p[0] < im.size[0] and 0 <= p[1] < im.size[1] for p in pts): d.polygon(pts, outline=(255, 0, 0))
for u in L2:
    g = u['g']; pts = [P(*en(u['c'][0] + g[k] / 10, u['c'][1] + g[k + 1] / 10)) for k in range(0, len(g) - 1, 2)]
    if not all(0 <= p[0] < im.size[0] and 0 <= p[1] < im.size[1] for p in pts): continue
    d.polygon(pts, outline=(255, 255, 0)); c = RC['l2'].get(u['id'])
    if c: cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts); d.rectangle([cx - 4, cy - 4, cx + 4, cy + 4], fill=tuple(int(c[k:k + 2], 16) for k in (0, 2, 4)), outline=(0, 0, 0))
im.resize((im.size[0], im.size[1])).save('/tmp/roofchk.jpg', quality=88); print(im.size)
