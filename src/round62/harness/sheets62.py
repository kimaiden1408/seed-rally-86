# Round 62: the pictures put together with their captions, from the harnesses' own output (fm62pics.js, fm62game.js).
# python3 -I harness/sheets62.py PICS_DIR
#   round62_views.jpg   side, top, front, rear in true projection with the published sizes
#   round62_details.jpg three-quarter and close views
#   round62_driver.jpg  the driver (the crew's own model) from outside and from above, and his view
#   round62_view.jpg    the driver's seat in the game: a driver's own field of view (the default now) against life-size
#   round62_game.jpg    the game: chase, beside, ahead, behind, at night
import sys, os
from PIL import Image, ImageDraw, ImageFont
D = sys.argv[1] if len(sys.argv) > 1 else 'work/r62/pics2'
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
FS = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)

def load(name, crop=None):
    im = Image.open(os.path.join(D, name)).convert('RGB')
    return im.crop(crop) if crop else im

def fit(im, w, h=None):
    if h is None: h = round(im.size[1] * w / im.size[0])
    return im.resize((w, h), Image.LANCZOS)

def sheet(rows, W, foot, out):
    # rows: [[(image, caption), ...], ...], each row's images side by side at equal widths, a caption over each
    cap, gap = 34, 10
    built = []
    for row in rows:
        n = len(row); w = (W - gap * (n - 1)) // n
        ims = [fit(im, w) for im, _ in row]; h = max(i.size[1] for i in ims)
        built.append((row, ims, w, h))
    H = sum(cap + h + gap for _, _, _, h in built) + 36
    S = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(S); y = 0
    for row, ims, w, h in built:
        for k, (im, (_, c)) in enumerate(zip(ims, row)):
            x = k * (w + gap); d.text((x + 10, y + 6), c, fill=(0, 0, 0), font=F); S.paste(im, (x, y + cap))
        y += cap + h + gap
    d.text((10, y + 6), foot, fill=(40, 40, 40), font=FS)
    S.save(os.path.join(D, out), quality=88); print(out, S.size)

FOOT = 'Ballista V10 (round 62): an original 1996-rules single-seater drawn to the published sizes of a 1996 Formula One car'
sheet([[(load('fm62_side.png', (0, 250, 1400, 590)), 'Side (left): wheelbase 2.950 m, length 4.448 m, height 0.950 m (red: axles, nose, tail, 0.95 m)')],
       [(load('fm62_top.png', (0, 190, 1400, 720)), 'Top: overall width 2.0 m over the tyres; front wing 1.40 m; body between the wheels 1.40 m; rear wing 1.00 m')],
       [(load('fm62_front.png', (100, 60, 1300, 620)), 'Front: tracks 1.700 / 1.618 m'), (load('fm62_rear.png', (100, 60, 1300, 620)), 'Rear: rear wing 1.00 m wide, top 0.80 m over the floor')]],
      1320, FOOT, 'round62_views.jpg')
sheet([[(load('fm62_q1.png'), 'Front three-quarter'), (load('fm62_q2.png'), 'Rear three-quarter')],
       [(load('fm62_q4.png'), 'Cockpit, nose and front suspension from above'), (load('fm62_q5.png'), 'Front wheel: 13 in, six spokes, centre-lock nut; carbon disc')],
       [(load('fm62_q6.png'), 'Rear: wing endplate, crash structure, rain light, diffuser'), (load('fm62_under.png', (0, 170, 1400, 800)), 'Underside: stepped floor, 300 mm plank, diffuser')]],
      1330, FOOT, 'round62_details.jpg')
sheet([[(load('game62_driver.jpg'), 'In the game, on the grid'), (load('fm62_front.png', (520, 90, 880, 330)), 'Full-face helmet, the 1996 high sides')],
       [(load('fm62_q4.png', (560, 330, 1180, 800)), 'From above: hands on the wheel, belts'), (load('fm62_eye.png'), 'His view, 120 degrees across')]],
      1330, 'The driver is the crew\'s own model, as in every car: reclined 43 degrees, eye 0.74 m up, legs along the nose to two pedals', 'round62_driver.jpg')
sheet([[(load('game62_cockpit.jpg'), 'Ballista V10, the default now: a driver\'s own field of view, 120 degrees across (88.5 up and down)')],
       [(load('game62_cockpit_life.jpg'), 'The same moment life-size, the default before (20.7 degrees up and down on a 15.6-inch laptop at 55 cm)')],
       [(load('game62_rally_cockpit.jpg'), 'A rally car (Vireo 4T) with the new default lens')]],
      1280, 'Spa, 1280 x 720 window; the View tab keeps Auto, Life-size and Your own', 'round62_view.jpg')
sheet([[(load('game62_chase.jpg'), 'Chase camera, off the line'), (load('game62_side.jpg'), 'Beside it on the grid')],
       [(load('game62_front.jpg'), 'Ahead of it'), (load('game62_rear.jpg'), 'Behind it')],
       [(load('game62_night_chase.jpg'), 'At night: no lamps but the rain light (lit with the fog lamps)'), (load('game62_cockpit.jpg'), 'The driver\'s seat (120 degrees across)')]],
      1330, 'Spa, the game as a player meets it (website build)', 'round62_game.jpg')
