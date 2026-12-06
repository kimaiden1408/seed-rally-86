# Assemble an artifact file from read_file results saved by the harness.
# usage: chunk.py OUT result1.txt result2.txt ...  (in order)   prints next_offset / total_lines
import sys, json, re
out = sys.argv[1]; parts = []
info = None
for f in sys.argv[2:]:
    J = json.load(open(f))
    meta = json.loads(J[0]['text']); body = J[1]['text']
    m = re.match(r'<(untrusted-document-[0-9a-f]+)>', body)
    tag = m.group(1); assert body.endswith('</' + tag + '>'), f
    txt = body[len(tag) + 2: -(len(tag) + 3)]
    parts.append((meta['offset'], meta.get('next_offset'), txt)); info = meta
parts.sort()
exp = 1
buf = []
for off, nxt, txt in parts:
    assert off == exp, (off, exp)
    buf.append(txt); exp = nxt if nxt else None
s = ''.join(buf)
open(out, 'w', encoding='utf-8', newline='').write(s)
print('next', exp, 'total_lines', info['total_lines'], 'size', info['size'], 'have bytes', len(s.encode()))
