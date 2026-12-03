# contact sheets of a course's tour pictures: COLS x ROWS a sheet, each labelled with the course and its metres from the
# start. python3 notes/r69/sheet69.py <tour dir> <id> [cols rows w]
import sys, os, glob, json
from PIL import Image, ImageDraw
d, cid = sys.argv[1], sys.argv[2]; cols, rows, w = (int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (4, 4, 320)
files = sorted(glob.glob(os.path.join(d, cid, cid + '_*.jpg'))); h = w * 9 // 16; per = cols * rows
for s in range(0, len(files), per):
    S = Image.new('RGB', (cols * w, rows * h), (0, 0, 0)); D = ImageDraw.Draw(S)
    for k, f in enumerate(files[s:s + per]):
        im = Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS); x, y = (k % cols) * w, (k // cols) * h; S.paste(im, (x, y))
        lab = cid + ' ' + str(int(os.path.basename(f)[len(cid) + 1:-4])) + ' m'; D.rectangle([x, y, x + 7 * len(lab) + 6, y + 13], fill=(0, 0, 0)); D.text((x + 3, y + 1), lab, fill=(255, 255, 0))
    out = os.path.join(d, f'sheet_{cid}_{s // per + 1}.jpg'); S.save(out, quality=85); print(out)
