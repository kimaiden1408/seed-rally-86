# Round 86: pull named top-level functions and constants out of the game's page, for use in Node (tools/*.js).
# usage: python3 tools/jsx86.py PAGE OUT.js name [name ...]   (a name: a function's or a const's)
import sys, re
page, out, names = sys.argv[1], sys.argv[2], sys.argv[3:]
s = open(page, encoding='utf-8').read()
def grab(name):
    m = re.search(r'\n(async )?function %s\(' % re.escape(name), s)
    if m:
        i = m.start() + 1; j = s.index('{', s.index(')', i)); d = 0; k = j
        # (a function's body: braces balanced, strings and comments skipped)
        while True:
            c = s[k]
            if c in '"\'`':
                q = c; k += 1
                while s[k] != q: k += 2 if s[k] == '\\' else 1
            elif s.startswith('//', k): k = s.index('\n', k) - 1
            elif s.startswith('/*', k): k = s.index('*/', k) + 1
            elif c == '{': d += 1
            elif c == '}':
                d -= 1
                if d == 0: return s[i:k + 1]
            k += 1
    m = re.search(r'\nconst %s\s*=' % re.escape(name), s) or re.search(r'\nconst [^\n]*\b%s\s*=' % re.escape(name), s)
    if m:
        i = m.start() + 1; k = i; d = 0
        while True:
            c = s[k]
            if c in '"\'`':
                q = c; k += 1
                while s[k] != q: k += 2 if s[k] == '\\' else 1
            elif c in '([{': d += 1
            elif c in ')]}': d -= 1
            elif c == ';' and d == 0: return s[i:k + 1]
            k += 1
    raise SystemExit('not found: ' + name)
open(out, 'w').write('\n'.join(grab(n) for n in names) + '\n')
print('ok', out)
