# Round 75: the website page made by build75site.sh against the artifact pages: the places where the website page and
# the artifact page differ, at round 69 (main's B50F against the live artifact's 4429) and at round 75 (843D against
# 2A7D), must be the same places with the same text, but for the build stamp. Run from /home/claude/sr86.
import difflib
def lines(p): return open(p, encoding='utf-8').read().split('\n')
def hunks(x, y): return [(tuple(x[a:b]), tuple(y[c:d])) for t, a, b, c, d in difflib.SequenceMatcher(None, x, y, autojunk=False).get_opcodes() if t != 'equal']
h69 = hunks(lines('work/art69/index.html'), lines('work/site69/index.html')); h75 = hunks(lines('work/art75/index.html'), lines('work/site75/index.html'))
d = [(a, b) for a, b in zip(h69, h75) if a != b]
print('places the website and artifact pages differ: round 69', len(h69), ', round 75', len(h75), '; differing between the two:', len(d))
for a, b in d: print('  69:', a, '\n  75:', b)
