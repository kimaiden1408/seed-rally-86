# print a function (or a const) of the built page by name: from its start to the next top-level 'function ' / 'const ' line
import sys, re
src = open(sys.argv[1], encoding='utf-8').read(); lim = int(sys.argv[3]) if len(sys.argv) > 3 else 6000
for name in sys.argv[2].split(','):
    m = re.search(r'^(async )?(function|const|let|var) ' + re.escape(name) + r'\b', src, re.M)
    if not m: print('--- not found:', name); continue
    n = re.compile(r'^(async function|function|const|let|var|class|//) ', re.M).search(src, m.end() + 1)
    print('--- ' + name + ' @' + str(src.count('\n', 0, m.start()) + 1)); print(src[m.start(): n.start() if n else m.start() + lim][:lim])
