# Round 90: a // comment after code on a line, ending its parenthetical and going on: the rest of the line - code
# meant to run - swallowed by it (the bug that has struck three rounds running). usage: python3 tools/inline_comment_check.py FILE...
import sys, re
bad = 0
for p in sys.argv[1:]:
    for i, l in enumerate(open(p, encoding='utf-8'), 1):
        for m in re.finditer(r'(?<![:\\])//', l):
            pre = l[:m.start()]
            if pre.count("'") % 2 or pre.count('`') % 2 or pre.count('"') % 2: continue
            if not pre.strip(): break
            rest = l[m.end():].rstrip('\n').strip()
            if rest.startswith('('):
                d = 0; end = None
                for k, ch in enumerate(rest):
                    if ch == '(': d += 1
                    elif ch == ')':
                        d -= 1
                        if d == 0: end = k; break
                if end is not None and re.search(r'[;{}=]|\bthis\.|\bconst\b|\blet\b|\breturn\b', rest[end + 1:]): print(f'{p}:{i}: {rest[end + 1:][:100]}'); bad += 1
            break
print(bad, 'swallowed line(s)')
sys.exit(1 if bad else 0)
