# Round 65: the picture sheets for the write-up, from the pictures the tests took (work/r65/pics), before (round 64's
# build) on the left and after (this round's) on the right. Writes work/r65/pics/sheet_*.jpg.
from PIL import Image, ImageDraw
P = '/home/claude/sr86/work/r65/pics'

def sheet(rows, out, W=420, H=250, cols=2, heads=None):
    im = Image.new('RGB', (W * cols, H * len(rows) + (22 if heads else 0)), 'white'); d = ImageDraw.Draw(im); y0 = 22 if heads else 0
    if heads:
        for c, h in enumerate(heads): d.text((c * W + 6, 5), h, fill='black')
    for r, row in enumerate(rows):
        for c, (f, lab) in enumerate(row):
            try: im.paste(Image.open(f).convert('RGB').resize((W, H)), (c * W, y0 + r * H))
            except Exception as e: d.text((c * W + 8, y0 + r * H + 30), 'missing: ' + f.split('/')[-1], fill='red')
            if lab:
                w = 7 * len(lab) + 8; d.rectangle([c * W, y0 + r * H, c * W + w, y0 + r * H + 16], fill='black'); d.text((c * W + 4, y0 + r * H + 2), lab, fill='white')
    im.save(out, quality=84); print(out, im.size)

# where the fumes come out: the Ketch before and after, then the other cars after
sheet([[(P + '/fume64/ketch_rear.jpg', 'Ketch, round 64: steam from the front'), (P + '/fume64/ketch_front.jpg', 'Ketch, round 64')],
       [(P + '/fume65/ketch_rear.jpg', 'Ketch, now: oil smoke from the engine'), (P + '/fume65/ketch_front.jpg', 'Ketch, now')],
       [(P + '/fume65/tasman_rear.jpg', 'Tasman 6R, now'), (P + '/fume65/vee_rear.jpg', 'Ballista as a Formula Vee, now')],
       [(P + '/fume65/katana_front.jpg', 'Katana (water): steam over its radiator'), (P + '/fume65/formula_rear.jpg', 'Single-seater (water): from its sidepods')]],
      P + '/sheet_fumes.jpg')
# Monaco's long tunnel from a driver's height, before and after
sheet([[(P + '/tun/monaco_t1_%d.jpg' % i, 'round 64, %d m in' % ((i - 764) * 2)), (P + '/tun65/monaco_t1_%d.jpg' % i, 'now, %d m in' % ((i - 764) * 2))] for i in (848, 866, 872, 884, 920)],
      P + '/sheet_tunnel.jpg')
# bridges: the ground through the deck, before and after
sheet([[(P + '/bridge/%s.jpg' % f, 'round 64: ' + lab), (P + '/bridge65/%s.jpg' % f, 'now: ' + lab)] for f, lab in
       (('nordschleife_3741_chase', 'Nordschleife bridge (your screenshot)'), ('nordschleife_3741_top', 'the same, from above'), ('n24h_6227_chase', '24-hour course, same bridge'))],
      P + '/sheet_bridges.jpg')
