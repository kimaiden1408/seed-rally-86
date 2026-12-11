# Round 89: a line comment (//) that swallows code after it on the same line, in the Earth's sources: each line's last
# // outside a string, with code (a ; or a closing brace or bracket followed by more) after it
import sys, re
bad = 0
for f in sys.argv[1:]:
    for n, line in enumerate(open(f, encoding='utf-8'), 1):
        i = line.find('// (')
        if i < 0: continue
        rest = line[i:]
        if re.search(r'\)\s*[;}\]]?\s*(const|let|if|for|return|this\.|[A-Za-z_]+\()', rest.split(')', 1)[1] if ')' in rest else '') and not rest.rstrip().endswith(')'):
            pass
        tail = rest.rstrip('\n')
        # (a comment closed by its ')' and followed by more code on the line)
        m = re.match(r'// \((?:[^()]|\([^()]*\))*\)(.*)$', tail)
        if m and m.group(1).strip() and not m.group(1).strip().startswith('//'):
            bad += 1; print(f'{f}:{n}: {tail[:140]}')
print(bad, 'swallowed')
