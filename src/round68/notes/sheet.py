# a contact sheet of a class's pictures (work/r68/pics/<tag>_<view>.png) for looking at them together
import sys
from PIL import Image
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); files = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in files]; W0, H0 = ims[0].size; h = int(w * H0 / W0); rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * w, rows * h), (255, 255, 255))
for i, im in enumerate(ims):
    crop = [float(v) for v in sys.argv[0:0]] or None
    S.paste(im.resize((w, h), Image.LANCZOS), ((i % cols) * w, (i // cols) * h))
S.save(out, quality=88)
