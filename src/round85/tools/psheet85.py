# Round 85: picture sheets - PNGs tiled two across, each labelled with its file name's tail
import sys, os
from PIL import Image, ImageDraw, ImageFont
def sheet(out, files, cols=2, w=640):
    ims = [Image.open(f).convert('RGB') for f in files]; h = int(w * ims[0].height / ims[0].width); rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * h), (0, 0, 0)); d = ImageDraw.Draw(S)
    try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16)
    except Exception: font = None
    for k, (f, im) in enumerate(zip(files, ims)):
        r, c = divmod(k, cols); S.paste(im.resize((w, h)), (c * w, r * h)); lab = os.path.basename(f)[:-4].split('_', 3)[-1].replace('_', ' ')
        d.text((c * w + 6, r * h + 4), lab, fill=(255, 255, 0), font=font)
    S.save(out, quality=85); return out
if __name__ == '__main__': print(sheet(sys.argv[1], sys.argv[2:]))
