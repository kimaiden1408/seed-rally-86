# Round 66: the drafting and yaw results against the measurements, as one sheet of four charts (pics/aero66.png).
# Reads work/r66/results/draft.json and probe.json (the game's own code, through harness/aero66.js).
import json, math, sys
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.ticker import FixedLocator, FuncFormatter, NullLocator

R = '/home/claude/sr86/work/r66/results/'
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/sr86/work/r66/pics/aero66.png'
D = {(o['f'], o['l']): o for o in json.load(open(R + 'draft.json'))['rows']}
P = {o['id']: o for o in json.load(open(R + 'probe.json'))['rows']}
# (the validated reference palette's first three categorical slots; text in text inks)
C = {'rally': '#257de0', 'van': '#f47230', 'single': '#00b894'}
INK, INK2, GRID, SURF = '#191919', '#666666', '#e6e6e6', '#ffffff'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 10, 'axes.edgecolor': '#bbbbbb', 'axes.labelcolor': INK2, 'xtick.color': INK2, 'ytick.color': INK2, 'axes.titlesize': 11.5, 'axes.titleweight': 'bold', 'axes.titlecolor': INK})
fig, ax = plt.subplots(2, 2, figsize=(13, 9.2), dpi=110, facecolor=SURF)
fig.subplots_adjust(left=0.07, right=0.97, top=0.9, bottom=0.08, wspace=0.25, hspace=0.38)
pairs = [(('ardent_5t', 'ardent_5t'), 'Rally car (Ardent 5T) behind another', 'rally'), (('palanquin_25d', 'palanquin_25d'), 'Van (Palanquin) behind another', 'van'), (('ballista_v10', 'ballista_v10'), 'Single-seater (Ballista V10) behind another', 'single')]
gx = [0.3, 1, 3, 10, 30, 90]
def logx(a):
    a.set_xscale('log'); a.xaxis.set_major_locator(FixedLocator(gx)); a.xaxis.set_major_formatter(FuncFormatter(lambda v, p: ('%g' % v))); a.xaxis.set_minor_locator(NullLocator())
    a.set_xlim(0.25, 110); a.grid(True, color=GRID, lw=0.8); a.set_axisbelow(True)
    for s in ('top', 'right'): a.spines[s].set_visible(False)
def label_end(a, x, y, text, color, dy=0):
    a.annotate(text, (x, y), xytext=(6, dy), textcoords='offset points', va='center', fontsize=9, color=INK)
    a.plot([x], [y], 'o', ms=4, color=color)
# (a) the follower's drag
a = ax[0][0]; logx(a)
for k, nm, c in pairs:
    o = D.get(k);
    if not o: continue
    xs = [g['g'] for g in o['gaps']]; ys = [100 * g['dr'] for g in o['gaps']]; a.plot(xs, ys, '-', lw=2, color=C[c])
vx = [1.1, 1.4, 1.9, 1.7, 2.6, 2.7, 3.6, 4.8, 4.9]; vy = [72.8, 66.6, 69.8, 73.0, 64.4, 62.6, 67.2, 75.3, 73.8]
a.plot(vx, vy, 'o', ms=8, mfc='none', mec=INK, mew=1.4, label='Measured: full-size vans, the one behind (Hong et al. 1998)')
a.set_title("The car behind: its drag"); a.set_ylabel('% of its drag alone'); a.set_xlabel('gap, nose to tail (m, log scale)'); a.set_ylim(30, 102)
# (b) the follower's downforce (the FIA's figures are nose to nose: less a car's length, 4.45 m, nose to tail)
a = ax[0][1]; logx(a)
for k, nm, c in pairs:
    o = D.get(k)
    if not o or k[0] == 'palanquin_25d': continue
    xs = [g['g'] for g in o['gaps']]; ys = [100 * g['dl'] for g in o['gaps']]; a.plot(xs, ys, '-', lw=2, color=C[c])
fx = [10 - 4.45, 20 - 4.45, 35 - 4.45]; fy = [55, 65, 79]
a.plot(fx, fy, 'D', ms=8, mfc='none', mec=INK, mew=1.4, label='Measured (CFD): a 2019 F1 car behind another (FIA, F1)')
a.set_title('The car behind: its downforce'); a.set_ylabel('% of its downforce alone'); a.set_xlabel('gap, nose to tail (m, log scale)'); a.set_ylim(0, 102)
# (c) the car ahead's drag
a = ax[1][0]; logx(a)
for k, nm, c in pairs:
    o = D.get(k)
    if not o: continue
    xs = [g['g'] for g in o['gaps']]; ys = [100 * g['ldr'] for g in o['gaps']]; a.plot(xs, ys, '-', lw=2, color=C[c])
lx = [1.1, 1.4, 1.9, 1.7, 2.6, 2.7, 3.6, 4.8, 4.9]; ly = [63.8, 59.1, 61.1, 71.2, 70.0, 78.5, 88.1, 88.8, 95.4]
a.plot(lx, ly, 's', ms=8, mfc='none', mec=INK, mew=1.4, label='Measured: full-size vans, the one ahead (Hong et al. 1998)')
a.set_title('The car ahead: its drag with a nose close behind'); a.set_ylabel('% of its drag alone'); a.set_xlabel('gap, nose to tail (m, log scale)'); a.set_ylim(30, 102)
# (d) side force in yaw
a = ax[1][1]; a.grid(True, color=GRID, lw=0.8); a.set_axisbelow(True)
for s in ('top', 'right'): a.spines[s].set_visible(False)
for idn, c in [('ardent_5t', 'rally'), ('palanquin_25d', 'van'), ('ballista_v10', 'single')]:
    o = P.get(idn)
    if not o: continue
    ys = [y for y in o['yaw'] if y['b'] <= 30]; a.plot([y['b'] for y in ys], [-y['cy'] for y in ys], '-', lw=2, color=C[c])
a.set_xlim(0, 31); a.set_title('Side force in yaw (a crosswind, or sliding)'); a.set_xlabel('yaw of the air to the car (degrees)'); a.set_ylabel('side force as an area, m² (force ÷ dynamic pressure)')
# (one legend for the cars, beside the sheet; the measurements' markers in each chart's own legend)
from matplotlib.lines import Line2D
H = [Line2D([0], [0], color=C[c], lw=2) for _, _, c in pairs]
fig.legend(H, [nm for _, nm, _ in pairs], loc='upper left', bbox_to_anchor=(0.07, 0.975), ncol=3, frameon=False, fontsize=10)
for a in (ax[0][0], ax[0][1], ax[1][0]):
    a.legend(loc='lower right', frameon=False, fontsize=8.5)
fig.text(0.07, 0.015, "Lines: Seed Rally 86's own aero code (round 66), each pair the same car at 45 m/s, one behind the other on a straight. Markers: published measurements, plotted at nose-to-tail gaps.", fontsize=8.5, color=INK2)
fig.savefig(OUT, facecolor=SURF)
print('wrote', OUT)
