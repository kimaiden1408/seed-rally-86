# Round 69: a labelled montage of spot pictures. python3 -I notes/r69/montage69.py OUT.jpg cols w file...
import sys, os
from PIL import Image, ImageDraw
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); files = sys.argv[4:]
h = w * 9 // 16; rows = (len(files) + cols - 1) // cols
M = Image.new('RGB', (cols * w, rows * h), (0, 0, 0)); d = ImageDraw.Draw(M)
for k, f in enumerate(files):
    im = Image.open(f).convert('RGB').resize((w, h)); x, y = (k % cols) * w, (k // cols) * h; M.paste(im, (x, y))
    lab = os.path.basename(f)[:-4]; d.rectangle([x, y, x + 7 * len(lab) + 6, y + 14], fill=(0, 0, 0)); d.text((x + 3, y + 1), lab, fill=(255, 255, 0))
M.save(out, quality=85); print(out)
