# Round 76 (second pass): read an on-screen speed (km/h digits) from a video every <step> s with Tesseract
# usage: python3 -I ocrspeed76.py <video> <x> <y> <w> <h> <t0> <t1> <step> <out.txt> [invert]
import sys, subprocess, os, tempfile
v, x, y, w, h, t0, t1, st, out = sys.argv[1], *map(int, sys.argv[2:6]), float(sys.argv[6]), float(sys.argv[7]), float(sys.argv[8]), sys.argv[9]
inv = len(sys.argv) > 10 and sys.argv[10] == 'invert'
td = tempfile.mkdtemp()
# all crops in one ffmpeg pass: frames at the step, cropped, enlarged, grey, thresholded
flt = 'fps=1/%g,crop=%d:%d:%d:%d,scale=iw*5:-1:flags=lanczos,format=gray,%s' % (st, w, h, x, y, 'negate,' if inv else '') + 'eq=contrast=2.5'
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(t0), '-to', str(t1), '-i', v, '-vf', flt, os.path.join(td, 'c%05d.png')], check=True)
fs = sorted(os.listdir(td)); res = []
for i, f in enumerate(fs):
    r = subprocess.run(['tesseract', os.path.join(td, f), '-', '--psm', '7', '-c', 'tessedit_char_whitelist=0123456789'], capture_output=True, text=True).stdout.strip()
    res.append((t0 + (i + 0.5) * st, r))
with open(out, 'w') as o:
    for t, r in res: o.write('%.2f %s\n' % (t, r if r else '-'))
print(out, len(res), 'frames,', sum(1 for _, r in res if r.isdigit()), 'read')
