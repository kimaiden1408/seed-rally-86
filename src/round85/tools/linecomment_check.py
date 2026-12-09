# Checks a round's patch script for replacements whose new text ends in a // comment while the original line goes on
# after the replaced text (that comment then swallows the rest of the line). usage: python3 tools/linecomment_check.py PATCH.py PAGE
import sys, re
patch_path, page = sys.argv[1], sys.argv[2]
src = open(patch_path, encoding='utf-8').read()
src = re.sub(r'\nmain\(\)\s*$', '\n', src)
ns = {'__file__': patch_path, '__name__': 'chk'}
exec(compile(src, patch_path, 'exec'), ns)
s = open(page, encoding='utf-8').read()
bad = []
def rep(old, new, n=1):
    i = s.find(old)
    if i < 0: return
    after = s[i + len(old): i + len(old) + 1]
    last = re.sub(r'/\*.*?\*/', '', new.split('\n')[-1]); oldlast = re.sub(r'/\*.*?\*/', '', old.split('\n')[-1])
    # a // outside quotes on the new text's last line (rough: not preceded by ':' as in a URL), where the old line's own
    # text had none (else what follows was a comment already)
    rest = s[i + len(old): s.find('\n', i + len(old)) if s.find('\n', i + len(old)) >= 0 else len(s)]
    if re.match(r'\s*//', rest): return  # (what follows on the line is only a comment already: nothing swallowed)
    if after not in ('\n', '') and re.search(r"(?<![:'\"`\\])//", last) and not re.search(r"(?<![:'\"`\\])//", oldlast):
        bad.append((old[:90], last[-120:], s[i + len(old): i + len(old) + 100]))
ns['patch']({'s': s, 'n': 0}, rep)
for b in bad: print('SWALLOWS:', repr(b[0]), '\n   new ends:', repr(b[1]), '\n   lost:', repr(b[2]), '\n')
print(len(bad), 'replacement(s) whose comment swallows the rest of the line')
