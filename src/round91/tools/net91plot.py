# Round 91 workshop: a plan of the network (tools/net91bench.js's JSON) round a point: the surface's triangles by kind
# (grade grey, bridge blue, tunnel brown, junction orange), the junctions' outlines (red), the roads' middles (thin black)
# usage: net91plot.py NET.json X Z HALF OUT.png [marks x,z;x,z]
import sys, json, cairocffi as cairo
D = json.load(open(sys.argv[1])); X, Z, HALF = float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]); OUT = sys.argv[5]
marks = [tuple(map(float, p.split(','))) for p in sys.argv[6].split(';')] if len(sys.argv) > 6 and sys.argv[6] else []
S = 900; sc = S / (2 * HALF)
surf = cairo.ImageSurface(cairo.FORMAT_RGB24, S, S); c = cairo.Context(surf); c.set_source_rgb(0.93, 0.95, 0.9); c.paint()
tx = lambda x: (x - X + HALF) * sc; tz = lambda z: (z - Z + HALF) * sc
V = D['V']; col = {0: (0.55, 0.55, 0.57), 1: (0.35, 0.5, 0.85), 2: (0.6, 0.45, 0.3), 3: (0.95, 0.65, 0.25)}
for a, b, d, k in D['tris']:
    xs = [V[a*6], V[b*6], V[d*6]]; zs = [V[a*6+2], V[b*6+2], V[d*6+2]]
    if max(xs) < X - HALF or min(xs) > X + HALF or max(zs) < Z - HALF or min(zs) > Z + HALF: continue
    c.move_to(tx(xs[0]), tz(zs[0])); c.line_to(tx(xs[1]), tz(zs[1])); c.line_to(tx(xs[2]), tz(zs[2])); c.close_path()
    r, g, bb = col.get(k, (0, 0, 0)); c.set_source_rgba(r, g, bb, 0.75); c.fill_preserve(); c.set_source_rgba(0, 0, 0, 0.12); c.set_line_width(0.5); c.stroke()
c.set_line_width(1.6)
for J in D['J']:
    o = J['out']
    if not o or abs(J['x'] - X) > HALF + 60 or abs(J['z'] - Z) > HALF + 60: continue
    c.move_to(tx(o[0][0]), tz(o[0][1]))
    for p in o[1:]: c.line_to(tx(p[0]), tz(p[1]))
    c.close_path(); c.set_source_rgba(0.85, 0.1, 0.1, 0.9); c.stroke()
c.set_line_width(0.7); c.set_source_rgba(0, 0, 0, 0.8)
for R in D['roads']:
    xs, zs = R['x'], R['z']
    if all(abs(x - X) > HALF for x in xs) and all(abs(z - Z) > HALF for z in zs): continue
    c.move_to(tx(xs[0]), tz(zs[0]))
    for x, z in zip(xs[1:], zs[1:]): c.line_to(tx(x), tz(z))
    c.stroke()
for (x, z) in marks:
    c.arc(tx(x), tz(z), 6, 0, 6.3); c.set_source_rgba(1, 0, 1, 0.9); c.set_line_width(2); c.stroke()
c.set_source_rgb(0, 0, 0); c.select_font_face('sans'); c.set_font_size(14); c.move_to(8, 18); c.show_text('%s  (%.0f, %.0f)  %.0f m across' % (sys.argv[1].split('/')[-1], X, Z, 2 * HALF))
surf.write_to_png(OUT)
