# a reference photo with a labelled pixel grid over it, for reading sizes off it by eye (viewed only)
import sys
from PIL import Image, ImageDraw
src, dst, scale, step = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
box = [int(v) for v in sys.argv[5].split(',')] if len(sys.argv) > 5 else None
im = Image.open(src).convert('RGB')
if box: im = im.crop(box)
ox, oy = (box[0], box[1]) if box else (0, 0)
W, H = im.size; im = im.resize((int(W * scale), int(H * scale)), Image.LANCZOS); d = ImageDraw.Draw(im)
x = (ox // step + 1) * step
while x < ox + W:
    X = (x - ox) * scale; d.line([(X, 0), (X, im.size[1])], fill=(255, 0, 255) if x % (step * 2) == 0 else (0, 255, 255), width=1); d.text((X + 2, 2), str(x), fill=(255, 255, 0)); x += step
y = (oy // step + 1) * step
while y < oy + H:
    Y = (y - oy) * scale; d.line([(0, Y), (im.size[0], Y)], fill=(255, 0, 255) if y % (step * 2) == 0 else (0, 255, 255), width=1); d.text((2, Y + 2), str(y), fill=(255, 255, 0)); y += step
im.save(dst, quality=90)
